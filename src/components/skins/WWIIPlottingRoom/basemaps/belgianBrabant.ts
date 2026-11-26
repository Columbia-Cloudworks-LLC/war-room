import type { Basemap } from './types';

/**
 * BELGIAN_BRABANT: land from Natural Earth 10m (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance 0.0027°). Modern coastline.
 * Generated; edit `places` by hand, regenerate the land rather than editing it.
 */
export const BELGIAN_BRABANT: Basemap = {
  origin: { lat: 50.64, lon: 4.5 },
  bounds: { west: 3.95, east: 5.05, south: 50.33, north: 50.95 },
  land: [
    [[5.71, 51.322], [5.71, 49.958], [3.29, 49.958], [3.29, 51.322], [4.265, 51.322], [4.303, 51.296], [4.308, 51.284], [4.297, 51.268], [4.316, 51.277], [4.331, 51.296], [4.289, 51.309], [4.286, 51.322]]
  ],
  // Coordinates: OpenStreetMap Nominatim (nominatim.openstreetmap.org), modern place centroids;
  // OSM ids are listed in research/waterloo_1815__french/gazetteer.md.
  places: [
    { name: 'Brussels', lat: 50.8467, lon: 4.3525, minZoom: 0 },
    { name: 'Waterloo', lat: 50.7175, lon: 4.3978, minZoom: 1.6 },
    { name: 'Mont-Saint-Jean', lat: 50.6895, lon: 4.4074, minZoom: 4 },
    { name: 'Wavre', lat: 50.717, lon: 4.6104, minZoom: 0 },
    { name: 'Hal', lat: 50.7361, lon: 4.2374, minZoom: 1.2 },
    { name: 'Tubize', lat: 50.693, lon: 4.2047, minZoom: 2.4 },
    { name: 'Genappe', lat: 50.6109, lon: 4.4511, minZoom: 1.6 },
    { name: 'Quatre Bras', lat: 50.5714, lon: 4.4533, minZoom: 1.6 },
    { name: 'Ligny', lat: 50.5126, lon: 4.5758, minZoom: 1.6 },
    { name: 'Gembloux', lat: 50.5597, lon: 4.6943, minZoom: 1.2 },
    { name: 'Charleroi', lat: 50.4116, lon: 4.4445, minZoom: 0 },
    { name: 'Nivelles', lat: 50.5977, lon: 4.3236, minZoom: 1.6 },
    { name: 'Namur', lat: 50.4665, lon: 4.8662, minZoom: 1.2 },
    { name: 'Perwez', lat: 50.6234, lon: 4.8135, minZoom: 2.4 },
    { name: 'Plancenoit', lat: 50.6625, lon: 4.4212, minZoom: 4 },
    { name: 'Chapelle-St-Lambert', lat: 50.6837, lon: 4.4831, minZoom: 3 },
    { name: 'Ohain', lat: 50.6951, lon: 4.4506, minZoom: 4 },
    { name: 'Sart-à-Walhain', lat: 50.6145, lon: 4.7205, minZoom: 3 },
  ],
};
