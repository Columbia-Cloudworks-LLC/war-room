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
}

/** Equirectangular, scaled at the theater's mid-latitude. Fine at this extent. */
export function createProjection(base: Basemap): Projection {
  const cos = Math.cos((base.origin.lat * Math.PI) / 180);
  const spanX = (base.bounds.east - base.bounds.west) * cos;
  const spanY = base.bounds.north - base.bounds.south;
  const k = Math.max(NOMINAL_W / spanX, NOMINAL_H / spanY);

  const world = (p: GeoPoint): [number, number] => [(p.lon - base.origin.lon) * cos * k, (base.origin.lat - p.lat) * k];

  return {
    scale: k,
    world,
    view: (cam, w, h) => ({ lat: cam.lat, lon: cam.lon, s: cam.zoom * Math.sqrt((w * h) / (NOMINAL_W * NOMINAL_H)), w, h }),
    frame(w, h, inset = { left: 0, bottom: 0 }) {
      const clearW = Math.max(1, w - inset.left);
      const clearH = Math.max(1, h * (1 - inset.bottom));
      /** Pixels to a degree of latitude. */
      const px = Math.min(clearH / spanY, clearW / spanX);
      return {
        lat: (base.bounds.south + base.bounds.north) / 2 - (h * inset.bottom) / 2 / px,
        lon: (base.bounds.west + base.bounds.east) / 2 - inset.left / 2 / (px * cos),
        zoom: px / k / Math.sqrt((w * h) / (NOMINAL_W * NOMINAL_H)),
      };
    },
    screen(p, v) {
      const [wx, wy] = world(p);
      const [cx, cy] = world(v);
      return [(wx - cx) * v.s + v.w / 2, (wy - cy) * v.s + v.h / 2];
    },
    unproject(x, y, v) {
      const [cx, cy] = world(v);
      const wx = (x - v.w / 2) / v.s + cx;
      const wy = (y - v.h / 2) / v.s + cy;
      return { lon: wx / (cos * k) + base.origin.lon, lat: base.origin.lat - wy / k };
    },
    kmToPx: (km, v) => (km / KM_PER_DEG_LAT) * k * v.s,
    imageTransform(g) {
      const kx = cos * k;
      return `matrix(${kx * g.lon[0]} ${-k * g.lat[0]} ${kx * g.lon[1]} ${-k * g.lat[1]} ${kx * (g.lon[2] - base.origin.lon)} ${k * (base.origin.lat - g.lat[2])})`;
    },
  };
}

export function formatCoord(p: GeoPoint): string {
  const dm = (value: number, pos: string, neg: string) => {
    const a = Math.abs(value);
    let d = Math.floor(a);
    let m = Math.round((a - d) * 60);
    if (m === 60) (d += 1), (m = 0);
    return `${d}°${String(m).padStart(2, '0')}′${value >= 0 ? pos : neg}`;
  };
  return `${dm(p.lat, 'N', 'S')} ${dm(p.lon, 'E', 'W')}`;
}
