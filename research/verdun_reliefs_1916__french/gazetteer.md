# Gazetteer: verdun_reliefs_1916__french (theater VERDUN)

Coordinates from the VERDUN basemap `places` where printed (OSM object named there), otherwise from the local
OpenStreetMap gazetteer (`npm run -s gaz -- find VERDUN "<name>"`, Overpass, 2026-11-20). Rounded to 4 decimals in spec.py.

| Place (as the sources name it) | lat | lon | OSM object | Note |
|---|---|---|---|---|
| Souilly (Second Army headquarters, town hall) | 49.0277 | 5.2858 | node 294115660 (place=village) | basemap |
| Bar-le-Duc (regulating commission; Ninth Corps sent there) | 48.7713 | 5.1624 | node 26692509 (place=town) | basemap |
| Verdun | 49.1589 | 5.3867 | node 26691595 (place=town) | basemap |
| Dugny (end of the new line) | 49.1075 | 5.3859 | node 293518942 (place=village, Dugny-sur-Meuse) | basemap |
| Fort de Douaumont | 49.2168 | 5.4388 | way 244501602 (military=fort) | basemap |
| Mort-Homme | 49.2281 | 5.2511 | way 1206659515 (memorial on the ridge) | basemap; NOT the gazetteer's "Le Mort-Homme" at 49.127 |
| Côte 304 (Hill 304) | 49.2252 | 5.2077 | node 1301157676 (place=locality) | basemap |
| Malancourt | 49.2417 | 5.1800 | node 1708015918 (place=village) | gaz |
| Béthincourt | 49.2524 | 5.2334 | node 1708015693 (place=village) | gaz |
| 500 m south of Béthincourt | 49.2479 | 5.2334 | computed from the village node (0.0045° of latitude) | the east end of the line Bidou describes |
| Avocourt | 49.2068 | 5.1424 | node 1133102982 (place=village) | gaz; for staging |
| Cumières(-le-Mort-Homme) | 49.2321 | 5.2805 | node 1708015706 (place=village, destroyed village) | gaz; for staging |
| Haucourt | — | — | not geocoded: the gazetteer's hit is Haucourt-la-Rigole, a different place | named in speech only, not plotted |
| Vaux(-devant-Damloup) | 49.2111 | 5.4728 | node 4038073414 (place=village) | gaz |
| Bois de la Caillette | 49.2112 | 5.4446 | node 3734462685 (place=locality "La Caillette") | gaz; the lieu-dit stands for the wood (ZONE, 0.7 km) |
| Thiaumont (farm) | 49.2107 | 5.4218 | node 6057202462 (place=locality "Thiaumont") | gaz; debrief only |
| Regret | 49.1468 | 5.3408 | node 903457358 (place=hamlet) | gaz; end of the road |
| Naives(-Rosières) | 48.7947 | 5.2167 | node 411745527 (place=village) | from claim c127 |
| Érize-la-Grande | 48.9018 | 5.2371 | node 5815455704 (place=village) | gaz |
| Chaumont-sur-Aire | 48.9278 | 5.2562 | node 1131662453 (place=village) | gaz |
| Heippes | 48.9940 | 5.2938 | node 1590064954 (place=village) | gaz |
| Lemmes | 49.0665 | 5.2856 | node 294112446 (place=village) | gaz |
| Rembercourt(-aux-Pots) | 48.9102 | 5.1777 | node 1708015933 (place=village) | gaz |
| Beauzée(-sur-Aire) | 48.9688 | 5.1943 | node 7243459733 (place=village) | gaz |
| Sommeilles | 48.9029 | 4.9522 | node 1131374031 (place=village) | gaz; start of the new line |
| Sainte-Menehould | 49.0904 | 4.8968 | node 26694649 (place=village) | gaz |
| Clermont-en-Argonne | 49.1068 | 5.0712 | node 1133102669 (place=village) | gaz |
| Aubréville | 49.1451 | 5.0829 | node 1133102700 (place=village) | gaz |
| Nixéville | 49.1098 | 5.2754 | node 2089797990 (place=village) | gaz; for staging (debussing circuit, Heuzé, undated) |
| Blercourt | 49.1122 | 5.2378 | node 1357106262 (place=village) | gaz; for staging (debussing circuit, Heuzé, undated) |
| Chantilly (GQG) | 49.1932 | 2.4637 | relation 1415878 (boundary=administrative, town; Nominatim "Chantilly Oise", via `npm run fetch`, 2026-11-19) | off the theater frame (Oise); SIGNAL end only (staging) |

## Works pass (November 2026): places the works, the relief route and the replay run by

All from `npm run -s gaz -- find VERDUN "<name>"` (local OpenStreetMap gazetteer, 2026-11-20), rounded to 4 decimals.

| Place (as the sources name it) | lat | lon | OSM object | Note |
|---|---|---|---|---|
| Chattancourt | 49.2177 | 5.2694 | node 1133123764 (place=village) | Jubert's second position ran towards it; rations drawn there |
| Fort de Bois Bourrus | 49.1923 | 5.2992 | way 669212641 (historic=fort;castle) | stands for "les Bois Bourrus" (Jubert, 254th's journal) |
| Fort de Marre | 49.1957 | 5.3148 | way 417167495 (historic=fort) | barrage position (Pétain) |
| Marre (village) | 49.2105 | 5.3021 | node 1133123726 (place=village) | ambulance point (Heuzé); replay only |
| Jouy-en-Argonne | 49.1342 | 5.2222 | node 1708015814 (place=village) | 254th Infantry, 10 April |
| Frana (farm) | 49.1208 | 5.2647 | node 3395457602 (place=locality) | 254th Infantry, 10 April |
| Fromeréville(-les-Vallons) | 49.1589 | 5.2875 | node 1708015771 (place=village) | 254th Infantry, 10 April |
| Germonville (hamlet) | 49.1767 | 5.2825 | node 4039095308 (place=farm "Château de Germonville") | the hamlet is not a separate object |
| Ouvrage de Froideterre | 49.1976 | 5.4039 | relation 14205309 (historic=fort) | Jubert's carrying party |
| Fort de Vaux | 49.2005 | 5.4702 | way 246015001 (historic=fort) | |
| Étang de Vaux | 49.2070 | 5.4573 | way 480534304 (natural=water) | the dyke and banks of the pond (Madelin) |
| Damloup | 49.2006 | 5.4923 | node 263739730 (place=village) | east end of Nivelle's sector (Bordeaux) |
| Montzéville | 49.1908 | 5.2228 | node 1133123738 (place=village) | ambulance post (Heuzé); debrief and replay |
| Bras(-sur-Meuse) | 49.2096 | 5.3756 | node 1708015686 (place=village) | ambulance point (Heuzé); replay only |
| Dombasle(-en-Argonne) | 49.1381 | 5.1911 | node 1136513487 (place=village) | shelled 28 March (Reichsarchiv); debrief only |
| Bois des Corbeaux | 49.2421 | 5.2810 | node 3757018135 (place=locality) | replay: east end of the provisional German line |
| Douaumont (village) | 49.2108 | 5.4276 | node 1708015743 (place=hamlet) | replay |
| Ouvrage de Thiaumont | 49.2067 | 5.4197 | way 502750078 (historic=bunker) | replay (June) |
| Fleury(-devant-Douaumont) | 49.1945 | 5.4331 | node 2043316379 | replay (June), from the earlier replay run |
| Fort de Souville | 49.1878 | 5.4391 | way 417173253 (historic=fort) | replay |
| Fort Saint-Michel | 49.1757 | 5.4148 | way 417172568 | replay, from the earlier replay run |

Not found, so not drawn: the ravin de la Hayette, the Bois des Caurettes (Les Caurettes), the Côte de l'Oie, Hills 265, 272, 285, 287 and 295 as points, Fort du Rozellier, the Ravin de la Couleuvre, the Bazil ravine, the Bois le Bouchet behind the Bois Bourrus, Sandrupt. Nominatim (via `npm run fetch`, 2026-11-20) has neither the Hayette ravine nor the Caurettes wood.
