# Gazetteer: rorkes_drift_1879__zulu

Every coordinate is taken from `research/rorkes_drift_1879__common/gazetteer.md` (OpenStreetMap and GeoNames, read 2026-11-19) or from the
river line of `basemaps/terrain/ZULULAND_BORDER.json`. The historical source says a force was at a place; this table says only where the place is.

| Place (as the briefing names it) | lat | lon | Object | Used for |
|---|---|---|---|---|
| kwa Jim / Jim's house (Rorke's Drift mission) | -28.3579 | 30.5365 | OSM node 7201124054 (museum in the mission buildings) | `site_kwajim`; crosshair; gate map |
| Isandlwana (the hill; the camp lay on its eastern foot) | -28.3517 | 30.6517 | OSM node 10669819694 (natural=peak) | `site_camp` |
| Sothondose's drift (Fugitives' Drift) | -28.3883 | 30.6150 | Point of the Buffalo, OSM way 273663056; no ford in OSM, good to about 1 km | `zone_undi` (radius 1.5 km); crosshair |
| Mouth of the Batshe | -28.3517 | 30.5718 | End of OSM way 775888982; GeoNames 1020847 | `zone_reserve` (radius 2 km); crosshair |
| Batshe valley | -28.3095 | 30.5946 | Point of OSM way 775888982 abreast of Ngedla | `zone_batshe` (radius 3 km). Sihayo's homestead is NOT in OSM or GeoNames and is not plotted |
| The white men's crossing (the drift at Rorke's) | -28.3463 | 30.5378 | OSM way 195337105, the modern D30 bridge; the 1879 drift and ponts are not mapped | `zone_drift` (radius 1 km) |
| Isipezi hill (Siphezi) | -28.3917 | 30.8567 | OSM node 6255289042 (natural=peak) | `site_isipezi` |
| Nodwengu, near oNdini | -28.3253 | 31.4603 | OSM node 262714315 (place=suburb "oNdini"); kwaNodwengu itself NOT FOUND | `zone_nodwengu` (radius 4 km) |
| Bivouac of the 21st, under the Nqutu hill | -28.3250 | 30.7280 | No object. Between the Ngwebeni stream point of the common gazetteer (-28.3100, 30.7364; the name Ngwebeni is not in the sources used) and the point four miles due east of Isandlwana hill (-28.3517, 30.717), which is where the deserter's statement puts the valley | `zone_bivouac` (radius 4 km, covering both); crosshair |
| Stragglers on the Natal bank | -28.374 | 30.577 | No object: midway between Sothondose's drift and the mission, on the Natal side | `zone_stragglers` (radius 2.5 km, SUSPECTED) |
| The Mzinyathi (Buffalo) | 33 vertices from -28.2932, 30.5224 to -28.4368, 30.5915 | | OSM relation 2628935, as simplified in the terrain file | `front_river` |
| Shiyane (Oscarberg) | -28.3569 | 30.5481 | OSM node 11936579347 | debrief only: `gt_shiyane` |
| Helpmekaar | -28.4461 | 30.4203 | OSM node 262706980 | debrief only: `gt_helpmekaar` |
| Mangeni falls (for the Mangeni valley) | -28.4621 | 30.7670 | OSM node 2689692104 | debrief only: `gt_chelmsford` (radius 3 km) |

Still wanted: a sourced site for Sihayo's homestead (kwaSokhexe); the 1879 drift and ponts at Rorke's Drift; the place of the bivouac valley by name.
