/**
 * Local gazetteer: one OpenStreetMap download per area, then every lookup is
 * instant and offline. Replaces the per-agent Overpass and Nominatim queries
 * (the slowest thing archive agents did: about 90 s each, often rate-limited).
 *
 *   npm run -s gaz -- build <area> --theater SOUTHERN_PENNSYLVANIA      bounds from the basemap
 *   npm run -s gaz -- build <area> --bbox=-77.75,39.5,-76.85,40.05     west,south,east,north
 *        [--lines | --no-lines]   named roads, streams and railways with geometry (default: on for areas up to 1.5 square degrees)
 *        [--refresh]
 *        [--pbf tmp/region.osm.pbf --pbf tmp/other.osm.pbf]   read local Geofabrik extracts instead of asking Overpass
 *                                                              (ways and nodes only: no relations, so no multipolygon woods or lakes)
 *   npm run -s gaz -- find <area> "Culp's Hill" "Marsh Creek" [--kind peak] [--limit 8]
 *   npm run -s gaz -- cross <area> "Marsh Creek" "Chambersburg"         where two named lines meet (bridges, junctions): control points
 *   npm run -s gaz -- near <area> 39.8199,-77.2203 [--radius 300]       what is at a point (is the hit the thing itself?)
 *   npm run -s gaz -- list
 *
 * <area> is any name (a theater id, a battle id). Data: © OpenStreetMap
 * contributors (ODbL), stored in research/.cache/osm/<area>.json. Every line of
 * output carries the OSM object and its type, so a hit can be judged (a peak
 * node, not an information board) and cited.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { readPbf, type Tags } from './lib/osmpbf';
import { CACHE_ROOT, overpass } from './lib/webcache';

interface Point {
  osm: string;
  kind: string;
  name: string;
  alt: string[];
  lat: number;
  lon: number;
  note?: string;
}
interface Line {
  osm: string;
  kind: string;
  name: string;
  alt: string[];
  /** [lon, lat] pairs. */
  path: [number, number][];
}
interface Area {
  area: string;
  bbox: { west: number; south: number; east: number; north: number };
  builtAt: string;
  /** Where the data came from when not the Overpass API (a local extract's file names). */
  source?: string;
  points: Point[];
  lines: Line[];
}
interface OsmElement {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  geometry?: ({ lat: number; lon: number } | null)[];
  tags?: Record<string, string>;
}

const DIR = resolve(CACHE_ROOT, 'osm');
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    theater: { type: 'string' },
    bbox: { type: 'string' },
    lines: { type: 'boolean' },
    'no-lines': { type: 'boolean' },
    refresh: { type: 'boolean', default: false },
    pbf: { type: 'string', multiple: true },
    kind: { type: 'string' },
    limit: { type: 'string', default: '8' },
    radius: { type: 'string', default: '300' },
  },
});
const [command, areaName, ...rest] = positionals;

const KIND_KEYS = ['place', 'natural', 'historic', 'railway', 'bridge', 'man_made', 'amenity', 'waterway', 'highway', 'building'];
const kindOf = (t: Record<string, string>) => {
  const k = KIND_KEYS.find((k) => t[k] && t[k] !== 'no');
  return k ? `${k}=${t[k]}` : 'other';
};
const altNames = (t: Record<string, string>) => [...new Set(Object.entries(t).filter(([k]) => /^(name:en|alt_name|old_name|int_name|official_name|loc_name|short_name)$/.test(k)).flatMap(([, v]) => v.split(';').map((s) => s.trim())))];
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/['’`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const r6 = (n: number) => Math.round(n * 1e6) / 1e6;
const metres = (aLat: number, aLon: number, bLat: number, bLon: number) => Math.hypot((bLat - aLat) * 111_320, (bLon - aLon) * 111_320 * Math.cos(((aLat + bLat) / 2) * (Math.PI / 180)));

function load(name: string | undefined): Area {
  if (!name) throw new Error('name the area (see `npm run -s gaz -- list`)');
  const file = resolve(DIR, `${name}.json`);
  if (!existsSync(file)) throw new Error(`no gazetteer for "${name}": build it first with \`npm run -s gaz -- build ${name} --theater <ID> | --bbox=W,S,E,N\``);
  return JSON.parse(readFileSync(file, 'utf8')) as Area;
}

/**
 * The same selection as the two Overpass queries in `build`, made from local extracts. Ways stand in
 * for Overpass's `nwr ... out center` with the middle of their bounding box; relations are not read.
 */
function fromExtracts(files: string[], b: Area['bbox'], places: string, fine: boolean, wantLines: boolean): { points: OsmElement[]; lines: OsmElement[] } {
  const placeRe = new RegExp(`^(${places})$`);
  const is = (v: string | undefined, re: RegExp) => v !== undefined && re.test(v);
  const pointLike = (t: Tags, node: boolean): boolean => {
    if (!t.name) return false;
    if (node && (is(t.place, placeRe) || is(t.natural, /^(peak|saddle|cape|volcano|spring)$/))) return true;
    if (!fine) return false;
    return (
      t.historic !== undefined || t.amenity === 'place_of_worship' || is(t.railway, /^(station|halt)$/) || is(t.man_made, /^(lighthouse|windmill|watermill|bridge)$/) ||
      (!node && t.bridge !== undefined) || is(t.natural, /^(wood|water|bay|beach|cliff|valley|ridge)$/) || is(t.building, /^(farm|church|chapel|castle|manor)$/) || t.place === 'farm'
    );
  };
  const lineLike = (t: Tags): boolean =>
    (t.highway !== undefined && t.name !== undefined && !/^(footway|steps|cycleway|service|pedestrian|path|bridleway|proposed|construction)$/.test(t.highway)) ||
    (is(t.waterway, /^(river|stream|canal)$/) && t.name !== undefined) ||
    is(t.railway, /^(rail|disused|abandoned|preserved|narrow_gauge)$/);
  const { nodes, ways } = readPbf(files.map((f) => resolve(f)), {
    box: b,
    pad: 0.05,
    node: (t) => pointLike(t, true),
    way: (_id, t) => pointLike(t, false) || (wantLines && lineLike(t)),
    log: (s) => console.error(`  ${s}`),
  });
  const points: OsmElement[] = [...nodes];
  const lines: OsmElement[] = [];
  for (const w of ways) {
    if (pointLike(w.tags, false)) {
      const lats = w.geometry.map((g) => g.lat);
      const lons = w.geometry.map((g) => g.lon);
      const center = { lat: (Math.min(...lats) + Math.max(...lats)) / 2, lon: (Math.min(...lons) + Math.max(...lons)) / 2 };
      // Overpass keeps a way that reaches into the box; its centre may still lie outside, as there.
      points.push({ type: 'way', id: w.id, center, tags: w.tags });
    }
    if (wantLines && lineLike(w.tags)) lines.push(w);
  }
  return { points, lines };
}

async function build(name: string): Promise<void> {
  let b: Area['bbox'];
  if (values.bbox) {
    const [west, south, east, north] = values.bbox.split(',').map(Number) as [number, number, number, number];
    b = { west, south, east, north };
  } else if (values.theater) {
    const { BASEMAPS } = await import('../src/components/skins/WWIIPlottingRoom/basemaps/index');
    const basemap = (BASEMAPS as Record<string, { bounds: Area['bbox'] }>)[values.theater];
    if (!basemap) throw new Error(`unknown theater ${values.theater}`);
    b = basemap.bounds;
  } else throw new Error('build needs --theater ID or --bbox=W,S,E,N');
  if (![b.west, b.south, b.east, b.north].every(Number.isFinite) || b.west >= b.east || b.south >= b.north) throw new Error('bbox must be west,south,east,north');
  const size = (b.east - b.west) * (b.north - b.south);
  const box = `(${b.south},${b.west},${b.north},${b.east})`;
  const log = (s: string) => console.error(`  ${s}`);

  // The larger the area, the fewer classes of thing: a continent's hamlets are no use and too many.
  const places = size > 150 ? 'city|town' : size > 4 ? 'city|town|village' : 'city|town|village|hamlet|suburb|neighbourhood|locality|isolated_dwelling|farm|island|islet';
  const fine =
    size > 4
      ? ''
      : `nwr["historic"]["name"]${box};nwr["amenity"="place_of_worship"]["name"]${box};nwr["railway"~"^(station|halt)$"]["name"]${box};` +
        `nwr["man_made"~"^(lighthouse|windmill|watermill|bridge)$"]["name"]${box};way["bridge"]["name"]${box};nwr["natural"~"^(wood|water|bay|beach|cliff|valley|ridge)$"]["name"]${box};` +
        `nwr["building"~"^(farm|church|chapel|castle|manor)$"]["name"]${box};nwr["place"="farm"]["name"]${box};`;
  console.error(`Places in ${box}…`);
  const pointQuery = `[out:json][timeout:170];(node["place"~"^(${places})$"]["name"]${box};node["natural"~"^(peak|saddle|cape|volcano|spring)$"]["name"]${box};${fine});out center tags;`;
  const wantLines = values['no-lines'] ? false : (values.lines ?? size <= 1.5);
  const local = values.pbf?.length ? fromExtracts(values.pbf, b, places, size <= 4, wantLines) : undefined;
  const pts = local ? { elements: local.points } : await overpass<{ elements: OsmElement[] }>(pointQuery, { refresh: values.refresh, log });
  const points: Point[] = [];
  for (const e of pts.elements) {
    const t = e.tags ?? {};
    const lat = e.lat ?? e.center?.lat;
    const lon = e.lon ?? e.center?.lon;
    if (!t.name || lat === undefined || lon === undefined) continue;
    // `start=` is OpenStreetMap's start_date: make-places uses it to leave out what was built after a battle.
    const note = [t.ele && `ele=${t.ele}`, t.population && `pop=${t.population}`, t.start_date && `start=${t.start_date.replace(/\s+/g, '_')}`, t.wikidata].filter(Boolean).join(' ');
    points.push({ osm: `${e.type}/${e.id}`, kind: kindOf(t), name: t.name, alt: altNames(t), lat: r6(lat), lon: r6(lon), ...(note ? { note } : {}) });
  }

  const lines: Line[] = [];
  if (wantLines) {
    console.error('Named roads, streams and railways…');
    const lineQuery =
      `[out:json][timeout:240];(way["highway"]["highway"!~"^(footway|steps|cycleway|service|pedestrian|path|bridleway|proposed|construction)$"]["name"]${box};` +
      `way["waterway"~"^(river|stream|canal)$"]["name"]${box};way["railway"~"^(rail|disused|abandoned|preserved|narrow_gauge)$"]${box};);out geom tags;`;
    const ws = local ? { elements: local.lines } : await overpass<{ elements: OsmElement[] }>(lineQuery, { refresh: values.refresh, log });
    for (const e of ws.elements) {
      const t = e.tags ?? {};
      if (!e.geometry) continue;
      const path = e.geometry.filter((g): g is { lat: number; lon: number } => g !== null).map((g) => [r6(g.lon), r6(g.lat)] as [number, number]);
      if (path.length > 1) lines.push({ osm: `way/${e.id}`, kind: kindOf(t), name: t.name ?? t.old_name ?? '(unnamed railway)', alt: altNames(t), path });
    }
  }
  mkdirSync(DIR, { recursive: true });
  const source = values.pbf?.length ? `extract ${values.pbf.map((f) => basename(f)).join(', ')}` : undefined;
  const area: Area = { area: name, bbox: b, builtAt: new Date().toISOString(), ...(source ? { source } : {}), points, lines };
  writeFileSync(resolve(DIR, `${name}.json`), JSON.stringify(area));
  console.log(`✓ ${name}: ${points.length} named places, ${lines.length} named ways${wantLines ? '' : ' (no lines: area too large, or --no-lines)'} in research/.cache/osm/${name}.json`);
}

const CYRILLIC: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u',
  ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', і: 'i', ї: 'yi', є: 'ye', ґ: 'g',
};
const translit = (s: string) => [...s.toLowerCase()].map((c) => CYRILLIC[c] ?? c).join('');

/** 3 = the name itself, 2 = contains the words, 1 = contains the letters. */
function score(q: string, names: string[]): number {
  if (!q) return 0;
  let best = 0;
  // A name in Cyrillic is also matched in a plain Latin transliteration ("Гумрак" as "gumrak").
  for (const raw of names.flatMap((n) => (/[\u0400-\u04ff]/.test(n) ? [n, translit(n)] : [n]))) {
    const n = norm(raw);
    if (n === q) return 3;
    if (` ${n} `.includes(` ${q} `)) best = Math.max(best, 2);
    else if (n.includes(q)) best = Math.max(best, 1);
  }
  return best;
}

function lengthKm(path: [number, number][]): number {
  let m = 0;
  for (let i = 1; i < path.length; i++) m += metres(path[i - 1]![1], path[i - 1]![0], path[i]![1], path[i]![0]);
  return m / 1000;
}

interface Group {
  name: string;
  kind: string;
  score: number;
  ways: Line[];
}
function lineGroups(a: Area, query: string): Group[] {
  const q = norm(query);
  const groups = new Map<string, Group>();
  for (const l of a.lines) {
    const s = score(q, [l.name, ...l.alt]);
    if (!s) continue;
    const key = `${l.name}|${l.kind}`;
    const g = groups.get(key) ?? { name: l.name, kind: l.kind, score: s, ways: [] };
    g.ways.push(l);
    groups.set(key, g);
  }
  return [...groups.values()].sort((x, y) => y.score - x.score || y.ways.length - x.ways.length);
}

function find(a: Area, queries: string[]): void {
  const limit = Number(values.limit);
  const date = a.builtAt.slice(0, 10);
  for (const query of queries) {
    const q = norm(query);
    console.log(`\n## ${query}`);
    const pts = a.points
      .map((p) => ({ p, s: score(q, [p.name, ...p.alt]) }))
      .filter((x) => x.s > 0 && (!values.kind || x.p.kind.includes(values.kind)))
      .sort((x, y) => y.s - x.s || x.p.kind.localeCompare(y.p.kind));
    for (const { p, s } of pts.slice(0, limit))
      console.log(`${s === 3 ? '=' : '~'} ${p.lat}, ${p.lon}  ${p.kind.padEnd(26)} "${p.name}"${p.alt.length ? ` (${p.alt.join('; ')})` : ''}  ${p.osm}${p.note ? `  ${p.note}` : ''}`);
    if (pts.length > limit) console.log(`  … ${pts.length - limit} more points (raise --limit or add --kind)`);
    const groups = values.kind ? lineGroups(a, query).filter((g) => g.kind.includes(values.kind!)) : lineGroups(a, query);
    for (const g of groups.slice(0, limit)) {
      const km = g.ways.reduce((sum, w) => sum + lengthKm(w.path), 0);
      const all = g.ways.flatMap((w) => w.path);
      const lons = all.map((c) => c[0]);
      const lats = all.map((c) => c[1]);
      console.log(
        `${g.score === 3 ? '=' : '~'} LINE ${g.kind.padEnd(22)} "${g.name}"  ${g.ways.length} way(s), ${km.toFixed(1)} km, lon ${Math.min(...lons)}..${Math.max(...lons)} lat ${Math.min(...lats)}..${Math.max(...lats)}  ${g.ways.slice(0, 4).map((w) => w.osm).join(' ')}${g.ways.length > 4 ? ' …' : ''}`,
      );
    }
    if (!pts.length && !groups.length) console.log('  nothing by that name in this area (try a shorter or modern spelling)');
  }
  console.log(`\nSource for a hit: OpenStreetMap (${a.source ?? 'Overpass API'}, ${date}): <object above>. "=" is the exact name, "~" a partial match.`);
}

/** Where segment p1-p2 meets q1-q2, if it does. Plain lon/lat is accurate enough over a few metres. */
function segmentsMeet(p1: [number, number], p2: [number, number], q1: [number, number], q2: [number, number]): [number, number] | undefined {
  const d = (p2[0] - p1[0]) * (q2[1] - q1[1]) - (p2[1] - p1[1]) * (q2[0] - q1[0]);
  if (d === 0) return undefined;
  const t = ((q1[0] - p1[0]) * (q2[1] - q1[1]) - (q1[1] - p1[1]) * (q2[0] - q1[0])) / d;
  const u = ((q1[0] - p1[0]) * (p2[1] - p1[1]) - (q1[1] - p1[1]) * (p2[0] - p1[0])) / d;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])] : undefined;
}

function boundsOf(path: [number, number][]): [number, number, number, number] {
  let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
  for (const [lon, lat] of path) (w = Math.min(w, lon)), (e = Math.max(e, lon)), (s = Math.min(s, lat)), (n = Math.max(n, lat));
  return [w, s, e, n];
}

function cross(a: Area, nameA: string | undefined, nameB: string | undefined): void {
  if (!nameA || !nameB) throw new Error('cross needs two names');
  const [ga, gb] = [lineGroups(a, nameA), lineGroups(a, nameB)];
  for (const [n, g] of [[nameA, ga], [nameB, gb]] as const) {
    if (!g.length) throw new Error(`no line named like "${n}" in ${a.area}${a.lines.length ? '' : ' (this area was built without lines: rebuild with --lines)'}`);
    console.log(`${n}: ${g.map((x) => `"${x.name}" [${x.kind}, ${x.ways.length} way(s)]`).join(', ')}`);
  }
  const hits: { lon: number; lat: number; how: string; a: Line; b: Line }[] = [];
  for (const wa of ga.flatMap((g) => g.ways)) {
    const ba = boundsOf(wa.path);
    for (const wb of gb.flatMap((g) => g.ways)) {
      if (wa.osm === wb.osm) continue;
      const bb = boundsOf(wb.path);
      if (ba[0] > bb[2] || bb[0] > ba[2] || ba[1] > bb[3] || bb[1] > ba[3]) continue;
      const shared = new Set(wa.path.map((c) => c.join(',')));
      const found: { c: [number, number]; how: string }[] = wb.path.filter((c) => shared.has(c.join(','))).map((c) => ({ c, how: 'shared node (junction)' }));
      if (!found.length)
        for (let i = 1; i < wa.path.length; i++)
          for (let j = 1; j < wb.path.length; j++) {
            const c = segmentsMeet(wa.path[i - 1]!, wa.path[i]!, wb.path[j - 1]!, wb.path[j]!);
            if (c) found.push({ c, how: 'crossing (bridge, ford or culvert)' });
          }
      for (const f of found) if (!hits.some((h) => metres(h.lat, h.lon, f.c[1], f.c[0]) < 25)) hits.push({ lon: r6(f.c[0]), lat: r6(f.c[1]), how: f.how, a: wa, b: wb });
    }
  }
  if (!hits.length) return console.log('They do not meet in this area.');
  for (const h of hits)
    console.log(`${h.lat}, ${h.lon}  ${h.how}\n    source: OpenStreetMap (${a.source ?? 'Overpass API'}, ${a.builtAt.slice(0, 10)}): ${h.a.osm.replace('/', ' ')} (${h.a.name}) x ${h.b.osm.replace('/', ' ')} (${h.b.name})`);
}

function near(a: Area, at: string | undefined): void {
  const [lat, lon] = (at ?? '').split(',').map(Number) as [number, number];
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error('near needs lat,lon');
  const radius = Number(values.radius);
  const pts = a.points.map((p) => ({ p, m: metres(lat, lon, p.lat, p.lon) })).filter((x) => x.m <= radius).sort((x, y) => x.m - y.m);
  for (const { p, m } of pts.slice(0, 25)) console.log(`${String(Math.round(m)).padStart(5)} m  ${p.kind.padEnd(26)} "${p.name}"  ${p.lat}, ${p.lon}  ${p.osm}`);
  const seen = new Set<string>();
  for (const l of a.lines) {
    const m = Math.min(...l.path.map((c) => metres(lat, lon, c[1], c[0])));
    if (m <= radius && !seen.has(l.name)) (seen.add(l.name), console.log(`${String(Math.round(m)).padStart(5)} m  LINE ${l.kind.padEnd(21)} "${l.name}"  ${l.osm}`));
  }
  if (!pts.length && !seen.size) console.log(`nothing named within ${radius} m`);
}

try {
  if (command === 'build' && areaName) await build(areaName);
  else if (command === 'find') find(load(areaName), rest);
  else if (command === 'cross') cross(load(areaName), rest[0], rest[1]);
  else if (command === 'near') near(load(areaName), rest[0]);
  else if (command === 'list') {
    for (const f of existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.json')) : []) {
      const a = JSON.parse(readFileSync(resolve(DIR, f), 'utf8')) as Area;
      console.log(`${a.area.padEnd(28)} ${a.points.length} places, ${a.lines.length} ways, built ${a.builtAt.slice(0, 10)}, bbox ${a.bbox.west},${a.bbox.south},${a.bbox.east},${a.bbox.north}`);
    }
  } else {
    console.error('usage: npm run -s gaz -- build <area> --theater ID|--bbox=W,S,E,N | find <area> names… | cross <area> A B | near <area> lat,lon | list');
    process.exit(2);
  }
} catch (e) {
  console.error(`✗ ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
}
