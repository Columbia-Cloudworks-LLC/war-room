import type { Basemap } from './types';

/**
 * SOUTHERN_PENNSYLVANIA: land from Natural Earth 10m (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance 0.0023°). Modern coastline.
 * Generated; edit `places` by hand, regenerate the land rather than editing it.
 */
export const SOUTHERN_PENNSYLVANIA: Basemap = {
  origin: { lat: 39.775, lon: -77.3 },
  bounds: { west: -77.75, east: -76.85, south: 39.5, north: 40.05 },
  land: [
    [[-78.29, 39.17], [-78.29, 40.38], [-76.31, 40.38], [-76.31, 39.17], [-76.31, 39.399], [-76.312, 39.403], [-76.325, 39.408], [-76.401, 39.393], [-76.386, 39.382], [-76.337, 39.369], [-76.339, 39.351], [-76.333, 39.351], [-76.342, 39.34], [-76.362, 39.337], [-76.374, 39.33], [-76.367, 39.317], [-76.369, 39.313], [-76.424, 39.324], [-76.431, 39.318], [-76.423, 39.306], [-76.39, 39.272], [-76.391, 39.265], [-76.401, 39.256], [-76.417, 39.264], [-76.442, 39.297], [-76.451, 39.302], [-76.483, 39.311], [-76.448, 39.257], [-76.422, 39.238], [-76.397, 39.238], [-76.403, 39.228], [-76.449, 39.195], [-76.445, 39.218], [-76.455, 39.22], [-76.469, 39.208], [-76.497, 39.209], [-76.492, 39.227], [-76.565, 39.265], [-76.571, 39.274], [-76.591, 39.263], [-76.623, 39.26], [-76.603, 39.248], [-76.57, 39.245], [-76.564, 39.231], [-76.564, 39.216], [-76.537, 39.211], [-76.53, 39.203], [-76.525, 39.185], [-76.508, 39.17]],
    [[-76.376, 39.251], [-76.366, 39.24], [-76.374, 39.238], [-76.383, 39.242], [-76.384, 39.246]]
  ],
  // Coordinates: OpenStreetMap Nominatim (nominatim.openstreetmap.org), modern centroids or named features;
  // OSM ids are listed in research/gettysburg_1863__union/gazetteer.md.
  places: [
    { name: 'Gettysburg', lat: 39.8309, lon: -77.231, minZoom: 0 },
    { name: 'Chambersburg', lat: 39.9375, lon: -77.6613, minZoom: 0 },
    { name: 'Cashtown', lat: 39.8845, lon: -77.3594, minZoom: 1.2 },
    { name: 'Fairfield', lat: 39.7873, lon: -77.3686, minZoom: 1.2 },
    { name: 'Emmitsburg', lat: 39.7045, lon: -77.3269, minZoom: 1.2 },
    { name: 'Taneytown', lat: 39.6594, lon: -77.1756, minZoom: 1.2 },
    { name: 'Middleburg', lat: 39.594, lon: -77.2128, minZoom: 1.6 },
    { name: 'Manchester', lat: 39.6656, lon: -76.8782, minZoom: 1.6 },
    { name: 'Westminster', lat: 39.5752, lon: -76.9959, minZoom: 0 },
    { name: 'Hanover', lat: 39.8005, lon: -76.9833, minZoom: 1.2 },
    { name: 'Two Taverns', lat: 39.7784, lon: -77.1655, minZoom: 2.4 },
    { name: "Culp's Hill", lat: 39.8198, lon: -77.2211, minZoom: 6 },
    { name: 'Cemetery Hill', lat: 39.8218, lon: -77.2295, minZoom: 6 },
    { name: 'Seminary Ridge', lat: 39.8215, lon: -77.2473, minZoom: 6 },
    { name: 'Peach Orchard', lat: 39.801, lon: -77.2496, minZoom: 6 },
    { name: 'Little Round Top', lat: 39.7911, lon: -77.2357, minZoom: 6 },
    { name: 'Round Top', lat: 39.7867, lon: -77.2394, minZoom: 8 },
    { name: "Devil's Den", lat: 39.7914, lon: -77.2426, minZoom: 9 },
    { name: 'Powers Hill', lat: 39.806, lon: -77.2211, minZoom: 8 },
  ],
};
