/**
 * Cuts the ways that carry given tags out of local OpenStreetMap extracts (.osm.pbf), in the shape
 * Overpass returns for `out tags geom` ({ elements: way[] }), so the coast scripts beside it can run
 * on a Geofabrik download instead of an Overpass export.
 *
 *   npx tsx scripts/basemap-osm/pbf-ways.ts --box=-2.95,48.452,1.45,50.278 --tag natural=coastline \
 *     --out scripts/terrain/.cache/NORMANDY_COAST-coast.json tmp/basse-normandie-261120.osm.pbf tmp/haute-normandie-261120.osm.pbf
 *
 * --box west,south,east,north: a way is kept when one of its nodes lies inside (its whole geometry within
 * 0.3 degrees of the box is returned). --tag key=value (repeatable; `key=*` for any value, `key=a|b` for
 * either): a way is kept when it matches any one. Data © OpenStreetMap contributors (ODbL).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { readPbf } from '../lib/osmpbf';

const { values, positionals } = parseArgs({
  options: { box: { type: 'string' }, tag: { type: 'string', multiple: true, default: [] }, out: { type: 'string' } },
  allowPositionals: true,
});
if (!values.box || !values.tag.length || !values.out || !positionals.length) {
  console.error('usage: npx tsx scripts/basemap-osm/pbf-ways.ts --box=W,S,E,N --tag k=v [--tag k=v ...] --out file.json <file.osm.pbf> ...');
  process.exit(1);
}
const [west, south, east, north] = values.box.split(',').map(Number) as [number, number, number, number];
const wanted = values.tag.map((t) => {
  const [k, v] = t.split('=') as [string, string];
  return { k, v: v === '*' ? undefined : new Set(v.split('|')) };
});
const { ways } = readPbf(positionals.map((f) => resolve(f)), {
  box: { west, south, east, north },
  pad: 0.3,
  way: (_id, t) => wanted.some(({ k, v }) => t[k] !== undefined && (!v || v.has(t[k]!))),
  log: (line) => console.log(line),
});
mkdirSync(dirname(resolve(values.out)), { recursive: true });
writeFileSync(resolve(values.out), `{"elements":[\n${ways.map((w) => JSON.stringify(w)).join(',\n')}\n]}\n`);
console.log(`Wrote ${values.out}: ${ways.length} ways`);
