import type { GeoPoint, WeatherPicture, WeatherSystem } from '../types/briefing';

/**
 * Weather helpers: where each system of a picture is part-way between two
 * frames. Pure and presentation-agnostic: no pixels, no colours, no clocks.
 */

const STRENGTH = { LIGHT: 1, MODERATE: 2, HEAVY: 3 } as const;
const KM_PER_DEG_LAT = 111.2;

/** A system as it stands at one moment of a picture. */
export interface WeatherMoment extends WeatherSystem {
  /** 1 LIGHT, 2 MODERATE, 3 HEAVY, and anything between while it changes. */
  strength: number;
  /** 0 to 1: a system the next frame lacks fades out, one it adds fades in. */
  presence: number;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixGeo = (a: GeoPoint, b: GeoPoint, t: number): GeoPoint => ({ lat: mix(a.lat, b.lat, t), lon: mix(a.lon, b.lon, t) });
/** Bearings turn the short way round. */
const mixBearing = (a: number, b: number, t: number) => (a + (((b - a + 540) % 360) - 180) * t + 360) % 360;

/** `km` east and north of `p`. */
export function offsetKm(p: GeoPoint, eastKm: number, northKm: number): GeoPoint {
  return { lat: p.lat + northKm / KM_PER_DEG_LAT, lon: p.lon + eastKm / (KM_PER_DEG_LAT * Math.cos((p.lat * Math.PI) / 180)) };
}

/** Whether two frames' entries for one `systemId` are the same body of weather, drawn the same way. */
function continues(a: WeatherSystem, b: WeatherSystem): boolean {
  return a.kind === b.kind && !!a.position === !!b.position && (a.path?.length ?? 0) === (b.path?.length ?? 0);
}

/**
 * The picture at `at`, counted in frames: 0 is the first frame, 1 the second,
 * 0.5 half-way from one to the other. Out-of-range values are clamped.
 */
export function weatherAt(picture: WeatherPicture, at: number): { frameIndex: number; label: string; systems: WeatherMoment[] } {
  const last = picture.frames.length - 1;
  const pos = Math.min(last, Math.max(0, at));
  const i = Math.min(last, Math.floor(pos));
  const t = pos - i;
  const from = picture.frames[i]!;
  const to = picture.frames[Math.min(last, i + 1)]!;
  const still = (s: WeatherSystem, presence: number): WeatherMoment => ({ ...s, strength: STRENGTH[s.intensity], presence });
  const frameIndex = t < 0.5 ? i : Math.min(last, i + 1);
  if (t === 0) return { frameIndex, label: from.label, systems: from.systems.map((s) => still(s, 1)) };

  const systems: WeatherMoment[] = [];
  for (const a of from.systems) {
    const b = to.systems.find((s) => s.systemId === a.systemId);
    if (!b || !continues(a, b)) {
      systems.push(still(a, 1 - t));
      continue;
    }
    systems.push({
      ...(t < 0.5 ? a : b),
      ...(a.position && b.position && { position: mixGeo(a.position, b.position, t), radiusKm: mix(a.radiusKm ?? 0, b.radiusKm ?? 0, t) }),
      ...(a.path && b.path && { path: a.path.map((p, k) => mixGeo(p, b.path![k]!, t)), widthKm: mix(a.widthKm ?? 0, b.widthKm ?? 0, t) }),
      ...(a.headingDeg !== undefined && b.headingDeg !== undefined && { headingDeg: mixBearing(a.headingDeg, b.headingDeg, t) }),
      strength: mix(STRENGTH[a.intensity], STRENGTH[b.intensity], t),
      presence: 1,
    });
  }
  for (const b of to.systems) {
    const a = from.systems.find((s) => s.systemId === b.systemId);
    if (!a || !continues(a, b)) systems.push(still(b, t));
  }
  return { frameIndex, label: (t < 0.5 ? from : to).label, systems };
}
