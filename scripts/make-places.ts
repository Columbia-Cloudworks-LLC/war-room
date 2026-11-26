/**
 * Printed places for a theater: the towns, villages and works a chart carries beside the few its
 * basemap names by hand, so that a place an advisor speaks of can be found on the map.
 *
 *   npm run make:places -- --id VERDUN [--list] [--refresh]
 *
 * Reads scripts/places/<THEATER_ID>.json (see `PlacesConfig`), the theater's local gazetteers
 * (`npm run gaz -- build`, research/.cache/osm/), the briefings staged on the theater, and writes
 * src/components/skins/WWIIPlottingRoom/basemaps/places/<THEATER_ID>.json, which the skin loads on
 * demand. `--list` prints every place with why it is there, for review.
 *
 * What goes on the chart, by the theater's `policy` (OpenStreetMap is the modern map, so nothing
 * is taken from it that is known to be later than the battle):
 *
 *  - Always: every place a briefing on this theater names. Its labelled gesture points come with
 *    their own sourced coordinates; a gazetteer name found in a transcript is printed where the
 *    gazetteer has it, under the form the transcript uses.
 *  - SETTLED (a long-settled country, 1800 onward): the gazetteer's cities, towns and villages
 *    (`settlements`), less any whose Wikidata inception is after `year` (unless the item replaces an
 *    older one: a merged commune's date is not the town's); forts and peaks; stations
 *    on the theater's own period railways; castles, farms and churches only with a date (OSM
 *    `start_date` or Wikidata inception) not after `year`; and beyond the gazetteers, Natural
 *    Earth's populated places (`far`).
 *  - ATTESTED (country whose settlements are mostly later than the battle): nothing but what the
 *    briefings name, natural features (peaks, capes, bays, islands), and `add`.
 *  - ANCIENT: what the briefings name, natural features, the places of the Pleiades gazetteer
 *    attested at `year`, and `add`.
 *
 * `rename` prints a place under its period name (each with its source), `drop` removes one (each
 * with the reason), `dropPattern` removes by name, `notPlaces` are transcript words that are not
 * the gazetteer place of that name, `add` puts in a place by hand with its source.
 *
 * Each place gets the zoom it is drawn from by rank and room: the more important first, and none
 * so near a more important one that their names would collide at that zoom. The skin still places
 * each name against the plots at draw time.
 *
 * Data: © OpenStreetMap contributors (ODbL); Natural Earth (public domain); Wikidata (CC0);
 * Pleiades (CC BY 3.0). A drawing aid, not evidence: a briefing still sources what it says.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { inflateRawSync } from 'node:zlib';
import { naturalEarth } from './lib/geo';
import { CACHE_ROOT, cachedFetch, cachedJson } from './lib/webcache';

interface Box { west: number; east: number; south: number; north: number }
type Kind = 'CITY' | 'TOWN' | 'VILLAGE' | 'HAMLET' | 'NAMED' | 'FORT' | 'CASTLE' | 'STATION' | 'BRIDGE' | 'FARM' | 'CHURCH' | 'PEAK' | 'CAPE' | 'ISLAND' | 'SITE';

interface PlacesConfig {
  /** Free text: what was decided for this theater and why. Not used by the script. */
  comment?: string;
  theaterId: string;
  /** Year of the earliest briefing on the theater; negative for BC. Nothing later than it is printed. */
  year: number;
  policy: 'SETTLED' | 'ATTESTED' | 'ANCIENT';
  /** Gazetteer areas to read, e.g. ["VERDUN", "VERDUN_WIDE"]. One not yet built is skipped with a warning. */
  areas: string[];
  /** SETTLED: OSM `place` values taken as settlements of the time. Default city, town, village. */
  settlements?: string[];
  /** Print the gazetteer's Latin-script name (name:en, int_name) where the local name is in another script. */
  latin?: boolean;
  notPlaces?: string[];
  dropPattern?: string;
  /** Matched against the gazetteer's own name (local script), a Pleiades title, a Natural Earth name or a briefing's label. */
  drop?: { name: string; why: string }[];
  /** Kinds left off this theater's chart altogether unless a briefing names the place (PEAK, CAPE, ISLAND where they are only noise). */
  omitKinds?: Kind[];
  rename?: Record<string, { name: string; source: string }>;
  add?: { name: string; lat: number; lon: number; kind: Kind; source: string; minZoom?: number }[];
  /** Natural Earth populated places out to `pad` frames past the frame (and round every far place a briefing names). SETTLED only. */
  far?: { pad: number; minPop?: number };
  /** Pleiades places are kept this many frames past the frame. ANCIENT only. Default 0.6, the terrain's margin. */
  pleiadesPad?: number;
  /** ANCIENT only: no Pleiades place is drawn below this zoom (default 0.75), so a wide theater's whole view shows only its hand-set places. */
  pleiadesFloor?: number;
  /** ANCIENT only: Pleiades places typed `urban` go before other settlements, so the towns take the room before the farms and hillforts. */
  pleiadesUrbanFirst?: boolean;
}
interface GazPoint { osm: string; kind: string; name: string; alt: string[]; lat: number; lon: number; note?: string }
interface GazLine { kind: string; name: string; path: [number, number][] }
interface Candidate {
  name: string;
  lat: number;
  lon: number;
  kind: Kind;
  /** Higher goes on the chart first. */
  rank: number;
  why: string;
  floor: number;
  qid?: string;
  minZoom?: number;
}

const { values } = parseArgs({ options: { id: { type: 'string' }, list: { type: 'boolean', default: false }, refresh: { type: 'boolean', default: false } } });
if (!values.id || !/^[A-Z][A-Z0-9_]*$/.test(values.id)) throw new Error('--id must be a THEATER_ID');
const ROOT = resolve(import.meta.dirname, '..');
const configPath = resolve(ROOT, `scripts/places/${values.id}.json`);
if (!existsSync(configPath)) throw new Error(`No config at ${configPath}`);
const config = JSON.parse(readFileSync(configPath, 'utf8')) as PlacesConfig;
if (config.theaterId !== values.id) throw new Error(`Config theaterId ${config.theaterId} does not match --id ${values.id}`);

const { BASEMAPS } = await import('../src/components/skins/WWIIPlottingRoom/basemaps/index');
const base = (BASEMAPS as Record<string, { origin: { lat: number; lon: number }; bounds: Box; places: { name: string; lat: number; lon: number; minZoom: number; sea?: boolean }[] }>)[values.id];
if (!base) throw new Error(`unknown theater ${values.id}`);
const frame = base.bounds;
const grow = (b: Box, f: number): Box => ({ west: b.west - (b.east - b.west) * f, east: b.east + (b.east - b.west) * f, south: b.south - (b.north - b.south) * f, north: b.north + (b.north - b.south) * f });
const inBox = (p: { lat: number; lon: number }, b: Box) => p.lon >= b.west && p.lon <= b.east && p.lat >= b.south && p.lat <= b.north;

// The skin's projection (projection.ts): world units at zoom 1, in which the nominal chart is 1000 by 640.
const COS = Math.cos((base.origin.lat * Math.PI) / 180);
const K = Math.max(1000 / ((frame.east - frame.west) * COS), 640 / (frame.north - frame.south));
const world = (p: { lat: number; lon: number }): [number, number] => [(p.lon - base.origin.lon) * COS * K, (base.origin.lat - p.lat) * K];
const km = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => Math.hypot((a.lat - b.lat) * 111.2, (a.lon - b.lon) * 111.2 * Math.cos((a.lat * Math.PI) / 180));
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/['’`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const isLatin = (s: string) => /^[\p{Script=Latin}\p{N}\p{P}\p{Zs}]+$/u.test(s);

// ---------- what the briefings name ----------

interface Briefing {
  theaterId: string;
  nodes: Record<string, { transcript: string; mapState: { center: { lat: number; lon: number } }; beats?: unknown[] }>;
}
const texts: { text: string; at: { lat: number; lon: number } }[] = [];
const labelled = new Map<string, { name: string; lat: number; lon: number }>();
function collectRefs(o: unknown): void {
  if (Array.isArray(o)) return o.forEach(collectRefs);
  if (!o || typeof o !== 'object') return;
  const r = o as Record<string, unknown>;
  if (typeof r.label === 'string' && typeof r.lat === 'number' && typeof r.lon === 'number') labelled.set(norm(r.label), { name: r.label, lat: r.lat, lon: r.lon });
  Object.values(r).forEach(collectRefs);
}
for (const file of readdirSync(resolve(ROOT, 'public/corpus'))) {
  if (!file.endsWith('.json') || file === 'manifest.json') continue;
  const b = JSON.parse(readFileSync(resolve(ROOT, 'public/corpus', file), 'utf8')) as Briefing;
  if (b.theaterId !== values.id) continue;
  for (const node of Object.values(b.nodes)) {
    texts.push({ text: node.transcript, at: node.mapState.center });
    collectRefs(node.beats ?? []);
  }
}
/** Every run of up to five words that starts with a capital, normalised, with the transcripts that hold it and its wording. */
const spoken = new Map<string, { wording: string; at: { lat: number; lon: number }[] }>();
for (const t of texts) {
  const words = t.text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? [];
  for (let i = 0; i < words.length; i++) {
    if (!/^\p{Lu}/u.test(words[i]!)) continue;
    for (let n = 1; n <= 5 && i + n <= words.length; n++) {
      const wording = words.slice(i, i + n).join(' ').replace(/['’]s$/, '');
      const key = norm(wording);
      const hit = spoken.get(key) ?? spoken.set(key, { wording, at: [] }).get(key)!;
      if (!hit.at.includes(t.at)) hit.at.push(t.at);
    }
  }
}
/** Words a transcript uses for the thing itself, or for a person or an army, never for the gazetteer place of that name. */
const GENERIC = 'fort cote cotes mont bois pont ferme moulin station hill hills ridge creek church farm bridge river camp point bay cape mount lake north south east west general colonel captain major union army corps division brigade battery headquarters railway road line front center centre left right reserve guard staff admiral marshal king emperor';
const notPlaces = new Set([...GENERIC.split(' '), ...(config.notPlaces ?? []).map(norm)]);

// ---------- gazetteers ----------

const points: GazPoint[] = [];
const rails: [number, number][][] = [];
const covered: Box[] = [];
const seenOsm = new Set<string>();
for (const area of config.areas) {
  const file = resolve(CACHE_ROOT, 'osm', `${area}.json`);
  if (!existsSync(file)) { console.error(`! no gazetteer "${area}" yet: skipped (npm run -s gaz -- build ${area} --bbox=…)`); continue; }
  const g = JSON.parse(readFileSync(file, 'utf8')) as { bbox: Box; points: GazPoint[]; lines: GazLine[] };
  covered.push(g.bbox);
  for (const p of g.points) if (!seenOsm.has(p.osm)) { seenOsm.add(p.osm); points.push(p); }
}
// Stations are taken only on the railways the theater's terrain file draws, which are period lines.
const terrainPath = resolve(ROOT, `src/components/skins/WWIIPlottingRoom/basemaps/terrain/${values.id}.json`);
if (existsSync(terrainPath)) {
  for (const l of (JSON.parse(readFileSync(terrainPath, 'utf8')) as { lines: { kind: string; path: [number, number][] }[] }).lines) if (l.kind === 'RAIL') rails.push(l.path);
}
const onPeriodRail = (p: GazPoint) => rails.some((path) => path.some(([lon, lat]) => km(p, { lat, lon }) < 0.6));

const KIND_OF: [RegExp, Kind][] = [
  [/^place=city$/, 'CITY'], [/^place=town$/, 'TOWN'], [/^place=village$/, 'VILLAGE'], [/^place=(hamlet|suburb|neighbourhood|locality|isolated_dwelling)$/, 'HAMLET'],
  [/^historic=(fort|fort;castle|fortress)$/, 'FORT'], [/^historic=(castle|manor|monastery)$/, 'CASTLE'], [/^building=(castle|manor)$/, 'CASTLE'],
  [/^railway=(station|halt)$/, 'STATION'], [/^(bridge=.*|man_made=bridge)$/, 'BRIDGE'], [/^(place=farm|building=farm|historic=farm)$/, 'FARM'],
  [/^(amenity=place_of_worship|building=(church|chapel)|historic=church)$/, 'CHURCH'], [/^natural=(peak|volcano|saddle|ridge)$/, 'PEAK'], [/^natural=(cape|bay)$/, 'CAPE'],
  [/^place=(island|islet)$/, 'ISLAND'], [/^historic=(archaeological_site|ruins)$/, 'SITE'],
];
const kindOf = (p: GazPoint): Kind | undefined => KIND_OF.find(([re]) => re.test(p.kind))?.[1];
const BASE_RANK: Record<Kind, number> = { CITY: 100, TOWN: 80, SITE: 62, FORT: 60, NAMED: 58, VILLAGE: 50, ISLAND: 46, CAPE: 40, STATION: 35, CASTLE: 32, HAMLET: 30, FARM: 28, PEAK: 26, BRIDGE: 22, CHURCH: 15 };
/** No place of a kind is drawn below this zoom, however much room there is. */
const FLOOR: Record<Kind, number> = { CITY: 0, TOWN: 0, SITE: 0.75, NAMED: 0, FORT: 1.5, VILLAGE: 1, ISLAND: 1, CAPE: 2, STATION: 3, CASTLE: 4, HAMLET: 2.5, FARM: 4, PEAK: 4, BRIDGE: 5, CHURCH: 6 };
const popOf = (p: GazPoint) => Number(/pop=(\d+)/.exec(p.note ?? '')?.[1] ?? 0);
const qidOf = (p: GazPoint) => /\bQ\d+\b/.exec(p.note ?? '')?.[0];
const startOf = (p: GazPoint) => {
  const m = /start=\S*?(\d{3,4})/.exec(p.note ?? '');
  return m ? Number(m[1]) : undefined;
};
const printed = (p: GazPoint) => (config.latin && !isLatin(p.name) ? p.alt.find(isLatin) : p.name);

/** Forms under which a transcript may name a gazetteer place: the name, and the name less a locating suffix or a particle. */
function forms(name: string): string[] {
  const out = new Set([name]);
  const short = name.replace(/[- ](sur|en|devant|lès|les|sous|aux|près|na|am|an der|im|ob|bei|upon|on)[- ].*$/iu, '');
  if (short.length >= 4) out.add(short);
  out.add(name.replace(/ (de la|de l'|de|du|des|d') ?/giu, ' '));
  out.add(name.replace(/ \(.*\)$/, ''));
  return [...out].map(norm).filter((f) => f.replace(/ /g, '').length >= 4);
}

const candidates: Candidate[] = [];
const dropPattern = config.dropPattern ? new RegExp(config.dropPattern, 'iu') : undefined;
const dropped = new Map((config.drop ?? []).map((d) => [norm(d.name), d.why]));
const reach = grow(frame, 1);

// 1. Places the briefings plot by name, with the briefing's own coordinates.
// A pencil caption that is not a place ("Stationed in front") is taken off with `drop`.
for (const ref of labelled.values()) if (!dropped.has(norm(ref.name))) candidates.push({ name: ref.name, lat: ref.lat, lon: ref.lon, kind: 'NAMED', rank: 2000, floor: 0, why: 'plotted by a briefing' });

// 2. Gazetteer places a transcript names. One wording, one place: the weightiest kind, then the nearest to where it is spoken of.
const mentions = new Map<string, { p: GazPoint; kind: Kind; score: number; wording: string }>();
for (const p of points) {
  const kind = kindOf(p);
  // Field names and quarters of a town are too many and too alike to be matched by name.
  if (!kind || !inBox(p, reach) || /^place=(locality|neighbourhood|suburb|isolated_dwelling)$/.test(p.kind) || dropped.has(norm(p.name))) continue;
  for (const form of new Set([p.name, ...p.alt].flatMap(forms))) {
    const said = spoken.get(form);
    if (!said || notPlaces.has(form)) continue;
    const score = BASE_RANK[kind] * 2 + Math.min(popOf(p), 50_000) / 1000 - Math.min(...said.at.map((c) => km(p, c)));
    const best = mentions.get(form);
    if (!best || score > best.score) mentions.set(form, { p, kind, score, wording: said.wording });
  }
}
const mentionedOsm = new Set<string>();
for (const [form, m] of mentions) {
  if (labelled.has(form) || mentionedOsm.has(m.p.osm)) continue;
  // "Fort" alone, or a shorter wording inside a longer one that also matched, is not a place of its own.
  if ([...mentions.keys()].some((other) => other !== form && other.includes(form) && mentions.get(other)!.p.osm === m.p.osm)) continue;
  mentionedOsm.add(m.p.osm);
  candidates.push({ name: m.wording, lat: m.p.lat, lon: m.p.lon, kind: m.kind, rank: 1000 + BASE_RANK[m.kind], floor: Math.min(FLOOR[m.kind], 1), why: `named in a transcript; ${m.p.osm} ${m.p.kind} "${m.p.name}"`, qid: qidOf(m.p) });
}

// 3. The rest of the gazetteer, by policy.
const settlements = new Set(config.settlements ?? ['city', 'town', 'village']);
/** Kinds taken only with a date that shows them standing at the time. */
const NEEDS_DATE = new Set<Kind>(['CASTLE', 'FARM', 'CHURCH']);
const pending: { c: Candidate; p: GazPoint; needsDate: boolean }[] = [];
for (const p of points) {
  const kind = kindOf(p);
  const name = printed(p);
  if (!kind || !name || mentionedOsm.has(p.osm) || config.omitKinds?.includes(kind)) continue;
  if (dropPattern?.test(p.name) || dropped.has(norm(p.name))) continue;
  const natural = kind === 'PEAK' || kind === 'CAPE' || kind === 'ISLAND';
  if (config.policy !== 'SETTLED' && !natural) continue;
  // Today's names for hills and headlands are not an ancient chart's.
  if (config.policy === 'ANCIENT') continue;
  if (!natural) {
    if (kind === 'BRIDGE' || kind === 'SITE') continue;
    if ((kind === 'CITY' || kind === 'TOWN' || kind === 'VILLAGE' || kind === 'HAMLET') && !settlements.has(p.kind.slice('place='.length))) continue;
    if (kind === 'STATION' && !onPeriodRail(p)) continue;
  }
  const start = startOf(p);
  if (start !== undefined && start > config.year) continue;
  const c: Candidate = { name, lat: p.lat, lon: p.lon, kind, rank: BASE_RANK[kind] + Math.min(18, Math.log10(1 + popOf(p)) * 3.5), floor: FLOOR[kind], why: `${p.osm} ${p.kind}`, qid: qidOf(p) };
  pending.push({ c, p, needsDate: NEEDS_DATE.has(kind) && start === undefined });
}

// 4. Beyond the gazetteers: Natural Earth's populated places.
const farBoxes: Box[] = [];
if (config.far && config.policy === 'SETTLED') {
  farBoxes.push(grow(frame, config.far.pad));
  for (const ref of labelled.values()) if (!inBox(ref, farBoxes[0]!)) farBoxes.push({ west: ref.lon - 3, east: ref.lon + 3, south: ref.lat - 2, north: ref.lat + 2 });
  for (const f of (await naturalEarth('ne_10m_populated_places')).features) {
    const pr = f.properties as Record<string, unknown>;
    const [lon, lat] = (f.geometry?.coordinates ?? []) as number[];
    if (lon === undefined || lat === undefined) continue;
    const at = { lat, lon };
    if (!farBoxes.some((b) => inBox(at, b)) || covered.some((b) => inBox(at, b))) continue;
    const pop = Number(pr.POP_MAX ?? 0);
    if (pop < (config.far.minPop ?? 0)) continue;
    const name = String(pr.NAME ?? '');
    if (!name || dropPattern?.test(name) || dropped.has(norm(name))) continue;
    const qid = typeof pr.wikidataid === 'string' && /^Q\d+$/.test(pr.wikidataid) ? pr.wikidataid : undefined;
    const kind: Kind = pop >= 100_000 ? 'CITY' : 'TOWN';
    const said = spoken.has(norm(name)) && !notPlaces.has(norm(name));
    pending.push({ c: { name, lat, lon, kind, rank: (said ? 1000 : 0) + BASE_RANK[kind] + Math.min(18, Math.log10(1 + pop) * 3.5) - 4, floor: 0, why: `Natural Earth populated place, pop ${pop}${said ? '; named in a transcript' : ''}`, qid }, p: { osm: '', kind: '', name, alt: [], lat, lon }, needsDate: false });
  }
}

// ---------- Wikidata: when a thing began ----------

async function inceptions(qids: string[]): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  type Answer = { results: { bindings: { item: { value: string }; y?: { value: string }; n?: { value: string } }[] } };
  let failed = 0;
  for (let i = 0; i < qids.length; i += 80) {
    // An item that `replaces` (P1365) another is a merger or a reorganisation of an older place (a French
    // commune nouvelle, a London borough): its inception dates the body, not the town, so it is not counted.
    const query = `SELECT ?item (MIN(YEAR(?d)) AS ?y) (COUNT(DISTINCT ?prev) AS ?n) WHERE { VALUES ?item { ${qids.slice(i, i + 80).map((q) => `wd:${q}`).join(' ')} } ?item wdt:P571 ?d . OPTIONAL { ?item wdt:P1365 ?prev } } GROUP BY ?item`;
    const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query)}`;
    let res: Answer | undefined;
    // The query service sheds load with a 502 now and then: ask each batch up to three times.
    for (let attempt = 0; attempt < 3 && !res; attempt++) {
      if (attempt) await new Promise((r) => setTimeout(r, 5000 * attempt));
      res = await cachedJson<Answer>(url, { refresh: values.refresh }).catch(() => undefined);
    }
    if (!res) { failed++; continue; }
    for (const b of res.results.bindings) if (b.y && Number(b.n?.value ?? 0) === 0) out.set(b.item.value.split('/').pop()!, Number(b.y.value));
  }
  if (failed) console.error(`! Wikidata did not answer for ${failed} of ${Math.ceil(qids.length / 80)} batches: their places are kept unless they need a date. Run again to fill them in.`);
  return out;
}
const began = await inceptions([...new Set(pending.map((x) => x.c.qid).filter((q): q is string => !!q))]).catch((e: unknown) => {
  console.error(`! Wikidata not reached (${e instanceof Error ? e.message : String(e)}): places that need a date are left out, none is dropped as later.`);
  return new Map<string, number>();
});
const later: string[] = [];
for (const { c, needsDate } of pending) {
  const y = c.qid ? began.get(c.qid) : undefined;
  if (y !== undefined && y > config.year) { later.push(`${c.name} (${y})`); continue; }
  if (needsDate && y === undefined) continue;
  if (y !== undefined) c.why += `, Wikidata inception ${y}`;
  candidates.push(c);
}
if (later.length) console.error(`Left out as later than ${config.year} by Wikidata inception: ${later.join(', ')}`);

// 5. Ancient places: Pleiades, each kept only if one of its names or locations is attested across `year`.
if (config.policy === 'ANCIENT') {
  const res = await cachedFetch('https://atlantides.org/downloads/pleiades/gis/pleiades_gis_data.zip', { refresh: values.refresh, timeoutMs: 600_000 });
  if (!res.ok) console.error(`! Pleiades not reached (HTTP ${res.status}): no ancient places added.`);
  else {
    const table = (name: string) => {
      const rows = parseCsv(unzip(res.body, `data/gis/${name}.csv`).toString('utf8').replace(/^\uFEFF/, ''));
      const head = rows[0]!;
      return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])) as Record<string, string>);
    };
    const box = grow(frame, config.pleiadesPad ?? 0.6);
    const near = new Map<string, Record<string, string>>();
    for (const r of table('places')) {
      const at = { lat: Number(r.representative_latitude), lon: Number(r.representative_longitude) };
      if (r.representative_latitude && r.location_precision === 'precise' && inBox(at, box)) near.set(r.id!, r);
    }
    const types = new Map<string, string[]>();
    for (const r of table('places_place_types')) if (near.has(r.place_id!)) (types.get(r.place_id!) ?? types.set(r.place_id!, []).get(r.place_id!)!).push(r.place_type!);
    const attested = new Map<string, [number, number]>();
    for (const t of ['names', 'location_points', 'location_polygons']) {
      for (const r of table(t)) {
        if (!near.has(r.place_id!) || !r.year_after_which || !r.year_before_which) continue;
        const [from, to] = [Number(r.year_after_which), Number(r.year_before_which)];
        if (from <= config.year && config.year <= to) attested.set(r.place_id!, [from, to]);
      }
    }
    for (const [id, r] of near) {
      const span = attested.get(id);
      const kinds = (types.get(id) ?? []).join(' ');
      // Towns, strongholds, harbours and sanctuaries: not the single houses, tombs and inscriptions Pleiades also holds.
      if (!span || !/settlement|urban|fort|port|sanctuary|mountain|hill|pass|cape|island/.test(kinds) || /unlocated|false|region|people|province/.test(kinds)) continue;
      const name = r.title!.split('/')[0]!.replace(/[[\]?*]/g, '').trim();
      if (!name || /^(Untitled|unnamed|Unnamed)/.test(name) || dropPattern?.test(name) || dropped.has(norm(name))) continue;
      const kind: Kind = /settlement|urban|fort|port|sanctuary/.test(kinds) ? 'SITE' : /mountain|hill|pass|ridge/.test(kinds) ? 'PEAK' : /cape|bay|island/.test(kinds) ? 'CAPE' : 'SITE';
      const rank = BASE_RANK[kind] + (/settlement|urban|city/.test(kinds) ? 10 : 0) + (config.pleiadesUrbanFirst && /\burban\b/.test(kinds) ? 8 : 0);
      candidates.push({ name, lat: Number(r.representative_latitude), lon: Number(r.representative_longitude), kind, rank, floor: Math.max(FLOOR[kind], config.pleiadesFloor ?? 0), why: `Pleiades ${id} (${kinds}; attested ${span[0]} to ${span[1]})` });
    }
  }
}

/** One file out of a zip archive (stored or deflated), read from its central directory. */
function unzip(zip: Buffer, path: string): Buffer {
  let end = zip.length - 22;
  while (end >= 0 && zip.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error('not a zip archive');
  let o = zip.readUInt32LE(end + 16);
  for (let i = zip.readUInt16LE(end + 10); i > 0; i--) {
    const [method, size, nameLen, extraLen, commentLen, local] = [zip.readUInt16LE(o + 10), zip.readUInt32LE(o + 20), zip.readUInt16LE(o + 28), zip.readUInt16LE(o + 30), zip.readUInt16LE(o + 32), zip.readUInt32LE(o + 42)];
    if (zip.toString('utf8', o + 46, o + 46 + nameLen) === path) {
      const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
      const data = zip.subarray(start, start + size);
      return method === 0 ? data : inflateRawSync(data);
    }
    o += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error(`${path} is not in the archive`);
}

for (const a of config.add ?? []) candidates.push({ name: a.name, lat: a.lat, lon: a.lon, kind: a.kind, rank: 900, floor: a.minZoom ?? Math.min(FLOOR[a.kind], 1), why: `added by hand: ${a.source}`, minZoom: a.minZoom });

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (quoted) {
      if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch !== '\r') cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

// ---------- names, duplicates, and the zoom each is drawn from ----------

for (const c of candidates) {
  const to = config.rename?.[c.name];
  if (to) { c.why += `; renamed from "${c.name}" (${to.source})`; c.name = to.name; }
}
candidates.sort((a, b) => b.rank - a.rank);
const LADDER = [0, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
interface Placed { x: number; y: number; z: number; name: string; /** A hand-set place: nothing lesser is drawn beside it at any zoom, even before it appears itself. */ fixed?: boolean }
// The basemap's hand-set places stand first and keep their own zoom.
const placed: Placed[] = base.places.filter((p) => !p.sea).map((p) => ({ x: world(p)[0], y: world(p)[1], z: p.minZoom, name: norm(p.name), fixed: true }));
const out: Candidate[] = [];
for (const c of candidates) {
  const [x, y] = world(c);
  const n = norm(c.name);
  // The same place twice (a hand-set place, a plotted one and its gazetteer twin), or the same name within a few kilometres.
  if (placed.some((p) => (Math.hypot(p.x - x, p.y - y) < 2.5 && c.rank < 2000) || (p.name === n && Math.hypot(p.x - x, p.y - y) < (8 * K) / 111.2))) continue;
  const found = c.minZoom ?? LADDER.find((zoom) => zoom >= c.floor && !placed.some((p) => (p.fixed || p.z <= zoom) && Math.abs(p.x - x) < 95 / Math.max(zoom, 0.3) && Math.abs(p.y - y) < 20 / Math.max(zoom, 0.3)));
  // What a briefing names is on the chart by zoom 2 whatever stands beside it; the skin gives its name room when it draws.
  const z = c.rank >= 1000 ? Math.min(found ?? 2, 2) : found;
  // A hill's name is worth its room only while there is room.
  if (z === undefined || (c.kind === 'PEAK' && c.rank < 1000 && z > 6)) continue;
  c.minZoom = z;
  placed.push({ x, y, z, name: n });
  out.push(c);
}
out.sort((a, b) => a.minZoom! - b.minZoom! || b.rank - a.rank);

if (values.list) {
  for (const c of out) console.log(`${String(c.minZoom).padStart(4)}  ${c.kind.padEnd(8)} ${c.name.padEnd(34)} ${c.lat.toFixed(4)},${c.lon.toFixed(4)}  ${c.why}`);
}
const sources = [...(covered.length ? ['© OpenStreetMap contributors (ODbL)'] : []), ...(farBoxes.length ? ['Natural Earth'] : []), ...(config.policy === 'ANCIENT' ? ['Pleiades (CC BY 3.0)'] : [])];
const outPath = resolve(ROOT, `src/components/skins/WWIIPlottingRoom/basemaps/places/${values.id}.json`);
mkdirSync(dirname(outPath), { recursive: true });
const r5 = (n: number) => Math.round(n * 1e5) / 1e5;
const json = `{\n"attribution": ${JSON.stringify(`Places: ${sources.join(', ')}`)},\n"places": [\n${out.map((c) => JSON.stringify({ name: c.name, lat: r5(c.lat), lon: r5(c.lon), minZoom: c.minZoom, kind: c.kind })).join(',\n')}\n]\n}\n`;
writeFileSync(outPath, json);
const by = (k: Kind) => out.filter((c) => c.kind === k).length;
console.log(`Wrote ${outPath}: ${(json.length / 1024).toFixed(0)} KB, ${out.length} places (${(Object.keys(BASE_RANK) as Kind[]).filter(by).map((k) => `${by(k)} ${k}`).join(', ')}); ${out.filter((c) => c.rank >= 1000).length} named by the briefings.`);
