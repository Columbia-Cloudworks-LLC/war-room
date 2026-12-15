import { useCallback, useEffect, useRef, useState } from 'react';
import type { GeoPoint, MapState } from '../../../types/briefing';
import { MAX_ZOOM, MIN_ZOOM, type Projection, type Camera } from './projection';

interface CameraFrame {
  camera: Camera;
  /** Where the crosshair is right now (it travels ahead of the camera). */
  cross: GeoPoint;
  /** True once camera and crosshair have settled on the node's target. */
  locked: boolean;
}

const FLIGHT_MS = 1700;
const CROSS_MS = 800;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** A staged sentence may pull back further than the hand can, to hold a distant place a move or a message names. */
const STAGED_MIN_ZOOM = 0.2;

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Drives the map camera. When `target` changes the crosshair sweeps to the
 * new coordinates first, then the camera flies in behind it; zoom is
 * interpolated in log space so the flight feels even at every scale.
 * `key` names the target: a new key starts a flight lasting `flightMs`.
 * While `hold` is given the camera is simply there, with no flight (it may
 * change every frame); the first key after it is dropped flies on from it.
 * `maxZoom` is how close this chart may come (a theater fought over at beach scale sets its own).
 */
export function useCamera(target: MapState, key: string, proj: Projection, width: number, height: number, flightMs = FLIGHT_MS, hold?: Camera, maxZoom = MAX_ZOOM) {
  const clampZoom = (z: number) => Math.min(maxZoom, Math.max(MIN_ZOOM, z));
  const settle = (): CameraFrame => ({
    camera: { ...target.center, zoom: Math.min(maxZoom, Math.max(STAGED_MIN_ZOOM, target.zoom)) },
    cross: { lat: target.crosshairTarget.lat, lon: target.crosshairTarget.lon },
    locked: true,
  });

  const heldAt = (camera: Camera): CameraFrame => ({ camera, cross: { lat: target.crosshairTarget.lat, lon: target.crosshairTarget.lon }, locked: false });

  const [frame, setFrame] = useState<CameraFrame>(() => (hold ? heldAt(hold) : settle()));
  if (hold && (frame.camera.lat !== hold.lat || frame.camera.lon !== hold.lon || frame.camera.zoom !== hold.zoom)) setFrame(heldAt(hold));
  const held = useRef(hold);
  held.current = hold;
  const frameRef = useRef(frame);
  frameRef.current = frame;
  const raf = useRef(0);
  const firstRun = useRef(true);

  const cancel = useCallback(() => cancelAnimationFrame(raf.current), []);

  const flyTo = useCallback(() => {
    cancel();
    if (prefersReducedMotion()) return setFrame(settle());

    const from = frameRef.current;
    const to = settle();
    const view = proj.view(from.camera, width, height);
    const [x, y] = proj.screen(to.camera, view);
    const dx = x - width / 2, dy = y - height / 2;
    const ratio = to.camera.zoom / from.camera.zoom;
    const distance = Math.hypot(dx, dy) * Math.min(1, ratio) / Math.max(1, Math.min(width, height));
    const [ax, ay] = proj.screen(from.cross, view);
    const [bx, by] = proj.screen(to.cross, view);
    const travel = Math.max(distance, Math.hypot(bx - ax, by - ay) / Math.max(1, Math.min(width, height)) * 0.5);
    const change = Math.abs(Math.log(ratio));
    if (travel < 0.002 && change < 0.002) return setFrame(to);
    const duration = Math.min(flightMs + 500, 340 + 940 * Math.log1p(travel) + 480 * change);
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const tc = Math.min(1, (now - t0) / Math.min(CROSS_MS, duration * 0.68));
      const e = t * t * (3 - 2 * t);
      // As in replay, travel farther while pulled back. Interpolate in chart space even at the pole.
      const pan = Math.abs(ratio - 1) < 1e-6 ? e : (1 - ratio ** -e) / (1 - 1 / ratio);
      const lift = 4 * e * (1 - e) * Math.max(0, distance - 0.55) * 0.7;
      const ec = ease(tc);
      setFrame(t === 1 ? to : {
        camera: {
          ...proj.unproject(width / 2 + dx * pan, height / 2 + dy * pan, view),
          zoom: Math.max(STAGED_MIN_ZOOM, from.camera.zoom * ratio ** e / (1 + lift)),
        },
        cross: proj.unproject(lerp(ax, bx, ec), lerp(ay, by, ec), view),
        locked: false,
      });
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (held.current) return cancel();
    flyTo();
    return cancel;
  }, [flyTo, cancel]);

  /** Manual pan/zoom. Cancels any flight; the crosshair stays on its target. */
  const nudge = useCallback(
    (fn: (c: Camera) => Camera) => {
      cancel();
      setFrame((f) => {
        const next = fn(f.camera);
        return {
          camera: { lat: next.lat, lon: next.lon, zoom: f.camera.zoom < MIN_ZOOM ? Math.min(maxZoom, Math.max(f.camera.zoom, next.zoom)) : clampZoom(next.zoom) },
          cross: { lat: target.crosshairTarget.lat, lon: target.crosshairTarget.lon },
          locked: true,
        };
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, cancel],
  );

  return { frame, nudge, recentre: flyTo };
}

/** Follows `target` with a short ease, so layout shifts (the exhibit tray) do not jolt the chart. */
export function useEased(target: number, ms = 350): number {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  from.current = value;
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return setValue(target);
    const t0 = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - t0) / ms);
      setValue(start + (target - start) * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}
