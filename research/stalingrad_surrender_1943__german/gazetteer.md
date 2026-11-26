# Gazetteer: stalingrad_surrender_1943__german (theater STALINGRAD)

Every place plotted or named on the chart, geocoded once. "gaz STALINGRAD" = `npm run -s gaz -- find STALINGRAD "<name>"` (local OpenStreetMap gazetteer, Overpass, 2026-11-19); "gaz DON_VOLGA" the same for the wider area. Positions are modern OpenStreetMap places; the 1943 English-language name is given first.

| Place (1943 English form) | Modern name | lat | lon | OSM object | Source of the lookup |
|---|---|---|---|---|---|
| Gumrak station (6th Army command post near it) | Gumrak | 48.779517 | 44.377752 | node 9325339761 (railway=station) | gaz STALINGRAD (claim c138); the village is node 6404960955 at 48.7778, 44.3775 |
| Pitomnik (airfield beside it) | urochishche Pitomnik | 48.734157 | 44.2085 | node 2981308272 (place=locality) | basemap `places`, gaz STALINGRAD (claim c168); the airfield itself is not in OSM |
| Marinovka | Marinovka | 48.692368 | 43.832142 | node 287000073 (place=village) | gaz STALINGRAD (claim c124) |
| Karpovka | Karpovka | 48.702431 | 43.977371 | node 356772558 | basemap `places` (claim c124) |
| Dmitrievka | Dmitrievka | 48.772559 | 43.916251 | node 1468621050 (place=hamlet) | gaz STALINGRAD (claims c124, c171) |
| Marinovka salient (centre of the three strongpoints) | — | 48.722 | 43.905 | none: mean of the three points above | derived; drawn as a 9 km zone |
| Konny siding | Konny | 48.853796 | 44.345184 | node 1600252179 (place=hamlet, "разъезд Конный") | gaz STALINGRAD (claims c238, c239) |
| Kotluban station | Kotluban | 48.947864 | 44.22079 | node 10621063378 (railway=station) | gaz STALINGRAD (claim c239); the village is node 1433513282 |
| Siding 564 | — | — | — | not in OSM under that name | not plotted |
| Kalach | Kalach-na-Donu | 48.681876 | 43.538 | node 286982957 (place=town) | gaz STALINGRAD (claim c093) |
| Morozovsk (off the chart) | Morozovsk | 48.3524 | 41.8288 | node 356772687 | gaz DON_VOLGA (claim c147) |
| Karpovskaya station | Karpovskaya | 48.681258 | 44.055734 | node 2155904028 (railway=station) | gaz STALINGRAD (claims c131, c171) |

## Added for staging (the airfields sketch, `diag_airfields`)

| Place (1943 English form) | Modern name | lat | lon | OSM object | Source of the lookup |
|---|---|---|---|---|---|
| Tatsinskaya (off the chart) | Tatsinskaya | 48.193871 | 41.280865 | node 356772629 | DON_VOLGA basemap `places` (claim c152) |
| Shakhty (off the chart) | Shakhty | 47.709462 | 40.215486 | node 191771467 (place=city) | gaz DON_VOLGA (claim c153) |
| Novocherkassk (off the chart) | Novocherkassk | 47.41066 | 40.101986 | node 191846117 | DON_VOLGA basemap `places` (claim c153) |
| Salsk (off the chart) | Salsk | 46.476669 | 41.541008 | relation 3531585 (place=town) | Nominatim through `npm run fetch`, 2026-11-19 (outside the DON_VOLGA gazetteer box; claim c153) |
| Voroshilovgrad (off the chart) | Luhansk | 48.5717084 | 39.2973153 | relation 2171253 (city boundary, centroid) | Nominatim through `npm run fetch`, 2026-11-19 (outside the DON_VOLGA gazetteer box; claim c153) |
