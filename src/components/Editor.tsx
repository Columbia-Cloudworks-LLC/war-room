import { useEffect, useMemo, useState } from 'react';
import { loadBriefing, loadManifest } from '../lib/corpus';
import { castingDirector } from '../lib/castingDirector';
import { eventSpan, flattenReplay, momentAt, shotSeconds } from '../lib/replay';
import { FormationControls } from './FormationControls';
import { validateFactionBriefing } from '../lib/validateBriefing';
import { FORCE_KINDS, REPLAY_PACES, type FactionBriefing, type GeoPoint, type Replay, type ReplayEvent, type ReplayForce, type ReplayShot } from '../types/briefing';
import { ReplayMap } from './skins/WWIIPlottingRoom/replay/ReplayMap';
import { Replay as Player } from './skins/WWIIPlottingRoom/replay/Replay';
import { chartOf } from './skins/WWIIPlottingRoom/replay/cuts';
import './editor.css';

type Draft = { replay: Replay; index: number };
type Pick = 'Frame' | 'Move' | 'Place' | 'Note' | number | {bend:number};
const storageKey = (b: FactionBriefing) => 'war-room:edit:' + b.briefingId;
const percent = (u: number) => +(u * 100).toFixed(1) + '%';

function readDraft(b: FactionBriefing, json: string): Draft {
  const { briefingId, replay, index } = JSON.parse(json);
  if (briefingId !== b.briefingId || !replay) throw Error('Open the matching scenario and side first.');
  const check = validateFactionBriefing({ ...b, replay });
  if (!check.ok) throw Error(check.errors.slice(0, 3).join('\n'));
  return { replay, index: Number.isInteger(index) && flattenReplay(replay)[index] ? index : 0 };
}

export default function Editor() {
  const [options, setOptions] = useState<{file: string; name: string}[]>([]);
  const [file, setFile] = useState('');
  const [base, setBase] = useState<FactionBriefing>();
  const [error, setError] = useState('');
  useEffect(() => {
    loadManifest().then(list => {
      const choices = list.flatMap(b => b.availableFactions.map(f => ({ file: f.briefingFile, name: b.title + ' (' + f.factionName + ')' })));
      setOptions(choices);
      const requested = new URLSearchParams(location.search).get('editor') || 'waterloo_1815__french';
      setFile((choices.find(c => c.file === requested + '.json') ?? choices[0])!.file);
    }).catch(e => setError(String(e)));
  }, []);
  useEffect(() => {
    if (!file) return;
    let current = true;
    setError('');
    setBase(undefined);
    loadBriefing(file).then(b => { if (current) setBase(b); }, e => { if (current) setError(String(e)); });
    return () => { current = false; };
  }, [file]);
  return <main className="studio">
    <header className="flex flex-wrap items-center gap-4">
      <a href="?" className="font-slab text-xl">‹ War Room</a>
      <h1>Replay editor</h1>
      <select aria-label="Scenario and side" value={file} onChange={e => {
        setFile(e.target.value);
        history.replaceState(null, '', '?editor=' + encodeURIComponent(e.target.value.replace(/\.json$/, '')));
      }}>{options.map(o => <option key={o.file} value={o.file}>{o.name}</option>)}</select>
    </header>
    {error || (base ? base.replay ? <Desk key={file} base={base} original={base.replay}/> : 'This briefing has no replay to edit. Choose another side.' : 'Loading chart…')}
  </main>;
}

function Desk({base, original}: {base: FactionBriefing; original: Replay}) {
  const initial = { replay: original, index: Math.max(0, flattenReplay(original).findIndex(s => s.shot.events.some(e => e.formation === 'SQUARE'))) };
  const [saved] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey(base));
      return raw ? readDraft(base, raw) : null;
    } catch (e) { return String(e); }
  });
  const [draft, setDraft] = useState<Draft>(() => saved && typeof saved !== 'string' ? saved : initial);
  const [past, setPast] = useState<Draft[]>([]);
  const [future, setFuture] = useState<Draft[]>([]);
  const [status, setStatus] = useState(typeof saved === 'string' ? 'Cannot load draft. ' + saved : saved ? 'Local draft' : 'Original');
  const [u, seek] = useState(0.4);
  const [playing, play] = useState(false);
  const [watch, setWatch] = useState(false);
  const [pick, setPick] = useState<Pick>();
  const [actor, select] = useState('');
  const [label, setLabel] = useState('');
  const [kind, setKind] = useState<ReplayForce['kind']>('INFANTRY');
  const [side, setSide] = useState<ReplayForce['allegiance']>('FRIENDLY');
  const {replay, index} = draft;
  const briefing = useMemo(() => ({ ...base, replay }), [base, replay]);
  const shots = useMemo(() => flattenReplay(replay), [replay]);
  const {shot, scene, sceneIndex, shotIndex} = shots[index]!;
  const chart = chartOf(briefing, scene);
  const seconds = shotSeconds(shot);
  const focus = actor || shot.events.find(e => e.kind === 'MOVE')?.force || shot.events[0]?.force;
  const force = replay.forces.find(f => f.forceId === focus) ?? replay.forces[0];
  const previous = useMemo(() => index ? momentAt(replay,index-1,1) : undefined,[replay,index]);
  const moveIndex = shot.events.findIndex(e => e.kind==='MOVE' && e.force===force?.forceId);
  const move = shot.events[moveIndex];
  const name = (id: string) => replay.forces.find(f => f.forceId === id)?.label ?? id;
  const json = (d: Draft) => JSON.stringify({briefingId: base.briefingId, ...d});
  const cues = shot.reveals ?? [];
  const frame = shot.frame ?? scene.frame;
  const formation = shot.events.find(e => e.formation === 'SQUARE');
  const group = formation?.forces ?? (formation?.force ? [formation.force] : []);

  useEffect(() => {
    if (!playing) return;
    const origin = performance.now() - u * seconds * 1000;
    let id = requestAnimationFrame(tick);
    function tick(now: number) {
      const next = (now - origin) / (seconds * 1000);
      seek(Math.min(next, 1));
      if (next < 1) id = requestAnimationFrame(tick);
      else play(false);
    }
    return () => cancelAnimationFrame(id);
  }, [playing, seconds]);

  function install(d: Draft) {
    play(false);
    setPick(undefined);
    setDraft(d);
    try {
      const checked = validateFactionBriefing({...base, replay:d.replay});
      if (!checked.ok) { setStatus('Unsaved. Fix the issues below.'); return; }
      localStorage.setItem(storageKey(base), json(d));
      setStatus('Saved locally');
    } catch { setStatus('Storage full or unavailable. Export to keep edits.'); }
  }
  function change(edit: (r: Replay, sh: ReplayShot) => void, next = index) {
    const r = structuredClone(replay);
    edit(r, r.scenes[sceneIndex]!.shots[shotIndex]!);
    setPast([...past.slice(-39), draft]);
    setFuture([]);
    install({replay: r, index: next});
  }
  function update(fields: Partial<ReplayShot>) {
    change((_, sh) => Object.assign(sh, fields));
  }
  function reveal(ids: string[]) {
    const rest = cues.map(c => ({...c, forces: c.forces.filter(id => !ids.includes(id))})).filter(c => c.forces.length);
    update({reveals: [...rest, {forces: ids, atFraction: u}]});
  }
  function eventAt(i: number, fields: Partial<ReplayEvent>) {
    change((_, sh) => Object.assign(sh.events[i]!, fields));
  }
  function place(p: GeoPoint, spanKm: number) {
    const point = {lat: +p.lat.toFixed(6), lon: +p.lon.toFixed(6)};
    if (typeof pick === 'number') eventAt(pick, {to: point});
    if (typeof pick === 'object') eventAt(pick.bend, {via:[...(shot.events[pick.bend]!.via ?? []),point]});
    if (pick === 'Frame') update({frame: {center: point, spanKm: frame?.spanKm ?? +spanKm.toPrecision(4)}});
    if (pick === 'Move' && force) update({events: [...shot.events, {kind: 'MOVE', force: force.forceId, to: point}]});
    if (pick === 'Note') update({events: [...shot.events, {kind: 'NOTE', at: point, text: label}]});
    if (pick === 'Place') {
      let n = replay.forces.length + 1;
      while (replay.forces.some(f => f.forceId === 'unit_' + n)) n++;
      const forceId = 'unit_' + n;
      change(r => r.forces.push({forceId, kind, allegiance: side, label, position: point, sourceIds: []}));
      select(forceId);
    }
  }
  function go(i: number) {
    setPick(undefined);
    play(false);
    setDraft({...draft, index: i});
    seek(0.4);
  }
  const check = useMemo(() => {
    try {
      const result = validateFactionBriefing(briefing);
      return result.ok ? [] : result.errors;
    } catch (e) { return [String(e)]; }
  }, [briefing]);
  const close = () => setWatch(false);
  if (watch) return <div className="fixed inset-0">
    <Player briefing={briefing} replay={replay} casting={castingDirector.cast(briefing)}
      committed={base.decisionGate.choices.find(c => c.isHistorical)!}
      start={{index, u: 0}} onReturn={close} onRestart={close} onExit={close}/>
    <button className="absolute top-2 left-1/2 z-50" onClick={close}>Back to editor</button>
  </div>;
  return <>
    <section className="toolbar">
      <button disabled={!past.length} onClick={() => { setFuture([draft,...future]); install(past.at(-1)!); setPast(past.slice(0,-1)); }}>Undo</button>
      <button disabled={!future.length} onClick={() => { setPast([...past,draft]); install(future[0]!); setFuture(future.slice(1)); }}>Redo</button>
      <span className="mr-auto">{status}</span>
      <details className="draft-actions">
        <summary>Draft</summary>
        <div className="bar">
          <label className="import">Import<input type="file" accept=".json" className="sr-only" onChange={async e => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            try {
              const next = readDraft(base, await file.text());
              setPast([...past,draft]); setFuture([]); install(next);
            } catch (e) { setStatus(String(e)); }
          }}/></label>
          <button disabled={!!check.length} onClick={() => {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([json(draft)], {type:'application/json'}));
            a.download = base.briefingId + '.draft.json';
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
          }}>Export draft</button>
          <button onClick={() => { setPast([...past,draft]); setFuture([]); install(initial); }}>Original</button>
        </div>
      </details>
      <button className="primary" disabled={!!check.length} onClick={() => {play(false); setWatch(true);}}>Watch from here ↗</button>
    </section>
    <div className="workspace">
      <section className="stage">
        <div className="bar">
          <button disabled={!index} onClick={() => go(index-1)}>‹</button>
          <select aria-label="Shot" value={index} onChange={e => go(+e.target.value)}>
            {shots.map(s => <option key={s.index} value={s.index}>{s.index+1}. {s.scene.title} — {s.shot.text.slice(0,62)}</option>)}
          </select>
          <button disabled={index === shots.length-1} onClick={() => go(index+1)}>›</button>
        </div>
        <div className="relative min-h-0">
          {chart === 'OFF' ? <p>Off chart. Use Watch to see the papers.</p> :
            <ReplayMap briefing={briefing} replay={replay} shot={index} t={seconds*u} seconds={seconds}
              playing={playing} jump={index} theaterId={chart} sound={null} onPick={pick !== undefined ? place : undefined}
              editRoute={typeof pick==='object' ? pick.bend : typeof pick==='number' ? pick : undefined}/>}
          {pick !== undefined && <button className="absolute top-2 left-1/2 -translate-x-1/2 primary" onClick={() => setPick(undefined)}>Click map for {typeof pick === 'number' ? 'Destination' : typeof pick==='object' ? 'Bend' : pick} ×</button>}
        </div>
        <div className="bar">
          <button title="Play from start" onClick={() => {play(false); seek(0); setPick(undefined); requestAnimationFrame(() => play(true));}}>↺</button>
          <button className="primary" onClick={() => { if (u >= 1) seek(0); setPick(undefined); play(!playing); }}>{playing ? 'Pause' : 'Play shot'}</button>
          <input aria-label="Playhead" type="range" min="0" max="1" step=".001" value={u} onChange={e => { play(false); seek(+e.target.value); }}/>
          <output>{percent(u)} ({(seconds*u).toFixed(1)}s)</output>
        </div>
        <details className="tracks">
          <summary>Shot timeline · {shot.events.length} events</summary>
          {shot.formations?.map(track => <div key={track.force} className="orders">
            <span>{name(track.force)}</span>
            {track.keys.map(k => <button key={k.time} onClick={() => {select(track.force);play(false);seek(k.time);}}>
              {percent(k.time)}, {k.files} across
            </button>)}
          </div>)}
          {cues.map((c,i) => <button key={'r'+i} onClick={() => {play(false); seek(c.atFraction);}} style={{background:'linear-gradient(90deg,#111b20 '+percent(c.atFraction)+',#74551b 0)'}}>Reveal {c.forces.map(name).join(', ')} at {percent(c.atFraction)}</button>)}
          {shot.events.map((e,i) => {
            const [a] = eventSpan(e);
            return <button key={i} style={{background:'linear-gradient(90deg,#111b20 '+percent(a)+',#29454e 0 '+percent(e.end ?? 1)+',#111b20 0)'}}
              onClick={() => {play(false); seek(a);}}>{e.kind} {(e.forces ?? (e.force ? [e.force] : [])).map(name).join(', ')} {e.formation} {e.text}</button>;
          })}
        </details>
      </section>
      <aside>
        {check.length > 0 && <p role="alert">{check.slice(0,3).join(' • ')}</p>}
        <h2>Shot {index+1} / {shots.length} ({scene.when})</h2>
        <textarea aria-label="Narration" rows={4} value={shot.text} onChange={e => update({text:e.target.value})}/>
        <div className="bar">
          <button onClick={() => change(r => r.scenes[sceneIndex]!.shots.splice(shotIndex+1,0,{text:'', events:[], sourceIds:[]}),index+1)}>+ Shot</button>
          <button onClick={() => change(r => r.scenes.splice(sceneIndex+1,0,{
            title:'New scene', when:scene.when, theaterId:scene.theaterId,
            shots:[{text:'',events:[],sourceIds:[]}]
          }),index+scene.shots.length-shotIndex)}>+ Scene</button>
          <button onClick={() => change((r,sh) => r.scenes[sceneIndex]!.shots.splice(shotIndex+1,0,structuredClone(sh)),index+1)}>Duplicate</button>
          <button disabled={shots.length === 1} onClick={() => change(r => {
            if (scene.shots.length === 1) r.scenes.splice(sceneIndex,1);
            else r.scenes[sceneIndex]!.shots.splice(shotIndex,1);
          },Math.max(0,index-1))}>Delete</button>
        </div>
        {chart !== 'OFF' && <>
          <details>
            <summary>Audience reveal ({cues.length})</summary>
            {group.length > 0 && <button className="primary" disabled={!u} onClick={() => reveal(group)}>Reveal squares at {percent(u)}</button>}
            {cues.map((c,i) => <div key={i}>
              {c.forces.map(name).join(', ')}
              <div className="bar">
                <input aria-label="Reveal time" type="range" min=".005" max="1" step=".005" value={c.atFraction}
                  onChange={e => update({reveals:cues.map((v,j) => j===i ? {...v,atFraction:+e.target.value} : v)})}/>
                {percent(c.atFraction)}
                <button onClick={() => update({reveals:cues.length===1 ? undefined : cues.filter(v => v!==c)})}>Remove</button>
              </div>
            </div>)}
            <p>Hide markers until the playhead reaches the cue. Narration and earlier shots stay unchanged.</p>
          </details>
          {force && <details>
            <summary>Forces &amp; movement</summary>
            <select aria-label="Force" value={force.forceId} onChange={e => {setPick(undefined);select(e.target.value);}}>
              {replay.forces.map(f => <option key={f.forceId} value={f.forceId}>{f.label} ({f.kind})</option>)}
            </select>
            <div className="bar flex-wrap">
              <button disabled={!u} onClick={() => reveal([force.forceId])}>Reveal at {percent(u)}</button>
              <button onClick={() => {play(false);setPick(move ? moveIndex : 'Move');}}>{move ? 'Destination…' : 'Move to…'}</button>
              {force.kind === 'INFANTRY' && <button onClick={() => update({events:[...shot.events,{kind:'FORM',force:force.forceId,formation:'SQUARE'}]})}>Form square</button>}
            </div>
            {move && <div className="bar">
              <button onClick={() => {play(false);setPick({bend:moveIndex});}}>Add bend…</button>
              {!!move.via?.length && <button onClick={() => eventAt(moveIndex,{via:move.via!.slice(0,-1)})}>Remove bend {move.via.length}</button>}
            </div>}
            {['INFANTRY','CAVALRY','PEOPLE','ANIMALS'].includes(force.kind) &&
              <FormationControls force={force} shot={shot} u={u} seek={t=>{play(false);seek(t);}} update={update}
                inherited={previous?.byId.get(force.forceId)?.pose.arrangement?.track}/>}
          </details>}
          <details>
            <summary>Camera</summary>
            <div className="bar">
              <button onClick={() => setPick('Frame')}>Center on…</button>
              {frame && <>
                <button onClick={() => update({frame:{...frame,spanKm:frame.spanKm*1.25}})}>−</button>
                {+frame.spanKm.toPrecision(3)} km
                <button onClick={() => update({frame:{...frame,spanKm:frame.spanKm*.8}})}>+</button>
              </>}
              {shot.frame && <button onClick={() => update({frame:undefined})}>Reset</button>}
            </div>
          </details>
          <details><summary>Add to map</summary>
            <input placeholder="Name or annotation" value={label} onChange={e => setLabel(e.target.value)}/>
            <div className="bar">
              <select aria-label="Side" value={side} onChange={e => setSide(e.target.value as typeof side)}><option>FRIENDLY</option><option>ENEMY</option></select>
              <select aria-label="Kind" value={kind} onChange={e => setKind(e.target.value as typeof kind)}>{FORCE_KINDS.map(k => <option key={k}>{k}</option>)}</select>
            </div>
            <div className="bar">
              <button disabled={!label.trim()} onClick={() => setPick('Place')}>Place at opening…</button>
              <button disabled={!label.trim()} onClick={() => setPick('Note')}>Add note…</button>
            </div>
          </details>
          {force && <details><summary>Sources for {force.label}</summary>
            <Sources base={base} ids={force.sourceIds ?? []} set={ids => change(r => {r.forces.find(f => f.forceId===force.forceId)!.sourceIds=ids;})}/>
          </details>}
          <details>
            <summary>Event timing ({shot.events.length})</summary>
            {shot.events.map((e,i) => <details key={i}>
              <summary>{i+1}. {e.kind} {e.force && name(e.force)} {e.formation}</summary>
              <div className="bar flex-wrap">
                {(['start','end'] as const).map(k => <label key={k}>{k} %
                  <input type="number" min="0" max="100" step="any" placeholder="auto" value={e[k] === undefined ? '' : +(e[k]*100).toFixed(4)}
                    onChange={v => eventAt(i,{[k]:v.target.value==='' ? undefined : +v.target.value/100})}/>
                </label>)}
                <button onClick={() => update({events:shot.events.filter(x => x!==e)})}>Delete</button>
              </div>
              {e.kind === 'MOVE' && <div className="bar">
                <button onClick={() => setPick(i)}>Destination…</button>
                <select value={e.pace ?? ''} onChange={v => eventAt(i,{pace:v.target.value as ReplayEvent['pace'] || undefined})}><option value="">Default</option>{REPLAY_PACES.map(p => <option key={p}>{p}</option>)}</select>
              </div>}
            </details>)}
          </details>
        </>}
        <details><summary>Shot sources ({shot.sourceIds?.length ?? 0})</summary>
          <Sources base={base} ids={shot.sourceIds ?? []} set={sourceIds => update({sourceIds})}/>
        </details>
        <details><summary>Scene and shot data</summary>
          <input aria-label="Scene title" value={scene.title} onChange={e => change(r => {r.scenes[sceneIndex]!.title=e.target.value;})}/>
          <input aria-label="When" value={scene.when} onChange={e => change(r => {r.scenes[sceneIndex]!.when=e.target.value;})}/>
          <ShotData key={index} shot={shot} apply={data => {
            const copy = structuredClone(replay);
            copy.scenes[sceneIndex]!.shots[shotIndex] = data;
            const result = validateFactionBriefing({...base,replay:copy});
            if (!result.ok) throw Error(result.errors.slice(0,3).join('\n'));
            change(r => {r.scenes[sceneIndex]!.shots[shotIndex] = data;});
          }}/>
        </details>
        <p>Only valid drafts autosave in this browser. Verify citations before publishing.</p>
      </aside>
    </div>
  </>;
}

function Sources({base,ids,set}:{base:FactionBriefing; ids:string[]; set:(ids:string[])=>void}) {
  return base.sources.map(s => <label className="block" key={s.sourceId}>
    <input type="checkbox" checked={ids.includes(s.sourceId)} onChange={e => set(e.target.checked ? [...ids,s.sourceId] : ids.filter(id => id!==s.sourceId))}/> {s.title} ({s.sourceId})
  </label>);
}

function ShotData({shot,apply}:{shot:ReplayShot;apply:(shot:ReplayShot)=>void}) {
  const [buffer,setBuffer] = useState<string>();
  const [error,setError] = useState('');
  return <>
    <p>Copy one shot for review or paste a complete replacement.</p>
    <textarea className="font-mono" aria-label="Shot JSON" rows={9} value={buffer ?? JSON.stringify(shot,null,2)}
      onChange={e => setBuffer(e.target.value)} onFocus={e => e.target.select()}/>
    {buffer !== undefined && <div className="bar">
      <button onClick={() => {
        try { apply(JSON.parse(buffer)); setBuffer(undefined); setError(''); }
        catch(e) { setError(String(e)); }
      }}>Replace shot</button>
      <button onClick={() => {setBuffer(undefined); setError('');}}>Cancel</button>
    </div>}
    {error && <p role="alert">{error}</p>}
  </>;
}
