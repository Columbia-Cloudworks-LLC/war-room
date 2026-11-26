# Gazetteer: blau_split_1942__german (theater SOUTHERN_RUSSIA)

Every place plotted or named in the briefing, geocoded once. "gaz DON_VOLGA" = `npm run -s gaz -- find DON_VOLGA "<name>"` (local OpenStreetMap gazetteer, Overpass, 2026-11-19); "Nominatim" = a cached `npm run -s fetch` lookup or the dossier claim that carries the coordinates. Positions are modern OpenStreetMap places; the 1942 English-language name is given first.

| Place (1942 English form) | Modern name | lat | lon | OSM object | Source of the lookup |
|---|---|---|---|---|---|
| Werwolf (Führer Headquarters) | Stryzhavka memorial site | 49.3072 | 28.4958 | node 591582581 (historic=ruins, tourism=attraction) | Nominatim, claim c194; the memorial node, not a surveyed outline of the compound |
| Vinnitsa | Vinnytsia | 49.2320 | 28.4680 | relation 361818 | Nominatim (claim c134) |
| Rostov | Rostov-na-Donu | 47.2223 | 39.7199 | node 160569651 | gaz DON_VOLGA (claim c146: relation 1285772) |
| Stalingrad | Volgograd | 48.7082 | 44.5153 | node 27504363 | gaz DON_VOLGA (claim c150: relation 3374767) |
| Kalach | Kalach-na-Donu | 48.6819 | 43.5380 | node 286982957 | gaz DON_VOLGA (claim c154: way 150237783) |
| Kamyshi | Kamyshi | 48.7369 | 43.5052 | node 1509652922 | gaz DON_VOLGA |
| Tsimlyanskaya | Tsimlyansk | 47.6506 | 42.0982 | node 1403886680 | gaz DON_VOLGA (claim c143: way 61789262); the modern town |
| Nikolayevskaya | Nikolayevskaya | 47.6133 | 41.5009 | node 356772755 | gaz DON_VOLGA |
| Konstantinovskaya | Konstantinovsk | 47.5757 | 41.0974 | node 339986600 | gaz DON_VOLGA |
| Morozovsk | Morozovsk | 48.3524 | 41.8288 | node 356772687 | gaz DON_VOLGA |
| Oblivskaya | Oblivskaya | 48.5360 | 42.5015 | node 356772546 | gaz DON_VOLGA |
| Surovikino | Surovikino | 48.6051 | 42.8441 | node 356772595 | gaz DON_VOLGA |
| Kletskaya | Kletskaya | 49.3116 | 43.0593 | node 356772483 | gaz DON_VOLGA (claim c153: way 332170989) |
| Serafimovich | Serafimovich | 49.5835 | 42.7328 | node 356772279 | gaz DON_VOLGA |
| Millerovo | Millerovo | 48.9196 | 40.3919 | node 332370326 | gaz DON_VOLGA (claim c144: relation 5926355) |
| Kamensk | Kamensk-Shakhtinsky | 48.3211 | 40.2651 | node 332371954 | gaz DON_VOLGA |
| Boguchar | Boguchar | 49.9325 | 40.5545 | node 392895245 | gaz DON_VOLGA (claim c148: relation 5694799) |
| Pavlovsk | Pavlovsk | 50.4520 | 40.1400 | way 115227684 (place=town) | Nominatim |
| Voronezh | Voronezh | 51.6606 | 39.2006 | relation 3536492 | Nominatim (claim c141) |
| Voroshilovgrad | Luhansk | 48.5717 | 39.2973 | relation 2171253 | Nominatim |
| Stalino | Donetsk | 48.0159 | 37.8013 | relation 1413957 | Nominatim (claim c135) |
| Gorlovka | Horlivka | 48.3059 | 38.0028 | relation 3862199 | Nominatim (claim c137) |
| Poltava | Poltava | 49.5897 | 34.5508 | relation 1641691 | Nominatim (claim c138) |
| Tikhoretsk | Tikhoretsk | 45.8547 | 40.1281 | relation 5359937 | Nominatim (claim c155) |
| Maikop | Maykop | 44.6062 | 40.1041 | relation 3441283 | Nominatim (claim c156) |
| Grozny | Grozny | 43.3197 | 45.6934 | relation 2131460 | Nominatim (claim c157) |
| Mozdok | Mozdok | 43.7356 | 44.6536 | relation 13470515 (place=town) | Nominatim |
| Baku | Baku | 40.3756 | 49.8328 | relation 2415335 (boundary) | Nominatim (claim c157 locator) |
| Astrakhan | Astrakhan | 46.3498 | 48.0326 | relation 1853866 | Nominatim (claim c158) |
| Novorossiysk | Novorossiysk | 44.7240 | 37.7691 | relation 1477110 (place=city) | Nominatim (cached `npm run fetch`, 2026-11-19); staging only, for the FHO paper of 15 July |

Not found: Verkhne-Kurmoyarskaya (the 64th Army's southern anchor in Vasilevsky) is not in the local gazetteer or Nominatim (the stanitsa lies under the Tsimlyansk reservoir), so the 64th Army is not plotted. The Liska and the Zaritsa (Tsaritsa) rivers named in the OKH reports are not in the gazetteer as places.

Approximate areas (ZONE centres, not named places): the Hungarian Second Army's sector "south of Voronezh" is drawn at 51.05, 39.70 with a 60 km radius, between Voronezh and Pavlovsk; the Soviet 62nd Army "in the great bend" between Kletskaya and Surovikino at 48.96, 42.95 with a 55 km radius.
