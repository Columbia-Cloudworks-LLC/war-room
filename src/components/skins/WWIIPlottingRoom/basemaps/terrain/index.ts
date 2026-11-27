import type { TheaterId } from '../../../../../types/briefing';
import shadeRegistry from '../shade.json';
import type { ShadeImage, Terrain } from '../types';

/** Shaded relief for flat theaters (`npm run make:shade`): images in public/, listed here by theater. */
const SHADE = shadeRegistry as Partial<Record<TheaterId, { attribution: string; images: ShadeImage[] }>>;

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
    const shade = SHADE[theaterId];
    // A theater's shading rides with its terrain, so whatever loads the one loads the other; a theater with no terrain file still has its relief.
    const withShade = (t: Terrain | null): Terrain | null => (shade && !t?.shade ? { lines: [], ...t, attribution: [t?.attribution, shade.attribution].filter(Boolean).join(' · '), shade: shade.images } : t);
    hit = (load ? load().then((m) => m.default as Terrain, () => null) : Promise.resolve(null)).then(withShade);
    cache.set(theaterId, hit);
  }
  return hit;
}
