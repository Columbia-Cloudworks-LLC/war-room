# Gazetteer: uranus_1942__soviet

Coordinates from OpenStreetMap through the local gazetteer (`npm run -s gaz -- find DON_VOLGA ...` or `find STALINGRAD ...`, Overpass extract of 2026-11-19), or from the DON_VOLGA basemap `places` where the place is printed there (same OSM objects).

| Place | lat | lon | Object | Used for |
|---|---|---|---|---|
| Serafimovich | 49.58353 | 42.732782 | node/356772279 (place=town), basemap place | `zone_seraf`, start of `route_north`, `gt_bridges` |
| Kletskaya | 49.311558 | 43.059322 | node/356772483, basemap place | `unit_21a`, start of `route_65` |
| Vertyachy | 48.944515 | 43.910677 | node/356772449 (place=village Vertyachiy) | end of `route_65` |
| Kalach (Kalach-na-Donu) | 48.681876 | 43.538 | node/286982957, basemap place | `site_kalach`, ends of `route_north` and `route_south`, crosshairs |
| Tsatsa (village by Lake Tsatsa) | 48.196014 | 44.677059 | node/356772626 (place=village) | `zone_lakes` (radius 15 km for the defile of lakes Sarpa, Tsatsa and Barmantsak; Barmantsak has no OSM object, and the "Sarpa" hit, node/1776125010 at 47.08 N, is a different village in Kalmykia), start of `route_south` |
| Tatyanka | 48.519418 | 44.614648 | node/619714115 (railway=station Tatyanka; the former village is now a district of Volgograd) | `site_tatyanka` |
| Svetly Yar | 48.477432 | 44.785168 | node/356772725 (place=town) | `site_svetly` |
| Tumak | 48.627406 | 44.620714 | node/1683692993 (place=hamlet) | `site_tumak` |
| Zaplavnoye (station Zaplavnaya) | 48.704052 | 45.024113 | node/1350997240 (place=village Zaplavnoe) | staging only (anti-tank regiments' railhead) |
| Srednyaya Akhtuba | 48.706135 | 44.859306 | node/356772585 (place=town) | staging only (former flotilla base) |
| Barrikady works | 48.776872 | 44.575399 | node/5505649024 (railway=station Zavod Barrikady, beside the works), STALINGRAD | `unit_138` |
| Red October works | 48.763022 | 44.56007 | node/6227713776 (railway=station Zavod Krasny Oktyabr, beside the works), STALINGRAD | `zone_62a` (radius 5 km) |
| Mamayev Kurgan | 48.742416 | 44.536936 | node/3201500614 (natural=peak) | staging only |
| Stalingrad (city centre) | 48.708191 | 44.515335 | node/27504363, basemap place | `zone_germans` (radius 20 km) |
| Romanian Third Army sector (approximate) | 49.447 | 42.896 | midpoint of Serafimovich and Kletskaya above; ZONE radius 35 km over the sector facing both bridgeheads | `zone_rom3` |
| Moscow | 55.7505412 | 37.6174782 | relation/2555133 (place=city Москва), Nominatim through `npm run fetch`, 2026-11-19 | staging only: receiving and sending end of the wires of 11 and 12 November (`@moscow`), off the DON_VOLGA chart |
| Abganerovo | 48.13612 | 44.11137 | node/1654658081, basemap place | `gt_abganerovo` (debrief only) |
| Kotelnikovo | 47.633227 | 43.14109 | node/356772765, basemap place | `gt_kotelnikovo` (debrief only) |

Not plotted: khutor Sovetsky, the junction of 23 November. The only OSM "Советский" in the area (node/913612833, 48.094 N 43.518 E) is a different village far to the south; the khutor of 1942 could not be tied to an OSM object, so the junction is told in text at Kalach.

Not found (no SPAN drawn for the attack of 11 November): Volkhovstroevskaya Street and the Bannyi ravine (Банный овраг) have no object in the STALINGRAD gazetteer or on Nominatim (searched 2026-11-19).
