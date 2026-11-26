import type { Basemap } from './types';

/**
 * CARMEL_RIDGE: land from Natural Earth 10m (public domain), clipped and
 * simplified by scripts/make-basemap.ts (tolerance 0.0028°). Modern coastline.
 * Generated; edit `places` by hand, regenerate the land rather than editing it.
 * The land was generated for a wider box (34.0 to 35.9 E, 31.2 to 32.95 N) than the frame, so that a
 * view widened to Gaza (the march in the Megiddo briefing) still has a coast under it.
 */
export const CARMEL_RIDGE: Basemap = {
  origin: { lat: 32.55, lon: 35.15 },
  bounds: { west: 34.6, east: 35.7, south: 32.25, north: 32.85 },
  land: [
    [[32.86, 30.15], [32.86, 31.125], [32.927, 31.155], [32.927, 31.148], [32.895, 31.137], [32.86, 31.114], [32.86, 31.087], [32.899, 31.101], [32.918, 31.092], [32.907, 31.08], [32.917, 31.083], [32.941, 31.093], [32.941, 31.101], [32.914, 31.101], [32.914, 31.107], [32.927, 31.112], [32.944, 31.108], [32.969, 31.086], [32.975, 31.066], [32.961, 31.066], [33.01, 31.056], [33.023, 31.073], [33.009, 31.08], [33.009, 31.086], [33.057, 31.101], [33.053, 31.108], [33.064, 31.135], [33.03, 31.114], [33.024, 31.108], [33.03, 31.101], [32.994, 31.098], [32.954, 31.107], [32.985, 31.11], [33.03, 31.162], [33.079, 31.176], [33.109, 31.196], [33.126, 31.196], [33.126, 31.19], [33.099, 31.19], [33.099, 31.183], [33.158, 31.118], [33.126, 31.101], [33.119, 31.107], [33.145, 31.078], [33.133, 31.046], [33.188, 31.062], [33.221, 31.06], [33.208, 31.073], [33.195, 31.066], [33.195, 31.073], [33.262, 31.101], [33.27, 31.101], [33.262, 31.093], [33.27, 31.086], [33.285, 31.093], [33.304, 31.08], [33.303, 31.1], [33.318, 31.101], [33.277, 31.107], [33.386, 31.114], [33.378, 31.133], [33.406, 31.137], [33.406, 31.155], [33.421, 31.148], [33.441, 31.151], [33.5, 31.128], [33.592, 31.114], [33.592, 31.121], [33.648, 31.117], [33.854, 31.163], [34.047, 31.229], [34.223, 31.327], [34.281, 31.377], [34.302, 31.408], [34.348, 31.438], [34.368, 31.468], [34.443, 31.535], [34.61, 31.766], [34.712, 31.952], [34.743, 32.04], [34.743, 32.06], [34.757, 32.067], [34.838, 32.281], [34.942, 32.725], [34.948, 32.814], [34.956, 32.834], [34.97, 32.841], [35.003, 32.828], [35.028, 32.827], [35.067, 32.867], [35.08, 32.906], [35.078, 32.918], [35.065, 32.923], [35.078, 32.999], [35.096, 33.05], [35.092, 33.068], [35.106, 33.081], [35.1, 33.101], [35.125, 33.133], [35.148, 33.14], [35.168, 33.17], [35.162, 33.177], [35.175, 33.17], [35.205, 33.225], [35.209, 33.255], [35.188, 33.28], [35.225, 33.312], [35.244, 33.356], [35.25, 33.41], [35.275, 33.445], [35.271, 33.458], [35.349, 33.514], [35.401, 33.643], [35.394, 33.65], [35.41, 33.661], [35.422, 33.702], [35.438, 33.711], [35.438, 33.723], [35.477, 33.804], [35.483, 33.872], [35.47, 33.902], [35.476, 33.91], [35.5, 33.911], [35.517, 33.903], [35.572, 33.91], [35.593, 33.945], [35.586, 33.951], [35.614, 33.993], [35.641, 34], [37.04, 34], [37.04, 30.15]],
    [[32.979, 31.082], [32.97, 31.087], [32.983, 31.09], [32.989, 31.073]],
    [[33.376, 31.19], [33.433, 31.172], [33.476, 31.142], [33.299, 31.213], [33.27, 31.217], [33.301, 31.216]],
    [[33.079, 31.227], [33.105, 31.24], [33.262, 31.224], [33.243, 31.219], [33.153, 31.232], [33.103, 31.227], [32.956, 31.163], [32.935, 31.148], [32.946, 31.163]]
  ],
  // Coordinates: OpenStreetMap (local gazetteer CARMEL_RIDGE, November 2026); listed with their
  // OSM objects in research/megiddo_1457bc__egyptian/gazetteer.md. Names are those Nelson (1913)
  // uses for the villages and mounds of his day. The ancient names in brackets are scholars'
  // identifications; a question mark is one the scholars themselves call uncertain. No source
  // locates Zefti firmly (Maspero put it at Saffa; Nelson rejects that). Three of the printed names
  // are matched to the OpenStreetMap object by name alone, a step of this project's and not a
  // source's: Tell el-Asawir (OSM "Tel Esur"), Tell Kaimun (OSM "Tel Yokneam") and Yemma (OSM
  // "Yamma", which Petrie identified with Yehem and Nelson called little more than guesswork).
  places: [
    { name: 'Megiddo (Tell el-Mutesellim)', lat: 32.585482, lon: 35.184072, minZoom: 0 }, // relation/7548260
    { name: "Taanach (Tell Ta'annek)", lat: 32.523658, lon: 35.217745, minZoom: 0 }, // node/11275477099
    { name: "'Ar'arah (Aruna?)", lat: 32.496551, lon: 35.095558, minZoom: 0 }, // node/278476869
    { name: 'Yemma (Yehem?)', lat: 32.368364, lon: 35.030288, minZoom: 0 }, // node/278473042
    { name: 'Tell el-Asawir', lat: 32.482077, lon: 35.019416, minZoom: 1.2 }, // node/278474140 (OSM "Tel Esur")
    { name: "'Ain Ibrahim", lat: 32.535632, lon: 35.146172, minZoom: 2.5 }, // node/278473108
    { name: 'Lejjun', lat: 32.571714, lon: 35.176385, minZoom: 2.5 }, // node/8744741320
    { name: 'Jenin', lat: 32.461884, lon: 35.297566, minZoom: 0 }, // node/300254767
    { name: "'Arrabeh", lat: 32.40461, lon: 35.203339, minZoom: 1.2 }, // node/332785606
    { name: 'Tell Kaimun (Jokneam)', lat: 32.664487, lon: 35.108966, minZoom: 0 }, // way/571400096 (OSM "Tel Yokneam")
    { name: 'Umm el-Fahm', lat: 32.515839, lon: 35.152491, minZoom: 2.5 }, // node/278477604
    { name: 'Mediterranean Sea', lat: 32.6, lon: 34.75, minZoom: 0, sea: true },
  ],
};
