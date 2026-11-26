# Gazetteer coordinates (OpenStreetMap Nominatim, queried 2026-11-17)

Positions of named places. The historical source names the place; the coordinate is its modern location.

| Place | lat, lon | OSM |
|---|---|---|
| Alençon | 48.4312, 0.0911 | relation 553607 |
| Évreux | 49.0269, 1.1510 | relation 543082 |
| Alençon–Évreux midpoint (zone centre, c045) | 48.729, 0.621 | derived |
| Dover | 51.1251, 1.3134 | node 21421224 |
| Dunstable | 51.8861, -0.5209 | relation 4048879 |
| Bushy Park | 51.4168, -0.3370 | way 158748808 |
| Ipswich (East Anglia, notional Third Army zone) | 52.0579, 1.1528 | node 2501815263 |
| Carentan / St-Sauveur-le-Vicomte / Valognes centroid (c048) | 49.396, -1.418 | derived from scout's OSM lookups |

Other coordinates are recorded on the claims themselves (`coordinates`), with OSM ids in the evidence locators where the positions scout gave them.

## Places added for staging (OpenStreetMap, queried 2026-11-18)

Unplotted places the beats point at (`places` in staging.json). Each object was checked to be the thing itself, by its OSM type.

| Place | lat, lon | OSM object and type |
|---|---|---|
| St Catherine's Point (Isle of Wight; reference point of c027) | 50.5750362, -1.2981031 | node 4428983336, natural=cape |
| Weymouth Bay (c027) | 50.62253, -2.4254858 | relation 14678344, natural=bay |
| Calais (the town; stands for "the Pas de Calais" of c051/c053) | 50.9524769, 1.8538446 | relation 286380, boundary=administrative (commune) |
| Carentan (c048) | 49.2948, -1.2523 | relation 409122, boundary=administrative |
| St-Sauveur-le-Vicomte (c048) | 49.3854, -1.5318 | relation 1066727, boundary=administrative |
| Valognes (c048) | 49.5091, -1.4706 | relation 76465, boundary=administrative |
| Orne, mouth (c042) | 49.280482, -0.2282142 | way 158528136, waterway=river "L'Orne": its seaward (northern) end node |
| Vire, estuary (c042) | 49.345034, -1.1171573 | way 34207265, waterway=river "La Vire": its seaward (northern) end node |

Not used: "Thames Estuary" has no usable OSM object (only a placeholder node "Gulf of Thames" at 51.5, 1.0), so no beat points at it.

## Places added for archival exhibits (OpenStreetMap Nominatim, queried 2026-11-18)

Places shown in the archival photographs (`exhibits.json`), for a beat that wants to point at them. Checked by OSM type.

| Place | lat, lon | OSM object and type |
|---|---|---|
| Selsey Bill (Phoenix caissons photograph, c124) | 50.7220152, -0.7862852 | node 3416815626, natural=cape |
| Weymouth (troops photograph, c125) | 50.6096257, -2.4543424 | relation 9450921, boundary=administrative (town); centroid of the boundary, not the harbour |
| Southwick House | 50.8747508, -1.1016881 | way 50227042, building=yes "Southwick House" |
