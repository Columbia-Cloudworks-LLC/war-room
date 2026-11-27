import { useEffect, useMemo, useRef, useState } from 'react';
import { useStoryteller } from '../../../../hooks/useStoryteller';
import { otherwiseSentences } from '../../../../lib/replay';
import { splitSentences } from '../../../../lib/sentences';
import type { AdviceVerdict, Casting, DecisionChoice, FactionBriefing, Replay as ReplayData, ReplayShot } from '../../../../types/briefing';
import { Cite, INFERENCE_LABEL, InferenceMark, LegendMark } from '../Citations';
import { DebriefPapers, verdictLine } from '../DebriefPapers';
import { Likeness } from '../Likeness';
import { ROLE_META } from '../roles';
import { ReplayMap } from './ReplayMap';
import { ReplaySound } from './sound';
import { useReplayClock } from './useReplayClock';

/**
 * The payoff: the order history records, played out. The story is told down the left (the order,
 * the words being spoken, advice that proved right or wrong, the running count) while it happens
 * on the chart to the right. Everything that qualifies the telling (who says so, where the
 * sources disagree, every citation, and the written debrief) waits in one collapsed section.
 */

interface Props {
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
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const COLOR = { FRIENDLY: 'var(--color-friendly)', ENEMY: 'var(--color-enemy)', NOTIONAL: 'var(--color-notional)', NEUTRAL: 'var(--color-neutral)' } as const;

export function Replay({ briefing, replay, casting, committed, onReturn, onRestart, onExit, start, autoplay, silent = false }: Props) {
  const teller = useStoryteller(briefing, casting);
  const sound = useMemo(() => new ReplaySound(), []);
  useEffect(() => {
    sound.wake();
    return () => sound.dispose();
  }, [sound]);
  const [voiceOn, setVoiceOn] = useState(!silent);
  const [soundOn, setSoundOn] = useState(true);
  useEffect(() => sound.setMuted(!soundOn), [sound, soundOn]);

  const historical = briefing.decisionGate.choices.find((c) => c.isHistorical);
  const clock = useReplayClock({ replay, prelude: !committed.isHistorical, framing: briefing.legend, teller, voiceOn, sound, start, autoplay });
  const { stage, index, shots } = clock;
  const before = stage === 'PRELUDE' || stage === 'FRAME';
  const current = before ? undefined : shots[index];
  const prelude = useMemo(() => otherwiseSentences(replay), [replay]);
  const ended = stage === 'END';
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
  const now = useRef<HTMLLIElement>(null);
  useEffect(() => {
    now.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [index, stage]);

  // Space plays and pauses; the arrows step.
  const keys = useRef(clock);
  keys.current = clock;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'BUTTON' || el.tagName === 'INPUT' || el.tagName === 'A' || el.tagName === 'SUMMARY')) return;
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

  return (
    <div className="gate-in absolute inset-0 z-20 flex flex-col-reverse bg-ink md:flex-row" role="dialog" aria-modal="true" aria-label="What happened">
      <aside className="flex min-h-0 w-full flex-1 flex-col border-rule md:w-[26rem] md:flex-none md:border-r lg:w-[28rem]">
        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-4">
          <p className="font-type text-xs text-paper-dim">
            {briefing.commanderTitle} · {briefing.setting.dateLabel}
          </p>
          <p className="mt-3 font-slab text-xs tracking-[0.14em] text-paper-dim uppercase">Your order</p>
          <h2 className="mt-0.5 font-slab text-2xl leading-tight text-paper">{committed.label}</h2>
          <p className="mt-1.5 font-slab text-sm" style={{ color: committed.isHistorical ? 'var(--color-friendly)' : 'var(--color-lamp)' }}>
            {verdictLine(briefing, committed)}
          </p>

          {story && (
            <p className={`mt-3 rounded-sm border px-3.5 py-2.5 font-type leading-relaxed transition-colors duration-500 ${stage === 'FRAME' ? 'border-legendary/70 text-[0.95rem] text-paper' : 'border-rule text-xs text-paper-dim'}`}>
              <LegendMark legend={briefing.legend} className="mr-2" />
              {briefing.legend}
            </p>
          )}

          {!committed.isHistorical && (
            <div className={`mt-3 rounded-sm border px-3.5 py-3 transition-colors duration-500 ${stage === 'PRELUDE' ? 'border-lamp/70 bg-lamp/8' : 'border-rule bg-panel'}`}>
              {historical && <p className="font-slab text-xs tracking-[0.14em] text-paper-dim uppercase">{story ? 'The order the story tells' : 'The order that was given'}</p>}
              {historical && <p className="mt-0.5 font-slab text-base leading-snug text-paper">{historical.label}</p>}
              <p className={`mt-2 font-type leading-[1.65] ${stage === 'PRELUDE' ? 'text-[0.95rem]' : 'text-sm'}`}>
                {prelude.map((line, i) => (
                  <span key={i} className={`transition-colors duration-300 ${stage === 'FRAME' ? 'text-paper-dim/60' : stage !== 'PRELUDE' ? 'text-paper-dim' : clock.sentence === i ? 'text-paper' : clock.sentence > i ? 'text-paper-dim' : 'text-paper-dim/60'}`}>
                    {line}{' '}
                  </span>
                ))}
              </p>
            </div>
          )}

          {/* The acts */}
          <nav className="mt-5 flex flex-wrap gap-1.5" aria-label="Acts">
            {scenes.map((sc, i) => (
              <button
                key={i}
                type="button"
                onClick={() => clock.go(firstShotOf(i))}
                aria-current={!before && i === sceneIndex ? 'step' : undefined}
                className={`cursor-pointer rounded-sm border px-2 py-1 font-type text-xs transition-colors ${
                  !before && i === sceneIndex ? 'border-lamp text-lamp' : !before && i < sceneIndex ? 'border-rule text-paper-dim hover:text-paper' : 'border-rule text-paper-dim/70 hover:text-paper'
                }`}
              >
                <span className="mr-1.5 font-slab">{ROMAN[i] ?? i + 1}</span>
                {sc.title}
              </button>
            ))}
          </nav>

          {!before && current && (
            <>
              <h3 className="mt-5 font-slab text-xl leading-tight text-paper">{scene.title}</h3>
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
                    return (
                      <li key={fs.index} ref={live ? now : undefined} className={`transition-opacity duration-500 ${live ? '' : 'opacity-45'}`}>
                        <p className={`font-type leading-[1.65] text-paper ${live ? 'text-[1.02rem]' : 'text-sm'}`}>
                          <ShotText shot={fs.shot} />
                          <InferenceMark inference={fs.shot.inference} className="ml-2" />
                          <LegendMark legend={briefing.legend} className="ml-2" />
                        </p>
                        {adv && who && (
                          <figure className="replay-pop mt-2.5 flex gap-3 rounded-sm border border-rule bg-panel p-2.5" style={{ borderLeftColor: VERDICT[adv.verdict].color, borderLeftWidth: 3 }}>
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
                              <p className="mt-0.5 font-type text-[0.7rem] text-paper-dim/75">{recorded ? 'As the document records him. ' : ''}In the briefing: {briefing.nodes[adv.nodeId]?.title}</p>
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
            <div className="replay-pop mt-5 rounded-sm border border-lamp/60 bg-lamp/8 px-3.5 py-3">
              <p className="font-slab text-xs tracking-[0.14em] text-paper-dim uppercase">{story ? 'How the story ends' : 'How it ended'}</p>
              <p className="mt-1 font-slab text-lg leading-snug text-paper">{replay.result.text}</p>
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

          <details className="mt-6 rounded-sm border border-rule bg-panel">
            <summary className="cursor-pointer px-3.5 py-2.5 font-slab text-sm text-paper">
              References and caveats
              <span className="ml-2 font-type text-xs text-paper-dim">who says so, where they differ, and every source</span>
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
                  <span className="block font-slab text-xs text-paper">The order that was given, and why</span>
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
              <div className="mt-2 border-t border-rule">
                <DebriefPapers briefing={briefing} committed={committed} stacked />
              </div>
            </div>
          </details>
        </div>

        {/* Always in reach */}
        <div className="border-t border-rule bg-ink px-5 py-3">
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
          <div className="mt-3 flex flex-wrap items-center gap-2">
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
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button type="button" className="room-btn" onClick={onReturn}>
              Return to the room
            </button>
            <button type="button" className="room-btn" onClick={onRestart}>
              Start again
            </button>
            {onExit && (
              <button type="button" className="room-btn" onClick={onExit}>
                ← Scenarios
              </button>
            )}
          </div>
        </div>
      </aside>

      <div className="relative min-h-0 min-w-0 basis-[46dvh] md:flex-1 md:basis-0">
        <ReplayMap briefing={briefing} replay={replay} shot={before ? -1 : index} t={clock.t} seconds={clock.seconds} playing={clock.playing} jump={clock.jump} sound={sound} />

        <div className="pointer-events-none absolute top-3 left-3 flex max-w-[70%] items-stretch">
          <div className="hud-panel px-2.5! py-1.5!">
            <div className="font-slab text-[0.65rem] tracking-[0.14em] text-paper-dim uppercase">{before ? 'Before the action' : `Act ${ROMAN[sceneIndex] ?? sceneIndex + 1} of ${ROMAN[scenes.length - 1] ?? scenes.length}`}</div>
            <div className="font-slab text-sm leading-tight text-paper">{before ? replay.title : scene.title}</div>
            {/* On a journey the day of the shot runs on the clock, the act's span under it */}
            {!before && current?.shot.when ? (
              <>
                <div className="font-slab text-base leading-tight text-lamp tabular-nums">{current.shot.when}</div>
                <div className="font-type text-[0.68rem] text-paper-dim tabular-nums">{scene.when}</div>
              </>
            ) : (
              <div className="font-type text-xs text-lamp tabular-nums">{before ? `${briefing.setting.dateLabel}, ${briefing.setting.localTime}` : scene.when}</div>
            )}
          </div>
        </div>

        {/* Each act opens with its title across the chart. */}
        {opened && (
          <div key={sceneIndex} className="replay-title pointer-events-none absolute inset-x-0 top-[18%] text-center">
            <p className="font-slab text-sm tracking-[0.3em] text-lamp uppercase">Act {ROMAN[sceneIndex] ?? sceneIndex + 1}</p>
            <p className="on-flag mt-1 font-slab text-4xl text-paper md:text-5xl">{scene.title}</p>
            <p className="on-flag mt-2 font-type text-base text-paper">{scene.when}</p>
          </div>
        )}
        {ended && (
          <div className="replay-title-in pointer-events-none absolute inset-x-0 bottom-[14%] px-8 text-center">
            <p className="on-flag mx-auto max-w-[36ch] font-slab text-3xl leading-tight text-paper md:text-4xl">{replay.result.text}</p>
          </div>
        )}
        {!clock.playing && !ended && (
          <button type="button" onClick={clock.play} className="absolute inset-0 grid cursor-pointer place-items-center bg-ink/25" aria-label="Play">
            <span className="hud-panel grid h-16 w-16 place-items-center text-lamp">
              <svg width="26" height="26" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4 2v12l10-6z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * A shot's words, with each sentence that is a reading rather than record underlined as a transcript
 * underlines it (dotted for a scholar's, dashed for the project's): all of them when the shot as a
 * whole is one.
 */
function ShotText({ shot }: { shot: ReplayShot }) {
  if (!shot.inferred && !shot.inference) return <>{shot.text}</>;
  const by = new Map((shot.inferred ?? []).map((m) => [m.sentence, m.by]));
  return (
    <>
      {splitSentences(shot.text).map((s) => {
        const mark = shot.inference?.by ?? by.get(s.index);
        return mark ? (
          <span key={s.index} className={`sentence-inferred inference-${mark.toLowerCase()}`} title={INFERENCE_LABEL[mark].long}>
            {s.text}
          </span>
        ) : (
          <span key={s.index}>{s.text}</span>
        );
      })}
    </>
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
