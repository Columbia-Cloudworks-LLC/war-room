import { useEffect, useMemo, useRef, useState } from 'react';
import { useStoryteller } from '../../../../hooks/useStoryteller';
import { direction } from './direction';
import { LocalVoice, type VoiceState } from '../../../../audio/localVoice';
import { shotSpoken, clockSeconds, otherwiseSentences, shotSeconds } from '../../../../lib/replay';
import { splitSentences } from '../../../../lib/sentences';
import type { AdviceVerdict, Casting, DecisionChoice, Exhibit, FactionBriefing, Replay as ReplayData, ReplayClock, ReplayShot } from '../../../../types/briefing';
import { Cite, INFERENCE_LABEL, InferenceMark, LegendMark } from '../Citations';
import { DebriefDialog, verdictLine } from '../DebriefPapers';
import { Likeness } from '../Likeness';
import { ROLE_META } from '../roles';
import { ExhibitCard } from '../staging/ExhibitTray';
import { chartOf, clockLine, CUT_S, EXHIBIT_MAX_PX, EXHIBIT_SHARE, placeOf, sinceLine, type Chart } from './cuts';
import { ReplayMap } from './ReplayMap';
import { ReplaySound } from './sound';
import { ReplayTimeline } from './Timeline';
import { useReplayClock } from './useReplayClock';

/**
 * The historical replay opens with the chart, a live caption and transport
 * controls. The expanded view adds the order, act index, running account
 * and evidence without creating a second playback clock.
 */

interface Props {
  paired?: boolean;
  journal?: string;
  briefing: FactionBriefing;
  replay: ReplayData;
  casting: Casting;
  committed: DecisionChoice;
  onReturn(): void;
  onRestart(): void;
  onExit?: () => void;
  /** Open paused on a moment (a link straight into the replay). */
  start?: { index: number; u: number };
  /** False when the replay was not opened by a click: it waits for one, since a browser will not speak before it. */
  autoplay?: boolean;
  /** Open with the narrator off. */
  silent?: boolean;
}

const VERDICT: Record<AdviceVerdict, { stamp: string; color: string }> = {
  WRONG: { stamp: 'Proved wrong', color: 'var(--color-enemy)' },
  BORNE_OUT: { stamp: 'Borne out', color: 'var(--color-friendly)' },
  UNHEEDED: { stamp: 'Not heeded', color: 'var(--color-lamp)' },
};
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const COLOR = { FRIENDLY: 'var(--color-friendly)', ENEMY: 'var(--color-enemy)', NOTIONAL: 'var(--color-notional)', NEUTRAL: 'var(--color-neutral)' } as const;

export function Replay({ briefing, replay, casting, committed, onReturn, onRestart, onExit, start, autoplay, silent = false, paired, journal }: Props) {
  const [voiceState,setVoiceState] = useState<VoiceState>('off');
  const local = useMemo(()=>new LocalVoice(setVoiceState),[]);
  useEffect(()=>()=>local.dispose(),[local]);
  const teller = useStoryteller(briefing, casting, local);
  const [cinema,setCinema] = useState(false);
  const sound = useMemo(() => new ReplaySound(), []);
  useEffect(() => {
    sound.wake();
    return () => sound.dispose();
  }, [sound]);
  const [voiceOn, setVoiceOn] = useState(!silent);
  const [soundOn, setSoundOn] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [readingPapers, setReadingPapers] = useState(false);
  useEffect(() => sound.setMuted(!soundOn), [sound, soundOn]);

  const historical = briefing.decisionGate.choices.find((c) => c.isHistorical);
  const anchors = direction[briefing.theaterId]?.sentences?.[briefing.briefingId];
  const clock = useReplayClock({ replay, anchors, prelude: !committed.isHistorical, framing: briefing.legend, teller, voiceOn, sound, start, autoplay });
  const { stage, index, shots } = clock;
  useEffect(()=>{
    const here=shots[index];
    const next=shots[index+1];
    const text=stage==='FRAME'?briefing.legend:stage==='PRELUDE'?replay.otherwise.text:here && shotSpoken(here.shot);
    local.prepare(voiceOn && stage!=='END' ? text ?? '' : '',voiceOn && next && stage!=='END'?shotSpoken(next.shot):'');
  },[local,shots,index,voiceOn,stage,briefing,replay]);
  const before = stage === 'PRELUDE' || stage === 'FRAME';
  const current = before ? undefined : shots[index];
  const prelude = useMemo(() => otherwiseSentences(replay), [replay]);
  const ended = stage === 'END';
  const resultRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ended) sound.sting(null);
  }, [ended, sound]);

  // The count so far.
  const tally = useMemo(() => {
    const out: { label: string; value: string; allegiance: keyof typeof COLOR }[] = [];
    if (before) return out;
    for (const fs of shots.slice(0, index + 1))
      for (const entry of fs.shot.tally ?? []) {
        const i = out.findIndex((x) => x.label === entry.label);
        if (i >= 0) out[i] = entry;
        else out.push(entry);
      }
    return out;
  }, [shots, index, stage]);

  // Keep the words being spoken in view.
  const nowRef = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const node = ended ? resultRef.current : nowRef.current;
    node?.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [index, stage, expanded]);

  // Space plays and pauses; the arrows step.
  const keys = useRef(clock);
  keys.current = clock;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (e.key==='Escape') setCinema(false);
      if (el?.closest('dialog, button, input, a, summary')) return;
      const c = keys.current;
      if (e.key === ' ') {
        e.preventDefault();
        if (c.playing) c.pause();
        else c.play();
      } else if (e.key === 'ArrowRight') c.go((c.stage === 'PRELUDE' || c.stage === 'FRAME') ? 0 : c.index + 1);
      else if (e.key === 'ArrowLeft') c.go(c.index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scenes = replay.scenes;
  const sceneIndex = current?.sceneIndex ?? 0;
  const scene = scenes[sceneIndex]!;
  const firstShotOf = (s: number) => shots.findIndex((fs) => fs.sceneIndex === s);
  const opened = current && current.shotIndex === 0 && clock.t < 3.2 && clock.playing;
  const story = briefing.legend !== undefined;
  /** The kinds of reading marked in the shots now listed, for the key under them. */
  const marks = useMemo(
    () => [...new Set(shots.filter((fs) => fs.sceneIndex === sceneIndex && fs.index <= index).flatMap((fs) => [...(fs.shot.inferred ?? []).map((m) => m.by), ...(fs.shot.inference ? [fs.shot.inference.by] : [])]))].sort(),
    [shots, sceneIndex, index],
  );

  // The telling may cut between charts, or go where no chart reaches.
  const chartAt = (i: number): Chart => chartOf(briefing, shots[Math.max(0, i)]?.scene);
  const chart = chartAt(before ? 0 : index);
  const cutFrom = stage === 'SHOW' && clock.playing && index > 0 && clock.t < CUT_S && chartAt(index - 1) !== chart ? chartAt(index - 1) : undefined;
  const fade = cutFrom ? 1 - Math.min(1, clock.t / CUT_S) : 0;
  const { place, cut } = before ? { place: undefined, cut: false } : placeOf(shots, index);
  const exhibit = current?.shot.exhibit ? briefing.exhibits?.find((x) => x.exhibitId === current.shot.exhibit) : undefined;
  const timeOf = (c: ReplayClock | undefined) => {
    const line = c && clockLine(c);
    if (!c || !line) return undefined;
    const since = replay.zero ? sinceOfClock(c, replay.zero) : undefined;
    return { ...line, since: since !== undefined && replay.zero ? sinceLine(since, replay.zero.label) : undefined };
  };
  const now = current ? timeOf(current.shot.clock) : undefined;
  // Which sentence of the live shot is being read: from the voice when it speaks, else by reading time.
  const reading = (() => {
    if (!current) return -1;
    if (voiceOn && clock.sentence >= 0) return clock.sentence;
    const marks = anchors?.[index];
    if (marks && marks.length === splitSentences(shotSpoken(current.shot)).length-1)
      return marks.filter(a => clock.t >= a*clock.seconds).length;
    const parts = [...splitSentences(current.shot.text).map((x) => x.text), ...(current.shot.words ? [current.shot.words.text] : [])];
    const counts = parts.map((x) => x.trim().split(/\s+/).length);
    const total = counts.reduce((a, b) => a + b, 0);
    let left = (Math.min(1, clock.t / Math.max(0.1, clock.seconds)) * total);
    for (const [i, n] of counts.entries()) {
      if (left < n) return i;
      left -= n;
    }
    return counts.length - 1;
  })();
  const mapProps = { briefing, replay, sound, simplified: !expanded };
  const film = direction[briefing.theaterId];
  const openingPortrait = index===0 ? film?.openingPortraits?.[briefing.briefingId] : undefined;
  const portrait = current && !expanded && !ended && (openingPortrait ?? film?.portraits?.[index]);
  const part = current && splitSentences(current.shot.text)[reading];
  const mark = current && (current.shot.inference?.by ?? current.shot.inferred?.find(m => m.sentence === reading)?.by);

  return (
    <div className={`gate-in absolute inset-0 z-20 flex flex-col-reverse bg-ink ${cinema && !expanded && clock.playing ? "replay-cinema" : ""} ${expanded ? 'md:flex-row' : 'replay-compact'}`} role="dialog" aria-modal="true" aria-label="What happened">
      <aside className={`flex min-h-0 w-full flex-col border-rule ${expanded ? 'flex-1 md:w-[23rem] md:flex-none md:border-r lg:w-[26rem]' : 'replay-strip'}`}>
        {!expanded ? (
          <div className="replay-caption" key={`${stage}-${index}-${reading}`}>
            <LegendMark legend={briefing.legend} className="mr-2" />
            {stage === 'FRAME' ? briefing.legend : stage === 'PRELUDE' ? (
              <><span className="mr-2 text-lamp">{historical?.label}</span>{prelude[Math.max(0, clock.sentence)]}</>
            ) : ended ? verdictLine(briefing, committed) : part ? (
              <span className={mark ? `sentence-inferred inference-${mark.toLowerCase()}` : ''} title={mark && INFERENCE_LABEL[mark].long}>{part.text}</span>
            ) : current?.shot.words ? <em>“{current.shot.words.text}” · {current.shot.words.by}</em> : current?.shot.text}
          </div>
        ) : <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-4">
          <p className="font-type text-xs text-paper-dim">
            {briefing.commanderTitle}, {briefing.setting.dateLabel}
          </p>
          <p className="mt-3 font-type text-sm text-paper-dim">Your order</p>
          <h2 className="mt-0.5 font-slab text-2xl leading-tight text-paper">{committed.label}</h2>
          <p className="mt-1.5 font-slab text-sm" style={{ color: committed.isHistorical ? 'var(--color-friendly)' : 'var(--color-lamp)' }}>
            {verdictLine(briefing, committed)}
          </p>

          {story && (
            <p className={`mt-3 border-t pt-2.5 font-type leading-relaxed transition-colors duration-500 ${stage === 'FRAME' ? 'border-legendary/70 text-[0.95rem] text-paper' : 'border-rule text-xs text-paper-dim'}`}>
              <LegendMark legend={briefing.legend} className="mr-2" />
              {briefing.legend}
            </p>
          )}

          {!committed.isHistorical && (
            <div className={`mt-3 border-t pt-3 transition-colors duration-500 ${stage === 'PRELUDE' ? 'border-lamp/70' : 'border-rule'}`}>
              {historical && <p className="font-type text-sm text-paper-dim">{historical.inference ? 'The order the evidence suggests' : story ? 'The order the story tells' : 'The order that was given'}</p>}
              {historical && <p className="mt-0.5 font-slab text-base leading-snug text-paper">{historical.label}</p>}
              <p className={`mt-2 font-type leading-[1.65] ${stage === 'PRELUDE' ? 'text-[0.95rem]' : 'text-sm'}`}>
                {prelude.map((line, i) => (
                  <span key={i} className={`transition-colors duration-300 ${stage === 'PRELUDE' && clock.sentence === i ? 'text-paper' : 'text-paper-dim'}`}>
                    {line}{' '}
                  </span>
                ))}
              </p>
            </div>
          )}

          <details className="desk-details mt-4">
          <summary>Chapters · {scenes.length}</summary>
          <nav className="mt-2 flex flex-wrap gap-1.5" aria-label="Acts">
            {scenes.map((sc, i) => (
              <button
                key={i}
                type="button"
                onClick={() => clock.go(firstShotOf(i))}
                aria-current={!before && i === sceneIndex ? 'step' : undefined}
                className={`cursor-pointer rounded-sm border px-2 py-1 font-type text-xs transition-colors ${
                  !before && i === sceneIndex ? 'border-lamp text-lamp' : !before && i < sceneIndex ? 'border-rule text-paper-dim hover:text-paper' : 'border-rule text-paper-dim hover:text-paper'
                }`}
              >
                <span className="mr-1.5 font-slab">{ROMAN[i] ?? i + 1}</span>
                {sc.title}
              </button>
            ))}
          </nav>
          </details>

          {!before && current && (
            <>
              {scene.place && <p className="mt-5 font-type text-sm text-lamp">{scene.offChart ? `${scene.place} (off the chart)` : scene.place}</p>}
              <h3 className={`${scene.place ? 'mt-0.5' : 'mt-5'} font-slab text-xl leading-tight text-paper`}>{scene.title}</h3>
              <p className="font-type text-sm text-lamp">{scene.when}</p>
              <ol className="mt-3 space-y-3">
                {shots
                  .filter((fs) => fs.sceneIndex === sceneIndex && fs.index <= index)
                  .map((fs) => {
                    const live = fs.index === index;
                    const adv = fs.shot.advice;
                    // A document's advice is headed by the person that passage records, as its report was.
                    const spoke = adv && briefing.advisors.find((a) => a.role === adv.advisorRole);
                    const recorded = adv && spoke?.document ? briefing.nodes[adv.nodeId]?.records : undefined;
                    const who = spoke && (recorded ? { ...spoke, rank: recorded.rank, name: recorded.name, portrait: recorded.portrait } : spoke);
                    const stamp = timeOf(fs.shot.clock);
                    const nText = splitSentences(fs.shot.text).length;
                    const said = live ? reading : -1;
                    return (
                      <li key={fs.index} ref={live ? nowRef : undefined} className={`transition-opacity duration-500 ${live ? '' : 'opacity-45'}`}>
                        {stamp && (
                          <p className="mb-0.5 font-type text-[0.72rem] text-lamp tabular-nums">
                            {stamp.time}, {stamp.zone}
                            {stamp.since && <span className="text-paper-dim"> ({stamp.since})</span>}
                          </p>
                        )}
                        <p className={`font-type leading-[1.65] text-paper ${live ? 'text-[1.02rem]' : 'text-sm'}`}>
                          <ShotText shot={fs.shot} now={said} />
                          <InferenceMark inference={fs.shot.inference} className="ml-2" />
                          <LegendMark legend={briefing.legend} className="ml-2" />
                        </p>
                        {fs.shot.words && (
                          <figure className={`mt-2.5 border-l-2 border-paper-dim/60 pl-3 ${said >= nText ? '' : said >= 0 ? 'opacity-55' : ''} transition-opacity duration-300`}>
                            <blockquote className={`font-type italic leading-[1.6] text-paper ${live ? 'text-[0.98rem]' : 'text-sm'}`}>
                              <span className={said >= nText ? 'sentence-now' : undefined}>“{fs.shot.words.text}”</span>
                            </blockquote>
                            <figcaption className="mt-1 font-type text-xs leading-snug text-paper-dim">
                              <span className="text-paper">{fs.shot.words.by}</span>
                              {fs.shot.words.where && <>, {fs.shot.words.where}</>}
                              {fs.shot.words.given && <span className="block">{fs.shot.words.given}</span>}
                            </figcaption>
                          </figure>
                        )}
                        {adv && who && (
                          <figure className="replay-pop mt-2.5 flex gap-3 border-l pl-3" style={{ borderLeftColor: VERDICT[adv.verdict].color, borderLeftWidth: 3 }}>
                            <Likeness portrait={who.portrait} name={`${who.rank} ${who.name}`} frame={ROLE_META[who.role].color} className="h-[4.5rem] w-[3.6rem] shrink-0" />
                            <div className="min-w-0">
                              <figcaption className="flex flex-wrap items-baseline gap-x-2 font-slab text-xs text-paper-dim">
                                <span className="text-paper">
                                  {who.rank} {who.name}
                                </span>
                                <span className="rounded-[2px] px-1.5 py-px text-[0.68rem] tracking-[0.1em] text-ink uppercase" style={{ background: VERDICT[adv.verdict].color }}>
                                  {VERDICT[adv.verdict].stamp}
                                </span>
                              </figcaption>
                              <blockquote className="mt-1 font-type text-sm leading-snug text-paper-dim">“{adv.said}”</blockquote>
                              <p className="mt-0.5 font-type text-[0.7rem] text-paper-dim">{recorded ? 'As the document records him. ' : ''}In the briefing: {briefing.nodes[adv.nodeId]?.title}</p>
                            </div>
                          </figure>
                        )}
                      </li>
                    );
                  })}
              </ol>
              {marks.length > 0 && (
                <ul className="mt-3 space-y-1 font-type text-xs leading-relaxed text-paper-dim" aria-label="How inferred sentences are marked">
                  {marks.map((by) => (
                    <li key={by}>
                      <span className={`sentence-inferred inference-${by.toLowerCase()} text-paper`}>Underlined like this</span>: {INFERENCE_LABEL[by].long}
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {ended && (
            <div ref={resultRef} className="replay-pop mt-5 border-t border-lamp/60 pt-3">
              <p className="font-type text-sm text-paper-dim">{story ? 'How the story ends' : 'How it ended'}</p>
              <p className="mt-1 font-slab text-lg leading-snug text-paper">{replay.result.text}<Cite briefing={briefing} ids={replay.result.sourceIds} /></p>
            </div>
          )}

          {tally.length > 0 && (
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-rule pt-3">
              {tally.map((entry) => (
                <div key={entry.label}>
                  <dt className="font-type text-[0.7rem] leading-tight text-paper-dim">{entry.label}</dt>
                  <dd className="font-slab text-lg leading-tight tabular-nums" style={{ color: COLOR[entry.allegiance] }}>
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <details className="mt-6 border-t border-rule">
            <summary className="cursor-pointer px-3.5 py-2.5 font-slab text-sm text-paper">
              References and caveats
              <span className="ml-2 font-type text-xs text-paper-dim">Evidence for each act</span>
            </summary>
            <div className="border-t border-rule px-3.5 pt-3 pb-4">
              <p className="font-type text-xs leading-relaxed text-paper-dim">
                The story above is told plainly. Here is what each part of it rests on. Forces are put at the places the sources name; the tracks between those places, the formations and the look of the fighting are a reconstruction.
              </p>
              {current?.shot.caveat && (
                <p className="mt-3 border-l-2 border-lamp/70 pl-2.5 font-type text-sm leading-relaxed text-paper">
                  <span className="block font-slab text-xs text-lamp">On what is being told now</span>
                  {current.shot.caveat}
                  <Cite briefing={briefing} ids={current.shot.sourceIds} />
                </p>
              )}
              {!committed.isHistorical && (
                <p className="mt-3 font-type text-sm leading-relaxed text-paper-dim">
                  <span className="block font-slab text-xs text-paper">{historical?.inference ? 'The reading of the evidence' : story ? 'The order in the story' : 'The order that was given, and why'}</span>
                  {replay.otherwise.text}
                  <Cite briefing={briefing} ids={replay.otherwise.sourceIds} />
                  <InferenceMark inference={replay.otherwise.inference} className="ml-2" />
                </p>
              )}
              {scenes.map((sc, si) => (
                <section key={si}>
                  <h4 className="mt-4 font-slab text-sm text-paper">
                    {ROMAN[si] ?? si + 1}. {sc.title} <span className="font-type text-xs text-paper-dim">{sc.when}</span>
                  </h4>
                  <ol className="mt-1.5 space-y-2">
                    {sc.shots.map((sh, hi) => (
                      <li key={hi} className="font-type text-xs leading-relaxed text-paper-dim">
                        <ShotText shot={sh} />
                        <Cite briefing={briefing} ids={sh.sourceIds} />
                        <InferenceMark inference={sh.inference} className="ml-2" />
                        {sh.caveat && <span className="mt-0.5 block text-paper">{sh.caveat}</span>}
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
              <h4 className="mt-4 font-slab text-sm text-paper">The forces shown</h4>
              <ul className="mt-1.5 space-y-0.5 font-type text-xs leading-relaxed text-paper-dim">
                {replay.forces.map((f) => (
                  <li key={f.forceId}>
                    <span style={{ color: COLOR[f.allegiance] }}>{f.label}</span>
                    {f.strength !== undefined && `, ${f.strength.toLocaleString('en-GB')} ${f.counted ?? 'men'}`}
                    <Cite briefing={briefing} ids={f.sourceIds} />
                    <InferenceMark inference={f.inference} className="ml-2" />
                  </li>
                ))}
              </ul>
              {replay.ground && (
                <p className="mt-3 font-type text-xs leading-relaxed text-paper-dim">
                  <span className="text-paper">The works drawn on the chart. </span>
                  {replay.ground.note}
                  <Cite briefing={briefing} ids={replay.ground.sourceIds} />
                </p>
              )}
              {replay.works && <WorksNote replay={replay} />}
              <p className="mt-3 font-type text-xs leading-relaxed text-paper-dim">
                <span className="text-paper">{story ? 'How the story ends. ' : 'How it ended. '}</span>
                {replay.result.text}
                <Cite briefing={briefing} ids={replay.result.sourceIds} />
              </p>
            </div>
          </details>
        </div>}

        {/* Always in reach */}
        <div className="replay-controls shrink-0 border-t border-rule bg-ink px-5 py-3">
          <div className="flex h-2.5 items-stretch gap-1" role="group" aria-label="Shots">
            {scenes.map((sc, si) => (
              <div key={si} className="flex gap-px" style={{ flexGrow: sc.shots.length, flexBasis: 0 }}>
                {sc.shots.map((_, hi) => {
                  const flat = firstShotOf(si) + hi;
                  const done = !before && (flat < index || ended);
                  const live = stage === 'SHOW' && flat === index;
                  return (
                    <button key={hi} type="button" onClick={() => clock.go(flat)} aria-label={`${sc.title}, part ${hi + 1}`} className="relative flex-1 cursor-pointer overflow-hidden bg-rule hover:bg-paper-dim/60">
                      <span className="absolute inset-y-0 left-0 bg-lamp" style={{ width: done ? '100%' : live ? `${Math.min(100, (clock.t / clock.seconds) * 100)}%` : '0%' }} />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="replay-transport mt-3 flex flex-wrap items-center gap-2">
            <button type="button" className="icon-btn" aria-label="Back one step" title="Back one step (←)" onClick={() => clock.go(index - 1)} disabled={before}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M3 3h2v10H3zM14 3v10L6 8z" />
              </svg>
            </button>
            <button type="button" className="order-btn min-w-28 px-3! py-1.5!" onClick={() => (ended ? clock.again() : clock.playing ? clock.pause() : clock.play())}>
              {ended ? 'Watch again' : clock.playing ? 'Pause' : 'Play'}
            </button>
            <button type="button" className="icon-btn" aria-label="On one step" title="On one step (→)" onClick={() => clock.go(before ? 0 : index + 1)} disabled={ended || (stage === 'SHOW' && index === shots.length - 1)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M11 3h2v10h-2zM2 3v10l8-5z" />
              </svg>
            </button>
            <label className="ml-auto flex cursor-pointer items-center gap-1.5 font-type text-xs text-paper-dim">
              <input type="checkbox" className="accent-(--color-lamp)" checked={voiceOn} onChange={(e) => setVoiceOn(e.target.checked)} />
              Voice
            </label>
            <label className="flex cursor-pointer items-center gap-1.5 font-type text-xs text-paper-dim">
              <input type="checkbox" className="accent-(--color-lamp)" checked={soundOn} onChange={(e) => setSoundOn(e.target.checked)} />
              Sound
            </label>
          </div>
          {expanded && <div className="mt-2 font-slab text-xs text-paper-dim">
            <button type="button" className="room-btn" aria-pressed={voiceState==='ready'||voiceState==='preparing'} onClick={()=>{
              if(voiceState==='off'||voiceState==='failed'){
                setVoiceOn(true);
                local.enable();
              }else{
                local.dispose();
                setVoiceState('off');
              }
            }}>Local neural voice · {voiceState==='failed'?'Retry':voiceState==='off'?'Enable':voiceState==='ready'?'Ready':'Preparing…'}</button>
            <p className="mt-1">{voiceState==='failed'?'Local voice unavailable. Using browser speech.':'Kokoro · English · downloads a model (about 100 MB). Browser speech handles unprepared shots.'}</p>
          </div>}
          <div className="replay-links mt-2 flex flex-wrap items-center gap-1 [&_button]:px-1.5 [&_button]:text-xs">
            {!expanded && <button type="button" className="room-btn" aria-pressed={cinema} onClick={()=>setCinema(!cinema)}>{cinema?'Exit cinema':'Cinema'}</button>}
            <button className="room-btn" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide details' : 'Replay details'}</button>
            <button type="button" aria-haspopup="dialog" className="room-btn border-lamp/60! text-lamp!" onClick={() => { clock.pause(); setReadingPapers(true); }}>
              Debrief
            </button>
            {journal ? <button type="button" className="room-btn" onClick={onReturn}>{journal}</button> : <>
            <button type="button" className="room-btn" aria-label={paired ? 'Compare orders' : 'Back to briefing'} onClick={onReturn}>
              {paired ? 'Compare orders' : 'Briefing'}
            </button>
            {expanded && <button type="button" className="room-btn" onClick={onRestart}>
              Start again
            </button>}
            </>}
            {expanded && onExit && (
              <button type="button" className="room-btn" onClick={onExit}>
                Scenarios
              </button>
            )}
          </div>
        </div>
      </aside>
      {readingPapers && <DebriefDialog briefing={briefing} committed={committed} close={() => setReadingPapers(false)} />}

      <div className={`flex min-h-0 min-w-0 flex-col ${expanded ? 'basis-[46dvh] md:flex-1 md:basis-0' : 'flex-1'}`}>
      <div className="@container/stage relative min-h-0 min-w-0 flex-1" data-stage={chart}>
        {/* The chart (or the desk, where no chart reaches); on a cut the outgoing one fades over the incoming */}
        {[{ which: chart, out: false }, ...(cutFrom ? [{ which: cutFrom, out: true }] : [])].map(({ which, out }) => (
          <div key={`stage-${which}`} className="absolute inset-0" inert={out} style={out ? { opacity: fade, pointerEvents: 'none' } : undefined}>
            {which === 'OFF' ? (
              <Desk onInspect={clock.pause} briefing={briefing} place={(out ? shots[index - 1] : current)?.scene.place} act={ROMAN[(out ? shots[index - 1] : current)?.sceneIndex ?? 0] ?? ''} title={(out ? shots[index - 1] : current)?.scene.title ?? ''} time={timeOf((out ? shots[index - 1] : current)?.shot.clock)} when={(out ? shots[index - 1] : current)?.shot.when ?? (out ? shots[index - 1] : current)?.scene.when} shot={(out ? shots[index - 1] : current)?.shot} />
            ) : out ? (
              <ReplayMap {...mapProps} theaterId={which} shot={index - 1} t={shotSeconds(shots[index - 1]!.shot)} seconds={shotSeconds(shots[index - 1]!.shot)} playing={false} jump={clock.jump} ghost />
            ) : (
              <ReplayMap {...mapProps} theaterId={which} ended={ended} shot={before ? -1 : index} t={clock.t} seconds={clock.seconds} playing={clock.playing} jump={clock.jump} />
            )}
          </div>
        ))}

        {chart !== 'OFF' && (
          <div className="pointer-events-none absolute top-3 bottom-3 left-3 flex flex-col gap-3" style={{ width: exhibit ? `min(${EXHIBIT_SHARE * 100}%, ${EXHIBIT_MAX_PX}px)` : undefined, maxWidth: '70%' }}>
            <div className="hud-panel replay-act self-start px-2.5! py-1.5!">
              <div className="font-slab text-xs text-paper-dim">{before ? 'Before the action' : `Act ${ROMAN[sceneIndex] ?? sceneIndex + 1} of ${ROMAN[scenes.length - 1] ?? scenes.length}`}</div>
              {!before && place && <div className="font-slab text-lg leading-tight text-lamp">{place}</div>}
              <div className="font-slab text-sm leading-tight text-paper">{before ? replay.title : scene.title}</div>
              {/* A telling by the clock: the moment as the place kept it, and how long that is from the replay's zero */}
              {!before && now ? (
                <>
                  <div className="mt-0.5 font-slab text-base leading-tight text-paper tabular-nums">
                    {now.date}, <span className="text-lamp">{now.time}</span>
                  </div>
                  <div className="font-type text-[0.7rem] text-paper-dim">{now.zone}</div>
                  {now.since && <div className="font-type text-xs text-paper">{now.since}</div>}
                </>
              ) : !before && current?.shot.when ? (
                <>
                  <div className="font-slab text-base leading-tight text-lamp tabular-nums">{current.shot.when}</div>
                  <div className="font-type text-[0.68rem] text-paper-dim tabular-nums">{scene.when}</div>
                </>
              ) : (
                <div className="font-type text-xs text-lamp tabular-nums">{before ? `${briefing.setting.dateLabel}, ${briefing.setting.localTime}` : scene.when}</div>
              )}
            </div>
            {/* A paper or a photograph laid beside the telling while this shot is told */}
            {exhibit && !before && !ended && (
              <div key={exhibit.exhibitId} className="replay-pop pointer-events-auto relative z-10 flex min-h-0 flex-1 items-start">
                <ExhibitCard onInspect={clock.pause} briefing={briefing} exhibit={exhibit} />
              </div>
            )}
          </div>
        )}

        {portrait && <figure key={portrait[0]} className="pointer-events-none absolute right-5 top-5 hidden items-center gap-3 bg-linear-to-l from-black/85 via-black/65 to-transparent py-2 pl-10 pr-2 text-right @3xl/stage:flex">
          <figcaption className="font-slab text-lg text-paper">{portrait[1]}
            <span className="block font-type text-xs text-lamp">{portrait[2]}</span>
          </figcaption>
          <img className="h-20 w-16 border border-[#ceb27c] object-cover object-top" src={`${import.meta.env.BASE_URL}exhibits/${briefing.battleId}/portraits/${portrait[0]}.jpg`} alt=""/>
        </figure>}
        {/* Each act opens with its title across the chart. */}
        {opened && chart !== 'OFF' && (
          <div key={sceneIndex} className="replay-title pointer-events-none absolute inset-x-0 top-[18%] px-6 text-center" style={exhibit ? { paddingLeft: `min(${EXHIBIT_SHARE * 100}%, ${EXHIBIT_MAX_PX}px)` } : undefined}>
            <p className="font-slab text-sm tracking-[0.3em] text-lamp uppercase">Act {ROMAN[sceneIndex] ?? sceneIndex + 1}</p>
            {/* A cut is announced by the place it cuts to */}
            {cut && place && <p className="on-flag mt-1 font-slab text-5xl text-lamp md:text-6xl">{place}</p>}
            <p className={`on-flag mt-1 font-slab text-paper ${cut ? 'text-2xl md:text-3xl' : 'text-4xl md:text-5xl'}`}>{scene.title}</p>
            <p className="on-flag mt-2 font-type text-base text-paper">{scene.when}</p>
          </div>
        )}
        {ended && (
          <div className="replay-title-in pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/90 to-transparent px-4 pt-12 pb-6 text-center @lg/stage:px-8 @lg/stage:pb-12">
            <p className="on-flag mx-auto max-w-[42ch] text-balance font-slab text-[clamp(1rem,4cqw,2.25rem)] leading-tight text-paper">{replay.result.text}</p>
          </div>
        )}
        {expanded && !clock.playing && !ended && !(chart === 'OFF' && exhibit) && (
          <button type="button" onClick={clock.play} className="absolute inset-0 grid cursor-pointer place-items-center bg-ink/15" style={{ paddingLeft: exhibit ? `min(${EXHIBIT_SHARE * 100}%, ${EXHIBIT_MAX_PX}px)` : undefined }} aria-label="Play">
            <span className="hud-panel grid h-16 w-16 place-items-center text-lamp">
              <svg width="26" height="26" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4 2v12l10-6z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      {expanded && <ReplayTimeline replay={replay} scene={before ? -1 : sceneIndex} shot={before ? -1 : index} names={scenes.map((sc, i) => `${ROMAN[i] ?? i + 1}. ${sc.title}: ${sc.when}`)} onAct={(i) => clock.go(firstShotOf(i))} />}
      </div>
    </div>
  );
}

/**
 * A shot's words, with each sentence that is a reading rather than record underlined as a transcript
 * underlines it (dotted for a scholar's, dashed for the project's): all of them when the shot as a
 * whole is one.
 */
function ShotText({ shot, now = -1 }: { shot: ReplayShot; /** The sentence being read, to light it as a transcript does; -1 for none. */ now?: number }) {
  if (!shot.inferred && !shot.inference && now < 0) return <>{shot.text}</>;
  const by = new Map((shot.inferred ?? []).map((m) => [m.sentence, m.by]));
  return (
    <>
      {splitSentences(shot.text).map((s) => {
        const mark = shot.inference?.by ?? by.get(s.index);
        const lit = now < 0 ? '' : s.index === now ? 'sentence-now' : 'sentence-wait';
        return mark ? (
          <span key={s.index} className={`sentence-inferred inference-${mark.toLowerCase()} ${lit}`} title={INFERENCE_LABEL[mark].long}>
            {s.text}
          </span>
        ) : (
          <span key={s.index} className={lit || undefined}>
            {s.text}
          </span>
        );
      })}
    </>
  );
}

/** Seconds from the replay's zero to a clock, when both can be read. */
function sinceOfClock(c: ReplayClock, zero: ReplayClock): number | undefined {
  const [a, b] = [clockSeconds(c), clockSeconds(zero)];
  return a === undefined || b === undefined ? undefined : a - b;
}

/**
 * Where the telling goes that no chart of the briefing reaches: a plain desk, with the place set large,
 * the clock, and the paper or the words of the shot given the room. Nothing of the place is pictured.
 */
function Desk({ onInspect, briefing, place, act, title, time, when, shot }: { onInspect: () => void; briefing: FactionBriefing; place?: string; act: string; title: string; time?: { date: string; time: string; zone: string; since?: string }; when?: string; shot?: ReplayShot }) {
  const exhibit: Exhibit | undefined = shot?.exhibit ? briefing.exhibits?.find((x) => x.exhibitId === shot.exhibit) : undefined;
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-panel px-8 pt-7 pb-6">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b border-rule pb-4">
        <div className="min-w-0">
          <p className="font-slab text-sm text-paper-dim">
            Act {act} (off the chart)
          </p>
          <p className="font-slab text-4xl leading-tight text-lamp md:text-5xl">{place ?? title}</p>
          {place && <p className="mt-1 font-slab text-base text-paper">{title}</p>}
        </div>
        <div className="text-right">
          {time ? (
            <>
              <p className="font-slab text-2xl leading-tight text-paper tabular-nums">
                {time.date}, <span className="text-lamp">{time.time}</span>
              </p>
              <p className="font-type text-xs text-paper-dim">{time.zone}</p>
              {time.since && <p className="font-type text-sm text-paper">{time.since}</p>}
            </>
          ) : (
            when && <p className="font-type text-sm text-lamp">{when}</p>
          )}
        </div>
      </div>
      <p className="mt-2 font-type text-xs text-paper-dim">This part of the telling happens where no chart of this briefing reaches. Nothing of the place is drawn.</p>
      <div className="flex min-h-0 flex-1 items-center justify-center py-4">
        {exhibit ? (
          <div key={exhibit.exhibitId} className="replay-pop flex h-full max-h-full w-full max-w-[52rem] items-center justify-center">
            <ExhibitCard onInspect={onInspect} briefing={briefing} exhibit={exhibit} />
          </div>
        ) : shot?.words ? (
          <figure key={shot.text} className="replay-pop max-w-[44rem] border-l-2 border-paper-dim/60 pl-6">
            <blockquote className="font-type text-2xl leading-snug text-paper italic">“{shot.words.text}”</blockquote>
            <figcaption className="mt-3 font-type text-sm text-paper-dim">
              <span className="text-paper">{shot.words.by}</span>
              {shot.words.where && <>, {shot.words.where}</>}
              {shot.words.given && <span className="block">{shot.words.given}</span>}
            </figcaption>
          </figure>
        ) : null}
      </div>
    </div>
  );
}

/** Where the replay's field works come from: which sheets were traced, and what is this project's own trace. */
function WorksNote({ replay }: { replay: ReplayData }) {
  const works = replay.works ?? [];
  const sheets = [...new Set(works.flatMap((w) => (w.basis === 'SURVEYED' && w.tracedFrom ? [w.tracedFrom] : [])))];
  const drawn = works.some((w) => w.basis === 'RECONSTRUCTED');
  return (
    <p className="mt-3 font-type text-xs leading-relaxed text-paper-dim">
      <span className="text-paper">The trenches and works. </span>
      {sheets.length > 0 && `Traced from: ${sheets.join('; ')}. `}
      {drawn && `${sheets.length > 0 ? 'The others run' : 'They run'} by the places the sources name, and their trace between those places is a reconstruction. `}
      The teeth of a trench, the crosses of wire and every shell hole are map symbols, not a survey: where each shell fell is not recorded.
    </p>
  );
}
