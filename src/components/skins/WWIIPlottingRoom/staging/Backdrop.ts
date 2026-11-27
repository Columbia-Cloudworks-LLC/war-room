import { useEffect, useMemo, useState } from 'react';
import { loadBackdropCell, loadBackdropLand } from '../basemaps/backdrop';
import { clipTo, type Pt } from '../../../../lib/clip';
import type { BackdropLand, BackdropLine, Basemap, GeoBox, Terrain, TerrainLine } from '../basemaps/types';

/**
 * What lies beyond a theater's own ground: the world backdrop's land, and the rivers and relief of
 * the cells the chart is looking at, left out wherever the theater's terrain file covers the ground
 * itself. Fact-free: Natural Earth and elevation tiles, the same for every theater.
 */

/** No chart looks at more of the world than this at once. */
const MAX_CELLS = 48;

/** The runs of `path` outside `box`. */
const outside = (path: Pt[], box: GeoBox): Pt[][] => clipTo(path, box, false);

/** The area a theater's own land was cut to: outside it the backdrop's coarser land is drawn. */
export function landCoverage(base: Basemap): GeoBox {
  const box = { ...base.bounds };
  for (const ring of base.land) {
    for (const [lon, lat] of ring) {
      box.west = Math.min(box.west, lon);
      box.east = Math.max(box.east, lon);
      box.south = Math.min(box.south, lat);
      box.north = Math.max(box.north, lat);
    }
  }
  return box;
}

/**
 * `terrain` is undefined while the theater's own file is still loading: the backdrop's lines wait
 * for it, since only it says where they must stay out. `scale` is the chart's pixels to a degree of
 * latitude at zoom 1, which turns each line's `minScale` into this theater's zoom.
 */
export function useBackdrop(terrain: Terrain | null | undefined, scale: number, view: GeoBox): { land: BackdropLand | null; lines: Terrain | null } {
  const [land, setLand] = useState<BackdropLand | null>(null);
  useEffect(() => {
    let live = true;
    void loadBackdropLand().then((l) => live && setLand(l));
    return () => {
      live = false;
    };
  }, []);

  const cell = land?.cell;
  const keys = useMemo(() => {
    if (!cell) return '';
    const out: string[] = [];
    for (let x = Math.floor(view.west / cell) * cell; x < view.east && out.length < MAX_CELLS; x += cell) {
      for (let y = Math.floor(view.south / cell) * cell; y < view.north && out.length < MAX_CELLS; y += cell) out.push(`${((((x + 180) % 360) + 360) % 360) - 180}_${y}`);
    }
    return out.join(' ');
  }, [cell, view.west, view.east, view.south, view.north]);

  const [cells, setCells] = useState<{ keys: string; lines: BackdropLine[] } | null>(null);
  useEffect(() => {
    if (!keys) return;
    let live = true;
    void Promise.all(keys.split(' ').map(loadBackdropCell)).then((lists) => live && setCells({ keys, lines: lists.flat() }));
    return () => {
      live = false;
    };
  }, [keys]);

  const lines = useMemo((): Terrain | null => {
    if (!cells || !land || terrain === undefined) return null;
    const out: TerrainLine[] = [];
    for (const line of cells.lines) {
      if (line.kind === 'STREAM' && terrain?.backdrop?.rivers === false) continue;
      let pieces: Pt[][] = [line.path];
      for (const box of (line.kind === 'CONTOUR' ? terrain?.cover?.relief : terrain?.cover?.water) ?? []) pieces = pieces.flatMap((p) => outside(p, box));
      const minZoom = Math.round((line.minScale / scale) * 100) / 100;
      const name = line.name === undefined ? undefined : (terrain?.backdrop?.rename?.[line.name] ?? line.name);
      for (const path of pieces) out.push({ kind: line.kind, name, rank: line.rank, elevation: line.elevation, minZoom, path });
    }
    return { lines: out, attribution: land.attribution };
  }, [cells, land, terrain, scale]);

  return { land, lines };
}
