/**
 * Dependency-free reader for OpenStreetMap extracts (.osm.pbf, as published per region by
 * download.geofabrik.de). Used by `osm:extract` (terrain) and `gaz build --pbf` (gazetteer), so
 * neither depends on the public Overpass servers.
 *
 * A .osm.pbf is a sequence of zlib-compressed protobuf blocks
 * (https://wiki.openstreetmap.org/wiki/PBF_Format). Nodes come before ways in a sorted extract, so one
 * pass per file is enough: keep the nodes in the box, then resolve the ways that use them.
 *
 * Not read: relations (so no multipolygon woods or lakes, no route relations), and extracts that store
 * nodes one by one rather than as DenseNodes (Geofabrik's do not).
 */
import { closeSync, openSync, readSync, statSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

export interface Box { west: number; south: number; east: number; north: number }
export type Tags = Record<string, string>;
export interface PbfNode { type: 'node'; id: number; lat: number; lon: number; tags: Tags }
export interface PbfWay { type: 'way'; id: number; tags: Tags; geometry: { lat: number; lon: number }[] }

export interface ReadOptions {
  /** A way is kept when at least one of its nodes lies in this box; a node when it lies in it. */
  box: Box;
  /** Degrees added round the box for way geometry, so a line crossing the edge is not cut at it. Points outside box + pad are dropped. */
  pad?: number;
  /** Which tagged nodes to return. Omit to return none. */
  node?: (tags: Tags) => boolean;
  /** Which ways to return. */
  way: (id: number, tags: Tags) => boolean;
  /** A second test on a way `way` let through, once its geometry is known (a way kept only near a route). */
  keep?: (way: PbfWay) => boolean;
  /** Progress, one line per file. */
  log?: (line: string) => void;
}

/** Reads fields of one protobuf message. Varints come back as numbers (exact below 2^53, which OSM ids are). */
class Reader {
  pos: number;
  constructor(readonly buf: Buffer, start = 0, readonly end = buf.length) { this.pos = start; }
  more(): boolean { return this.pos < this.end; }
  varint(): number {
    let result = 0;
    let scale = 1;
    for (;;) {
      const b = this.buf[this.pos++]!;
      result += (b & 0x7f) * scale;
      if (b < 0x80) return result;
      scale *= 128;
    }
  }
  /** Zigzag-decoded signed varint. */
  svarint(): number {
    const n = this.varint();
    return n % 2 === 0 ? n / 2 : -(n + 1) / 2;
  }
  /** Next field as [field number, wire type]. */
  tag(): [number, number] {
    const t = this.varint();
    return [Math.floor(t / 8), t % 8];
  }
  /** A length-delimited field as a sub-reader over the same buffer. */
  sub(): Reader {
    const len = this.varint();
    const r = new Reader(this.buf, this.pos, this.pos + len);
    this.pos += len;
    return r;
  }
  text(): string {
    const s = this.sub();
    return s.buf.toString('utf8', s.pos, s.end);
  }
  skip(wire: number): void {
    if (wire === 0) this.varint();
    else if (wire === 1) this.pos += 8;
    else if (wire === 2) { const len = this.varint(); this.pos += len; } // not `pos += varint()`: that reads pos before the varint moves it
    else if (wire === 5) this.pos += 4;
    else throw new Error(`unsupported protobuf wire type ${wire}`);
  }
}

/** Nodes kept from one file: parallel arrays, sorted by id (extracts are sorted), found by binary search. */
class NodeStore {
  ids = new Float64Array(1 << 20);
  lat = new Float64Array(1 << 20);
  lon = new Float64Array(1 << 20);
  n = 0;
  sorted = true;
  add(id: number, lat: number, lon: number): void {
    if (this.n === this.ids.length) {
      for (const k of ['ids', 'lat', 'lon'] as const) {
        const grown = new Float64Array(this.n * 2);
        grown.set(this[k]);
        this[k] = grown;
      }
    }
    if (this.n && id < this.ids[this.n - 1]!) this.sorted = false;
    this.ids[this.n] = id; this.lat[this.n] = lat; this.lon[this.n] = lon;
    this.n++;
  }
  find(id: number): number {
    let lo = 0;
    let hi = this.n - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const v = this.ids[mid]!;
      if (v === id) return mid;
      if (v < id) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
  }
}

const r7 = (n: number) => Number(n.toFixed(7));
const inside = (b: Box, lat: number, lon: number) => lon >= b.west && lon <= b.east && lat >= b.south && lat <= b.north;

/** Reads the extracts in turn; an object in two of them (a way on a regional border) is returned once. */
export function readPbf(files: string[], opts: ReadOptions): { nodes: PbfNode[]; ways: PbfWay[] } {
  const pad = opts.pad ?? 0;
  const outer: Box = { west: opts.box.west - pad, east: opts.box.east + pad, south: opts.box.south - pad, north: opts.box.north + pad };
  const nodes = new Map<number, PbfNode>();
  const ways = new Map<number, PbfWay>();

  function readDense(dense: Reader, store: NodeStore, strings: string[], granularity: number, latOffset: number, lonOffset: number): void {
    let ids: Reader | undefined;
    let lats: Reader | undefined;
    let lons: Reader | undefined;
    let kv: Reader | undefined;
    while (dense.more()) {
      const [field, wire] = dense.tag();
      if (field === 1 && wire === 2) ids = dense.sub();
      else if (field === 8 && wire === 2) lats = dense.sub();
      else if (field === 9 && wire === 2) lons = dense.sub();
      else if (field === 10 && wire === 2) kv = dense.sub();
      else dense.skip(wire);
    }
    if (!ids || !lats || !lons) return;
    let id = 0;
    let lat = 0;
    let lon = 0;
    const pairs: number[] = [];
    while (ids.more()) {
      id += ids.svarint(); lat += lats.svarint(); lon += lons.svarint();
      // keys_vals: (key, value)* then 0, for each node in turn; absent when no node of the block has tags.
      pairs.length = 0;
      if (kv?.more()) for (let k = kv.varint(); k !== 0; k = kv.varint()) pairs.push(k, kv.varint());
      const la = 1e-9 * (latOffset + granularity * lat);
      const lo = 1e-9 * (lonOffset + granularity * lon);
      if (!inside(outer, la, lo)) continue;
      store.add(id, la, lo);
      if (!opts.node || !pairs.length || nodes.has(id) || !inside(opts.box, la, lo)) continue;
      const tags: Tags = {};
      for (let i = 0; i < pairs.length; i += 2) tags[strings[pairs[i]!]!] = strings[pairs[i + 1]!]!;
      if (opts.node(tags)) nodes.set(id, { type: 'node', id, lat: r7(la), lon: r7(lo), tags });
    }
  }

  function readWay(way: Reader, store: NodeStore, strings: string[]): void {
    let id = 0;
    let keys: Reader | undefined;
    let vals: Reader | undefined;
    let refs: Reader | undefined;
    while (way.more()) {
      const [field, wire] = way.tag();
      if (field === 1 && wire === 0) id = way.varint();
      else if (field === 2 && wire === 2) keys = way.sub();
      else if (field === 3 && wire === 2) vals = way.sub();
      else if (field === 8 && wire === 2) refs = way.sub();
      else way.skip(wire);
    }
    if (!refs || ways.has(id)) return;
    const tags: Tags = {};
    if (keys && vals) while (keys.more()) tags[strings[keys.varint()]!] = strings[vals.varint()]!;
    if (!opts.way(id, tags)) return;
    const geometry: { lat: number; lon: number }[] = [];
    let ref = 0;
    let touches = false;
    while (refs.more()) {
      ref += refs.svarint();
      const at = store.find(ref);
      if (at < 0) continue;
      const la = store.lat[at]!;
      const lo = store.lon[at]!;
      if (!touches && inside(opts.box, la, lo)) touches = true;
      geometry.push({ lat: r7(la), lon: r7(lo) });
    }
    if (!touches || geometry.length < 2) return;
    const w: PbfWay = { type: 'way', id, tags, geometry };
    if (!opts.keep || opts.keep(w)) ways.set(id, w);
  }

  function readBlock(data: Buffer, store: NodeStore): void {
    const block = new Reader(data);
    const strings: string[] = [];
    const groups: Reader[] = [];
    let granularity = 100;
    let latOffset = 0;
    let lonOffset = 0;
    while (block.more()) {
      const [field, wire] = block.tag();
      if (field === 1 && wire === 2) {
        const table = block.sub();
        while (table.more()) {
          const [f, w] = table.tag();
          if (f === 1 && w === 2) strings.push(table.text()); else table.skip(w);
        }
      } else if (field === 2 && wire === 2) groups.push(block.sub());
      else if (field === 17 && wire === 0) granularity = block.varint();
      else if (field === 19 && wire === 0) latOffset = block.varint();
      else if (field === 20 && wire === 0) lonOffset = block.varint();
      else block.skip(wire);
    }
    for (const group of groups) {
      while (group.more()) {
        const [field, wire] = group.tag();
        if (field === 2 && wire === 2) readDense(group.sub(), store, strings, granularity, latOffset, lonOffset);
        else if (field === 3 && wire === 2) readWay(group.sub(), store, strings);
        else if (field === 1 && wire === 2) throw new Error('this extract stores nodes one by one, not as DenseNodes: not supported');
        else group.skip(wire);
      }
    }
  }

  // File framing: [4-byte length][BlobHeader][Blob] ...
  for (const path of files) {
    const size = statSync(path).size;
    const fd = openSync(path, 'r');
    const store = new NodeStore();
    const read = (at: number, len: number): Buffer => {
      const buf = Buffer.allocUnsafe(len);
      if (readSync(fd, buf, 0, len, at) !== len) throw new Error(`${path}: short read at ${at}`);
      return buf;
    };
    let at = 0;
    let blocks = 0;
    const before = [nodes.size, ways.size] as const;
    try {
      while (at < size) {
        const headerLen = read(at, 4).readUInt32BE(0);
        const header = new Reader(read(at + 4, headerLen));
        let type = '';
        let dataSize = 0;
        while (header.more()) {
          const [field, wire] = header.tag();
          if (field === 1 && wire === 2) type = header.text();
          else if (field === 3 && wire === 0) dataSize = header.varint();
          else header.skip(wire);
        }
        const blobAt = at + 4 + headerLen;
        at = blobAt + dataSize;
        if (type !== 'OSMData') continue;
        const blob = new Reader(read(blobAt, dataSize));
        let data: Buffer | undefined;
        while (blob.more()) {
          const [field, wire] = blob.tag();
          if (field === 1 && wire === 2) { const s = blob.sub(); data = s.buf.subarray(s.pos, s.end); }
          else if (field === 3 && wire === 2) { const s = blob.sub(); data = inflateSync(s.buf.subarray(s.pos, s.end)); }
          else if (wire === 2 && field > 3) throw new Error(`${path}: a block is compressed with something other than zlib (field ${field})`);
          else blob.skip(wire);
        }
        if (!data) continue;
        readBlock(data, store);
        if (!store.sorted) throw new Error(`${path}: nodes are not sorted by id; sort the extract first`);
        blocks++;
      }
    } finally {
      closeSync(fd);
    }
    opts.log?.(`${path}: ${blocks} blocks, ${store.n.toLocaleString()} nodes in the box, ${(nodes.size - before[0]).toLocaleString()} places and ${(ways.size - before[1]).toLocaleString()} ways kept`);
  }
  return { nodes: [...nodes.values()], ways: [...ways.values()] };
}
