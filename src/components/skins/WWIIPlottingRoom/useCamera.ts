import { useCallback, useEffect, useRef, useState } from 'react';
import type { GeoPoint, MapState } from '../../../types/briefing';
import { MAX_ZOOM, MIN_ZOOM, type Camera } from './projection';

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
export function useCamera(target: MapState, key: string, flightMs = FLIGHT_MS, hold?: Camera, maxZoom = MAX_ZOOM) {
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
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / flightMs);
      const tc = Math.min(1, (now - t0) / Math.min(CROSS_MS, flightMs * 0.6));
      const e = ease(t);
      const ec = ease(tc);
      setFrame({
        camera: {
          lat: lerp(from.camera.lat, to.camera.lat, e),
          lon: lerp(from.camera.lon, to.camera.lon, e),
          zoom: Math.exp(lerp(Math.log(from.camera.zoom), Math.log(to.camera.zoom), e)),
        },
        cross: { lat: lerp(from.cross.lat, to.cross.lat, ec), lon: lerp(from.cross.lon, to.cross.lon, ec) },
        locked: t >= 1,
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
