/**
 * Cutting a polyline at a rectangle of longitude and latitude. Shared by the map generators (which cut
 * what they write to a theater's frame) and by a skin laying one generated layer round another.
 */

/** [lon, lat], or [x, y] once projected. */
export type Pt = [number, number];
export interface Box { west: number; east: number; south: number; north: number }

/**
 * Split a polyline at a rectangle (Liang-Barsky per segment) into the runs
 * inside it and the runs outside it, each run tagged, in path order.
 */
export function splitAtBox(path: Pt[], b: Box): { inside: boolean; pts: Pt[] }[] {
  const runs: { inside: boolean; pts: Pt[] }[] = [];
  const add = (inside: boolean, a: Pt, c: Pt) => {
    if (a[0] === c[0] && a[1] === c[1]) return;
    const last = runs[runs.length - 1];
    const tail = last?.pts[last.pts.length - 1];
    if (last && last.inside === inside && tail && tail[0] === a[0] && tail[1] === a[1]) last.pts.push(c);
    else runs.push({ inside, pts: [a, c] });
  };
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1]!;
    const c = path[i]!;
    const dx = c[0] - a[0];
    const dy = c[1] - a[1];
    let t0 = 0;
    let t1 = 1;
    let hit = true;
    for (const [p, q] of [[-dx, a[0] - b.west], [dx, b.east - a[0]], [-dy, a[1] - b.south], [dy, b.north - a[1]]] as const) {
      if (p === 0) { if (q < 0) hit = false; }
      else if (p < 0) t0 = Math.max(t0, q / p);
      else t1 = Math.min(t1, q / p);
    }
    if (!hit || t0 >= t1) { add(false, a, c); continue; }
    const at = (t: number): Pt => (t <= 0 ? a : t >= 1 ? c : [a[0] + dx * t, a[1] + dy * t]);
    add(false, a, at(t0));
    add(true, at(t0), at(t1));
    add(false, at(t1), c);
  }
  return runs;
}
export const clipTo = (path: Pt[], b: Box, keepInside = true) => splitAtBox(path, b).filter((r) => r.inside === keepInside).map((r) => r.pts);
