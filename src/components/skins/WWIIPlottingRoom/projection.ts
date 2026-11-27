import type { Georeference, GeoPoint } from '../../../types/briefing';
import type { DockInset } from '../../dock';
import type { Basemap } from './basemaps';

export const MIN_ZOOM = 0.75;
export const MAX_ZOOM = 12;
const KM_PER_DEG_LAT = 111.2;
/** Nominal frame the theater fills at zoom 1; real viewports scale from it. */
const NOMINAL_W = 1000;
const NOMINAL_H = 640;

export interface Camera {
  lat: number;
  lon: number;
  zoom: number;
}

/** A camera resolved against a real viewport, in CSS pixels. */
export interface View {
  lat: number;
  lon: number;
  /** Pixels per world unit. */
  s: number;
  w: number;
  h: number;
}

export interface Projection {
  /** Pixels to a degree of latitude at zoom 1 in the nominal frame. */
  scale: number;
  world(p: GeoPoint): [number, number];
  view(cam: Camera, w: number, h: number): View;
  /**
   * The camera that holds the whole theater frame in a viewport, in the middle of what `inset` leaves clear.
   * It is the frame the scenario chart closes in on, so the two can be laid over each other.
   */
  frame(w: number, h: number, inset?: DockInset): Camera;
  screen(p: GeoPoint, v: View): [number, number];
  unproject(x: number, y: number, v: View): GeoPoint;
  kmToPx(km: number, v: View): number;
  /** SVG transform that lays a georeferenced image (in its own pixels) onto world units. */
  imageTransform(g: Georeference): string;
  /** World units to a kilometre. */
  perKm: number;
  /** True on a sheet whose parallels are arcs and whose north is not everywhere up (a polar sheet). */
  curved: boolean;
  /** The parallels and meridians a view reaches, generously, in whole degrees. `extraRight`: chart beyond the view's width. */
  looking(v: View, extraRight?: number): { west: number; east: number; south: number; north: number };
  /** `p` with its longitude written the way nearest `ref`, so that going from one to the other never runs the long way round the Pole. */
  near<P extends GeoPoint>(p: P, ref: GeoPoint): P;
  /** The compass bearing that points straight up the sheet's north at `p`: degrees clockwise from the top of the chart to north there. */
  northAt(p: GeoPoint): number;
}

/** A box of the chart in world units. */
interface Rect { x0: number; y0: number; x1: number; y1: number }
/** How a projection lays the globe on the sheet: world units either way, and the theater's frame in them. */
interface Plane {
  fwd(lon: number, lat: number): [number, number];
  inv(x: number, y: number): GeoPoint;
  frame: Rect;
  /** World units to a kilometre. */
  perKm: number;
  curved: boolean;
  /** The longitude nearest `ref` that names the same meridian. */
  near(lon: number, ref: number): number;
}

const RAD = Math.PI / 180;
const EARTH_KM = 6371;

/** Equirectangular, scaled at the theater's mid-latitude. Fine at the extent of a battlefield or a front. */
function flat(base: Basemap): Plane {
  const cos = Math.cos(base.origin.lat * RAD);
  const spanX = (base.bounds.east - base.bounds.west) * cos;
  const spanY = base.bounds.north - base.bounds.south;
  const k = Math.max(NOMINAL_W / spanX, NOMINAL_H / spanY);
  const fwd = (lon: number, lat: number): [number, number] => [(lon - base.origin.lon) * cos * k, (base.origin.lat - lat) * k];
  const [x0, y0] = fwd(base.bounds.west, base.bounds.north);
  const [x1, y1] = fwd(base.bounds.east, base.bounds.south);
  return { fwd, inv: (x, y) => ({ lon: x / (cos * k) + base.origin.lon, lat: base.origin.lat - y / k }), frame: { x0, y0, x1, y1 }, perKm: k / KM_PER_DEG_LAT, curved: false, near: (lon) => lon };
}

/**
 * Polar stereographic about the South Pole, for a sheet that holds the Pole: meridians are straight
 * lines out of it, parallels circles round it, and shapes are true. The meridian `up` runs straight
 * up the sheet. World units are kilometres on the sheet times a constant.
 */
function polarSouth(polar: NonNullable<Basemap['polar']>): Plane {
  const { up, frame } = polar;
  const k = Math.max(NOMINAL_W / (frame.right - frame.left), NOMINAL_H / (frame.top - frame.bottom));
  const fwd = (lon: number, lat: number): [number, number] => {
    const r = 2 * EARTH_KM * Math.tan(((90 + lat) / 2) * RAD) * k;
    const a = (lon - up) * RAD;
    return [r * Math.sin(a), -r * Math.cos(a)];
  };
  const near = (lon: number, ref: number) => lon - Math.round((lon - ref) / 360) * 360;
  const inv = (x: number, y: number): GeoPoint => {
    const r = Math.hypot(x, y) / k;
    const lat = 2 * Math.atan(r / (2 * EARTH_KM)) / RAD - 90;
    return { lat, lon: r < 1e-9 ? up : near(up + Math.atan2(x, -y) / RAD, up) };
  };
  return { fwd, inv, frame: { x0: frame.left * k, y0: -frame.top * k, x1: frame.right * k, y1: -frame.bottom * k }, perKm: k, curved: true, near };
}

export function createProjection(base: Basemap): Projection {
  const plane = base.polar ? polarSouth(base.polar) : flat(base);
  const { frame: f, perKm } = plane;
  const world = (p: GeoPoint): [number, number] => plane.fwd(p.lon, p.lat);
  const unproject = (x: number, y: number, v: View): GeoPoint => {
    const [cx, cy] = world(v);
    return plane.inv((x - v.w / 2) / v.s + cx, (y - v.h / 2) / v.s + cy);
  };
  const norm = (w: number, h: number) => Math.sqrt((w * h) / (NOMINAL_W * NOMINAL_H));

  return {
    scale: perKm * KM_PER_DEG_LAT,
    perKm,
    curved: plane.curved,
    world,
    view: (cam, w, h) => ({ lat: cam.lat, lon: cam.lon, s: cam.zoom * norm(w, h), w, h }),
    frame(w, h, inset = { left: 0, bottom: 0 }) {
      const clearW = Math.max(1, w - inset.left);
      const clearH = Math.max(1, h * (1 - inset.bottom));
      /** Pixels to a world unit. */
      const s = Math.min(clearH / (f.y1 - f.y0), clearW / (f.x1 - f.x0));
      // The frame sits in the middle of what the inset leaves clear: to the right of the panel, above the footer.
      return { ...plane.inv((f.x0 + f.x1) / 2 - inset.left / 2 / s, (f.y0 + f.y1) / 2 + (h * inset.bottom) / 2 / s), zoom: s / norm(w, h) };
    },
    screen(p, v) {
      const [wx, wy] = world(p);
      const [cx, cy] = world(v);
      return [(wx - cx) * v.s + v.w / 2, (wy - cy) * v.s + v.h / 2];
    },
    unproject,
    kmToPx: (km, v) => km * perKm * v.s,
    imageTransform(g) {
      if (plane.curved) {
        // A sheet fitted on the polar plane: its coefficients give kilometres from the Pole (x right, y up the sheet).
        if (!g.polar) return '';
        // Turned first if the sheet was fitted with another meridian up.
        const d = (g.polar.up - (base.polar?.up ?? 0)) * RAD;
        const turn = (i: 0 | 1 | 2): [number, number] => [g.polar!.x[i] * Math.cos(d) + g.polar!.y[i] * Math.sin(d), -g.polar!.x[i] * Math.sin(d) + g.polar!.y[i] * Math.cos(d)];
        const [[ax, ay], [bx, by], [cx, cy]] = [turn(0), turn(1), turn(2)];
        return `matrix(${perKm * ax} ${-perKm * ay} ${perKm * bx} ${-perKm * by} ${perKm * cx} ${-perKm * cy})`;
      }
      const [x0, y0] = plane.fwd(0, 0);
      const [x1] = plane.fwd(1, 0);
      const [, y1] = plane.fwd(0, 1);
      const [kx, ky] = [x1 - x0, y1 - y0];
      return `matrix(${kx * g.lon[0]} ${ky * g.lat[0]} ${kx * g.lon[1]} ${ky * g.lat[1]} ${x0 + kx * g.lon[2]} ${y0 + ky * g.lat[2]})`;
    },
    looking(v, extraRight = 0) {
      if (!plane.curved) {
        const [nw, se] = [unproject(0, 0, v), unproject(v.w + extraRight, v.h, v)];
        return { west: Math.floor(nw.lon) - 1, east: Math.ceil(se.lon) + 1, south: Math.max(-89, Math.floor(se.lat) - 1), north: Math.min(89, Math.ceil(nw.lat) + 1) };
      }
      // Round the edge of the chart: the parallels it reaches, and the meridians, all of them if the Pole is on it.
      const [w, h] = [v.w + extraRight, v.h];
      const [px, py] = this.screen({ lat: -90, lon: 0 }, v);
      const holdsPole = px >= 0 && px <= w && py >= 0 && py <= h;
      const edge: GeoPoint[] = [];
      for (let i = 0; i < 24; i++) {
        const t = i / 24;
        edge.push(unproject(t * w, 0, v), unproject(w, t * h, v), unproject((1 - t) * w, h, v), unproject(0, (1 - t) * h, v));
      }
      const north = Math.min(-1, Math.ceil(Math.max(...edge.map((p) => p.lat))) + 1);
      if (holdsPole) return { west: Math.round(v.lon) - 180, east: Math.round(v.lon) + 180, south: -90, north };
      const ref = unproject(w / 2, h / 2, v).lon;
      const lons = edge.map((p) => plane.near(p.lon, ref));
      return { west: Math.floor(Math.min(...lons)) - 1, east: Math.ceil(Math.max(...lons)) + 1, south: Math.max(-90, Math.floor(Math.min(...edge.map((p) => p.lat))) - 1), north };
    },
    near: (p, ref) => (plane.curved ? { ...p, lon: plane.near(p.lon, ref.lon) } : p),
    northAt(p) {
      if (!plane.curved) return 0;
      const [x0, y0] = plane.fwd(p.lon, p.lat);
      const [x1, y1] = plane.fwd(p.lon, Math.min(-0.01, p.lat + 0.01));
      return Math.atan2(x1 - x0, -(y1 - y0)) / RAD;
    },
  };
}

/** The meridians and parallels a chart looking at `looking` rules: a line a degree, or every five or ten when it holds a great deal. */
export function graticuleFor(looking: { west: number; east: number; south: number; north: number }, curved: boolean): { lons: number[]; lats: number[] } {
  const stepFor = (span: number) => (span > 60 ? 10 : span > 24 ? 5 : 1);
  const [lonSpan, latSpan] = [looking.east - looking.west, looking.north - looking.south];
  // On a polar sheet the two are ruled apart: every meridian meets at the Pole, however few parallels are in view.
  const lonStep = curved ? (lonSpan > 200 ? 10 : lonSpan > 60 ? 5 : lonSpan > 20 ? 2 : 1) : stepFor(Math.max(lonSpan, latSpan));
  const latStep = curved ? (latSpan > 30 ? 5 : 1) : lonStep;
  const lons: number[] = [];
  const lats: number[] = [];
  for (let lon = Math.ceil(looking.west / lonStep) * lonStep; lon <= looking.east && lons.length < 360; lon += lonStep) if (!curved || lon < looking.west + 360) lons.push(lon);
  for (let lat = Math.ceil(looking.south / latStep) * latStep; lat <= looking.north; lat += latStep) lats.push(lat);
  return { lons, lats };
}

export function formatCoord(p: GeoPoint): string {
  const dm = (value: number, pos: string, neg: string) => {
    const a = Math.abs(value);
    let d = Math.floor(a);
    let m = Math.round((a - d) * 60);
    if (m === 60) (d += 1), (m = 0);
    return `${d}°${String(m).padStart(2, '0')}′${value >= 0 ? pos : neg}`;
  };
  // A longitude written past 180 is read back as west.
  return `${dm(p.lat, 'N', 'S')} ${dm(p.lon > 180 ? p.lon - 360 : p.lon, 'E', 'W')}`;
}
