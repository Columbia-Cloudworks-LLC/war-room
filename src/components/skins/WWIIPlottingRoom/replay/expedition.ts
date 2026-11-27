import type { ForceKind, ReplayPace, Surface } from '../../../../types/briefing';
import type { XY } from '../works';

/**
 * An expedition on the field canvas: sledge parties in harness, pony strings, dog teams and motor
 * sledges; the tents they pitch, the tracks and camps they leave on the snow; the surface round
 * them; blizzard, drift and the frost of a very cold day. Plain drawing functions called by
 * `Field`. Everything is a picture: how many go and where they stand comes from the replay, the
 * look of a man in his harness or of a sastrugi field is the skin's, and its legend says so.
 * Fact-free.
 */

export const EXPEDITION = new Set<ForceKind>(['SLEDGE_PARTY', 'PONIES', 'DOG_TEAM', 'MOTOR_SLEDGE']);

const TAU = Math.PI * 2;
const SNOW = '#e9eef1';
const CANVAS = '#d6caa6';
const PONY = '#cdb48a';
const DOG = '#c9c1b2';
const IRON = '#3a3d3a';
const OUTLINE = 'rgba(8,14,18,0.85)';
/** Dogs drawn to a team: a picture of a team, not a count of one. */
const DOGS_A_TEAM = 11;

/** A number from 0 to 1 that is always the same for the same pair. */
const hash2 = (i: number, j: number) => {
  const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Pixels to a figure unit (about half a metre, larger than life from far off). A man is drawn three
 * units across the shoulders, a sledge ten long.
 */
export function figureUnit(kmToPx: (km: number) => number): number {
  return Math.max(1.1, Math.min(3.4, 1.6 + Math.log2(Math.max(1e-6, kmToPx(1)) / 40) * 0.55));
}

/** Close enough to draw each man, pony and dog as such. */
export const detailed = (u: number) => u >= 1.5;

/** How many marks an expedition force is drawn with: its men, ponies, dogs or motors. */
export function expeditionCount(kind: ForceKind, strength: number | undefined, counted: string | undefined, members: number): number {
  switch (kind) {
    case 'SLEDGE_PARTY':
      return Math.max(1, Math.min(16, Math.round(strength ?? (members || 4))));
    case 'PONIES':
      return Math.max(1, Math.min(20, Math.round(strength ?? 4)));
    case 'DOG_TEAM':
      return Math.max(4, Math.min(44, Math.round(counted === 'teams' ? (strength ?? 2) * DOGS_A_TEAM : (strength ?? 22))));
    default:
      return Math.max(1, Math.min(6, Math.round(strength ?? 1)));
  }
}

const teamsOf = (n: number) => Math.max(1, Math.round(n / DOGS_A_TEAM));

/**
 * Where each mark stands about the force's position, in px, facing (fx, fy). A party hauls ahead of
 * its sledge in a fan, or walks beside it under sail; ponies go in a string, each with its sledge;
 * dogs run in pairs on a centre trace; motors tow their sledges in column. `visible` men of a party
 * close up the fan as others fall out.
 */
export function expeditionSlots(kind: ForceKind, n: number, visible: number, u: number, fx: number, fy: number, pace: ReplayPace | 'ROUT' | undefined, camped: boolean): { slots: Float32Array; rx: number; ry: number } {
  const slots = new Float32Array(n * 2);
  const [ax, ay] = [-fy, fx];
  const put = (i: number, along: number, across: number) => {
    slots[i * 2] = fx * along * u + ax * across * u;
    slots[i * 2 + 1] = fy * along * u + ay * across * u;
  };
  let reach = 12;
  if (kind === 'SLEDGE_PARTY') {
    const v = Math.max(1, Math.min(n, visible));
    for (let i = 0; i < n; i++) {
      if (camped || i >= v) put(i, -2, 0);
      else if (pace === 'SAIL') put(i, -1.5 - Math.floor(i / 2) * 3.2, (i % 2 ? 1 : -1) * 3.4);
      else {
        // In their traces ahead of the sledge, a little fanned.
        const perRank = v <= 6 ? v : Math.ceil(v / 2);
        const row = Math.floor(i / perRank);
        const col = i % perRank;
        const inRank = Math.min(perRank, v - row * perRank);
        const across = (col - (inRank - 1) / 2) * (pace === 'SKI' ? 3.7 : 3.1);
        put(i, 8.5 - row * 3.4 - Math.abs(across) * 0.18, across);
      }
    }
    reach = 14;
  } else if (kind === 'PONIES') {
    if (camped) {
      // Picketed in a row behind a wall of snow.
      for (let i = 0; i < n; i++) put(i, -11, (i - (n - 1) / 2) * 3.6);
      reach = Math.max(12, n * 1.8 + 4);
    } else {
      const files = n > 6 ? 2 : 1;
      const rows = Math.ceil(n / files);
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / files);
        put(i, ((rows - 1) / 2 - row) * 19 + 4, files > 1 ? (i % 2 ? 5 : -5) : 0);
      }
      reach = (rows * 19) / 2 + 8;
    }
  } else if (kind === 'DOG_TEAM') {
    const teams = teamsOf(n);
    const per = Math.ceil(n / teams);
    for (let i = 0; i < n; i++) {
      const t = Math.floor(i / per);
      const k = i % per;
      if (camped) put(i, -10 - t * 4, ((k % per) - (per - 1) / 2) * 2);
      else {
        const pairs = Math.ceil(per / 2);
        put(i, (pairs - 1 - Math.floor(k / 2)) * 3.4, (t - (teams - 1) / 2) * 10 + (k % 2 ? 1.25 : -1.25));
      }
    }
    reach = Math.max(14, teams * 5 + 6);
  } else {
    for (let i = 0; i < n; i++) put(i, ((n - 1) / 2 - i) * 36 + 8, 0);
    reach = (n * 36) / 2 + 6;
  }
  const r = reach * u;
  return { slots, rx: r, ry: r };
}

/** One man in plan: shoulders, head (forward of them as he leans into the harness), and his ski. */
function man(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, u: number, color: string, lean: number, ski: boolean, step: number, detail: boolean): void {
  const [ax, ay] = [-fy, fx];
  if (!detail) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(1.5, 1.2 * u), 0, TAU);
    ctx.fill();
    return;
  }
  if (ski) {
    // Two narrow boards, sliding by turns.
    ctx.strokeStyle = '#b79a6a';
    ctx.lineWidth = Math.max(0.6, 0.4 * u);
    ctx.beginPath();
    for (const side of [-1, 1]) {
      const slide = Math.sin(step + (side > 0 ? Math.PI : 0)) * 0.9;
      const [bx, by] = [x + ax * side * 0.55 * u + fx * slide * u, y + ay * side * 0.55 * u + fy * slide * u];
      ctx.moveTo(bx - fx * 2.6 * u, by - fy * 2.6 * u);
      ctx.lineTo(bx + fx * 2.9 * u, by + fy * 2.9 * u);
    }
    ctx.stroke();
  }
  // His shadow on the snow.
  ctx.fillStyle = 'rgba(4,8,12,0.28)';
  ctx.beginPath();
  ctx.ellipse(x + 0.8 * u, y + 0.9 * u, 1.6 * u, 1.1 * u, Math.atan2(fy, fx), 0, TAU);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.ellipse(x, y, 0.85 * u, 1.55 * u, Math.atan2(fy, fx), 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Head, in a balaclava or a helmet: forward of the shoulders by how hard he leans.
  ctx.fillStyle = '#e6dcc4';
  ctx.beginPath();
  ctx.arc(x + fx * lean * u, y + fy * lean * u, 0.72 * u, 0, TAU);
  ctx.fill();
  ctx.stroke();
}

/** A loaded sledge in plan, its bow at (x, y) and its length running back. With `sail`, a square sail on a mast near the bow. */
function sledge(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, u: number, load: string, detail: boolean, sail?: { flap: number }): void {
  const len = 10 * u;
  const half = 1.3 * u;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  if (!detail) {
    ctx.fillStyle = load;
    ctx.fillRect(-len * 0.8, -half * 0.9, len * 0.8, half * 1.8);
    ctx.restore();
    return;
  }
  ctx.fillStyle = 'rgba(4,8,12,0.28)';
  ctx.fillRect(-len + 0.8 * u, -half + 0.9 * u, len, half * 2);
  // Runners, turned up at the bow.
  ctx.strokeStyle = '#7d6a4a';
  ctx.lineWidth = Math.max(0.7, 0.35 * u);
  ctx.beginPath();
  for (const s of [-1, 1]) {
    ctx.moveTo(-len, s * half);
    ctx.lineTo(-0.8 * u, s * half);
    ctx.quadraticCurveTo(0.4 * u, s * half, 0.4 * u, 0);
  }
  ctx.stroke();
  // The load under its cover, lashed.
  ctx.fillStyle = load;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 0.6;
  ctx.fillRect(-len * 0.86, -half * 0.85, len * 0.74, half * 1.7);
  ctx.strokeRect(-len * 0.86, -half * 0.85, len * 0.74, half * 1.7);
  ctx.strokeStyle = 'rgba(60,46,28,0.75)';
  ctx.beginPath();
  for (const k of [0.25, 0.5, 0.75]) {
    ctx.moveTo(-len * 0.86 + len * 0.74 * k, -half * 0.85);
    ctx.lineTo(-len * 0.86 + len * 0.74 * k, half * 0.85);
  }
  ctx.stroke();
  ctx.restore();
  if (sail) {
    // A square sail seen from above: its yard across the sledge at the mast, the canvas bellied out ahead by the following wind.
    const [mx, my] = [x - fx * 2.6 * u, y - fy * 2.6 * u];
    const [ax, ay] = [-fy, fx];
    const half = 4.2 * u;
    const belly = (2.4 + sail.flap * 0.35) * u;
    ctx.fillStyle = 'rgba(4,8,12,0.25)';
    ctx.beginPath();
    ctx.moveTo(mx - ax * half + 2 * u, my - ay * half + 2.4 * u);
    ctx.quadraticCurveTo(mx + fx * belly * 2 + 2 * u, my + fy * belly * 2 + 2.4 * u, mx + ax * half + 2 * u, my + ay * half + 2.4 * u);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f1ead6';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(mx - ax * half, my - ay * half);
    ctx.quadraticCurveTo(mx + fx * belly * 2, my + fy * belly * 2, mx + ax * half, my + ay * half);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // The yard, and the mast at its middle.
    ctx.strokeStyle = '#6d5a3c';
    ctx.lineWidth = Math.max(1, 0.5 * u);
    ctx.beginPath();
    ctx.moveTo(mx - ax * half * 1.05, my - ay * half * 1.05);
    ctx.lineTo(mx + ax * half * 1.05, my + ay * half * 1.05);
    ctx.stroke();
    ctx.fillStyle = '#6d5a3c';
    ctx.beginPath();
    ctx.arc(mx, my, 0.55 * u, 0, TAU);
    ctx.fill();
  }
}

/** A pony in plan, with a rug over its back; `down`: lying on its side where it fell. */
function pony(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, u: number, detail: boolean, down = false, step = 0): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx) + (down ? 1.25 : 0));
  if (!detail) {
    ctx.fillStyle = down ? '#6c6152' : PONY;
    ctx.beginPath();
    ctx.ellipse(0, 0, 2.4 * u, 1 * u, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
    return;
  }
  ctx.fillStyle = 'rgba(4,8,12,0.28)';
  ctx.beginPath();
  ctx.ellipse(0.8 * u, 0.9 * u, 2.6 * u, 1.2 * u, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 0.7;
  if (down) {
    // On its side: the legs out stiff.
    ctx.strokeStyle = '#5d5345';
    ctx.lineWidth = 0.55 * u;
    ctx.beginPath();
    for (const lx of [-1.4, -0.9, 1.1, 1.6]) {
      ctx.moveTo(lx * u, 0.6 * u);
      ctx.lineTo((lx + 0.3) * u, 2.4 * u);
    }
    ctx.stroke();
  } else {
    // Legs going by turns.
    ctx.strokeStyle = '#5d5345';
    ctx.lineWidth = 0.4 * u;
    ctx.beginPath();
    [-1.5, -1.1, 1.2, 1.6].forEach((lx, i) => {
      const swing = Math.sin(step + i * 1.7) * 0.5;
      ctx.moveTo(lx * u, (i % 2 ? 0.9 : -0.9) * u);
      ctx.lineTo((lx + swing) * u, (i % 2 ? 1.5 : -1.5) * u);
    });
    ctx.stroke();
  }
  ctx.fillStyle = down ? '#8f826d' : PONY;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.ellipse(0, 0, 2.7 * u, 1.15 * u, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Head and neck.
  ctx.beginPath();
  ctx.ellipse(3.1 * u, 0, 1.15 * u, 0.55 * u, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // The rug.
  if (!down) {
    ctx.fillStyle = 'rgba(62,72,96,0.55)';
    ctx.fillRect(-1.2 * u, -0.85 * u, 1.9 * u, 1.7 * u);
  }
  ctx.restore();
}

/** A dog in plan; `down`: lying where it fell; `curled`: asleep in the snow. */
function dog(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, u: number, detail: boolean, down = false, curled = false): void {
  if (!detail || curled) {
    ctx.fillStyle = down ? '#5f554a' : DOG;
    ctx.beginPath();
    if (curled) ctx.arc(x, y, Math.max(0.9, 0.75 * u), 0, TAU);
    else ctx.ellipse(x, y, Math.max(1, 0.9 * u), Math.max(0.6, 0.45 * u), Math.atan2(fy, fx) + (down ? 1.4 : 0), 0, TAU);
    ctx.fill();
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx) + (down ? 1.4 : 0));
  ctx.fillStyle = down ? '#6d6256' : DOG;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 1.45 * u, 0.62 * u, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1.6 * u, 0, 0.5 * u, 0, TAU);
  ctx.fill();
  // The tail curled over the back.
  ctx.strokeStyle = down ? '#5f554a' : '#a3927a';
  ctx.lineWidth = 0.35 * u;
  ctx.beginPath();
  ctx.arc(-1.3 * u, -0.2 * u, 0.45 * u, 0.5, 3.6);
  ctx.stroke();
  ctx.restore();
}

/** A motor sledge in plan: a boxed engine on its tracks. `dead`: left where it stopped, drifting over. */
function motor(ctx: CanvasRenderingContext2D, x: number, y: number, fx: number, fy: number, u: number, color: string, detail: boolean, dead: boolean, clock: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(fy, fx));
  const [L, W] = [7.5 * u, 3.4 * u];
  if (!detail) {
    ctx.fillStyle = dead ? '#55574f' : IRON;
    ctx.fillRect(-L / 2, -W / 2, L, W);
    ctx.fillStyle = color;
    ctx.fillRect(L * 0.1, -W / 2, L * 0.4, W);
    ctx.restore();
    return;
  }
  ctx.fillStyle = 'rgba(4,8,12,0.3)';
  ctx.fillRect(-L / 2 + u, -W / 2 + u, L, W);
  // The tracks, with their cleats crawling round when it moves.
  ctx.fillStyle = '#23241f';
  ctx.fillRect(-L / 2, -W / 2 - 0.3 * u, L, 0.9 * u);
  ctx.fillRect(-L / 2, W / 2 - 0.6 * u, L, 0.9 * u);
  ctx.strokeStyle = '#5a5c55';
  ctx.lineWidth = 0.4;
  ctx.beginPath();
  const crawl = dead ? 0 : (clock * 6) % 1;
  for (let k = 0; k < 9; k++) {
    const cx = -L / 2 + ((k + crawl) / 9) * L;
    ctx.moveTo(cx, -W / 2 - 0.3 * u);
    ctx.lineTo(cx, -W / 2 + 0.6 * u);
    ctx.moveTo(cx, W / 2 - 0.6 * u);
    ctx.lineTo(cx, W / 2 + 0.3 * u);
  }
  ctx.stroke();
  ctx.fillStyle = dead ? '#5d5f58' : IRON;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 0.7;
  ctx.fillRect(-L * 0.42, -W * 0.36, L * 0.84, W * 0.72);
  ctx.strokeRect(-L * 0.42, -W * 0.36, L * 0.84, W * 0.72);
  // The engine casing, in the side's colour; on a dead one, snow lying on it.
  ctx.fillStyle = dead ? 'rgba(160,166,170,0.8)' : color;
  ctx.fillRect(L * 0.02, -W * 0.28, L * 0.34, W * 0.56);
  if (dead) {
    ctx.fillStyle = 'rgba(233,238,241,0.75)';
    ctx.beginPath();
    ctx.ellipse(-L * 0.35, W * 0.3, L * 0.3, W * 0.35, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/** A pyramid tent, standing up off the chart: `p` how far it is pitched, `drift` how high the snow has piled on its lee. */
function tent(ctx: CanvasRenderingContext2D, x: number, y: number, u: number, p: number, drift: number, lee: XY, detail: boolean): void {
  const half = 4.6 * u;
  const hgt = 9 * u * Math.max(0.15, p);
  ctx.fillStyle = 'rgba(4,8,12,0.3)';
  ctx.beginPath();
  ctx.ellipse(x + 2 * u, y + 0.6 * u, half * 1.3, half * 0.38, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = CANVAS;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(x - half, y);
  ctx.lineTo(x, y - hgt);
  ctx.lineTo(x + half, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // The shaded side.
  ctx.fillStyle = 'rgba(20,24,30,0.28)';
  ctx.beginPath();
  ctx.moveTo(x, y - hgt);
  ctx.lineTo(x + half, y);
  ctx.lineTo(x + half * 0.25, y);
  ctx.closePath();
  ctx.fill();
  if (detail && p > 0.8) {
    // The poles crossing at the peak, and the valance with snow on it.
    ctx.strokeStyle = '#6d5a3c';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(x - 1.1 * u, y - hgt - 1.4 * u);
    ctx.lineTo(x + 1.1 * u, y - hgt + 1.4 * u);
    ctx.moveTo(x + 1.1 * u, y - hgt - 1.4 * u);
    ctx.lineTo(x - 1.1 * u, y - hgt + 1.4 * u);
    ctx.stroke();
    ctx.fillStyle = SNOW;
    ctx.fillRect(x - half - 0.6 * u, y - 0.7 * u, half * 2 + 1.2 * u, 1.1 * u);
  }
  if (drift > 0) {
    // Snow piling up on the side away from the wind, burying the foot of the tent.
    const [lx] = lee;
    const side = lx >= 0 ? 1 : -1;
    const dh = drift * 3.4 * u;
    ctx.fillStyle = 'rgba(232,238,242,0.96)';
    ctx.strokeStyle = 'rgba(70,82,94,0.55)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(x - half * 0.75 * side, y + 0.3 * u);
    ctx.quadraticCurveTo(x - half * 0.1 * side, y - dh * 0.6, x + half * 0.45 * side, y - dh);
    ctx.quadraticCurveTo(x + half * (1 + drift * 0.6) * side, y - dh * 0.55, x + half * (1.3 + drift * 1.1) * side, y + 0.5 * u);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

/** Ski stuck upright in the snow by a tent. */
function skis(ctx: CanvasRenderingContext2D, x: number, y: number, u: number): void {
  ctx.strokeStyle = '#b79a6a';
  ctx.lineWidth = Math.max(0.7, 0.45 * u);
  ctx.beginPath();
  for (const [dx, lean] of [[0, -0.6], [0.7, -0.2], [2.4, 0.5], [3.1, 0.9]] as const) {
    ctx.moveTo(x + dx * u, y);
    ctx.lineTo(x + (dx + lean) * u, y - 7 * u);
  }
  ctx.stroke();
}

export interface PartyDraw {
  kind: ForceKind;
  /** Each mark's place on the chart. */
  marks: XY[];
  /** Which marks are standing. */
  standing: boolean[];
  cx: number;
  cy: number;
  fx: number;
  fy: number;
  u: number;
  color: string;
  pace: ReplayPace | 'ROUT' | undefined;
  camped: boolean;
  campP: number;
  /** Snow drifting up against a pitched tent, 0 to 1. */
  drift: number;
  /** The way the wind blows across the chart (downwind), when it blows. */
  lee: XY;
  /** Left where it stopped. */
  derelict: boolean;
  clock: number;
  /** Where each man's head is, for his breath: filled in as the party is drawn. */
  heads: XY[];
}

/** Draws one expedition force: its men, animals or motors, their sledges and traces, or its camp. */
export function drawExpedition(ctx: CanvasRenderingContext2D, d: PartyDraw): void {
  const { kind, marks, standing, fx, fy, u, color, pace, camped, clock } = d;
  const detail = detailed(u);
  const [ax, ay] = [-fy, fx];
  const moving = pace !== undefined;
  const step = moving ? clock * (pace === 'SKI' ? 4.2 : 5.5) : 0;
  if (camped) {
    // The tent, the sledge beside it, the ski stuck upright; the party inside.
    const [tx, ty] = [d.cx, d.cy];
    if (kind === 'SLEDGE_PARTY' || kind === 'PONIES' || kind === 'DOG_TEAM') {
      const [sx, sy] = [tx + ax * 7 * u + fx * 5 * u, ty + ay * 7 * u + fy * 5 * u];
      sledge(ctx, sx, sy, fx, fy, u, CANVAS, detail);
    }
    if (kind === 'PONIES') {
      // Picketed behind a wall of snow blocks to windward.
      ctx.strokeStyle = 'rgba(236,241,244,0.85)';
      ctx.lineWidth = 1.6 * u;
      const ends = marks.filter((_, i) => standing[i]);
      if (ends.length) {
        const [p0, p1] = [ends[0]!, ends[ends.length - 1]!];
        ctx.beginPath();
        ctx.moveTo(p0[0] - ax * 2 * u - fx * 3 * u, p0[1] - ay * 2 * u - fy * 3 * u);
        ctx.lineTo(p1[0] + ax * 2 * u - fx * 3 * u, p1[1] + ay * 2 * u - fy * 3 * u);
        ctx.stroke();
      }
      marks.forEach(([x, y], i) => standing[i] && pony(ctx, x, y, fx, fy, u, detail));
    } else if (kind === 'DOG_TEAM') marks.forEach(([x, y], i) => standing[i] && dog(ctx, x, y, fx, fy, u, detail, false, true));
    else if (kind === 'MOTOR_SLEDGE') marks.forEach(([x, y], i) => standing[i] && motor(ctx, x, y, fx, fy, u, color, detail, false, 0));
    // Men still about, while the tent goes up.
    if (kind === 'SLEDGE_PARTY' && d.campP < 1) {
      ctx.globalAlpha *= 1 - d.campP;
      marks.forEach(([x, y], i) => standing[i] && man(ctx, x, y, fx, fy, u, color, 0, false, 0, detail));
      ctx.globalAlpha /= Math.max(0.001, 1 - d.campP);
    }
    if (kind !== 'MOTOR_SLEDGE') {
      tent(ctx, tx, ty, u, d.campP, d.drift, d.lee, detail);
      if (detail && d.campP > 0.9) skis(ctx, tx - 7.5 * u, ty, u);
    }
    return;
  }
  if (kind === 'SLEDGE_PARTY') {
    const men = marks.filter((_, i) => standing[i]);
    const sail = pace === 'SAIL';
    // The sledge's bow, behind the men (or between them under sail).
    const [bx, by] = [d.cx + fx * (sail ? 3 : 2.2) * u, d.cy + fy * (sail ? 3 : 2.2) * u];
    if (d.derelict) {
      ctx.globalAlpha *= 0.65;
      sledge(ctx, bx, by, fx, fy, u, '#9a9584', detail);
      ctx.globalAlpha /= 0.65;
      return;
    }
    if (detail && !sail && moving) {
      // The traces, taut from each man's harness to the bow.
      ctx.strokeStyle = 'rgba(205,190,150,0.8)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      for (const [x, y] of men) {
        ctx.moveTo(x - fx * 1.2 * u, y - fy * 1.2 * u);
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
    }
    sledge(ctx, bx, by, fx, fy, u, CANVAS, detail, sail ? { flap: Math.sin(clock * 3.1) } : undefined);
    const lean = pace === 'HAUL' ? 1.05 : pace === 'SKI' ? 0.55 : 0.2;
    men.forEach(([x, y], i) => {
      // Hauling, each man surges and checks in his own time.
      const surge = moving && pace !== 'SAIL' ? Math.sin(step + i * 1.9) * 0.35 * u : 0;
      man(ctx, x + fx * surge, y + fy * surge, fx, fy, u, color, lean, pace === 'SKI', step + i * 1.3, detail);
      d.heads.push([x + fx * (surge + lean * u), y + fy * (surge + lean * u)]);
    });
    return;
  }
  if (kind === 'PONIES') {
    marks.forEach(([x, y], i) => {
      if (!standing[i]) return;
      // Its sledge behind on short traces, its leader at its head.
      const [sx, sy] = [x - fx * 4 * u, y - fy * 4 * u];
      if (detail) {
        ctx.strokeStyle = 'rgba(205,190,150,0.7)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(x - fx * 1.6 * u + ax * 0.6 * u, y - fy * 1.6 * u + ay * 0.6 * u);
        ctx.lineTo(sx + ax * 1.2 * u, sy + ay * 1.2 * u);
        ctx.moveTo(x - fx * 1.6 * u - ax * 0.6 * u, y - fy * 1.6 * u - ay * 0.6 * u);
        ctx.lineTo(sx - ax * 1.2 * u, sy - ay * 1.2 * u);
        ctx.stroke();
      }
      sledge(ctx, sx, sy, fx, fy, u, CANVAS, detail);
      pony(ctx, x, y, fx, fy, u, detail, false, step + i);
      const [lx, ly] = [x + fx * 3 * u - ax * 2.2 * u, y + fy * 3 * u - ay * 2.2 * u];
      if (detail) {
        ctx.strokeStyle = 'rgba(205,190,150,0.8)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(x + fx * 3 * u, y + fy * 3 * u);
        ctx.lineTo(lx, ly);
        ctx.stroke();
      }
      man(ctx, lx, ly, fx, fy, u, color, 0.35, false, step + i, detail);
      d.heads.push([lx, ly]);
    });
    return;
  }
  if (kind === 'DOG_TEAM') {
    const n = marks.length;
    const teams = teamsOf(n);
    const per = Math.ceil(n / teams);
    for (let t = 0; t < teams; t++) {
      const team = marks.slice(t * per, (t + 1) * per);
      const up = standing.slice(t * per, (t + 1) * per);
      if (!up.some(Boolean)) continue;
      // The centre trace, from the sledge's bow out to the lead dog.
      const across = (t - (teams - 1) / 2) * 10 * u;
      const [bx, by] = [d.cx + ax * across - fx * 4 * u, d.cy + ay * across - fy * 4 * u];
      const lead = team[team.length - 1] ?? [bx, by];
      if (detail) {
        ctx.strokeStyle = 'rgba(205,190,150,0.75)';
        ctx.lineWidth = 0.55;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(lead[0] + fx * 0.6 * u, lead[1] + fy * 0.6 * u);
        ctx.stroke();
      }
      sledge(ctx, bx, by, fx, fy, u, CANVAS, detail);
      team.forEach(([x, y], k) => {
        if (!up[k]) return;
        const bob = moving ? Math.sin(clock * 11 + k * 2.1) * 0.25 * u : 0;
        dog(ctx, x + fx * bob, y + fy * bob, fx, fy, u, detail);
      });
      // The driver at the handlebars.
      const [dx, dy] = [bx - fx * 10.5 * u, by - fy * 10.5 * u];
      man(ctx, dx, dy, fx, fy, u, color, 0.2, false, 0, detail);
      d.heads.push([dx, dy]);
    }
    return;
  }
  // Motor sledges, each towing two loaded sledges.
  marks.forEach(([x, y], i) => {
    if (!standing[i]) return;
    motor(ctx, x, y, fx, fy, u, color, detail, d.derelict, clock + i);
    for (let k = 0; k < 2; k++) {
      const [sx, sy] = [x - fx * (5.6 + k * 12.5) * u, y - fy * (5.6 + k * 12.5) * u];
      if (detail) {
        ctx.strokeStyle = 'rgba(205,190,150,0.7)';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(sx + fx * 1.6 * u, sy + fy * 1.6 * u);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }
      ctx.globalAlpha *= d.derelict ? 0.7 : 1;
      sledge(ctx, sx - fx * 0.6 * u, sy - fy * 0.6 * u, fx, fy, u, d.derelict ? '#9a9584' : CANVAS, detail);
      ctx.globalAlpha /= d.derelict ? 0.7 : 1;
    }
    if (!d.derelict && moving) d.heads.push([x - ax * 2.6 * u, y - ay * 2.6 * u]);
  });
}

/** The figure of what a fallen pony or dog leaves: lying where it fell. */
export function fallenAnimal(ctx: CanvasRenderingContext2D, kind: ForceKind, x: number, y: number, fx: number, fy: number, u: number): void {
  if (kind === 'PONIES') pony(ctx, x, y, fx, fy, u, detailed(u), true);
  else dog(ctx, x, y, fx, fy, u, detailed(u), true);
}

/** Offset a polyline sideways by `d` px (positive to the left of its run). */
function offset(pts: XY[], d: number): XY[] {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)]!;
    const b = pts[Math.min(pts.length - 1, i + 1)]!;
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0] + (-(b[1] - a[1]) / l) * d, p[1] + ((b[0] - a[0]) / l) * d];
  });
}

/**
 * A track on the snow: the twin lines of runners with footprints between them (hoof prints for
 * ponies, a scuffle of paws for dogs, the broad cleated bands of a motor). Far off, one faint line.
 * `soft`: deep going, a ploughed furrow with the prints sunk in it.
 */
export function drawTrack(ctx: CanvasRenderingContext2D, kind: ForceKind, pts: XY[], u: number, w: number, h: number, soft: boolean): void {
  if (pts.length < 2) return;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  if (Math.max(...xs) < -20 || Math.min(...xs) > w + 20 || Math.max(...ys) < -20 || Math.min(...ys) > h + 20) return;
  // Drop points closer than a pixel: a long track at small scale is mostly repeats.
  const thin: XY[] = [pts[0]!];
  for (const p of pts) {
    const q = thin[thin.length - 1]!;
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.2) thin.push(p);
  }
  if (thin.length < 2) return;
  const line = (p: XY[]) => {
    ctx.beginPath();
    p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  };
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (!detailed(u)) {
    ctx.strokeStyle = 'rgba(222,232,240,0.32)';
    ctx.lineWidth = 1.2;
    line(thin);
    return;
  }
  if (kind === 'MOTOR_SLEDGE') {
    // Two broad cleated bands.
    for (const side of [-1, 1]) {
      const band = offset(thin, side * 1.45 * u);
      ctx.strokeStyle = 'rgba(222,232,240,0.22)';
      ctx.lineWidth = 0.9 * u;
      line(band);
      ctx.strokeStyle = 'rgba(4,8,14,0.4)';
      ctx.lineWidth = 0.9 * u;
      ctx.setLineDash([0.4 * u, 0.9 * u]);
      line(band);
      ctx.setLineDash([]);
    }
    return;
  }
  const gauge = 1.15 * u;
  if (soft) {
    // A furrow ploughed through the soft snow.
    ctx.strokeStyle = 'rgba(4,8,14,0.2)';
    ctx.lineWidth = gauge * 2.6;
    line(thin);
  }
  ctx.strokeStyle = 'rgba(222,232,240,0.3)';
  ctx.lineWidth = Math.max(0.6, 0.3 * u);
  line(offset(thin, gauge));
  line(offset(thin, -gauge));
  // The prints between the runners, as many as the chart can hold.
  let total = 0;
  for (let i = 1; i < thin.length; i++) total += Math.hypot(thin[i]![0] - thin[i - 1]![0], thin[i]![1] - thin[i - 1]![1]);
  const every = Math.max(1.8 * u, total / 2500);
  ctx.fillStyle = soft ? 'rgba(4,8,14,0.5)' : 'rgba(222,232,240,0.26)';
  ctx.beginPath();
  let acc = 0;
  let k = 0;
  for (let i = 1; i < thin.length; i++) {
    const [a, b] = [thin[i - 1]!, thin[i]!];
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (seg <= 0) continue;
    const [tx, ty] = [(b[0] - a[0]) / seg, (b[1] - a[1]) / seg];
    while (acc <= seg) {
      const [x, y] = [a[0] + tx * acc, a[1] + ty * acc];
      if (x > -5 && x < w + 5 && y > -5 && y < h + 5) {
        const side = (k % 2 ? 1 : -1) * gauge * 0.38 * (1 + (hash2(k, 3) - 0.5) * 0.5);
        const r = (soft ? 0.5 : 0.32) * u;
        ctx.moveTo(x - ty * side + r, y + tx * side);
        ctx.ellipse(x - ty * side, y + tx * side, r * 1.3, r, Math.atan2(ty, tx), 0, TAU);
      }
      acc += every;
      k++;
    }
    acc -= seg;
  }
  ctx.fill();
}

/** A camp the party has moved on from: trodden snow and a low cairn. */
export function drawStruckCamp(ctx: CanvasRenderingContext2D, x: number, y: number, u: number): void {
  if (!detailed(u)) {
    ctx.strokeStyle = 'rgba(222,232,240,0.45)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, TAU);
    ctx.stroke();
    return;
  }
  ctx.fillStyle = 'rgba(222,232,240,0.12)';
  ctx.beginPath();
  ctx.ellipse(x, y, 7 * u, 4.5 * u, 0.3, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(222,232,240,0.3)';
  ctx.beginPath();
  for (let i = 0; i < 14; i++) {
    const [px, py] = [x + (hash2(i, 41) - 0.5) * 11 * u, y + (hash2(i, 42) - 0.5) * 7 * u];
    ctx.moveTo(px + 0.4 * u, py);
    ctx.arc(px, py, 0.4 * u, 0, TAU);
  }
  ctx.fill();
  // The cairn: snow blocks heaped, a dark lee.
  ctx.fillStyle = 'rgba(4,8,12,0.3)';
  ctx.beginPath();
  ctx.ellipse(x + 2.6 * u, y + 0.5 * u, 2.6 * u, 0.8 * u, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = SNOW;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(x + 0.6 * u, y + 0.4 * u);
  ctx.quadraticCurveTo(x + 2.6 * u, y - 4.2 * u, x + 4.6 * u, y + 0.4 * u);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

/**
 * The surface round a party, close in: wind-cut ridges, soft dimpled snow, a dull granular sheen of
 * loose crystals, blue glare off ice, the cracks of crevasses. `marks` are the cells to stipple
 * (chart px, with how strongly, 0 to 1), laid on ground that stays put as the camera moves.
 */
export function drawSurface(ctx: CanvasRenderingContext2D, surface: Surface, cells: { x: number; y: number; k: number; s: number; i: number; j: number }[], u: number, wind: XY, glare: { x: number; y: number; r: number }[]): void {
  if (surface === 'ICE') {
    for (const g of glare) {
      const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
      grad.addColorStop(0, 'rgba(150,205,240,0.26)');
      grad.addColorStop(0.6, 'rgba(120,180,225,0.12)');
      grad.addColorStop(1, 'rgba(120,180,225,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r, 0, TAU);
      ctx.fill();
    }
  }
  for (const c of cells) {
    const r1 = hash2(c.i, c.j);
    const r2 = hash2(c.j, c.i + 7);
    const x = c.x + (r1 - 0.5) * c.s;
    const y = c.y + (r2 - 0.5) * c.s;
    switch (surface) {
      case 'SASTRUGI': {
        // A ridge carved by the wind, lying along it: lit on one face, shadowed on the other. Never a ruled field: some cells bare, each ridge its own length and set.
        if (hash2(c.i + 3, c.j - 5) < 0.3) break;
        const len = c.s * (0.25 + r1 * r1 * 0.9);
        const bend = (r2 - 0.5) * len * 0.7;
        const turn = (hash2(c.j, c.i - 2) - 0.5) * 0.5;
        const [wx, wy] = [wind[0] * Math.cos(turn) - wind[1] * Math.sin(turn), wind[0] * Math.sin(turn) + wind[1] * Math.cos(turn)];
        ctx.globalAlpha = 0.6 * c.k;
        ctx.strokeStyle = 'rgba(4,8,14,0.85)';
        ctx.lineWidth = Math.max(1, 0.7 * u);
        ctx.beginPath();
        ctx.moveTo(x - wx * len + 0.8, y - wy * len + 0.9);
        ctx.quadraticCurveTo(x - wy * bend + 0.8, y + wx * bend + 0.9, x + wx * len + 0.8, y + wy * len + 0.9);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(236,242,246,0.9)';
        ctx.lineWidth = Math.max(0.7, 0.45 * u);
        ctx.beginPath();
        ctx.moveTo(x - wx * len, y - wy * len);
        ctx.quadraticCurveTo(x - wy * bend, y + wx * bend, x + wx * len, y + wy * len);
        ctx.stroke();
        break;
      }
      case 'SOFT': {
        // Soft snow, pitted and heaped.
        ctx.globalAlpha = 0.22 * c.k;
        ctx.fillStyle = r1 > 0.5 ? 'rgba(236,242,246,1)' : 'rgba(4,8,14,1)';
        ctx.beginPath();
        ctx.ellipse(x, y, c.s * 0.16, c.s * 0.1, r2 * 3, 0, TAU);
        ctx.fill();
        break;
      }
      case 'CRYSTALS': {
        // A dull sheen of loose grains.
        ctx.globalAlpha = 0.5 * c.k;
        ctx.fillStyle = 'rgba(200,206,210,0.7)';
        ctx.beginPath();
        for (let q = 0; q < 7; q++) {
          const [gx, gy] = [x + (hash2(c.i * 7 + q, c.j) - 0.5) * c.s, y + (hash2(c.j * 7 + q, c.i) - 0.5) * c.s];
          ctx.moveTo(gx + 0.6, gy);
          ctx.arc(gx, gy, 0.45 + hash2(q, c.i + c.j) * 0.5, 0, TAU);
        }
        ctx.fill();
        break;
      }
      case 'ICE': {
        // Streaks of glare on the blue.
        ctx.globalAlpha = 0.45 * c.k;
        ctx.strokeStyle = 'rgba(190,228,250,0.9)';
        ctx.lineWidth = 0.8;
        const len = c.s * 0.3 * (0.5 + r1);
        ctx.beginPath();
        ctx.moveTo(x - len, y + len * 0.2);
        ctx.lineTo(x + len, y - len * 0.2);
        ctx.stroke();
        break;
      }
      case 'CREVASSED': {
        // A crack, roughly across the ice's flow, its lip lit; not every cell has one.
        if (r1 > 0.3) break;
        const ang = 0.45 + (hash2(Math.floor(c.i / 4), Math.floor(c.j / 4)) - 0.5) * 0.5;
        const [cx, cy] = [Math.cos(ang), Math.sin(ang)];
        const len = c.s * (0.9 + r2 * 1.3);
        const pts: XY[] = [];
        for (let q = 0; q <= 8; q++) {
          const t = (q / 8 - 0.5) * 2 * len;
          const jag = (hash2(c.i * 13 + q, c.j * 5) - 0.5) * c.s * 0.14 + Math.sin(q * 0.9 + r1 * 9) * c.s * 0.1;
          pts.push([x + cx * t - cy * jag, y + cy * t + cx * jag]);
        }
        ctx.globalAlpha = 0.85 * c.k;
        ctx.strokeStyle = 'rgba(2,5,10,0.95)';
        ctx.lineWidth = Math.max(1.1, 0.75 * u) * (0.6 + r2 * 0.8);
        ctx.beginPath();
        pts.forEach(([px, py], q) => (q ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
        ctx.stroke();
        ctx.strokeStyle = 'rgba(170,215,240,0.7)';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        pts.forEach(([px, py], q) => (q ? ctx.lineTo(px - cy * 1.4, py + cx * 1.4) : ctx.moveTo(px - cy * 1.4, py + cx * 1.4)));
        ctx.stroke();
        break;
      }
      default:
        break;
    }
  }
  ctx.globalAlpha = 1;
}

/** Wind-driven snow across the whole chart, thick enough that nothing far off can be seen; `focus` is where the eye is, and a little can be made out round it. */
export function drawBlizzard(ctx: CanvasRenderingContext2D, w: number, h: number, clock: number, wind: XY, force: number, focus: XY, calm: boolean): void {
  const [wx, wy] = wind;
  const thick = Math.max(0.55, Math.min(1, (force - 5) / 5 + 0.6));
  // The veil: whiter the further from where the eye is.
  const r0 = Math.min(w, h) * 0.12;
  const r1 = Math.max(w, h) * 0.62;
  const veil = ctx.createRadialGradient(focus[0], focus[1], r0, focus[0], focus[1], r1);
  veil.addColorStop(0, `rgba(206,214,222,${0.3 * thick})`);
  veil.addColorStop(0.45, `rgba(214,221,228,${0.6 * thick})`);
  veil.addColorStop(1, `rgba(222,228,234,${0.86 * thick})`);
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, w, h);
  // Gusts: bands of thicker snow sweeping through.
  for (let g = 0; g < 4; g++) {
    const span = w + h;
    const along = ((hash2(g, 9) * span + clock * (260 + g * 40)) % (span * 1.4)) - span * 0.2;
    const [gx, gy] = [w / 2 + wx * (along - span / 2), h / 2 + wy * (along - span / 2)];
    const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, 260);
    grad.addColorStop(0, `rgba(230,236,240,${0.22 * thick})`);
    grad.addColorStop(1, 'rgba(230,236,240,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(gx - 260, gy - 260, 520, 520);
  }
  // The flying snow: short streaks along the wind, each wavering a little, and flakes between them.
  const n = calm ? 220 : Math.round(Math.min(1500, (w * h) / 800));
  const W = w + 80;
  const H = h + 80;
  const where = (i: number): XY => {
    const speed = 380 + hash2(i, 1) * 420;
    const t = clock * speed;
    let x = (hash2(i, 2) * W + wx * t) % W;
    let y = (hash2(i, 3) * H + wy * t) % H;
    if (x < 0) x += W;
    if (y < 0) y += H;
    const waver = Math.sin(clock * 7 + i) * 2.5;
    return [x - 40 - wy * waver, y - 40 + wx * waver];
  };
  ctx.lineCap = 'round';
  for (const [width, alpha] of [
    [0.8, 0.5],
    [1.5, 0.7],
  ] as const) {
    ctx.strokeStyle = `rgba(246,249,251,${alpha * thick + 0.1})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (let i = width > 1 ? 1 : 0; i < n; i += 3) {
      const [x, y] = where(i);
      const len = 3 + hash2(i, 4) * 11;
      ctx.moveTo(x, y);
      ctx.lineTo(x - wx * len, y - wy * len);
    }
    ctx.stroke();
  }
  ctx.fillStyle = `rgba(246,249,251,${0.6 * thick + 0.1})`;
  ctx.beginPath();
  for (let i = 2; i < n; i += 3) {
    const [x, y] = where(i);
    const r = 0.6 + hash2(i, 5) * 0.9;
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, TAU);
  }
  ctx.fill();
}

/** Snow blowing low along the surface under a clearer sky: long wisps streaming with the wind. */
export function drawDrift(ctx: CanvasRenderingContext2D, w: number, h: number, clock: number, wind: XY, calm: boolean): void {
  const [wx, wy] = wind;
  const [px, py] = [-wy, wx];
  const n = calm ? 24 : Math.round(Math.min(120, (w * h) / 9000));
  const W = w + 300;
  const H = h + 300;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const speed = 90 + hash2(i, 11) * 110;
    const t = clock * speed;
    let x = (hash2(i, 12) * W + wx * t) % W;
    let y = (hash2(i, 13) * H + wy * t) % H;
    if (x < 0) x += W;
    if (y < 0) y += H;
    x -= 150;
    y -= 150;
    const len = 50 + hash2(i, 14) * 120;
    const pts: XY[] = [];
    for (let q = 0; q <= 10; q++) {
      const s = q / 10;
      const wave = Math.sin(s * 5 + clock * 2.2 + i) * 4 * (1 - s);
      pts.push([x - wx * len * s + px * wave, y - wy * len * s + py * wave]);
    }
    const a = 0.08 + hash2(i, 15) * 0.12;
    for (const [width, alpha] of [
      [5 + hash2(i, 16) * 4, a * 0.35],
      [1 + hash2(i, 16) * 1.4, a],
    ] as const) {
      ctx.strokeStyle = `rgba(236,242,246,${alpha})`;
      ctx.lineWidth = width;
      ctx.beginPath();
      pts.forEach(([qx, qy], q) => (q ? ctx.lineTo(qx, qy) : ctx.moveTo(qx, qy)));
      ctx.stroke();
    }
  }
}

/** Frost on the glass over the chart: feathers of rime growing in from the edges, the more the colder. `k` 0 to 1. */
export function drawFrost(ctx: CanvasRenderingContext2D, w: number, h: number, k: number): void {
  if (k <= 0) return;
  const depth = 30 + 90 * k;
  const edges: [number, number, number, number][] = [
    [0, 0, 0, depth],
    [0, h, 0, h - depth],
    [0, 0, depth, 0],
    [w, 0, w - depth, 0],
  ];
  for (const [x0, y0, x1, y1] of edges) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, `rgba(226,236,244,${0.32 * k})`);
    g.addColorStop(1, 'rgba(226,236,244,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  // Feathers: a stem from the edge, barbs off it, and barbs off those.
  ctx.strokeStyle = `rgba(236,244,250,${0.35 + 0.3 * k})`;
  ctx.lineWidth = 0.7;
  ctx.lineCap = 'round';
  const n = Math.round(10 + 34 * k);
  ctx.beginPath();
  const fern = (x: number, y: number, ang: number, len: number, depthLeft: number, seed: number) => {
    const [ex, ey] = [x + Math.cos(ang) * len, y + Math.sin(ang) * len];
    ctx.moveTo(x, y);
    ctx.lineTo(ex, ey);
    if (depthLeft <= 0) return;
    const barbs = 4;
    for (let b = 1; b <= barbs; b++) {
      const t = b / (barbs + 1);
      const [bx, by] = [x + (ex - x) * t, y + (ey - y) * t];
      for (const side of [-1, 1]) fern(bx, by, ang + side * (0.75 + hash2(seed, b) * 0.3), len * 0.36 * (1 - t * 0.5), depthLeft - 1, seed * 3 + b + (side > 0 ? 1 : 0));
    }
  };
  for (let i = 0; i < n; i++) {
    const side = i % 4;
    const t = hash2(i, 51);
    const len = (14 + hash2(i, 52) * 40) * (0.4 + k);
    const jitter = (hash2(i, 53) - 0.5) * 0.9;
    if (side === 0) fern(t * w, 0, Math.PI / 2 + jitter, len, 2, i);
    else if (side === 1) fern(t * w, h, -Math.PI / 2 + jitter, len, 2, i);
    else if (side === 2) fern(0, t * h, jitter, len, 2, i);
    else fern(w, t * h, Math.PI + jitter, len, 2, i);
  }
  ctx.stroke();
}
