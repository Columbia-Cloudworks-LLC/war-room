import type { TheaterId } from '../../../../../types/briefing';
import type { Places } from '../types';

/**
 * Generated places, one JSON file per theater (`npm run make:places`). Loaded on demand and split
 * from the main bundle; a theater without a file prints only its basemap's hand-set places.
 */
const files = import.meta.glob<{ default: unknown }>('./*.json');
const cache = new Map<TheaterId, Promise<Places | null>>();

export function loadPlaces(theaterId: TheaterId): Promise<Places | null> {
  let hit = cache.get(theaterId);
  if (!hit) {
    const load = files[`./${theaterId}.json`];
    hit = load ? load().then((m) => m.default as Places, () => null) : Promise.resolve(null);
    cache.set(theaterId, hit);
  }
  return hit;
}
