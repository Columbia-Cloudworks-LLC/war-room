/**
 * Geometry and Natural Earth access shared by the map generators
 * (make-basemap, make-world, make-rivers, make-terrain).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

import { clipTo, splitAtBox, type Box, type Pt } from '../../src/lib/clip';

export { clipTo, splitAtBox, type Box, type Pt };

export interface NaturalEarthFeature {
  properties: Record<string, unknown>;
  geometry: { type: string; coordinates: unknown } | null;
}

const ROOT = resolve(import.meta.dirname, '../..');

/** A Natural Earth layer (public domain, naturalearthdata.com), downloaded once into node_modules/.cache. */
export async function naturalEarth(layer: string): Promise<{ features: NaturalEarthFeature[] }> {
  const cachePath = resolve(ROOT, `node_modules/.cache/natural-earth/${layer}.geojson`);
  if (!existsSync(cachePath)) {
    console.error(`Downloading Natural Earth ${layer}…`);
    const res = await fetch(`https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/${layer}.geojson`);
    if (!res.ok) throw new Error(`Natural Earth download failed: HTTP ${res.status}`);
    mkdirSync(dirname(cachePath), { recursive: true });
    writeFileSync(cachePath, await res.text());
  }
  return JSON.parse(readFileSync(cachePath, 'utf8')) as { features: NaturalEarthFeature[] };
}

/**
 * Douglas–Peucker: keeps the points of `pts` whose images in `plane` stand more
 * than `tol` off the line being drawn. `distance` measures a point against a
 * baseline of length `len`.
 */
function douglasPeucker(pts: Pt[], plane: Pt[], tol: number, distance: (cross: number, len: number, dx: number, dy: number) => number): Pt[] {
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop()!;
    const [x1, y1] = plane[s]!;
    const [x2, y2] = plane[e]!;
    const len = Math.hypot(x2 - x1, y2 - y1);
    let max = 0;
    let idx = -1;
    for (let i = s + 1; i < e; i++) {
      const [x, y] = plane[i]!;
      const d = distance(Math.abs((y2 - y1) * x - (x2 - x1) * y + x2 * y1 - y2 * x1), len, x - x1, y - y1);
      if (d > max) (max = d), (idx = i);
    }
    if (max > tol && idx > 0) {
      keep[idx] = 1;
      stack.push([s, idx], [idx, e]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

/**
 * Douglas–Peucker in the points' own units (degrees). A zero-length baseline
 * keeps nothing between its ends, so closed rings go through `simplifyRing`.
 */
function simplify(pts: Pt[], tol: number): Pt[] {
  if (pts.length < 4) return pts;
  return douglasPeucker(pts, pts, tol, (cross, len) => cross / (len || 1e-12));
}

/**
 * Douglas–Peucker with `tol` in metres: `toMetres` projects each point to a
 * local plane. On a zero-length baseline a point is measured from its start.
 */
export function simplifyMetres(pts: Pt[], tol: number, toMetres: (p: Pt) => Pt): Pt[] {
  if (pts.length < 3) return pts;
  return douglasPeucker(pts, pts.map(toMetres), tol, (cross, len, dx, dy) => (len < 1e-9 ? Math.hypot(dx, dy) : cross / len));
}

/**
 * A closed ring's first and last points coincide, which gives Douglas–Peucker a
 * zero-length baseline. Split at the point farthest from the start instead.
 */
export function simplifyRing(ring: Pt[], tol: number): Pt[] {
  const [x0, y0] = ring[0]!;
  let far = 1;
  ring.forEach(([x, y], i) => {
    if (Math.hypot(x - x0, y - y0) > Math.hypot(ring[far]![0] - x0, ring[far]![1] - y0)) far = i;
  });
  const a = simplify(ring.slice(0, far + 1), tol);
  const b = simplify([...ring.slice(far), ring[0]!], tol);
  return [...a.slice(0, -1), ...b.slice(0, -1)];
}

/**
 * Natural Earth's river `scalerank` to the chart scale (pixels to a degree of latitude) a river is
 * drawn from: the world backdrop and a continental theater's own file thin their rivers alike, so
 * the two meet without a seam.
 */
export const riverScale = (rank: number) => (rank <= 3 ? 0 : rank <= 5 ? 12 : rank <= 6 ? 25 : rank <= 7 ? 45 : rank <= 8 ? 80 : rank <= 9 ? 130 : 200);

/** Even-odd point in polygon. */
export function pointInRing(p: Pt, ring: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i]!;
    const b = ring[j]!;
    if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}

/** The outer and inner rings of a Natural Earth polygon feature, one list per polygon. */
export const polygonsOf = (f: NaturalEarthFeature) =>
  (!f.geometry ? [] : f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : []) as Pt[][][];
/** The polylines of a Natural Earth line feature. */
export const linesOf = (f: NaturalEarthFeature): Pt[][] =>
  !f.geometry ? [] : f.geometry.type === 'LineString' ? [f.geometry.coordinates as Pt[]] : f.geometry.type === 'MultiLineString' ? (f.geometry.coordinates as Pt[][]) : [];
