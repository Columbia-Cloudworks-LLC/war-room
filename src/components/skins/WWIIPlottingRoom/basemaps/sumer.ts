import type { Basemap } from './types';

/**
 * SUMER: land from Natural Earth 10m (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance 0.0041°). Modern coastline.
 * Generated; edit `places` by hand, regenerate the land rather than editing it.
 */
export const SUMER: Basemap = {
  origin: { lat: 31.55, lon: 46.225 },
  bounds: { west: 45.4, east: 47.05, south: 31.1, north: 32 },
  land: [
    [[44.41, 30.56], [44.41, 32.54], [48.04, 32.54], [48.04, 30.56]]
  ],
  // Coordinates: OpenStreetMap (Nominatim, November 2026); each is a dossier claim of
  // research/lagash_umma_2450bc__lagash and is listed in its gazetteer.md. The ancient names are
  // scholars' identifications of the mounds, given in brackets; which mound was Eannatum's Umma
  // (Tell Jokha or Umm al-Aqarib) is disputed (Bartash, CDLB 2015:2). No rivers are drawn: the
  // courses of c. 2450 BC are disputed and the modern ones would be wrong.
  places: [
    { name: 'Girsu (Tello)', lat: 31.5636, lon: 46.1771, minZoom: 0 }, // OSM way 307334507
    { name: 'Lagash (al-Hiba)', lat: 31.4188, lon: 46.4114, minZoom: 0 }, // OSM way 1272837412
    { name: 'Nigin (Zurghul)', lat: 31.3771, lon: 46.4954, minZoom: 1.2 }, // OSM node 10977040296
    { name: 'Umma (Tell Jokha?)', lat: 31.6687, lon: 45.8876, minZoom: 0 }, // OSM way 1341321492
    { name: 'Umm al-Aqarib', lat: 31.621, lon: 45.933, minZoom: 1.2 }, // OSM node 8853904404
    { name: 'Zabalam (Ibzeikh)', lat: 31.7435, lon: 45.8778, minZoom: 1.2 }, // OSM node 5279096380
  ],
};
