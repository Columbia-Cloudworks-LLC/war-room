import { useEffect, useMemo, useRef, useState } from 'react';
import { useBriefingPlayer } from '../../../hooks/useBriefingPlayer';
import { useNarration } from '../../../hooks/useNarration';
import { isStaged, stageFor } from '../../../lib/staging';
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
 * the scenario list stood. "Begin" fades the introduction (FADING), then the transcript slides in and
 * the footer rises (ARRANGING), and only then does the briefing start and the camera fly in (OPEN).
 */
type Scene = 'INTRO' | 'FADING' | 'ARRANGING' | 'OPEN';
const FADE_MS = 400;
/** A little longer than the layout's own 500 ms, so the chart has its final size before the camera leaves. */
const ARRANGE_MS = 560;

/**
 * The 1944 plotting room: a chart table under a lamp, wax-pencil plots, and a
 * typed transcript. Owns look, motion and sound; owns no history.
 */
export function WWIIPlottingRoom({ briefing, casting, onExit, across, chapter }: SkinProps) {
  const player = useBriefingPlayer(briefing);
  const narration = useNarration(briefing.briefingId, casting);
  const [scene, setScene] = useState<Scene>('INTRO');
  const entered = scene === 'OPEN';
  /** The transcript and footer are in (or on their way in). */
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

  // Speak each report as the user arrives at it.
  const { play, stop } = narration;
  useEffect(() => {
    if (entered && voiceOn && phase === 'BRIEFING') play(node);
    else stop();
  }, [entered, voiceOn, phase, node, play, stop]);

  // What the advisor is showing: the sentence being spoken, or one the user has picked to look at again.
  const [picked, setPicked] = useState<{ nodeId: string; index: number } | null>(null);
  const activeSentence = narration.speaking ? narration.sentenceIndex : picked?.nodeId === node.nodeId ? picked.index : -1;
  const stage = useMemo(() => stageFor(node, activeSentence, briefing.mapFeatures), [node, activeSentence, briefing.mapFeatures]);
  const pickSentence = (index: number) => {
    stop();
    setPicked((p) => (p?.nodeId === node.nodeId && p.index === index ? null : { nodeId: node.nodeId, index }));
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
  const [mapOnly, setMapOnly] = useState(false);
  const [split, setSplit] = useState(42);
  const [inspect, setInspect] = useState(false);
  const inspecting = phase === 'GATE' && inspect;
  const reading = laidOut && !mapOnly && !inspecting;
  const restart = () => {
    setDirect(null);
    setRevealed(false);
    setMapOnly(false);
    setPicked(null);
    player.restart();
    setScene('INTRO');
  };

  return (
    <div className="relative flex h-dvh flex-col bg-ink text-paper">

      {/* Chart and transcript share the room by flex-grow, so the transcript can slide in: from the right on a wide screen, from below on a narrow one. */}
      <main inert={(phase !== "BRIEFING" && !inspecting) || !laidOut} className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div
          style={{ '--split': `${split}dvh` } as React.CSSProperties}
          className={`min-h-0 min-w-0 shrink-0 basis-[var(--split)] border-rule transition-[flex-grow] duration-500 ease-in-out motion-reduce:transition-none lg:shrink lg:basis-0 lg:grow-[1.6] ${
            reading ? 'grow-0 border-b lg:border-r lg:border-b-0' : 'grow'
          }`}
        >
          <TheaterMap theaterId={briefing.theaterId} nodeId={node.nodeId} mapState={stage.mapState} features={briefing.mapFeatures} staging={{ briefing, stage }}
            opening={entered ? undefined : laidOut ? NO_INSET : dockInset(wide)}
          />
        </div>
        {reading && <div role="separator" aria-orientation="horizontal" aria-label="Resize map" tabIndex={0}
          aria-valuemin={30} aria-valuemax={65} aria-valuenow={split}
          className="grid h-5 shrink-0 touch-none cursor-row-resize place-items-center bg-panel lg:hidden"
          onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={e => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              setSplit(Math.min(65, Math.max(30, Math.round(100 * e.clientY / window.innerHeight))));
          }}
          onKeyDown={e => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
            e.preventDefault();
            setSplit(Math.min(65, Math.max(30, split + (e.key === 'ArrowUp' ? -5 : 5))));
          }}>
          <span className="h-1 w-10 rounded-full bg-paper-dim/60" />
        </div>}
        <div
          inert={!reading}
          className={`flex min-h-0 min-w-0 basis-0 overflow-hidden transition-[flex-grow,min-width] duration-500 ease-in-out motion-reduce:transition-none ${reading ? 'grow lg:min-w-[22rem] lg:max-w-[28rem]' : 'grow-0'}`}
        >
          <div className="min-h-0 w-full shrink-0 lg:w-[clamp(22rem,38.4615vw,28rem)]">
            <TranscriptPanel
              briefing={briefing}
              node={node}
              advisor={advisor}
              voice={casting[node.advisorRole]}
              heard={player.heard}
              speaking={narration.speaking}
              sentenceIndex={activeSentence}
              onPickSentence={isStaged(node) ? pickSentence : undefined}
              voiceOn={voiceOn}
              narrationAvailable={narration.available}
              onAnchor={player.goTo}
              onPrefetch={(id) => {
                const target = briefing.nodes[id];
                if (voiceOn && target) narration.prefetch(target);
              }}
              onStepBack={player.stepBack}
              onPlay={() => {
                setPicked(null);
                play(node);
              }}
              onStop={stop}
              onToggleVoice={() => setVoiceOn((v) => !v)}
            />
          </div>
        </div>
      </main>

      <div inert={!laidOut || phase !== "BRIEFING"} className={`grid transition-[grid-template-rows] duration-500 ease-in-out motion-reduce:transition-none ${laidOut ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
          <footer className="briefing-actions flex items-center gap-2 border-t border-rule bg-ink px-2 py-3 sm:gap-3 sm:px-5">
            {onExit && <button className="room-btn" onClick={onExit}>{chapter ? 'Journal' : 'Scenarios'}</button>}
            <div className="hidden min-w-0 flex-1 truncate pl-2 font-slab text-paper-dim lg:block">
              {chapter?.heading ?? briefing.setting.location} · {briefing.setting.dateLabel}, {briefing.setting.localTime}
            </div>
            <button className="room-btn" onClick={() => setMapOnly(!mapOnly)}>
              {mapOnly ? 'Show report' : 'Map only'}
            </button>
            <button className="room-btn" aria-haspopup="dialog" onClick={() => reports.current?.showModal()}>
              Reports <span className="hidden sm:inline">{player.heard.size}/{total}</span>
            </button>
            <button className="order-btn ml-auto" onClick={() => {
              setInspect(false);
              if (narration.speaking) setPicked({ nodeId: node.nodeId, index: activeSentence });
              player.openGate();
            }}>
              {player.committed ? 'See outcome' : 'Review orders'}
            </button>
          </footer>
          <dialog ref={reports} className="m-auto max-h-[85dvh] w-[min(32rem,94vw)] overflow-y-auto border border-rule bg-panel text-paper shadow-2xl backdrop:bg-black/65" aria-label="Reports">
            <header className="sticky top-0 z-10 flex items-center justify-between border-b border-rule bg-ink p-4">
              <h2 className="font-slab text-xl">Reports · {player.heard.size} of {total} read</h2>
              <button className="room-btn" onClick={() => reports.current?.close()}>Close ×</button>
            </header>
            {briefing.advisors.map((a) => {
              const group = Object.values(briefing.nodes).filter((n) => n.advisorRole === a.role);
              if (!group.length) return null;
              return (
                <section key={a.role} className="border-b border-rule p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <Likeness portrait={a.portrait} name={a.name} frame={ROLE_META[a.role].color} className="h-14 w-11 shrink-0" />
                    <div><h3 className="font-slab text-lg">{a.name}</h3><p className="font-type text-xs text-paper-dim">{a.post}</p></div>
                  </div>
                  {group.map((n) => (
                    <button key={n.nodeId} className="inquiry mt-1.5" aria-current={n === node} onClick={() => {
                      reports.current?.close();
                      setMapOnly(false);
                      player.goTo(n.nodeId);
                    }}>
                      {n.title}
                      <span className="ml-auto whitespace-nowrap text-lamp">{n === node ? 'Current' : player.heard.has(n.nodeId) ? 'Read' : 'New'} →</span>
                    </button>
                  ))}
                </section>
              );
            })}
          </dialog>
        </div>
      </div>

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
          onInspect={setInspect}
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
            {chapter && <p className="mb-3 border-b border-rule pb-3 font-type text-xs uppercase tracking-widest text-lamp">{chapter.heading}</p>}
            {across && <p className="mb-3 border-b border-rule pb-3 font-type text-sm text-lamp">
              {across.first ? 'Across the Lines · First order sealed. Give your second order to compare both sides.' : 'Across the Lines · After your order, you can hear the other side before the reveal.'}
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
            <p className="font-type text-sm leading-relaxed">Read the reports and ask follow-up questions. The map shows only what your side believes. Review your options before you commit.</p>
            <details className="desk-details mt-5"><summary>{chapter ? 'Briefing participants' : 'Briefing notes'}</summary>
            <ul className="mt-4 space-y-1 font-type text-sm text-paper-dim">
              {briefing.advisors.filter((a) => !a.document).map((a) => (
                <li key={a.role} className="flex items-baseline gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: ROLE_META[a.role].color }} />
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
