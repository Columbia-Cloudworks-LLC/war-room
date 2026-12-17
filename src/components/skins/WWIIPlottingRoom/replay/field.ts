import type { Allegiance, BombardWeight, ForceKind, GeoPoint, ReplayEvent, ReplayFate, ReplayWeapon, ReplayWork } from '../../../../types/briefing';
import type { ForceMoment, GasCloud, Pose, ReplayMoment, Scar, SquareHost, WorkMoment } from '../../../../lib/replay';
import { powder } from './powder';
import { drawRanks, perimeter, rankOpacity, type RankStyle } from './ranks';
import { rng } from '../seeded';
import { lineLength, nearestAlong, pointAlong, spots, type XY } from '../works';
import { EXPEDITION, detailed, drawBlizzard, drawDrift, drawExpedition, drawFrost, drawStruckCamp, drawSurface, drawTrack, expeditionCount, expeditionSlots, fallenAnimal, figureUnit } from './expedition';
import type { ReplaySound } from './sound';
import { formationLayout, road } from './formation';
import { riderPath, type cavalryRuns, type Ride, type Square } from './cavalry';

/**
 * The fighting, drawn on a canvas over the chart: every force as its men (or hulls, guns, aircraft),
 * who march in their ranks, close up, scatter when they break and lie where they fell; and the
 * powder smoke, shell bursts, tracer, flames and searchlights of whatever is happening this instant.
 * Trench warfare is drawn as such: men in a work line its trace or lie in its shell holes, and go
 * over the top in waves; a bombardment falls on ground and leaves it torn for good; gas hangs where
 * its shells fell; snow, rain, fog and mud lie over the scene they are reported for.
 * A landing from the sea is drawn as such: the tide stands where the replay puts it between a shore's
 * low-water and high-water lines and covers what lies below it; landing craft run in abreast and
 * ground; amphibious tanks swim, and founder without trace; men come down under canopies and lie
 * scattered until they gather; gliders stay where they stopped; smoke lies where it was laid.
 * An expedition is drawn as such (`expedition.ts`): parties in harness, ponies, dogs and motors
 * with their sledges; tents pitched and drifted up; tracks and old camps on the snow; the surface
 * round a party; blizzard and drift streaming with the wind; frost on the glass when it is very cold.
 * Where a force stands and what state it is in comes from `momentAt`, so any shot can be jumped
 * to; only the ephemera (smoke, sparks, the men easing into their places) live here between frames.
 * Fact-free: it draws what the replay's events say and nothing else.
 */

import { drawBreach, type Breach } from './breach';

export interface FieldInput {
  breach?: {cue:Breach; gate:GeoPoint; forced:number; u:number};
  ranks?: RankStyle;
  standards?: Record<string,'france'|'britain'|'prussia'>;
  cavalry: ReturnType<typeof cavalryRuns>;
  elapsed: number;
  moment: ReplayMoment;
  at: (p: GeoPoint) => [number, number];
  kmToPx: (km: number) => number;
  w: number;
  h: number;
  /** Seconds since the last frame; 0 while paused. */
  dt: number;
  /** The men are put straight in their places (after a jump), not walked there. */
  snap: boolean;
  colors: Record<Allegiance, string> & { paper: string; lamp: string; sea?: string };
  /** The replay's tidal shores on the chart: low-water and high-water lines, running the same way. */
  shores?: { low: XY[]; high: XY[] }[];
  sound: ReplaySound | null;
  /** Where north points at the middle of the chart, in degrees clockwise from its top: 0 on a flat sheet. */
  north: number;
  /** The same anywhere on the chart (a polar sheet turns as it goes round the Pole). */
  northAt: (p: GeoPoint) => number;
  /** Fewer effects and no shake. */
  calm: boolean;
  /** Aircraft are heavy bombers flying high (a city bombed): long four-engined wings, and no shadow close under them. */
  high?: boolean;
  /** The most squares each force forms at any time in the replay: it is drawn with men enough for them from the start. */
  squaresMost?: Map<string, number>;
  /** For horse that at some time rides among squares: how many squares at most, so there are riders enough to fill the lanes. */
  lanesMost?: Map<string, number>;
}

/** Where a force was drawn, for the lettering laid over the canvas. */
export interface Drawn {
  x: number;
  y: number;
  /** Half its width and height on the chart, in px. */
  rx: number;
  ry: number;
}

interface Particle {
  kind: 'flash' | 'smoke' | 'tracer' | 'shell' | 'ring' | 'spark' | 'flame' | 'arrow' | 'clod' | 'gas';
  /** Chart position in km east and south of the anchor, so the camera can move under it. */
  x: number;
  y: number;
  /** Shells, tracers and arrows: where they end. */
  x1?: number;
  y1?: number;
  /** px per second. */
  vx: number;
  vy: number;
  r: number;
  grow: number;
  life: number;
  max: number;
  color: string;
  then?: 'burst' | 'splash' | 'hit' | 'shellfall' | 'gas';
  big?: number;
  /** A shell lobbed high (a trench mortar, a grenade): how far it is lifted off its straight track, in px. */
  lob?: number;
}

interface Body {
  n: number;
  /** Each man's place in the order of falling: 0 falls last. */
  rank: Float32Array;
  x: Float32Array;
  y: Float32Array;
  seed: Float32Array;
  placed: boolean;
}

const MAX_PARTICLES = 2400;
/** Men a square is drawn with: enough to read as a hollow oblong. */
const PER_SQUARE = 14;
/** Riders to a square, for horse among squares. */
const PER_LANE = 6;
const TAU = Math.PI * 2;

/** How many marks a force is drawn with: every man of a picket, a hundred or so for a corps. */
function markCount(kind: ForceKind, strength: number | undefined, counted: string | undefined): number {
  switch (kind) {
    case 'WARSHIP':
    case 'TRANSPORT':
      return Math.max(1, Math.min(14, Math.round(strength ?? 1)));
    case 'LANDING_CRAFT':
      return Math.max(1, Math.min(18, Math.round(strength ?? 6)));
    case 'GLIDERS':
      return Math.max(1, Math.min(24, Math.round(strength ?? 6)));
    case 'AIRCRAFT':
      // One to three aircraft are each drawn; a larger formation by a mark for every four or so.
      if (strength !== undefined && strength >= 1 && strength <= 3) return Math.round(strength);
      return Math.max(3, Math.min(12, Math.ceil((strength ?? 12) / 4)));
    case 'ARTILLERY':
      return Math.max(2, Math.min(14, counted === 'guns' && strength ? Math.ceil(strength / 6) : 4));
    case 'ARMOUR':
      return Math.max(3, Math.min(24, Math.ceil(Math.log2((strength ?? 30) + 1) * 2)));
    case 'CAVALRY':
      return Math.max(5, Math.min(90, Math.round(6 * Math.log2(1 + (strength ?? 90) / 12))));
    default:
      return Math.max(6, Math.min(150, Math.round(8 * Math.log2(1 + (strength ?? 200) / 12))));
  }
}

const SPACING: Record<ForceKind, number> = { INFANTRY: 3.6, CAVALRY: 5.2, ARTILLERY: 13, ARMOUR: 10, WARSHIP: 30, TRANSPORT: 30, AIRCRAFT: 20, PEOPLE: 4.6, ANIMALS: 5, LANDING_CRAFT: 15, GLIDERS: 24, SLEDGE_PARTY: 3, PONIES: 9, DOG_TEAM: 2, MOTOR_SLEDGE: 16 };
/** Fates that a party's member is not marked on the ground for: he goes on with the party. */
const AILMENTS = new Set<ReplayFate>(['INJURED', 'FROSTBITTEN', 'SICK', 'SNOW_BLIND']);
/** The way the snow streams when no source says where the wind blew from: a fixed quarter, claimed by nobody. */
const NO_BEARING: [number, number] = [0.94, 0.34];
/** Kinds that float. */
const AFLOAT = new Set<ForceKind>(['WARSHIP', 'TRANSPORT', 'LANDING_CRAFT']);
/** Works nobody is put into unless the data says so. */
const NO_SHELTER = new Set(['WIRE', 'BATTERY', 'POST', 'COMMUNICATION', 'OBSTACLES', 'MINEFIELD', 'INUNDATION', 'CASEMATE']);

/** The line of a work nearest a point on the chart: its path, or the nearest hedge of a net. */
function traceOf(work: ReplayWork, at: (p: GeoPoint) => [number, number], here: [number, number]): XY[] | undefined {
  if (work.path && work.path.length > 1) return work.path.map(at);
  if (!work.paths) return undefined;
  let best: XY[] | undefined;
  let bestD = Infinity;
  for (const line of work.paths) {
    if (line.length < 2) continue;
    const pts: XY[] = line.map(at);
    const st = pointAlong(pts, nearestAlong(pts, here));
    const d = Math.hypot(st.x - here[0], st.y - here[1]);
    if (d < bestD) [best, bestD] = [pts, d];
  }
  return best;
}

function scatter(layout: Layout, seeds: Float32Array, loose: number, mag: number): Layout {
  if (!loose) return layout;
  layout.dash = undefined;
  const { slots } = layout;
  for (let i = 0; i < seeds.length; i++) {
    const seed = seeds[i]!;
    const angle = seed * TAU * 3;
    // The same people peel away and close up when the replay is scrubbed.
    const p = Math.min(1, Math.max(0, (loose - seed * .22) / .78));
    const amount = p*p*(3-2*p) + Math.max(0, loose-1);
    const radius = (10 + (seed*71 % 1)*34) * amount * mag;
    slots[2*i] = slots[2*i]! * (1 + amount*.8) + Math.cos(angle)*radius;
    slots[2*i+1] = slots[2*i+1]! * (1 + amount*.8) + Math.sin(angle)*radius;
    layout.rx = Math.max(layout.rx, Math.abs(slots[2*i]!) + 6);
    layout.ry = Math.max(layout.ry, Math.abs(slots[2*i+1]!) + 6);
  }
  return layout;
}

interface Layout {
  angles?: Float32Array;
  cx: number;
  cy: number;
  /** Unit vector the force faces along, on the chart. */
  fx: number;
  fy: number;
  /** Offsets from the centre in px, two numbers a man. */
  slots: Float32Array;
  rx: number;
  ry: number;
  /**
   * A long line with few marks: each mark is drawn as a stretch of the line this many px long,
   * along (dx, dy), so a line of battle reads as a line and not as a row of dots.
   */
  dash?: { len: number; dx: number; dy: number };
  /** In a work: each man's own stretch of the trace runs this way (two numbers a man), and he is drawn head down. */
  tan?: Float32Array;
  covered?: boolean;
}

/** Shell bursts a second, by the weight of a bombardment. */
const FALL_RATE: Record<BombardWeight, number> = { HARASSING: 1.5, HEAVY: 5, DRUMFIRE: 14 };
/** Shell holes to a given area of chart, by what tore it. */
const HOLE_DENSITY: Record<Scar['weight'], number> = { FIRE: 0.4, HARASSING: 0.3, HEAVY: 0.75, DRUMFIRE: 1.2 };

export class Field {
  private bodies = new Map<string, Body>();
  private particles: Particle[] = [];
  private emit = new Map<string, number>();
  private once = new Set<string>();
  private shake = 0;
  private clock = 0;
  /** Chart px of the anchor, and px to a km, this frame. */
  private ox = 0;
  private oy = 0;
  private unit = 1;
  private drawn = new Map<string, Drawn>();

  /** Forget the smoke and the sparks (the replay jumped). */
  clear(): void {
    this.particles = [];
    this.emit.clear();
    this.once.clear();
    this.shake = 0;
    for (const b of this.bodies.values()) b.placed = false;
  }

  private body(f: ForceMoment, squaresMost = 0, lanesMost = 0): Body {
    let b = this.bodies.get(f.force.forceId);
    const marks = EXPEDITION.has(f.force.kind) ? expeditionCount(f.force.kind, f.force.strength, f.force.counted, f.force.members?.length ?? 0) : markCount(f.force.kind, f.force.strength, f.force.counted);
    // A force that will stand in squares has men enough to draw every one of them hollow.
    const n = f.pose.arrangement && !f.squares ? f.pose.arrangement.track.marks
      : Math.max(marks, squaresMost * PER_SQUARE, Math.min(160, lanesMost * PER_LANE));
    if (!b || b.n !== n) {
      const rand = rng(`men:${f.force.forceId}`);
      const order = Array.from({ length: n }, (_, i) => i);
      // Ships go down from the rear of the column; men fall anywhere in the ranks.
      if (f.force.kind !== 'WARSHIP' && f.force.kind !== 'TRANSPORT')
        for (let i = n - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [order[i], order[j]] = [order[j]!, order[i]!];
        }
      const rank = new Float32Array(n);
      order.forEach((slot, place) => (rank[slot] = (place + 0.5) / n));
      const seed = new Float32Array(n);
      for (let i = 0; i < n; i++) seed[i] = rand();
      b = { n, rank, x: new Float32Array(n), y: new Float32Array(n), seed, placed: false };
      this.bodies.set(f.force.forceId, b);
    }
    return b;
  }

  /** Where each man of a force stands, for a pose: in line along its front, in column on the march, or in a mass. */
  private layout(f: ForceMoment, pose: Pose, body: Body, input: FieldInput, towards: [number, number] | undefined, loose: number, column: boolean, cover?: WorkMoment, fallen?: { squares?: ForceMoment['squares']; amid?: SquareHost[] }): Layout {
    const { at, kmToPx } = input;
    const kind = f.force.kind;
    const n = body.n;
    // The fallen lie as they stood when they fell; the living as they stand now.
    const squares = fallen ? fallen.squares : f.squares;
    if (squares && kind === 'INFANTRY' && loose === 0) return this.inSquares(f.force.forceId, pose, squares.count, body, input, towards);
    const walls = !fallen && !loose && input.ranks && perimeter(f,input.ranks);
    if (walls && walls.length) {
      const [cx,cy]=at(pose.position);
      const slots=new Float32Array(n*2);
      const m=kmToPx(.001);
      let rx=0,ry=0;
      for(let i=0;i<n;i++){
        const t=i*walls.length/n;
        const [x,y,u,v]=walls[Math.floor(t)]!;
        const p=t%1;
        const dx=(x+(u-x)*p)*m, dy=(y+(v-y)*p)*m;
        slots[2*i]=dx;
        slots[2*i+1]=dy;
        rx=Math.max(rx,Math.abs(dx));
        ry=Math.max(ry,Math.abs(dy));
      }
      return {cx,cy,slots,fx:0,fy:1,rx:rx+4,ry:ry+4,covered:true};
    }
    const spread = f.scatterKm && kind !== 'GLIDERS' && !AFLOAT.has(kind) && kind !== 'AIRCRAFT' ? kmToPx(f.scatterKm) : 0;
    if (spread > 4 && loose === 0) {
      // Not gathered: each where he came down, or came ashore.
      const [cx, cy] = at(pose.position);
      const sp = spots(`scatter:${f.force.forceId}`, n);
      const slots = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) {
        slots[i * 2] = sp[i * 4]! * spread;
        slots[i * 2 + 1] = sp[i * 4 + 1]! * spread;
      }
      const [tx, ty] = towards ? [towards[0] - cx, towards[1] - cy] : [0, -1];
      const tl = Math.hypot(tx, ty) || 1;
      return { cx, cy, fx: tx / tl, fy: ty / tl, slots, rx: Math.min(spread, 70) + 6, ry: Math.min(spread, 70) + 6, covered: true };
    }
    if (cover && loose === 0 && (kind === 'INFANTRY' || kind === 'PEOPLE' || kind === 'CAVALRY')) return this.inCover(f, pose, body, input, towards, cover);
    // Close in, a man is drawn larger and the ranks open out with him.
    const mag = Math.max(1, Math.min(1.8, kmToPx(0.01) / 3.2));
    const gap = SPACING[kind] * (AFLOAT.has(kind) || kind === 'GLIDERS' ? 1 : mag);
    if (pose.arrangement) {
      const layout = formationLayout(pose, pose.arrangement, body.seed, gap, input);
      return scatter(layout, body.seed, loose, mag);
    }
    const slots = new Float32Array(n * 2);
    let [cx, cy] = at(pose.position);
    // A compass bearing, turned by where north points on the sheet here.
    const h = ((pose.headingDeg + input.northAt(pose.position)) * Math.PI) / 180;
    let [fx, fy] = [Math.sin(h), -Math.cos(h)];
    if (EXPEDITION.has(kind)) {
      const lay = expeditionSlots(kind, n, this.visible(f, n, input), figureUnit(kmToPx), fx, fy, f.pace, !!f.camped && f.status === 'FORMED');
      return { cx, cy, fx, fy, slots: lay.slots, rx: lay.rx, ry: lay.ry };
    }
    let [rx, ry] = [8, 8];
    let dash: Layout['dash'];
    const ship = kind === 'WARSHIP' || kind === 'TRANSPORT';
    const path = pose.route && pose.route.length > 2 && !pose.front
      ? road(pose.route.map(at), pose.leg ?? 0, cx, cy, h) : undefined;
    if (path && !column && !ship) {
      const angle = path(0, gap * 3)[2];
      [fx, fy] = [Math.sin(angle), -Math.cos(angle)];
    }

    if (kind === 'LANDING_CRAFT') {
      // A wave: abreast, bows to the beach; along its front when it has one.
      const len = craftLength(kmToPx);
      let [dx, dy] = [-fy, fx];
      let width = (n - 1) * Math.max(gap, len * 0.95);
      if (pose.front) {
        const [ax, ay] = at(pose.front[0]);
        const [bx, by] = at(pose.front[1]);
        [cx, cy] = [(ax + bx) / 2, (ay + by) / 2];
        const l = Math.hypot(bx - ax, by - ay);
        if (l > 0.5) {
          [dx, dy] = [(bx - ax) / l, (by - ay) / l];
          // Bows the way it was going, square to the line.
          const [hx, hy] = [fx, fy];
          [fx, fy] = dx * -hy + dy * hx >= 0 ? [dy, -dx] : [-dy, dx];
          if (fx * hx + fy * hy < 0) [fx, fy] = [-fx, -fy];
        }
        width = Math.max(l, Math.min(width, (n - 1) * len * 0.7));
      }
      for (let i = 0; i < n; i++) {
        const across = n > 1 ? (i / (n - 1) - 0.5) * width : 0;
        // Never a ruled line: each craft a little ahead of or astern of its neighbour.
        const back = (body.seed[i]! - 0.5) * len * 0.7;
        slots[i * 2] = dx * across - fx * back;
        slots[i * 2 + 1] = dy * across - fy * back;
      }
      [rx, ry] = [Math.abs(dx) * width * 0.5 + len, Math.abs(dy) * width * 0.5 + len];
    } else if (kind === 'GLIDERS') {
      if (column) {
        // In tow, in a stream.
        for (let i = 0; i < n; i++) {
          const back = i * gap * 1.1;
          const side = (i % 2 === 0 ? 1 : -1) * gap * 0.35;
          slots[i * 2] = -fx * back - fy * side;
          slots[i * 2 + 1] = -fy * back + fx * side;
        }
        [rx, ry] = [n * gap * 0.5 + 10, n * gap * 0.5 + 10];
      } else {
        // Down: each where it stopped, over the landing zone.
        const r = Math.max(Math.sqrt(n) * gap * 0.55, kmToPx(f.scatterKm ?? 0));
        const sp = spots(`gliders:${f.force.forceId}`, n);
        for (let i = 0; i < n; i++) {
          slots[i * 2] = sp[i * 4]! * r;
          slots[i * 2 + 1] = sp[i * 4 + 1]! * r;
        }
        [rx, ry] = [Math.min(r, 80) + 10, Math.min(r, 80) + 10];
      }
    } else if (pose.front && !ship && kind !== 'AIRCRAFT') {
      const [ax, ay] = at(pose.front[0]);
      const [bx, by] = at(pose.front[1]);
      [cx, cy] = [(ax + bx) / 2, (ay + by) / 2];
      const len = Math.hypot(bx - ax, by - ay);
      const [dx, dy] = len > 0.5 ? [(bx - ax) / len, (by - ay) / len] : [1, 0];
      // It faces the enemy when there is one to face, else the way it last moved.
      let [nx, ny] = [-dy, dx];
      const [tx, ty] = towards ? [towards[0] - cx, towards[1] - cy] : [fx, fy];
      if (nx * tx + ny * ty < 0) [nx, ny] = [-nx, -ny];
      [fx, fy] = [nx, ny];
      const width = Math.max(len, Math.min(n, 10) * gap);
      const perRank = Math.max(1, Math.min(n, Math.floor(width / gap)));
      const ranks = Math.ceil(n / perRank);
      const pitch = width / perRank;
      if (pitch > gap * 1.5) dash = { len: pitch * 0.84, dx, dy };
      for (let i = 0; i < n; i++) {
        const col = i % perRank;
        const row = Math.floor(i / perRank);
        const along = ((col + 0.5) / perRank - 0.5) * width;
        const back = row * gap * 0.95;
        slots[i * 2] = dx * along - nx * back;
        slots[i * 2 + 1] = dy * along - ny * back;
      }
      [rx, ry] = [Math.abs(dx) * width * 0.5 + Math.abs(nx) * ranks * gap + 6, Math.abs(dy) * width * 0.5 + Math.abs(ny) * ranks * gap + 6];
    } else if (ship) {
      // Line ahead: each hull astern of the next.
      const hull = hullLength(kmToPx);
      // Far out, a long column closes up so that it is still one body on the chart.
      const step = n > 1 ? Math.min(hull * 1.75, Math.max(hull * 0.55, 150 / (n - 1))) : 0;
      for (let i = 0; i < n; i++) {
        const back = (i - (n - 1) / 2) * step;
        slots[i * 2] = -fx * back;
        slots[i * 2 + 1] = -fy * back;
      }
      [rx, ry] = [(Math.abs(fx) * step * (n - 1)) / 2 + hull * 0.55, (Math.abs(fy) * step * (n - 1)) / 2 + hull * 0.55];
    } else if (kind === 'AIRCRAFT') {
      for (let i = 0; i < n; i++) {
        const wing = Math.ceil(i / 2);
        const side = i % 2 === 0 ? 1 : -1;
        slots[i * 2] = -fx * wing * gap * 0.8 + -fy * side * wing * gap * 0.7;
        slots[i * 2 + 1] = -fy * wing * gap * 0.8 + fx * side * wing * gap * 0.7;
      }
      [rx, ry] = [n * gap * 0.45 + 8, n * gap * 0.45 + 8];
    } else if (kind === 'ARTILLERY' || kind === 'ARMOUR') {
      // Guns stand abreast, across the way they face.
      const [tx, ty] = towards ? [towards[0] - cx, towards[1] - cy] : [fx, fy];
      const tl = Math.hypot(tx, ty) || 1;
      if (!column) [fx, fy] = [tx / tl, ty / tl];
      const perRank = column ? 1 : Math.min(n, 8);
      for (let i = 0; i < n; i++) {
        const col = i % perRank;
        const row = Math.floor(i / perRank);
        const across = (col - (Math.min(perRank, n - row * perRank) - 1) / 2) * gap;
        const back = row * gap;
        slots[i * 2] = -fy * across - fx * back;
        slots[i * 2 + 1] = fx * across - fy * back;
      }
      const half = (Math.max(perRank, Math.ceil(n / perRank)) * gap) / 2 + 8;
      [rx, ry] = [half, half];
    } else if (column) {
      // On the march: three abreast, the column trailing back along the road.
      const abreast = n > 40 ? 4 : 3;
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / abreast);
        const col = (i % abreast) - (Math.min(abreast, n - row * abreast) - 1) / 2;
        const across = col * gap;
        const back = (row - (Math.ceil(n / abreast) - 1) / 2) * gap;
        slots[i * 2] = -fy * across - fx * back;
        slots[i * 2 + 1] = fx * across - fy * back;
      }
      const half = Math.max(abreast, Math.ceil(n / abreast)) * gap / 2 + 8;
      [rx, ry] = [half, half];
    } else {
      // A mass: packed round its centre.
      const pack = gap * 0.56 * (kind === 'PEOPLE' || kind === 'ANIMALS' ? 1.25 : 1);
      for (let i = 0; i < n; i++) {
        const r = pack * Math.sqrt(i + 0.5);
        const a = i * 2.399963;
        slots[i * 2] = Math.cos(a) * r;
        slots[i * 2 + 1] = Math.sin(a) * r;
      }
      const half = pack * Math.sqrt(n) + 7;
      [rx, ry] = [half, half];
    }
    let angles: Float32Array | undefined;
    if (path && (ship || (column && kind !== 'AIRCRAFT' && kind !== 'LANDING_CRAFT'))) {
      angles = new Float32Array(n);
      rx = ry = 0;
      for (let i = 0; i < n; i++) {
        const x = slots[2*i]!, y = slots[2*i+1]!;
        const across = fx*y - fy*x;
        const [px, py, angle] = path(fx*x + fy*y, gap * (ship ? 1.5 : 4));
        angles[i] = angle - Math.PI / 2;
        slots[2*i] = px + Math.cos(angle)*across;
        slots[2*i+1] = py + Math.sin(angle)*across;
        rx = Math.max(rx, Math.abs(slots[2*i]!) + gap);
        ry = Math.max(ry, Math.abs(slots[2*i+1]!) + gap);
      }
    }
    // Dress the column during acceleration and release it as it stops.
    // Evaluating both shapes here also works on a paused frame or a seek.
    if (column && f.motion && !loose && !fallen && ['INFANTRY','CAVALRY','ANIMALS','PEOPLE'].includes(kind)) {
      const p = f.motion.progress;
      const t = Math.min(1, p / .15, (1-p) / .18);
      if (t < 1) {
        const rest = this.layout(f, pose, body, input, towards, 0, false);
        const blend = t*t*(3-2*t);
        for (let i=0; i<slots.length; i++) slots[i] = rest.slots[i]! * (1-blend) + slots[i]! * blend;
        rx = rest.rx * (1-blend) + rx * blend;
        ry = rest.ry * (1-blend) + ry * blend;
      }
    }
    return scatter({ cx, cy, fx, fy, slots, rx, ry, angles, dash }, body.seed, loose, mag);
  }

  /**
   * The squares of a force: oblongs set chequerwise in two lines along its front, the second line behind the
   * gaps of the first. Where each stands is a reconstruction; that they stood so, and how many, is the data's.
   */
  private squareRects(forceId: string, pose: Pose, count: number | undefined, input: FieldInput, towards?: [number, number]): { rects: { x: number; y: number }[]; ux: number; uy: number; nx: number; ny: number; w: number; d: number; pitch: number; back: number; cx: number; cy: number; half: number } {
    const { at, kmToPx } = input;
    const k = Math.max(1, count ?? Math.min(6, Math.round((this.bodies.get(forceId)?.n ?? 28) / PER_SQUARE)));
    const [k1, k2] = [Math.ceil(k / 2), Math.floor(k / 2)];
    let [cx, cy] = at(pose.position);
    const h = ((pose.headingDeg + input.northAt(pose.position)) * Math.PI) / 180;
    // Along the front, and square to it towards the enemy.
    let [ux, uy] = [Math.cos(h), Math.sin(h)];
    let len = kmToPx(0.09) * k1;
    if (pose.front) {
      const [ax, ay] = at(pose.front[0]);
      const [bx, by] = at(pose.front[1]);
      [cx, cy] = [(ax + bx) / 2, (ay + by) / 2];
      const l = Math.hypot(bx - ax, by - ay);
      if (l > 0.5) [ux, uy, len] = [(bx - ax) / l, (by - ay) / l, Math.max(l, kmToPx(0.05) * k1)];
    }
    let [nx, ny] = [-uy, ux];
    const [tx, ty] = towards ? [towards[0] - cx, towards[1] - cy] : [Math.sin(h), -Math.cos(h)];
    if (nx * tx + ny * ty < 0) [nx, ny] = [-nx, -ny];
    const pitch = len / k1;
    // An oblong: its front twice its flank, and lanes between it and its neighbours wider than itself.
    const w = pitch * 0.46;
    const d = w * 0.62;
    const back = pitch * 0.62;
    const rects: { x: number; y: number }[] = [];
    for (let j = 0; j < k1; j++) rects.push({ x: cx + ux * ((j + 0.5) / k1 - 0.5) * len, y: cy + uy * ((j + 0.5) / k1 - 0.5) * len });
    for (let j = 0; j < k2; j++) {
      // Behind the gaps of the first line; one square fewer than the first line sits behind its middle gaps.
      const along = ((j + 1 + (k1 - 1 - k2) / 2) / k1 - 0.5) * len;
      rects.push({ x: cx + ux * along - nx * back, y: cy + uy * along - ny * back });
    }
    return { rects, ux, uy, nx, ny, w, d, pitch, back, cx: cx - (k2 > 0 ? nx * back * 0.5 : 0), cy: cy - (k2 > 0 ? ny * back * 0.5 : 0), half: len / 2 };
  }

  /** Infantry in square: every man on the edge of his battalion's oblong, facing out. */
  private inSquares(forceId: string, pose: Pose, count: number | undefined, body: Body, input: FieldInput, towards: [number, number] | undefined): Layout {
    const g = this.squareRects(forceId, pose, count, input, towards);
    const n = body.n;
    const k = g.rects.length;
    const slots = new Float32Array(n * 2);
    const edge = 2 * (g.w + g.d);
    for (let i = 0; i < n; i++) {
      const r = g.rects[i % k]!;
      const q = Math.floor(i / k);
      const inSquare = Math.floor(n / k) + (i % k < n % k ? 1 : 0);
      // Round the oblong's edge, starting from a corner.
      let t = ((q + 0.5) / inSquare) * edge;
      let [a, b] = [0, 0];
      if (t < g.w) [a, b] = [t - g.w / 2, g.d / 2];
      else if ((t -= g.w) < g.d) [a, b] = [g.w / 2, g.d / 2 - t];
      else if ((t -= g.d) < g.w) [a, b] = [g.w / 2 - t, -g.d / 2];
      else [a, b] = [-g.w / 2, -g.d / 2 + (t - g.w)];
      slots[i * 2] = r.x + g.ux * a + g.nx * b - g.cx;
      slots[i * 2 + 1] = r.y + g.uy * a + g.ny * b - g.cy;
    }
    const [rx, ry] = [Math.abs(g.ux) * g.half + Math.abs(g.nx) * g.back + 8, Math.abs(g.uy) * g.half + Math.abs(g.ny) * g.back + 8];
    return { cx: g.cx, cy: g.cy, fx: g.nx, fy: g.ny, slots, rx, ry };
  }

  /** Keep each horse in its own file, from the mass at the start of the
   * charge to the same slot after withdrawal. Project afresh during a zoom. */
  private amongSquares(ride: Ride, body: Body, input: FieldInput, atTime: (i:number) => number): Layout {
    const origin = input.at(ride.from.position);
    const destination = input.at(ride.to.position);
    const squares: Square[] = ride.hosts.flatMap(host => {
      const g = this.squareRects(host.forceId, host.pose, host.count, input, origin);
      return g.rects.map((r,i) => ({ ...g, ...r, rear: i >= Math.ceil(g.rects.length/2) }));
    });
    const n = body.n;
    const mag = Math.max(1, Math.min(1.8, input.kmToPx(.01)/3.2));
    const gap = SPACING.CAVALRY*mag;
    const offsets = (pose: Pose) => {
      if (pose.arrangement) return formationLayout(pose,pose.arrangement,body.seed,gap,input).slots;
      const slots = new Float32Array(2*n);
      for (let i=0;i<n;i++) {
        const r = gap*.56*Math.sqrt(i+.5);
        slots[2*i] = r*Math.cos(i*2.399963);
        slots[2*i+1] = r*Math.sin(i*2.399963);
      }
      return slots;
    };
    const first = offsets(ride.from);
    const last = ride.to.arrangement || ride.from.arrangement ? offsets(ride.to) : first;
    // Split left to right, interleaving the two lines of squares. Sort by
    // the original file, never by the positions from the previous frame.
    const {ux,uy,nx,ny} = squares[0]!;
    const order = Array.from({length:n},(_,i)=>i);
    const lateral = (i:number) => first[2*i]!*ux+first[2*i+1]!*uy;
    order.sort((i,j) => lateral(i)-lateral(j) || i-j);
    const slots = new Float32Array(n*2), angles = new Float32Array(n);
    let cx=0, cy=0;
    const half = Math.ceil(squares.length/2);
    const lanes = squares.map((_,i) => i).sort((a,b) => a%half-b%half || a-b);
    // Inside each stream the nearest riders lead. This keeps the back
    // of the original group from overtaking the front as it fans out.
    const depth = (i:number) => first[2*i]!*nx+first[2*i+1]!*ny;
    const stream = (lane:number) => Math.ceil(lane*n/squares.length);
    for (let lane=0;lane<lanes.length;lane++) {
      const start = stream(lane);
      const group = order.slice(start,stream(lane+1)).sort((i,j) => depth(i)-depth(j) || i-j);
      order.splice(start,group.length,...group);
    }
    for (let j=0;j<n;j++) {
      const i = order[j]!;
      const lane = Math.floor(j*squares.length/n);
      const index = lanes[lane]!;
      const g = squares[index]!;
      const start = stream(lane);
      const count = stream(lane+1)-start;
      const file = (j-start+.5)/count;
      const from: XY = [origin[0]+first[2*i]!,origin[1]+first[2*i+1]!];
      const to: XY = [destination[0]+last[2*i]!,destination[1]+last[2*i+1]!];
      const path = riderPath(ride,g,from,to,file,body.seed[i]!);
      const t = atTime(i);
      const [x,y] = path(t);
      const a = path(t-.005), b = path(t+.005);
      angles[i] = Math.atan2(b[1]-a[1],b[0]-a[0]);
      slots[2*i]=x;
      slots[2*i+1]=y;
      cx+=x/n;
      cy+=y/n;
    }
    let rx=0,ry=0;
    for (let i=0;i<n;i++) {
      slots[2*i]=slots[2*i]!-cx;
      slots[2*i+1]=slots[2*i+1]!-cy;
      rx=Math.max(rx,Math.abs(slots[2*i]!));
      ry=Math.max(ry,Math.abs(slots[2*i+1]!));
    }
    return {cx,cy,slots,angles,fx:Math.cos(angles[0]!),fy:Math.sin(angles[0]!),rx:rx+6,ry:ry+6};
  }

  /** Men in a work: along the trace of a trench, shoulder to shoulder at the parapet, or scattered through the shell holes. */
  private inCover(f: ForceMoment, pose: Pose, body: Body, input: FieldInput, towards: [number, number] | undefined, cover: WorkMoment): Layout {
    const { at, kmToPx } = input;
    const n = body.n;
    const mag = Math.max(1, Math.min(1.8, kmToPx(0.01) / 3.2));
    const gap = SPACING.INFANTRY * mag * 0.8;
    const slots = new Float32Array(n * 2);
    const work = cover.work;
    const trace = traceOf(work, at, at(pose.position));
    if (trace) {
      const pts: XY[] = trace;
      const total = Math.max(1, lineLength(pts));
      let [t0, t1] = [0, 1];
      if (pose.front) {
        [t0, t1] = [nearestAlong(pts, at(pose.front[0])), nearestAlong(pts, at(pose.front[1]))];
        if (t0 > t1) [t0, t1] = [t1, t0];
      } else {
        const c = nearestAlong(pts, at(pose.position));
        const half = Math.min(0.5, (n * gap * 0.5) / total);
        [t0, t1] = [c - half, c + half];
      }
      // Never so short a stretch that the men stand on one another.
      const least = Math.min(1, (Math.min(n, 12) * gap * 0.7) / total);
      if (t1 - t0 < least) {
        const c = (t0 + t1) / 2;
        [t0, t1] = [c - least / 2, c + least / 2];
      }
      if (t0 < 0) [t0, t1] = [0, Math.min(1, t1 - t0)];
      if (t1 > 1) [t0, t1] = [Math.max(0, t0 - (t1 - 1)), 1];
      const len = (t1 - t0) * total;
      const perRank = Math.max(1, Math.min(n, Math.floor(len / (gap * 0.7))));
      const mid = pointAlong(pts, (t0 + t1) / 2);
      // The parapet faces the enemy.
      let [nx, ny] = [-mid.ty, mid.tx];
      if (towards && nx * (towards[0] - mid.x) + ny * (towards[1] - mid.y) < 0) [nx, ny] = [-nx, -ny];
      const side = nx * -mid.ty + ny * mid.tx >= 0 ? 1 : -1;
      const tan = new Float32Array(n * 2);
      let [x0, x1, y0, y1] = [0, 0, 0, 0];
      for (let i = 0; i < n; i++) {
        const col = i % perRank;
        const row = Math.floor(i / perRank);
        const st = pointAlong(pts, t0 + ((col + 0.5) / perRank) * (t1 - t0));
        // Second and third ranks are the supports, a little way behind.
        const back = row * gap * 0.9;
        const x = st.x - -st.ty * side * back - mid.x;
        const y = st.y - st.tx * side * back - mid.y;
        slots[i * 2] = x;
        slots[i * 2 + 1] = y;
        tan[i * 2] = st.tx;
        tan[i * 2 + 1] = st.ty;
        [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x), Math.min(y0, y), Math.max(y1, y)];
      }
      const pitch = len / perRank;
      return { cx: mid.x, cy: mid.y, fx: nx, fy: ny, slots, rx: Math.max(-x0, x1) + 6, ry: Math.max(-y0, y1) + 6, dash: pitch > gap * 1.5 ? { len: pitch * 0.84, dx: mid.tx, dy: mid.ty } : undefined, tan, covered: true };
    }
    // A fort, a strongpoint, a field of shell holes: each man to his hole.
    const centre = work.position ? at(work.position) : at(pose.position);
    const reach = Math.max(work.kind === 'CRATERS' || work.kind === 'RUINS' ? 12 : 7, kmToPx(work.radiusKm ?? (work.kind === 'CASEMATE' ? 0.03 : 0.1)));
    const own = at(pose.position);
    const within = Math.hypot(own[0] - centre[0], own[1] - centre[1]) < reach;
    const [cx, cy] = within ? own : centre;
    const r = Math.min(reach, Math.max(10, Math.sqrt(n) * gap * 0.75));
    const sp = spots(`men:${f.force.forceId}:${work.workId}`, n);
    for (let i = 0; i < n; i++) {
      slots[i * 2] = sp[i * 4]! * r;
      slots[i * 2 + 1] = sp[i * 4 + 1]! * r;
    }
    const [tx, ty] = towards ? [towards[0] - cx, towards[1] - cy] : [0, -1];
    const tl = Math.hypot(tx, ty) || 1;
    return { cx, cy, fx: tx / tl, fy: ty / tl, slots, rx: r + 6, ry: r + 6, covered: true };
  }

  /** How many of a party are still with it: fewer as some fall, and never one the roster says is gone. */
  private visible(f: ForceMoment, n: number, input: FieldInput): number {
    const standing = f.status === 'DESTROYED' || f.status === 'SUNK' || f.status === 'PERISHED' ? f.fraction * (1 - f.change) : f.fraction;
    const gone = input.moment.roster.filter((r) => r.forceId === f.force.forceId && r.gone).length;
    return Math.max(0, Math.min(Math.round(n * standing), n - gone));
  }

  /** The way the wind blows across the chart (downwind, unit vector), and whether a source gave its bearing. */
  private wind(input: FieldInput): { v: [number, number]; known: boolean; force: number } {
    const wnd = input.moment.elements?.wind;
    const force = wnd?.force ?? (input.moment.conditions.includes('BLIZZARD') ? 9 : input.moment.conditions.includes('DRIFT') ? 5 : 0);
    if (wnd?.fromDeg === undefined) return { v: NO_BEARING, known: false, force };
    const a = ((wnd.fromDeg + 180 + input.north) * Math.PI) / 180;
    return { v: [Math.sin(a), -Math.cos(a)], known: true, force };
  }

  /** The surface round each party on the march or in camp, close in: on ground that stays put as the camera moves. */
  private surface(ctx: CanvasRenderingContext2D, input: FieldInput, drawn: Map<string, Drawn>, u: number): void {
    const surface = input.moment.elements?.surface;
    if (!surface || surface === 'FIRM' || !detailed(u)) return;
    const R = 190;
    // Cells of a power-of-two size in metres, about 22 px across.
    const level = Math.round(Math.log2(Math.max(1, (22 / this.unit) * 1000)));
    const cellKm = 2 ** level / 1000;
    const s = cellKm * this.unit;
    const cells: { x: number; y: number; k: number; s: number; i: number; j: number }[] = [];
    const glare: { x: number; y: number; r: number }[] = [];
    const seen = new Set<string>();
    for (const f of input.moment.forces) {
      if (!EXPEDITION.has(f.force.kind) || f.status === 'OFF') continue;
      const d = drawn.get(f.force.forceId);
      if (!d || d.x < -R || d.x > input.w + R || d.y < -R || d.y > input.h + R) continue;
      glare.push({ x: d.x, y: d.y, r: R });
      const [kx, ky] = [this.wx(d.x), this.wy(d.y)];
      const reach = R / this.unit;
      for (let i = Math.floor((kx - reach) / cellKm); i <= Math.ceil((kx + reach) / cellKm) && cells.length < 900; i++)
        for (let j = Math.floor((ky - reach) / cellKm); j <= Math.ceil((ky + reach) / cellKm) && cells.length < 900; j++) {
          const key = `${i},${j}`;
          if (seen.has(key)) continue;
          const [x, y] = [this.sx((i + 0.5) * cellKm), this.sy((j + 0.5) * cellKm)];
          const dist = Math.hypot(x - d.x, y - d.y);
          if (dist > R) continue;
          seen.add(key);
          cells.push({ x, y, k: (1 - dist / R) ** 1.2, s, i: i + level * 7919, j: j - level * 104729 });
        }
    }
    const wnd = this.wind(input);
    drawSurface(ctx, surface, cells, u, wnd.known ? wnd.v : [0.86, -0.5], glare);
  }

  private add(p: Particle): void {
    if (this.particles.length < MAX_PARTICLES) this.particles.push(p);
  }
  private wx = (px: number) => (px - this.ox) / this.unit;
  private wy = (py: number) => (py - this.oy) / this.unit;
  private sx = (x: number) => x * this.unit + this.ox;
  private sy = (y: number) => y * this.unit + this.oy;

  private flash(x: number, y: number, r: number, life = 0.09, color = '#fff2c4'): void {
    this.add({ kind: 'flash', x: this.wx(x), y: this.wy(y), vx: 0, vy: 0, r, grow: 0, life, max: life, color });
  }
  private smoke(x: number, y: number, r: number, life: number, shade = 200, vx = 5, vy = -5): void {
    this.add({ kind: 'smoke', x: this.wx(x), y: this.wy(y), vx: vx + (Math.random() - 0.5) * 6, vy: vy + (Math.random() - 0.5) * 5, r, grow: r * 0.9, life, max: life, color: String(shade) });
  }
  private burst(x: number, y: number, size: number, input: FieldInput, barrage = false): void {
    if (barrage && (x < -40 || x > input.w + 40 || y < -40 || y > input.h + 40)) {
      // Off the chart: heard, not seen.
      if (Math.random() < 0.3) input.sound?.shot('burst', 0.25 * size);
      return;
    }
    // Earth thrown up, falling back.
    for (let i = 0; i < (input.calm ? 2 : barrage ? 4 : 3); i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const v = 26 + Math.random() * 52 * size;
      this.add({ kind: 'clod', x: this.wx(x), y: this.wy(y), vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1 + Math.random() * 1.3 * size, grow: 0, life: 0.45 + Math.random() * 0.35, max: 0.8, color: '#2a241b' });
    }
    if (barrage) {
      // One of thousands: a flash, a puff, and no more shaking than the ground already has.
      this.flash(x, y, 6 * size, 0.11, '#ffd9a0');
      if (Math.random() < 0.6) this.smoke(x + (Math.random() - 0.5) * 6, y + (Math.random() - 0.5) * 6, 4.5 * size, 1.4 + Math.random() * 1.6, 88, 3, -6);
      this.shake = Math.min(3.2, this.shake + 0.5 * size);
      input.sound?.shot(size > 1.4 ? 'heavy' : 'burst', 0.3 + 0.25 * size);
      return;
    }
    this.flash(x, y, 9 * size, 0.14, '#ffd27a');
    this.add({ kind: 'ring', x: this.wx(x), y: this.wy(y), vx: 0, vy: 0, r: 3, grow: 46 * size, life: 0.4, max: 0.4, color: '255,224,170' });
    const bits = input.calm ? 3 : 7;
    for (let i = 0; i < bits; i++) {
      const a = Math.random() * TAU;
      const v = 30 + Math.random() * 70 * size;
      this.add({ kind: 'spark', x: this.wx(x), y: this.wy(y), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, r: 1.3, grow: 0, life: 0.35 + Math.random() * 0.3, max: 0.6, color: '#c9b48a' });
    }
    for (let i = 0; i < (input.calm ? 1 : 3); i++) this.smoke(x + (Math.random() - 0.5) * 8, y + (Math.random() - 0.5) * 8, 5 * size, 1.6 + Math.random() * 1.4, 95, 4, -7);
    this.shake = Math.min(7, this.shake + 2.2 * size);
    input.sound?.shot('burst', 0.5 * size);
  }
  /** A gas shell: a dull pop and a low puff that spreads and lies. */
  private gasPop(x: number, y: number, input: FieldInput): void {
    if (x < -40 || x > input.w + 40 || y < -40 || y > input.h + 40) return;
    this.flash(x, y, 2.5, 0.08, '#e8e6b0');
    for (let i = 0; i < (input.calm ? 1 : 2); i++) this.add({ kind: 'gas', x: this.wx(x + (Math.random() - 0.5) * 6), y: this.wy(y + (Math.random() - 0.5) * 6), vx: 3 + (Math.random() - 0.5) * 5, vy: (Math.random() - 0.5) * 3, r: 3, grow: 7, life: 2.6 + Math.random() * 2, max: 4.6, color: '186,196,92' });
    input.sound?.shot('gaspop', 0.5);
  }

  /** Where a bombardment is falling at this instant: a sampler of points on the chart, and how far the fall reaches. */
  private fallOf(e: ReplayEvent, p: number, input: FieldInput): (() => [number, number]) | undefined {
    const { at, kmToPx } = input;
    const base = e.at ?? (e.front ? { lat: (e.front[0].lat + e.front[1].lat) / 2, lon: (e.front[0].lon + e.front[1].lon) / 2 } : undefined);
    if (!base) return undefined;
    const [bx, by] = at(base);
    const [ox, oy] = e.to ? [(at(e.to)[0] - bx) * p, (at(e.to)[1] - by) * p] : [0, 0];
    const r = kmToPx(e.radiusKm ?? 0.4);
    if (e.front) {
      const [a, b] = [at(e.front[0]), at(e.front[1])];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const [nx, ny] = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
      return () => {
        const [u, v] = [Math.random(), (Math.random() + Math.random() - 1) * r];
        return [a[0] + (b[0] - a[0]) * u + nx * v + ox, a[1] + (b[1] - a[1]) * u + ny * v + oy];
      };
    }
    return () => {
      const [ang, d] = [Math.random() * TAU, Math.sqrt(Math.random()) * r];
      return [bx + Math.cos(ang) * d + ox, by + Math.sin(ang) * d + oy];
    };
  }

  /** The ground a bombardment has torn: its shell holes, as many as have fallen so far, and the churned earth under them. */
  private scar(ctx: CanvasRenderingContext2D, sc: Scar, input: FieldInput): void {
    const { at, kmToPx, w, h } = input;
    const base = sc.at ?? (sc.front ? { lat: (sc.front[0].lat + sc.front[1].lat) / 2, lon: (sc.front[0].lon + sc.front[1].lon) / 2 } : undefined);
    if (!base || sc.p <= 0) return;
    const [bx, by] = at(base);
    const [dx, dy] = sc.to ? [at(sc.to)[0] - bx, at(sc.to)[1] - by] : [0, 0];
    const r = Math.max(3, kmToPx(sc.radiusKm));
    const [a, b] = sc.front ? [at(sc.front[0]), at(sc.front[1])] : [[bx, by] as [number, number], [bx, by] as [number, number]];
    const reach = r + 8;
    if (Math.max(a[0], b[0], a[0] + dx, b[0] + dx) < -reach || Math.min(a[0], b[0], a[0] + dx, b[0] + dx) > w + reach || Math.max(a[1], b[1], a[1] + dy, b[1] + dy) < -reach || Math.min(a[1], b[1], a[1] + dy, b[1] + dy) > h + reach) return;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const crept = Math.hypot(dx, dy);
    const [nx, ny] = len > 0 ? [-(b[1] - a[1]) / len, (b[0] - a[0]) / len] : [0, 0];
    const area = sc.front ? (len + r) * (2 * r + crept) : Math.PI * r * r + 2 * r * crept;
    // Enough holes to stipple the ground from far off, and never more than the ground could hold close in.
    const perKm2 = sc.weight === 'DRUMFIRE' ? 420 : sc.weight === 'HEAVY' ? 240 : sc.weight === 'HARASSING' ? 90 : 60;
    const km2 = area / Math.max(1, kmToPx(1) * kmToPx(1));
    const n = Math.max(3, Math.min(sc.weight === 'FIRE' ? 16 : 300, Math.round((HOLE_DENSITY[sc.weight] * area) / 64), Math.ceil(perKm2 * km2)));
    const sp = spots(sc.key, n);
    const hole = Math.max(1, Math.min(4.2, kmToPx(sc.heavy ? 0.02 : 0.011)));
    if (sc.weight === 'DRUMFIRE' || sc.weight === 'HEAVY') {
      // So many that the ground between them is gone too.
      ctx.globalAlpha = (sc.weight === 'DRUMFIRE' ? 0.3 : 0.15) * Math.min(1, sc.p * 1.5);
      ctx.strokeStyle = '#17130d';
      ctx.fillStyle = '#17130d';
      ctx.lineWidth = 2 * r;
      ctx.lineJoin = 'round';
      const k = Math.min(1, sc.p);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineTo(b[0] + dx * k, b[1] + dy * k);
      ctx.lineTo(a[0] + dx * k, a[1] + dy * k);
      ctx.closePath();
      ctx.stroke();
      if (crept > 0 && len > 0) ctx.fill();
    }
    ctx.globalAlpha = 0.66;
    ctx.fillStyle = '#0b0d0a';
    ctx.beginPath();
    const rims: number[] = [];
    for (let i = 0; i < n; i++) {
      const t = sp[i * 4 + 2]!;
      if (t > sc.p) continue;
      const [u, v] = [sp[i * 4]!, sp[i * 4 + 1]!];
      const x = (sc.front ? a[0] + (b[0] - a[0]) * (u * 0.5 + 0.5) + nx * v * r : bx + u * r) + dx * t;
      const y = (sc.front ? a[1] + (b[1] - a[1]) * (u * 0.5 + 0.5) + ny * v * r : by + v * r) + dy * t;
      const s = hole * (0.65 + sp[i * 4 + 3]! * 0.75);
      ctx.moveTo(x + s, y);
      ctx.ellipse(x, y, s, s * 0.8, 0, 0, TAU);
      if (s > 1.7) rims.push(x, y, s);
    }
    ctx.fill();
    if (rims.length) {
      // The lip of each hole catches the light.
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = '#d9cfae';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      for (let i = 0; i < rims.length; i += 3) {
        ctx.moveTo(rims[i]! - rims[i + 2]!, rims[i + 1]!);
        ctx.ellipse(rims[i]!, rims[i + 1]!, rims[i + 2]!, rims[i + 2]! * 0.8, 0, Math.PI, TAU);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /** Gas lying where its shells fell: low, slow, and going nowhere fast. */
  private cloud(ctx: CanvasRenderingContext2D, g: GasCloud, input: FieldInput): void {
    const { at, kmToPx, w, h } = input;
    const r = Math.max(10, kmToPx(g.radiusKm));
    const ends: [number, number][] = g.front ? [at(g.front[0]), at(g.front[1])] : [at(g.at), at(g.at)];
    const [a, b] = [ends[0]!, ends[1]!];
    if (Math.max(a[0], b[0]) < -r || Math.min(a[0], b[0]) > w + r || Math.max(a[1], b[1]) < -r || Math.min(a[1], b[1]) > h + r) return;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const blobs = Math.max(5, Math.min(16, Math.round(len / (r * 0.9)) + 5));
    const sp = spots(`gas:${g.key}`, blobs);
    const up = Math.min(1, g.p * 2.5);
    for (let i = 0; i < blobs; i++) {
      const k = blobs > 1 ? i / (blobs - 1) : 0.5;
      const drift = Math.sin(this.clock * 0.25 + i * 1.7) * r * 0.12;
      const x = a[0] + (b[0] - a[0]) * k + sp[i * 4]! * r * 0.5 + drift;
      const y = a[1] + (b[1] - a[1]) * k + sp[i * 4 + 1]! * r * 0.5 + Math.cos(this.clock * 0.19 + i) * r * 0.08;
      const br = r * (0.55 + sp[i * 4 + 3]! * 0.45);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, br);
      const tint = g.smoke ? '214,214,206' : '186,196,92';
      grad.addColorStop(0, `rgba(${tint},${(g.smoke ? 0.34 : 0.2) * up})`);
      grad.addColorStop(0.6, `rgba(${tint},${(g.smoke ? 0.2 : 0.12) * up})`);
      grad.addColorStop(1, `rgba(${tint},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, br, 0, TAU);
      ctx.fill();
    }
  }

  /**
   * The sea on a tidal shore: from the low-water line up to where the tide stands, laid over the
   * obstacles it has covered, with the wash of its edge. The flat it has not reached is drawn under
   * the works by the chart; this is only the water.
   */
  private water(ctx: CanvasRenderingContext2D, sh: { low: XY[]; high: XY[] }, tide: number, input: FieldInput): void {
    if (sh.low.length < 2 || sh.high.length < 2) return;
    const N = 40;
    const t = Math.min(1, Math.max(0, tide));
    const low: XY[] = [];
    const edge: XY[] = [];
    for (let i = 0; i <= N; i++) {
      const [a, b] = [pointAlong(sh.low, i / N), pointAlong(sh.high, i / N)];
      // The wash runs a little up the sand and back.
      const lap = input.calm || input.dt === 0 ? 0 : Math.sin(this.clock * 0.9 + i * 0.7) * 0.012;
      const k = Math.min(1, Math.max(0, t + lap));
      low.push([a.x, a.y]);
      edge.push([a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k]);
    }
    const xs = [...low, ...edge].map((p) => p[0]);
    const ys = [...low, ...edge].map((p) => p[1]);
    if (Math.max(...xs) < 0 || Math.min(...xs) > input.w || Math.max(...ys) < 0 || Math.min(...ys) > input.h) return;
    ctx.save();
    ctx.beginPath();
    low.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    for (let i = N; i >= 0; i--) ctx.lineTo(edge[i]![0], edge[i]![1]);
    ctx.closePath();
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = input.colors.sea || '#10232d';
    ctx.fill();
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = '#dcecf2';
    ctx.lineWidth = 1.3;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    edge.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.restore();
  }

  private splash(x: number, y: number, input: FieldInput): void {
    this.add({ kind: 'ring', x: this.wx(x), y: this.wy(y), vx: 0, vy: 0, r: 2, grow: 30, life: 0.9, max: 0.9, color: '226,240,246' });
    this.add({ kind: 'flash', x: this.wx(x), y: this.wy(y), vx: 0, vy: 0, r: 5, grow: 0, life: 0.5, max: 0.5, color: '#eaf6fb' });
    input.sound?.shot('splash', 0.6);
  }

  /** A random standing man of a force (or its centre), on the chart. */
  private someone(id: string, spread = 1): [number, number] {
    const d = this.drawn.get(id);
    const b = this.bodies.get(id);
    if (!d) return [0, 0];
    if (!b || b.n === 0) return [d.x, d.y];
    const i = Math.floor(Math.random() * b.n);
    return [d.x + b.x[i]! * spread, d.y + b.y[i]! * spread];
  }

  /** How many times an emitter fires this frame, at `rate` a second. */
  private fires(key: string, rate: number, dt: number): number {
    const acc = (this.emit.get(key) ?? Math.random()) + rate * dt;
    const n = Math.floor(acc);
    this.emit.set(key, acc - n);
    return n;
  }

  private fire(key: string, from: string, aim: () => [number, number], weapon: ReplayWeapon, strength: number, input: FieldInput): void {
    const { dt, sound, calm } = input;
    const k = calm ? 0.5 : 1;
    switch (weapon) {
      case 'MUSKETRY':
      case 'RIFLES': {
        const shots = this.fires(key, Math.min(34, 5 + strength * 0.5) * k, dt);
        for (let i = 0; i < shots; i++) {
          const [x, y] = this.someone(from);
          const [tx, ty] = aim();
          this.flash(x, y, 2.6);
          if (weapon === 'MUSKETRY' || Math.random() < 0.3) this.smoke(x, y, 2.2, 1.4 + Math.random() * 1.6, 205);
          if (Math.random() < 0.5) this.add({ kind: 'tracer', x: this.wx(x), y: this.wy(y), x1: this.wx(tx), y1: this.wy(ty), vx: 0, vy: 0, r: 0.7, grow: 0, life: 0.07, max: 0.07, color: '255,236,180' });
          if (Math.random() < 0.18) this.smoke(tx, ty, 1.6, 0.7, 120, 0, -3);
          sound?.shot('musket', 0.5 + Math.random() * 0.5);
        }
        break;
      }
      case 'MACHINE_GUNS': {
        const shots = this.fires(key, 26 * k, dt);
        for (let i = 0; i < shots; i++) {
          const [x, y] = this.someone(from);
          const [tx, ty] = aim();
          this.flash(x, y, 2.2, 0.05);
          this.add({ kind: 'shell', x: this.wx(x), y: this.wy(y), x1: this.wx(tx), y1: this.wy(ty), vx: 0, vy: 0, r: 0.9, grow: 0, life: 0.22, max: 0.22, color: '#ffe9a8' });
          sound?.shot('mg', 0.7);
        }
        break;
      }
      case 'ARTILLERY':
      case 'NAVAL_GUNS': {
        const naval = weapon === 'NAVAL_GUNS';
        const shots = this.fires(key, Math.min(3.2, 0.5 + strength * (naval ? 0.5 : 0.22)) * k, dt);
        for (let i = 0; i < shots; i++) {
          const [x, y] = this.someone(from);
          const [tx, ty] = aim();
          this.flash(x, y, naval ? 13 : 7, 0.12, '#ffe1a0');
          for (let j = 0; j < (naval ? 3 : 2); j++) this.smoke(x, y, naval ? 6 : 4.5, 2 + Math.random() * 1.5, naval ? 150 : 210, 6, -4);
          const flight = 0.55 + Math.random() * 0.35;
          const miss = naval ? Math.random() < 0.6 : false;
          const [mx, my] = miss ? [tx + (Math.random() - 0.5) * 46, ty + (Math.random() - 0.5) * 46] : [tx, ty];
          this.add({ kind: 'shell', x: this.wx(x), y: this.wy(y), x1: this.wx(mx), y1: this.wy(my), vx: 0, vy: 0, r: naval ? 1.8 : 1.4, grow: 0, life: flight, max: flight, color: '#fff0c8', then: naval ? (miss ? 'splash' : 'hit') : 'burst', big: naval ? 1.25 : 0.9 });
          sound?.shot(naval ? 'naval' : 'cannon', 0.6 + Math.random() * 0.4);
          if (naval) this.shake = Math.min(7, this.shake + 0.8);
        }
        break;
      }
      case 'HEAVY_ARTILLERY': {
        const shots = this.fires(key, Math.min(1.1, 0.35 + strength * 0.08) * k, dt);
        for (let i = 0; i < shots; i++) {
          const [x, y] = this.someone(from);
          const [tx, ty] = aim();
          this.flash(x, y, 15, 0.16, '#ffe1a0');
          for (let j = 0; j < 4; j++) this.smoke(x, y, 7, 2.6 + Math.random() * 1.6, 190, 6, -4);
          const flight = 0.9 + Math.random() * 0.4;
          this.add({ kind: 'shell', x: this.wx(x), y: this.wy(y), x1: this.wx(tx + (Math.random() - 0.5) * 22), y1: this.wy(ty + (Math.random() - 0.5) * 22), vx: 0, vy: 0, r: 2.1, grow: 0, life: flight, max: flight, color: '#fff0c8', then: 'burst', big: 2 });
          sound?.shot('heavy', 0.7 + Math.random() * 0.3);
          this.shake = Math.min(7, this.shake + 1.2);
        }
        break;
      }
      case 'MORTARS': {
        const shots = this.fires(key, Math.min(2.2, 0.6 + strength * 0.2) * k, dt);
        for (let i = 0; i < shots; i++) {
          const [x, y] = this.someone(from);
          const [tx, ty] = aim();
          this.flash(x, y, 5, 0.1, '#ffe1a0');
          this.smoke(x, y, 3.5, 1.6, 200, 2, -6);
          // Lobbed high and slow: it can be watched all the way down.
          const flight = 1.1 + Math.random() * 0.4;
          this.add({ kind: 'shell', x: this.wx(x), y: this.wy(y), x1: this.wx(tx + (Math.random() - 0.5) * 14), y1: this.wy(ty + (Math.random() - 0.5) * 14), vx: 0, vy: 0, r: 1.9, grow: 0, life: flight, max: flight, color: '#e8dcc0', then: 'burst', big: 1.5, lob: 46 });
          sound?.shot('mortar', 0.6 + Math.random() * 0.3);
        }
        break;
      }
      case 'GRENADES': {
        const shots = this.fires(key, Math.min(7, 2 + strength * 0.2) * k, dt);
        for (let i = 0; i < shots; i++) {
          const [x, y] = this.someone(from);
          const [tx, ty] = aim();
          // Thrown: no further than a man can throw, whatever the scale of the chart.
          const [dx, dy] = [tx - x, ty - y];
          const far = Math.hypot(dx, dy) || 1;
          const reach = Math.min(far, 34);
          const [ex, ey] = [x + (dx / far) * reach + (Math.random() - 0.5) * 8, y + (dy / far) * reach + (Math.random() - 0.5) * 8];
          const flight = 0.45 + Math.random() * 0.2;
          this.add({ kind: 'shell', x: this.wx(x), y: this.wy(y), x1: this.wx(ex), y1: this.wy(ey), vx: 0, vy: 0, r: 1, grow: 0, life: flight, max: flight, color: '#d8ceb0', then: 'burst', big: 0.42, lob: 9 });
        }
        break;
      }
      case 'FLAMETHROWERS': {
        const jets = this.fires(key, (calm ? 30 : 80) * Math.min(1, 0.4 + strength * 0.05), dt);
        for (let i = 0; i < jets; i++) {
          // A few projectors, not the whole body: the same men each time.
          const b = this.bodies.get(from);
          const d = this.drawn.get(from);
          if (!b || !d) break;
          const who = Math.floor(Math.random() * Math.min(b.n, 5)) * Math.max(1, Math.floor(b.n / 5));
          const [x, y] = [d.x + (b.x[who] ?? 0), d.y + (b.y[who] ?? 0)];
          const [tx, ty] = aim();
          const far = Math.hypot(tx - x, ty - y) || 1;
          const [ux, uy] = [(tx - x) / far, (ty - y) / far];
          const v = 85 + Math.random() * 50;
          const spread = (Math.random() - 0.5) * 0.32;
          const [c, sn] = [Math.cos(spread), Math.sin(spread)];
          this.add({ kind: 'flame', x: this.wx(x + ux * 3), y: this.wy(y + uy * 3), vx: (ux * c - uy * sn) * v, vy: (ux * sn + uy * c) * v, r: 1.6 + Math.random() * 1.2, grow: 9, life: 0.3 + Math.random() * 0.22, max: 0.5, color: '' });
          if (Math.random() < 0.12) this.smoke(x + ux * 30, y + uy * 30, 5, 2.2 + Math.random() * 1.4, 38, ux * 9, uy * 9 - 8);
        }
        sound?.shot('hiss', 0.8);
        break;
      }
      case 'GAS_SHELLS': {
        const shots = this.fires(key, 3 * k, dt);
        for (let i = 0; i < shots; i++) {
          const [tx, ty] = aim();
          this.gasPop(tx + (Math.random() - 0.5) * 26, ty + (Math.random() - 0.5) * 26, input);
        }
        break;
      }
      case 'BOMBS': {
        const shots = this.fires(key, 2.2 * k, dt);
        for (let i = 0; i < shots; i++) {
          const [tx, ty] = aim();
          this.burst(tx + (Math.random() - 0.5) * 22, ty + (Math.random() - 0.5) * 22, 1.2, input);
          if (Math.random() < 0.5) this.splash(tx + (Math.random() - 0.5) * 50, ty + (Math.random() - 0.5) * 50, input);
        }
        break;
      }
      case 'ROCKETS': {
        // A salvo: a rack emptied at once, every rocket on its own trail.
        const salvos = this.fires(key, 0.55 * k, dt);
        for (let i = 0; i < salvos; i++) {
          const count = calm ? 5 : 14;
          for (let j = 0; j < count; j++) {
            const [x, y] = this.someone(from);
            const [tx, ty] = aim();
            const flight = 0.8 + Math.random() * 0.5;
            this.smoke(x, y, 4, 2.2 + Math.random(), 215, 3, -3);
            this.add({ kind: 'shell', x: this.wx(x), y: this.wy(y), x1: this.wx(tx + (Math.random() - 0.5) * 70), y1: this.wy(ty + (Math.random() - 0.5) * 70), vx: 0, vy: 0, r: 1.5, grow: 0, life: flight, max: flight, color: '#ffb35a', then: 'shellfall', big: 1.1, lob: 34 });
          }
          this.flash(this.someone(from)[0], this.someone(from)[1], 12, 0.2, '#ffd27a');
          sound?.shot('whoosh', 1);
        }
        break;
      }
      case 'ARROWS':
      case 'SPEARS': {
        const shots = this.fires(key, Math.min(16, 3 + strength * 0.25) * k, dt);
        for (let i = 0; i < shots; i++) {
          const [x, y] = this.someone(from);
          const [tx, ty] = aim();
          const flight = weapon === 'ARROWS' ? 0.8 : 0.45;
          this.add({ kind: 'arrow', x: this.wx(x), y: this.wy(y), x1: this.wx(tx), y1: this.wy(ty), vx: 0, vy: 0, r: weapon === 'ARROWS' ? 5 : 7, grow: 0, life: flight, max: flight, color: '236,226,200' });
        }
        if (shots > 0) sound?.shot('whoosh', 0.6);
        break;
      }
      case 'TORPEDOES':
        if (!this.once.has(key)) {
          this.once.add(key);
          sound?.shot('torpedo');
        }
        break;
    }
  }

  /** What falls from the sky or hangs in the air over the scene: snow, rain, fog. Drawn from the clock alone, so a jump leaves no trace. */
  private sky(ctx: CanvasRenderingContext2D, input: FieldInput): void {
    const { moment, w, h, calm } = input;
    const c = moment.conditions;
    if (c.includes('OVERCAST')) {
      // Cloud shadow, sliding over the chart.
      for (let i = 0; i < 5; i++) {
        const x = ((hash(i, 21) * (w + 700) + this.clock * (9 + hash(i, 22) * 7)) % (w + 700)) - 350;
        const y = hash(i, 23) * h;
        const r = 220 + hash(i, 24) * 240;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(6,10,14,0.13)');
        g.addColorStop(1, 'rgba(6,10,14,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      }
    }
    if (c.includes('FOG')) {
      ctx.fillStyle = 'rgba(196,202,204,0.12)';
      ctx.fillRect(0, 0, w, h);
      // Banks of it, drifting.
      for (let i = 0; i < 6; i++) {
        const x = ((hash(i, 1) * (w + 500) + this.clock * (5 + hash(i, 2) * 6)) % (w + 500)) - 250;
        const y = hash(i, 3) * h;
        const r = 170 + hash(i, 4) * 190;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(206,212,214,0.15)');
        g.addColorStop(1, 'rgba(206,212,214,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      }
    }
    if (c.includes('SNOWFALL')) {
      const n = calm ? 60 : Math.round(Math.min(260, (w * h) / 4200));
      ctx.fillStyle = 'rgba(244,248,252,0.72)';
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const fall = 16 + hash(i, 5) * 22;
        const y = (hash(i, 6) * h + this.clock * fall) % h;
        const x = (hash(i, 7) * w + this.clock * 7 + Math.sin(this.clock * 0.9 + i) * 9 + w) % w;
        const r = 0.7 + hash(i, 8) * 1.1;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, TAU);
      }
      ctx.fill();
    }
    if (c.includes('BLACK_RAIN')) {
      // Black rain: heavy, slow, oily drops, darker than the ground they fall on, with a pale rim so they read on a dark chart.
      ctx.fillStyle = 'rgba(12,10,8,0.16)';
      ctx.fillRect(0, 0, w, h);
      const n = calm ? 45 : Math.round(Math.min(190, (w * h) / 6200));
      const drops = (stroke: string, width: number) => {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const fall = 190 + hash(i, 31) * 90;
          const y = (hash(i, 32) * h + this.clock * fall) % h;
          const x = (hash(i, 33) * w + this.clock * 18 + w * 4) % w;
          const len = 9 + hash(i, 34) * 7;
          ctx.moveTo(x, y);
          ctx.lineTo(x - 0.9, y - len);
        }
        ctx.stroke();
      };
      ctx.lineCap = 'round';
      drops('rgba(196,190,176,0.22)', 3.6);
      drops('rgba(14,12,10,0.92)', 2.2);
      // Where they strike: dark splashes that spread and fade.
      ctx.fillStyle = 'rgba(14,12,10,0.5)';
      ctx.beginPath();
      for (let i = 0; i < n / 2; i++) {
        const life = (this.clock * 0.9 + hash(i, 35)) % 1;
        const x = hash(i, 36) * w;
        const y = hash(i, 37) * h;
        const r = 1 + life * 3.2;
        ctx.moveTo(x + r, y);
        ctx.ellipse(x, y, r, r * 0.6, 0, 0, TAU);
      }
      ctx.fill();
      ctx.lineCap = 'butt';
    }
    if (c.includes('RAIN')) {
      const n = calm ? 50 : Math.round(Math.min(220, (w * h) / 5200));
      ctx.strokeStyle = 'rgba(200,214,226,0.34)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const fall = 420 + hash(i, 9) * 240;
        const y = (hash(i, 10) * h + this.clock * fall) % h;
        const x = (hash(i, 11) * w + this.clock * 70 + w * 4) % w;
        ctx.moveTo(x, y);
        ctx.lineTo(x - 2.4, y - 11);
      }
      ctx.stroke();
    }
  }

  /** Draws one frame and returns where each force stands (for its lettering) and how hard the chart is shaking. */
  draw(ctx: CanvasRenderingContext2D, input: FieldInput): { drawn: Map<string, Drawn>; shake: number } {
    const { moment, at, kmToPx, w, h, colors, sound, calm } = input;
    const dt = Math.min(0.1, input.dt);
    this.clock += dt;
    const anchor = moment.forces[0]?.force.position ?? moment.forces.find((f) => f.status !== 'OFF')?.pose.position ?? { lat: 0, lon: 0 };
    [this.ox, this.oy] = at(anchor);
    this.unit = Math.max(1e-6, kmToPx(1));
    /** Pixels to a figure unit, for the men, animals and sledges of an expedition. */
    const u = figureUnit(kmToPx);
    const dark = moment.light === 'NIGHT' ? 0.52 : moment.light === 'DUSK' ? 0.34 : 0;

    // Where each side's weight lies, so a line can face its enemy.
    const centre = (side: (a: Allegiance) => boolean): [number, number] | undefined => {
      const on = moment.forces.filter((f) => f.status === 'FORMED' && side(f.force.allegiance));
      if (on.length === 0) return undefined;
      const pts = on.map((f) => at(f.pose.position));
      return [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
    };
    const enemyOf = (a: Allegiance) => (a === 'ENEMY' ? centre((x) => x === 'FRIENDLY') : centre((x) => x === 'ENEMY'));

    const workById = new Map(moment.works.map((x) => [x.work.workId, x]));
    const rough = moment.conditions.includes('ROUGH_SEA');
    // Dug ground changes how everyone stands: nobody holds a line in the open in close order.
    const dug = moment.works.some((x) => x.built);
    // What each force is firing at this instant (from where things stood a frame ago), so that it faces it.
    const aims = new Map<string, [number, number]>();
    for (const a of moment.active) {
      const e = a.event;
      if (!e.force || (e.kind !== 'FIRE' && e.kind !== 'BOMBARD')) continue;
      const t = e.target ? this.drawn.get(e.target) : undefined;
      const place = e.at ?? (e.front ? { lat: (e.front[0].lat + e.front[1].lat) / 2, lon: (e.front[0].lon + e.front[1].lon) / 2 } : undefined);
      if (t) aims.set(e.force, [t.x, t.y]);
      else if (place) aims.set(e.force, at(place));
    }
    /** The work a halted force is drawn in: the one the data names, else one close enough that it would have been in it. */
    const shelter = (f: ForceMoment): WorkMoment | undefined => {
      if (f.cover) return workById.get(f.cover);
      if (!dug || f.pace || f.status !== 'FORMED' || f.force.kind !== 'INFANTRY' || f.scatterKm) return undefined;
      const here = at(f.pose.front ? { lat: (f.pose.front[0].lat + f.pose.front[1].lat) / 2, lon: (f.pose.front[0].lon + f.pose.front[1].lon) / 2 } : f.pose.position);
      const reach = kmToPx(0.3);
      let best: WorkMoment | undefined;
      let bestD = Infinity;
      for (const m of moment.works) {
        const k = m.work.kind;
        if (!m.built || NO_SHELTER.has(k)) continue;
        // Nobody drifts into the enemy's strongpoint for being near it.
        if ((k === 'STRONGPOINT' || k === 'FORT') && m.work.allegiance !== f.force.allegiance && m.work.allegiance !== 'NEUTRAL') continue;
        let d = Infinity;
        const pts = traceOf(m.work, at, here);
        if (pts) {
          const st = pointAlong(pts, nearestAlong(pts, here));
          d = Math.hypot(st.x - here[0], st.y - here[1]);
        } else if (m.work.position) {
          const c = at(m.work.position);
          d = Math.max(0, Math.hypot(c[0] - here[0], c[1] - here[1]) - kmToPx(m.work.radiusKm ?? 0));
        }
        // Its own side's work before the enemy's, at the same distance.
        if (m.work.allegiance !== f.force.allegiance) d += reach * 0.25;
        if (d < reach && d < bestD) [best, bestD] = [m, d];
      }
      return best;
    };
    /** Guns stand in their pits: the battery position nearest a halted battery, if one is close. */
    const pits = (f: ForceMoment): [number, number] | undefined => {
      if (f.force.kind !== 'ARTILLERY' || f.pace || f.status !== 'FORMED') return undefined;
      const here = at(f.pose.position);
      let best: [number, number] | undefined;
      let bestD = kmToPx(0.4);
      for (const m of moment.works) {
        if (!m.built || (m.work.kind !== 'BATTERY' && m.work.kind !== 'CASEMATE') || !m.work.position || (m.work.allegiance !== f.force.allegiance && m.work.allegiance !== 'NEUTRAL')) continue;
        const c = at(m.work.position);
        const d = Math.hypot(c[0] - here[0], c[1] - here[1]);
        if (d < bestD) [best, bestD] = [c, d];
      }
      return best;
    };
    // Lay every force out and walk its men towards their places.
    const drawn = new Map<string, Drawn>();
    const layouts = new Map<string, Layout>();
    for (const f of moment.forces) {
      if (f.status === 'OFF' && f.presence <= 0) continue;
      const body = this.body(f, input.squaresMost?.get(f.force.forceId), input.lanesMost?.get(f.force.forceId));
      const loose = f.status === 'ROUTED' ? f.change : f.status === 'DISPERSED' ? 2.2 * f.change : 1 - (f.rally ?? 1);
      const column = f.pace === 'MARCH' || f.pace === 'WITHDRAW' || f.pace === 'CLIMB';
      const ride = input.cavalry.runs.get(f.force.forceId)?.find(r => input.elapsed >= r.start && input.elapsed <= r.end);
      // Facing a rider who has passed behind the first rank would flip
      // the entire second rank through it. Hold the original approach side.
      const face = f.squares ? enemyOf(f.force.allegiance) : aims.get(f.force.forceId) ?? enemyOf(f.force.allegiance);
      const lay = ride ? this.amongSquares(ride, body, input, () => input.elapsed)
        : this.layout(f, f.pose, body, input, face, loose, column && !f.pose.front, shelter(f));
      // Guns the data puts in a casemate or a battery stand there; else in the nearest pits of their own side.
      const housed = f.cover && f.force.kind === 'ARTILLERY' ? workById.get(f.cover)?.work.position : undefined;
      const pit = housed ? at(housed) : pits(f);
      if (pit && !f.pose.front) [lay.cx, lay.cy] = pit;
      if (dug && !lay.angles && !lay.covered && !f.pace && loose === 0 && f.force.kind === 'INFANTRY' && f.status === 'FORMED') {
        // Halted in the open on such ground, men go to earth where they are: no ranks, no dressing.
        const g = SPACING.INFANTRY * Math.max(1, Math.min(1.8, kmToPx(0.01) / 3.2));
        for (let i = 0; i < body.n; i++) {
          const a = body.seed[i]! * TAU * 7;
          const d = g * (0.3 + ((body.seed[i]! * 53) % 1) * 1.1);
          lay.slots[i * 2] = lay.slots[i * 2]! + Math.cos(a) * d;
          lay.slots[i * 2 + 1] = lay.slots[i * 2 + 1]! + Math.sin(a) * d;
        }
        lay.dash = undefined;
        lay.covered = true;
      }
      layouts.set(f.force.forceId, lay);
      if (f.sortie && (f.sortieP ?? 1) < 0.2 && !this.once.has(`whistle:${f.force.forceId}:${f.sortie}`)) {
        // The whistle, and over the top.
        this.once.add(`whistle:${f.force.forceId}:${f.sortie}`);
        sound?.shot('whistle');
      } else if (!f.sortie) this.once.delete(`whistle:${f.force.forceId}:${f.cover ?? ''}`);
      const mag = Math.max(1, Math.min(1.8, kmToPx(0.01) / 3.2));
      const ease = input.snap || ride || f.pose.arrangement || !body.placed ? 1 : 1 - Math.exp(-dt * (f.pace === 'CHARGE' ? 9 : 5));
      const running = f.pace === 'CHARGE' || f.pace === 'ROUT';
      const foot = ['INFANTRY','CAVALRY','PEOPLE','ANIMALS'].includes(f.force.kind);
      const p = f.motion?.progress ?? 0;
      const envelope = Math.min(1, p*8, (1-p)*8);
      const beat = p * (f.motion?.seconds ?? 0) * (running ? 14 : f.pace === 'CLIMB' || f.pace === 'WADE' ? 5 : 9);
      for (let i = 0; i < body.n; i++) {
        const seed = body.seed[i]!;
        const phase = beat + seed * (running || f.force.kind === 'PEOPLE' ? TAU : 1.6);
        const sway = foot && !calm ? Math.sin(phase) * (running ? .95 : .42) * mag : 0;
        // Out of a trench the attack goes in waves, one behind the next.
        const lag = f.sortie ? -Math.floor(body.seed[i]! * 3) * 11 * mag + (((body.seed[i]! * 97) % 1) - 0.5) * 3 : f.pace === 'CHARGE' || f.pace === 'ROUT' ? (body.seed[i]! - 0.5) * 9 : 0;
        // A sea running: whatever floats is never still.
        const heave = rough && (AFLOAT.has(f.force.kind) || f.pace === 'SWIM') && !calm ? Math.sin(this.clock * 2.3 + body.seed[i]! * 40) * 1.7 : 0;
        const stride = ride ? 0 : envelope * (sway + lag * (f.pose.arrangement ? .18 : 1)) + heave;
        const angle = lay.angles?.[i];
        const tx = lay.slots[i * 2]! + (angle === undefined ? lay.fx : Math.cos(angle)) * stride;
        const ty = lay.slots[i * 2 + 1]! + (angle === undefined ? lay.fy : Math.sin(angle)) * stride + heave * 0.5;
        body.x[i] = body.x[i]! + (tx - body.x[i]!) * ease;
        body.y[i] = body.y[i]! + (ty - body.y[i]!) * ease;
      }
      body.placed = true;
      drawn.set(f.force.forceId, { x: lay.cx, y: lay.cy, rx: lay.rx, ry: lay.ry });
    }
    this.drawn = drawn;

    // What is happening this instant throws up its smoke and sparks.
    const beds = { march: 0, charge: 0, hooves: 0, fire: 0, sea: 0, engines: 0, melee: 0, drumfire: 0, rain: 0, wind: 0, howl: 0, drift: 0, runners: 0, flap: 0 };
    {
      // The elements: wind rising with its force, howling in a blizzard, the hiss of drift.
      const wnd = this.wind(input);
      const blizzard = moment.conditions.includes('BLIZZARD');
      if (moment.elements?.wind?.force !== undefined || blizzard || moment.conditions.includes('DRIFT')) beds.wind = 0.02 + wnd.force * 0.014;
      if (blizzard || wnd.force >= 8) beds.howl = 0.05 + Math.max(0, wnd.force - 7) * 0.025;
      if (blizzard || moment.conditions.includes('DRIFT')) beds.drift = blizzard ? 0.12 : 0.07;
    }
    if (moment.conditions.includes('RAIN') || moment.conditions.includes('BLACK_RAIN')) beds.rain = moment.conditions.includes('BLACK_RAIN') ? 0.08 : 0.06;
    if (moment.conditions.includes('SNOWFALL') || moment.conditions.includes('FOG')) beds.wind = 0.035;
    if (rough) [beds.wind, beds.sea] = [Math.max(beds.wind, 0.05), 0.08];
    const live = new Set<string>();
    if (dt > 0) {
      for (const a of moment.active) {
        const e = a.event;
        live.add(a.key);
        const f = e.force ? moment.byId.get(e.force) : undefined;
        if (e.kind === 'FIRE' && f && e.weapon) {
          const target = e.target;
          const fixed = e.at ? at(e.at) : undefined;
          const aim = (): [number, number] => {
            if (target) return this.someone(target);
            const [x, y] = fixed ?? [0, 0];
            return [x + (Math.random() - 0.5) * 16, y + (Math.random() - 0.5) * 16];
          };
          const standing = Math.max(1, Math.round((this.bodies.get(f.force.forceId)?.n ?? 1) * f.fraction));
          const volley = input.standards && (e.weapon==='MUSKETRY' || e.weapon==='RIFLES');
          // Three rippling salvos, with the report and smoke driven by the same beat.
          if (!volley || calm || (a.p*3)%1 < .36)
            this.fire(a.key, f.force.forceId, aim, e.weapon, standing, input);
        } else if (e.kind === 'BOMBARD' && e.weight) {
          const fall = this.fallOf(e, a.p, input);
          if (!fall) continue;
          const weapon = e.weapon ?? 'ARTILLERY';
          const heavy = weapon === 'HEAVY_ARTILLERY' || weapon === 'NAVAL_GUNS' || weapon === 'BOMBS';
          beds.drumfire = Math.max(beds.drumfire, e.weight === 'DRUMFIRE' ? 0.3 : e.weight === 'HEAVY' ? 0.17 : 0.05);
          const hits = this.fires(a.key, FALL_RATE[e.weight] * (calm ? 0.4 : 1) * (weapon === 'BOMBS' ? 0.7 : heavy ? 0.4 : weapon === 'MORTARS' ? 0.6 : 1), dt);
          // Where the fire comes from: the guns if they are on the chart, else the way it is said to come.
          const guns = f ? drawn.get(f.force.forceId) : undefined;
          const origin = guns ? ([guns.x, guns.y] as [number, number]) : e.from ? at(e.from) : undefined;
          for (let j = 0; j < hits; j++) {
            const [x, y] = fall();
            if (weapon === 'GAS_SHELLS') {
              this.gasPop(x, y, input);
              continue;
            }
            const size = heavy ? 1.9 : weapon === 'MORTARS' ? 1.4 : 0.85 + Math.random() * 0.3;
            if (calm || x < -40 || x > w + 40 || y < -40 || y > h + 40) {
              this.burst(x, y, size, input, true);
              continue;
            }
            // The last of its flight: a streak coming down out of the sky from the guns' side.
            // Bombs fall from overhead, whichever way the aircraft came.
            const [gx, gy] = origin && weapon !== 'BOMBS' ? [origin[0] - x, origin[1] - y] : [0, -1];
            const gl = Math.hypot(gx, gy) || 1;
            const back = guns && f && gl < 900 && weapon !== 'BOMBS' && Math.random() < 0.3 ? gl : 46 + Math.random() * 30;
            const flight = back === gl ? 0.55 + Math.random() * 0.3 : 0.14;
            if (back === gl && f) {
              const [sx, sy] = this.someone(f.force.forceId);
              this.flash(sx, sy, heavy ? 13 : 6, 0.12, '#ffe1a0');
              this.smoke(sx, sy, heavy ? 6 : 4, 2, 205, 6, -4);
              this.add({ kind: 'shell', x: this.wx(sx), y: this.wy(sy), x1: this.wx(x), y1: this.wy(y), vx: 0, vy: 0, r: heavy ? 2 : 1.3, grow: 0, life: flight, max: flight, color: '#fff0c8', then: 'shellfall', big: size, lob: weapon === 'MORTARS' ? 40 : undefined });
            } else this.add({ kind: 'shell', x: this.wx(x + (gx / gl) * back), y: this.wy(y + (gy / gl) * back - back * 0.5), x1: this.wx(x), y1: this.wy(y), vx: 0, vy: 0, r: heavy ? 1.8 : 1.1, grow: 0, life: flight, max: flight, color: '#e9dcc0', then: 'shellfall', big: size });
          }
        } else if (e.kind === 'WRECK' && e.work) {
          // A work going: dust along it.
          const wk = workById.get(e.work)?.work;
          const pts = wk?.path ? wk.path.map(at) : wk?.position ? [at(wk.position)] : [];
          if (pts.length && this.fires(a.key, calm ? 2 : 6, dt) > 0) {
            const st = pts.length > 1 ? pointAlong(pts, Math.random()) : { x: pts[0]![0], y: pts[0]![1] };
            this.smoke(st.x + (Math.random() - 0.5) * 10, st.y + (Math.random() - 0.5) * 10, 4, 1.8, 96, 2, -5);
          }
        } else if (e.kind === 'DIG' && e.work) {
          // Spades: earth thrown up along the trace, in no kind of time.
          const wk = workById.get(e.work)?.work;
          const pts = wk?.path ? wk.path.map(at) : wk?.position ? [at(wk.position)] : [];
          const turns = pts.length ? this.fires(a.key, calm ? 3 : 10, dt) : 0;
          for (let j = 0; j < turns; j++) {
            const st = pts.length > 1 ? pointAlong(pts, Math.random()) : { x: pts[0]![0] + (Math.random() - 0.5) * 12, y: pts[0]![1] + (Math.random() - 0.5) * 12 };
            if (st.x < 0 || st.x > w || st.y < 0 || st.y > h) continue;
            const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
            this.add({ kind: 'clod', x: this.wx(st.x), y: this.wy(st.y), vx: Math.cos(ang) * 22, vy: Math.sin(ang) * 22, r: 0.9, grow: 0, life: 0.4, max: 0.4, color: '#4a3d2a' });
            if (Math.random() < 0.25) sound?.shot('spade', 0.4 + Math.random() * 0.4);
          }
        } else if (e.kind === 'CLASH' && e.forces) {
          beds.melee = 0.16;
          for (let i = 1; i < e.forces.length; i++) {
            const [p, q] = [drawn.get(e.forces[0]!), drawn.get(e.forces[i]!)];
            if (!p || !q) continue;
            const hits = this.fires(`${a.key}.${i}`, calm ? 5 : 14, dt);
            for (let j = 0; j < hits; j++) {
              // Along the line where the two bodies meet.
              const [ax, ay] = this.someone(e.forces[0]!);
              let [bx, by] = this.someone(e.forces[i]!);
              // Strike at the nearest sampled opposing rank, not in the centre of a hollow square.
              if (input.standards) for (let k=0;k<12;k++) {
                const [x,y]=this.someone(e.forces[i]!);
                if ((x-ax)**2+(y-ay)**2 < (bx-ax)**2+(by-ay)**2) [bx,by]=[x,y];
              }
              const k = 0.35 + Math.random() * 0.3;
              const [x, y] = [ax + (bx - ax) * k, ay + (by - ay) * k];
              const ang = Math.random() * TAU;
              this.add({ kind: 'spark', x: this.wx(x), y: this.wy(y), vx: Math.cos(ang) * 40, vy: Math.sin(ang) * 40, r: 1.1, grow: 0, life: 0.16, max: 0.16, color: '#fff3cf' });
              if (Math.random() < 0.35) this.smoke(x, y, 3, 1.1, 150, 2, -4);
              sound?.shot(Math.random() < 0.6 ? 'steel' : 'thud', 0.5 + Math.random() * 0.5);
            }
            if (!calm && Math.random() < dt * 2.5) this.shake = Math.min(7, this.shake + 0.9);
          }
        } else if (e.kind === 'LOSS' && f) {
          const hits = this.fires(a.key, calm ? 3 : 9, dt);
          for (let j = 0; j < hits; j++) {
            const [x, y] = this.someone(f.force.forceId);
            this.smoke(x, y, 2, 0.8, 110, 0, -5);
          }
        } else if (e.kind === 'DESTROY' && f && !this.once.has(a.key)) {
          this.once.add(a.key);
          const d = drawn.get(f.force.forceId);
          if (d && (e.how === 'SUNK' || e.how === 'DESTROYED')) {
            this.burst(d.x, d.y, e.how === 'SUNK' ? 2 : 1.4, input);
            if (e.how === 'SUNK') for (let j = 0; j < 4; j++) this.splash(d.x + (Math.random() - 0.5) * 40, d.y + (Math.random() - 0.5) * 40, input);
          }
        } else if (e.kind === 'ROUT' && f) {
          const d = drawn.get(f.force.forceId);
          if (d && Math.random() < dt * 6) this.smoke(d.x + (Math.random() - 0.5) * d.rx, d.y + (Math.random() - 0.5) * d.ry, 3.5, 1.4, 165, 0, -3);
        } else if (e.kind === 'FALL' && !this.once.has(a.key)) {
          this.once.add(a.key);
          // A death tolls; a man frostbitten or snow-blind goes on, and nothing tolls for him.
          if (!e.fate || !AILMENTS.has(e.fate)) sound?.shot('bell');
        } else if (e.kind === 'DESTROY' && f && e.how === 'ABANDONED' && f.force.kind === 'MOTOR_SLEDGE') {
          // The motor coughs, spits black smoke, and stops.
          const d = drawn.get(f.force.forceId);
          if (d && a.p < 0.85 && this.fires(`${a.key}.cough`, 3.5 * (1 - a.p), dt) > 0) {
            this.smoke(d.x + (Math.random() - 0.5) * 6, d.y + (Math.random() - 0.5) * 6, 3 + Math.random() * 2, 1.6, 40, 4, -8);
            sound?.shot('cough', 0.6 + Math.random() * 0.4);
          }
        }
      }
      for (const b of moment.burns) {
        const p = b.force ? drawn.get(b.force) : undefined;
        const [x, y] = p ? [p.x, p.y] : b.at ? at(b.at) : [NaN, NaN];
        if (Number.isNaN(x)) continue;
        beds.fire = 0.07;
        // Irregular, as a fire is: a few ticks a second, never in time.
        if (Math.random() < dt * 5) sound?.shot('crackle', 0.4 + Math.random() * 0.6);
        const flames = this.fires(`burn:${b.key}`, calm ? 12 : 34, dt);
        for (let j = 0; j < flames; j++)
          this.add({ kind: 'flame', x: this.wx(x + (Math.random() - 0.5) * 14), y: this.wy(y + (Math.random() - 0.5) * 8), vx: (Math.random() - 0.5) * 8 + 5, vy: -18 - Math.random() * 22, r: 3 + Math.random() * 3.5, grow: -3, life: 0.5 + Math.random() * 0.5, max: 1, color: '' });
        if (this.fires(`smoke:${b.key}`, 5, dt) > 0) this.smoke(x, y - 8, 6, 3.5, 70, 9, -16);
      }
      for (const f of moment.forces) {
        const k = f.force.kind;
        if (EXPEDITION.has(k) && f.status === 'FORMED' && f.presence > 0) {
          // Runners and footfalls on the march; canvas flapping in camp; now and then a dog or a pony.
          if (f.pace && k !== 'MOTOR_SLEDGE') {
            beds.runners = Math.max(beds.runners, 0.07);
            if (this.fires(`steps:${f.force.forceId}`, f.pace === 'SKI' ? 1.6 : 2.1, dt) > 0) sound?.shot('crunch', moment.elements?.surface === 'SOFT' ? 0.8 : 0.5);
          }
          if (f.camped) beds.flap = Math.max(beds.flap, 0.03 + this.wind(input).force * 0.012);
          if (k === 'DOG_TEAM' && this.fires(`bark:${f.force.forceId}`, f.pace ? 0.5 : 0.25, dt) > 0) sound?.shot('bark', 0.5 + Math.random() * 0.4);
          if (k === 'PONIES' && this.fires(`whinny:${f.force.forceId}`, 0.07, dt) > 0) sound?.shot('whinny', 0.5);
          if (k === 'MOTOR_SLEDGE' && f.pace) {
            beds.engines = Math.max(beds.engines, 0.12);
            const own = layouts.get(f.force.forceId);
            if (own && this.fires(`exhaust:${f.force.forceId}`, 3, dt) > 0) this.smoke(own.cx - own.fx * 4 * u, own.cy - own.fy * 4 * u, 1.8, 1.4, 120, -own.fx * 6, -own.fy * 6 - 4);
          }
        }
        if (!f.pace || f.status === 'OFF') continue;
        if (EXPEDITION.has(k)) continue;
        if (k === 'WARSHIP' || k === 'TRANSPORT') beds.sea = 0.12;
        else if (k === 'LANDING_CRAFT') [beds.sea, beds.engines] = [Math.max(beds.sea, 0.1), Math.max(beds.engines, 0.1)];
        else if (k === 'GLIDERS') beds.wind = Math.max(beds.wind, 0.06);
        else if (k === 'AIRCRAFT' || k === 'ARMOUR') beds.engines = 0.16;
        else if (k === 'CAVALRY') beds.hooves = 0.14;
        else if (f.pace === 'CHARGE') beds.charge = 0.17;
        else if (k === 'INFANTRY') beds.march = Math.max(beds.march, 0.12);
      }
    }
    for (const key of [...this.emit.keys()]) if (!live.has(key) && !key.includes(':') && !live.has(key.slice(0, key.lastIndexOf('.')))) this.emit.delete(key);
    if (sound) for (const [bed, level] of Object.entries(beds)) sound.bed(bed as keyof typeof beds, dt > 0 ? level : 0);

    // Step what is in the air.
    const landed: Particle[] = [];
    this.particles = this.particles.filter((p) => {
      p.life -= dt;
      if (p.life <= 0) {
        if (p.then) landed.push(p);
        return false;
      }
      p.x += (p.vx * dt) / this.unit;
      p.y += (p.vy * dt) / this.unit;
      if (p.kind === 'spark') p.vy += 90 * dt;
      else if (p.kind === 'clod') p.vy += 150 * dt;
      p.r = Math.max(0.2, p.r + p.grow * dt);
      return true;
    });
    for (const p of landed) {
      const [x, y] = [this.sx(p.x1 ?? p.x), this.sy(p.y1 ?? p.y)];
      if (p.then === 'splash') this.splash(x, y, input);
      else if (p.then === 'gas') this.gasPop(x, y, input);
      else this.burst(x, y, p.big ?? 1, input, p.then === 'shellfall');
    }
    this.shake = calm ? 0 : this.shake * Math.exp(-dt * 7);

    // ---- Paint ----
    ctx.clearRect(0, 0, w, h);
    // Rebuild disturbed ground from the same loss bands after a seek or a cut.
    if(input.standards){
      ctx.save();
      // A fixed plume under the live particles keeps a burning landmark legible when paused.
      for(const burn of moment.burns){
        if(!burn.at) continue;
        const [x,y]=at(burn.at);
        const scale=Math.max(.55,Math.min(2,kmToPx(.004)));
        const drift=calm ? 0 : this.clock*.6;
        for(let i=0;i<14;i++){
          const px=x+(i*1.8+Math.sin(i+drift)*i*.43)*scale;
          const py=y-i*3.6*scale;
          const r=(8+i*.72)*scale;
          const smoke=ctx.createRadialGradient(px,py,0,px,py,r);
          smoke.addColorStop(0,i<2?'#ff7e21':'#211e1df5');
          smoke.addColorStop(1,'#29292700');
          ctx.globalAlpha=1-i/14;
          ctx.fillStyle=smoke;
          ctx.fillRect(px-r,py-r,2*r,2*r);
        }
      }
      for(const f of moment.forces) for(const band of f.bands){
        if(band.afloat || band.hi<=band.lo) continue;
        const [ax,ay]=at(band.a.position);
        const [bx,by]=at(band.b.position);
        const r=Math.max(8,kmToPx(.17));
        ctx.save();
        ctx.translate((ax+bx)/2,(ay+by)/2);
        ctx.rotate(Math.atan2(by-ay,bx-ax));
        ctx.scale(1+Math.hypot(bx-ax,by-ay)/r*.5,1);
        const stain=ctx.createRadialGradient(0,0,0,0,0,r);
        stain.addColorStop(0,'#492616bb');
        stain.addColorStop(1,'#41201000');
        ctx.globalAlpha=Math.min(.72,Math.max(0,band.hi-Math.max(f.fraction,band.lo))*3);
        ctx.fillStyle=stain;
        ctx.fillRect(-r,-r,2*r,2*r);
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.lineCap = 'round';
    // The sea, as far up each shore as the tide stands: over whatever lies below it.
    if (moment.tide !== undefined && input.shores) for (const sh of input.shores) this.water(ctx, sh, moment.tide, input);
    // What lies on the ground: snow whitens the chart, mud darkens it.
    if (moment.conditions.includes('SNOW_LYING')) {
      ctx.fillStyle = 'rgba(226,234,242,0.13)';
      ctx.fillRect(0, 0, w, h);
    }
    if (moment.conditions.includes('MUD')) {
      ctx.fillStyle = 'rgba(74,56,30,0.14)';
      ctx.fillRect(0, 0, w, h);
    }
    if (dark > 0) {
      // Night lies over the chart; whatever burns or fires lifts it.
      ctx.fillStyle = moment.light === 'NIGHT' ? `rgba(3,7,16,${dark})` : `rgba(24,14,22,${dark})`;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'destination-out';
      const lift = (x: number, y: number, r: number, strength: number) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(0,0,0,${strength})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      };
      for (const p of this.particles) {
        if (p.kind === 'flash') lift(this.sx(p.x), this.sy(p.y), p.r * 9, 0.85 * (p.life / p.max));
        else if (p.kind === 'flame' && p.life > p.max * 0.7) lift(this.sx(p.x), this.sy(p.y), 90, 0.16);
      }
      for (const a of moment.active) {
        if (a.event.kind !== 'ILLUMINATE') continue;
        const t = a.event.target ? drawn.get(a.event.target) : undefined;
        const [x, y] = t ? [t.x, t.y] : a.event.at ? at(a.event.at) : [NaN, NaN];
        if (!Number.isNaN(x)) lift(x, y, 70, 0.9);
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    // Torn ground, under everything that stands or moves on it.
    for (const sc of moment.scars) this.scar(ctx, sc, input);
    if (input.standards) powder(ctx,input,drawn);
    if (input.breach) drawBreach(ctx,input);

    // The snow round a party, the tracks on it and the camps left behind: under everything that stands on them.
    this.surface(ctx, input, drawn, u);
    const soft = moment.elements?.surface === 'SOFT';
    for (const tr of moment.tracks) {
      const kind = moment.byId.get(tr.forceId)?.force.kind ?? 'SLEDGE_PARTY';
      drawTrack(ctx, kind, tr.points.map(at), u, w, h, soft);
    }
    for (const c of moment.camps) {
      if (!c.struck) continue;
      const [x, y] = at(c.at);
      if (x > -20 && x < w + 20 && y > -20 && y < h + 20) drawStruckCamp(ctx, x, y, u);
    }

    // The fallen lie where they fell.
    for (const f of moment.forces) {
      const body = this.bodies.get(f.force.forceId);
      if (!body) continue;
      const ship = AFLOAT.has(f.force.kind) || f.force.kind === 'GLIDERS';
      if (f.force.kind === 'AIRCRAFT') continue;
      const mag = Math.max(1, Math.min(1.8, kmToPx(0.01) / 3.2));
      ctx.strokeStyle = colors[f.force.allegiance];
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1;
      const down = (x: number, y: number) => {
        const s = ship ? 5 : 1.5 * mag;
        ctx.moveTo(x - s, y - s);
        ctx.lineTo(x + s, y + s);
        ctx.moveTo(x + s, y - s);
        ctx.lineTo(x - s, y + s);
      };
      /** Gone under: the water closes over it and keeps only a ring. */
      const under = (x: number, y: number) => {
        const s = (f.force.kind === 'ARMOUR' || ship ? 4.5 : 2.2) * (0.9 + 0.12 * Math.sin(this.clock * 1.3 + x));
        ctx.moveTo(x + s, y);
        ctx.ellipse(x, y, s, s * 0.6, 0, 0, TAU);
      };
      // Ponies and dogs lie where they fell, drawn as such; men are crossed off.
      const animal = f.force.kind === 'PONIES' || f.force.kind === 'DOG_TEAM';
      const lying: [number, number, number, number][] = [];
      if (animal) {
        const own = layouts.get(f.force.forceId);
        const [lfx, lfy] = own ? [own.fx, own.fy] : [1, 0];
        const lie = (x: number, y: number) => lying.push([x, y, lfx, lfy]);
        for (const band of f.bands) {
          if (band.hi <= band.lo) continue;
          const a = this.layout(f, band.a, body, input, undefined, 0, false, undefined, band);
          const b = this.layout(f, band.b, body, input, undefined, 0, false, undefined, band);
          for (let i = 0; i < body.n; i++) {
            const r = body.rank[i]!;
            if (r < band.lo || r >= band.hi || r < f.fraction) continue;
            const k = (band.hi - r) / (band.hi - band.lo);
            lie(a.cx + a.slots[i * 2]! + (b.cx + b.slots[i * 2]! - a.cx - a.slots[i * 2]!) * k, a.cy + a.slots[i * 2 + 1]! + (b.cy + b.slots[i * 2 + 1]! - a.cy - a.slots[i * 2 + 1]!) * k);
          }
        }
        const d = drawn.get(f.force.forceId);
        if (d && (f.status === 'DESTROYED' || f.status === 'PERISHED'))
          for (let i = 0; i < body.n; i++) {
            const r = body.rank[i]!;
            if (r < f.fraction && r >= f.fraction * (1 - f.change)) lie(d.x + body.x[i]!, d.y + body.y[i]!);
          }
        ctx.globalAlpha = 0.85;
        for (const [x, y, lx, ly] of lying) if (x > -20 && x < w + 20 && y > -20 && y < h + 20) fallenAnimal(ctx, f.force.kind, x, y, lx, ly, u);
        ctx.globalAlpha = 1;
        continue;
      }
      ctx.beginPath();
      for (const band of f.bands) {
        if (band.hi <= band.lo) continue;
        // Laid out once for where the blow began and once for where it ended; each man lies between.
        const { shot, start, end } = band.timing;
        const time = input.cavalry.times[shot]!;
        const ride = input.cavalry.runs.get(f.force.forceId)?.find(r => time(start) >= r.start && time(end) <= r.end);
        const fallen = ride && this.amongSquares(ride, body, input, i =>
          time(start + (end-start)*(band.hi-body.rank[i]!)/(band.hi-band.lo)));
        const a = fallen ?? this.layout(f, band.a, body, input, enemyOf(f.force.allegiance), 0, false, undefined, band);
        const b = fallen ?? this.layout(f, band.b, body, input, enemyOf(f.force.allegiance), 0, false, undefined, band);
        for (let i = 0; i < body.n; i++) {
          const r = body.rank[i]!;
          if (r < band.lo || r >= band.hi || r < f.fraction) continue;
          const k = (band.hi - r) / (band.hi - band.lo);
          (band.afloat ? under : down)(a.cx + a.slots[i * 2]! + (b.cx + b.slots[i * 2]! - a.cx - a.slots[i * 2]!) * k, a.cy + a.slots[i * 2 + 1]! + (b.cy + b.slots[i * 2 + 1]! - a.cy - a.slots[i * 2 + 1]!) * k);
        }
      }
      // Destroyed where it stands: the rest go down as the blow runs its course.
      const d = drawn.get(f.force.forceId);
      if (d && (f.status === 'DESTROYED' || f.status === 'SUNK' || f.status === 'PERISHED'))
        for (let i = 0; i < body.n; i++) {
          const r = body.rank[i]!;
          if (r < f.fraction && r >= f.fraction * (1 - f.change)) down(d.x + body.x[i]!, d.y + body.y[i]!);
        }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Torpedo tracks and searchlights, straight from the instant.
    for (const a of moment.active) {
      const e = a.event;
      const from = e.force ? drawn.get(e.force) : undefined;
      const t = e.target ? drawn.get(e.target) : undefined;
      const [tx, ty] = t ? [t.x, t.y] : e.at ? at(e.at) : [NaN, NaN];
      if (!from || Number.isNaN(tx)) continue;
      if (e.kind === 'FIRE' && e.weapon === 'TORPEDOES') {
        const fan = [-0.09, -0.03, 0.03, 0.09];
        const [dx, dy] = [tx - from.x, ty - from.y];
        ctx.lineWidth = 1.4;
        for (const ang of fan) {
          const [c, s] = [Math.cos(ang), Math.sin(ang)];
          const [ex, ey] = [from.x + (dx * c - dy * s) * 1.15, from.y + (dx * s + dy * c) * 1.15];
          const [hx, hy] = [from.x + (ex - from.x) * a.p, from.y + (ey - from.y) * a.p];
          const g = ctx.createLinearGradient(from.x, from.y, hx, hy);
          g.addColorStop(0, 'rgba(226,240,246,0)');
          g.addColorStop(1, 'rgba(226,240,246,0.75)');
          ctx.strokeStyle = g;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(hx, hy);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      } else if (e.kind === 'ILLUMINATE') {
        const [dx, dy] = [tx - from.x, ty - from.y];
        const len = Math.hypot(dx, dy) || 1;
        const [px, py] = [(-dy / len) * 16, (dx / len) * 16];
        const flicker = 0.2 + 0.05 * Math.sin(this.clock * 31);
        const g = ctx.createLinearGradient(from.x, from.y, tx, ty);
        g.addColorStop(0, `rgba(226,240,255,${flicker + 0.25})`);
        g.addColorStop(1, `rgba(226,240,255,${flicker * 0.5})`);
        ctx.fillStyle = g;
        ctx.globalCompositeOperation = 'lighter';
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(tx + px, ty + py);
        ctx.lineTo(tx - px, ty - py);
        ctx.closePath();
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    // The men, the guns, the ships.
    for (const f of moment.forces) {
      const body = this.bodies.get(f.force.forceId);
      const lay = layouts.get(f.force.forceId);
      if (!body || !lay) continue;
      const gone = f.status === 'DISPERSED' ? 1 - f.change : f.status === 'SUNK' ? 1 - f.change : 1;
      const alpha = f.presence * gone * (f.status === 'ROUTED' ? 0.8 : 1) * (dark > 0.5 ? 0.92 : 1);
      if (alpha <= 0.01) continue;
      const yielded = f.status === 'SURRENDERED' || f.status === 'CAPTURED';
      const flag = input.standards?.[f.force.forceId];
      const color = yielded ? colors.paper : flag==='prussia' ? '#292938' : colors[f.force.allegiance];
      const standing = f.status === 'DESTROYED' || f.status === 'SUNK' || f.status === 'PERISHED' ? f.fraction * (1 - f.change) : f.fraction;
      const mag = Math.max(1, Math.min(1.8, kmToPx(0.01) / 3.2));
      ctx.globalAlpha = alpha;
      const ranks=input.ranks;
      if (ranks && (f.status==='FORMED' || f.breakingFrom) && standing>0 && !f.squares && !lay.angles && !f.amid && !f.pose.arrangement &&
          (f.force.kind==='INFANTRY' || f.force.kind==='CAVALRY' || f.force.kind==='ARTILLERY') &&
          !input.cavalry.runs.get(f.force.forceId)?.some(r => input.elapsed>=r.start && input.elapsed<=r.end)) {
        const opacity=rankOpacity(kmToPx(1),ranks)*(f.breakingFrom ? Math.max(0,1-f.change*2.4) : 1);
        if(opacity>0) {
          ctx.globalAlpha=alpha*opacity;
          drawRanks(ctx,f,lay,input,ranks,color,flag);
          if(opacity===1) continue;
          ctx.globalAlpha=alpha*(1-opacity);
        }
      }
      if (EXPEDITION.has(f.force.kind)) {
        this.party(ctx, f, body, lay, input, u, color, standing);
        continue;
      }
      ctx.fillStyle = color;
      ctx.strokeStyle = 'rgba(8,14,18,0.85)';
      ctx.lineWidth = 0.8;
      const kind = f.force.kind;
      for (let i = 0; i < body.n; i++) {
        if (body.rank[i]! >= standing && !(f.status === 'SUNK' && body.rank[i]! < f.fraction)) continue;
        const x = lay.cx + body.x[i]!;
        const y = lay.cy + body.y[i]!;
        if (x < -30 || x > w + 30 || y < -30 || y > h + 30) continue;
        const angle = lay.angles?.[i];
        const fx = angle === undefined ? lay.fx : Math.cos(angle);
        const fy = angle === undefined ? lay.fy : Math.sin(angle);
        if (kind === 'WARSHIP' || kind === 'TRANSPORT') hull(ctx, x, y, fx, fy, hullLength(kmToPx), kind === 'TRANSPORT', color, !!f.pace, this.clock + body.seed[i]! * 9);
        else if (kind === 'LANDING_CRAFT') craft(ctx, x, y, fx, fy, craftLength(kmToPx), color, !!f.pace, this.clock + body.seed[i]! * 9);
        else if (kind === 'GLIDERS') {
          // Down, each lies as it slewed to a stop; in tow they all point one way.
          const a = f.pace ? 0 : (body.seed[i]! - 0.5) * 2.4;
          glider(ctx, x, y, fx * Math.cos(a) - fy * Math.sin(a), fx * Math.sin(a) + fy * Math.cos(a), color, !f.pace);
        } else if (kind === 'AIRCRAFT') (input.high ? bomber : plane)(ctx, x, y, fx, fy, color);
        else if (kind === 'ARTILLERY') gun(ctx, x, y, fx, fy, color, mag);
        else if (kind === 'ARMOUR') {
          if (f.pace === 'SWIM') swimmer(ctx, x, y, fx, fy, color, this.clock + body.seed[i]! * 9);
          else tank(ctx, x, y, fx, fy, color);
        } else if (f.drop !== undefined) {
          // Under a canopy: it drifts, and the man hangs below it until he is down.
          const up = 1 - f.drop;
          const cxp = x + Math.sin(this.clock * 1.1 + body.seed[i]! * 30) * 5 * up;
          const cyp = y - up * (34 + body.seed[i]! * 26);
          ctx.save();
          ctx.globalAlpha = alpha * Math.min(1, f.drop * 6 + 0.25);
          ctx.fillStyle = '#e6e1cc';
          ctx.beginPath();
          ctx.arc(cxp, cyp, 3.1 * mag, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(8,14,18,0.7)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(cxp, cyp + 4.4 * mag, 0.95 * mag, 0, TAU);
          ctx.fill();
          ctx.restore();
        } else {
          // In a work a man shows his head and shoulders and no more.
          const wading = f.pace === 'WADE' || f.pace === 'SWIM';
          const r = (kind === 'CAVALRY' ? 2.3 : kind === 'ANIMALS' ? 1.5 : 1.75) * mag * (lay.covered || wading ? 0.78 : 1);
          if (wading) {
            // To the chest in it: a head, and the water he pushes aside.
            ctx.save();
            ctx.strokeStyle = 'rgba(226,240,246,0.45)';
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.ellipse(x, y, r * 2, r * 1.2, 0, 0, TAU);
            ctx.stroke();
            ctx.restore();
          }
          if (lay.dash && lay.dash.len > r * 2.4) {
            // A file of the line: a short bar along the front, or along its own stretch of the trench.
            const half = lay.dash.len / 2;
            const [ddx, ddy] = lay.tan ? [lay.tan[i * 2]!, lay.tan[i * 2 + 1]!] : [lay.dash.dx, lay.dash.dy];
            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = r * (kind === 'CAVALRY' ? 2.1 : 1.9);
            ctx.beginPath();
            ctx.moveTo(x - ddx * half, y - ddy * half);
            ctx.lineTo(x + ddx * half, y + ddy * half);
            ctx.stroke();
            ctx.restore();
            continue;
          }
          ctx.beginPath();
          if (input.standards && !yielded && mag>1.15 && (kind==='CAVALRY'||kind==='INFANTRY')) {
            // Maintain the formation's facing, including riders turning between squares.
            ctx.save();
            ctx.translate(x,y);
            ctx.rotate(Math.atan2(fy,fx));
            ctx.scale(r,r);
            ctx.fillStyle='#281b166b';
            ctx.fillRect(-.65,-.33,2.05,1.5);
            if (kind==='CAVALRY') {
              ctx.fillStyle=body.seed[i]!<.5?'#452d1e':'#35261d';
              ctx.beginPath();ctx.ellipse(0,0,1.56,.79,0,0,TAU);ctx.fill();
              ctx.fillRect(.9,-.35,1.2,.69);
              ctx.fillRect(-2.05,-.18,.8,.35);
            }
            ctx.fillStyle=color;
            ctx.fillRect(-.77,-.96,1.42,1.92);
            ctx.strokeStyle='#241b17';
            ctx.lineWidth=.21;
            ctx.strokeRect(-.77,-.96,1.42,1.92);
            ctx.fillStyle='#ffe8be';
            ctx.fillRect(-.55,-.94,.25,1.88);
            ctx.fillStyle='#1f1c1a';
            ctx.beginPath();ctx.arc(.09,0,.54,0,TAU);ctx.fill();
            ctx.fillStyle='#cfbc94';
            ctx.fillRect(.3,-.74,1.58,.17);
            ctx.restore();
            continue;
          }
          if (kind === 'CAVALRY') ctx.ellipse(x, y, r * 1.5, r * 0.85, lay.angles?.[i] ?? Math.atan2(lay.fy, lay.fx), 0, TAU);
          else ctx.arc(x, y, r, 0, TAU);
          if (yielded) ctx.stroke();
          else {
            ctx.fill();
            if (mag > 1.3) ctx.stroke();
          }
        }
      }
    }
    ctx.globalAlpha = 1;

    // Gas lies low: over the men, under the smoke.
    for (const g of moment.gas) this.cloud(ctx, g, input);
    for (const p of this.particles) {
      if (p.kind === 'gas') {
        const k = p.life / p.max;
        ctx.globalAlpha = 0.2 * Math.min(1, k * 2);
        ctx.fillStyle = `rgb(${p.color})`;
        ctx.beginPath();
        ctx.arc(this.sx(p.x), this.sy(p.y), p.r, 0, TAU);
        ctx.fill();
      } else if (p.kind === 'clod') {
        ctx.globalAlpha = Math.min(1, (p.life / p.max) * 2);
        ctx.fillStyle = p.color;
        ctx.fillRect(this.sx(p.x) - p.r / 2, this.sy(p.y) - p.r / 2, p.r, p.r);
      }
    }
    ctx.globalAlpha = 1;
    // Smoke under the bright things.
    for (const p of this.particles) {
      if (p.kind !== 'smoke') continue;
      const k = p.life / p.max;
      ctx.globalAlpha = 0.34 * k * (dark > 0.5 ? 0.6 : 1);
      ctx.fillStyle = `rgb(${p.color},${p.color},${p.color})`;
      ctx.beginPath();
      ctx.arc(this.sx(p.x), this.sy(p.y), p.r, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.particles) {
      const k = Math.max(0, p.life / p.max);
      const [x, y] = [this.sx(p.x), this.sy(p.y)];
      switch (p.kind) {
        case 'flash': {
          const g = ctx.createRadialGradient(x, y, 0, x, y, p.r * 2.2);
          g.addColorStop(0, p.color);
          g.addColorStop(1, 'rgba(255,200,90,0)');
          ctx.globalAlpha = k;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, p.r * 2.2, 0, TAU);
          ctx.fill();
          break;
        }
        case 'flame': {
          ctx.globalAlpha = 0.7 * k;
          ctx.fillStyle = k > 0.6 ? '#ffe9a0' : k > 0.3 ? '#ff9a3c' : '#c8401e';
          ctx.beginPath();
          ctx.arc(x, y, p.r, 0, TAU);
          ctx.fill();
          break;
        }
        case 'tracer': {
          ctx.globalAlpha = 0.5 * k;
          ctx.strokeStyle = `rgb(${p.color})`;
          ctx.lineWidth = p.r;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(this.sx(p.x1!), this.sy(p.y1!));
          ctx.stroke();
          break;
        }
        case 'shell': {
          const t = 1 - k;
          const [ex, ey] = [this.sx(p.x1!), this.sy(p.y1!)];
          // A shell climbs and falls: lifted off its straight track in the middle of its flight.
          const arc = p.lob ?? Math.min(26, Math.hypot(ex - x, ey - y) * 0.12);
          const lift = p.then ? Math.sin(t * Math.PI) * arc : 0;
          const [hx, hy] = [x + (ex - x) * t, y + (ey - y) * t - lift];
          const t0 = Math.max(0, t - 0.12);
          const lift0 = p.then ? Math.sin(t0 * Math.PI) * arc : 0;
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.r;
          ctx.beginPath();
          ctx.moveTo(x + (ex - x) * t0, y + (ey - y) * t0 - lift0);
          ctx.lineTo(hx, hy);
          ctx.stroke();
          break;
        }
        case 'spark': {
          ctx.globalAlpha = k;
          ctx.fillStyle = p.color;
          ctx.fillRect(x - p.r / 2, y - p.r / 2, p.r, p.r);
          break;
        }
        default:
          break;
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    for (const p of this.particles) {
      const k = Math.max(0, p.life / p.max);
      const [x, y] = [this.sx(p.x), this.sy(p.y)];
      if (p.kind === 'ring') {
        ctx.globalAlpha = 0.7 * k;
        ctx.strokeStyle = `rgb(${p.color})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, TAU);
        ctx.stroke();
      } else if (p.kind === 'arrow') {
        const t = 1 - k;
        const [ex, ey] = [this.sx(p.x1!), this.sy(p.y1!)];
        const len = Math.hypot(ex - x, ey - y) || 1;
        const lift = Math.sin(t * Math.PI) * Math.min(30, len * 0.2);
        const [hx, hy] = [x + (ex - x) * t, y + (ey - y) * t - lift];
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = `rgb(${p.color})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(hx - ((ex - x) / len) * p.r, hy - ((ey - y) / len) * p.r + Math.cos(t * Math.PI) * 2);
        ctx.lineTo(hx, hy);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    this.sky(ctx, input);
    // Drift and blizzard stream with the wind; frost grows on the glass on a very cold day.
    const wnd = this.wind(input);
    if (moment.conditions.includes('DRIFT')) drawDrift(ctx, w, h, this.clock, wnd.v, calm);
    if (moment.conditions.includes('BLIZZARD')) {
      const party = moment.forces.find((f) => EXPEDITION.has(f.force.kind) && f.status === 'FORMED' && f.presence > 0 && (() => {
        const d = drawn.get(f.force.forceId);
        return !!d && d.x > 0 && d.x < w && d.y > 0 && d.y < h;
      })());
      const d = party ? drawn.get(party.force.forceId) : undefined;
      drawBlizzard(ctx, w, h, this.clock, wnd.v, wnd.force, d ? [d.x, d.y] : [w / 2, h / 2], calm);
    }
    const cold = fahrenheit(moment);
    if (cold !== undefined && cold <= -15) drawFrost(ctx, w, h, Math.min(1, (-15 - cold) / 35));
    return { drawn, shake: this.shake };
  }

  /** An expedition force: its men in their traces, its ponies, dogs or motors with their sledges, or its tent; and the breath of men in the cold. */
  private party(ctx: CanvasRenderingContext2D, f: ForceMoment, body: Body, lay: Layout, input: FieldInput, u: number, color: string, standing: number): void {
    const kind = f.force.kind;
    const n = body.n;
    const visible = kind === 'SLEDGE_PARTY' ? this.visible(f, n, input) : n;
    const marks: XY[] = [];
    const up: boolean[] = [];
    for (let i = 0; i < n; i++) {
      marks.push([lay.cx + body.x[i]!, lay.cy + body.y[i]!]);
      up.push(kind === 'SLEDGE_PARTY' ? i < visible : body.rank[i]! < standing);
    }
    const wnd = this.wind(input);
    const campP = f.campP ?? 1;
    const heads: XY[] = [];
    drawExpedition(ctx, {
      kind,
      marks,
      standing: up,
      cx: lay.cx,
      cy: lay.cy,
      fx: lay.fx,
      fy: lay.fy,
      u,
      color,
      pace: f.pace,
      camped: !!f.camped && f.status === 'FORMED',
      // The tent goes up in the first part of the camp; in a blizzard the snow piles against it from then on.
      campP: Math.min(1, campP * 3),
      drift: input.moment.conditions.includes('BLIZZARD') ? Math.max(0, Math.min(1, (campP - 0.15) / 0.85)) : 0,
      lee: wnd.v,
      derelict: f.status === 'ABANDONED',
      clock: this.clock,
      heads,
    });
    const cold = fahrenheit(input.moment);
    if (input.dt > 0 && !input.calm && cold !== undefined && cold < 20)
      heads.forEach(([x, y], i) => {
        if (this.fires(`breath:${f.force.forceId}:${i}`, 0.9, input.dt) > 0) this.smoke(x, y, 0.9 * u, 1.1, 238, wnd.v[0] * 10, wnd.v[1] * 10 - 2);
      });
  }
}

/** The temperature in degrees Fahrenheit, whatever unit the source gave it in. */
function fahrenheit(m: ReplayMoment): number | undefined {
  const t = m.elements?.temperature;
  return t === undefined ? undefined : t.unit === 'F' ? t.value : (t.value * 9) / 5 + 32;
}

/** A number from 0 to 1 that is always the same for the same `i`: where a snowflake or a raindrop starts. */
const hash = (i: number, salt: number) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** A hull's length on the chart: true to scale close in, never too small to read. */
function hullLength(kmToPx: (km: number) => number): number {
  return Math.max(26, Math.min(44, kmToPx(0.2)));
}

function hull(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, len: number, boxy: boolean, color: string, under: boolean, t: number): void {
  const a = Math.atan2(fy, fx);
  const beam = len * (boxy ? 0.2 : 0.15);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  if (under) {
    // Wake: two lines falling astern.
    const alpha = ctx.globalAlpha;
    ctx.globalAlpha = alpha * (0.3 + 0.08 * Math.sin(t * 5));
    ctx.strokeStyle = '#dcecf2';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-len * 0.45, -beam * 0.6);
    ctx.lineTo(-len * 1.25, -beam * 2.1);
    ctx.moveTo(-len * 0.45, beam * 0.6);
    ctx.lineTo(-len * 1.25, beam * 2.1);
    ctx.stroke();
    ctx.globalAlpha = alpha;
  }
  ctx.beginPath();
  if (boxy) {
    ctx.moveTo(len * 0.5, 0);
    ctx.lineTo(len * 0.3, -beam);
    ctx.lineTo(-len * 0.5, -beam);
    ctx.lineTo(-len * 0.5, beam);
    ctx.lineTo(len * 0.3, beam);
  } else {
    ctx.moveTo(len * 0.55, 0);
    ctx.quadraticCurveTo(len * 0.2, -beam * 1.25, -len * 0.38, -beam);
    ctx.lineTo(-len * 0.5, 0);
    ctx.lineTo(-len * 0.38, beam);
    ctx.quadraticCurveTo(len * 0.2, beam * 1.25, len * 0.55, 0);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = 'rgba(8,14,18,0.9)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = 'rgba(8,14,18,0.7)';
  if (boxy) ctx.fillRect(-len * 0.12, -beam * 0.5, len * 0.2, beam);
  else for (const tx of [0.24, 0.02, -0.22]) ctx.fillRect(len * tx - 1.3, -1.3, 2.6, 2.6);
  ctx.restore();
}

function plane(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, color: string): void {
  ctx.save();
  // Its shadow on the ground or the sea, off to one side.
  const alpha = ctx.globalAlpha;
  ctx.translate(x + 5, y + 7);
  ctx.rotate(Math.atan2(fy, fx));
  ctx.globalAlpha = alpha * 0.25;
  ctx.fillStyle = '#000';
  ctx.fillRect(-4, -0.8, 8, 1.6);
  ctx.fillRect(-0.5, -4.5, 2, 9);
  ctx.restore();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  ctx.scale(1.7, 1.7);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(5.5, 0);
  ctx.lineTo(1.5, -1.1);
  ctx.lineTo(1, -5.5);
  ctx.lineTo(-0.8, -5.5);
  ctx.lineTo(-0.8, -1);
  ctx.lineTo(-4, -0.8);
  ctx.lineTo(-4.6, -2.4);
  ctx.lineTo(-5.4, -2.4);
  ctx.lineTo(-5.4, 2.4);
  ctx.lineTo(-4.6, 2.4);
  ctx.lineTo(-4, 0.8);
  ctx.lineTo(-0.8, 1);
  ctx.lineTo(-0.8, 5.5);
  ctx.lineTo(1, 5.5);
  ctx.lineTo(1.5, 1.1);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(8,14,18,0.85)';
  ctx.lineWidth = 0.7;
  ctx.stroke();
  ctx.restore();
}

/** A four-engined bomber seen from below its height: straight, long wings, four nacelles, a tall fin; no shadow, being high. */
function bomber(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  ctx.scale(1.25, 1.25);
  ctx.fillStyle = color;
  ctx.beginPath();
  // Fuselage, nose forward (+x).
  ctx.moveTo(9, 0);
  ctx.quadraticCurveTo(8.4, -1.1, 6.5, -1.1);
  ctx.lineTo(-7, -0.8);
  ctx.lineTo(-9, -0.4);
  ctx.lineTo(-9, 0.4);
  ctx.lineTo(-7, 0.8);
  ctx.lineTo(6.5, 1.1);
  ctx.quadraticCurveTo(8.4, 1.1, 9, 0);
  ctx.closePath();
  // Wings: long and narrow, a little swept on the leading edge.
  ctx.moveTo(2.6, -1);
  ctx.lineTo(0.4, -10.5);
  ctx.lineTo(-0.9, -10.5);
  ctx.lineTo(-0.6, -1);
  ctx.closePath();
  ctx.moveTo(2.6, 1);
  ctx.lineTo(0.4, 10.5);
  ctx.lineTo(-0.9, 10.5);
  ctx.lineTo(-0.6, 1);
  ctx.closePath();
  // Tailplane.
  ctx.moveTo(-6.4, -0.7);
  ctx.lineTo(-7.6, -4);
  ctx.lineTo(-8.5, -4);
  ctx.lineTo(-8.3, -0.6);
  ctx.closePath();
  ctx.moveTo(-6.4, 0.7);
  ctx.lineTo(-7.6, 4);
  ctx.lineTo(-8.5, 4);
  ctx.lineTo(-8.3, 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(8,14,18,0.85)';
  ctx.lineWidth = 0.55;
  ctx.stroke();
  // Four engine nacelles forward of the wing.
  for (const side of [-1, 1])
    for (const out of [3.4, 6.6]) {
      ctx.beginPath();
      ctx.ellipse(2.6 - out * 0.08, side * out, 1.5, 0.55, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
  ctx.restore();
}

function gun(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, color: string, mag: number): void {
  const s = Math.min(1.7, mag);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.9 * s;
  ctx.beginPath();
  ctx.moveTo(-2.5 * s, 0);
  ctx.lineTo(5 * s, 0);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-1 * s, -2.8 * s, 1.5 * s, 0, TAU);
  ctx.arc(-1 * s, 2.8 * s, 1.5 * s, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function tank(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  ctx.fillStyle = color;
  ctx.fillRect(-4, -2.6, 8, 5.2);
  ctx.strokeStyle = 'rgba(8,14,18,0.85)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(-4, -2.6, 8, 5.2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(1, 0);
  ctx.lineTo(7, 0);
  ctx.stroke();
  ctx.restore();
}

/** A landing craft's length on the chart: larger than life from far off, so that a wave of them can be read. */
function craftLength(kmToPx: (km: number) => number): number {
  return Math.max(12, Math.min(18, kmToPx(0.04)));
}

/** A landing craft in plan: a box with a square bow, the ramp across it, the well deck open. */
function craft(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, len: number, color: string, under: boolean, t: number): void {
  const beam = len * 0.2;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  if (under) {
    const alpha = ctx.globalAlpha;
    ctx.globalAlpha = alpha * (0.3 + 0.08 * Math.sin(t * 5));
    ctx.strokeStyle = '#dcecf2';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, -beam * 0.7);
    ctx.lineTo(-len * 1.1, -beam * 1.9);
    ctx.moveTo(-len * 0.5, beam * 0.7);
    ctx.lineTo(-len * 1.1, beam * 1.9);
    ctx.stroke();
    ctx.globalAlpha = alpha;
  }
  ctx.fillStyle = color;
  ctx.fillRect(-len * 0.5, -beam, len, beam * 2);
  ctx.strokeStyle = 'rgba(8,14,18,0.9)';
  ctx.lineWidth = 0.9;
  ctx.strokeRect(-len * 0.5, -beam, len, beam * 2);
  ctx.fillStyle = 'rgba(8,14,18,0.55)';
  ctx.fillRect(-len * 0.18, -beam * 0.6, len * 0.52, beam * 1.2);
  ctx.beginPath();
  ctx.moveTo(len * 0.5, -beam);
  ctx.lineTo(len * 0.5, beam);
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
}

/** A glider in plan: a long straight wing well forward on a slender body. Down, it casts no shadow. */
function glider(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, color: string, down: boolean): void {
  if (!down) {
    // In the air: its shadow on the ground, off to one side.
    ctx.save();
    ctx.translate(x + 5, y + 7);
    ctx.rotate(Math.atan2(fy, fx));
    ctx.globalAlpha *= 0.22;
    ctx.fillStyle = '#000';
    ctx.fillRect(-6, -0.8, 12, 1.6);
    ctx.fillRect(1, -8, 2, 16);
    ctx.restore();
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(8,14,18,0.85)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(6.5, 0);
  ctx.lineTo(4, -1.1);
  ctx.lineTo(3.2, -8.5);
  ctx.lineTo(1.2, -8.5);
  ctx.lineTo(1, -1);
  ctx.lineTo(-6, -0.6);
  ctx.lineTo(-6.4, -2.6);
  ctx.lineTo(-7.4, -2.6);
  ctx.lineTo(-7.4, 2.6);
  ctx.lineTo(-6.4, 2.6);
  ctx.lineTo(-6, 0.6);
  ctx.lineTo(1, 1);
  ctx.lineTo(1.2, 8.5);
  ctx.lineTo(3.2, 8.5);
  ctx.lineTo(4, 1.1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/** A tank afloat: little of it shows but the screen it floats in, and the wake it leaves. */
function swimmer(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, color: string, t: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  const alpha = ctx.globalAlpha;
  ctx.globalAlpha = alpha * (0.28 + 0.08 * Math.sin(t * 4));
  ctx.strokeStyle = '#dcecf2';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-4, -2.4);
  ctx.lineTo(-11, -5.5);
  ctx.moveTo(-4, 2.4);
  ctx.lineTo(-11, 5.5);
  ctx.stroke();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(8,14,18,0.6)';
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 5, 3.2, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
