/**
 * Relief shared by the terrain generators (make-terrain, make-backdrop): AWS Terrain Tiles
 * (Mapzen "terrarium" PNGs; USGS 3DEP, SRTM, no key) read into an elevation grid, and marching
 * squares over it. Tiles are cached in scripts/terrain/.cache/terrarium/.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { inflateSync } from 'node:zlib';
import { pointInRing, type Box, type Pt } from './geo';

/** Ground changed since the battle, undone in the grid before tracing (see `TerrainConfig.modernRelief`). */
export interface ReliefPatch { bounds: Box; mound?: boolean }
export interface DemOptions { refresh?: boolean; patches?: ReliefPatch[] }

const CACHE = resolve(import.meta.dirname, '../terrain/.cache');
const USER_AGENT = 'war-room-terrain-script';

async function cached(file: string, refresh: boolean, download: () => Promise<Buffer>): Promise<Buffer> {
  const path = resolve(CACHE, file);
  if (!refresh && existsSync(path)) return readFileSync(path);
  const data = await download();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
  return data;
}

/** Minimal PNG decoder: 8-bit RGB or RGBA, non-interlaced, which is what terrarium tiles are. */
function decodePng(buf: Buffer): { width: number; height: number; channels: number; data: Uint8Array } {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not a PNG');
  let width = 0;
  let height = 0;
  let channels = 0;
  const idat: Buffer[] = [];
  for (let o = 8; o < buf.length; ) {
    const len = buf.readUInt32BE(o);
    const type = buf.toString('latin1', o + 4, o + 8);
    const body = buf.subarray(o + 8, o + 8 + len);
    if (type === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      const colorType = body[9];
      if (body[8] !== 8 || (colorType !== 2 && colorType !== 6) || body[12] !== 0) throw new Error('unsupported PNG (need 8-bit RGB/RGBA, non-interlaced)');
      channels = colorType === 2 ? 3 : 4;
    } else if (type === 'IDAT') idat.push(body);
    o += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const data = new Uint8Array(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)]!;
    const src = y * (stride + 1) + 1;
    const dst = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? data[dst + x - channels]! : 0;
      const b = y > 0 ? data[dst + x - stride]! : 0;
      const c = x >= channels && y > 0 ? data[dst + x - stride - channels]! : 0;
      let pred = 0;
      if (filter === 1) pred = a;
      else if (filter === 2) pred = b;
      else if (filter === 3) pred = (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        pred = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      data[dst + x] = (raw[src + x]! + pred) & 255;
    }
  }
  return { width, height, channels, data };
}

// ---------- relief ----------

const TILE = 256;
/** Web Mercator global pixel coordinates at zoom z. */
export const lonToPx = (lon: number, z: number) => ((lon + 180) / 360) * TILE * 2 ** z;
export const latToPx = (lat: number, z: number) => ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * TILE * 2 ** z;
const pxToLon = (x: number, z: number) => (x / (TILE * 2 ** z)) * 360 - 180;
const pxToLat = (y: number, z: number) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / (TILE * 2 ** z)))) * 180) / Math.PI;

/** `at`: where sample position (i, j) lies, as [lon, lat], for a grid that is not Web Mercator tiles (then z, x0 and y0 are unused). */
export interface Dem { z: number; x0: number; y0: number; w: number; h: number; v: Float32Array; at?: (i: number, j: number) => Pt }

/** Elevation grid covering `box` plus a margin; sample (i, j) sits at global pixel (x0 + i + 0.5, y0 + j + 0.5). */
export async function loadDem(box: Box, z: number, sigma: number, opts: DemOptions = {}): Promise<Dem> {
  const margin = Math.ceil(sigma * 3) + 2;
  const x0 = Math.floor(lonToPx(box.west, z)) - margin;
  const x1 = Math.ceil(lonToPx(box.east, z)) + margin;
  const y0 = Math.floor(latToPx(box.north, z)) - margin;
  const y1 = Math.ceil(latToPx(box.south, z)) + margin;
  const w = x1 - x0;
  const h = y1 - y0;
  const v = new Float32Array(w * h);
  let fetched = 0;
  for (let ty = Math.floor(y0 / TILE); ty <= Math.floor((y1 - 1) / TILE); ty++) {
    for (let tx = Math.floor(x0 / TILE); tx <= Math.floor((x1 - 1) / TILE); tx++) {
      // A box that reaches the antimeridian takes its margin from the other side of the world.
      const wx = ((tx % 2 ** z) + 2 ** z) % 2 ** z;
      const png = decodePng(
        await cached(`terrarium/${z}-${wx}-${ty}.png`, !!opts.refresh, async () => {
          const res = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${wx}/${ty}.png`, { headers: { 'User-Agent': USER_AGENT } });
          if (!res.ok) throw new Error(`Terrain tile ${z}/${wx}/${ty}: HTTP ${res.status}`);
          fetched++;
          return Buffer.from(await res.arrayBuffer());
        }),
      );
      if (png.width !== TILE || png.height !== TILE) throw new Error(`Terrain tile ${z}/${tx}/${ty} is not ${TILE}px`);
      for (let py = 0; py < TILE; py++) {
        const j = ty * TILE + py - y0;
        if (j < 0 || j >= h) continue;
        for (let px = 0; px < TILE; px++) {
          const i = tx * TILE + px - x0;
          if (i < 0 || i >= w) continue;
          const o = (py * TILE + px) * png.channels;
          v[j * w + i] = png.data[o]! * 256 + png.data[o + 1]! + png.data[o + 2]! / 256 - 32768;
        }
      }
    }
  }
  if (fetched) console.error(`Fetched ${fetched} terrain tiles at z${z}.`);
  for (const patch of opts.patches ?? []) {
    pave(v, w, h, [
      Math.floor(lonToPx(patch.bounds.west, z)) - x0,
      Math.floor(latToPx(patch.bounds.north, z)) - y0,
      Math.ceil(lonToPx(patch.bounds.east, z)) - x0,
      Math.ceil(latToPx(patch.bounds.south, z)) - y0,
    ], patch.mound ?? false);
  }
  return { z, x0, y0, w, h, v: sigma > 0 ? blur(v, w, h, sigma) : v };
}

/** Smallest-first priority queue. */
export class Heap<T> {
  private items: [number, T][] = [];
  get size() { return this.items.length; }
  push(cost: number, item: T) {
    const h = this.items;
    h.push([cost, item]);
    for (let i = h.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (h[p]![0] <= h[i]![0]) break;
      [h[i], h[p]] = [h[p]!, h[i]!];
      i = p;
    }
  }
  pop(): [number, T] {
    const h = this.items;
    const top = h[0]!;
    const last = h.pop()!;
    if (h.length) {
      h[0] = last;
      for (let i = 0; ; ) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < h.length && h[l]![0] < h[m]![0]) m = l;
        if (r < h.length && h[r]![0] < h[m]![0]) m = r;
        if (m === i) break;
        [h[i], h[m]] = [h[m]!, h[i]!];
        i = m;
      }
    }
    return top;
  }
}

/**
 * Undo pits inside the pixel rectangle [i0, j0, i1, j1]. Priority-flood from
 * the rectangle's rim finds the cells that would lie under water if every
 * closed depression filled to its spill point; those cells are then relaxed to
 * the harmonic surface through the dry ground around them.
 */
function pave(v: Float32Array, w: number, h: number, [i0, j0, i1, j1]: [number, number, number, number], mound = false): void {
  i0 = Math.max(i0, 0);
  j0 = Math.max(j0, 0);
  i1 = Math.min(i1, w - 1);
  j1 = Math.min(j1, h - 1);
  if (i1 - i0 < 2 || j1 - j0 < 2) return;
  if (mound) {
    const inner: number[] = [];
    for (let j = j0 + 1; j < j1; j++) for (let i = i0 + 1; i < i1; i++) inner.push(j * w + i);
    relax(v, w, inner);
    return;
  }
  const level = new Map<number, number>();
  const queue = new Heap<number>();
  for (let j = j0; j <= j1; j++) {
    for (let i = i0; i <= i1; i++) {
      if (i === i0 || i === i1 || j === j0 || j === j1) { level.set(j * w + i, v[j * w + i]!); queue.push(v[j * w + i]!, j * w + i); }
    }
  }
  const wet: number[] = [];
  while (queue.size) {
    const [water, k] = queue.pop();
    for (const n of [k - 1, k + 1, k - w, k + w]) {
      const i = n % w;
      const j = Math.floor(n / w);
      if (i <= i0 || i >= i1 || j <= j0 || j >= j1 || level.has(n)) continue;
      const filled = Math.max(water, v[n]!);
      level.set(n, filled);
      queue.push(filled, n);
      // Ignore puddles under a metre: they are DEM noise, not workings.
      if (filled - v[n]! > 1) wet.push(n);
    }
  }
  for (const k of wet) v[k] = level.get(k)!;
  relax(v, w, wet);
}

/** Replace the given cells by a smooth (harmonic) surface held by their neighbours. */
function relax(v: Float32Array, w: number, cells: number[]): void {
  for (let sweep = 0; sweep < 4 * cells.length; sweep++) {
    let moved = 0;
    for (const k of cells) {
      const next = (v[k - 1]! + v[k + 1]! + v[k - w]! + v[k + w]!) / 4;
      moved = Math.max(moved, Math.abs(next - v[k]!));
      v[k] = next;
    }
    if (moved < 0.01) break;
  }
}

/** Separable Gaussian blur, edges clamped. */
function blur(src: Float32Array, w: number, h: number, sigma: number): Float32Array {
  const r = Math.ceil(sigma * 3);
  const kernel = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-((i - r) ** 2) / (2 * sigma * sigma)));
  const sum = kernel.reduce((a, b) => a + b, 0);
  const pass = (input: Float32Array, horizontal: boolean) => {
    const out = new Float32Array(w * h);
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        let acc = 0;
        for (let k = -r; k <= r; k++) {
          const ii = horizontal ? Math.min(w - 1, Math.max(0, i + k)) : i;
          const jj = horizontal ? j : Math.min(h - 1, Math.max(0, j + k));
          acc += input[jj * w + ii]! * kernel[k + r]!;
        }
        out[j * w + i] = acc / sum;
      }
    }
    return out;
  };
  return pass(pass(src, true), false);
}

/**
 * Marching squares for one level. Every crossing lies on a grid edge, so edges
 * are the node ids: segments join exactly, with no coordinate matching.
 */
export function traceLevel(dem: Dem, level: number): { path: Pt[]; depression: boolean }[] {
  const { w, h, v, z, x0, y0 } = dem;
  const links = new Map<number, number[]>();
  const link = (a: number, b: number) => {
    (links.get(a) ?? links.set(a, []).get(a)!).push(b);
    (links.get(b) ?? links.set(b, []).get(b)!).push(a);
  };
  // Edge ids: 2n = the edge running right from sample n, 2n + 1 = the edge running down from it.
  for (let j = 0; j < h - 1; j++) {
    for (let i = 0; i < w - 1; i++) {
      const n = j * w + i;
      const tl = v[n]! >= level;
      const tr = v[n + 1]! >= level;
      const bl = v[n + w]! >= level;
      const br = v[n + w + 1]! >= level;
      const code = (tl ? 8 : 0) | (tr ? 4 : 0) | (br ? 2 : 0) | (bl ? 1 : 0);
      if (code === 0 || code === 15) continue;
      const top = 2 * n;
      const bottom = 2 * (n + w);
      const left = 2 * n + 1;
      const right = 2 * (n + 1) + 1;
      switch (code) {
        case 1: case 14: link(left, bottom); break;
        case 2: case 13: link(bottom, right); break;
        case 3: case 12: link(left, right); break;
        case 4: case 11: link(top, right); break;
        case 6: case 9: link(top, bottom); break;
        case 7: case 8: link(top, left); break;
        default: {
          // Saddle (5 or 10): the cell centre decides which corners connect.
          const centreHigh = (v[n]! + v[n + 1]! + v[n + w]! + v[n + w + 1]!) / 4 >= level;
          if ((code === 5) === centreHigh) { link(top, left); link(bottom, right); }
          else { link(top, right); link(left, bottom); }
        }
      }
    }
  }
  const where = dem.at ?? ((i: number, j: number): Pt => [pxToLon(x0 + i + 0.5, z), pxToLat(y0 + j + 0.5, z)]);
  const sample = (n: number): Pt => where(n % w, Math.floor(n / w));
  const point = (edge: number): Pt => {
    const n = edge >> 1;
    const m = edge & 1 ? n + w : n + 1;
    const t = (level - v[n]!) / (v[m]! - v[n]!);
    const i = (n % w) + (edge & 1 ? 0 : t);
    const j = Math.floor(n / w) + (edge & 1 ? t : 0);
    return where(i, j);
  };
  /** A closed loop is a depression when the sample just inside it is the low end of the edge it crosses. */
  const isDepression = (path: Pt[], edge: number) => {
    const n = edge >> 1;
    const m = edge & 1 ? n + w : n + 1;
    const inner = pointInRing(sample(n), path) ? n : m;
    return v[inner]! < level;
  };
  const seen = new Set<number>();
  const walk = (start: number): { path: Pt[]; depression: boolean } => {
    const path: Pt[] = [point(start)];
    seen.add(start);
    let cur = start;
    for (;;) {
      const next = links.get(cur)!.find((e) => !seen.has(e));
      if (next === undefined) break;
      seen.add(next);
      path.push(point(next));
      cur = next;
    }
    // A loop comes back beside its start: close it.
    const closed = links.get(start)!.length === 2 && links.get(cur)!.includes(start) && path.length > 2;
    if (closed) path.push(path[0]!);
    return { path, depression: closed && isDepression(path, start) };
  };
  const out: { path: Pt[]; depression: boolean }[] = [];
  for (const [edge, nbrs] of links) if (nbrs.length === 1 && !seen.has(edge)) out.push(walk(edge));
  for (const edge of links.keys()) if (!seen.has(edge)) out.push(walk(edge));
  return out;
}
