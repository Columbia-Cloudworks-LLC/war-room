import { useEffect, useMemo, useRef, useState } from 'react';
import type { GeoPoint, WeatherKind, WeatherPicture } from '../../../types/briefing';
import { offsetKm, weatherAt, type WeatherMoment } from '../../../lib/weather';
import { free, textBox, textWidth, type Box } from './labels';
import { loopPath, rng } from './seeded';

/**
 * Weather on the chart, drawn the way a rainfall radar shows it: soft cells
 * that add up to a field, cut into bands so the heavy cores stand out, and
 * drifting the way the weather moves. The colours are the plotting room's own.
 *
 * Pure presentation. The data says what the weather is, how hard, roughly
 * where and which way it moves; where each cell sits inside that extent is
 * drawn from a seed made of the system's id, so the same weather always looks
 * the same and any sentence can be jumped to. Nothing here is a record of
 * where rain actually fell, and the legend says so.
 *
 *   RAIN, STORM  banded radar field; a storm's cores flicker with lightning
 *   SNOW         the field in cold whites, sown with the forecaster's snow stars
 *   CLOUD        the same field in greys, flatter
 *   FOG          a pale veil ruled with the forecaster's fog bars
 *   DUST         an ochre field streaked along the wind
 *   WIND         arrows running with the wind, no field
 *   MUD          a still, earth-coloured stain with marsh marks: ground, not sky
 *   HEAT         a faint warm wash with shimmer lines
 *   FAIR         a dashed outline round the break in the weather, the chart a little lighter inside
 */

type XY = [number, number];

interface Cell {
  /** Round systems: east and north of the centre, in radii. Bands: along the line (0 to 1) and across it, in widths. */
  u: number;
  v: number;
  /** Size, in radii or widths. */
  r: number;
  weight: number;
  phase: number;
  period: number;
}

const layouts = new Map<string, Cell[]>();
function cellsFor(systemId: string, round: boolean): Cell[] {
  const key = `${systemId}|${round}`;
  const known = layouts.get(key);
  if (known) return known;
  const rand = rng(key);
  const cells: Cell[] = [];
  // Many small cells of uneven strength, so the field comes out ragged, with a few hard cores, as radar shows rain.
  const count = round ? 64 : 84;
  for (let i = 0; i < count; i++) {
    const core = 0.45 + 0.55 * rand() * rand() * 2;
    if (round) {
      const a = rand() * 2 * Math.PI;
      const d = Math.sqrt(rand()) * 0.88;
      cells.push({ u: Math.cos(a) * d, v: Math.sin(a) * d, r: 0.12 + rand() * 0.2, weight: Math.min(1.2, core) * (1 - 0.5 * d * d), phase: rand(), period: 0.8 + rand() * 0.5 });
    } else {
      const u = rand();
      const v = (rand() + rand() - 1) * 0.48;
      const ends = Math.min(1, u / 0.07, (1 - u) / 0.07);
      cells.push({ u, v, r: 0.14 + rand() * 0.22, weight: Math.min(1.2, core) * (1 - 2.2 * v * v) * (0.35 + 0.65 * ends), phase: rand(), period: 0.8 + rand() * 0.5 });
    }
  }
  layouts.set(key, cells);
  return cells;
}

/** Where a cell of this system sits on the earth, and how big it is. */
function placer(s: WeatherMoment): (c: Cell, eastKm: number, northKm: number) => { p: GeoPoint; rKm: number } {
  if (s.position) {
    const R = s.radiusKm ?? 0;
    return (c, e, n) => ({ p: offsetKm(s.position!, c.u * R + e, c.v * R + n), rKm: c.r * R });
  }
  const path = s.path ?? [];
  const W = s.widthKm ?? 0;
  const o = path[0]!;
  const cos = Math.cos((o.lat * Math.PI) / 180);
  const pts: XY[] = path.map((p) => [(p.lon - o.lon) * 111.2 * cos, (p.lat - o.lat) * 111.2]);
  const run = [0];
  for (let i = 1; i < pts.length; i++) run.push(run[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  const total = run.at(-1) ?? 0;
  return (c, e, n) => {
    const d = c.u * total;
    let i = 1;
    while (i < pts.length - 1 && run[i]! < d) i++;
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i]!;
    const len = Math.max(1e-6, run[i]! - run[i - 1]!);
    const t = (d - run[i - 1]!) / len;
    const [nx, ny] = [-(y1 - y0) / len, (x1 - x0) / len];
    return { p: offsetKm(o, x0 + (x1 - x0) * t + nx * c.v * W + e, y0 + (y1 - y0) * t + ny * c.v * W + n), rKm: c.r * W };
  };
}

/** A density ramp: what colour and how solid each step of the field's strength is drawn (two table entries a step). The weakest fifth is clear. */
interface Ramp {
  colors: string[];
  alphas: number[];
}
const CLEAR = 4;
const RAMPS: Record<'RAIN' | 'SNOW' | 'CLOUD' | 'FOG' | 'DUST' | 'MUD' | 'HEAT', Ramp> = {
  RAIN: { colors: ['#2c6a74', '#3b8791', '#5ba6b3', '#8fc3d6', '#c6e0e6', '#ece3c6', '#f3d282', '#f2b441'], alphas: [0.3, 0.37, 0.44, 0.5, 0.55, 0.6, 0.66, 0.72] },
  // Snow reads colder and whiter than cloud, and never runs to the amber of a rain core.
  SNOW: { colors: ['#7f93a3', '#90a3b1', '#a2b3bf', '#b4c3cc', '#c6d2d8', '#d6dfe2', '#e5ebea', '#f2f5f0'], alphas: [0.22, 0.28, 0.34, 0.4, 0.46, 0.52, 0.58, 0.64] },
  CLOUD: { colors: ['#6f7d80', '#7e8b8c', '#8e9a98', '#9fa9a4', '#b0b7af', '#c0c4b8', '#cfd0c0', '#dcdac6'], alphas: [0.16, 0.2, 0.25, 0.3, 0.34, 0.38, 0.42, 0.46] },
  FOG: { colors: ['#8a9a9b', '#96a5a4', '#a3b0ad', '#b0bbb5', '#bdc6bd', '#c9cfc3', '#d5d8c9', '#dfdfcd'], alphas: [0.14, 0.18, 0.22, 0.26, 0.3, 0.33, 0.36, 0.4] },
  DUST: { colors: ['#7a6638', '#8c7540', '#9e8549', '#b09552', '#c1a55c', '#d0b467', '#dcc174', '#e6cc82'], alphas: [0.3, 0.36, 0.42, 0.48, 0.54, 0.6, 0.65, 0.7] },
  // Waterlogged ground: a flat slate stain that shows on the plain chart and on a sepia period map alike.
  MUD: { colors: ['#667880', '#667880', '#5a6c75', '#5a6c75', '#4f616b', '#4f616b', '#465862', '#465862'], alphas: [0.34, 0.34, 0.42, 0.42, 0.5, 0.5, 0.56, 0.56] },
  HEAT: { colors: ['#9a4a22', '#a85626', '#b6632b', '#c47130', '#d18035', '#dd903a', '#e8a13e', '#f2b441'], alphas: [0.12, 0.16, 0.2, 0.24, 0.28, 0.31, 0.34, 0.37] },
};
type Field = keyof typeof RAMPS;
/** Which field a kind adds to. WIND and FAIR draw no field. */
const FIELD: Record<WeatherKind, Field | null> = { RAIN: 'RAIN', STORM: 'RAIN', SNOW: 'SNOW', CLOUD: 'CLOUD', FOG: 'FOG', DUST: 'DUST', MUD: 'MUD', HEAT: 'HEAT', FAIR: null, WIND: null };
/** Ground first, then sky, heaviest last. */
const FIELD_ORDER: Field[] = ['MUD', 'HEAT', 'CLOUD', 'FOG', 'DUST', 'SNOW', 'RAIN'];
const STILL = new Set<WeatherKind>(['MUD', 'HEAT']);
const FAIR_COLOR = '#f2e6b0';

const table = (steps: number[]) => [...Array<number>(CLEAR).fill(0), ...steps.flatMap((n) => [n, n])].map((n) => n.toFixed(3)).join(' ');
const channel = (ramp: Ramp, shift: number) => table(ramp.colors.map((c) => ((parseInt(c.slice(1), 16) >> shift) & 255) / 255));


const TILE = 512;
let tileUrl: string | null | undefined;
/**
 * A square of smooth noise that repeats without a seam, as an image URL. The
 * field is multiplied by it, which breaks an even wash into the mottle of cells
 * and gaps a radar picture has at any scale. Made once, from a fixed seed.
 */
function noiseTile(): string | null {
  if (tileUrl !== undefined) return tileUrl;
  tileUrl = null;
  const canvas = typeof document === 'undefined' ? null : document.createElement('canvas');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return tileUrl;
  canvas.width = canvas.height = TILE;
  const rand = rng('weather-noise');
  // Value noise on lattices that divide the tile, so every octave wraps.
  const octaves = [128, 64, 32, 16].map((period, o) => {
    const n = TILE / period;
    return { period, n, gain: 1 / (1 << o), grid: Array.from({ length: n * n }, rand) };
  });
  const total = octaves.reduce((sum, o) => sum + o.gain, 0);
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const img = ctx.createImageData(TILE, TILE);
  for (let y = 0; y < TILE; y++)
    for (let x = 0; x < TILE; x++) {
      let v = 0;
      for (const { period, n, gain, grid } of octaves) {
        const [gx, gy] = [x / period, y / period];
        const [x0, y0] = [Math.floor(gx), Math.floor(gy)];
        const [fx, fy] = [smooth(gx - x0), smooth(gy - y0)];
        const g = (i: number, j: number) => grid[(j % n) * n + (i % n)]!;
        v += gain * ((g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx) * fy);
      }
      const i = (y * TILE + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
      // Stretched about the middle: summed octaves crowd towards one half.
      img.data[i + 3] = Math.max(0, Math.min(255, ((v / total - 0.5) * 2.1 + 0.5) * 255));
    }
  ctx.putImageData(img, 0, 0);
  return (tileUrl = canvas.toDataURL());
}

function BandFilter({ field, blur, w, h }: { field: Field; blur: number; w: number; h: number }) {
  const ramp = RAMPS[field];
  const noise = noiseTile();
  return (
    <filter id={`wx-${field}`} filterUnits="userSpaceOnUse" x={0} y={0} width={w} height={h} colorInterpolationFilters="sRGB">
      {noise && (
        <>
          <feImage href={noise} x={0} y={0} width={TILE} height={TILE} result="tile" />
          <feTile in="tile" result="noise" />
        </>
      )}
      <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="field" />
      {/* Strength times noise (alpha only matters here): thin where the noise is low, cores where it is high. */}
      {noise && <feComposite in="field" in2="noise" operator="arithmetic" k1="1.25" k2="0.08" k3="0" k4="0" />}
      {/* The field's strength (its alpha) becomes the colour index. */}
      <feColorMatrix type="matrix" values="0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 0" />
      <feComponentTransfer>
        <feFuncR type="discrete" tableValues={channel(ramp, 16)} />
        <feFuncG type="discrete" tableValues={channel(ramp, 8)} />
        <feFuncB type="discrete" tableValues={channel(ramp, 0)} />
        <feFuncA type="discrete" tableValues={table(ramp.alphas)} />
      </feComponentTransfer>
      <feGaussianBlur stdDeviation="0.7" />
    </filter>
  );
}

/** A break in the weather is an absence, so it gets an outline, not a field. */
function FairOutline({ s, at, kmToPx }: { s: WeatherMoment; at: (p: GeoPoint) => XY; kmToPx: (km: number) => number }) {
  if (s.path) {
    const d = s.path.map(at).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
    return <path d={d} fill="none" stroke={FAIR_COLOR} strokeOpacity={0.1 * s.presence} strokeWidth={kmToPx(s.widthKm ?? 0)} strokeLinecap="round" strokeLinejoin="round" />;
  }
  if (!s.position) return null;
  const [x, y] = at(s.position);
  const R = kmToPx(s.radiusKm ?? 0);
  const rand = rng(`${s.systemId}|edge`);
  const pts = Array.from({ length: 22 }, (_, i): XY => {
    const a = (i / 22) * 2 * Math.PI;
    const k = 0.9 + rand() * 0.2;
    return [x + Math.cos(a) * R * k, y + Math.sin(a) * R * k];
  });
  return <path d={loopPath(pts)} fill={FAIR_COLOR} fillOpacity={0.07 * s.presence} stroke={FAIR_COLOR} strokeOpacity={0.75 * s.presence} strokeWidth="1.4" strokeDasharray="9 6" />;
}

export const WEATHER_WORD: Record<WeatherKind, string> = { RAIN: 'Rain', STORM: 'Thunderstorms', SNOW: 'Snow', CLOUD: 'Cloud', FOG: 'Fog', WIND: 'Wind', DUST: 'Dust', MUD: 'Soft ground', HEAT: 'Heat', FAIR: 'Fair' };
/** Where a round system's label sits, in radii north of its centre. */
const LABEL_NORTH: Record<WeatherKind, number> = { FAIR: 0.72, CLOUD: 0.4, FOG: 0.4, RAIN: 0.12, STORM: 0.12, SNOW: 0.12, DUST: 0.12, WIND: -0.2, HEAT: -0.45, MUD: -0.45 };
const STRENGTH_WORD = ['light', 'light', 'moderate', 'heavy'];

const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const HOLD_S = 1.5;
const MOVE_S = 2.6;
const END_S = 1.4;
const ease = (t: number) => t * t * (3 - 2 * t);

/** Where a loop of `n` frames stands `t` seconds in: it rests on each frame, moves to the next, and starts again. */
function loopPosition(t: number, n: number): number {
  let left = t % (n * HOLD_S + (n - 1) * MOVE_S + END_S);
  for (let i = 0; i < n; i++) {
    if (left < HOLD_S) return i;
    left -= HOLD_S;
    if (i < n - 1) {
      if (left < MOVE_S) return i + ease(left / MOVE_S);
      left -= MOVE_S;
    }
  }
  return n - 1;
}

/**
 * The layer's clock, stepped about twelve times a second (a radar loop is not
 * smooth, and the chart need not redraw faster). `at` is the place in the
 * picture's frames: looping, or moving to the frame a sentence holds on.
 */
function useWeatherClock(picture: WeatherPicture, hold: number | undefined): { time: number; at: number } {
  const n = picture.frames.length;
  const [state, setState] = useState(() => ({ time: 0, at: hold ?? (reducedMotion() ? n - 1 : 0) }));
  const at = useRef(state.at);
  const shownPicture = useRef(picture);
  useEffect(() => {
    if (shownPicture.current !== picture) {
      shownPicture.current = picture;
      at.current = hold ?? 0;
    }
    if (reducedMotion()) return setState({ time: 0, at: hold ?? n - 1 });
    let raf = 0;
    let last = performance.now();
    let looped = 0;
    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      if (now - last < 80) return;
      const dt = (now - last) / 1000;
      last = now;
      if (hold !== undefined) {
        const gap = hold - at.current;
        const reach = dt / 1.2;
        at.current = Math.abs(gap) <= reach ? hold : at.current + Math.sign(gap) * reach;
      } else if (n > 1) {
        looped += dt;
        at.current = loopPosition(looped, n);
      } else at.current = 0;
      setState({ time: now / 1000, at: at.current });
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [picture, hold, n]);
  return state;
}

interface Props {
  picture: WeatherPicture;
  /** Hold on this frame; absent, a picture of several frames loops. */
  hold?: number;
  at: (p: GeoPoint) => XY;
  kmToPx: (km: number) => number;
  w: number;
  h: number;
  /** Told whenever the frame nearest the loop's position changes, so the chart's caption can follow. */
  onFrame?: (frameIndex: number) => void;
  /** Lettering already on the chart (plot labels, the pencil's names): the weather's own name is set clear of it. */
  avoid?: readonly Box[];
  /** Right edge of the chart that is clear to write on (the exhibit tray covers the rest). */
  maxX?: number;
  /** Where north points on the chart, in degrees clockwise from its top (`Projection.northAt`): 0 on a flat sheet. */
  north?: number;
}

export function WeatherLayer({ picture, hold, at, kmToPx, w, h, onFrame, avoid = [], maxX = Infinity, north = 0 }: Props) {
  const named: Box[] = [];
  const clock = useWeatherClock(picture, hold);
  const moment = useMemo(() => weatherAt(picture, clock.at), [picture, clock.at]);
  useEffect(() => onFrame?.(moment.frameIndex), [moment.frameIndex, onFrame]);

  const fields = new Map<Field, React.ReactNode[]>();
  const fair: React.ReactNode[] = [];
  const marks: React.ReactNode[] = [];
  const labels: React.ReactNode[] = [];
  let widest = 0;

  moment.systems.forEach((s, si) => {
    const round = !!s.position;
    const cells = cellsFor(s.systemId, round);
    const place = placer(s);
    const extentKm = round ? (s.radiusKm ?? 0) : (s.widthKm ?? 0);
    const windy = s.kind === 'WIND' || s.kind === 'DUST';
    const still = STILL.has(s.kind);
    const bearing = s.headingDeg === undefined ? undefined : (s.headingDeg * Math.PI) / 180;
    // Screen direction of travel: the bearing turned by where north points on the sheet.
    const turned = bearing === undefined ? undefined : bearing + (north * Math.PI) / 180;
    const dir: XY = turned === undefined ? [1, 0] : [Math.sin(turned), -Math.cos(turned)];
    const spanKm = extentKm * (round ? 0.5 : 0.6) * (windy ? 1.7 : 1);
    const pace = (windy ? 3.6 : 9.5) / (0.7 + 0.3 * s.strength);
    const density = (0.42 + 0.2 * s.strength) * s.presence;
    const field = FIELD[s.kind];
    const key = `${s.systemId}:${si}`;
    const out = field ? (fields.get(field) ?? fields.set(field, []).get(field)!) : null;

    if (s.kind === 'FAIR') fair.push(<FairOutline key={key} s={s} at={at} kmToPx={kmToPx} />);
    else
      cells.forEach((c, ci) => {
        let east = 0;
        let north = 0;
        let fade = 1;
        let frac = c.phase;
        if (!still) {
          frac = (clock.time / (pace * c.period) + c.phase) % 1;
          if (bearing !== undefined) {
            const d = (frac - 0.5) * spanKm;
            east = Math.sin(bearing) * d;
            north = Math.cos(bearing) * d;
            fade = Math.pow(Math.sin(Math.PI * frac), 0.8);
          } else fade = 0.8 + 0.2 * Math.sin(2 * Math.PI * frac);
        }
        const { p, rKm } = place(c, east, north);
        const [x, y] = at(p);
        const r = kmToPx(rKm);
        if (x < -r || x > w + r || y < -r || y > h + r) return;
        const alpha = Math.max(0, Math.min(1, c.weight * density * fade));
        if (out) {
          widest = Math.max(widest, r);
          out.push(<circle key={`${key}:${ci}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r.toFixed(1)} fill="url(#wx-cell)" opacity={alpha.toFixed(3)} />);
        }
        const mk = `${key}:m${ci}`;
        const seen = s.presence * fade;
        if (s.kind === 'WIND' || (s.kind === 'DUST' && ci % 2 === 0)) {
          // A streak running with the wind; an arrowhead only where the bearing is known.
          const len = (s.kind === 'WIND' ? 16 : 10) + 7 * s.strength;
          const [tx, ty] = bearing === undefined ? [x + Math.sin(2 * Math.PI * frac) * 5, y] : [x, y];
          // No bearing given: a gust mark that says wind without saying from where.
          if (bearing === undefined) {
            const q = len / 4;
            marks.push(<path key={mk} d={`M${-len / 2} 0q${q / 2} -4 ${q} 0t${q} 0t${q} 0t${q} 0`} transform={`translate(${tx.toFixed(1)} ${ty.toFixed(1)})`} opacity={(seen * 0.8).toFixed(2)} stroke="var(--color-role-weather)" strokeWidth="1.3" strokeLinecap="round" fill="none" />);
            return;
          }
          marks.push(
            <g key={mk} opacity={(seen * (s.kind === 'WIND' ? 0.85 : 0.5)).toFixed(2)} stroke={s.kind === 'WIND' ? 'var(--color-role-weather)' : '#e6cc82'} strokeWidth="1.4" strokeLinecap="round" fill="none">
              <line x1={tx - dir[0] * len} y1={ty - dir[1] * len} x2={tx} y2={ty} />
              {bearing !== undefined && s.kind === 'WIND' && <path d="M-6 -3.5L0 0L-6 3.5" transform={`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${((Math.atan2(dir[1], dir[0]) * 180) / Math.PI).toFixed(1)})`} />}
            </g>,
          );
        } else if (s.kind === 'SNOW' && ci % 2 === 0) {
          // The forecaster's snow star: six arms.
          marks.push(<path key={mk} d="M0 -5V5M-4.3 -2.5L4.3 2.5M-4.3 2.5L4.3 -2.5" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} stroke="#f2f5f0" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity={(0.75 * seen).toFixed(2)} />);
        } else if (s.kind === 'FOG' && ci % 2 === 0) {
          marks.push(<path key={mk} d="M-7 -4H7M-7 0H7M-7 4H7" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} stroke="#dfdfcd" strokeWidth="1.1" opacity={(0.55 * seen).toFixed(2)} />);
        } else if (s.kind === 'MUD' && ci % 2 === 0) {
          // The map-maker's marsh mark.
          marks.push(<path key={mk} d="M-9 4H9M-5 4V-2M0 4V-5M5 4V-2" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} stroke="#e3c48e" strokeWidth="1.5" fill="none" opacity={(0.9 * s.presence).toFixed(2)} />);
        } else if (s.kind === 'HEAT' && ci % 3 === 0) {
          const sway = Math.sin(clock.time * 1.3 + c.phase * 6.3) * 2;
          marks.push(<path key={mk} d={`M-8 0Q-4 ${-3 + sway} 0 0T8 0`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} stroke="var(--color-lamp)" strokeWidth="1" fill="none" opacity={(0.4 * s.presence).toFixed(2)} />);
        } else if (s.kind === 'STORM' && c.weight > 0.7 && ci % 3 === 0) {
          // Lightning: each core flashes briefly, on its own count.
          const flash = (clock.time / (2.2 + c.period * 2) + c.phase) % 1;
          if (flash < 0.09 || (flash > 0.14 && flash < 0.18))
            marks.push(<path key={mk} d="M2 -9L-4 1H1L-2 9L5 -2H0Z" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.5)`} fill="#fff6d0" stroke="var(--color-lamp)" strokeWidth="0.8" opacity={s.presence.toFixed(2)} />);
        }
      });

    // The name of the weather, printed where the system is thickest.
    const anchor = s.position ?? s.path?.[Math.floor((s.path.length - 1) / 2)];
    if (anchor) {
      // Systems often lie one over another (cloud in the fair interval), so each kind prints at its own height.
      const [cx, ly] = at(round ? offsetKm(anchor, 0, extentKm * LABEL_NORTH[s.kind]) : anchor);
      const text = s.label ?? `${WEATHER_WORD[s.kind]}, ${STRENGTH_WORD[Math.round(s.strength)]}`;
      // Kept whole on the chart: pulled back from under the tray, and from the left edge.
      const half = textWidth(text, 12) / 2 + 11;
      const lx = Math.max(half, Math.min(cx, maxX - half));
      // Moved up or down a line at a time until it is clear of the plots' lettering and of the other weather names.
      const dy = [0, -17, 17, -34, 34, -51, 51].find((d) => free(textBox(lx, ly + d, text, 12, 'middle'), [...avoid, ...named])) ?? 0;
      named.push(textBox(lx, ly + dy, text, 12, 'middle'));
      const tw = textWidth(text, 12) + 10;
      labels.push(
        <g key={key} opacity={s.presence.toFixed(2)}>
          {/* A wash behind the name, so town and road names under it do not read through. */}
          <rect x={lx - tw / 2} y={ly + dy - 13} width={tw} height={18} rx="2" fill="var(--color-sea)" fillOpacity="0.6" />
          <text x={lx} y={ly + dy} textAnchor="middle" fontSize="12" fontStyle="italic" fill="var(--color-role-weather)" data-ink="weather" style={{ paintOrder: 'stroke', stroke: 'var(--color-sea)', strokeWidth: 3.5, strokeLinejoin: 'round' }}>
            {text}
          </text>
        </g>,
      );
    }
  });

  // Soft enough that cells run together, sharp enough that the bands still show.
  const blur = Math.max(2, Math.min(18, widest * 0.14));
  return (
    <g pointerEvents="none" className="weather-in">
      <defs>
        <radialGradient id="wx-cell">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="55%" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        {FIELD_ORDER.filter((f) => fields.has(f)).map((f) => (
          <BandFilter key={f} field={f} blur={blur} w={w} h={h} />
        ))}
      </defs>
      {FIELD_ORDER.filter((f) => fields.has(f)).map((f) => (
        <g key={f} filter={`url(#wx-${f})`}>
          {fields.get(f)}
        </g>
      ))}
      {fair}
      {marks}
      {labels}
    </g>
  );
}

/** The legend's key to the field: light to heavy, in the ramp's own colours. */
export function WeatherRamp({ kind }: { kind: WeatherKind }) {
  const field = FIELD[kind];
  if (kind === 'FAIR') return <rect x="1.5" y="1.5" width="19" height="9" rx="4" fill="none" stroke={FAIR_COLOR} strokeWidth="1.3" strokeDasharray="4 3" />;
  if (!field) return <path d="M1 6H19M14 2.5L20 6L14 9.5" stroke="var(--color-role-weather)" strokeWidth="1.4" fill="none" />;
  const ramp = RAMPS[field];
  return (
    <>
      {[1, 3, 5, 7].map((step, i) => (
        <rect key={step} x={i * 5.5} y="1" width="5.5" height="10" fill={ramp.colors[step]} fillOpacity={Math.min(1, ramp.alphas[step]! + 0.3)} />
      ))}
    </>
  );
}
