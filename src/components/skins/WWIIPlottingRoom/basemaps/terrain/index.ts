import type { TheaterId } from '../../../../../types/briefing';
import type { Terrain } from '../types';

/**
 * Inland terrain, one generated JSON file per theater (`npm run make:terrain`, or
 * `npm run make:rivers` for continental frames that carry only the big rivers).
 * Loaded on demand and split from the main bundle; a theater without a file
 * simply has none, and the map draws the bare coastline.
 */
const files = import.meta.glob<{ default: unknown }>('./*.json');
const cache = new Map<TheaterId, Promise<Terrain | null>>();

export function loadTerrain(theaterId: TheaterId): Promise<Terrain | null> {
  let hit = cache.get(theaterId);
  if (!hit) {
    const load = files[`./${theaterId}.json`];
    hit = load ? load().then((m) => m.default as Terrain, () => null) : Promise.resolve(null);
    cache.set(theaterId, hit);
  }
  return hit;
}
