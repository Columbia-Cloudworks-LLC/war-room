/**
 * A polar theater: the basemap and terrain of a sheet that holds the South Pole, drawn on a polar
 * stereographic projection (see `Basemap.polar`), from free open data.
 *
 *   npm run make:polar -- --id ROSS_BARRIER_TO_POLE tmp/antarctica-261126.osm.pbf
 *
 * Reads scripts/polar/<THEATER_ID>.json and writes
 *   src/components/skins/WWIIPlottingRoom/basemaps/<export>.ts            the ice sheet, shelves and ice front
 *   src/components/skins/WWIIPlottingRoom/basemaps/terrain/<THEATER_ID>.json   relief, rock and crevasses
 * An existing basemap module's `places` list is kept.
 *
 * Sources:
 *  - Grounded ice and ice shelves: Natural Earth 10m land and Antarctic ice shelves (public domain).
 *    Natural Earth cuts both at the 180th meridian; the cut is closed here and never stroked.
 *  - Rock outcrops and crevasses: OpenStreetMap (`natural=bare_rock`, `natural=crevasse`; ODbL), from
 *    a Geofabrik extract. Ways only: a few outcrops mapped as relations are missed.
 *  - Relief: AWS Terrain Tiles (Mapzen "terrarium"). They are Web Mercator tiles and stop at
 *    85.05 S, so NO relief is drawn south of that: the polar plateau is left bare and the chart must
 *    say so.
 *
 * Everything here is the MODERN map. An ice front moves: the Ross Ice Shelf's edge (the "Barrier")
 * is not where it stood in 1911, and crevasse fields shift with the ice. A briefing on this sheet
 * says so in its editorial note.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { naturalEarth, polygonsOf, simplifyMetres, type Pt } from './lib/geo';
import { readPbf } from './lib/osmpbf';
import { deflateSync } from 'node:zlib';
import { loadDem, traceLevel, type Dem } from './lib/relief';
import { fromPolar, readRema, toPolar } from './lib/rema';

const { values, positionals } = parseArgs({ options: { id: { type: 'string' } }, allowPositionals: true });
if (!values.id || positionals.length === 0) {
  console.error('usage: npm run make:polar -- --id <THEATER_ID> <antarctica.osm.pbf>');
  process.exit(2);
}
const ROOT = resolve(import.meta.dirname, '..');
interface Config {
  comment: string;
  id: string; export: string; up: number;
  frame: { left: number; right: number; bottom: number; top: number };
  origin: { lat: number; lon: number };
  bounds: { west: number; east: number; south: number; north: number };
  maxZoom?: number;
  coast: { nearMetres: number; farMetres: number };
  rock: { minKm2: number; toleranceMetres: number };
  crevasses: { minZoom: number; toleranceMetres: number; minLengthMetres: number };
  /**
   * Relief from the REMA mosaic (see scripts/lib/rema.ts) in place of the tiles, which stop at 85 S: the file, the
   * window to read in kilometres on the sheet, the three sets of contours (`fine` only within `corridorKm` of the
   * line in `route`, a traced track), and the shaded-relief images to write.
   */
  rema?: {
    file: string; window: { left: number; right: number; bottom: number; top: number }; smooth: number;
    indexEvery: number; interval: number; minLevel: number; minZoom: number; indexMinZoom: number; toleranceMetres: number; minLengthMetres: number;
    fine?: { interval: number; minLevel: number; minZoom: number; toleranceMetres: number; minLengthMetres: number; corridorKm: number; route: string };
    shade: { name: string; left: number; right: number; bottom: number; top: number; metresPerPixel: number; exaggeration: number }[];
  };
  relief: { box: { west: number; east: number; south: number; north: number }; tileZoom: number; smooth: number; interval: number; indexEvery: number; minLevel: number; minZoom: number; indexMinZoom: number; toleranceMetres: number; minLengthMetres: number };
}
const config = JSON.parse(readFileSync(resolve(ROOT, 'scripts/polar', `${values.id}.json`), 'utf8')) as Config;

const RAD = Math.PI / 180;
/** Metres on the sheet from the Pole: x to the right, y up, the meridian `up` straight up. */
const plane = ([lon, lat]: Pt): Pt => {
  const r = 2 * 6371000 * Math.tan(((90 + lat) / 2) * RAD);
  const a = (lon - config.up) * RAD;
  return [r * Math.sin(a), r * Math.cos(a)];
};
/** The frame grown by 0.6 of itself on every side: what the chart shows closely. */
const f = config.frame;
const [gw, gh] = [(f.right - f.left) * 0.6, (f.top - f.bottom) * 0.6];
const NEAR = { x0: (f.left - gw) * 1000, x1: (f.right + gw) * 1000, y0: (f.bottom - gh) * 1000, y1: (f.top + gh) * 1000 };
const near = (p: Pt) => {
  const [x, y] = plane(p);
  return x >= NEAR.x0 && x <= NEAR.x1 && y >= NEAR.y0 && y <= NEAR.y1;
};
const round = (pts: Pt[], d = 4): Pt[] => pts.map(([lon, lat]) => [Number(lon.toFixed(d)), Number(lat.toFixed(d))]);
const lengthM = (pts: Pt[]) => pts.slice(1).reduce((sum, p, i) => sum + Math.hypot(plane(p)[0] - plane(pts[i]!)[0], plane(p)[1] - plane(pts[i]!)[1]), 0);
const areaKm2 = (ring: Pt[]) => {
  const xy = ring.map(plane);
  let a = 0;
  for (let i = 0; i < xy.length; i++) a += xy[i]![0] * xy[(i + 1) % xy.length]![1] - xy[(i + 1) % xy.length]![0] * xy[i]![1];
  return Math.abs(a) / 2e6;
};
/** Simplified closely where the chart looks closely, coarsely beyond. */
function thin(pts: Pt[], nearTol: number, farTol: number): Pt[] {
  const out: Pt[] = [];
  let run: Pt[] = [];
  let runNear = near(pts[0]!);
  const flush = () => {
    if (run.length === 0) return;
    const s = simplifyMetres(run, runNear ? nearTol : farTol, plane);
    out.push(...(out.length ? s.slice(1) : s));
  };
  for (const p of pts) {
    const n = near(p);
    if (n !== runNear && run.length > 0) {
      run.push(p);
      flush();
      run = [p];
      runNear = n;
    } else run.push(p);
  }
  flush();
  return out;
}

/**
 * Natural Earth closes a polygon that crosses the 180th meridian (or reaches the Pole) with a run
 * along the cut: down the meridian to 90 S, across, and back. Those points are not coast. They are
 * taken out of a ring, and of a line the ring is cut where they stood.
 */
const onCut = ([lon, lat]: Pt) => Math.abs(Math.abs(lon) - 180) < 2e-3 || lat < -89;
function coastOf(ring: Pt[]): { fill: Pt[]; edges: Pt[][] } {
  const fill: Pt[] = [];
  const edges: Pt[][] = [];
  let edge: Pt[] = [];
  // Only the two ends of a run along the cut are kept for the fill (where the coast meets it), pushed a hair
  // across so the two halves of a shelf overlap; what lies between them is the cut itself.
  const pushed = (p: Pt): Pt => [p[0] > 0 ? 180.02 : -180.02, Math.max(p[1], -89.9)];
  let cutRun: Pt[] = [];
  const endRun = () => {
    if (cutRun.length > 0) fill.push(pushed(cutRun[0]!));
    if (cutRun.length > 1) fill.push(pushed(cutRun[cutRun.length - 1]!));
    cutRun = [];
  };
  for (const p of ring) {
    if (onCut(p)) {
      cutRun.push(p);
      if (edge.length > 1) edges.push(edge);
      edge = [];
    } else {
      endRun();
      fill.push(p);
      edge.push(p);
    }
  }
  endRun();
  if (edge.length > 1) edges.push(edge);
  return { fill, edges };
}

async function main() {
  const out: string[] = [];
  const south = (ring: Pt[]) => ring.some(([, lat]) => lat < -60);

  // ---- grounded ice and shelves ----
  const land: Pt[][] = [];
  for (const feature of (await naturalEarth('ne_10m_land')).features) {
    for (const poly of polygonsOf(feature) as Pt[][][]) {
      const ring = poly[0]!;
      if (!south(ring)) continue;
      const { fill } = coastOf(ring);
      const t = thin(fill, config.coast.nearMetres, config.coast.farMetres);
      if (t.length >= 4 && (near(t[0]!) ? areaKm2(t) > 0.5 : areaKm2(t) > 400)) land.push(round(t));
    }
  }
  const shelf: Pt[][] = [];
  const front: Pt[][] = [];
  for (const feature of (await naturalEarth('ne_10m_antarctic_ice_shelves_polys')).features) {
    for (const poly of polygonsOf(feature) as Pt[][][]) {
      const { fill, edges } = coastOf(poly[0]!);
      const t = thin(fill, config.coast.nearMetres, config.coast.farMetres);
      if (t.length < 4 || (!near(t[0]!) && areaKm2(t) < 400)) continue;
      shelf.push(round(t));
      for (const e of edges) {
        const te = thin(e, config.coast.nearMetres, config.coast.farMetres);
        if (te.length > 1) front.push(round(te));
      }
    }
  }
  out.push(`land ${land.length} rings ${land.reduce((n, r) => n + r.length, 0)} pts; shelves ${shelf.length} rings ${shelf.reduce((n, r) => n + r.length, 0)} pts`);

  // ---- rock and crevasses from OpenStreetMap ----
  const { ways } = readPbf(positionals.map((p) => resolve(p)), {
    box: { west: -180, east: 180, south: -90, north: -70 },
    pad: 0,
    way: (_id, t) => t.natural === 'bare_rock' || t.natural === 'crevasse' || t.natural === 'scree',
    log: (line) => console.error(line),
  });
  const rock: Pt[][] = [];
  const crevasses: Pt[][] = [];
  for (const w of ways) {
    const pts: Pt[] = w.geometry.map((g) => [g.lon, g.lat]);
    if (pts.length < 2 || !near(pts[0]!)) continue;
    if (w.tags.natural === 'crevasse') {
      if (lengthM(pts) < config.crevasses.minLengthMetres) continue;
      crevasses.push(round(simplifyMetres(pts, config.crevasses.toleranceMetres, plane)));
    } else {
      if (pts.length < 4 || areaKm2(pts) < config.rock.minKm2) continue;
      const t = simplifyMetres(pts, config.rock.toleranceMetres, plane);
      if (t.length >= 4) rock.push(round(t));
    }
  }
  out.push(`rock ${rock.length} rings ${rock.reduce((n, r) => n + r.length, 0)} pts; crevasses ${crevasses.length} lines ${crevasses.reduce((n, r) => n + r.length, 0)} pts`);

  // ---- relief ----
  const lines: object[] = [];
  let contourPts = 0;
  let top = -Infinity;
  const shadeOut: { src: string; left: number; right: number; bottom: number; top: number }[] = [];
  if (config.rema) {
    const r = config.rema;
    const UP = config.up * RAD;
    /** Sheet kilometres to longitude and latitude (the sheet is a sphere's stereographic plane). */
    const sheetToGeo = (x: number, y: number): Pt => {
      const lat = (2 * Math.atan(Math.hypot(x, y) / (2 * 6371))) / RAD - 90;
      return [config.up + Math.atan2(x, y) / RAD, lat];
    };
    const corners = [[r.window.left, r.window.bottom], [r.window.left, r.window.top], [r.window.right, r.window.bottom], [r.window.right, r.window.top], [0, 0]].map(([x, y]) => toPolar(...sheetToGeo(x!, y!)));
    const pad = 20000;
    const dem = readRema(resolve(ROOT, r.file), { x0: Math.min(...corners.map((c) => c[0])) - pad, x1: Math.max(...corners.map((c) => c[0])) + pad, y0: Math.min(...corners.map((c) => c[1])) - pad, y1: Math.max(...corners.map((c) => c[1])) + pad });
    void UP;
    const { w, h } = dem;
    // The sea (no data) is level; heights are above the ellipsoid, some tens of metres under heights above the sea here.
    const raw = dem.v.map((v) => (Number.isNaN(v) ? 0 : v));
    const blur = (src: Float32Array, sigma: number): Float32Array => {
      if (sigma <= 0) return src;
      const rad = Math.ceil(sigma * 3);
      const kern = Array.from({ length: rad * 2 + 1 }, (_, i) => Math.exp(-((i - rad) ** 2) / (2 * sigma * sigma)));
      const sum = kern.reduce((a, b) => a + b, 0);
      const pass = (from: Float32Array, dx: number, dy: number) => {
        const to = new Float32Array(from.length);
        for (let j = 0; j < h; j++)
          for (let i = 0; i < w; i++) {
            let acc = 0;
            for (let k = -rad; k <= rad; k++) {
              const ii = Math.min(w - 1, Math.max(0, i + k * dx));
              const jj = Math.min(h - 1, Math.max(0, j + k * dy));
              acc += from[jj * w + ii]! * kern[k + rad]!;
            }
            to[j * w + i] = acc / sum;
          }
        return to;
      };
      return pass(pass(src, 1, 0), 0, 1);
    };
    const smooth = blur(raw, r.smooth);
    for (const v of smooth) if (v > top) top = v;
    const grid: Dem = { z: 0, x0: 0, y0: 0, w, h, v: smooth, at: (i, j) => fromPolar(dem.x0 + (i + 0.5) * dem.cell, dem.y0 - (j + 0.5) * dem.cell) };
    const inWindow = (p: Pt) => {
      const [x, y] = plane(p);
      return x >= r.window.left * 1000 && x <= r.window.right * 1000 && y >= r.window.bottom * 1000 && y <= r.window.top * 1000;
    };
    /** The runs of `path` for which `keep` holds. */
    const runs = (path: Pt[], keep: (p: Pt) => boolean): Pt[][] => {
      const out: Pt[][] = [];
      let run: Pt[] = [];
      for (const p of path) {
        if (keep(p)) run.push(p);
        else {
          if (run.length > 1) out.push(run);
          run = [];
        }
      }
      if (run.length > 1) out.push(run);
      return out;
    };
    const trace = (level: number, keep: (p: Pt) => boolean, tol: number, minLen: number, minZoom: number, rank: 1 | 2) => {
      for (const { path } of traceLevel(grid, level)) {
        for (const run of runs(path, keep)) {
          if (lengthM(run) < minLen) continue;
          const t = round(simplifyMetres(run, tol, plane), 4);
          if (t.length < 2) continue;
          contourPts += t.length;
          lines.push({ kind: 'CONTOUR', minZoom, rank, elevation: level, path: t });
        }
      }
    };
    for (let level = Math.ceil(r.minLevel / r.interval) * r.interval; level <= top; level += r.interval) {
      const index = level % r.indexEvery === 0;
      trace(level, inWindow, r.toleranceMetres, r.minLengthMetres, index ? r.indexMinZoom : r.minZoom, index ? 1 : 2);
    }
    if (r.fine) {
      const f = r.fine;
      const t = JSON.parse(readFileSync(resolve(ROOT, f.route), 'utf8')) as { outward: Pt[]; return: Pt[] };
      const route = [...t.outward, ...t.return].map(plane);
      const near = (p: Pt) => {
        const [x, y] = plane(p);
        const d2 = (f.corridorKm * 1000) ** 2;
        for (const [rx, ry] of route) if ((rx - x) ** 2 + (ry - y) ** 2 < d2) return true;
        return false;
      };
      for (let level = Math.ceil(f.minLevel / f.interval) * f.interval; level <= top; level += f.interval) {
        if (level % r.interval === 0) continue;
        trace(level, (p) => inWindow(p) && near(p), f.toleranceMetres, f.minLengthMetres, f.minZoom, 2);
      }
    }

    // Shaded relief: lit from the upper left of the sheet. Slopes are taken on the mosaic's own grid, whose axes are
    // turned from the sheet's by the meridian that runs up it.
    const bilinear = (x: number, y: number): number => {
      const [fi, fj] = [(x - dem.x0) / dem.cell - 0.5, (dem.y0 - y) / dem.cell - 0.5];
      const [i, j] = [Math.max(0, Math.min(w - 2, Math.floor(fi))), Math.max(0, Math.min(h - 2, Math.floor(fj)))];
      const [u, v] = [Math.max(0, Math.min(1, fi - i)), Math.max(0, Math.min(1, fj - j))];
      const n = j * w + i;
      return raw[n]! * (1 - u) * (1 - v) + raw[n + 1]! * u * (1 - v) + raw[n + w]! * (1 - u) * v + raw[n + w + 1]! * u * v;
    };
    const dir = resolve(ROOT, 'public/basemaps', config.id);
    mkdirSync(dir, { recursive: true });
    for (const sh of r.shade) {
      const step = sh.metresPerPixel / 1000;
      const [pw, ph] = [Math.round((sh.right - sh.left) / step), Math.round((sh.top - sh.bottom) / step)];
      const z = new Float32Array(pw * ph);
      for (let j = 0; j < ph; j++)
        for (let i = 0; i < pw; i++) {
          const [lon, lat] = sheetToGeo(sh.left + (i + 0.5) * step, sh.top - (j + 0.5) * step);
          z[j * pw + i] = bilinear(...toPolar(lon, lat));
        }
      // Two bytes a pixel: black or white, and how much of it.
      const row = pw * 2 + 1;
      const png = Buffer.alloc(row * ph);
      const [lx, ly, lz] = [-0.5, 0.5, 0.7071];
      for (let j = 0; j < ph; j++) {
        for (let i = 0; i < pw; i++) {
          const zx = ((z[j * pw + Math.min(pw - 1, i + 1)]! - z[j * pw + Math.max(0, i - 1)]!) / (2 * sh.metresPerPixel)) * sh.exaggeration;
          // Up the sheet is up the image: row j - 1.
          const zy = ((z[Math.max(0, j - 1) * pw + i]! - z[Math.min(ph - 1, j + 1) * pw + i]!) / (2 * sh.metresPerPixel)) * sh.exaggeration;
          const norm = Math.hypot(zx, zy, 1);
          const lit = (-zx * lx - zy * ly + lz) / norm - lz;
          const o = j * row + 1 + i * 2;
          png[o] = lit > 0 ? 255 : 0;
          png[o + 1] = Math.min(255, Math.round(Math.abs(lit) * (lit > 0 ? 300 : 420)));
        }
      }
      const chunk = (type: string, data: Buffer) => {
        const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
        const out = Buffer.alloc(body.length + 8);
        out.writeUInt32BE(data.length, 0);
        body.copy(out, 4);
        let c = ~0;
        for (const byte of body) {
          c ^= byte;
          for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
        }
        out.writeUInt32BE(~c >>> 0, body.length + 4);
        return out;
      };
      const ihdr = Buffer.alloc(13);
      ihdr.writeUInt32BE(pw, 0);
      ihdr.writeUInt32BE(ph, 4);
      ihdr.set([8, 4, 0, 0, 0], 8);
      const file = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(png, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
      writeFileSync(resolve(dir, `${sh.name}.png`), file);
      shadeOut.push({ src: `basemaps/${config.id}/${sh.name}.png`, left: sh.left, right: sh.right, bottom: sh.bottom, top: sh.top });
      out.push(`shade ${sh.name}: ${pw} x ${ph} px, ${(file.length / 1e6).toFixed(2)} MB`);
    }
  } else {
    const c = config.relief;
    const dem = await loadDem(c.box, c.tileZoom, c.smooth);
    for (const v of dem.v) if (v > top) top = v;
    for (let level = Math.ceil(c.minLevel / c.interval) * c.interval; level <= top; level += c.interval) {
      const index = level % c.indexEvery === 0;
      for (const { path } of traceLevel(dem, level)) {
        // The tiles end at 85.05 S: a contour's last stretch along that edge is the edge, not ground.
        const kept = path.filter(([, lat]) => lat > c.box.south + 0.005 && lat < c.box.north - 0.005);
        if (kept.length < 3 || lengthM(kept) < c.minLengthMetres) continue;
        const t = round(simplifyMetres(kept, c.toleranceMetres, plane), 3);
        if (t.length < 2) continue;
        contourPts += t.length;
        lines.push({ kind: 'CONTOUR', minZoom: index ? c.indexMinZoom : c.minZoom, rank: index ? 1 : 2, elevation: level, path: t });
      }
    }
  }
  for (const path of crevasses) lines.push({ kind: 'CREVASSE', minZoom: config.crevasses.minZoom, rank: 2, path });
  out.push(`contours ${lines.length - crevasses.length} lines ${contourPts} pts (to ${Math.round(top)} m)`);

  const terrain = {
    lines,
    rock,
    ...(shadeOut.length > 0 && { shade: shadeOut }),
    attribution: config.rema
      ? 'Relief: REMA, DEM courtesy of the Polar Geospatial Center · Rock and crevasses © OpenStreetMap contributors · Ice: Natural Earth · all modern'
      : 'Relief: Mapzen/AWS Terrain Tiles (to 85° S only) · Rock and crevasses © OpenStreetMap contributors · Ice: Natural Earth · all modern',
    // The sheet carries its own ground everywhere: the world backdrop stays off it.
    cover: { relief: [{ west: -180, east: 360, south: -90, north: -60 }], water: [{ west: -180, east: 360, south: -90, north: -60 }] },
    backdrop: { rivers: false },
  };
  const terrainDir = resolve(ROOT, 'src/components/skins/WWIIPlottingRoom/basemaps/terrain');
  mkdirSync(terrainDir, { recursive: true });
  writeFileSync(resolve(terrainDir, `${config.id}.json`), JSON.stringify(terrain) + '\n');

  const modulePath = resolve(ROOT, 'src/components/skins/WWIIPlottingRoom/basemaps', `${config.export}.ts`);
  const places = existsSync(modulePath) ? (readFileSync(modulePath, 'utf8').match(/\n  places: (\[\]|\[\n[\s\S]*?\n  \]),\n/)?.[1] ?? '[]') : '[]';
  const rings = (name: string, list: Pt[][]) => `  ${name}: [\n${list.map((r) => `    ${JSON.stringify(r)},`).join('\n')}\n  ],\n`;
  writeFileSync(
    modulePath,
    `import type { Basemap } from './types';

/**
 * ${config.id}: ${config.comment.split(' Build:')[0]}
 * Generated by scripts/make-polar.ts from scripts/polar/${config.id}.json; edit \`places\` by hand,
 * regenerate the rest. Grounded ice and shelves: Natural Earth 10m (public domain). All of it is the MODERN map: the ice front is not where it
 * stood in 1911.
 */
export const ${config.id}: Basemap = {
  origin: ${JSON.stringify(config.origin)},
  bounds: ${JSON.stringify(config.bounds)},
  polar: ${JSON.stringify({ up: config.up, frame: config.frame })},
${config.maxZoom ? `  maxZoom: ${config.maxZoom},\n` : ''}  places: ${places},
${rings('land', land)}${rings('shelf', shelf)}${rings('front', front)}};
`,
  );
  console.log(out.join('\n'));
}
void main();
