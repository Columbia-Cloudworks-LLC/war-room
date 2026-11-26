import { useEffect, useState } from 'react';
import type { TheaterId } from '../../../../types/briefing';
import { loadTerrain } from '../basemaps/terrain';
import { loadPlaces } from '../basemaps/places';
import type { PlaceKind, Places, Terrain, TerrainLine } from '../basemaps/types';

/** Inland detail under the plots: relief, water, roads and rail, as a printed chart would carry them. The lines themselves are drawn by `Ground`. */

/** Undefined while the file is loading, null when the theater has none. */
export function useTerrain(theaterId: TheaterId): Terrain | null | undefined {
  const [terrain, setTerrain] = useState<{ id: TheaterId; data: Terrain | null } | null>(null);
  useEffect(() => {
    let live = true;
    void loadTerrain(theaterId).then((data) => live && setTerrain({ id: theaterId, data }));
    return () => {
      live = false;
    };
  }, [theaterId]);
  return terrain?.id === theaterId ? terrain.data : undefined;
}

export function usePlaces(theaterId: TheaterId): Places | null {
  const [places, setPlaces] = useState<{ id: TheaterId; data: Places | null } | null>(null);
  useEffect(() => {
    let live = true;
    void loadPlaces(theaterId).then((data) => live && setPlaces({ id: theaterId, data }));
    return () => {
      live = false;
    };
  }, [theaterId]);
  return places?.id === theaterId ? places.data : null;
}

/** The mark a printed place carries, as a survey sheet's conventional signs would: drawn about (0, 0). */
export function PlaceMark({ kind }: { kind: PlaceKind | undefined }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1 } as const;
  switch (kind) {
    case 'CITY':
      return (
        <>
          <circle r="3.1" {...line} />
          <circle r="1.3" fill="currentColor" />
        </>
      );
    case 'VILLAGE':
    case 'NAMED':
      return <circle r="1.3" fill="currentColor" />;
    case 'HAMLET':
      return <circle r="1" fill="currentColor" />;
    case 'FORT':
      return <path d="M0 -3.4L3.2 -1L2 2.8H-2L-3.2 -1Z" {...line} />;
    case 'CASTLE':
      return <path d="M-2.6 2.6V-2.6H-1V-1.2H1V-2.6H2.6V2.6Z" {...line} />;
    case 'STATION':
      return <rect x="-3" y="-1.5" width="6" height="3" fill="currentColor" />;
    case 'BRIDGE':
      return <path d="M-3.4 -2.2L-2 -1H2L3.4 -2.2M-3.4 2.2L-2 1H2L3.4 2.2" {...line} />;
    case 'FARM':
      return <rect x="-2" y="-2" width="4" height="4" {...line} />;
    case 'CHURCH':
      return <path d="M0 -3.4V3.4M-2.2 -1.2H2.2" {...line} />;
    case 'PEAK':
      return <path d="M0 -2.8L2.8 2.2H-2.8Z" {...line} />;
    case 'CAPE':
    case 'ISLAND':
      return null;
    case 'SITE':
      return <path d="M0 -3L3 0L0 3L-3 0Z" {...line} />;
    default:
      return <circle r="1.6" fill="currentColor" />;
  }
}

/**
 * A theater's main rivers, roads and railways (those drawn at zoom 1) stay up however far the chart
 * pulls back to hold a distant place; contours thin out, or the sheet would turn solid.
 */
export const lineShown = (l: { kind: TerrainLine['kind']; minZoom: number; maxZoom?: number }, zoom: number) =>
  (zoom >= l.minZoom || (l.kind !== 'CONTOUR' && l.minZoom <= 1)) && zoom < (l.maxZoom ?? Infinity);

const extents = new WeakMap<TerrainLine, [number, number, number, number]>();
/** [west, south, east, north] of a line, worked out once. */
function extentOf(line: TerrainLine): [number, number, number, number] {
  let hit = extents.get(line);
  if (!hit) {
    hit = [Infinity, Infinity, -Infinity, -Infinity];
    for (const [lon, lat] of line.path) {
      hit[0] = Math.min(hit[0], lon);
      hit[1] = Math.min(hit[1], lat);
      hit[2] = Math.max(hit[2], lon);
      hit[3] = Math.max(hit[3], lat);
    }
    extents.set(line, hit);
  }
  return hit;
}

export interface LineName {
  name: string;
  kind: TerrainLine['kind'];
  x: number;
  y: number;
  angle: number;
}

/**
 * Where each road, railway and stream name may be printed, turned to run along the line: for each
 * name a few stretches well apart, best first (nearest a ring a third of the way out from the
 * centre). The chart prints the first that is clear of its other lettering.
 */
export function lineNames(terrain: Pick<Terrain, 'lines'>, zoom: number, screen: (lon: number, lat: number) => [number, number], w: number, h: number): LineName[][] {
  const all = new Map<string, (LineName & { score: number })[]>();
  for (const line of terrain.lines) {
    if (!line.name || !lineShown(line, zoom)) continue;
    // Most named lines are nowhere near the chart: two corners of a line's extent say so without walking it.
    const [bw, bs, be, bn] = extentOf(line);
    const [x0, y0] = screen(bw, bn);
    const [x1, y1] = screen(be, bs);
    if (x1 < 70 || x0 > w - 70 || y1 < 40 || y0 > h - 40) continue;
    // A name needs a stretch every ninety pixels or so, not every vertex: a long river is sampled, not walked.
    const step = Math.max(1, Math.floor(line.path.length / 80));
    for (let i = 1; i < line.path.length; i += step) {
      const a = screen(line.path[i - 1]![0], line.path[i - 1]![1]);
      const b = screen(line.path[i]![0], line.path[i]![1]);
      const x = (a[0] + b[0]) / 2;
      const y = (a[1] + b[1]) / 2;
      if (x < 70 || x > w - 70 || y < 40 || y > h - 40) continue;
      // Prefer a spot a third of the way out from the centre: clear of the reticle, well inside the frame.
      const score = Math.abs(Math.hypot(x - w / 2, y - h / 2) - Math.min(w, h) * 0.3);
      let angle = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
      if (angle > 90) angle -= 180;
      if (angle < -90) angle += 180;
      const spots = all.get(line.name) ?? [];
      spots.push({ name: line.name, kind: line.kind, x, y, angle, score });
      all.set(line.name, spots);
    }
  }
  // Best first, dropping stretches within 90 px of a better one, at most five a name.
  return [...all.values()].map((spots) => {
    const kept: (LineName & { score: number })[] = [];
    for (const s of spots.sort((a, b) => a.score - b.score)) {
      if (kept.length < 5 && kept.every((k) => Math.hypot(k.x - s.x, k.y - s.y) > 90)) kept.push(s);
    }
    return kept;
  });
}
