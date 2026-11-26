/**
 * Continental river generator: named river centerlines from Natural Earth
 * (public domain, naturalearthdata.com), clipped to a theater and written as a
 * streams-only `Terrain` JSON file the skin loads on demand.
 *
 *   npm run make:rivers -- --id EASTERN_FRONT [--out path.json]
 *
 * Reads scripts/rivers/<THEATER_ID>.json (see `RiversConfig` below) and writes
 * src/components/skins/WWIIPlottingRoom/basemaps/terrain/<THEATER_ID>.json.
 * This is the large-frame counterpart of scripts/make-terrain.ts: for a frame
 * hundreds of kilometres across, OpenStreetMap is far too heavy for whole
 * rivers and fine contours are noise, so only the big rivers are drawn. The two
 * scripts write the same file; use one or the other for a theater.
 *
 * Layers (downloaded once into node_modules/.cache/natural-earth/):
 *  - world:  ne_10m_rivers_lake_centerlines, the main rivers of the world;
 *  - europe: ne_10m_rivers_europe, the European supplement with the smaller
 *    rivers (Pilica, Bzura, Narew, San, Berezina, Luga...).
 *
 * Anachronism: Natural Earth is the modern map. Courses are the modern
 * channels, and where a river now runs through a reservoir (the Dnieper below
 * Kiev, much of the Volga and lower Don) the line is the reservoir's
 * centerline, an approximation of the drowned channel. Choose each river by
 * name from the briefing's sources and print the name a period map gives it.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { linesOf, naturalEarth, pointInRing, polygonsOf, riverScale, simplifyMetres, type NaturalEarthFeature as Feature, type Pt } from './lib/geo';

interface Box { west: number; east: number; south: number; north: number }

/** Picks Natural Earth features. All given conditions must hold. */
interface Selector {
  /** Defaults to world. */
  layer?: 'world' | 'europe';
  /** Matched against the feature's `name` or `name_en`. */
  name?: string;
  /** Natural Earth `rivernum`, for a reach the layer labels wrongly. */
  rivernum?: number;
  /** [west, south, east, north]: the line must have a vertex inside. */
  within?: [number, number, number, number];
  /**
   * Leave out the "Lake Centerline" reaches. Set it where the river crosses a
   * natural lake the basemap draws (the Neva through Ladoga); leave it unset
   * where the lake is a modern reservoir, which the basemap does not draw.
   */
  riverOnly?: boolean;
}
interface RiverConfig {
  /** Printed name, as a period map gives it. */
  name: string;
  minZoom: number;
  /** 1 = main river (heavier line). */
  rank: 1 | 2;
  select: Selector[];
  /** Free text: which Natural Earth features were used, and caveats. Not used by the script. */
  note?: string;
}
interface RiversConfig {
  /** Free text: what the theater covers and the anachronism caveats. Not used by the script. */
  comment?: string;
  theaterId: string;
  /** The basemap frame. */
  bounds: Box;
  /** Lines are kept this fraction of the frame past each edge, so they fill the view while panning. */
  pad: number;
  /** Douglas-Peucker tolerance in metres. */
  tolerance: number;
  /**
   * Also draw every other Natural Earth river that reaches the padded frame, under Natural Earth's
   * own English name and thinned by its scalerank exactly as the world backdrop thins its rivers:
   * the backdrop is kept out of the padded frame, so without this the rivers would thicken at its edge.
   */
  fill?: boolean;
  /** Passed on to the skin (see `Terrain.backdrop`). */
  backdrop?: { rivers?: boolean; rename?: Record<string, string> };
}
interface FileConfig extends RiversConfig {
  rivers: RiverConfig[];
}

const ATTRIBUTION = 'Rivers: Natural Earth (public domain), modern courses';
const LAYERS = { world: 'ne_10m_rivers_lake_centerlines', europe: 'ne_10m_rivers_europe' } as const;
/** Pieces of one river whose ends lie closer than this (degrees, a few km) are joined into one line. */
const JOIN = 0.05;

const { values } = parseArgs({ options: { id: { type: 'string' }, out: { type: 'string' } } });
if (!values.id || !/^[A-Z][A-Z0-9_]*$/.test(values.id)) throw new Error('--id must be a THEATER_ID, e.g. EASTERN_FRONT');

const ROOT = resolve(import.meta.dirname, '..');
const configPath = resolve(ROOT, `scripts/rivers/${values.id}.json`);
if (!existsSync(configPath)) throw new Error(`No config at ${configPath}`);
const config = JSON.parse(readFileSync(configPath, 'utf8')) as FileConfig;
if (config.theaterId !== values.id) throw new Error(`Config theaterId ${config.theaterId} does not match --id ${values.id}`);
const { bounds } = config;
if (!(bounds.west < bounds.east && bounds.south < bounds.north)) throw new Error('bounds are inverted');
const padX = (bounds.east - bounds.west) * config.pad;
const padY = (bounds.north - bounds.south) * config.pad;
const clip: Box = { west: bounds.west - padX, east: bounds.east + padX, south: bounds.south - padY, north: bounds.north + padY };

const layer = async (name: string): Promise<Feature[]> => (await naturalEarth(name)).features;
const features = { world: await layer(LAYERS.world), europe: await layer(LAYERS.europe) };

// ---------- geometry ----------

const LAT0 = (bounds.south + bounds.north) / 2;
const KX = 111_320 * Math.cos((LAT0 * Math.PI) / 180);
const KY = 110_574;
const near = (a: Pt, b: Pt) => Math.abs(a[0] - b[0]) < JOIN && Math.abs(a[1] - b[1]) < JOIN;
const lengthKm = (p: Pt[]) => p.reduce((s, q, i) => (i ? s + Math.hypot((q[0] - p[i - 1]![0]) * KX, (q[1] - p[i - 1]![1]) * KY) : 0), 0) / 1000;

/** Joins pieces that meet end to end (reversing as needed) into as few lines as possible. */
function join(pieces: Pt[][]): Pt[][] {
  const left = pieces.map((p) => [...p]);
  const out: Pt[][] = [];
  while (left.length) {
    let line = left.shift()!;
    for (let grew = true; grew; ) {
      grew = false;
      for (let i = 0; i < left.length; i++) {
        const p = left[i]!;
        const [a, z] = [line[0]!, line[line.length - 1]!];
        const [pa, pz] = [p[0]!, p[p.length - 1]!];
        if (near(z, pa)) line = [...line, ...p.slice(1)];
        else if (near(z, pz)) line = [...line, ...[...p].reverse().slice(1)];
        else if (near(a, pz)) line = [...p, ...line.slice(1)];
        else if (near(a, pa)) line = [...[...p].reverse(), ...line.slice(1)];
        else continue;
        left.splice(i, 1);
        grew = true;
        break;
      }
    }
    out.push(line);
  }
  return out;
}

/** Cuts a polyline to the clip box (Liang-Barsky per segment); returns the pieces inside. */
function clipLine(line: Pt[]): Pt[][] {
  const out: Pt[][] = [];
  let cur: Pt[] = [];
  for (let i = 1; i < line.length; i++) {
    const [x0, y0] = line[i - 1]!;
    const [x1, y1] = line[i]!;
    const dx = x1 - x0;
    const dy = y1 - y0;
    let t0 = 0;
    let t1 = 1;
    let ok = true;
    for (const [p, q] of [[-dx, x0 - clip.west], [dx, clip.east - x0], [-dy, y0 - clip.south], [dy, clip.north - y0]] as [number, number][]) {
      if (p === 0) {
        if (q < 0) ok = false;
        continue;
      }
      const r = q / p;
      if (p < 0) t0 = Math.max(t0, r);
      else t1 = Math.min(t1, r);
    }
    if (!ok || t0 > t1) {
      if (cur.length > 1) out.push(cur);
      cur = [];
      continue;
    }
    const a: Pt = [x0 + dx * t0, y0 + dy * t0];
    const b: Pt = [x0 + dx * t1, y0 + dy * t1];
    if (!cur.length) cur.push(a);
    cur.push(b);
    if (t1 < 1) {
      out.push(cur);
      cur = [];
    }
  }
  if (cur.length > 1) out.push(cur);
  return out;
}

/** Douglas-Peucker in local metres. */
const simplify = (pts: Pt[], tol: number): Pt[] => simplifyMetres(pts, tol, ([lon, lat]) => [lon * KX, lat * KY]);

// ---------- select and write ----------

interface OutLine { kind: 'STREAM'; name?: string; minZoom: number; rank: 1 | 2; path: Pt[] }
const out: OutLine[] = [];
const r4 = (n: number) => Math.round(n * 1e4) / 1e4;

const used = new Set<Feature>();
for (const river of config.rivers) {
  const pieces: Pt[][] = [];
  for (const sel of river.select) {
    const before = pieces.length;
    for (const f of features[sel.layer ?? 'world']) {
      const p = f.properties;
      if (sel.name !== undefined && p.name !== sel.name && p.name_en !== sel.name) continue;
      if (sel.rivernum !== undefined && p.rivernum !== sel.rivernum) continue;
      if (sel.riverOnly && p.featurecla !== 'River') continue;
      for (const line of linesOf(f)) {
        if (line.length < 2) continue;
        const w = sel.within;
        if (w && !line.some(([x, y]) => x >= w[0] && x <= w[2] && y >= w[1] && y <= w[3])) continue;
        pieces.push(line);
        used.add(f);
      }
    }
    if (pieces.length === before) throw new Error(`${river.name}: selector ${JSON.stringify(sel)} matched nothing`);
  }
  const lines = join(pieces)
    .flatMap(clipLine)
    .map((l) => simplify(l, config.tolerance).map(([x, y]): Pt => [r4(x), r4(y)]))
    .filter((l) => l.length > 1 && lengthKm(l) > 2);
  if (!lines.length) throw new Error(`${river.name}: nothing inside the frame`);
  for (const path of lines) out.push({ kind: 'STREAM', name: river.name, minZoom: river.minZoom, rank: river.rank, path });
  console.log(`${river.name.padEnd(16)} ${String(pieces.length).padStart(3)} pieces -> ${lines.length} line(s), ${Math.round(lines.reduce((s, l) => s + lengthKm(l), 0))} km`);
}

if (config.fill) {
  // The skin's projection (projection.ts): pixels to a degree of latitude at zoom 1.
  const scale = Math.max(1000 / ((bounds.east - bounds.west) * Math.cos((LAT0 * Math.PI) / 180)), 640 / (bounds.north - bounds.south));
    // Natural lakes are open water on the basemap: a centerline across one would draw a stroke over it.
  const lakes = (await layer('ne_10m_lakes')).filter((f) => f.properties.featurecla === 'Lake' || f.properties.featurecla === 'Alkaline Lake').flatMap((f) => polygonsOf(f).map((p) => p[0]!));
  const picked = new Set(config.rivers.map((r) => r.name.toLowerCase()));
  const seen = new Set<string>();
  let more = 0;
  for (const f of [...features.world, ...features.europe]) {
    if (used.has(f)) continue;
    const p = f.properties;
    const cla = String(p.featurecla ?? '');
    if (!/^(River|Lake Centerline)/.test(cla)) continue;
    const name = typeof p.name_en === 'string' && p.name_en ? p.name_en : typeof p.name === 'string' && p.name ? p.name : undefined;
    for (const line of linesOf(f)) {
      if (line.length < 2) continue;
      if (cla.startsWith('Lake') && lakes.some((ring) => pointInRing(line[Math.floor(line.length / 2)]!, ring))) continue;
      const key = `${line[0]!.join(',')}|${line[line.length - 1]!.join(',')}|${line.length}`;
      if (seen.has(key)) continue;
      seen.add(key);
      for (const piece of clipLine(line)) {
        const path = simplify(piece, config.tolerance).map(([x, y]): Pt => [r4(x), r4(y)]);
        if (path.length < 2) continue;
        // A reach of a river the config names elsewhere keeps the config's name off it: one name, one river.
        out.push({ kind: 'STREAM', ...(name && !picked.has(name.toLowerCase()) ? { name } : {}), minZoom: Math.round((riverScale(Number(p.scalerank ?? 10)) / scale) * 100) / 100, rank: 2, path });
        more++;
      }
    }
  }
  console.log(`fill: ${more} more reaches`);
}

const outPath = resolve(values.out ?? resolve(ROOT, `src/components/skins/WWIIPlottingRoom/basemaps/terrain/${values.id}.json`));
const body = out.map((l) => JSON.stringify(l)).join(',\n');
writeFileSync(outPath, `{\n"attribution": ${JSON.stringify(ATTRIBUTION)},\n"cover": ${JSON.stringify({ water: [clip] })},${config.backdrop ? `\n"backdrop": ${JSON.stringify(config.backdrop)},` : ''}\n"lines": [\n${body}\n]\n}\n`);
console.log(`Wrote ${outPath}: ${out.length} lines, ${out.reduce((n, l) => n + l.path.length, 0)} points.`);
