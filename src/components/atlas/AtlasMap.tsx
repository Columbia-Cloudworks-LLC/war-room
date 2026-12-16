import { useEffect, useRef, useState } from 'react';
import regionUrl from './region.json?url';
import worldJson from './world.json';

/**
 * The chart behind the scenario timeline: a flat (equirectangular) world that
 * closes in on a battle in two steps. Each step draws a box at the edges of
 * the visible map, shrinks it onto an area, holds while the finer map of that
 * area is laid inside it, then zooms until the box is back at the edges:
 *
 *   WORLD ──▶ REGION (the wider area round the battle) ──▶ THEATER (a briefing's own map frame)
 *
 * The caller only names a target; the driver below works out the steps from
 * wherever the camera is, including flying back out for a different battle.
 * A map first given a REGION or THEATER target opens settled on it, which is
 * how the way back from a briefing starts.
 * Fact-free: land is Natural Earth (scripts/make-world.ts), and everything
 * about a battle arrives through props.
 */

export type Ring = [number, number][];
export interface GeoRect {
  west: number;
  east: number;
  south: number;
  north: number;
}
/** Finer land for a theater frame; `coverage` is the area the rings were cut to. */
export interface AtlasDetail {
  coverage: GeoRect;
  land: Ring[];
}
export type AtlasTarget =
  | { level: 'WORLD' }
  /** `focus` is the area the battle's maps cover; the region box is derived from it. */
  | { level: 'REGION'; key: string; focus: GeoRect }
  /** `scaleLat`: the latitude the theater's own map is scaled at, when that is not the middle of its frame. */
  | { level: 'THEATER'; key: string; focus: GeoRect; frameKey: string; frame: GeoRect; scaleLat?: number; detail?: AtlasDetail };

interface AtlasMarker {
  title: string;
  id: string;
  lat: number;
  lon: number;
}
/** How much of the canvas the timeline panel covers: px from the left, fraction of the height from the bottom. */
export interface AtlasInset {
  left: number;
  bottom: number;
}

interface AtlasMapProps {
  target: AtlasTarget;
  inset: AtlasInset;
  markers: AtlasMarker[];
  activeId: string | null;
  hoverId: string | null;
  onGroup(ids: string[]): void;
  /** Called once the camera has settled on `target`. */
  onArrive?: (target: AtlasTarget) => void;
}

const SLIDE_MS = 500;
const SHRINK_MS = 900;
const HOLD_MS = 250;
const ZOOM_MS = 1100;
const BETWEEN_STEPS_MS = 500;
/** Flying out takes longer the further in the camera is: per halving of scale, within limits. */
const FLY_OUT_MS = { perStop: 210, min: 600, max: 1700 };
const REVEAL_MS = 180;

/** Include the expedition markers near the South Pole. */
const WORLD: GeoRect = { west: -180, east: 180, south: -94, north: 84 };
const GRATICULE_STEPS = [0.1, 0.25, 0.5, 1, 2, 5, 10, 15, 30];

interface Cam {
  lon: number;
  lat: number;
  /** Degrees of latitude the stage is tall. */
  h: number;
  /** Width of a degree of longitude relative to one of latitude (1 on the world chart, cos φ close in). */
  k: number;
}
interface Stage {
  x: number;
  y: number;
  w: number;
  h: number;
}
interface Layer {
  paths: Path2D[];
  /** west, east, south, north per ring. */
  bb: Float64Array;
}
interface Patch {
  rect: GeoRect;
  alpha: number;
  region: Layer | null;
  detail: { coverage: GeoRect; layer: Layer } | null;
}
type At = 'DIRTY' | { level: 'WORLD' } | { level: 'REGION'; key: string } | { level: 'THEATER'; key: string; frameKey: string };

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const cosDeg = (lat: number) => Math.cos((lat * Math.PI) / 180);

function prepare(rings: Ring[]): Layer {
  const bb = new Float64Array(rings.length * 4);
  const paths = rings.map((ring, i) => {
    const path = new Path2D();
    let w = Infinity;
    let e = -Infinity;
    let s = Infinity;
    let n = -Infinity;
    ring.forEach(([x, y], j) => {
      if (j === 0) path.moveTo(x, y);
      else path.lineTo(x, y);
      if (x < w) w = x;
      if (x > e) e = x;
      if (y < s) s = y;
      if (y > n) n = y;
    });
    path.closePath();
    bb.set([w, e, s, n], i * 4);
    return path;
  });
  return { paths, bb };
}

const layerCache = new WeakMap<Ring[], Layer>();
function layerOf(rings: Ring[]): Layer {
  let layer = layerCache.get(rings);
  if (!layer) layerCache.set(rings, (layer = prepare(rings)));
  return layer;
}

let worldLayer: Layer | null = null;
let regionLayer: Promise<Layer | null> | null = null;
/** The same layer once it has arrived, for a map that opens already zoomed in. */
let regionLoaded: Layer | null = null;
/** The 50m land is only fetched once a battle is picked; without it the world land simply stays. */
function loadRegionLayer(): Promise<Layer | null> {
  regionLayer ??= fetch(regionUrl)
    .then((res) => (res.ok ? (res.json() as Promise<Ring[]>) : Promise.reject(new Error(String(res.status)))))
    .then((rings) => (regionLoaded = prepare(rings)))
    .catch(() => {
      regionLayer = null;
      return null;
    });
  return regionLayer;
}

/** The camera that fits `rect` in a stage, at longitude scale `k`. */
function fit(rect: GeoRect, k: number, stage: Stage): Cam {
  const aspect = stage.w / stage.h;
  return {
    lon: (rect.west + rect.east) / 2,
    lat: (rect.south + rect.north) / 2,
    h: Math.max(rect.north - rect.south, ((rect.east - rect.west) * k) / aspect),
    k,
  };
}
/** What a camera shows: the box that sits exactly on the stage's edges. */
function shown(cam: Cam, stage: Stage): GeoRect {
  const halfW = (cam.h * (stage.w / stage.h)) / cam.k / 2;
  return { west: cam.lon - halfW, east: cam.lon + halfW, south: cam.lat - cam.h / 2, north: cam.lat + cam.h / 2 };
}
const worldCam = (stage: Stage) => fit(WORLD, 1, stage);
function theaterCam(frame: GeoRect, stage: Stage, scaleLat = (frame.south + frame.north) / 2): Cam {
  return fit(frame, cosDeg(scaleLat), stage);
}
/**
 * The region step sits halfway (in zoom) between the whole world and the
 * battle's own map, so a small battlefield gets its corner of a continent and
 * a campaign map gets the continent.
 */
function regionCam(focus: GeoRect, stage: Stage): Cam {
  const close = theaterCam(focus, stage);
  const far = worldCam(stage);
  // Measured against the world's own height, not the fitted one, so a narrow stage does not widen the region.
  const h = clamp(Math.sqrt(close.h * (WORLD.north - WORLD.south)), close.h * 1.6, Math.max(close.h, far.h * 0.7));
  const lat = clamp(close.lat, -85 + h / 2, 85 - h / 2);
  return { lon: close.lon, lat, h, k: cosDeg(lat) };
}

/**
 * A camera between a wide view and a close one (u: 0 wide, 1 close). Height
 * changes geometrically and the close view's centre slides steadily to the
 * middle of the stage, so the box round it grows without lurching.
 */
function between(wide: Cam, close: Cam, u: number, stage: Stage): Cam {
  const h = wide.h * (close.h / wide.h) ** u;
  const k = lerp(wide.k, close.k, u);
  const sWide = stage.h / wide.h;
  const s = stage.h / h;
  const ox = (close.lon - wide.lon) * wide.k * sWide * (1 - u);
  const oy = (close.lat - wide.lat) * sWide * (1 - u);
  return { lon: close.lon - ox / (k * s), lat: close.lat - oy / s, h, k };
}

// Group screen positions, so nearby decisions share a single usable target
// on small charts and separate naturally on a wider or closer view.
function clusterMarkers(markers: AtlasMarker[], cam: Cam, stage: Stage) {
  const scale = stage.h / cam.h;
  const groups = markers.map(m => ({
    x: stage.x + stage.w / 2 + (m.lon - cam.lon) * cam.k * scale,
    y: stage.y + stage.h / 2 - (m.lat - cam.lat) * scale,
    items: [m],
  })).filter(p => p.x >= stage.x && p.y >= stage.y && p.x < stage.x + stage.w && p.y < stage.y + stage.h);
  for (const p of groups) {
    p.x = clamp(p.x, stage.x + 23, stage.x + stage.w - 23);
    p.y = clamp(p.y, stage.y + 23, stage.y + stage.h - 23);
  }
  for (;;) {
    let nearest = 44;
    let pair: [number, number] | undefined;
    groups.forEach((a, i) => {
      for (let j = i + 1; j < groups.length; ++j) {
        const b = groups[j]!;
        const distance = Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
        if (distance < nearest) { pair = [i, j]; nearest = distance; }
      }
    });
    if (!pair) return groups;
    const a = groups[pair[0]]!;
    const b = groups.splice(pair[1], 1)[0]!;
    a.items.push(...b.items);
    a.x = lerp(a.x, b.x, b.items.length / a.items.length);
    a.y = lerp(a.y, b.y, b.items.length / a.items.length);
  }
}

export function AtlasMap({ target, inset, markers, activeId, hoverId, onArrive, onGroup }: AtlasMapProps) {
  const [pose, setPose] = useState<{ cam: Cam; stage: Stage; target: AtlasTarget }>();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useRef({ target, inset, markers, activeId, hoverId, onArrive });
  live.current = { target, inset, markers, activeId, hoverId, onArrive };
  /** Set by the mount effect: wakes the driver, or just redraws. */
  const poke = useRef<{ drive: () => void; draw: () => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    worldLayer ??= prepare(worldJson as unknown as Ring[]);
    const world = worldLayer;

    const css = getComputedStyle(document.documentElement);
    const color = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    const COLORS = {
      sea: color('--color-sea', '#10232d'),
      land: color('--color-land', '#2d3829'),
      coast: color('--color-coast', '#94a17f'),
      lamp: color('--color-lamp', '#f2b441'),
      ink: color('--color-ink', '#0c151a'),
      rule: color('--color-rule', '#2a3a41'),
    };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    let dead = false;
    let driving = false;
    let frame = 0;
    let size = { w: 1, h: 1 };
    let cur: AtlasInset = { ...live.current.inset };
    let at: At = { level: 'WORLD' };
    /** What the resting pose is built from, kept so a resize can rebuild it. */
    let rested: AtlasTarget = { level: 'WORLD' };
    let cam: Cam = { lon: 0, lat: 13, h: 142, k: 1 };
    /** `t`: 0 on the stage's edges, 1 settled on `rect`. */
    let box: { rect: GeoRect; t: number; alpha: number } | null = null;
    let patches: Patch[] = [];
    let region: Layer | null = null;
    /** The last target reported to onArrive, so a resize does not report it twice. */
    let arrived: AtlasTarget | null = null;

    const stage = (): Stage => ({ x: cur.left, y: 0, w: Math.max(1, size.w - cur.left), h: Math.max(1, size.h * (1 - cur.bottom)) });

    function draw() {
      frame = 0;
      const st = stage();
      const s = st.h / cam.h;
      const kx = cam.k * s;
      const cx = st.x + st.w / 2;
      const cy = st.y + st.h / 2;
      const X = (lon: number) => cx + (lon - cam.lon) * kx;
      const Y = (lat: number) => cy - (lat - cam.lat) * s;
      const view = { west: cam.lon - cx / kx, east: cam.lon + (size.w - cx) / kx, south: cam.lat - (size.h - cy) / s, north: cam.lat + cy / s };
      const matrix = (shift: number) => ({ a: kx, b: 0, c: 0, d: -s, e: cx - (cam.lon - shift) * kx, f: cy + cam.lat * s });

      /** One path of every ring in view, in screen pixels, so strokes keep their width. */
      const trace = (layer: Layer, wrap: boolean) => {
        const path = new Path2D();
        for (const shift of wrap ? [-360, 0, 360] : [0]) {
          const m = matrix(shift);
          for (let i = 0; i < layer.paths.length; i++) {
            const o = i * 4;
            if (layer.bb[o]! + shift > view.east || layer.bb[o + 1]! + shift < view.west || layer.bb[o + 2]! > view.north || layer.bb[o + 3]! < view.south) continue;
            path.addPath(layer.paths[i]!, m);
          }
        }
        return path;
      };
      const land = (layer: Layer, wrap: boolean, coastWidth: number) => {
        const path = trace(layer, wrap);
        ctx!.fillStyle = COLORS.land;
        ctx!.fill(path);
        ctx!.strokeStyle = COLORS.coast;
        ctx!.lineWidth = coastWidth;
        ctx!.lineJoin = 'round';
        ctx!.stroke(path);
      };
      const rectPath = (r: GeoRect) => {
        ctx!.beginPath();
        ctx!.rect(X(r.west), Y(r.north), X(r.east) - X(r.west), Y(r.south) - Y(r.north));
      };

      ctx!.globalAlpha = 1;
      ctx!.fillStyle = COLORS.sea;
      ctx!.fillRect(0, 0, size.w, size.h);
      land(world, true, 0.8);

      // Finer land, each patch only inside the box it was loaded for.
      for (const patch of patches) {
        if (!patch.region && !patch.detail) continue;
        ctx!.save();
        rectPath(patch.rect);
        ctx!.clip();
        ctx!.globalAlpha = patch.alpha;
        if (patch.region) {
          ctx!.fillStyle = COLORS.sea;
          ctx!.fillRect(0, 0, size.w, size.h);
          land(patch.region, false, 1);
        }
        if (patch.detail) {
          rectPath(patch.detail.coverage);
          ctx!.clip();
          ctx!.fillStyle = COLORS.sea;
          ctx!.fillRect(0, 0, size.w, size.h);
          land(patch.detail.layer, false, 1.2);
        }
        ctx!.restore();
      }

      // Graticule: the coarsest step that keeps lines a hand's width apart.
      const step = GRATICULE_STEPS.find((g) => g * s >= 110) ?? 30;
      ctx!.beginPath();
      for (let lon = Math.ceil(view.west / step) * step; lon <= view.east; lon += step) {
        const x = Math.round(X(lon)) + 0.5;
        ctx!.moveTo(x, Math.max(0, Y(90)));
        ctx!.lineTo(x, Math.min(size.h, Y(-90)));
      }
      for (let lat = Math.ceil(Math.max(view.south, -90) / step) * step; lat <= Math.min(view.north, 90); lat += step) {
        const y = Math.round(Y(lat)) + 0.5;
        ctx!.moveTo(0, y);
        ctx!.lineTo(size.w, y);
      }
      ctx!.strokeStyle = COLORS.coast;
      ctx!.globalAlpha = 0.13;
      ctx!.lineWidth = 1;
      ctx!.stroke();
      ctx!.globalAlpha = 1;

      // The resting atlas has real keyboard-accessible buttons over the canvas.
      // Keep the individual dots while the camera is travelling.
      const { markers: studs, activeId: active, hoverId: hover } = live.current;
      for (const pass of [false, true]) {
        if (!driving && !active) break;
        for (const m of studs) {
          if (!driving && m.id !== active) continue;
          const lit = m.id === active || m.id === hover;
          if (lit !== pass) continue;
          // The copy of the point nearest the camera, so a wrapped world still shows it.
          const x = X(m.lon + Math.round((cam.lon - m.lon) / 360) * 360);
          const y = Y(m.lat);
          if (lit) {
            ctx!.beginPath();
            ctx!.arc(x, y, 11, 0, Math.PI * 2);
            ctx!.fillStyle = COLORS.lamp;
            ctx!.globalAlpha = 0.18;
            ctx!.fill();
            ctx!.globalAlpha = 0.7;
            ctx!.strokeStyle = COLORS.lamp;
            ctx!.lineWidth = 1;
            ctx!.stroke();
            ctx!.globalAlpha = 1;
          }
          ctx!.beginPath();
          ctx!.arc(x, y, lit ? 4 : 3, 0, Math.PI * 2);
          ctx!.fillStyle = lit ? COLORS.lamp : COLORS.ink;
          ctx!.fill();
          ctx!.strokeStyle = COLORS.lamp;
          ctx!.lineWidth = 1.5;
          ctx!.stroke();
          if (lit && m.id === (hover ?? active)) {
            const area = stage();
            const label = m.title.split(':')[0]!;
            ctx!.save();
            ctx!.font = '14px Georgia, serif';
            const width = Math.min(ctx!.measureText(label).width + 20, area.w - 16);
            if (width > 60) {
              const left = clamp(x - width / 2, area.x + 8, area.x + area.w - width - 8);
              const top = y > 54 ? y - 48 : y + 18;
              ctx!.fillStyle = COLORS.ink;
              ctx!.fillRect(left, top, width, 26);
              ctx!.fillStyle = COLORS.lamp;
              ctx!.textAlign = 'center';
              ctx!.textBaseline = 'middle';
              ctx!.fillText(label, left + width / 2, top + 13, width - 12);
            }
            ctx!.restore();
          }
        }
      }

      if (box && box.alpha > 0) {
        // From just inside the stage's edges to the box's place on the chart.
        const u = box.t;
        // Once zoomed in it rests a pixel inside them, so the whole line shows.
        const l = Math.max(st.x + 1, lerp(st.x, X(box.rect.west), u));
        const r = Math.min(st.x + st.w - 1, lerp(st.x + st.w, X(box.rect.east), u));
        const t = Math.max(st.y + 1, lerp(st.y, Y(box.rect.north), u));
        const b = Math.min(st.y + st.h - 1, lerp(st.y + st.h, Y(box.rect.south), u));
        // Dim what the box has left behind.
        ctx!.globalAlpha = box.alpha * 0.38;
        ctx!.fillStyle = COLORS.ink;
        ctx!.beginPath();
        ctx!.rect(0, 0, size.w, size.h);
        ctx!.rect(l, t, r - l, b - t);
        ctx!.fill('evenodd');
        ctx!.globalAlpha = box.alpha;
        ctx!.strokeStyle = COLORS.lamp;
        ctx!.lineWidth = 1.5;
        ctx!.strokeRect(l, t, r - l, b - t);
        // Heavier corners, like the brackets of a finder.
        const arm = Math.min(18, (r - l) / 3, (b - t) / 3);
        ctx!.lineWidth = 3;
        ctx!.beginPath();
        for (const [x, y, dx, dy] of [
          [l, t, 1, 1],
          [r, t, -1, 1],
          [r, b, -1, -1],
          [l, b, 1, -1],
        ] as const) {
          ctx!.moveTo(x + dx * arm, y);
          ctx!.lineTo(x, y);
          ctx!.lineTo(x, y + dy * arm);
        }
        ctx!.stroke();
        ctx!.globalAlpha = 1;
      }
    }
    const invalidate = () => {
      if (!frame && !dead) frame = requestAnimationFrame(draw);
    };

    /** Runs `fn` with eased progress 0..1. Resolves false if `abort` came true on the way. */
    function tween(ms: number, fn: (t: number) => void, abort?: () => boolean): Promise<boolean> {
      return new Promise((resolve) => {
        if (still.matches) ms = 0;
        const start = performance.now();
        const tick = (now: number) => {
          if (dead || abort?.()) return resolve(false);
          const t = ms <= 0 ? 1 : Math.min(1, (now - start) / ms);
          fn(ease(t));
          draw();
          if (t < 1) requestAnimationFrame(tick);
          else resolve(true);
        };
        requestAnimationFrame(tick);
      });
    }

    /** Snap to the resting pose of where we are, for the current stage. */
    function rest() {
      const st = stage();
      if (rested.level === 'WORLD') {
        cam = worldCam(st);
        box = null;
        patches = [];
        return;
      }
      cam = rested.level === 'REGION' ? regionCam(rested.focus, st) : theaterCam(rested.frame, st, rested.scaleLat);
      const rect = shown(cam, st);
      box = { rect, t: 1, alpha: 1 };
      const detail = rested.level === 'THEATER' && rested.detail ? { coverage: rested.detail.coverage, layer: layerOf(rested.detail.land) } : null;
      patches = [{ rect, alpha: 1, region, detail }];
    }

    /** The timeline panel moves aside; the world follows into what is left. */
    async function slide(to: AtlasInset) {
      const from = cur;
      await tween(SLIDE_MS, (t) => {
        cur = { left: lerp(from.left, to.left, t), bottom: lerp(from.bottom, to.bottom, t) };
        cam = worldCam(stage());
      });
      cur = { ...to };
    }

    /** One step in: box closes on `to`, finer land is laid inside it, camera zooms until the box is at the edges. */
    async function closeIn(to: Cam, lay: (rect: GeoRect) => Patch, abort: () => boolean): Promise<boolean> {
      const st = stage();
      const rect = shown(to, st);
      const from = cam;
      const fresh = !box;
      at = 'DIRTY';
      box = { rect, t: 0, alpha: fresh ? 0 : 1 };
      const shut = box;
      if (
        !(await tween(
          SHRINK_MS,
          (t) => {
            shut.t = t;
            if (fresh) shut.alpha = Math.min(1, t * 8);
          },
          abort,
        ))
      )
        return false;

      const held = new Promise((resolve) => setTimeout(resolve, still.matches ? 0 : HOLD_MS));
      region ??= await loadRegionLayer();
      if (abort()) return false;
      const patch = lay(rect);
      patches.push(patch);
      if (!(await tween(REVEAL_MS, (t) => (patch.alpha = t), abort))) return false;
      await held;

      return tween(ZOOM_MS, (t) => (cam = between(from, to, t, st)), abort);
    }

    async function flyOut() {
      const st = stage();
      const from = cam;
      const to = worldCam(st);
      const fading = box;
      const alpha = fading?.alpha ?? 0;
      at = 'DIRTY';
      const stops = Math.log2(Math.max(1, to.h / from.h));
      await tween(clamp(stops * FLY_OUT_MS.perStop, FLY_OUT_MS.min, FLY_OUT_MS.max), (t) => {
        cam = between(to, from, 1 - t, st);
        if (fading) fading.alpha = alpha * (1 - t);
      });
      at = rested = { level: 'WORLD' };
      rest();
    }

    const sameInset = (a: AtlasInset, b: AtlasInset) => a.left === b.left && a.bottom === b.bottom;

    /** Takes one step at a time towards the latest target, re-reading it between steps. */
    async function drive() {
      if (driving) return;
      driving = true;
      setPose(undefined);
      let pauseDue = false;
      try {
        for (;;) {
          if (dead) return;
          const want = live.current.target;
          const wantInset = live.current.inset;
          if (!sameInset(cur, wantInset)) {
            if (at !== 'DIRTY' && at.level === 'WORLD') {
              await slide(wantInset);
              continue;
            }
            cur = { ...wantInset };
            if (at !== 'DIRTY') rest();
          }
          if (want.level === 'WORLD') {
            if (at !== 'DIRTY' && at.level === 'WORLD') break;
            await flyOut();
            continue;
          }
          /** A step is dropped as soon as a different battle (or none) is wanted. */
          const abort = () => {
            const now = live.current.target;
            return now.level === 'WORLD' || now.key !== want.key;
          };
          if (at !== 'DIRTY' && at.level === 'WORLD') {
            pauseDue = await closeIn(regionCam(want.focus, stage()), (rect) => ({ rect, alpha: 0, region, detail: null }), abort);
            if (pauseDue) {
              at = { level: 'REGION', key: want.key };
              rested = { level: 'REGION', key: want.key, focus: want.focus };
              rest();
            }
            continue;
          }
          if (at !== 'DIRTY' && at.level === 'REGION' && at.key === want.key) {
            if (want.level === 'REGION') break;
            if (pauseDue) {
              // The side was already chosen when the first step landed: pause, then go again.
              pauseDue = false;
              if (!still.matches) await new Promise((resolve) => setTimeout(resolve, BETWEEN_STEPS_MS));
              continue;
            }
            const detail = want.detail ? { coverage: want.detail.coverage, layer: layerOf(want.detail.land) } : null;
            if (await closeIn(theaterCam(want.frame, stage(), want.scaleLat), (rect) => ({ rect, alpha: 0, region, detail }), abort)) {
              at = { level: 'THEATER', key: want.key, frameKey: want.frameKey };
              rested = want;
              rest();
            }
            continue;
          }
          if (at !== 'DIRTY' && at.level === 'THEATER' && want.level === 'THEATER' && at.key === want.key && at.frameKey === want.frameKey) break;
          await flyOut();
        }
        driving = false;
        setPose({ cam, stage: stage(), target: live.current.target });
        draw();
        if (arrived !== live.current.target) {
          arrived = live.current.target;
          live.current.onArrive?.(arrived);
        }
      } finally {
        driving = false;
      }
    }

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!driving && at !== 'DIRTY') {
        rest();
        setPose({ cam, stage: stage(), target: live.current.target });
      }
      draw();
    };
    // Opened on a place rather than the world (coming back from a briefing): start settled there.
    const first = live.current.target;
    if (first.level !== 'WORLD') {
      at = first.level === 'REGION' ? { level: 'REGION', key: first.key } : { level: 'THEATER', key: first.key, frameKey: first.frameKey };
      rested = first;
      region = regionLoaded;
      if (!region) {
        void loadRegionLayer().then((layer) => {
          if (dead || region || !layer) return;
          region = layer;
          if (!driving && at !== 'DIRTY') {
            rest();
            draw();
          }
        });
      }
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    poke.current = { drive: () => void drive(), draw: invalidate };
    void drive();
    return () => {
      dead = true;
      poke.current = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (target.level !== 'WORLD') void loadRegionLayer();
    poke.current?.drive();
  }, [target, inset]);
  useEffect(() => {
    poke.current?.draw();
  }, [markers, activeId, hoverId]);

  const pins = !activeId && pose?.target === target && target.level !== 'THEATER'
    ? clusterMarkers(markers, pose.cam, pose.stage) : [];
  return <>
    <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
    {pins.map(({ items, x, y }) => {
      const ids = items.map(m => m.id);
      const hovered = items.find(m => m.id === hoverId);
      const names = [...new Set(items.map(m => m.title.split(':')[0]))];
      const caption = names.slice(0, 2).join(', ') + (names.length > 2 ? '…' : '');
      return <button key={ids.join('|')} className="atlas-pin" data-lit={!!hovered}
        style={{ left: x, top: y }} aria-label={items.length === 1 ? items[0]!.title : `${items.length} scenarios · ${caption}`}
        onClick={() => onGroup(ids)}>
        <span>{items.length > 1 ? items.length : ''}</span>
        <small aria-hidden style={{ left: `clamp(${pose!.stage.x + 6 - x + 22}px, -68px, ${pose!.stage.x + pose!.stage.w - x - 162}px)`,
          ...(y < 68 ? { top: '100%' } : { bottom: '100%' }) }}>{hovered?.title.split(':')[0] ?? caption}</small>
      </button>;
    })}
  </>;
}
