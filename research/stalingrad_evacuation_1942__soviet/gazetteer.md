# Gazetteer: stalingrad_evacuation_1942__soviet

Coordinates from OpenStreetMap through the local gazetteer (`npm run -s gaz -- find STALINGRAD ...`, Overpass extract of 2026-11-19), or from the theater basemap `places` where the place is printed there (same OSM objects).

| Place | lat | lon | Object | Used for |
|---|---|---|---|---|
| Tractor Factory (Stalingrad Tractor Plant) | 48.802034 | 44.606518 | way/315756330 (historic=building), basemap place | `site_tractor`, crosshairs |
| Barrikady works | 48.776872 | 44.575399 | node/5505649024 (railway station Zavod Barrikady, beside the works), basemap place | `site_barrikady` |
| Red October works (Krasny Oktyabr) | 48.763022 | 44.56007 | node/6227713776 (railway station Zavod Krasny Oktyabr, beside the works), basemap place | `site_red_october` |
| Stalingrad, city centre | 48.708191 | 44.515335 | node/27504363 (Volgograd), basemap place | `site_cp` (the front command post "in the centre of the city"; the adit on the Tsaritsa itself is not in OSM) |
| Vertyachy | 48.944515 | 43.910677 | node/356772449 (place=village Vertyachy), basemap place | `site_vertyachy`, start of `route_thrust` |
| Latoshinka-Rynok stretch of the Volga (approximate) | 48.866 | 44.648 | Latoshinka and Rynok have no OSM object; point taken on the line of Latoshinskaya ulitsa (way/1454353489, way/35851544, lat 48.852-48.882, lon 44.619-44.651), the street that runs from Spartanovka towards the former Latoshinka; ZONE radius 3 km covers the stretch | `zone_wedge`, end of `route_thrust` |
| Malaya Rossoshka | 48.834105 | 44.110037 | node/2984990194 (place=locality, urochishche Malaya Rossoshka, the former village) | `unit_columns` |
| Samofalovka | 48.948971 | 44.215248 | node/1436669031 (place=village) | `unit_strike`, crosshair of `intel_line` |
| Mechetka (river line by the Tractor Factory) | 48.834536 | 44.636933 | node/11775700879 (railway station Mechetka; the river way/114795063 etc. runs lat 48.816-48.850) | `unit_mechetka` |
| Kotluban | 49.019532 | 44.230504 | node/1433513282 (place=village), basemap place | `site_kotluban` |
| Abganerovo Station (off the chart to the south) | 48.1361 | 44.1112 | not in the STALINGRAD extract; coordinate carried by dossier claim c151 | `gt_4pz` (debrief only) |
| Northern quarter of Stalingrad (approximate) | 48.785 | 44.58 | between the Tractor Factory and Red October works above; ZONE radius 5 km | `gt_bombs` (debrief only) |
