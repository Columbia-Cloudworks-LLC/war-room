# Gazetteer: stalingrad_city_1942__german

Every place plotted or pointed at. Points come from the STALINGRAD basemap `places` (themselves from OpenStreetMap) or from `npm run -s gaz -- find <area> "<name>"` (OpenStreetMap via Overpass, queried 2026-11-19). Derived points (a zone's centre set off a named point) say what they are set from.

| Place | Lat | Lon | Source / OSM object | Used for |
|---|---|---|---|---|
| Tractor Factory (Dzerzhinsky works) | 48.802034 | 44.606518 | basemap; way/315756330 (Волгоградский тракторный завод, historic=building) | site_tractor |
| Barrikady gun factory | 48.776872 | 44.575399 | basemap; node/5505649024 (railway station Завод «Баррикады», beside the works) | site_barrikady |
| Red October (Krasny Oktyabr) works | 48.763022 | 44.560070 | basemap; node/6227713776 (railway station Завод «Красный Октябрь», beside the works) | site_red_october |
| Mamai Hill (Mamayev Kurgan, Height 102) | 48.742416 | 44.536936 | basemap; node/3201500614 (natural=peak, ele 102) | site_mamai |
| Spartakovka and Rynok | 48.834536 | 44.636933 | gaz STALINGRAD "Мечетка": node/11775700879 (railway station Мечётка, between Spartanovka station node/2492812434 at 48.818777,44.606923 and the Rynok end of the bank; Rynok itself is not in the gazetteer) | zone_spartakovka, centre (radius 3.5 km) |
| Russian heavy artillery east of the Volga | 48.770000 | 44.680000 | derived: midway between the factory bank (Barrikady, Tractor Factory) and the Akhtuba water (gaz "Ахтуба": relation/1657505, 48.74885,44.757751) | zone_artillery, centre (radius 6 km; the source says only "east of the Volga") |
| Kremenskaya | 49.479004 | 43.455254 | gaz DON_VOLGA: node/356772306 (place=village) | bridgehead zone, north end |
| Sirotinskaya | 49.258232 | 43.672031 | gaz DON_VOLGA: node/356772457 (place=village) | bridgehead zone, south end |
| Kremenskaya–Sirotinskaya bridgehead | 49.370000 | 43.560000 | derived: midpoint of the two villages above | zone_bh_kremenskaya, centre (radius 18 km) |
| Serafimovich | 49.583530 | 42.732782 | gaz DON_VOLGA: node/356772279 (place=town); off the STALINGRAD frame | zone_bh_serafimovich (radius 12 km), front_rom3 |
| Kletskaya | 49.311558 | 43.059322 | gaz DON_VOLGA: node/356772483 (place=village); off the STALINGRAD frame | front_rom3, gt_kletskaya |
| Kazanskaya | 49.793972 | 41.138950 | gaz DON_VOLGA: node/1026627263 (place=town); far off the frame | front_rom3, west end |
| Beketovka (Beketovskaya station) | 48.580824 | 44.440871 | gaz STALINGRAD "Беке": node/1155494883 (railway=station Бекетовская) | reference for the lakes zone |
| Lakes south of Beketovka | 48.470000 | 44.360000 | derived: about 13 km south-south-west of Beketovskaya station; the source names only "the chain of lakes south of Beketovka" | zone_rom_lakes, centre (radius 15 km) |
| Kalach (Don bridge) | 48.681876 | 43.538000 | basemap; node/286982957 (Калач-на-Дону) | gt_kalach |
| Golubinskiy (Golubinskaya) | 48.847557 | 43.564846 | basemap; node/356772592 (Голубинская). Identifying Ziemke and Bauer's "Golubinskiy, on the Don ten miles north of Kalach" with this village (about 19 km north of Kalach) is an inference | gt_golubinsky |
| Gumrak Station | 48.777797 | 44.377525 | basemap; node/6404960955 | gesture point only (Seydlitz, 4 September) |
| Stalingrad | 48.708191 | 44.515335 | basemap; node/27504363 | crosshair, strengths node |
