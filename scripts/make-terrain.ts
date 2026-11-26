/**
 * Inland terrain generator: roads, railways, streams and contour lines for a
 * theater, from free open data, written as a `Terrain` JSON file the skin
 * loads on demand.
 *
 *   npm run make:terrain -- --id SOUTHERN_PENNSYLVANIA [--out path.json] [--refresh] [--query] [--osm export.json]
 *
 * Reads scripts/terrain/<THEATER_ID>.json (see `TerrainConfig` below) and
 * writes src/components/skins/WWIIPlottingRoom/basemaps/terrain/<THEATER_ID>.json.
 * Downloads are cached in scripts/terrain/.cache/ (gitignored); --refresh
 * ignores the cache. When the public Overpass servers are at capacity, --query
 * prints the Overpass query and stops, so it can be run elsewhere (for example
 * overpass-turbo.eu, Export > raw data), and --osm reads that saved JSON
 * instead of querying.
 *
 * Sources:
 *  - Relief: AWS Terrain Tiles (Mapzen "terrarium" PNGs; USGS 3DEP, SRTM), no key.
 *    Contours are traced with marching squares over a lightly blurred DEM.
 *  - Roads, railways, streams: OpenStreetMap via the Overpass API (ODbL).
 *
 * Anachronism: OSM is the modern map. The config must list only roads,
 * railways and streams that existed at the time of the battle, chosen by
 * name/ref from the briefing's sources; what is drawn is their *modern
 * alignment*. Leave out bypasses, freeways, reservoirs, woods and town
 * footprints. Relief is taken as unchanged.
 *
 * A line is selected by OSM tags (`select`), then either routed through the
 * selected ways along `route` waypoints (one clean polyline, immune to dual
 * carriageways and sidings; fails loudly if the ways do not connect), or,
 * without `route`, merged end to end (streams).
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { clipTo, naturalEarth, pointInRing, polygonsOf, simplifyMetres, splitAtBox, type Box, type Pt } from './lib/geo';
import { Heap, loadDem, traceLevel } from './lib/relief';


interface ContourConfig {
  /** Terrain tile zoom to sample: 10-11 for a theater, 13-14 for a battlefield. */
  tileZoom: number;
  /** Contour interval in metres. */
  interval: number;
  /** Multiples of this are index contours (rank 1). */
  indexEvery: number;
  minZoom: number;
  /** Index contours may appear earlier than the intermediates. Defaults to minZoom. */
  indexMinZoom?: number;
  /** Gaussian blur of the DEM, sigma in tile pixels. */
  smooth: number;
  /** Douglas-Peucker tolerance in metres. */
  tolerance: number;
  /** Closed loops and open scraps shorter than this many metres are dropped. */
  minLength: number;
  /** Lowest level traced. On a coast the 0 m level is the modern shoreline again, a second coast beside the basemap's: set 1 or more to leave it out. */
  minLevel?: number;
  /**
   * Closed depressions are dropped unless this is set: in a modern DEM they are
   * nearly always quarries, pits and ponded culverts. Set it for karst or craters.
   */
  keepDepressions?: boolean;
}
/** OSM tag values a way must have (each compared against the `;`-separated tag value). */
interface Selector {
  ref?: string;
  name?: string;
  operator?: string;
  /** One OSM way by id, for an unnamed connector the tags cannot pick out. */
  way?: number;
  /**
   * A regular expression on the `highway` tag, with `within`: every road of that class in the box,
   * whatever its name or ref. Carries a road picked by ref across a town it enters under street names
   * (a local extract made with `osm:extract --lean --corridor` holds them). Keep the box tight.
   */
  highway?: string;
  /** [west, south, east, north]: the way must have a node inside. */
  within?: [number, number, number, number];
}
interface LineConfig {
  /** Printed name, as it was known at the time. */
  name: string;
  minZoom: number;
  rank: 1 | 2;
  /** Defaults to [{ name }]. */
  select?: Selector[];
  /** [lon, lat] waypoints: start, optional vias, end. Snapped to the selected ways. */
  route?: Pt[];
  /** Free text: the modern alignment and why it was chosen. Not used by the script. */
  note?: string;
  /**
   * With `route`: other roads of these classes (a regular expression on `highway`) may carry the line
   * where the selected ways break, at `cost` times their length, so the route keeps to the selected
   * ways wherever they run and crosses a town's streets or an unnumbered roundabout only where it must.
   * The script prints how far each line went off its selected ways; read it. Needs the roads in the
   * data: a local extract made with `osm:extract --lean --corridor`.
   */
  detour?: { highway: string; cost: number };
}
interface TerrainConfig {
  /** Free text: what the theater covers and the anachronism caveats. Not used by the script. */
  comment?: string;
  theaterId: string;
  /** The basemap frame. */
  bounds: Box;
  /**
   * How far past the frame the theater's own ground is drawn, as a fraction of the frame on each
   * side (0.6 is as far as the basemap's land goes): contours as inside the frame, and every line
   * carried on to that edge. The chart is seldom held exactly on its frame, so a theater whose
   * ground stopped there would show its edge.
   */
  margin?: number;
  /**
   * Coarse relief around the theater: `pad` frames past the frame on each side (or `bounds`),
   * traced with its own `contours` and drawn from zoom 0. Outside the margin it is all the relief
   * there is; inside, it shows only until the theater's own contours come in, so pulling back to
   * hold a distant place does not empty the frame. Beyond it the world backdrop takes over.
   */
  surround?: { pad?: number; bounds?: Box; contours: ContourConfig };
  /**
   * Every named `waterway=river` in the margined frame that no `streams` entry selects, drawn
   * under its OpenStreetMap name (less `strip`, a regular expression: "^(La|Le|L') ?"). Needs
   * a local extract (`--osm`); Overpass is only asked for the lines the config names.
   */
  autoStreams?: { minZoom: number; rank?: 1 | 2; minLengthKm: number; strip?: string; kinds?: string[]; /** Print `name:en` (or `int_name`) and leave out a river that has neither: for a country whose map is not in Latin script. */ latin?: boolean; /** Print a river under another name: its period name, or one name for a river OpenStreetMap names two ways. Keyed by the name as it would otherwise print. */ rename?: Record<string, string>; /** Names (as they would print) to leave out: canals and drains tagged as rivers. */ exclude?: string[] };
  /** Passed on to the skin: keep the world backdrop's modern rivers off this theater, or print them under other names here. */
  backdrop?: { rivers?: boolean; rename?: Record<string, string> };
  /**
   * Where this file claims the water, as boxes that must not overlap (default: the margined frame).
   * Give it when the OpenStreetMap extracts cover only part of the margined frame (a neighbouring
   * region or country not downloaded): every stream is cut to these boxes, and outside them the
   * world backdrop's rivers carry on, so no part of the chart is left without rivers. Draw the boxes
   * round ground the extracts hold; open sea can go in either.
   */
  water?: Box[];
  /** Douglas-Peucker tolerance in metres for roads, rails and streams. */
  lineTolerance: number;
  /**
   * Metres: a routed line may step from the end of a selected way to any selected way this close.
   * Town roundabouts and junction links often carry no `ref` and no name, so a road selected by ref
   * breaks at every one; a few tens of metres bridges them without letting the route jump to a
   * parallel road. Default 0 (ways must share a node).
   */
  routeBridge?: number;
  contours?: ContourConfig;
  /**
   * Ground dug out since the battle (quarries, open-pit mines). Inside each box
   * every closed pit is found by flooding it to its spill level, and the
   * flooded cells are replaced by a smooth surface stretched across the pit's
   * rim. Ground that drains out of the box is untouched, so the box can be
   * drawn generously. The script lists the closed depressions it finds.
   * With `mound: true` the box holds a raised work built since (a monument
   * mound, a spoil heap): every cell inside is replaced by a smooth surface
   * stretched across the box edge, so draw the box tight around its foot.
   */
  modernRelief?: { name: string; bounds: Box; mound?: boolean }[];
  /**
   * Boxes drawn in finer detail. Inside a box the theater contours are replaced
   * by the box's own (levels shared with the theater keep the theater minZoom),
   * and lines are simplified with the box's tolerance and kept to 5 decimals.
   * A box outside the margined frame is a pocket of detail round a far place a briefing names
   * (Chantilly from Verdun): the surround's coarse relief gives way to it there the same way.
   */
  details?: { name?: string; bounds: Box; lineTolerance: number; contours?: ContourConfig }[];
  roads?: LineConfig[];
  rails?: LineConfig[];
  streams?: LineConfig[];
}
interface OutLine {
  kind: 'ROAD' | 'RAIL' | 'STREAM' | 'CONTOUR';
  name?: string;
  minZoom: number;
  maxZoom?: number;
  rank: 1 | 2;
  elevation?: number;
  path: Pt[];
}

const ATTRIBUTION = '© OpenStreetMap contributors (ODbL) · Terrain Tiles (Mapzen/AWS; USGS 3DEP, SRTM)';
const USER_AGENT = 'war-room-terrain-script';
const OVERPASS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
];
const BASE_FILTER = {
  ROAD: '["highway"~"^(trunk|primary|secondary|tertiary|unclassified|residential|living_street)(_link)?$"]',
  RAIL: '["railway"~"^(rail|disused|abandoned|preserved)$"]',
  STREAM: '["waterway"~"^(river|stream)$"]',
} as const;
/** A route waypoint farther than this from every selected way is a config error. */
const MAX_SNAP_M = 400;
/** Unrouted (merged) pieces shorter than this are dropped. */
const MIN_MERGED_M = 1000;

const { values } = parseArgs({
  options: { id: { type: 'string' }, out: { type: 'string' }, osm: { type: 'string' }, query: { type: 'boolean', default: false }, refresh: { type: 'boolean', default: false } },
});
if (!values.id || !/^[A-Z][A-Z0-9_]*$/.test(values.id)) throw new Error('--id must be a THEATER_ID, e.g. SOUTHERN_PENNSYLVANIA');

const ROOT = resolve(import.meta.dirname, '..');
const CACHE = resolve(ROOT, 'scripts/terrain/.cache');
const configPath = resolve(ROOT, `scripts/terrain/${values.id}.json`);
if (!existsSync(configPath)) throw new Error(`No config at ${configPath}`);
const config = JSON.parse(readFileSync(configPath, 'utf8')) as TerrainConfig;
if (config.theaterId !== values.id) throw new Error(`Config theaterId ${config.theaterId} does not match --id ${values.id}`);
const bounds = config.bounds;
if (!(bounds.west < bounds.east && bounds.south < bounds.north)) throw new Error('bounds are inverted');
const details = config.details ?? [];
const grow = (b: Box, f: number): Box => ({ west: b.west - (b.east - b.west) * f, east: b.east + (b.east - b.west) * f, south: b.south - (b.north - b.south) * f, north: b.north + (b.north - b.south) * f });
/** The frame and its margin: everything the theater draws in full is cut to this. */
const outer = grow(bounds, config.margin ?? 0);
const surroundBox = config.surround ? (config.surround.bounds ?? grow(bounds, config.surround.pad ?? 2)) : undefined;
const meet = (a: Box, b: Box): Box | undefined => {
  const c = { west: Math.max(a.west, b.west), east: Math.min(a.east, b.east), south: Math.max(a.south, b.south), north: Math.min(a.north, b.north) };
  return c.west < c.east && c.south < c.north ? c : undefined;
};
/** The boxes streams are cut to: the margined frame, or the config's `water` boxes inside it. */
const waterBoxes: Box[] = config.water ? config.water.flatMap((b) => meet(b, outer) ?? []) : [outer];
config.water?.forEach((a, i) => config.water!.slice(i + 1).forEach((b) => { if (meet(a, b)) throw new Error(`water boxes overlap: ${JSON.stringify(a)} and ${JSON.stringify(b)}`); }));
/** A line cut to where it may be drawn: streams to the water boxes, roads and railways to the margined frame. */
const clipLine = (path: Pt[], kind: Kind): Pt[][] => (kind === 'STREAM' ? waterBoxes.flatMap((b) => clipTo(path, b)) : clipTo(path, outer));

// ---------- geometry helpers ----------

const LAT0 = (bounds.south + bounds.north) / 2;
const LON0 = (bounds.west + bounds.east) / 2;
const KX = 111_320 * Math.cos((LAT0 * Math.PI) / 180);
const KY = 110_574;
/** Local metres; good to well under a percent over a theater. */
const toM = ([lon, lat]: Pt): Pt => [(lon - LON0) * KX, (lat - LAT0) * KY];
const dist = (a: Pt, b: Pt) => Math.hypot((a[0] - b[0]) * KX, (a[1] - b[1]) * KY);
const lengthM = (p: Pt[]) => p.reduce((s, q, i) => (i ? s + dist(p[i - 1]!, q) : 0), 0);
const inBox = (p: Pt, b: Box) => p[0] >= b.west && p[0] <= b.east && p[1] >= b.south && p[1] <= b.north;
const inDetail = (p: Pt) => details.some((d) => inBox(p, d.bounds));

/** Douglas-Peucker in local metres. */
const simplify = (pts: Pt[], tol: number): Pt[] => simplifyMetres(pts, tol, toM);


const isClosed = (p: Pt[]) => p.length > 3 && p[0]![0] === p[p.length - 1]![0] && p[0]![1] === p[p.length - 1]![1];

/** A closed loop gives Douglas-Peucker a zero-length baseline: split it at its farthest point. */
function simplifyLine(pts: Pt[], tol: number): Pt[] {
  if (!isClosed(pts)) return simplify(pts, tol);
  let far = 1;
  for (let i = 2; i < pts.length - 1; i++) if (dist(pts[i]!, pts[0]!) > dist(pts[far]!, pts[0]!)) far = i;
  return [...simplify(pts.slice(0, far + 1), tol).slice(0, -1), ...simplify(pts.slice(far), tol)];
}

/** 5 decimals (about 1 m) inside a detail box, 4 (about 10 m) outside; drops points that collapse together. */
function roundPath(path: Pt[]): Pt[] {
  const out: Pt[] = [];
  for (const p of path) {
    const d = inDetail(p) ? 5 : 4;
    const q: Pt = [Number(p[0].toFixed(d)), Number(p[1].toFixed(d))];
    const last = out[out.length - 1];
    if (!last || last[0] !== q[0] || last[1] !== q[1]) out.push(q);
  }
  return out;
}

// ---------- downloads ----------

async function cached(file: string, download: () => Promise<Buffer>): Promise<Buffer> {
  const path = resolve(CACHE, file);
  if (!values.refresh && existsSync(path)) return readFileSync(path);
  const data = await download();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
  return data;
}

async function overpass(query: string): Promise<OsmWay[]> {
  const key = createHash('sha1').update(query).digest('hex').slice(0, 16);
  const body = await cached(`overpass-${key}.json`, async () => {
    let lastError = '';
    // The public servers are often at capacity: go round the mirrors a few times, backing off.
    for (let round = 0; round < 4; round++) {
      if (round) await new Promise((r) => setTimeout(r, 15_000 * 2 ** (round - 1)));
      for (const url of OVERPASS) {
        try {
          console.error(`Overpass: ${new URL(url).host}…`);
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'User-Agent': USER_AGENT, 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `data=${encodeURIComponent(query)}`,
            signal: AbortSignal.timeout(round ? 240_000 : 120_000),
          });
          const text = await res.text();
          if (res.ok && text.trimStart().startsWith('{')) {
            const remark = (JSON.parse(text) as { remark?: string }).remark;
            if (!remark) return Buffer.from(text);
            lastError = remark;
          } else lastError = `HTTP ${res.status}`;
        } catch (e) {
          lastError = String(e);
        }
        console.error(`  ${lastError}`);
      }
    }
    throw new Error(`Overpass failed on every mirror: ${lastError}`);
  });
  return (JSON.parse(body.toString('utf8')) as { elements: OsmWay[] }).elements.filter((e) => e.geometry?.length);
}


const contourMinZoom = (c: ContourConfig, level: number) => (level % c.indexEvery === 0 ? (c.indexMinZoom ?? c.minZoom) : c.minZoom);

async function contours(box: Box, c: ContourConfig, holes: Box[], inherit: ContourConfig | undefined): Promise<OutLine[]> {
  const dem = await loadDem(box, c.tileZoom, c.smooth, { refresh: values.refresh, patches: config.modernRelief });
  let lo = Infinity;
  let hi = -Infinity;
  for (const e of dem.v) { if (e < lo) lo = e; if (e > hi) hi = e; }
  const out: OutLine[] = [];
  const pits: Pit[] = [];
  for (let level = Math.ceil(Math.max(lo, c.minLevel ?? -Infinity) / c.interval) * c.interval; level <= hi; level += c.interval) {
    for (const { path: traced, depression } of traceLevel(dem, level)) {
      if (depression) {
        notePit(pits, traced, level);
        if (!c.keepDepressions) continue;
      }
      let pieces = clipTo(traced, box);
      for (const hole of holes) pieces = pieces.flatMap((p) => clipTo(p, hole, false));
      for (const piece of pieces) {
        if (lengthM(piece) < c.minLength) continue;
        const path = roundPath(simplifyLine(piece, c.tolerance));
        if (path.length < 2) continue;
        // A level the theater also draws stays visible from the theater's zoom, so zooming out leaves no hole.
        const shared = inherit && level % inherit.interval === 0;
        out.push({
          kind: 'CONTOUR',
          minZoom: shared ? contourMinZoom(inherit, level) : contourMinZoom(c, level),
          rank: level % c.indexEvery === 0 ? 1 : 2,
          elevation: level,
          path,
        });
      }
    }
  }
  // Pits deeper than one interval are worth a look: a quarry also bends the open contours around it.
  for (const p of pits.filter((q) => q.loops > 1 && q.longest >= c.minLength && inBox([(q.box.west + q.box.east) / 2, (q.box.south + q.box.north) / 2], box))) {
    const b = p.box;
    console.error(`  closed depression down to ${p.lowest} m (${p.loops} loops at z${c.tileZoom}): west ${b.west.toFixed(4)}, east ${b.east.toFixed(4)}, south ${b.south.toFixed(4)}, north ${b.north.toFixed(4)}${c.keepDepressions ? '' : ' (loops dropped)'}. If it is a quarry or pit, add it to modernRelief.`);
  }
  return out;
}

/** Group nested and neighbouring depression loops into one pit with a common bounding box. */
interface Pit { box: Box; lowest: number; loops: number; longest: number }
function notePit(pits: Pit[], loop: Pt[], level: number): void {
  const box: Box = { west: Infinity, east: -Infinity, south: Infinity, north: -Infinity };
  for (const [lon, lat] of loop) {
    box.west = Math.min(box.west, lon);
    box.east = Math.max(box.east, lon);
    box.south = Math.min(box.south, lat);
    box.north = Math.max(box.north, lat);
  }
  const hit = pits.find((p) => p.box.west <= box.east && p.box.east >= box.west && p.box.south <= box.north && p.box.north >= box.south);
  const longest = lengthM(loop);
  if (!hit) { pits.push({ box, lowest: level, loops: 1, longest }); return; }
  hit.longest = Math.max(hit.longest, longest);
  hit.box = { west: Math.min(hit.box.west, box.west), east: Math.max(hit.box.east, box.east), south: Math.min(hit.box.south, box.south), north: Math.max(hit.box.north, box.north) };
  hit.lowest = Math.min(hit.lowest, level);
  hit.loops++;
}

// ---------- OpenStreetMap lines ----------

interface OsmWay { type: string; id: number; tags?: Record<string, string>; geometry?: { lat: number; lon: number }[] }
type Kind = 'ROAD' | 'RAIL' | 'STREAM';
const TAG_KEYS = ['ref', 'name', 'operator'] as const;

const selectorsOf = (line: LineConfig): Selector[] => line.select ?? [{ name: line.name }];

function overpassQuery(groups: [Kind, LineConfig[]][]): string {
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\\\$&').replace(/"/g, '\\"');
  const statements = new Set<string>();
  for (const [kind, lines] of groups) {
    for (const line of lines) {
      for (const sel of selectorsOf(line)) {
        if (sel.way !== undefined) { statements.add(`way(id:${sel.way});`); continue; }
        const tags = TAG_KEYS.filter((k) => sel[k] !== undefined).map((k) => `["${k}"~"(^|;) *${esc(sel[k]!)} *(;|$)"]`).join('');
        if (!tags) {
          if (sel.highway !== undefined && sel.within) { const [w, so, e, n] = sel.within; statements.add(`way["highway"~"${sel.highway}"](${so},${w},${n},${e});`); continue; }
          throw new Error(`${line.name}: a selector needs ref, name, operator, way, or highway with within`);
        }
        const [w, s, e, n] = sel.within ?? [bounds.west, bounds.south, bounds.east, bounds.north];
        statements.add(`way${BASE_FILTER[kind]}${tags}(${Math.max(s, bounds.south)},${Math.max(w, bounds.west)},${Math.min(n, bounds.north)},${Math.min(e, bounds.east)});`);
      }
    }
  }
  return `[out:json][timeout:180];(${[...statements].join('')});out tags geom;`;
}

function matches(way: OsmWay, kind: Kind, sel: Selector): boolean {
  if (sel.way !== undefined) return way.id === sel.way;
  const tags = way.tags ?? {};
  const base = kind === 'ROAD' ? tags.highway : kind === 'RAIL' ? tags.railway : tags.waterway;
  if (!base || !new RegExp(BASE_FILTER[kind].slice(BASE_FILTER[kind].indexOf('~"') + 2, -2)).test(base)) return false;
  if (sel.highway !== undefined && !(sel.within && new RegExp(sel.highway).test(tags.highway ?? ''))) return false;
  for (const k of TAG_KEYS) {
    const want = sel[k];
    if (want !== undefined && !(tags[k] ?? '').split(k === 'ref' ? /[;,]/ : ';').some((t) => t.trim() === want)) return false;
  }
  if (sel.within) {
    const [west, south, east, north] = sel.within;
    if (!way.geometry!.some((g) => inBox([g.lon, g.lat], { west, south, east, north }))) return false;
  }
  return true;
}

const nodeKey = (p: Pt) => `${p[0].toFixed(7)},${p[1].toFixed(7)}`;

/** Shortest path through the selected ways from waypoint to waypoint. */
function routeThrough(name: string, ways: Pt[][], waypoints: Pt[], detours: Pt[][] = [], detourCost = 1): { path: Pt[]; offKm: number } {
  const pts = new Map<string, Pt>();
  /** Neighbour, cost, length. */
  const adj = new Map<string, [string, number, number][]>();
  for (const [list, factor] of [[ways, 1], [detours, detourCost]] as [Pt[][], number][]) {
    for (const way of list) {
      for (let i = 0; i < way.length; i++) {
        const k = nodeKey(way[i]!);
        pts.set(k, way[i]!);
        if (!adj.has(k)) adj.set(k, []);
        if (i) {
          const pk = nodeKey(way[i - 1]!);
          const d = dist(way[i - 1]!, way[i]!);
          adj.get(k)!.push([pk, d * factor, d]);
          adj.get(pk)!.push([k, d * factor, d]);
        }
      }
    }
  }
  /** Waypoints snap only to the selected ways. */
  const own = new Set(ways.flatMap((w) => w.map(nodeKey)));
  if (!pts.size) throw new Error(`${name}: no OSM ways matched its selectors`);
  const bridge = config.routeBridge ?? 0;
  if (bridge > 0) {
    // Link each way's ends to every node of another way within `bridge` metres (a grid of about bridge-sized cells).
    const cell = bridge / 111_000;
    const grid = new Map<string, string[]>();
    const cellOf = (p: Pt) => `${Math.floor(p[0] / cell)},${Math.floor(p[1] / cell)}`;
    for (const [k, p] of pts) (grid.get(cellOf(p)) ?? grid.set(cellOf(p), []).get(cellOf(p))!).push(k);
    for (const way of ways) {
      for (const end of [way[0]!, way[way.length - 1]!]) {
        const k = nodeKey(end);
        const [cx, cy] = [Math.floor(end[0] / cell), Math.floor(end[1] / cell)];
        for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
          for (const n of grid.get(`${cx + dx},${cy + dy}`) ?? []) {
            const d = dist(end, pts.get(n)!);
            if (n === k || d > bridge) continue;
            adj.get(k)!.push([n, d, d]);
            adj.get(n)!.push([k, d, d]);
          }
        }
      }
    }
  }
  const snap = (p: Pt) => {
    let best = '';
    let bestD = Infinity;
    // The selected ways first; a waypoint set in a town the selected ways skirt (a bypass) may snap to its streets.
    for (const [k, q] of pts) { if (!own.has(k)) continue; const d = dist(p, q); if (d < bestD) (bestD = d), (best = k); }
    if (bestD > MAX_SNAP_M) for (const [k, q] of pts) { const d = dist(p, q); if (d < bestD) (bestD = d), (best = k); }
    if (bestD > MAX_SNAP_M) throw new Error(`${name}: waypoint [${p}] is ${Math.round(bestD)} m from the nearest selected way (limit ${MAX_SNAP_M} m)`);
    return best;
  };
  const leg = (from: string, to: string): Pt[] => {
    const cost = new Map<string, number>([[from, 0]]);
    const prev = new Map<string, string>();
    const done = new Set<string>();
    const heap = new Heap<string>();
    heap.push(0, from);
    while (heap.size) {
      const [c, k] = heap.pop();
      if (done.has(k)) continue;
      done.add(k);
      if (k === to) break;
      for (const [n, d] of adj.get(k)!) {
        if (c + d < (cost.get(n) ?? Infinity)) { cost.set(n, c + d); prev.set(n, k); heap.push(c + d, n); }
      }
    }
    if (!done.has(to)) {
      const target = pts.get(to)!;
      let near = from;
      for (const k of done) if (dist(pts.get(k)!, target) < dist(pts.get(near)!, target)) near = k;
      throw new Error(`${name}: the selected ways do not connect [${pts.get(from)}] to [${target}]; got as far as [${pts.get(near)}], ${Math.round(dist(pts.get(near)!, target))} m short. Add a selector for the missing stretch.`);
    }
    const path: Pt[] = [];
    for (let k: string | undefined = to; k; k = prev.get(k)) path.push(pts.get(k)!);
    return path.reverse();
  };
  const keys = waypoints.map(snap);
  const path: Pt[] = [];
  for (let i = 1; i < keys.length; i++) path.push(...leg(keys[i - 1]!, keys[i]!).slice(i > 1 ? 1 : 0));
  // How far the route ran on detour ways: an edge whose cheapest cost exceeds its length.
  let off = 0;
  let run = 0;
  let runFrom: Pt | undefined;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [nodeKey(path[i - 1]!), nodeKey(path[i]!)];
    const edges = adj.get(a)!.filter(([n]) => n === b);
    const isOff = edges.length > 0 && Math.min(...edges.map((e) => e[1] - e[2])) > 1e-9;
    if (isOff) { off += edges[0]![2]; run += edges[0]![2]; runFrom ??= path[i - 1]; }
    if ((!isOff || i === path.length - 1) && runFrom) {
      // Long stretches off the selected ways are worth a look: a missing ref, or a parallel road.
      if (run > 1500) console.error(`    ${name}: ${(run / 1000).toFixed(1)} km off its selected ways from [${runFrom.map((v) => v.toFixed(4))}] to [${path[i - 1]!.map((v) => v.toFixed(4))}]`);
      run = 0;
      runFrom = undefined;
    }
  }
  return { path, offKm: off / 1000 };
}

/** Join ways end to end wherever exactly two of them meet. */
function mergeWays(ways: Pt[][]): Pt[][] {
  const chains = ways.map((w) => [...w]);
  for (let merged = true; merged; ) {
    merged = false;
    const ends = new Map<string, number[]>();
    chains.forEach((c, i) => {
      if (!c.length) return;
      for (const p of [c[0]!, c[c.length - 1]!]) (ends.get(nodeKey(p)) ?? ends.set(nodeKey(p), []).get(nodeKey(p))!).push(i);
    });
    for (const [key, at] of ends) {
      if (at.length !== 2 || at[0] === at[1]) continue;
      const a = chains[at[0]!]!;
      const b = chains[at[1]!]!;
      if (!a.length || !b.length) continue;
      if (nodeKey(a[a.length - 1]!) !== key) a.reverse();
      if (nodeKey(b[0]!) !== key) b.reverse();
      if (nodeKey(a[a.length - 1]!) !== key || nodeKey(b[0]!) !== key) continue;
      a.push(...b.slice(1));
      b.length = 0;
      merged = true;
      break;
    }
  }
  return chains.filter((c) => c.length > 1);
}

/** Simplify with the tolerance of whichever detail box each stretch runs through. */
function simplifyAdaptive(path: Pt[]): Pt[] {
  let runs: { tol: number; pts: Pt[] }[] = [{ tol: config.lineTolerance, pts: path }];
  for (const d of details) {
    runs = runs.flatMap((r) => (r.tol !== config.lineTolerance ? [r] : splitAtBox(r.pts, d.bounds).map((s) => ({ tol: s.inside ? d.lineTolerance : r.tol, pts: s.pts }))));
  }
  const out: Pt[] = [];
  for (const r of runs) out.push(...simplify(r.pts, r.tol).slice(out.length ? 1 : 0));
  return out;
}

function buildLines(kind: Kind, lines: LineConfig[], ways: OsmWay[]): OutLine[] {
  const out: OutLine[] = [];
  for (const line of lines) {
    const isSelected = (w: OsmWay) => selectorsOf(line).some((s) => matches(w, kind, s));
    const selected = ways.filter(isSelected).map((w) => w.geometry!.map((g): Pt => [g.lon, g.lat]));
    let offKm = 0;
    let paths: Pt[][];
    if (line.route) {
      const re = line.detour ? new RegExp(line.detour.highway) : undefined;
      const detours = re ? ways.filter((w) => kind === 'ROAD' && re.test(w.tags?.highway ?? '') && !isSelected(w)).map((w) => w.geometry!.map((g): Pt => [g.lon, g.lat])) : [];
      const r = routeThrough(line.name, selected, line.route, detours, line.detour?.cost ?? 1);
      paths = [r.path];
      offKm = r.offKm;
    } else paths = mergeWays(selected);
    if (!paths.length) throw new Error(`${line.name}: no OSM ways matched its selectors`);
    let km = 0;
    for (const piece of paths.flatMap((p) => clipLine(p, kind))) {
      // Merged ways leave scraps (side channels, namesake tributaries); a routed line is wanted whole.
      if (lengthM(piece) < (line.route ? 200 : MIN_MERGED_M)) continue;
      const path = roundPath(simplifyAdaptive(piece));
      if (path.length < 2) continue;
      km += lengthM(path) / 1000;
      out.push({ kind, name: line.name, minZoom: line.minZoom, rank: line.rank, path });
    }
    console.error(`  ${kind.padEnd(6)} ${line.name.padEnd(28)} ${km.toFixed(1).padStart(6)} km from ${selected.length} ways${line.detour ? `, ${offKm.toFixed(1)} km off them` : ''}`);
  }
  return out;
}

/** Rivers the config does not name, each under its OpenStreetMap name. */
function buildAutoStreams(ways: OsmWay[]): OutLine[] {
  const auto = config.autoStreams;
  if (!auto) return [];
  const kinds = auto.kinds ?? ['river'];
  const strip = auto.strip ? new RegExp(auto.strip) : undefined;
  const named = (config.streams ?? []).flatMap((l) => selectorsOf(l));
  const byName = new Map<string, Pt[][]>();
  // Only some ways of a river carry its Latin-script name: one that does names the whole river.
  const latinOf = new Map<string, string>();
  if (auto.latin) for (const way of ways) { const t = way.tags ?? {}; const l = t['name:en'] ?? t.int_name; if (t.name && l && kinds.includes(t.waterway ?? '') && !latinOf.has(t.name)) latinOf.set(t.name, l); }
  for (const way of ways) {
    const tags = way.tags ?? {};
    if (!tags.name || !kinds.includes(tags.waterway ?? '')) continue;
    if (named.some((sel) => matches(way, 'STREAM', { ...sel, within: undefined }))) continue;
    const geometry = way.geometry!.map((g): Pt => [g.lon, g.lat]);
    if (!geometry.some((p) => inBox(p, outer))) continue;
    const print = auto.latin ? (tags['name:en'] ?? tags.int_name ?? latinOf.get(tags.name)) : tags.name;
    if (!print) continue;
    (byName.get(print) ?? byName.set(print, []).get(print)!).push(geometry);
  }
  const taken = new Set((config.streams ?? []).map((l) => l.name.toLowerCase()));
  const out: OutLine[] = [];
  let kept = 0;
  for (const [osmName, pieces] of byName) {
    const stripped = strip ? osmName.replace(strip, '') : osmName;
    if (auto.exclude?.includes(stripped)) continue;
    const name = auto.rename?.[stripped] ?? stripped;
    if (taken.has(name.toLowerCase())) continue;
    const paths = mergeWays(pieces).flatMap((p) => clipLine(p, 'STREAM'));
    if (paths.reduce((sum, p) => sum + lengthM(p), 0) < auto.minLengthKm * 1000) continue;
    kept++;
    for (const piece of paths) {
      if (lengthM(piece) < MIN_MERGED_M) continue;
      const path = roundPath(simplifyAdaptive(piece));
      if (path.length > 1) out.push({ kind: 'STREAM', name, minZoom: auto.minZoom, rank: auto.rank ?? 2, path });
    }
  }
  console.error(`  STREAM (auto) ${kept} more rivers by name, ${out.length} lines`);
  return out;
}

// ---------- main ----------

const groups: [Kind, LineConfig[]][] = [['STREAM', config.streams ?? []], ['RAIL', config.rails ?? []], ['ROAD', config.roads ?? []]];
if (values.query) {
  console.log(overpassQuery(groups));
  process.exit(0);
}

const lines: OutLine[] = [];
if (config.contours) lines.push(...(await contours(outer, config.contours, details.filter((d) => d.contours).map((d) => d.bounds), undefined)));
if (config.surround && surroundBox) {
  // Over the theater's own ground the coarse relief stands in only until the theater's contours appear.
  const until = config.contours ? (config.contours.indexMinZoom ?? config.contours.minZoom) : undefined;
  // The same holds inside a pocket of detail drawn round a far place (a `details` box outside the margin).
  const fine: { box: Box; until: number }[] = [
    ...(until === undefined ? [] : [{ box: outer, until }]),
    // (With no theater contours, as on a frame wide enough to take its relief from the backdrop, every box is such a pocket.)
    ...details.filter((d) => d.contours && (!config.contours || !inBox([(d.bounds.west + d.bounds.east) / 2, (d.bounds.south + d.bounds.north) / 2], outer))).map((d) => ({ box: d.bounds, until: d.contours!.indexMinZoom ?? d.contours!.minZoom })),
  ];
  // The elevation tiles carry the sea bed too. The theater's own sheet draws it, as a chart draws soundings;
  // at the surround's scale it is only clutter, so a level below the sea is kept there only on land (the Jordan valley).
  const land: { ring: Pt[]; box: Box }[] = [];
  for (const f of (await naturalEarth('ne_50m_land')).features) {
    for (const poly of polygonsOf(f)) {
      const ring = poly[0];
      if (!ring) continue;
      const box: Box = { west: Infinity, east: -Infinity, south: Infinity, north: -Infinity };
      for (const [x, y] of ring) { box.west = Math.min(box.west, x); box.east = Math.max(box.east, x); box.south = Math.min(box.south, y); box.north = Math.max(box.north, y); }
      if (box.west <= surroundBox.east && box.east >= surroundBox.west && box.south <= surroundBox.north && box.north >= surroundBox.south) land.push({ ring, box });
    }
  }
  const onLand = (p: Pt) => land.some((l) => inBox(p, l.box) && pointInRing(p, l.ring));
  for (const line of await contours(surroundBox, config.surround.contours, [], undefined)) {
    let runs: { pts: Pt[]; maxZoom?: number }[] = [{ pts: line.path }];
    for (const f of fine) runs = runs.flatMap((r) => (r.maxZoom !== undefined ? [r] : splitAtBox(r.pts, f.box).map((sp) => ({ pts: sp.pts, ...(sp.inside ? { maxZoom: f.until } : {}) }))));
    for (const run of runs) {
      if (run.pts.length < 2) continue;
      if (line.elevation! <= 0 && run.maxZoom === undefined && !onLand(run.pts[Math.floor(run.pts.length / 2)]!)) continue;
      lines.push({ ...line, path: run.pts, ...(run.maxZoom !== undefined ? { maxZoom: run.maxZoom } : {}) });
    }
  }
}
for (const d of details) if (d.contours) lines.push(...(await contours(d.bounds, d.contours, [], config.contours)));

if (groups.some(([, l]) => l.length)) {
  const query = overpassQuery(groups);
  const ways = values.osm
    ? (JSON.parse(readFileSync(resolve(values.osm), 'utf8')) as { elements: OsmWay[] }).elements.filter((e) => e.geometry?.length)
    : await overpass(query);
  for (const [kind, list] of groups) lines.push(...buildLines(kind, list, ways));
  if (values.osm) lines.push(...buildAutoStreams(ways));
  else if (config.autoStreams) console.error('  autoStreams needs a local extract (--osm): skipped.');
}

// Where this file is the ground, so the skin keeps the world backdrop out.
const reliefCover: Box[] = config.contours || config.surround ? [surroundBox ?? outer] : [];
for (const d of details) if (d.contours && !reliefCover.some((b) => d.bounds.west >= b.west && d.bounds.east <= b.east && d.bounds.south >= b.south && d.bounds.north <= b.north)) reliefCover.push(d.bounds);
const cover = { ...(reliefCover.length ? { relief: reliefCover } : {}), ...(lines.some((l) => l.kind === 'STREAM') ? { water: waterBoxes } : {}) };

const outPath = resolve(values.out ?? resolve(ROOT, `src/components/skins/WWIIPlottingRoom/basemaps/terrain/${values.id}.json`));
mkdirSync(dirname(outPath), { recursive: true });
// One line per polyline keeps diffs readable.
const json = `{\n"attribution": ${JSON.stringify(ATTRIBUTION)},\n"cover": ${JSON.stringify(cover)},${config.backdrop ? `\n"backdrop": ${JSON.stringify(config.backdrop)},` : ''}\n"lines": [\n${lines.map((l) => JSON.stringify(l)).join(',\n')}\n]\n}\n`;
writeFileSync(outPath, json);

const count = (k: OutLine['kind']) => lines.filter((l) => l.kind === k).length;
const points = lines.reduce((n, l) => n + l.path.length, 0);
console.log(`Wrote ${outPath}: ${(json.length / 1024).toFixed(0)} KB, ${lines.length} lines (${count('CONTOUR')} contours, ${count('ROAD')} roads, ${count('RAIL')} rails, ${count('STREAM')} streams), ${points} points.`);
