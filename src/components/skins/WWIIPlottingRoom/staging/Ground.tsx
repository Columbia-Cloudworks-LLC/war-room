import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { assetUrl } from './ExhibitTray';
import type { BackdropLand, Basemap, GeoBox, Terrain, TerrainLine } from '../basemaps/types';
import type { Projection, View } from '../projection';
import { lineShown } from './TerrainLayer';

/**
 * The ground under the plots, drawn on a canvas: sea, graticule, the world backdrop's land, the
 * theater's own land and coast, and every terrain line. It is by far the most geometry on the chart
 * (a theater's terrain alone runs past a hundred thousand vertices), and as SVG the whole of it was
 * painted again on every frame of a camera flight. Here each line is projected once, and a frame
 * draws only the lines in view, skipping vertices closer together than the eye can tell apart.
 * Fact-free, like the layers it draws.
 */

/** A line or ring in world units (x, y, x, y, …) with its extent. */
interface Trace {
  xy: Float64Array;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
interface Batch {
  kind: TerrainLine['kind'];
  rank: 1 | 2;
  minZoom: number;
  maxZoom: number;
  traces: Trace[];
}
interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
type Ink = 'sea' | 'land' | 'coast' | 'paper' | 'neutral' | 'shelf' | 'rock' | 'ice';

const STYLE: Record<TerrainLine['kind'], Record<1 | 2, { ink: Ink; alpha: number; width: number; dash?: [number, number] }>> = {
  CONTOUR: { 1: { ink: 'coast', alpha: 0.42, width: 1 }, 2: { ink: 'coast', alpha: 0.2, width: 0.7 } },
  STREAM: { 1: { ink: 'neutral', alpha: 0.7, width: 1.8 }, 2: { ink: 'neutral', alpha: 0.55, width: 1.1 } },
  ROAD: { 1: { ink: 'paper', alpha: 0.62, width: 1.7 }, 2: { ink: 'paper', alpha: 0.45, width: 1.1 } },
  CREVASSE: { 1: { ink: 'neutral', alpha: 0.5, width: 1 }, 2: { ink: 'neutral', alpha: 0.38, width: 0.8 } },
  RAIL: { 1: { ink: 'paper', alpha: 0.75, width: 2.2, dash: [7, 4] }, 2: { ink: 'paper', alpha: 0.6, width: 1.6, dash: [7, 4] } },
};
const ORDER: TerrainLine['kind'][] = ['CONTOUR', 'CREVASSE', 'STREAM', 'ROAD', 'RAIL'];
/** Vertices nearer the last one drawn than this many pixels are passed over. */
const TOLERANCE_PX = 0.4;

function traceOf(path: readonly (readonly [number, number])[], world: (lon: number, lat: number) => [number, number]): Trace {
  const xy = new Float64Array(path.length * 2);
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (let i = 0; i < path.length; i++) {
    const [x, y] = world(path[i]![0], path[i]![1]);
    xy[i * 2] = x;
    xy[i * 2 + 1] = y;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  return { xy, x0, y0, x1, y1 };
}

/** Lines batched by look and by the zoom they appear at, in the order they are laid down. */
function batchesOf(terrain: Terrain | null | undefined, world: (lon: number, lat: number) => [number, number]): Batch[] {
  if (!terrain) return [];
  const by = new Map<string, Batch>();
  for (const line of terrain.lines) {
    if (line.path.length < 2) continue;
    const key = `${line.kind}|${line.rank}|${line.minZoom}|${line.maxZoom ?? ''}`;
    let batch = by.get(key);
    if (!batch) by.set(key, (batch = { kind: line.kind, rank: line.rank, minZoom: line.minZoom, maxZoom: line.maxZoom ?? Infinity, traces: [] }));
    batch.traces.push(traceOf(line.path, world));
  }
  return [...by.values()].sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || b.rank - a.rank);
}

/** Adds the traces that reach into `box` to the current path. */
function lay(ctx: CanvasRenderingContext2D, traces: readonly Trace[], box: Box, tol: number, close: boolean, least = 0): void {
  for (const t of traces) {
    if (t.x1 < box.x0 || t.x0 > box.x1 || t.y1 < box.y0 || t.y0 > box.y1) continue;
    // Too small to see at this scale (an outcrop among thousands).
    if (least > 0 && t.x1 - t.x0 < least && t.y1 - t.y0 < least) continue;
    const { xy } = t;
    const last = xy.length - 2;
    let lx = xy[0]!;
    let ly = xy[1]!;
    ctx.moveTo(lx, ly);
    for (let i = 2; i < last; i += 2) {
      const x = xy[i]!;
      const y = xy[i + 1]!;
      if (Math.abs(x - lx) + Math.abs(y - ly) < tol) continue;
      ctx.lineTo(x, y);
      lx = x;
      ly = y;
    }
    ctx.lineTo(xy[last]!, xy[last + 1]!);
    if (close) ctx.closePath();
  }
}

interface Props {
  base: Basemap;
  proj: Projection;
  view: View;
  /** The whole chart in CSS pixels (wider than `view` while the exhibit tray is out). */
  w: number;
  h: number;
  zoom: number;
  terrain: Terrain | null | undefined;
  backdrop: { land: BackdropLand | null; lines: Terrain | null };
  /** The area the theater's own land was cut to. */
  coverage: GeoBox;
  graticule: { lons: number[]; lats: number[] };
  looking: GeoBox;
  /** 0 to 1: the terrain lines fade out while a period map lies over them. */
  linesAlpha: number;
  relief?: boolean;
}

/** Shading on dark land is laid on more lightly than on ice. */
const FLAT_SHADE = 0.6;

export function Ground({ base, proj, view, w, h, zoom, terrain, backdrop, coverage, graticule, looking, linesAlpha, relief = true }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const world = useMemo(() => (lon: number, lat: number) => proj.world({ lat, lon }), [proj]);
  const land = useMemo(() => base.land.map((ring) => traceOf(ring, world)), [base, world]);
  const shelf = useMemo(() => (base.shelf ?? []).map((ring) => traceOf(ring, world)), [base, world]);
  const front = useMemo(() => (base.front ?? base.shelf ?? []).map((line) => traceOf(line, world)), [base, world]);
  const rock = useMemo(() => (terrain?.rock ?? []).map((ring) => traceOf(ring, world)), [terrain, world]);
  // A polar sheet carries its whole continent itself: the backdrop's land, cut for flat charts, stays off it.
  const beyond = useMemo(() => (proj.curved ? [] : (backdrop.land?.land.map((ring) => traceOf(ring, world)) ?? [])), [backdrop.land, world, proj]);
  const own = useMemo(() => batchesOf(terrain, world), [terrain, world]);
  const far = useMemo(() => batchesOf(backdrop.lines, world), [backdrop.lines, world]);

  // Shaded relief: images of light and shadow, drawn over the ice once each has arrived.
  const [shade, setShade] = useState<{ i: number; img: HTMLImageElement; x: number; y: number; w: number; h: number }[]>([]);
  useEffect(() => {
    let live = true;
    setShade([]);
    for (const [i, sh] of (terrain?.shade ?? []).entries()) {
      const img = new Image();
      img.decoding = 'async';
      img.src = assetUrl(sh.src);
      const k = proj.perKm;
      // On a flat sheet the image is a box of longitude and latitude, which the chart draws as a rectangle.
      const [nw, se] = 'west' in sh ? [proj.world({ lat: sh.north, lon: sh.west }), proj.world({ lat: sh.south, lon: sh.east })] : [[sh.left * k, -sh.top * k], [sh.right * k, -sh.bottom * k]];
      void img.decode().then(
        () => live && setShade((all) => [...all, { i, img, x: nw[0]!, y: nw[1]!, w: se[0]! - nw[0]!, h: se[1]! - nw[1]! }].sort((a, b) => a.i - b.i)),
        () => undefined,
      );
    }
    return () => {
      live = false;
    };
  }, [terrain, proj]);

  const s = view.s;
  const [cx, cy] = proj.world(view);
  const tx = view.w / 2 - cx * s;
  const ty = view.h / 2 - cy * s;
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;

  useLayoutEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d', { alpha: false });
    if (!el || !ctx) return;
    const css = getComputedStyle(el);
    const ink = (name: Ink) => css.getPropertyValue(`--color-${name}`).trim();
    const [pw, ph] = [Math.max(1, Math.round(w * dpr)), Math.max(1, Math.round(h * dpr))];
    if (el.width !== pw || el.height !== ph) {
      el.width = pw;
      el.height = ph;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = ink('sea');
    ctx.fillRect(0, 0, w, h);

    // From here on in world units; widths are given in pixels and divided by the scale, so they do not grow with the zoom.
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * tx, dpr * ty);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    const px = 1 / s;
    const tol = TOLERANCE_PX * px;
    // What is on the chart, with room for the widest stroke.
    const box: Box = { x0: (-tx - 12) * px, y0: (-ty - 12) * px, x1: (w - tx + 12) * px, y1: (h - ty + 12) * px };
    const stroke = (color: Ink, alpha: number, width: number, dash?: [number, number]) => {
      ctx.strokeStyle = ink(color);
      ctx.globalAlpha = alpha;
      ctx.lineWidth = width * px;
      ctx.setLineDash(dash ? dash.map((d) => d * px) : []);
      ctx.stroke();
    };

    ctx.beginPath();
    for (const lon of graticule.lons) {
      const [x, y1] = world(lon, looking.north);
      const [x2, y2] = world(lon, looking.south);
      ctx.moveTo(x, y1);
      ctx.lineTo(x2, y2);
    }
    for (const lat of graticule.lats) {
      const [x1, y] = world(looking.west, lat);
      ctx.moveTo(x1, y);
      // On a polar sheet a parallel is an arc: stepped a degree at a time.
      if (proj.curved) for (let lon = looking.west + 1; lon <= looking.east; lon += 1) ctx.lineTo(...world(lon, lat));
      else ctx.lineTo(world(looking.east, lat)[0], y);
    }
    ctx.lineCap = 'butt';
    stroke('paper', 0.09, 1);
    ctx.lineCap = 'round';

    const [covX0, covY0] = world(coverage.west, coverage.north);
    const [covX1, covY1] = world(coverage.east, coverage.south);

    // Beyond the theater's own land: the backdrop's coarser coast, so the ground never simply stops.
    if (beyond.length > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
      ctx.rect(covX0, covY0, covX1 - covX0, covY1 - covY0);
      ctx.clip('evenodd');
      ctx.beginPath();
      lay(ctx, beyond, box, tol, true);
      stroke('coast', 0.12, 9);
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink('land');
      ctx.fill();
      stroke('coast', 1, 1.2);
      ctx.restore();
    }

    // Floating ice lies between sea and land: the shelf first, its seaward edge the ice front.
    if (shelf.length > 0) {
      ctx.beginPath();
      lay(ctx, shelf, box, tol, true);
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink('shelf');
      ctx.fill();
      ctx.beginPath();
      lay(ctx, front, box, tol, false);
      stroke('coast', 0.12, 9);
      stroke('coast', 0.8, 1.2, [5, 3]);
    }

    ctx.beginPath();
    lay(ctx, land, box, tol, true);
    ctx.globalAlpha = 1;
    // Where the basemap has shelves the land is an ice sheet, and is inked as one.
    ctx.fillStyle = ink(base.shelf ? 'ice' : 'land');
    ctx.fill();
    if (proj.curved) {
      stroke('coast', 0.12, 9);
      stroke('coast', 1, 1.2);
    } else {
      // The theater's land is cut square at its edge: the coast is stroked a hair inside it, the backdrop's outside.
      const hair = 6 * px;
      if (covX1 - covX0 > hair * 2 && covY1 - covY0 > hair * 2) {
        ctx.save();
        const path = new Path2D();
        path.rect(covX0 + hair, covY0 + hair, covX1 - covX0 - hair * 2, covY1 - covY0 - hair * 2);
        ctx.clip(path);
        // A soft offset copy reads as shoaling water along the coast.
        stroke('coast', 0.12, 9);
        stroke('coast', 1, 1.2);
        ctx.restore();
      }
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (const sh of relief ? shade : []) {
      if (sh.x > box.x1 || sh.x + sh.w < box.x0 || sh.y > box.y1 || sh.y + sh.h < box.y0) continue;
      // Close in, the shading is coarser than the chart and gives way to the contours.
      ctx.globalAlpha = Math.max(0.3, Math.min(0.85, 0.85 - Math.log2(Math.max(1, zoom / 6)) * 0.17)) * (proj.curved ? 1 : FLAT_SHADE);
      ctx.drawImage(sh.img, sh.x, sh.y, sh.w, sh.h);
    }
    ctx.globalAlpha = 1;
    if (rock.length > 0) {
      ctx.beginPath();
      lay(ctx, rock, box, tol, true, 1.5 * px);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = ink('rock');
      ctx.fill();
    }

    if (linesAlpha > 0.004) {
      for (const batch of [...far, ...own]) {
        if (!lineShown(batch, zoom)) continue;
        const look = STYLE[batch.kind][batch.rank];
        ctx.beginPath();
        lay(ctx, batch.traces, box, tol, false);
        // Over shaded relief a contour is a quieter line: the shading already says where the ground rises, and a lone bright
        // contour across a plateau reads as a coast.
        const quiet = batch.kind === 'CONTOUR' && relief && shade.length > 0 ? 0.55 : 1;
        // Fine casing separates the main roads and river banks from the relief at reading scale.
        const detail = Math.max(0, Math.min(1, Math.log2(zoom) / 2));
        const main = batch.rank === 1 && (batch.kind === 'ROAD' || batch.kind === 'STREAM');
        const width = look.width + (main ? detail * (batch.kind === 'STREAM' ? 1 : 0.45) : 0);
        if (main && detail) stroke('sea', 0.72 * linesAlpha * detail, width + 1.8);
        stroke(look.ink, look.alpha * linesAlpha * quiet, width, look.dash);
      }
    }
    ctx.globalAlpha = 1;
    ctx.setLineDash([]);
  }, [s, tx, ty, w, h, dpr, zoom, linesAlpha, relief, land, shelf, front, rock, shade, beyond, own, far, coverage, graticule, looking, world, proj]);

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 block" style={{ width: w, height: h }} />;
}
