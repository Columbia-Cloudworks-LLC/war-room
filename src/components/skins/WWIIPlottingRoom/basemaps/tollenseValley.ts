import type { Basemap } from './types';

/**
 * TOLLENSE_VALLEY: land from Natural Earth 10m (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance 0.0010°). Modern coastline.
 * Generated; edit `places` by hand, regenerate the land rather than editing it.
 */
export const TOLLENSE_VALLEY: Basemap = {
  origin: { lat: 53.76, lon: 13.31 },
  bounds: { west: 13.1, east: 13.52, south: 53.68, north: 53.84 },
  land: [
    [[13.772, 53.936], [13.772, 53.584], [12.848, 53.584], [12.848, 53.936]]
  ],
  // Coordinates: OpenStreetMap (local gazetteer TOLLENSE_VALLEY, November 2026); listed with
  // their OSM objects in research/tollense_1250bc__incomers/gazetteer.md. These are MODERN
  // villages, printed as reference points only: no place name survives from the Bronze Age, and
  // the excavation names its find sites after them (Weltzin 20, Kessin 12, Wodarg 32).
  places: [
    { name: 'Weltzin', lat: 53.751041, lon: 13.293055, minZoom: 0 }, // node/603813735
    { name: 'Kessin', lat: 53.728121, lon: 13.306482, minZoom: 0 }, // node/493635391
    { name: 'Wodarg', lat: 53.742623, lon: 13.350416, minZoom: 0 }, // node/476016052
    { name: 'Burow', lat: 53.773249, lon: 13.268637, minZoom: 1.2 }, // node/240074048
    { name: 'Klempenow', lat: 53.792906, lon: 13.312638, minZoom: 0 }, // node/333785513
    { name: 'Golchen', lat: 53.79203, lon: 13.279954, minZoom: 1.6 }, // node/240034213
    { name: 'Altentreptow', lat: 53.692909, lon: 13.251221, minZoom: 0 }, // node/240076617
    { name: 'Werder', lat: 53.716459, lon: 13.358143, minZoom: 1.6 }, // node/240102273
    { name: 'Grapzow', lat: 53.712547, lon: 13.28915, minZoom: 1.6 }, // node/240062582
    { name: 'Gültz', lat: 53.750005, lon: 13.183299, minZoom: 1.2 }, // node/240105678
  ],
};
