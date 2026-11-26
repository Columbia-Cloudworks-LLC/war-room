import { rng } from './seeded';

/**
 * Geometry for field works, shared by the briefing chart (SVG) and the replay (SVG works, canvas
 * shell holes): the square-toothed trace of a fire trench, the zigzag of an approach trench,
 * stations along a wire belt, and seeded shell holes. All in chart pixels, all fact-free: a work's
 * trace comes from the data; the teeth and the holes are the map's symbol for it, not a survey.
 */

export type XY = [number, number];

export interface Station {
  x: number;
  y: number;
  /** Unit tangent. */
  tx: number;
  ty: number;
}

export function lineLength(pts: readonly XY[]): number {
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]);
  return total;
}

/** A point every `step` px along the line, from `start`, each with the line's direction there. `ends` adds the last point. */
export function stations(pts: readonly XY[], step: number, start = 0, ends = false): Station[] {
  const out: Station[] = [];
  if (pts.length < 2 || step <= 0) return out;
  let d = start;
  let last: Station | undefined;
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i - 1]!;
    const [x2, y2] = pts[i]!;
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len === 0) continue;
    const [tx, ty] = [(x2 - x1) / len, (y2 - y1) / len];
    for (; d <= len; d += step) out.push({ x: x1 + tx * d, y: y1 + ty * d, tx, ty });
    d -= len;
    last = { x: x2, y: y2, tx, ty };
  }
  if (ends && last && (out.length === 0 || Math.hypot(out.at(-1)!.x - last.x, out.at(-1)!.y - last.y) > step * 0.3)) out.push(last);
  return out;
}

/** The point `t` (0 to 1) of the way along a line, by length, with its direction. */
export function pointAlong(pts: readonly XY[], t: number): Station {
  const total = lineLength(pts);
  let left = total * Math.min(1, Math.max(0, t));
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i - 1]!;
    const [x2, y2] = pts[i]!;
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len === 0) continue;
    if (left <= len || i === pts.length - 1) {
      const k = Math.min(1, left / len);
      return { x: x1 + (x2 - x1) * k, y: y1 + (y2 - y1) * k, tx: (x2 - x1) / len, ty: (y2 - y1) / len };
    }
    left -= len;
  }
  const [x, y] = pts[0] ?? [0, 0];
  return { x, y, tx: 1, ty: 0 };
}

/** How far along a line (0 to 1, by length) the point nearest to `p` lies. */
export function nearestAlong(pts: readonly XY[], p: XY): number {
  const total = lineLength(pts);
  if (total === 0) return 0;
  let best = Infinity;
  let bestAt = 0;
  let run = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i - 1]!;
    const [x2, y2] = pts[i]!;
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len === 0) continue;
    const k = Math.min(1, Math.max(0, ((p[0] - x1) * (x2 - x1) + (p[1] - y1) * (y2 - y1)) / (len * len)));
    const d = Math.hypot(x1 + (x2 - x1) * k - p[0], y1 + (y2 - y1) * k - p[1]);
    if (d < best) [best, bestAt] = [d, run + len * k];
    run += len;
  }
  return bestAt / total;
}

/**
 * The trace of a fire trench: bays and traverses, as a trench map prints it. Returns the strokes to
 * draw; `skip(i)` leaves bay `i` out (a stretch not yet dug, or blown in), which breaks the stroke.
 */
export function crenellate(pts: readonly XY[], bay: number, depth: number, skip?: (i: number) => boolean): XY[][] {
  const st = stations(pts, bay, 0, true);
  const out: XY[][] = [];
  let run: XY[] = [];
  for (let i = 0; i + 1 < st.length; i++) {
    if (skip?.(i)) {
      if (run.length > 1) out.push(run);
      run = [];
      continue;
    }
    const [a, b] = [st[i]!, st[i + 1]!];
    const off = (i % 2 === 0 ? 1 : -1) * depth * 0.5;
    run.push([a.x - a.ty * off, a.y + a.tx * off], [b.x - b.ty * off, b.y + b.tx * off]);
  }
  if (run.length > 1) out.push(run);
  return out;
}

/** An approach trench: a line that never runs straight for long, so that no shell can sweep it. */
export function zigzag(pts: readonly XY[], period: number, amp: number): XY[] {
  const st = stations(pts, period / 2, 0, true);
  return st.map((s, i) => {
    const off = i === 0 || i === st.length - 1 ? 0 : (i % 2 === 0 ? 1 : -1) * amp;
    return [s.x - s.ty * off, s.y + s.tx * off];
  });
}

export const svgPath = (pts: readonly XY[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

const SPOTS = new Map<string, Float32Array>();

/**
 * Seeded spots for shell holes: four numbers each (x and y in the unit disc, the moment `t` from
 * 0 to 1 at which it was made, and a size from 0 to 1). The same seed always gives the same spots,
 * and any prefix of them is evenly spread, so a closer look only adds holes between those already there.
 */
export function spots(seed: string, n: number): Float32Array {
  const hit = SPOTS.get(seed);
  if (hit && hit.length >= n * 4) return hit;
  const rand = rng(`holes:${seed}`);
  const size = Math.max(n, 64);
  const out = new Float32Array(size * 4);
  for (let i = 0; i < size; i++) {
    // A golden-angle spiral, jittered: even at every count, and nothing like a grid.
    const r = Math.sqrt((i + 0.5) / size) * (0.92 + rand() * 0.16);
    const a = i * 2.399963 + rand() * 0.9;
    out[i * 4] = Math.cos(a) * r;
    out[i * 4 + 1] = Math.sin(a) * r;
    out[i * 4 + 2] = rand();
    out[i * 4 + 3] = rand();
  }
  // Shuffled, so that the first few are scattered over the whole and not packed at the centre.
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    for (let k = 0; k < 4; k++) [out[i * 4 + k], out[j * 4 + k]] = [out[j * 4 + k]!, out[i * 4 + k]!];
  }
  SPOTS.set(seed, out);
  return out;
}

/** A seeded yes or no for bay `i` of a work: which stretches of a battered trench are blown in. */
export function blownIn(seed: string, share: number): (i: number) => boolean {
  const rand = rng(`blown:${seed}`);
  const rolls: number[] = [];
  return (i) => {
    while (rolls.length <= i) rolls.push(rand());
    // Damage comes in runs: a bay next to a blown one is likelier gone.
    return rolls[i]! < share || (i > 0 && rolls[i - 1]! < share * 0.5);
  };
}
