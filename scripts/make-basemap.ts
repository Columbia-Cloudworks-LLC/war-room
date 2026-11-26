/**
 * Basemap generator: clips and simplifies Natural Earth land polygons (public
 * domain, naturalearthdata.com) into a skin basemap module.
 *
 *   npm run make:basemap -- --id CANNAE --west 15.2 --east 17.4 --south 40.6 --north 41.9 \
 *     [--scale 10m|50m] [--tolerance 0.005] [--out path.ts] [--lakes 5 [--lake "Lake Il'Men'"] [--europe-lakes 10]]
 *   Negative values need an equals sign: --west=-6.2
 *
 * --lakes N cuts water out of the land: the holes in the land polygons (the
 * Caspian) and the natural lakes and lagoons of Natural Earth 10m lakes
 * (featurecla Lake or Alkaline Lake) of scalerank N or less that reach into
 * the frame. Reservoirs are
 * left out, because they are modern; --lake NAME (repeatable) adds a lake
 * Natural Earth classes as a reservoir although it is natural (a dammed lake).
 * Holes are written with the opposite winding to the land, so the skin's
 * nonzero fill leaves them open. Lake shores are modern too.
 *
 * --europe-lakes N (with --lakes) also cuts the natural lakes and lagoons of
 * scalerank N or less from Natural Earth's European supplement
 * (ne_10m_lakes_europe), which holds the middling lakes the world layer lacks
 * (Trasimeno, Bolsena, Bracciano). Where both layers hold a lake, the
 * supplement's outline is used and the world layer's is skipped, so no lake is
 * cut twice (a doubled hole would fill again).
 *
 * Writes src/components/skins/WWIIPlottingRoom/basemaps/<camelId>.ts by
 * default, exporting a Basemap with land rings and an empty `places` list.
 * Then: add the id to THEATER_IDS (src/types/briefing.ts) and to BASEMAPS
 * (basemaps/index.ts), and fill `places` with sourced coordinates.
 *
 * Coastlines are modern. Where the coast has moved since the battle (silted
 * harbours, drained marshes, the Thermopylae pass), say so in the briefing's
 * editorialNote, or draw the historical shoreline by hand from a sourced map.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { naturalEarth, pointInRing, polygonsOf as polygons, simplifyRing, type Pt } from './lib/geo';

const { values } = parseArgs({
  options: {
    id: { type: 'string' },
    west: { type: 'string' },
    east: { type: 'string' },
    south: { type: 'string' },
    north: { type: 'string' },
    scale: { type: 'string', default: '10m' },
    tolerance: { type: 'string' },
    out: { type: 'string' },
    lakes: { type: 'string' },
    lake: { type: 'string', multiple: true, default: [] },
    'europe-lakes': { type: 'string' },
  },
});
const num = (k: 'west' | 'east' | 'south' | 'north') => {
  const n = Number(values[k]);
  if (!Number.isFinite(n)) throw new Error(`--${k} must be a number`);
  return n;
};
if (!values.id || !/^[A-Z][A-Z0-9_]*$/.test(values.id)) throw new Error('--id must be UPPER_SNAKE_CASE, e.g. CANNAE');
if (values.scale !== '10m' && values.scale !== '50m') throw new Error('--scale must be 10m or 50m');
const bounds = { west: num('west'), east: num('east'), south: num('south'), north: num('north') };
if (bounds.west >= bounds.east || bounds.south >= bounds.north) throw new Error('bounds are inverted');

// Draw land a little past the frame so it fills to the edge while panning.
const padX = (bounds.east - bounds.west) * 0.6;
const padY = (bounds.north - bounds.south) * 0.6;
const clip = { west: bounds.west - padX, east: bounds.east + padX, south: bounds.south - padY, north: bounds.north + padY };
const span = Math.max(bounds.east - bounds.west, bounds.north - bounds.south);
// About 1/400 of the frame: invisible at zoom 1, still fine at zoom 4.
const tolerance = Number(values.tolerance ?? span / 400);

const ROOT = resolve(import.meta.dirname, '..');
const geo = await naturalEarth(`ne_${values.scale}_land`);
const lakeRank = values.lakes === undefined ? null : Number(values.lakes);
if (lakeRank !== null && !Number.isFinite(lakeRank)) throw new Error('--lakes must be a Natural Earth scalerank, e.g. 5');

/** Sutherland–Hodgman against the clip rectangle; land rings stay closed at the frame edge. */
function clipRing(ring: Pt[]): Pt[] {
  const edges: [(p: Pt) => boolean, (a: Pt, b: Pt) => Pt][] = [
    [(p) => p[0] >= clip.west, (a, b) => cross(a, b, 0, clip.west)],
    [(p) => p[0] <= clip.east, (a, b) => cross(a, b, 0, clip.east)],
    [(p) => p[1] >= clip.south, (a, b) => cross(a, b, 1, clip.south)],
    [(p) => p[1] <= clip.north, (a, b) => cross(a, b, 1, clip.north)],
  ];
  let out = ring;
  for (const [inside, at] of edges) {
    const input = out;
    out = [];
    for (let i = 0; i < input.length; i++) {
      const cur = input[i]!;
      const prev = input[(i + input.length - 1) % input.length]!;
      if (inside(cur)) {
        if (!inside(prev)) out.push(at(prev, cur));
        out.push(cur);
      } else if (inside(prev)) out.push(at(prev, cur));
    }
    if (out.length === 0) break;
  }
  return out;
}
function cross(a: Pt, b: Pt, axis: 0 | 1, v: number): Pt {
  const t = (v - a[axis]) / (b[axis] - a[axis]);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

const signedArea = (r: Pt[]) => r.reduce((a, [x, y], i) => { const [nx, ny] = r[(i + 1) % r.length]!; return a + x * ny - nx * y; }, 0) / 2;
const area = (r: Pt[]) => Math.abs(signedArea(r));

const rings: Pt[][] = [];
/** Land rings run one way and holes the other (only matters with --lakes). */
function addRing(ring: Pt[], hole: boolean) {
  // Natural Earth closes rings; drop the duplicate closing point.
  const clipped = clipRing(ring.slice(0, -1));
  if (clipped.length < 3) return;
  const simple = simplifyRing(clipped, tolerance);
  // Skip islets smaller than a pixel or two at zoom 1.
  if (simple.length < 3 || area(simple) <= tolerance * tolerance * 4) return;
  if (lakeRank !== null && signedArea(simple) > 0 === hole) simple.reverse();
  rings.push(simple);
}
for (const f of geo.features) {
  for (const poly of polygons(f)) {
    if (poly[0]) addRing(poly[0], false);
    if (lakeRank !== null) for (const hole of poly.slice(1)) addRing(hole, true);
  }
}
const lakeNames: string[] = [];
const europeRank = values['europe-lakes'] === undefined ? null : Number(values['europe-lakes']);
if (europeRank !== null && (!Number.isFinite(europeRank) || lakeRank === null)) throw new Error('--europe-lakes needs --lakes and a scalerank, e.g. 10');
if (lakeRank !== null) {
  /** Outlines already cut, so a lake both layers hold is cut once. */
  const cut: Pt[][] = [];
  const layers: [string, number][] = [...(europeRank === null ? [] : [['ne_10m_lakes_europe', europeRank] as [string, number]]), ['ne_10m_lakes', lakeRank]];
  for (const [layer, rank] of layers) {
    for (const f of (await naturalEarth(layer)).features) {
      const p = f.properties ?? {};
      const name = typeof p.name === 'string' ? p.name : '';
      const natural = (p.featurecla === 'Lake' || p.featurecla === 'Alkaline Lake') && Number(p.scalerank) <= rank;
      if (!natural && !values.lake.includes(name)) continue;
      // Only lakes that reach into the frame itself; the padding is never looked at closely.
      const outer = polygons(f).flatMap((poly) => (poly[0] ? [poly[0]] : []));
      const pts = outer.flat();
      if (!pts.some(([x, y]) => x >= bounds.west && x <= bounds.east && y >= bounds.south && y <= bounds.north)) continue;
      const before = rings.length;
      for (const ring of outer) {
        if (cut.some((c) => ring.some((q) => pointInRing(q, c)))) continue;
        addRing(ring, true);
        cut.push(ring);
      }
      if (rings.length > before) lakeNames.push(name || `unnamed lake at ${pts[0]![1].toFixed(2)}° N ${pts[0]![0].toFixed(2)}° E`);
    }
  }
}

const camel = values.id.toLowerCase().replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase());
const outPath = resolve(values.out ?? resolve(ROOT, `src/components/skins/WWIIPlottingRoom/basemaps/${camel}.ts`));
const fmt = (n: number) => Number(n.toFixed(3));
const ringSrc = rings.map((r) => `    [${r.map(([x, y]) => `[${fmt(x)}, ${fmt(y)}]`).join(', ')}]`).join(',\n');
const points = rings.reduce((n, r) => n + r.length, 0);

writeFileSync(
  outPath,
  `import type { Basemap } from './types';

/**
 * ${values.id}: land from Natural Earth ${values.scale} (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance ${tolerance.toFixed(4)}°). Modern coastline.${
    lakeRank === null ? '' : `\n * Natural lakes cut out as holes (--lakes ${lakeRank}${values.lake.map((n) => ` --lake "${n}"`).join('')}${europeRank === null ? '' : ` --europe-lakes ${europeRank}`}), modern shores, no reservoirs:\n * ${lakeNames.join(', ') || 'none in frame'}.`
  }
 * Generated; edit \`places\` by hand, regenerate the land rather than editing it.
 */
export const ${values.id}: Basemap = {
  origin: { lat: ${fmt((bounds.south + bounds.north) / 2)}, lon: ${fmt((bounds.west + bounds.east) / 2)} },
  bounds: { west: ${bounds.west}, east: ${bounds.east}, south: ${bounds.south}, north: ${bounds.north} },
  land: [
${ringSrc}
  ],
  // Each entry needs a sourced coordinate (see the add-theater skill).
  places: [],
};
`,
);
console.log(`Wrote ${outPath}: ${rings.length} rings, ${points} points.${lakeRank === null ? '' : ` Lakes: ${lakeNames.join(', ') || 'none'}.`}`);
