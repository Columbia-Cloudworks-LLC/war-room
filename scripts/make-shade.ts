/**
 * Shaded relief for a flat theater: images of light and shadow laid over the land, so that a
 * ridge, a valley or a pass reads at a glance and not only from the contour lines.
 *
 *   npm run make:shade -- --id VERDUN        one theater
 *   npm run make:shade -- --all              every theater but those in SKIP
 *
 * Elevation is AWS Terrain Tiles (the same source and cache as make-terrain's contours:
 * scripts/lib/relief.ts). Two images a theater, both on the plain grid of longitude and latitude
 * the chart is drawn on: `shade-wide.png` for the frame and the margin round it, with a hole where
 * `shade.png`, the frame itself at a finer grain, lies. The light is from the top left, as on a
 * printed map. The sea is flat. How strongly a slope is lit is set for each theater from its own
 * steepness (`exaggeration`, printed and kept in the registry), so low country still shows its
 * shape: the shading says where the ground rises and falls, never how high.
 *
 * Writes public/basemaps/<ID>/shade*.png and the theater's entry in
 * src/components/skins/WWIIPlottingRoom/basemaps/shade.json. It is today's surface, like the
 * contours. A polar sheet has its own shading (make:polar).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { deflateSync } from 'node:zlib';
import { BASEMAPS } from '../src/components/skins/WWIIPlottingRoom/basemaps';
import { THEATER_IDS, type TheaterId } from '../src/types/briefing';
import type { Box } from './lib/geo';
import { latToPx, loadDem, lonToPx } from './lib/relief';

const ROOT = resolve(import.meta.dirname, '..');
const REGISTRY = resolve(ROOT, 'src/components/skins/WWIIPlottingRoom/basemaps/shade.json');
const ATTRIBUTION = 'Shaded relief: Terrain Tiles (Mapzen/AWS; USGS 3DEP, SRTM), today’s surface';

/** Theaters left without shading, and why. */
const SKIP: Partial<Record<TheaterId, string>> = {
  SUMER: 'a bare sheet by design: the plain has been built up by rivers since, and today’s surface would be wrong',
  ROSS_BARRIER_TO_POLE: 'a polar sheet, shaded by make:polar from REMA',
};

const { values } = parseArgs({ options: { id: { type: 'string' }, all: { type: 'boolean' }, refresh: { type: 'boolean' } } });
const ids = values.all ? THEATER_IDS.filter((id) => !SKIP[id]) : values.id ? [values.id as TheaterId] : [];
if (ids.length === 0 || ids.some((id) => !BASEMAPS[id])) {
  console.error('usage: npm run make:shade -- --id <THEATER_ID> | --all');
  process.exit(1);
}

function png(pw: number, ph: number, body: Buffer): Buffer {
  const chunk = (type: string, data: Buffer) => {
    const inner = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const out = Buffer.alloc(inner.length + 8);
    out.writeUInt32BE(data.length, 0);
    inner.copy(out, 4);
    let c = ~0;
    for (const byte of inner) {
      c ^= byte;
      for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
    out.writeUInt32BE(~c >>> 0, inner.length + 4);
    return out;
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(pw, 0);
  ihdr.writeUInt32BE(ph, 4);
  // Eight bits, grey with alpha: black or white, and how much of it.
  ihdr.set([8, 4, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(body, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

/** Heights over `box` on a grid of `pw` columns, square on the ground at `lat0`; the sea is level. */
async function heights(box: Box, pw: number, lat0: number): Promise<{ z: Float32Array; pw: number; ph: number }> {
  const [lonSpan, latSpan] = [box.east - box.west, box.north - box.south];
  const ph = Math.max(2, Math.round((pw * latSpan) / (lonSpan * Math.cos((lat0 * Math.PI) / 180))));
  // The tile zoom whose grain is nearest the image's own.
  const zoom = Math.max(3, Math.min(12, Math.round(Math.log2(((pw / lonSpan) * 360) / 256))));
  const dem = await loadDem(box, zoom, 0, { refresh: values.refresh });
  const z = new Float32Array(pw * ph);
  for (let j = 0; j < ph; j++) {
    const fj = latToPx(box.north - ((j + 0.5) / ph) * latSpan, zoom) - dem.y0 - 0.5;
    const j0 = Math.max(0, Math.min(dem.h - 2, Math.floor(fj)));
    const v = Math.max(0, Math.min(1, fj - j0));
    for (let i = 0; i < pw; i++) {
      const fi = lonToPx(box.west + ((i + 0.5) / pw) * lonSpan, zoom) - dem.x0 - 0.5;
      const i0 = Math.max(0, Math.min(dem.w - 2, Math.floor(fi)));
      const u = Math.max(0, Math.min(1, fi - i0));
      const n = j0 * dem.w + i0;
      const e = dem.v[n]! * (1 - u) * (1 - v) + dem.v[n + 1]! * u * (1 - v) + dem.v[n + dem.w]! * (1 - u) * v + dem.v[n + dem.w + 1]! * u * v;
      z[j * pw + i] = Math.max(0, e);
    }
  }
  // A light smoothing: the grain of the elevation model is not the ground's.
  const s = new Float32Array(pw * ph);
  for (let j = 0; j < ph; j++)
    for (let i = 0; i < pw; i++) {
      let [acc, n] = [0, 0];
      for (let dj = -1; dj <= 1; dj++)
        for (let di = -1; di <= 1; di++) {
          const [ii, jj] = [i + di, j + dj];
          if (ii < 0 || jj < 0 || ii >= pw || jj >= ph) continue;
          const wgt = di === 0 && dj === 0 ? 4 : di === 0 || dj === 0 ? 2 : 1;
          acc += z[jj * pw + ii]! * wgt;
          n += wgt;
        }
      s[j * pw + i] = acc / n;
    }
  return { z: s, pw, ph };
}

/** Rise over run, east and north, at every pixel. */
function slopes(g: { z: Float32Array; pw: number; ph: number }, box: Box): { zx: Float32Array; zy: Float32Array } {
  const { z, pw, ph } = g;
  const dy = ((box.north - box.south) / ph) * 111200;
  const [zx, zy] = [new Float32Array(pw * ph), new Float32Array(pw * ph)];
  for (let j = 0; j < ph; j++) {
    const lat = box.north - ((j + 0.5) / ph) * (box.north - box.south);
    const dx = ((box.east - box.west) / pw) * 111200 * Math.cos((lat * Math.PI) / 180);
    for (let i = 0; i < pw; i++) {
      zx[j * pw + i] = (z[j * pw + Math.min(pw - 1, i + 1)]! - z[j * pw + Math.max(0, i - 1)]!) / (2 * dx);
      zy[j * pw + i] = (z[Math.max(0, j - 1) * pw + i]! - z[Math.min(ph - 1, j + 1) * pw + i]!) / (2 * dy);
    }
  }
  return { zx, zy };
}

function shade(g: { z: Float32Array; pw: number; ph: number }, box: Box, exaggeration: number, hole?: Box): Buffer {
  const { pw, ph } = g;
  const { zx, zy } = slopes(g, box);
  const row = pw * 2 + 1;
  const body = Buffer.alloc(row * ph);
  const [lx, ly, lz] = [-0.5, 0.5, 0.7071];
  for (let j = 0; j < ph; j++) {
    const lat = box.north - ((j + 0.5) / ph) * (box.north - box.south);
    for (let i = 0; i < pw; i++) {
      const lon = box.west + ((i + 0.5) / pw) * (box.east - box.west);
      const o = j * row + 1 + i * 2;
      if (hole && lon > hole.west && lon < hole.east && lat > hole.south && lat < hole.north) continue;
      const [sx, sy] = [zx[j * pw + i]! * exaggeration, zy[j * pw + i]! * exaggeration];
      const lit = (-sx * lx - sy * ly + lz) / Math.hypot(sx, sy, 1) - lz;
      body[o] = lit > 0 ? 255 : 0;
      // Kept to a few steps, and the faintest dropped: the file is a third the size and the eye cannot tell.
      const a = Math.round(Math.min(255, Math.abs(lit) * (lit > 0 ? 380 : 330)) / 10) * 10;
      body[o + 1] = a < 10 ? 0 : Math.min(255, a);
      if (a < 10) body[o] = 0;
    }
  }
  return png(pw, ph, body);
}

const registry: Record<string, unknown> = existsSync(REGISTRY) ? (JSON.parse(readFileSync(REGISTRY, 'utf8')) as Record<string, unknown>) : {};
for (const id of ids) {
  if (SKIP[id]) {
    console.log(`- ${id}: skipped (${SKIP[id]})`);
    continue;
  }
  const { bounds, origin } = BASEMAPS[id];
  const [lonSpan, latSpan] = [bounds.east - bounds.west, bounds.north - bounds.south];
  // The margin the ground is carried past the frame (make-terrain's 0.6), kept off the poles.
  const wide: Box = { west: bounds.west - lonSpan * 0.6, east: bounds.east + lonSpan * 0.6, south: Math.max(-80, bounds.south - latSpan * 0.6), north: Math.min(80, bounds.north + latSpan * 0.6) };
  const fine = await heights(bounds, 1400, origin.lat);
  // How steep this country is: the slope only one pixel in twenty of its land exceeds is lit as a slope of about one in three.
  // Never more than fourfold: flat country is to look flat, with its river bluffs and gullies showing, not like hills.
  const { zx, zy } = slopes(fine, bounds);
  const steep = Array.from(zx, (x, n) => Math.hypot(x, zy[n]!)).filter((_, n) => fine.z[n]! > 0).sort((a, b) => a - b);
  const p95 = steep[Math.floor(steep.length * 0.95)] ?? 0;
  const exaggeration = Math.round(Math.max(1, Math.min(4, 0.33 / Math.max(1e-4, p95))) * 10) / 10;
  const coarse = await heights(wide, 1100, origin.lat);
  const dir = resolve(ROOT, 'public/basemaps', id);
  mkdirSync(dir, { recursive: true });
  const files = [
    { name: 'shade-wide', box: wide, data: shade(coarse, wide, exaggeration, { west: bounds.west + lonSpan * 0.002, east: bounds.east - lonSpan * 0.002, south: bounds.south + latSpan * 0.002, north: bounds.north - latSpan * 0.002 }) },
    { name: 'shade', box: bounds, data: shade(fine, bounds, exaggeration) },
  ];
  for (const f of files) writeFileSync(resolve(dir, `${f.name}.png`), f.data);
  registry[id] = { attribution: ATTRIBUTION, exaggeration, images: files.map((f) => ({ src: `basemaps/${id}/${f.name}.png`, ...f.box })) };
  console.log(`✓ ${id}: exaggeration ${exaggeration} (95th-percentile slope ${(p95 * 100).toFixed(1)}%), ${files.map((f) => `${f.name} ${(f.data.length / 1e6).toFixed(2)} MB`).join(', ')}`);
}
writeFileSync(REGISTRY, `${JSON.stringify(Object.fromEntries(Object.entries(registry).sort(([a], [b]) => a.localeCompare(b))), null, 2)}\n`);
