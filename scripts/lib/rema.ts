/**
 * Reads a window of the Reference Elevation Model of Antarctica mosaic (REMA v2, Polar Geospatial
 * Center; a BigTIFF of 32-bit floats, 512-pixel tiles, LZW with the floating-point predictor, on
 * EPSG:3031: WGS 84 / Antarctic Polar Stereographic, true scale at 71 S, the Greenwich meridian up)
 * and converts between that plane and longitude and latitude. Dependency-free: only what this one
 * file layout needs. The file is not in the repository (it is large): see scripts/polar/README.md.
 *
 * DEM(s) courtesy of the Polar Geospatial Center (Howat and others, 2022, Harvard Dataverse,
 * doi:10.7910/DVN/EBW8UC), whose terms ask for that acknowledgement.
 */
import { closeSync, openSync, readSync } from 'node:fs';

const A = 6378137;
const E = 0.0818191908426215;
const PHI_C = (71 * Math.PI) / 180;
const tOf = (phi: number) => Math.tan(Math.PI / 4 - phi / 2) / ((1 - E * Math.sin(phi)) / (1 + E * Math.sin(phi))) ** (E / 2);
const M_C = Math.cos(PHI_C) / Math.sqrt(1 - E * E * Math.sin(PHI_C) ** 2);
const T_C = tOf(PHI_C);

/** EPSG:3031 metres for a longitude and (south) latitude in degrees. */
export function toPolar(lon: number, lat: number): [number, number] {
  const rho = (A * M_C * tOf((-lat * Math.PI) / 180)) / T_C;
  const l = (lon * Math.PI) / 180;
  return [rho * Math.sin(l), rho * Math.cos(l)];
}

/** Longitude (0 to 360) and latitude in degrees for EPSG:3031 metres. */
export function fromPolar(x: number, y: number): [number, number] {
  const t = (Math.hypot(x, y) * T_C) / (A * M_C);
  const chi = Math.PI / 2 - 2 * Math.atan(t);
  const e2 = E * E;
  const phi = chi + (e2 / 2 + (5 * e2 ** 2) / 24 + e2 ** 3 / 12) * Math.sin(2 * chi) + ((7 * e2 ** 2) / 48 + (29 * e2 ** 3) / 240) * Math.sin(4 * chi) + ((7 * e2 ** 3) / 120) * Math.sin(6 * chi);
  const lon = (Math.atan2(x, y) * 180) / Math.PI;
  return [lon < 0 ? lon + 360 : lon, (-phi * 180) / Math.PI];
}

/** TIFF LZW (MSB first, early change), into `out`. */
function lzw(src: Buffer, out: Uint8Array): void {
  const prefix = new Int32Array(4096);
  const suffix = new Uint8Array(4096);
  const length = new Int32Array(4096);
  for (let i = 0; i < 256; i++) {
    prefix[i] = -1;
    suffix[i] = i;
    length[i] = 1;
  }
  let [next, width, bits, nbits, pos, o, prev] = [258, 9, 0, 0, 0, 0, -1];
  for (;;) {
    while (nbits < width && pos < src.length) {
      bits = ((bits << 8) | src[pos++]!) >>> 0;
      nbits += 8;
    }
    if (nbits < width) break;
    const code = (bits >>> (nbits - width)) & ((1 << width) - 1);
    nbits -= width;
    bits &= nbits === 0 ? 0 : (1 << nbits) - 1;
    if (code === 257) break;
    if (code === 256) {
      next = 258;
      width = 9;
      prev = -1;
      continue;
    }
    let len: number;
    if (prev === -1) {
      out[o] = code;
      len = 1;
    } else if (code < next) {
      len = length[code]!;
      for (let c = code, k = o + len - 1; c !== -1; c = prefix[c]!, k--) out[k] = suffix[c]!;
      prefix[next] = prev;
      suffix[next] = out[o]!;
      length[next] = length[prev]! + 1;
      next++;
    } else {
      // The code being defined right now: the previous string plus its own first byte.
      len = length[prev]! + 1;
      for (let c = prev, k = o + len - 2; c !== -1; c = prefix[c]!, k--) out[k] = suffix[c]!;
      out[o + len - 1] = out[o]!;
      prefix[next] = prev;
      suffix[next] = out[o]!;
      length[next] = len;
      next++;
    }
    o += len;
    prev = code;
    if (next >= (1 << width) - 1 && width < 12) width++;
    if (o >= out.length) break;
  }
}

export interface PolarDem {
  /** EPSG:3031 metres of the top-left corner of sample (0, 0), and the size of a sample. */
  x0: number;
  y0: number;
  cell: number;
  w: number;
  h: number;
  /** Metres above the ellipsoid, row by row from the top; NaN where there is no data. */
  v: Float32Array;
}

/** The part of the mosaic inside `box` (EPSG:3031 metres). */
export function readRema(file: string, box: { x0: number; x1: number; y0: number; y1: number }): PolarDem {
  const fd = openSync(file, 'r');
  const read = (at: number, n: number) => {
    const b = Buffer.alloc(n);
    readSync(fd, b, 0, n, at);
    return b;
  };
  const head = read(0, 16);
  if (head.toString('ascii', 0, 2) !== 'II' || head.readUInt16LE(2) !== 43) throw new Error('expected a little-endian BigTIFF');
  const ifd = Number(head.readBigUInt64LE(8));
  const count = Number(read(ifd, 8).readBigUInt64LE(0));
  const entries = read(ifd + 8, count * 20);
  const tags = new Map<number, { type: number; n: number; raw: Buffer }>();
  const SIZE: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 12: 8, 16: 8 };
  for (let i = 0; i < count; i++) {
    const e = entries.subarray(i * 20, i * 20 + 20);
    const [tag, type, n] = [e.readUInt16LE(0), e.readUInt16LE(2), Number(e.readBigUInt64LE(4))];
    const bytes = n * (SIZE[type] ?? 1);
    tags.set(tag, { type, n, raw: bytes <= 8 ? e.subarray(12, 12 + bytes) : read(Number(e.readBigUInt64LE(12)), bytes) });
  }
  const nums = (tag: number): number[] => {
    const t = tags.get(tag);
    if (!t) throw new Error(`TIFF tag ${tag} missing`);
    return Array.from({ length: t.n }, (_, i) => (t.type === 3 ? t.raw.readUInt16LE(i * 2) : t.type === 4 ? t.raw.readUInt32LE(i * 4) : t.type === 12 ? t.raw.readDoubleLE(i * 8) : Number(t.raw.readBigUInt64LE(i * 8))));
  };
  const [W, H, tw, th] = [nums(256)[0]!, nums(257)[0]!, nums(322)[0]!, nums(323)[0]!];
  if (nums(259)[0] !== 5 || nums(317)[0] !== 3 || nums(258)[0] !== 32) throw new Error('expected 32-bit floats, LZW, floating-point predictor');
  const cell = nums(33550)[0]!;
  const tie = nums(33922);
  const [gx0, gy0] = [tie[3]!, tie[4]!];
  const [offsets, sizes] = [nums(324), nums(325)];

  const c0 = Math.max(0, Math.floor((box.x0 - gx0) / cell));
  const c1 = Math.min(W, Math.ceil((box.x1 - gx0) / cell));
  const r0 = Math.max(0, Math.floor((gy0 - box.y1) / cell));
  const r1 = Math.min(H, Math.ceil((gy0 - box.y0) / cell));
  const [w, h] = [c1 - c0, r1 - r0];
  const v = new Float32Array(w * h).fill(NaN);
  const across = Math.ceil(W / tw);
  const raw = new Uint8Array(tw * th * 4);
  const view = new DataView(new ArrayBuffer(4));
  for (let ty = Math.floor(r0 / th); ty * th < r1; ty++) {
    for (let tx = Math.floor(c0 / tw); tx * tw < c1; tx++) {
      const k = ty * across + tx;
      if (!sizes[k]) continue;
      raw.fill(0);
      lzw(read(offsets[k]!, sizes[k]!), raw);
      for (let j = 0; j < th; j++) {
        const row = ty * th + j;
        if (row < r0 || row >= r1) continue;
        const line = raw.subarray(j * tw * 4, (j + 1) * tw * 4);
        // The predictor: bytes differenced along the row, then the four bytes of each sample kept apart, high byte first.
        for (let i = 1; i < line.length; i++) line[i] = (line[i]! + line[i - 1]!) & 255;
        for (let i = 0; i < tw; i++) {
          const col = tx * tw + i;
          if (col < c0 || col >= c1) continue;
          view.setUint8(0, line[i]!);
          view.setUint8(1, line[tw + i]!);
          view.setUint8(2, line[2 * tw + i]!);
          view.setUint8(3, line[3 * tw + i]!);
          const f = view.getFloat32(0, false);
          v[(row - r0) * w + (col - c0)] = f <= -9000 ? NaN : f;
        }
      }
    }
  }
  closeSync(fd);
  return { x0: gx0 + c0 * cell, y0: gy0 - r0 * cell, cell, w, h, v };
}
