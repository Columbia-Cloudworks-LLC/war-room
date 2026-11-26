import type { Basemap } from './types';

/**
 * STALINGRAD: land from Natural Earth 10m (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance 0.0040°). Modern coastline.
 * Generated; edit `places` by hand, regenerate the land rather than editing it.
 */
export const STALINGRAD: Basemap = {
  origin: { lat: 48.79, lon: 44.2 },
  bounds: { west: 43.4, east: 45, south: 48.45, north: 49.13 },
  land: [
    [[42.44, 48.042], [42.44, 49.538], [45.96, 49.538], [45.96, 48.042]]
  ],
  // Each entry needs a sourced coordinate (see the add-theater skill).
  places: [
    // Coordinates: OpenStreetMap through the local gazetteer (npm run gaz, Overpass API, 2026-11-19). Names as period maps in English give them.
    { name: 'Stalingrad', lat: 48.708191, lon: 44.515335, minZoom: 0 }, // node/27504363 (Волгоград)
    { name: 'Kalach', lat: 48.681876, lon: 43.538, minZoom: 0 }, // node/286982957 (Калач-на-Дону)
    { name: 'Gumrak', lat: 48.777797, lon: 44.377525, minZoom: 1 }, // node/6404960955 (Гумрак)
    { name: 'Pitomnik', lat: 48.734157, lon: 44.2085, minZoom: 1 }, // node/2981308272 (урочище Питомник, the former settlement; the airfield lay beside it)
    { name: 'Karpovka', lat: 48.702431, lon: 43.977371, minZoom: 1 }, // node/356772558 (Карповка)
    { name: 'Marinovka', lat: 48.692368, lon: 43.832142, minZoom: 1 }, // node/287000073 (Мариновка)
    { name: 'Golubinskaya', lat: 48.847557, lon: 43.564846, minZoom: 1 }, // node/356772592 (Голубинская)
    { name: 'Vertyachy', lat: 48.944515, lon: 43.910677, minZoom: 1 }, // node/356772449 (Вертячий)
    { name: 'Kotluban', lat: 49.019532, lon: 44.230504, minZoom: 1 }, // node/1433513282 (Котлубань)
    { name: 'Gorodishche', lat: 48.810127, lon: 44.476082, minZoom: 2 }, // node/847640358 (Городище)
    { name: 'Orlovka', lat: 48.846539, lon: 44.532845, minZoom: 2 }, // node/1434305675 (Орловка)
    { name: 'Yerzovka', lat: 48.93346, lon: 44.637249, minZoom: 2 }, // node/356772453 (Ерзовка)
    { name: 'Rossoshka', lat: 48.827833, lon: 44.142189, minZoom: 2 }, // node/356772601 (Россошка)
    { name: 'Mamayev Kurgan', lat: 48.742416, lon: 44.536936, minZoom: 2 }, // node/3201500614 (natural=peak, Мамаев курган, ele 102)
    { name: 'Tractor Factory', lat: 48.802034, lon: 44.606518, minZoom: 3 }, // way/315756330 (Волгоградский тракторный завод, historic=building)
    { name: 'Barrikady', lat: 48.776872, lon: 44.575399, minZoom: 3 }, // node/5505649024 (railway station Завод «Баррикады», beside the works)
    { name: 'Red October', lat: 48.763022, lon: 44.56007, minZoom: 3 }, // node/6227713776 (railway station Завод «Красный Октябрь», beside the works)
    { name: 'Sarepta', lat: 48.522263, lon: 44.509834, minZoom: 2 }, // node/6725738019 (Сарепта)
  ],
};
