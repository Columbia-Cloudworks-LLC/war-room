import type { Basemap } from './types';

/**
 * VERDUN: land from Natural Earth 10m (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance 0.0041°). Modern coastline.
 * Generated; edit `places` by hand, regenerate the land rather than editing it.
 */
export const VERDUN: Basemap = {
  origin: { lat: 49.06, lon: 5.42 },
  bounds: { west: 4.6, east: 6.24, south: 48.72, north: 49.4 },
  land: [
    [[7.224, 49.808], [7.224, 48.312], [3.616, 48.312], [3.616, 49.808]]
  ],
  // Coordinates: OpenStreetMap (Nominatim search/details and the local gazetteer `gaz find VERDUN`, read
  // 2026-11-19), the object named beside each entry. A town is its OSM place node (the node Nominatim links to
  // the commune boundary), not the boundary's centroid. Names are the modern French spellings; a
  // briefing whose sources use another form should print that form in its own plots. Heights quoted are the AWS Terrain Tiles DEM at that point.
  places: [
    // OSM node 26691595, place=town (linked to commune relation 918574).
    { name: 'Verdun', lat: 49.1589, lon: 5.3867, minZoom: 0 },
    // OSM node 26692509, place=town (relation 2106627). Railhead of the Bar-le-Duc road and the Meusien.
    { name: 'Bar-le-Duc', lat: 48.7713, lon: 5.1624, minZoom: 0 },
    // OSM node 294115660, place=village (relation 2820537), on the Bar-le-Duc road (D1916, 30 m off).
    { name: 'Souilly', lat: 49.0277, lon: 5.2858, minZoom: 0 },
    // OSM node 26695314, place=village (relation 2969523).
    { name: 'Étain', lat: 49.2134, lon: 5.6363, minZoom: 0 },
    // OSM node 26694447, place=village (relation 2652652).
    { name: 'Saint-Mihiel', lat: 48.8912, lon: 5.5423, minZoom: 0 },
    // OSM way 244501602, military=fort "Fort de Douaumont" (centre of the work); DEM 388 m, against 395 m
    // in fr.wikipedia "Fort de Douaumont".
    { name: 'Fort de Douaumont', lat: 49.2168, lon: 5.4388, minZoom: 0 },
    // OSM node 26686463, place=city (relation 450381). German fortress in 1916; at the frame's east edge.
    { name: 'Metz', lat: 49.1197, lon: 6.1764, minZoom: 0 },
    // OSM way 246015001, military=fort "Fort de Vaux" (also relation 10319469, historic=fortress); DEM 340 m.
    { name: 'Fort de Vaux', lat: 49.2005, lon: 5.4701, minZoom: 2 },
    // OSM way 1206659515, historic=memorial "Memorial Mort Homme", on the ridge; DEM 282 m there, the ridge's 294 m
    // top is 370 m north. OSM has no peak node for the hill. Not node 6128403984 (a lieu-dit "Le Mort-Homme" by
    // Baleycourt, 13 km south) nor the destroyed village of Cumières-le-Mort-Homme (node 1708015706, 2 km east).
    { name: 'Mort-Homme', lat: 49.2281, lon: 5.2511, minZoom: 1.2 },
    // OSM node 1301157676, place=locality "Cote 304 - Bataille de Verdun" (the monument on the hill); DEM 302 m,
    // the 307 m top of the DEM is 50 m north. Not node 9037949502/9037949501 (cadastral lieux-dits "La côte 304").
    { name: 'Côte 304', lat: 49.2252, lon: 5.2077, minZoom: 2 },
    // OSM node 293518942, place=village (relation 2731408).
    { name: 'Dugny-sur-Meuse', lat: 49.1075, lon: 5.3859, minZoom: 1.2 },
    // OSM node 263745912, place=village (relation 2975131).
    { name: 'Consenvoye', lat: 49.2875, lon: 5.2862, minZoom: 1.2 },
    // OSM node 653916493, place=village (relation 2979422).
    { name: 'Damvillers', lat: 49.3427, lon: 5.4005, minZoom: 1.2 },
    // OSM node 240063704, place=village (relation 2982075).
    { name: 'Fresnes-en-Woëvre', lat: 49.0963, lon: 5.6307, minZoom: 1.6 },
    // OSM node 3757008557, place=locality "Bois des Caures" (Haumont-près-Samogneux).
    { name: 'Bois des Caures', lat: 49.271, lon: 5.3943, minZoom: 2.4 },
    // A point on OSM way 87300465, waterway=river "La Meuse", between Verdun and Saint-Mihiel. The terrain file
    // also prints "Meuse" along its line; this label keeps the river named at theater zoom.
    { name: 'Meuse', lat: 49.0033, lon: 5.4565, minZoom: 0, sea: true },
  ],
};
