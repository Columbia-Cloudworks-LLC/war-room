import type { Basemap } from './types';

/**
 * ZULULAND_BORDER: land from Natural Earth 10m (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance 0.0033°). Modern coastline.
 * Generated; edit `places` by hand, regenerate the land rather than editing it.
 */
export const ZULULAND_BORDER: Basemap = {
  origin: { lat: -28.425, lon: 30.85 },
  bounds: { west: 30.2, east: 31.5, south: -28.8, north: -28.05 },
  land: [
    [[32.28, -27.6], [32.28, -28.64], [32.235, -28.662], [32.194, -28.716], [32.084, -28.799], [32.056, -28.779], [32.017, -28.785], [31.994, -28.806], [32.016, -28.834], [32.037, -28.815], [32.07, -28.806], [32.051, -28.838], [32.012, -28.866], [31.888, -28.925], [31.852, -28.931], [31.769, -28.922], [31.772, -28.937], [31.783, -28.943], [31.783, -28.95], [31.752, -28.966], [31.557, -29.162], [31.51, -29.199], [31.488, -29.21], [31.482, -29.233], [31.461, -29.25], [29.42, -29.25], [29.42, -27.6]]
  ],
  // Coordinates: OpenStreetMap (Nominatim / Overpass, read 2026-11-19), the object named beside each entry;
  // names are those of the 1879 British and Zulu sources. Every lookup, with the ones not printed, is in
  // research/rorkes_drift_1879__common/gazetteer.md. Towns founded after the war (Nqutu, Babanango, Ulundi,
  // Melmoth, Pomeroy) are deliberately not printed.
  places: [
    // The mission buildings on the battle site: OSM node 7201124054 (the museum housed in them); GeoNames 959262
    // agrees to 60 m. Not place=suburb node 1348609692 (the modern settlement 1 km north) nor the hotel of the name.
    { name: "Rorke's Drift", lat: -28.3579, lon: 30.5365, minZoom: 0 },
    // OSM node 10669819694, natural=peak (trig beacon node 7208644814 is 110 m south). The GeoNames and Wikidata
    // points 800 m south fall on the lower stony koppie across the nek, not on the hill.
    { name: 'Isandlwana', lat: -28.3517, lon: 30.6517, minZoom: 0 },
    // OSM node 262706980, place=suburb (the hamlet).
    { name: 'Helpmekaar', lat: -28.4461, lon: 30.4203, minZoom: 0 },
    // OSM node 262714315, place=suburb "oNdini", on the ground of the royal homestead (GeoNames 968027, oNdini hill,
    // 350 m east). The modern town of Ulundi (node 262722327) is 4.8 km north-north-west and is not printed.
    { name: 'oNdini (Ulundi)', lat: -28.3253, lon: 31.4603, minZoom: 0 },
    // OSM node 6253199372, natural=peak "Msinga" (the mountain the district is named for). The 1879 magistracy
    // and Fort Bengough are not in OSM: see the gazetteer.
    { name: 'Msinga', lat: -28.7008, lon: 30.5033, minZoom: 1.2 },
    // OSM node 2689692104, waterway=waterfall "Mangeni Falls".
    { name: 'Mangeni falls', lat: -28.4621, lon: 30.767, minZoom: 1.2 },
    // OSM node 6255289042, natural=peak "Siphezi" (the "Isipezi hill" of 1879).
    { name: 'Siphezi (Isipezi)', lat: -28.3917, lon: 30.8567, minZoom: 1.2 },
    // OSM node 6251173242, natural=peak "Babanango" (the mountain, not the later village).
    { name: 'Babanango', lat: -28.3925, lon: 30.9967, minZoom: 1.6 },
    // No ford in OSM. The point of the Buffalo River (way 273663056) nearest OSM node 1816451367, the lodge named
    // for the drift on the Natal bank above it. Good to about 1 km along the river.
    { name: "Fugitives' Drift", lat: -28.3883, lon: 30.615, minZoom: 2.4 },
    // The southern lip of the plateau above the Isandlwana camp: OSM node 9316740925, natural=cliff "Nyoni Cliff".
    // (The town of Nqutu, 15 km north, was founded after the war.)
    { name: 'Nqutu plateau', lat: -28.3376, lon: 30.6675, minZoom: 2.4 },
    // The Batshe stream (OSM way 775888982; GeoNames 1020847) abreast of the hamlet of Ngedla (node 1348609633).
    // Sihayo's homestead stood in this valley under the Ngedla heights; its site is not in OSM or GeoNames.
    { name: 'Batshe valley', lat: -28.3095, lon: 30.5946, minZoom: 2.4 },
    // The Ngwebeni stream (OSM way 188954142; GeoNames 970901) at its nearest point to Mabaso hill (GeoNames 981006).
    { name: 'Ngwebeni valley', lat: -28.31, lon: 30.7364, minZoom: 2.4 },
    // OSM node 11936579347, natural=peak "iShiyane", alt_name Oscarberg.
    { name: 'Oscarberg (Shiyane)', lat: -28.3569, lon: 30.5481, minZoom: 5 },
    // Rivers are named along their lines by the terrain file ("Buffalo River (Mzinyathi)", "Tugela River",
    // "White Mfolozi", "Batshe", "Ngwebeni", "Mangeni"), so they are not repeated here.
  ],
};
