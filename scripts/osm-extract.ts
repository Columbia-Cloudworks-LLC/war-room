/**
 * Cuts a theater's roads, railways and streams out of local OpenStreetMap extracts (.osm.pbf, as
 * published per region by download.geofabrik.de), so `make:terrain` does not depend on the public
 * Overpass servers.
 *
 *   npm run osm:extract -- --id VERDUN tmp/lorraine-latest.osm.pbf tmp/champagne-ardenne-latest.osm.pbf
 *   npm run make:terrain -- --id VERDUN --osm scripts/terrain/.cache/VERDUN-extract.json
 *
 * It writes the same shape Overpass returns for `out tags geom` ({ elements: way[] }): every way inside
 * the theater's frame (padded) that has a `highway`, `railway` or `waterway` tag and a `name`, `ref` or
 * `operator`, every `railway` way named or not, plus every way the theater's config selects by id.
 * `make:terrain` then applies the config's selectors itself. Data © OpenStreetMap contributors (ODbL),
 * as the terrain file's own attribution says. The reader is `scripts/lib/osmpbf.ts`.
 *
 * --lean, for a frame hundreds of kilometres across (ITALIA): keeps a road only if its `ref` or `name`
 * is one a road selector of the config asks for, a stream only if it is a river or stream (no
 * ditches, drains or canals), and railways only if the config draws any,
 * so the file stays small enough to read back (every named street of three Italian regions is
 * hundreds of megabytes). Streams are kept as without it.
 *
 * --corridor KM (with --lean): also keeps every road (trunk to residential) within KM of the straight
 * line between consecutive `route` waypoints of each configured road, whatever its tags. A road picked
 * by `ref` breaks wherever the old line runs through a town under street names or an unnumbered
 * roundabout; with the corridor kept, a `{ highway, within }` selector can carry it across.
 */
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { readPbf } from './lib/osmpbf';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { values, positionals } = parseArgs({
  options: { id: { type: 'string' }, out: { type: 'string' }, pad: { type: 'string', default: '0.15' }, lean: { type: 'boolean', default: false }, corridor: { type: 'string' } },
  allowPositionals: true,
});
if (!values.id || !positionals.length) {
  console.error('usage: npm run osm:extract -- --id THEATER_ID <file.osm.pbf> [more.osm.pbf ...] [--pad 0.15] [--out file.json]');
  process.exit(1);
}

interface Selector { way?: number; name?: string; ref?: string; highway?: string; within?: [number, number, number, number] }
interface LineConfig { name: string; select?: Selector[]; route?: [number, number][] }
interface Config { bounds: { west: number; east: number; south: number; north: number }; margin?: number; roads?: LineConfig[]; rails?: LineConfig[]; streams?: LineConfig[] }
const config = JSON.parse(readFileSync(resolve(ROOT, `scripts/terrain/${values.id}.json`), 'utf8')) as Config;
const pad = Number(values.pad);
// The theater's ground runs `margin` frames past the frame (see make-terrain); the pad is added to that.
const mx = (config.bounds.east - config.bounds.west) * (config.margin ?? 0) + pad;
const my = (config.bounds.north - config.bounds.south) * (config.margin ?? 0) + pad;
const box = { west: config.bounds.west - mx, east: config.bounds.east + mx, south: config.bounds.south - my, north: config.bounds.north + my };
const wantedIds = new Set<number>();
for (const line of [...(config.roads ?? []), ...(config.rails ?? []), ...(config.streams ?? [])]) {
  for (const sel of line.select ?? []) if (sel.way !== undefined) wantedIds.add(sel.way);
}

const roadSelectors = (config.roads ?? []).flatMap((l) => l.select ?? [{ name: l.name }]);
const roadNames = new Set(roadSelectors.flatMap((s) => (s.name === undefined ? [] : [s.name])));
const roadRefs = new Set(roadSelectors.flatMap((s) => (s.ref === undefined ? [] : [s.ref])));
const wantedRoad = (t: Record<string, string>) => (t.name !== undefined && roadNames.has(t.name)) || (t.ref ?? '').split(/[;,]/).some((r) => roadRefs.has(r.trim()));
const lean = values.lean;
/** Roads a `{ highway, within }` selector may pick, and the corridors round each route: kept by geometry. */
const ROAD_CLASS = /^(trunk|primary|secondary|tertiary|unclassified|residential|living_street)(_link)?$/;
const classSelectors = roadSelectors.filter((s) => s.highway !== undefined && s.within).map((s) => ({ re: new RegExp(s.highway!), box: s.within! }));
const corridorKm = values.corridor === undefined ? 0 : Number(values.corridor);
const corridors: { a: [number, number]; b: [number, number] }[] = [];
if (corridorKm > 0) for (const l of config.roads ?? []) for (let i = 1; i < (l.route ?? []).length; i++) corridors.push({ a: l.route![i - 1]!, b: l.route![i]! });
const nearSegment = (lon: number, lat: number, a: [number, number], b: [number, number]) => {
  const kx = 111.32 * Math.cos((lat * Math.PI) / 180);
  const [ax, ay, bx, by, px, py] = [a[0] * kx, a[1] * 110.57, b[0] * kx, b[1] * 110.57, lon * kx, lat * 110.57];
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy) <= corridorKm;
};
const byGeometry = (t: Record<string, string>) => lean && t.highway !== undefined && ROAD_CLASS.test(t.highway) && (corridors.length > 0 || classSelectors.some((c) => c.re.test(t.highway!)));
const anyRails = (config.rails ?? []).length > 0;
const { ways } = readPbf(positionals.map((f) => resolve(f)), {
  box,
  // Old trackbed is often unnamed (railway=abandoned under a cycleway), so every railway way is kept.
  way: (id, t) =>
    wantedIds.has(id) ||
    (t.railway !== undefined && (!lean || anyRails)) ||
    (t.waterway !== undefined && (!lean || t.waterway === 'river' || t.waterway === 'stream') && (t.name !== undefined || t.ref !== undefined || t.operator !== undefined)) ||
    (t.highway !== undefined && (lean ? wantedRoad(t) || byGeometry(t) : t.name !== undefined || t.ref !== undefined || t.operator !== undefined)),
  keep: (w) => {
    const t = w.tags;
    if (!byGeometry(t) || wantedIds.has(w.id) || wantedRoad(t)) return true;
    return w.geometry.some((g) => classSelectors.some((c) => c.re.test(t.highway!) && g.lon >= c.box[0] && g.lon <= c.box[2] && g.lat >= c.box[1] && g.lat <= c.box[3]) || corridors.some((c) => nearSegment(g.lon, g.lat, c.a, c.b)));
  },
  log: (line) => console.log(line),
});

const have = new Set(ways.map((w) => w.id));
const missing = [...wantedIds].filter((id) => !have.has(id));
if (missing.length) console.warn(`! ways the config selects by id but the extracts do not hold: ${missing.join(', ')}`);

const outPath = resolve(values.out ?? resolve(ROOT, `scripts/terrain/.cache/${values.id}-extract.json`));
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `{"elements":[\n${ways.map((w) => JSON.stringify(w)).join(',\n')}\n]}\n`);
console.log(`Wrote ${outPath}: ${ways.length.toLocaleString()} ways, ${(statSync(outPath).size / 1e6).toFixed(1)} MB. Next: npm run make:terrain -- --id ${values.id} --osm ${outPath}`);
