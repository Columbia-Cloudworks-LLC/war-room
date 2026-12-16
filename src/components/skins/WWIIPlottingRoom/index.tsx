import { useEffect, useMemo, useRef, useState } from 'react';
import { useBriefingPlayer } from '../../../hooks/useBriefingPlayer';
import { useNarration } from '../../../hooks/useNarration';
import type { MapFeature } from '../../../types/briefing';
import { stageFor } from '../../../lib/staging';
import { dockInset, NO_INSET, PANEL_PX, useWide } from '../../dock';
import type { SkinProps } from '../types';
import { DecisionGate } from './DecisionGate';
import { Invitation, PairedDebrief } from './AcrossTheLines';
import { LegendMark } from './Citations';
import { CommanderLikeness, Likeness } from './Likeness';
import { usePreload } from './preload';
import { Replay } from './replay/Replay';
import { ROLE_META } from './roles';
import { TheaterMap } from './TheaterMap';
import { TranscriptPanel } from './TranscriptPanel';

/**
 * How the room opens. INTRO: the chart alone, on the whole theater, with the introduction docked where
 * the scenario list stood. "Begin" fades the introduction (FADING), then the chart and report strip settle (ARRANGING), and only then does the briefing start and the camera fly in (OPEN).
 */
type Scene = 'INTRO' | 'FADING' | 'ARRANGING' | 'OPEN';
const FADE_MS = 400;
/** Give the chart its final size before the camera leaves the opening view. */
const ARRANGE_MS = 560;

/**
 * The 1944 plotting room: a chart table under a lamp, wax-pencil plots, and a
 * typed transcript. Owns look, motion and sound; owns no history.
 */
export function WWIIPlottingRoom({ briefing, scenarioTitle, casting, onExit, across, chapter }: SkinProps) {
  const player = useBriefingPlayer(briefing);
  const narration = useNarration(briefing.briefingId, casting);
  const [scene, setScene] = useState<Scene>('INTRO');
  const entered = scene === 'OPEN';
  /** The chart and caption are in (or on their way in). */
  const laidOut = scene === 'ARRANGING' || scene === 'OPEN';
  const wide = useWide();
  useEffect(() => {
    if (scene !== 'FADING' && scene !== 'ARRANGING') return;
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setScene(scene === 'FADING' ? 'ARRANGING' : 'OPEN'), still ? 0 : scene === 'FADING' ? FADE_MS : ARRANGE_MS);
    return () => window.clearTimeout(timer);
  }, [scene]);
  const [voiceOn, setVoiceOn] = useState(chapter?.voiceOn ?? across?.voiceOn ?? true);
  const [revealed, setRevealed] = useState(false);

  // Nothing begins until all the briefing will show has been fetched and decoded.
  const preload = usePreload(briefing);
  /** Said only when the wait is long enough to notice. */
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    if (preload.ready) return setWaiting(false);
    const timer = window.setTimeout(() => setWaiting(true), 300);
    return () => window.clearTimeout(timer);
  }, [preload.ready]);
  const beginBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (preload.ready && scene === 'INTRO') beginBtn.current?.focus({ preventScroll: true });
  }, [preload.ready, scene]);

  const { node, phase } = player;
  const advisor = briefing.advisors.find((a) => a.role === node.advisorRole);
  const total = Object.keys(briefing.nodes).length;
  const commanderName = briefing.commander ? `${briefing.commander.rank} ${briefing.commander.name}` : briefing.commanderTitle;

  // Returning from orders or the replay should preserve a paused report.
  const lastSpoken = useRef<string | null>(null);
  const { play, stop } = narration;
  useEffect(() => {
    if (!entered || !voiceOn) lastSpoken.current = null;
    if (!entered || !voiceOn || phase !== 'BRIEFING') stop();
    else if (lastSpoken.current !== node.nodeId) {
      lastSpoken.current = node.nodeId;
      play(node);
    }
  }, [entered, voiceOn, phase, node, play, stop]);

  // What the advisor is showing: the sentence being spoken, or one the user has picked to look at again.
  const [picked, setPicked] = useState<{ nodeId: string; index: number } | null>(null);
  const [guided, setGuided] = useState(false);
  const [selected, setSelected] = useState<MapFeature | null>(null);
  const selectedSentence = picked?.nodeId === node.nodeId ? picked.index : guided ? 0 : -1;
  const activeSentence = narration.speaking && narration.sentenceIndex >= 0 ? narration.sentenceIndex : selectedSentence;
  // Keep the last line in view when a spoken report finishes in the reader.
  useEffect(() => {
    if (guided && narration.speaking && narration.sentenceIndex >= 0 && lastSpoken.current === node.nodeId) {
      setPicked({ nodeId: node.nodeId, index: narration.sentenceIndex });
    }
  }, [guided, node, narration.speaking, narration.sentenceIndex]);
  const stage = useMemo(() => stageFor(node, activeSentence, briefing.mapFeatures), [node, activeSentence, briefing.mapFeatures]);
  const pickSentence = (index: number) => {
    stop();
    setPicked({ nodeId: node.nodeId, index });
  };
  const pause = () => {
    if (narration.speaking && activeSentence >= 0) pickSentence(activeSentence);
    else stop();
  };

  // A link straight into the replay (?replay=1, or ?replay=other for the telling a different order gets;
  // &shot=4&u=0.5 opens it paused on that moment, &voice=0 without the narrator): the order is given at once and the room is skipped.
  const [direct, setDirect] = useState(() => {
    const q = new URLSearchParams(window.location.search);
    const mode = q.get('replay');
    if (chapter || !mode || !briefing.replay) return null;
    const choice = briefing.decisionGate.choices.find((c) => c.isHistorical === (mode !== 'other'));
    const shot = q.get('shot');
    return choice ? { choiceId: choice.choiceId, silent: q.get('voice') === '0', start: shot === null ? undefined : { index: Number(shot) || 0, u: Number(q.get('u')) || 0 } } : null;
  });
  const { commit, committed } = player;
  const directDone = useRef(false);
  useEffect(() => {
    if (!direct || directDone.current || !preload.ready || committed || scene !== 'INTRO') return;
    directDone.current = true;
    setScene('OPEN');
    commit(direct.choiceId);
  }, [direct, preload.ready, committed, scene, commit]);

  const reports = useRef<HTMLDialogElement>(null);
  const [followUps, setFollowUps] = useState(false);
  const reportList = followUps ? node.keywordAnchors.flatMap(a => briefing.nodes[a.targetNodeId] ?? []) : Object.values(briefing.nodes);
  const openReports = (follow: boolean) => {
    setFollowUps(follow);
    reports.current?.showModal();
  };
  const [mapOnly, setMapOnly] = useState(false);
  const [split, setSplit] = useState(42);
  const [inspect, setInspect] = useState(false);
  const inspecting = phase === 'GATE' && inspect;
  const reading = laidOut && !mapOnly && !inspecting;
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || (phase !== 'BRIEFING' && !inspecting) || document.querySelector('dialog[open]')) return;
      if (selected) setSelected(null);
      else if (inspecting) setInspect(false);
      else if (mapOnly) setMapOnly(false);
      else if (guided) setGuided(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [phase, selected, guided, mapOnly, inspecting]);
  const restart = () => {
    setDirect(null);
    setRevealed(false);
    setSelected(null);
    setGuided(false);
    setMapOnly(false);
    setPicked(null);
    player.restart();
    setScene('INTRO');
  };

  return (
    <div className="relative flex h-dvh flex-col bg-ink text-paper">

      {laidOut && !inspecting && <header inert={phase !== 'BRIEFING'} className="room-head">
        {onExit && <button className="icon-btn" aria-label={chapter ? 'Journal' : 'Scenarios'} title={chapter ? 'Journal' : 'Scenarios'} onClick={onExit}>←</button>}
        <h1 title={chapter?.heading ?? scenarioTitle}>{scenarioTitle?.split(': ')[0] ?? briefing.setting.location}</h1>
        <span className="room-date" title={briefing.setting.localTime}>{briefing.setting.dateLabel}<span className="hidden xl:inline"> · {briefing.setting.localTime}</span></span>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {mapOnly && <button className="quiet-action" onClick={() => { setSelected(null); setMapOnly(false); }}>Show report</button>}
          <button className="quiet-action" aria-haspopup="dialog" onClick={() => openReports(false)}>
            Reports <span className="text-paper-dim">{player.heard.size}/{total}</span>
            <span aria-hidden>⌄</span>
          </button>
          <button className="order-btn" aria-label={committed ? 'See outcome' : 'Review orders'} onClick={() => {
            setInspect(false);
            pause();
            player.openGate();
          }}>
            {committed ? 'See outcome' : <><span className="hidden sm:inline">Review </span><span className="capitalize sm:normal-case">orders</span></>}
          </button>
        </div>
      </header>}

      <main className={`briefing-room ${reading && guided ? 'expanded' : ''}`}
        inert={!laidOut || (phase !== 'BRIEFING' && !inspecting)}
        style={{ '--split': `${split}dvh` } as React.CSSProperties}>
        <div className="briefing-chart">
          <TheaterMap theaterId={briefing.theaterId} nodeId={node.nodeId} mapState={stage.mapState} features={briefing.mapFeatures}
            staging={{ briefing, stage, guided, pause }} selectedId={selected?.featureId}
            onSelect={f => {
              pause();
              setSelected(f === selected ? null : f);
            }}
            onTogglePanel={inspecting ? undefined : () => { setSelected(null); setMapOnly(!mapOnly); }}
            mapOnly={mapOnly}
            opening={entered ? undefined : laidOut ? NO_INSET : dockInset(wide)}
          />
        </div>
        {reading && guided && <div role="separator" aria-orientation="horizontal" aria-label="Resize map" tabIndex={0}
          aria-valuemin={30} aria-valuemax={65} aria-valuenow={split}
          className="grid h-5 shrink-0 touch-none cursor-row-resize place-items-center bg-panel md:hidden"
          onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={e => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              const top = e.currentTarget.parentElement!.getBoundingClientRect().top;
              setSplit(Math.min(65, Math.max(30, Math.round(100 * (e.clientY - top) / window.innerHeight))));
            }
          }}
          onKeyDown={e => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
            e.preventDefault();
            setSplit(Math.min(65, Math.max(30, split + (e.key === 'ArrowUp' ? -5 : 5))));
          }}>
          <span className="h-1 w-10 rounded-full bg-paper-dim/60" />
        </div>}
        {(reading || selected) && <TranscriptPanel key={node.nodeId} briefing={briefing} node={node} advisor={advisor}
          voice={casting[node.advisorRole]} speaking={narration.speaking} sentenceIndex={activeSentence}
          onPickSentence={pickSentence} guided={guided} onToggleReader={() => setGuided(!guided)}
          selected={selected} backToMap={!reading} onDismiss={() => setSelected(null)} onFollowUp={() => openReports(true)}
          voiceOn={voiceOn} narrationAvailable={narration.available} onStepBack={() => { stop(); setPicked(null); player.stepBack(); }}
          onPlay={() => { setPicked(null); play(node); }} onStop={pause}
          onToggleVoice={() => { if (voiceOn) pause(); else setPicked(null); setVoiceOn(!voiceOn); }} />}
      </main>

      <dialog ref={reports} className="report-picker" aria-labelledby="reports-heading">
        <header>
          <h2 id="reports-heading">{followUps ? 'Ask a follow-up' : `Reports · ${player.heard.size} of ${total} read`}</h2>
          <button className="icon-btn" aria-label="Close reports" onClick={() => reports.current?.close()}>×</button>
        </header>
        {reportList.map(n => {
          const author = briefing.advisors.find(a => a.role === n.advisorRole);
          const speaker = n.records ?? author;
          const warm = () => { if (voiceOn) narration.prefetch(n); };
          return <button key={n.nodeId} className="inquiry" aria-current={n === node}
            onPointerEnter={warm} onFocus={warm} onClick={() => {
              reports.current?.close();
              setMapOnly(false);
              setSelected(null);
              if (n !== node) { stop(); setPicked(null); }
              player.goTo(n.nodeId);
            }}>
            <Likeness portrait={speaker?.portrait} name={speaker?.name ?? n.advisorRole}
              frame={ROLE_META[n.advisorRole].color} className="h-12 w-10 shrink-0" />
            <span className="min-w-0">
              <span className="block font-slab text-lg leading-tight">{n.title}</span>
              <span className="mt-1 block text-xs text-paper-dim">{speaker?.name ?? ROLE_META[n.advisorRole].label}</span>
            </span>
            <span className="ml-auto text-xs">{n === node ? 'Current' : player.heard.has(n.nodeId) ? 'Read' : '→'}</span>
          </button>;
        })}
      </dialog>

      {phase === 'DEBRIEF' && committed && across && !direct && !revealed ? (
        across.first ? (
          <PairedDebrief first={across.first} second={{ briefing, casting, committed }}
            restart={() => across.changeSide(undefined, voiceOn)} onExit={onExit} />
        ) : (
          <Invitation across={across} order={{ briefing, casting, committed }} voiceOn={voiceOn} reveal={() => setRevealed(true)} />
        )
      ) : phase === 'DEBRIEF' && player.committed && briefing.replay ? (
        <Replay
          briefing={briefing}
          replay={briefing.replay}
          casting={casting}
          committed={player.committed}
          onReturn={player.closeGate}
          onRestart={restart}
          onExit={onExit}
          start={direct?.start}
          autoplay={!direct}
          silent={direct?.silent}
        />
      ) : phase !== 'BRIEFING' && (
        <DecisionGate
          paired={!!across}
          chapter={chapter?.heading}
          briefing={briefing}
          gate={briefing.decisionGate}
          inspecting={inspecting}
          onInspect={value => { setSelected(null); setInspect(value); }}
          committed={player.committed}
          heardCount={player.heard.size}
          totalCount={total}
          onCommit={chapter ? id => chapter.record(id, voiceOn) : player.commit}
          onReturn={player.closeGate}
          onRestart={restart}
        />
      )}

      {(scene === 'INTRO' || scene === 'FADING') && (
        <aside
          inert={scene !== 'INTRO'}
          style={{ transitionDuration: `${FADE_MS}ms`, ...(wide ? { width: PANEL_PX } : { top: '32%' }) }}
          className={`no-scrollbar absolute bottom-0 left-0 z-30 flex flex-col overflow-y-auto border-rule bg-ink/95 transition-opacity ease-in-out motion-reduce:transition-none ${wide ? 'top-0 border-x' : 'w-full border-t'} ${
            scene === 'INTRO' ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="Before the briefing"
        >
          <div className="flex-1 px-5 py-6">
            {chapter && <p className="mb-3 border-b border-rule pb-3 font-slab text-base text-paper">{chapter.heading}</p>}
            {across && <p className="mb-3 border-b border-rule pb-3 font-type text-sm text-lamp">
              {across.first ? 'First order sealed. Give your second order to compare both sides.' : 'After your order, you can hear the other side before the reveal.'}
            </p>}
            <p className="font-type text-sm text-lamp">
              {briefing.setting.dateLabel}, {briefing.setting.localTime}
            </p>
            <h2 className="mt-1 font-slab text-3xl leading-[1.1] text-paper">{briefing.setting.location}</h2>
            {briefing.legend && (
              <p className="mt-4 font-type text-sm leading-[1.7] text-paper">
                <LegendMark legend={briefing.legend} className="mr-2" />
                {briefing.legend}
              </p>
            )}
            {briefing.notice && (
              <p className="mt-4 border-l-2 border-lamp pl-3 font-type text-sm leading-[1.7] text-paper" data-notice>
                {briefing.notice}
              </p>
            )}
            <div className="mt-5">
              <CommanderLikeness portrait={briefing.commander?.portrait} flag={briefing.flag} name={commanderName} />
              <p className="mt-2 font-slab text-xl">{commanderName}</p>
              {commanderName !== briefing.commanderTitle && <p className="font-type text-sm text-paper-dim">{briefing.commanderTitle}</p>}
            </div>
            <p className="my-5 border-l-2 border-lamp pl-4 font-slab text-xl leading-snug">{briefing.decisionGate.prompt}</p>
            <p className="font-type text-sm leading-relaxed">The chart shows only what your side believes.</p>
            <details className="desk-details mt-5"><summary>{chapter ? 'Briefing participants' : 'Briefing notes'}</summary>
            <ul className="mt-4 space-y-1 font-type text-sm text-paper-dim">
              {briefing.advisors.filter((a) => !a.document).map((a) => (
                <li key={a.role} className="flex items-baseline gap-2">
                  <span aria-hidden className="w-1 shrink-0 self-stretch" style={{ background: ROLE_META[a.role].color }} />
                  {a.rank} {a.name}, {a.post}
                </li>
              ))}
            </ul>
            {!chapter && <p className="mt-6 font-type text-xs leading-relaxed text-paper-dim">{briefing.editorialNote}</p>}
            </details>
          </div>
          {/* Always in reach, however short the sheet. */}
          <div className="sticky bottom-0 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-rule bg-ink px-4 py-3">
            {waiting && !preload.ready && (
              <div role="status" className="w-full font-type text-xs text-paper-dim">
                Laying out the chart and the papers: {preload.done} of {preload.total}
                <div className="mt-1.5 h-0.5 bg-rule" aria-hidden="true">
                  <div className="h-full bg-lamp transition-[width] duration-200" style={{ width: `${preload.total ? (preload.done / preload.total) * 100 : 0}%` }} />
                </div>
              </div>
            )}
            <button ref={beginBtn} type="button" className="order-btn" onClick={() => setScene('FADING')} disabled={!preload.ready}>
              Begin the briefing
            </button>
            <label className="order-last flex w-full cursor-pointer items-center gap-2 font-type text-sm text-paper-dim">
              <input type="checkbox" className="accent-(--color-lamp)" checked={voiceOn} onChange={(e) => setVoiceOn(e.target.checked)} />
              Read the reports aloud
            </label>
            {onExit && (
              <button type="button" className="room-btn ml-auto" onClick={onExit}>
                ← {chapter ? 'Journal' : 'Scenarios'}
              </button>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
