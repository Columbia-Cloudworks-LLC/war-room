# Gazetteer: rorkes_drift_1879__british

Places plotted by `spec.py`. The shared `research/rorkes_drift_1879__common/gazetteer.md` was not yet written when
this was made (19 November 2026); coordinates are those printed in
`src/components/skins/WWIIPlottingRoom/basemaps/zululandBorder.ts` and the local gazetteer (`npm run -s gaz -- find ZULULAND_BORDER`).

| Place (as the sources name it) | lat | lon | Object |
|---|---|---|---|
| Rorke's Drift: the mission buildings (store and hospital) | -28.3579 | 30.5365 | OSM node 7201124054 (the museum in the buildings), as zululandBorder.ts; the monument node 95643816 is 84 m off |
| Oscarberg (Shiyane) | -28.3569 | 30.5481 | OSM node 11936579347, natural=peak "iShiyane", alt_name Oscarberg |
| Isandlwana (the hill; the camp lay on its eastern side) | -28.3517 | 30.6517 | OSM node 10669819694, natural=peak |
| Helpmekaar ("Helpmakaar" in 1879) | -28.4461 | 30.4203 | OSM node 262706980, place=suburb |
| Mangeni falls ("Amangene valley": Chelmsford, 13:00) | -28.4621 | 30.767 | OSM node 2689692104, waterway=waterfall; the valley is a ZONE of 4 km round it |
| Fugitives' Drift (Zulu crossing "below Rorke's Drift": ZONE of 3 km) | -28.3883 | 30.615 | zululandBorder.ts: the point of the Buffalo (way 273663056) nearest the lodge node 1816451367; good to about 1 km |

## Derived, not looked up (to be replaced if the theater gazetteer gives better)

| Plot | lat | lon | How |
|---|---|---|---|
| The ponts | -28.3485 | 30.5415 | No ford or pont in OSM. The point of the Buffalo River (OSM way 273663056) nearest the mission, 1.15 km from it. The Narrative says the post was "about a mile from the crossing-place"; the 1979 Military History Journal says about one kilometre from the drift. Labelled "place approximate". |
| Zulus advancing (ZONE, 5 km) | -28.3501 | 30.5966 | Midpoint of the ponts and Isandlwana: the news gave no place, only "advancing on Rorke's Drift". |
| Spalding turns back (ZONE, 1.5 km) | -28.3861 | 30.4993 | 4.8 km ("about three miles") from the mission on the straight line to Helpmekaar; the 1879 road is not in the gazetteer. |
| Roads to Helpmekaar and to Isandlwana | | | Phase 2: the generated terrain lines "Helpmekaar road" and "Wagon track to Isandlwana" (src/components/skins/WWIIPlottingRoom/basemaps/terrain/ZULULAND_BORDER.json; modern district roads near the 1879 tracks, see research/rorkes_drift_1879__common/gazetteer.md), about 15 points each, labelled "line approximate". The Isandlwana track crosses the Buffalo by today's bridge. |
