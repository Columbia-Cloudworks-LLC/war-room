# Gazetteer: winter_storm_1942__german

Every place plotted or used for a camera frame. Basemap places are copied from `src/components/skins/WWIIPlottingRoom/basemaps/donVolga.ts` (OpenStreetMap via the local gazetteer); the others were looked up with `npm run -s gaz -- find DON_VOLGA "<name>"` (OpenStreetMap, Overpass API, 2026-11-19).

| Place | lat | lon | OSM object | Source |
|---|---|---|---|---|
| Gumrak | 48.7778 | 44.3775 | node/6404960955 (place=suburb) | basemap |
| Karpovka | 48.7024 | 43.9774 | node/356772558 | basemap |
| Kalach (Kalach-na-Donu) | 48.6819 | 43.5380 | node/286982957 | basemap |
| Marinovka | 48.6924 | 43.8321 | node/287000073 (place=village) | gaz DON_VOLGA "Мариновка" |
| Prudboy | 48.6865 | 43.9141 | node/356772570 (place=village) | gaz DON_VOLGA "Прудбой" |
| Verkhne-Kumsky | 48.0900 | 43.4386 | node/913612817 (place=village) | gaz DON_VOLGA "Верхнекумский" |
| Vasilyevka (on the Myshkova) | 48.1354 | 43.8199 | node/356772645 (place=village) | gaz DON_VOLGA "Васильевка" |
| Gromoslavka | 48.1970 | 43.6203 | node/356772619 | basemap |
| Novocherkassk | 47.4107 | 40.1020 | node/191846117 | basemap |
| Morozovsk | 48.3524 | 41.8288 | node/356772687 | basemap |
| Tatsinskaya | 48.1939 | 41.2809 | node/356772629 | basemap |
| Nizhne-Chirskaya (Nizhny Chir) | 48.3629 | 43.0827 | node/356772668 | basemap |
| Kotelnikovo | 47.6332 | 43.1411 | node/356772765 | basemap |
| Kotluban (village, for the pocket's north edge) | 49.0195 | 44.2305 | node/1433513282 | gaz DON_VOLGA "Котлубань" |
| Generalovsky | 48.0044 | 43.2215 | node/913602046 | gaz DON_VOLGA "Генераловский" (not plotted) |
| Zalivsky | 47.9781 | 43.4605 | node/913602070 | gaz DON_VOLGA "Заливский" (not plotted) |

Approximate areas drawn from these points (radius chosen to cover the places named, not sourced as an outline):
- Stalingrad pocket: centre 48.81, 44.19, radius 27 km, between Marinovka (west), Kotluban (north) and the Volga at Kuporosnoye (south-east), from Doerr's line.
- Breakout armour: centre 48.66, 43.92, radius 12 km, on the south-west face between Marinovka, Prudboy and Karpovka (Ziemke: "southwest front"; Adam: "near the intended breakout point").
- 57th Panzer Corps on the Myshkova: centre 48.165, 43.72, radius 14 km, between Gromoslavka and Vasilyevka.
- Second Guards Army (debrief): centre 48.20, 43.72, radius 14 km, the north bank of the Myshkova.

Not found in the local gazetteer: Pitomnik airfield (only the modern Gospitomnik and a tract "урочище Питомник", neither sourced as the airfield), Rakotino, Tsybenko, Yagodny, Elkhi, Kuporosnoye (village), Rynok, Dmitrievka, Nizhne-Kumsky, Vodyansky, Kruglyakov; the Myshkova river line. Gonchary and Rossoshka (Adam's drive of 19 December) were not looked up.
