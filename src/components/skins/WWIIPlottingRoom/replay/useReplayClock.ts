import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Storyteller } from '../../../../hooks/useStoryteller';
import { flattenReplay, shotSeconds, shotSpoken, type FlatShot } from '../../../../lib/replay';
import type { Replay } from '../../../../types/briefing';
import { advanceScore, score, type SpeechCue } from './score';
import type { ReplaySound } from './sound';

/**
 * The replay's clock: which shot is up, how far into it, and whether it is running. A shot's
 * movement lasts as long as its words take to read; the shot holds on its last frame until the
 * storyteller has finished saying them, then the next begins. FRAME is a sentence said before
 * anything else (a legend's: whose telling this is, and that it is not a record); PRELUDE is the
 * three sentences read to a user who chose another order, over the field as it stood; END holds
 * the last frame.
 */
type ReplayStage = 'FRAME' | 'PRELUDE' | 'SHOW' | 'END';

interface ReplayPlayhead {
  stage: ReplayStage;
  /** SHOW and END: the shot. FRAME and PRELUDE: unused. */
  index: number;
  /** Seconds into the shot (or the frame, or the prelude). */
  t: number;
  /** How long the shot's movement lasts. */
  seconds: number;
  playing: boolean;
  /** Bumped at every jump, so a skin eases nothing across one. */
  jump: number;
  /** PRELUDE and SHOW: the sentence being read (of the shot's telling and then its recorded words), or -1. */
  sentence: number;
  shots: FlatShot[];
  play(): void;
  pause(): void;
  /** Jump to a shot (and out of the prelude). */
  go(index: number): void;
  /** From the top, without the prelude. */
  again(): void;
}

interface State {
  stage: ReplayStage;
  index: number;
  t: number;
  playing: boolean;
  jump: number;
  sentence: number;
}

/** A pause after the words, so a shot's last frame is seen. */
const HOLD_S = 0.55;
const readingSeconds = (text: string) => Math.max(3, 1.2 + text.trim().split(/\s+/).length * 0.36);

export function useReplayClock({ replay, prelude, framing, teller, voiceOn, sound, start, autoplay = true, anchors }: { anchors?: Record<number,number[]>; replay: Replay; prelude: boolean; /** Said before everything else, when given. */ framing?: string; teller: Storyteller; voiceOn: boolean; sound: ReplaySound; /** False: wait for the user to press play (a browser will not speak before a click). */ autoplay?: boolean; /** Open paused on this shot, this far through it (for a link straight to a moment). */ start?: { index: number; u: number } }): ReplayPlayhead {
  const shots = useMemo(() => flattenReplay(replay), [replay]);
  const beats = useMemo(() => shots.map(fs => score(fs.shot,anchors?.[fs.index])),[shots,anchors]);
  const speech = useRef<SpeechCue | undefined>(undefined);
  const elapsed = useRef(0);
  const speechStart = useRef(0);
  const secondsOf = useCallback((i: number) => (shots[i] ? shotSeconds(shots[i].shot) : 1), [shots]);
  const [state, setState] = useState<State>(() =>
    start ? { stage: 'SHOW', index: Math.max(0, Math.min(shots.length - 1, start.index)), t: start.u * secondsOf(start.index), playing: false, jump: 0, sentence: -1 } : { stage: framing ? 'FRAME' : prelude ? 'PRELUDE' : 'SHOW', index: 0, t: 0, playing: autoplay, jump: 0, sentence: -1 },
  );
  const ref = useRef(state);
  ref.current = state;
  /** The words of the step now up have been said (or there is no voice to say them). */
  const said = useRef(false);

  // Say each step as it comes up.
  const { stage, index, jump, playing } = state;
  const { say, stop } = teller;
  useEffect(() => {
    if (!playing || stage === 'END') {
      stop();
      return;
    }
    speech.current = undefined;
    elapsed.current = 0;
    said.current = !voiceOn;
    if (!voiceOn) {
      stop();
      return;
    }
    const fs = shots[index];
    const text = stage === 'FRAME' ? framing : stage === 'PRELUDE' ? replay.otherwise.text : fs ? shotSpoken(fs.shot) : undefined;
    if (!text) {
      said.current = true;
      return;
    }
    const mine = `${stage}:${index}:${jump}`;
    say(
      `replay-${stage === 'FRAME' ? 'frame' : stage === 'PRELUDE' ? 'otherwise' : index}`,
      text,
      () => {
        const now = ref.current;
        if (`${now.stage}:${now.index}:${now.jump}` === mine) said.current = true;
      },
      stage === 'PRELUDE' || stage === 'SHOW' ? (i,duration) => {
        const now = ref.current;
        if (!now.playing || `${now.stage}:${now.index}:${now.jump}` !== mine) return;
        if (speech.current?.index !== i) {
          speechStart.current = performance.now();
          speech.current = {index:i,since:0,duration};
        }
        setState(s => s.index === index && s.jump === jump && s.stage === stage ? {...s,sentence:i} : s);
      } : undefined,
      (i,fraction) => {
        const cue = speech.current;
        if (cue?.index === i && !cue.duration && fraction >= (cue.word?.fraction ?? 0))
          cue.word = {fraction, at:(performance.now()-speechStart.current)/1000};
      },
    );
  }, [stage, index, jump, playing, voiceOn, replay, framing, shots, say, stop]);

  // Run the clock.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const s = ref.current;
      elapsed.current += dt;
      const cue = speech.current;
      if (cue) cue.since = Math.max(0,(now-speechStart.current)/1000);
      const waiting = voiceOn && !said.current && !cue && elapsed.current < 1.25;
      const t = s.stage !== 'SHOW' ? s.t + dt : waiting ? s.t :
        advanceScore(beats[s.index] ?? [],secondsOf(s.index),s.t,dt,cue,said.current);
      const need = s.stage === 'FRAME' ? (voiceOn ? 1.5 : readingSeconds(framing ?? '')) : s.stage === 'PRELUDE' ? (voiceOn ? 1.5 : readingSeconds(replay.otherwise.text)) : secondsOf(s.index) + HOLD_S;
      // A voice that never reports finishing must not strand the story.
      const done = (t >= need && said.current) || elapsed.current > need * 2.5 + 8;
      if (!done) {
        // Without a voice the three sentences light up in turn, by reading time.
        const sentence = s.stage === 'PRELUDE' && !voiceOn ? Math.min(2, Math.floor((t / need) * 3)) : s.sentence;
        setState({ ...s, t, sentence });
      } else {
        said.current = false;
        if (s.stage === 'FRAME' && prelude) setState({ ...s, stage: 'PRELUDE', t: 0, sentence: -1, jump: s.jump + 1 });
        else if (s.stage === 'FRAME' || s.stage === 'PRELUDE') setState({ ...s, stage: 'SHOW', index: 0, t: 0, sentence: -1, jump: s.jump + 1 });
        else if (s.index + 1 < shots.length) setState({ ...s, index: s.index + 1, t: 0, sentence: -1 });
        else {
          setState({ ...s, stage: 'END', t, playing: false });
          return;
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, voiceOn, replay, framing, prelude, shots, secondsOf, beats]);

  const play = useCallback(() => {
    sound.wake();
    // A shot is taken again from its beginning, so its words and its movement start together.
    setState((s) => (s.stage === 'END' ? { stage: 'SHOW', index: 0, t: 0, playing: true, jump: s.jump + 1, sentence: -1 } : { ...s, t: 0, playing: true, jump: s.jump + 1, sentence: -1 }));
  }, [sound]);
  const pause = useCallback(() => setState((s) => ({ ...s, playing: false })), []);
  const go = useCallback(
    (i: number) => {
      sound.wake();
      setState((s) => ({ stage: 'SHOW', index: Math.max(0, Math.min(shots.length - 1, i)), t: 0, playing: s.stage === 'END' ? true : s.playing, jump: s.jump + 1, sentence: -1 }));
    },
    [shots.length, sound],
  );
  const again = useCallback(() => {
    sound.wake();
    setState((s) => ({ stage: 'SHOW', index: 0, t: 0, playing: true, jump: s.jump + 1, sentence: -1 }));
  }, [sound]);

  return { ...state, seconds: state.stage === 'PRELUDE' || state.stage === 'FRAME' ? 1 : secondsOf(state.index), shots, play, pause, go, again };
}
