import { useEffect, useMemo, useRef, useState } from 'react';
import { useBriefingPlayer } from '../../../hooks/useBriefingPlayer';
import { useNarration } from '../../../hooks/useNarration';
import { isStaged, stageFor } from '../../../lib/staging';
import { dockInset, NO_INSET, PANEL_PX, SHEET_FRACTION, useWide } from '../../dock';
import type { SkinProps } from '../types';
import { DecisionGate } from './DecisionGate';
import { LegendMark } from './Citations';
import { CommanderLikeness, FitLine } from './Likeness';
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
export function WWIIPlottingRoom({ briefing, casting, onExit }: SkinProps) {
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
  const [voiceOn, setVoiceOn] = useState(true);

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
    if (preload.ready && scene === 'INTRO') beginBtn.current?.focus();
  }, [preload.ready, scene]);

  const { node, phase } = player;
  const advisor = briefing.advisors.find((a) => a.role === node.advisorRole);
  const total = Object.keys(briefing.nodes).length;
  const commanderName = briefing.commander ? `${briefing.commander.rank} ${briefing.commander.name}` : briefing.commanderTitle;

  // Rank on its own line over the name, so the name fits one line; "Sir" is part of the name, not a rank.
  const honorific = briefing.commander?.rank === 'Sir';
  const rankLine = briefing.commander && !honorific ? briefing.commander.rank : undefined;
  const nameLine = briefing.commander ? (honorific ? commanderName : briefing.commander.name) : commanderName;

  // "Supreme Commander, Allied Expeditionary Force" reads as two lines: the title, then the command held.
  const cut = briefing.commanderTitle.indexOf(', ');
  const appointment = cut < 0 ? [briefing.commanderTitle] : [briefing.commanderTitle.slice(0, cut), briefing.commanderTitle.slice(cut + 2)];

  // Speak each report as the user arrives at it.
  const { play, stop } = narration;
  useEffect(() => {
    if (entered && voiceOn && phase === 'BRIEFING') play(node);
    else stop();
  }, [entered, voiceOn, phase, node, play, stop]);

  // What the advisor is showing: the sentence being spoken, or one the user has picked to look at again.
  const [picked, setPicked] = useState<{ nodeId: string; index: number } | null>(null);
  const activeSentence = narration.speaking ? narration.sentenceIndex : picked?.nodeId === node.nodeId ? picked.index : -1;
  const stage = useMemo(() => stageFor(node, phase === 'BRIEFING' ? activeSentence : -1, briefing.mapFeatures), [node, phase, activeSentence, briefing.mapFeatures]);
  const pickSentence = (index: number) => {
    stop();
    setPicked((p) => (p?.nodeId === node.nodeId && p.index === index ? null : { nodeId: node.nodeId, index }));
  };

  // A link straight into the replay (?replay=1, or ?replay=other for the telling a different order gets;
  // &shot=4&u=0.5 opens it paused on that moment, &voice=0 without the narrator): the order is given at once and the room is skipped.
  const direct = useMemo(() => {
    const q = new URLSearchParams(window.location.search);
    const mode = q.get('replay');
    if (!mode || !briefing.replay) return null;
    const choice = briefing.decisionGate.choices.find((c) => c.isHistorical === (mode !== 'other'));
    const shot = q.get('shot');
    return choice ? { choiceId: choice.choiceId, silent: q.get('voice') === '0', start: shot === null ? undefined : { index: Number(shot) || 0, u: Number(q.get('u')) || 0 } } : null;
  }, [briefing]);
  const { commit, committed } = player;
  const directDone = useRef(false);
  useEffect(() => {
    if (!direct || directDone.current || !preload.ready || committed || scene !== 'INTRO') return;
    directDone.current = true;
    setScene('OPEN');
    commit(direct.choiceId);
  }, [direct, preload.ready, committed, scene, commit]);

  // Keep the newest step of the trail in view.
  const trailEl = useRef<HTMLElement>(null);
  useEffect(() => {
    trailEl.current?.scrollTo({ left: trailEl.current.scrollWidth });
  }, [player.trail.length]);

  return (
    <div className="relative flex h-dvh flex-col bg-ink text-paper">

      {/* Chart and transcript share the room by flex-grow, so the transcript can slide in: from the right on a wide screen, from below on a narrow one. */}
      <main className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div
          className={`min-h-0 min-w-0 shrink-0 basis-[42dvh] border-rule transition-[flex-grow] duration-500 ease-in-out motion-reduce:transition-none lg:shrink lg:basis-0 lg:grow-[1.6] ${
            laidOut ? 'grow-0 border-b lg:border-r lg:border-b-0' : 'grow'
          }`}
        >
          <TheaterMap theaterId={briefing.theaterId} nodeId={node.nodeId} mapState={stage.mapState} features={briefing.mapFeatures} staging={{ briefing, stage }}
            opening={entered ? undefined : laidOut ? NO_INSET : dockInset(wide)}
            corner={
              <div className="hud-panel pointer-events-auto">
                <div className="p-1.5">
                  <CommanderLikeness portrait={briefing.commander?.portrait} flag={briefing.flag} name={commanderName} />
                  {/* The portrait and flag set the widget's width; everything on the plate fits inside it (w-0 + min-w-full). */}
                  <div className="hud-plate mt-1.5 min-w-40 px-1.5 py-1">
                    {rankLine && <FitLine className="font-slab text-[0.58rem] leading-tight tracking-[0.12em] text-paper-dim uppercase sm:text-[0.62rem]">{rankLine}</FitLine>}
                    <FitLine className="font-slab text-[0.66rem] leading-tight tracking-[0.08em] text-paper uppercase sm:text-[0.78rem]">{nameLine}</FitLine>
                    {!commanderName.includes(briefing.commanderTitle) &&
                      appointment.map((line, i) => (
                        <p key={i} className={`w-0 min-w-full font-type text-[0.65rem] leading-tight ${i === 0 ? 'mt-0.5 text-khaki' : 'text-paper-dim'}`}>
                          {line}
                        </p>
                      ))}
                  </div>
                </div>
              </div>
            }
            bar={
              <>
                <span className="min-w-0 truncate font-slab text-sm text-paper">{briefing.setting.location}</span>
                <span className="hud-plate ml-auto shrink-0 px-2 font-type text-xs leading-[20px] whitespace-nowrap text-lamp tabular-nums">
                  {briefing.setting.dateLabel}, {briefing.setting.localTime}
                </span>
              </>
            }
          />
        </div>
        <div
          inert={!laidOut}
          className={`flex min-h-0 min-w-0 basis-0 overflow-hidden transition-[flex-grow,min-width] duration-500 ease-in-out motion-reduce:transition-none ${laidOut ? 'grow lg:min-w-[22rem]' : 'grow-0'}`}
        >
          {/* Held at its final width (1 part in 2.6, at least 22rem) so the text does not reflow as it comes in. */}
          <div className="min-h-0 w-full shrink-0 lg:w-[max(22rem,38.4615vw)]">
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

      <div inert={!laidOut} className={`grid transition-[grid-template-rows] duration-500 ease-in-out motion-reduce:transition-none ${laidOut ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
      <footer className="flex items-center gap-4 border-t border-rule px-5 py-2.5">
        {onExit && (
          <button type="button" className="room-btn shrink-0" onClick={onExit}>
            ← Scenarios
          </button>
        )}
        <nav ref={trailEl} className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto" aria-label="Reports heard, in order">
          {player.trail.map((id, i) => {
            const n = briefing.nodes[id];
            if (!n) return null;
            const current = i === player.trail.length - 1;
            return (
              <button
                key={`${id}-${i}`}
                type="button"
                onClick={() => player.goTo(id)}
                aria-current={current ? 'step' : undefined}
                className={`flex shrink-0 items-center gap-1.5 rounded-sm border px-2 py-1 font-type text-xs whitespace-nowrap ${
                  current ? 'border-paper-dim text-paper' : 'border-transparent text-paper-dim hover:text-paper'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: ROLE_META[n.advisorRole].color }} />
                {n.title}
              </button>
            );
          })}
        </nav>
        <span className="hidden shrink-0 font-type text-xs text-paper-dim sm:inline">
          {player.heard.size} of {total} reports heard
        </span>
        <button type="button" className="order-btn shrink-0" onClick={player.openGate}>
          {player.committed ? 'Review the outcome' : 'Collapse to decision gate'}
        </button>
      </footer>
        </div>
      </div>

      {phase === 'DEBRIEF' && player.committed && briefing.replay ? (
        <Replay
          briefing={briefing}
          replay={briefing.replay}
          casting={casting}
          committed={player.committed}
          onReturn={player.closeGate}
          onRestart={() => {
            player.restart();
            setScene('INTRO');
          }}
          onExit={onExit}
          start={direct?.start}
          autoplay={!direct}
          silent={direct?.silent}
        />
      ) : phase !== 'BRIEFING' && (
        <DecisionGate
          briefing={briefing}
          gate={briefing.decisionGate}
          committed={player.committed}
          heardCount={player.heard.size}
          totalCount={total}
          onCommit={player.commit}
          onReturn={player.closeGate}
          onRestart={() => {
            player.restart();
            setScene('INTRO');
          }}
        />
      )}

      {(scene === 'INTRO' || scene === 'FADING') && (
        <aside
          inert={scene !== 'INTRO'}
          style={{ transitionDuration: `${FADE_MS}ms`, ...(wide ? { width: PANEL_PX } : { top: `${(1 - SHEET_FRACTION) * 100}%` }) }}
          className={`no-scrollbar absolute bottom-0 left-0 z-30 flex flex-col overflow-y-auto border-rule bg-ink/95 transition-opacity ease-in-out motion-reduce:transition-none ${wide ? 'top-0 border-x' : 'w-full border-t'} ${
            scene === 'INTRO' ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="Before the briefing"
        >
          <div className="flex-1 px-5 py-6">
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
            {briefing.advisors.every((a) => a.document) ? (
              <p className="mt-4 font-type text-sm leading-[1.7] text-paper">
                You are the {briefing.commanderTitle}. You hear the meeting as {briefing.advisors[0]?.name.charAt(0).toLowerCase()}{briefing.advisors[0]?.name.slice(1)} set it down: each passage is headed by the man it records. Follow up on anything
                underlined, and say what your office says when you are ready. The map shows only what the document puts before the room.
              </p>
            ) : (
              <p className="mt-4 font-type text-sm leading-[1.7] text-paper">
              You are the {briefing.commanderTitle}. {briefing.advisors.every((a) => a.speaker.assumed) ? (briefing.advisors.length === 1 ? 'One of your people is' : `${briefing.advisors.length} of your people are`) : ((people, papers) => {
                const n = people > 0 ? people : briefing.advisors.length;
                const who = n === 1 ? 'One staff officer is' : `${n} staff officers are`;
                return people > 0 && papers > 0 ? `${who} waiting to report, and there are papers to be read aloud.` : `${who} waiting to report.`;
              })(briefing.advisors.filter((a) => !a.document).length, briefing.advisors.filter((a) => a.document).length)} Hear them, follow
              up on anything underlined, and give your order when you are ready. {briefing.legend ? 'The map shows only what your side believes in the story.' : 'The map shows only what your staff believe.'}
            </p>
            )}
            <ul className="mt-4 space-y-1 font-type text-sm text-paper-dim">
              {briefing.advisors.filter((a) => !a.document).map((a) => (
                <li key={a.role} className="flex items-baseline gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: ROLE_META[a.role].color }} />
                  {a.rank} {a.name}, {a.post}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-type text-xs leading-relaxed text-paper-dim">{briefing.editorialNote}</p>
          </div>
          {/* Always in reach, however short the sheet. */}
          <div className="sticky bottom-0 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-rule bg-ink px-5 py-4">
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
            <label className="flex cursor-pointer items-center gap-2 font-type text-sm text-paper-dim">
              <input type="checkbox" className="accent-(--color-lamp)" checked={voiceOn} onChange={(e) => setVoiceOn(e.target.checked)} />
              Read the reports aloud
            </label>
            {onExit && (
              <button type="button" className="room-btn ml-auto" onClick={onExit}>
                ← Scenarios
              </button>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
