/**
 * World atlas generator: simplifies Natural Earth land (public domain,
 * naturalearthdata.com) into the two layers the scenario screen draws behind
 * the timeline.
 *
 *   npm run make:world
 *
 * Writes src/components/atlas/world.json (110m, the whole-world view, bundled)
 * and src/components/atlas/region.json (50m, loaded on demand when the map
 * closes in on a battle's region). Each is a list of [lon, lat] rings; lakes
 * and other holes are left filled, as they are too small to read at these
 * scales. Antarctica is in both, below what the whole-world view shows, without
 * its ice shelves. Modern coastlines.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { naturalEarth, simplifyRing, type Pt } from './lib/geo';

const ROOT = resolve(import.meta.dirname, '..');

const area = (r: Pt[]) => Math.abs(r.reduce((a, [x, y], i) => a + x * r[(i + 1) % r.length]![1] - r[(i + 1) % r.length]![0] * y, 0) / 2);

async function layer(scale: '110m' | '50m', tolerance: number, decimals: number, file: string) {
  const geo = await naturalEarth(`ne_${scale}_land`);
  const rings: Pt[][] = [];
  for (const f of geo.features) {
    const g = f.geometry;
    const polys = (!g ? [] : g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []) as Pt[][][];
    for (const poly of polys) {
      const outer = poly[0];
      if (!outer) continue;
      // Natural Earth closes rings; drop the duplicate closing point.
      const simple = simplifyRing(outer.slice(0, -1), tolerance);
      if (simple.length < 3 || area(simple) <= tolerance * tolerance * 4) continue;
      // Antarctica is cut along the bottom of the chart and at the 180th meridian, which would draw as coasts that are
      // not there: those points are pushed just off the chart, so the fill is whole and the false edges are never seen.
      // (The whole-world view stops at 58 S and shows none of it; it is there for a battle's region and theater.)
      const off = ([x, y]: Pt): Pt => [Math.abs(x) > 179.99 ? Math.sign(x) * 181 : x, y < -89.9 ? -91 : y];
      rings.push((simple.every(([, y]) => y < -60) ? simple.map(off) : simple).map(([x, y]) => [Number(x.toFixed(decimals)), Number(y.toFixed(decimals))]));
    }
  }
  const out = resolve(ROOT, 'src/components/atlas', file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(rings) + '\n');
  console.log(`Wrote ${out}: ${rings.length} rings, ${rings.reduce((n, r) => n + r.length, 0)} points (Natural Earth ${scale}, tolerance ${tolerance}°).`);
}

await layer('110m', 0.08, 2, 'world.json');
await layer('50m', 0.015, 3, 'region.json');
