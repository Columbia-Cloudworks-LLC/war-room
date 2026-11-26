# Gazetteer: verdun_west_bank_1916__german (theater VERDUN)

Coordinates from the VERDUN basemap `places` where printed (OSM object named there), otherwise from the local
OpenStreetMap gazetteer (`npm run -s gaz -- find VERDUN "<name>"`, Overpass, 2026-11-20). Rounded to 4 decimals in spec.py.
German names are those Band 10 prints (Toter Mann, Höhe 304, Raben-Wald, Pfeffer-Rücken); the French name is beside them.

| Place (as the sources name it) | lat | lon | OSM object | Note |
|---|---|---|---|---|
| Toter Mann (Le Mort-Homme) | 49.2281 | 5.2511 | way 1206659515 (memorial on the ridge) | basemap. NOT the gazetteer's "Le Mort-Homme" at 49.127 |
| Höhe 304 (Côte 304) | 49.2252 | 5.2077 | node 1301157676 (place=locality) | basemap |
| Verdun | 49.1589 | 5.3867 | node 26691595 (place=town) | basemap |
| Fort Douaumont | 49.2168 | 5.4388 | way 244501602 (military=fort) | basemap |
| Fort de Vaux | 49.2005 | 5.4701 | way 246015001 (military=fort) | basemap; ground truth only |
| Metz | 49.1197 | 6.1764 | node 26686463 (place=city) | basemap; 113th Division |
| Forges(-sur-Meuse) | 49.2625 | 5.2915 | node 1708015751 (place=village) | gaz |
| Regnéville(-sur-Meuse) | 49.2528 | 5.3254 | node 1708015932 (place=village) | gaz |
| Samogneux | 49.2544 | 5.3378 | node 1708015937 (place=village) | gaz; for staging |
| Brabant(-sur-Meuse) | 49.2723 | 5.3115 | node 1300728827 (place=village) | gaz; for staging |
| Champneuville | 49.2366 | 5.3260 | node 1708015695 (place=village) | gaz; for staging |
| Cumières(-le-Mort-Homme) | 49.2321 | 5.2805 | node 1708015706 (place=village, destroyed village) | gaz |
| Chattancourt | 49.2177 | 5.2694 | node 1133123764 (place=village) | gaz |
| Raben-Wald (Bois des Corbeaux) | 49.2421 | 5.2810 | node 3757018135 (place=locality) | gaz |
| Béthincourt | 49.2524 | 5.2334 | node 1708015693 (place=village) | gaz; ground truth |
| Avocourt | 49.2068 | 5.1424 | node 1133102982 (place=village) | gaz; ground truth |
| Malancourt | 49.2417 | 5.1800 | node 1708015918 (place=village) | gaz; for staging |
| Montfaucon (church ruins) | 49.2731 | 5.1412 | way 668330870 (historic=ruins) | gaz; for staging (Falkenhayn's look-out of 17 February) |
| Gercourt(-et-Drillancourt) | 49.2841 | 5.2382 | node 263746313 (place=village) | gaz; for staging |
| Fort de Marre | 49.1957 | 5.3148 | way 417167495 (historic=fort) | gaz; stands for the Marre ridge |
| Fort de Bois Bourrus | 49.1923 | 5.2992 | way 669212641 (historic=fort;castle) | gaz |
| Vacherauville | 49.2207 | 5.3596 | node 1708015947 (place=village) | gaz |
| Côte de Talou | 49.2340 | 5.3539 | node 6192392257 (place=locality "Talou") | gaz; one of several Talou lieux-dits on the hill |
| Pfeffer-Rücken (Côte du Poivre) | 49.2313 | 5.3958 | node 6189830785 (place=locality "Poivre") | gaz |
| Louvemont | 49.2381 | 5.3976 | node 1708015917 (place=village, destroyed village) | gaz |
| Douaumont (village) | 49.2108 | 5.4276 | node 1708015743 (place=hamlet) | gaz |
| Bezonvaux | 49.2365 | 5.4675 | node 1708015674 (place=village) | gaz; for staging |
| Hardaumont wood (Bois d'Hardaumont) | 49.2124 | 5.4612 | node 6043531289 (place=locality) | gaz; for staging |
| Bras(-sur-Meuse) | 49.2096 | 5.3756 | node 1708015686 (place=village) | gaz; for staging |
| Moulainville | 49.1623 | 5.4964 | node 230317524 (place=village) | gaz |
| Clermont(-en-Argonne) | 49.1068 | 5.0712 | node 1133102669 (place=village) | gaz |
| VI Reserve Corps area (behind its line of the turn of the year) | 49.275 | 5.20 | computed, between Montfaucon and Gercourt | ZONE, radius 7 km; the source gives a line by woods and ravines, not points |
| Batteries near Cumières and Chattancourt | 49.232 | 5.272 | computed, between Cumières, Chattancourt and the Raben-Wald | ZONE, radius 2.5 km |
| Marre ridge forts and batteries | 49.195 | 5.308 | computed, between Fort de Marre and Fort de Bois Bourrus | ZONE, radius 2.5 km |
| French 67th Division (ground truth) | 49.24 | 5.27 | computed, Meuse to Béthincourt | ZONE, radius 3 km |
| French 29th Division (ground truth) | 49.225 | 5.18 | computed, Béthincourt to Avocourt | ZONE, radius 3.5 km |
| Stenay (Fifth Army headquarters) | 49.4916 | 5.1884 | relation 916326 (boundary=administrative, village Stenay; Nominatim, 2026-11-20) | off the theater frame (north); SIGNAL and POINT end in staging |
| Mézières (Supreme Command) | 49.7611 | 4.7180 | node 5321820353 (place=quarter "Mézières", Charleville-Mézières; Nominatim, 2026-11-20) | off the theater frame (north-west); SIGNAL and POINT end in staging |

## Added in the works pass (20 November 2026)

| Place (as the sources name it) | lat | lon | OSM object | Note |
|---|---|---|---|---|
| Cuisy | 49.2675 | 5.1792 | node 1300534873 (place=village) | gaz; one end of "the heights between Cuisy and Malancourt" |
| Wood of Avocourt (Bois de Malancourt) | 49.2188 | 5.1463 | node 6337502087 (natural=wood, "La culée de Bois de Malancourt") | gaz; the Avocourt and Malancourt woods are one block; no object named Bois d'Avocourt |
| Haucourt | 49.2386 | 5.1830 | way 733035413 (bridge "Rue d'Haucourt") | gaz; the bridge in the hamlet, not a place node |
| Fort de Vacherauville | 49.2043 | 5.3419 | way 417167481 (historic=fort) | gaz |
| Montzéville | 49.1908 | 5.2228 | node 1133123738 (place=village) | gaz; replay only |
| Esnes(-en-Argonne) | 49.2084 | 5.2128 | node 1133123731 (place=village) | gaz; replay only (direction of fire) |
| Caures wood (Bois des Caures) | 49.2710 | 5.3943 | node 3757008557 (place=locality) | gaz; staging |
| Heights between Cuisy and Malancourt | 49.2546 | 5.1796 | computed: midpoint of the two village nodes | PROVISIONAL point of the German first line |
| North of the Forges ravine | 49.2615 | 5.2334 | computed: 1 km north of the Béthincourt node | PROVISIONAL point of the German first line |
| North of Forges | 49.2700 | 5.2890 | computed: between the Forges node and the Bois de Forges node | PROVISIONAL point of the German first line |
| The Meuse, end of the German line | 49.2716 | 5.3040 | computed: the river between Forges and Brabant | PROVISIONAL |
| Höhe 265 (Côte de l'Oie) | 49.2460 | 5.3020 | none: computed on the ridge between the Cumières wood and Regnéville | PROVISIONAL; replay only; no gazetteer object |
| North summit of the Toter Mann | 49.2318 | 5.2500 | computed: north of the memorial | PROVISIONAL; replay only |
| Saddle between the summits (blockhouse) | 49.2300 | 5.2505 | computed: midway between the north summit and the memorial | PROVISIONAL; replay only |
| Trenches north of Malancourt | 49.2470, 49.2480 | 5.1720, 5.1900 | computed: about 650 m north of the village node | PROVISIONAL; replay only |

The trace agents found that the rebuilt villages of Forges and Béthincourt stand about 650 m and 600 m from their 1916 sites
(`research/verdun_1916__common/works/georeference/weltkrieg10-skizze15-west-6-30mar.json`): every provisional path through those
two nodes is off by that much until the sketch traces replace it.

## Pass 2a (20 November 2026): places taken from the traced sheets

The PROVISIONAL points above are no longer used: the German first line, the French first position, the Côte de l'Oie line with
height 265, the works in the Avocourt wood and on the Toter Mann and Höhe 304 are now traced paths (`works-todo.md`).

| Place | lat | lon | From | Note |
|---|---|---|---|---|
| Forges (1916 village) | 49.2578 | 5.2852 | Skizze 15, the tracer's pixel for the village block (1133, 260) through the sheet's fit | used for `site_forges` and the replay; the rebuilt village (OSM node) is about 650 m north-east |
| Béthincourt (1916 village) | 49.2478 | 5.2270 | Skizze 15, village block (717, 370) through the fit | replay notes only |
| Termiten-Hügel | 49.2261 | 5.1865 | Skizze 15, middle of the lettering (`sk15_name_termiten_huegel`) | staging POINT; a name on the sheet, not a surveyed work |
| Wood of Avocourt | 49.2225 | 5.1640 | computed: among the three French lines Skizze 15 draws through the wood | staging POINT |
| Rabenwald (Bois des Corbeaux) | 49.2405 | 5.2610 | computed: inside the lines Skizze 15 draws round the wood | the OSM node "Bois des Corbeaux" (49.2421, 5.2810) lies where the sheet has the Kl. Cumières-Wald |
| Kl. Cumières-Wald | 49.2395 | 5.2760 | computed: north of the line of 7 March along its south edge | replay |
