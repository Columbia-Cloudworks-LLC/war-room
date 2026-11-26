/**
 * World backdrop generator: the coarse layer every theater's chart lies on, so that the ground never
 * simply ends where a theater's own detail does.
 *
 *   npm run make:backdrop [-- --zoom 5] [--refresh]
 *
 * Writes src/components/skins/WWIIPlottingRoom/basemaps/backdrop/: `land.json`, and the lines cut into
 * cells of CELL degrees (`cells/<west>_<south>.json`), so a chart loads only the cells it looks at:
 *  - land: Natural Earth 50m land (public domain) with its holes and the natural lakes of
 *    Natural Earth 50m lakes cut out (never reservoirs, which are modern). Modern coasts and shores.
 *  - rivers: Natural Earth 10m river centerlines and the regional supplements, modern courses, with
 *    Natural Earth's own English names. Canals are left out.
 *  - relief: contours at a few heights traced from AWS Terrain Tiles at a low zoom.
 *
 * Every line carries `minScale`, the chart scale (pixels to a degree of latitude) from which it is
 * drawn: a theater a few kilometres across and one that holds a continent read the same file. The skin
 * leaves out whatever a theater's own terrain file covers (`Terrain.cover`).
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { clipTo, linesOf, naturalEarth, pointInRing, polygonsOf, riverScale, simplifyMetres, simplifyRing, type Box, type Pt } from './lib/geo';
import { loadDem, traceLevel } from './lib/relief';

const { values } = parseArgs({ options: { zoom: { type: 'string', default: '5' }, refresh: { type: 'boolean', default: false }, out: { type: 'string' } } });
const ROOT = resolve(import.meta.dirname, '..');
const ATTRIBUTION = 'Beyond the theater: Natural Earth (public domain) · Terrain Tiles (Mapzen/AWS)';

/** Degrees to a side of the cells the lines are cut into. The skin reads it from land.json. */
const CELL = 20;
const LAND_TOLERANCE = 0.015;
/** Antarctica and the polar north are left off: no theater looks there, and Mercator tiles stop at 85°. */
const RELIEF_BOX: Box = { west: -180, east: 180, south: -58, north: 72 };
/** Heights traced, with the chart scale each is drawn from. Thousands are the index contours. */
const LEVELS: { level: number; minScale: number }[] = [
  { level: 200, minScale: 30 },
  { level: 500, minScale: 12 },
  { level: 1000, minScale: 0 },
  { level: 1500, minScale: 30 },
  { level: 2000, minScale: 0 },
  { level: 3000, minScale: 0 },
  { level: 4000, minScale: 0 },
  { level: 5000, minScale: 0 },
];
const RELIEF_TOLERANCE_M = 1500;
const RELIEF_MIN_LENGTH_KM = 60;
const RIVER_TOLERANCE_M = 400;
const area = (r: Pt[]) => r.reduce((a, [x, y], i) => a + x * r[(i + 1) % r.length]![1] - r[(i + 1) % r.length]![0] * y, 0) / 2;
const round = (p: Pt[], d: number): Pt[] => {
  const out: Pt[] = [];
  for (const [x, y] of p) {
    const q: Pt = [Number(x.toFixed(d)), Number(y.toFixed(d))];
    const last = out[out.length - 1];
    if (!last || last[0] !== q[0] || last[1] !== q[1]) out.push(q);
  }
  return out;
};
const KY = 110_574;
const metres = ([lon, lat]: Pt): Pt => [lon * 111_320 * Math.cos((lat * Math.PI) / 180), lat * KY];
const lengthKm = (p: Pt[]) => p.reduce((s, q, i) => (i ? s + Math.hypot((q[0] - p[i - 1]![0]) * 111_320 * Math.cos((q[1] * Math.PI) / 180), (q[1] - p[i - 1]![1]) * KY) : 0), 0) / 1000;

// ---------- land and lakes ----------

const land: Pt[][] = [];
const lakes: Pt[][] = [];
/** Land runs one way and water the other, so a nonzero fill leaves lakes open. */
function addRing(ring: Pt[], hole: boolean) {
  const simple = simplifyRing(ring.slice(0, -1), LAND_TOLERANCE);
  if (simple.length < 3 || Math.abs(area(simple)) <= LAND_TOLERANCE * LAND_TOLERANCE * 4) return;
  if (simple.every(([, y]) => y < -60)) return;
  if (area(simple) > 0 === hole) simple.reverse();
  land.push(round(simple, 3));
  if (hole) lakes.push(simple);
}
for (const f of (await naturalEarth('ne_50m_land')).features) {
  for (const poly of polygonsOf(f)) {
    if (poly[0]) addRing(poly[0], false);
    for (const hole of poly.slice(1)) addRing(hole, true);
  }
}
const lakeNames: string[] = [];
for (const f of (await naturalEarth('ne_50m_lakes')).features) {
  const p = f.properties ?? {};
  if (p.featurecla !== 'Lake' && p.featurecla !== 'Alkaline Lake') continue;
  const before = lakes.length;
  for (const poly of polygonsOf(f)) if (poly[0]) addRing(poly[0], true);
  if (lakes.length > before && typeof p.name === 'string') lakeNames.push(p.name);
}

// ---------- rivers ----------

interface Line { kind: 'STREAM' | 'CONTOUR'; name?: string; rank: 1 | 2; minScale: number; elevation?: number; path: Pt[] }
const lines: Line[] = [];
const seen = new Set<string>();
for (const layer of ['ne_10m_rivers_lake_centerlines', 'ne_10m_rivers_europe', 'ne_10m_rivers_north_america', 'ne_10m_rivers_australia']) {
  for (const f of (await naturalEarth(layer)).features) {
    const p = f.properties ?? {};
    const cla = String(p.featurecla ?? '');
    if (!/^(River|Lake Centerline)/.test(cla)) continue;
    const name = typeof p.name_en === 'string' && p.name_en ? p.name_en : typeof p.name === 'string' && p.name ? p.name : undefined;
    const rank = Number(p.scalerank ?? 10);
    for (const line of linesOf(f)) {
      if (line.length < 2) continue;
      // A centerline across a lake the land layer leaves open would draw a stroke over the water.
      const mid = line[Math.floor(line.length / 2)]!;
      if (cla.startsWith('Lake') && lakes.some((ring) => pointInRing(mid, ring))) continue;
      // The supplements repeat some reaches of the world layer.
      const key = `${line[0]!.join(',')}|${line[line.length - 1]!.join(',')}|${line.length}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const path = round(simplifyMetres(line, RIVER_TOLERANCE_M, metres), 3);
      if (path.length < 2) continue;
      lines.push({ kind: 'STREAM', ...(name ? { name } : {}), rank: rank <= 5 ? 1 : 2, minScale: riverScale(rank), path });
    }
  }
}
const rivers = lines.length;

// ---------- relief ----------

const dem = await loadDem(RELIEF_BOX, Number(values.zoom), 1.2, { refresh: values.refresh });
for (const { level, minScale } of LEVELS) {
  let n = 0;
  for (const { path: traced } of traceLevel(dem, level)) {
    if (lengthKm(traced) < RELIEF_MIN_LENGTH_KM) continue;
    const closed = traced.length > 3 && traced[0]![0] === traced[traced.length - 1]![0] && traced[0]![1] === traced[traced.length - 1]![1];
    // A closed loop gives Douglas-Peucker a zero-length baseline: simplify it in two halves.
    const half = Math.floor(traced.length / 2);
    const simple = closed
      ? [...simplifyMetres(traced.slice(0, half + 1), RELIEF_TOLERANCE_M, metres).slice(0, -1), ...simplifyMetres(traced.slice(half), RELIEF_TOLERANCE_M, metres)]
      : simplifyMetres(traced, RELIEF_TOLERANCE_M, metres);
    const path = round(simple, 3);
    if (path.length < 3) continue;
    lines.push({ kind: 'CONTOUR', rank: level % 1000 === 0 ? 1 : 2, minScale, elevation: level, path });
    n++;
  }
  console.error(`  ${level} m: ${n} contours`);
}

// ---------- write: land whole, lines by cell ----------

const outDir = resolve(values.out ?? resolve(ROOT, 'src/components/skins/WWIIPlottingRoom/basemaps/backdrop'));
rmSync(resolve(outDir, 'cells'), { recursive: true, force: true });
mkdirSync(resolve(outDir, 'cells'), { recursive: true });
writeFileSync(resolve(outDir, 'land.json'), `{\n"attribution": ${JSON.stringify(ATTRIBUTION)},\n"cell": ${CELL},\n"land": ${JSON.stringify(land)}\n}\n`);

const cells = new Map<string, Line[]>();
for (const line of lines) {
  let [w, e, so, n] = [Infinity, -Infinity, Infinity, -Infinity];
  for (const [x, y] of line.path) { w = Math.min(w, x); e = Math.max(e, x); so = Math.min(so, y); n = Math.max(n, y); }
  for (let cx = Math.floor(w / CELL) * CELL; cx <= e; cx += CELL) {
    for (let cy = Math.floor(so / CELL) * CELL; cy <= n; cy += CELL) {
      const box: Box = { west: cx, east: cx + CELL, south: cy, north: cy + CELL };
      for (const piece of clipTo(line.path, box)) {
        const path = round(piece, 3);
        if (path.length < 2) continue;
        const key = `${cx}_${cy}`;
        (cells.get(key) ?? cells.set(key, []).get(key)!).push({ ...line, path });
      }
    }
  }
}
let bytes = 0;
let largest = 0;
for (const [key, list] of cells) {
  const json = `{"lines":[\n${list.map((l) => JSON.stringify(l)).join(',\n')}\n]}\n`;
  writeFileSync(resolve(outDir, 'cells', `${key}.json`), json);
  bytes += json.length;
  largest = Math.max(largest, json.length);
}
console.log(`Wrote ${outDir}: land ${land.length} rings (${lakeNames.length} lakes cut out); ${rivers} river reaches and ${lines.length - rivers} contours in ${cells.size} cells of ${CELL}°, ${(bytes / 1024).toFixed(0)} KB in all, the largest ${(largest / 1024).toFixed(0)} KB.`);
