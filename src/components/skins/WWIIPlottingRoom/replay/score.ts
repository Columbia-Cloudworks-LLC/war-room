import type { ReplayShot } from '../../../../types/briefing';
import { shotSpoken } from '../../../../lib/replay';
import { splitSentences } from '../../../../lib/sentences';

export type Beat = { start: number; end: number; weight: number };

/** One playhead for all simultaneous events. Anchors mark sentence *starts*
 * after the opening sentence, in the shot's existing 0..1 event time. */
export function score(shot: ReplayShot, anchors?: number[]): Beat[] {
  const words = splitSentences(shotSpoken(shot)).map(s => s.text.trim().split(/\s+/).length);
  const total = words.reduce((a,b) => a+b,0);
  const valid = anchors && anchors.length === words.length-1 &&
    anchors.every((a,i) => a > (anchors[i-1] ?? 0) && a < 1);
  let start = 0;
  return words.map((count,i) => {
    const weight = count / total;
    const end = i === words.length-1 ? 1 : valid ? anchors[i]! : start+weight;
    const beat = { start, end, weight };
    start = end;
    return beat;
  });
}

export function sentenceAt(beats: Beat[], u: number) {
  const i = beats.findIndex(b => u + 1e-9 < b.end);
  return i < 0 ? beats.length - 1 : i;
}

export type SpeechCue = { index: number; since: number; duration?: number; word?: { fraction:number; at:number } };

/** Local synthesis knows the exact duration. System speech supplies sentence
 * starts and, on compatible devices, word boundaries. Slow down near a boundary until the next callback, and catch
 * up without a jump when a fast speaker finishes early. */
export function advanceScore(beats: Beat[], seconds: number, t: number, dt: number,
  cue?: SpeechCue, finished = false) {
  if (t >= seconds || !beats.length) return t + dt;
  const beat = beats[cue?.index ?? sentenceAt(beats,t/seconds)];
  if (!beat) return t + dt;
  if (!cue) {
    const speed = (beat.end-beat.start)/beat.weight;
    return Math.max(t, Math.min(seconds*beat.end, t + dt*speed));
  }
  const duration = cue.duration ?? Math.max(.55,seconds*beat.weight);
  // Some Web Speech engines emit word boundaries, others report sentence starts only.
  const p = cue.word ? cue.word.fraction + (cue.since-cue.word.at)/duration : cue.since/duration;
  const phase = cue.duration ? Math.min(1,p) : p < .8 ? p : 1-.2*Math.exp(-5*(p-.8));
  const target = finished ? seconds : seconds*(beat.start+(beat.end-beat.start)*phase);
  return Math.max(t,Math.min(target,t+dt*Math.max(3,(target-t)*6)));
}
