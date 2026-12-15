import { useEffect, useRef, useState } from 'react';
import type { GeoPoint, GroundTruthMap, Inference, MapFeature, PlotVerdict } from '../../../types/briefing';

/**
 * Presentation helpers for the debrief's ground-truth map. Pure layout and
 * motion: every fact comes from `decisionGate.groundTruthMap`.
 */

export type TruthKind = PlotVerdict | 'UNPLOTTED';

export interface TruthEntry {
  /** 1-based; the same number marks the map and the ledger. */
  n: number;
  kind: TruthKind;
  feature: MapFeature;
  /** Where it really was: the actual position, or the plotted one. */
  final: GeoPoint | undefined;
  note: string;
  sourceIds: string[];
  /** Set when the entry is a reading or an inference, not a recorded fact. */
  inference?: Inference;
}

export const TRUTH_LABEL: Record<TruthKind, string> = {
  AS_PLOTTED: 'As plotted',
  MISPLACED: 'Elsewhere',
  GHOST: 'Not there',
  DISPERSED: 'Scattered',
  UNPLOTTED: 'Never plotted',
};

/** Corrections first (in data order), then what was never plotted. */
export function truthEntries(features: MapFeature[], truth: GroundTruthMap): TruthEntry[] {
  const byId = new Map(features.map((f) => [f.featureId, f]));
  const out: TruthEntry[] = [];
  for (const c of truth.corrections) {
    const feature = byId.get(c.featureId);
    if (!feature) continue;
    out.push({ n: out.length + 1, kind: c.verdict, feature, final: c.actualPosition ?? feature.position ?? feature.path?.at(-1), note: c.note, sourceIds: c.sourceIds, inference: c.inference });
  }
  for (const { note, ...feature } of truth.unplotted) {
    out.push({ n: out.length + 1, kind: 'UNPLOTTED', feature, final: feature.position ?? feature.path?.at(-1), note, sourceIds: feature.sourceIds, inference: feature.inference });
  }
  return out;
}

const REVEAL_MS = 1100;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** 0 = as believed, 1 = as it was. Eased; jumps when reduced motion is set. */
export function useReveal() {
  const [t, setT] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const tRef = useRef(t);
  tRef.current = t;

  useEffect(() => {
    if (target === null) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return setT(target);
    const from = tRef.current;
    if (from === target) return;
    const duration = REVEAL_MS * Math.abs(target - from);
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setT(from + (target - from) * ease(p));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return { t, target, setTarget, scrub(value: number) {
    setTarget(null);
    setT(value);
  } };
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerpGeo = (a: GeoPoint, b: GeoPoint, t: number): GeoPoint => ({ lat: lerp(a.lat, b.lat, t), lon: lerp(a.lon, b.lon, t) });

/** Great-circle distance, for "moved 640 km" labels. */
export function distanceKm(a: GeoPoint, b: GeoPoint): number {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/**
 * Where to pin a pointer for an off-screen point: on the ray from the view
 * centre towards it, clamped to a rectangle `inset` px inside the frame.
 * Returns null when the point is on screen.
 */
export function edgePointer(x: number, y: number, w: number, h: number, inset: number): { x: number; y: number; angle: number } | null {
  if (x >= inset && x <= w - inset && y >= inset && y <= h - inset) return null;
  const cx = w / 2;
  const cy = h / 2;
  const dx = x - cx;
  const dy = y - cy;
  const scale = Math.min(dx === 0 ? Infinity : (w / 2 - inset) / Math.abs(dx), dy === 0 ? Infinity : (h / 2 - inset) / Math.abs(dy));
  return { x: cx + dx * scale, y: cy + dy * scale, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}
