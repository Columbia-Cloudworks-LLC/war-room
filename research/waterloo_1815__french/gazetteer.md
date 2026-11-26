# Gazetteer: waterloo_1815 (shared by both briefings)

Coordinates are modern place centroids from OpenStreetMap Nominatim (nominatim.openstreetmap.org) for the place the historical source names. The scouts' per-claim lookups (with OSM ids) are in the evidence locators of `scouts/3-positions.json`. Extra lookups made while authoring:

| Place | lat | lon | OSM |
|---|---|---|---|
| Perwez | 50.6234 | 4.8135 | relation 2105643 |
| Plancenoit | 50.6625 | 4.4212 | relation 3418198 |
| Mont-Saint-Jean (Waterloo) | 50.6895 | 4.4074 | node 9052942367 |
| Chapelle-Saint-Lambert (Lasne) | 50.6837 | 4.4831 | relation 3418207 |
| Ohain (Lasne) | 50.6951 | 4.4506 | relation 3418197 |
| Nivelles | 50.5977 | 4.3236 | relation 1149724 |
| Namur | 50.4665 | 4.8662 | relation 1405439 |

Caveats: Waterloo, Brussels, Charleroi, Wavre and the Forest of Soignes are centroids, not exact sites. "French first line" is plotted at La Belle Alliance, where the sources say the two corps of the first line met on the Charleroi road. Wellington's line is plotted at the Mont-Saint-Jean crossroads. No unit position is estimated beyond the place a source names.

## Added by the archive work (period-map control points; usable as `places`)

Looked up in OpenStreetMap on 2026-11-18 (Nominatim search; Overpass for church buildings). Each object was checked to be the place itself by its OSM type.

| Place | lat | lon | OSM object | Type |
|---|---|---|---|---|
| Le Caillou farm | 50.6460869 | 4.4207359 | way 72208608 | tourism=museum, "Ferme du Caillou" (the farmhouse building) |
| Hougoumont farm | 50.6707778 | 4.3944377 | way 364357193 | tourism=museum, "Musée de la Ferme d'Hougoumont" (the farm buildings; the Nominatim hit "Hougoumont" way 364359988 is the garden, 160 m off) |
| La Haye Sainte farm | 50.6780160 | 4.4116228 | way 105616615 | building, "Ferme de la Haie Sainte" |
| Mont-Saint-Jean farm | 50.6861311 | 4.4097755 | way 425517597 | building (tagged retail: the farm now houses a shop and brewery), "Ferme de Mont-Saint-Jean"; a bar node 10973278406 of the same name sits inside it |
| Plancenoit church | 50.6607676 | 4.4300087 | way 305817699 | place_of_worship, Église Sainte-Catherine |
| Braine-l'Alleud church | 50.6824972 | 4.3708027 | way 44080678 | place_of_worship, Église Saint-Étienne |
| Ohain church | 50.6945025 | 4.4695932 | way 118075224 | place_of_worship, Église Saint-Étienne |
| Chapelle-Saint-Lambert church | 50.692469 | 4.500052 | way 249157199 | building=church, Église Saint-Lambert (Lasne-Chapelle-Saint-Lambert) |
| Halle (Hal) basilica | 50.7367614 | 4.2374004 | way 203764995 | place_of_worship, Sint-Martinusbasiliek |
| Wavre church | 50.717109 | 4.6111053 | way 615224756 | place_of_worship, Église Saint-Jean-Baptiste |
| Gembloux church | 50.5614015 | 4.6941535 | way 24027871 | place_of_worship, Église Saint-Guibert |
| Perwez church | 50.6226292 | 4.8115524 | way 170315282 | place_of_worship, Église Saint-Martin |

Note: the Lasne village church is Église Sainte-Gertrude (way 107736454, 50.686179, 4.483771); "Église Saint-Lambert" is Chapelle-Saint-Lambert's. The Overpass church "Sint-Vincentiuskerk" (way 194914448) is Buizingen's, not Huizingen's.
