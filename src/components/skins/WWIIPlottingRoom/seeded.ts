/**
 * Drawing helpers for the things the skin sketches from a seed (herds, weather):
 * the same id always draws the same, so any sentence can be jumped to.
 */

type XY = [number, number];

/** FNV-1a of the seed, then mulberry32. */
export function rng(seed: string): () => number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 0x01000193);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A closed loop through the points, with midpoint quadratic smoothing, so an edge reads as hand drawn, not a polygon. */
export function loopPath(pts: XY[]): string {
  const mid = (a: XY, b: XY): XY => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(pts.at(-1)!, pts[0]!);
  const d = pts.reduce((acc, p, i) => {
    const m = mid(p, pts[(i + 1) % pts.length]!);
    return `${acc}Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }, `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`);
  return `${d}Z`;
}
