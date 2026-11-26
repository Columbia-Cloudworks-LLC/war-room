# Georeferencing: Die Festung Verdun und Umgebung (O. Heymer, 1915)

File public/exhibits/verdun_right_bank_1916/map-heymer-festung-verdun-1915.jpg (1920 x 2622 px, the Wikimedia Commons 1920 px thumbnail re-encoded as JPEG). Reproduce: npm run georeference -- research/verdun_right_bank_1916__french/georeference/map-heymer-festung-verdun-1915.json

Fit: 17 points, RMS 115 m, worst 222 m. Hold-outs (8): RMS 174 m, worst 335 m (Vacherauville). Scale 21.5 m/px; the sheet is rotated 0.4 degrees. Village points are the OSM place node against the centre of the village block on the map (about 5 px, 100 m, of reading error); fort points are the OSM fort polygon centroid against the red fort symbol. Vacherauville was read first as a fit point (310 m off) and moved to hold-out because its OSM node and the crossroads block are ambiguous; Moulainville/Eix pixels were re-read once after a residual check. Fresnes, Saint-Mihiel and Sivry hold-outs lie far from the battlefield centre and test extrapolation (74, 123, 46 m).

| Point | Use | x | y | lon | lat | Source |
|---|---|---|---|---|---|---|
| Étain (village block) | fit | 1752 | 687 | 5.636349 | 49.21335 | OpenStreetMap gazetteer VERDUN: node/26695314 place=village Étain |
| Maucourt-sur-Orne (village block) | fit | 1330 | 502 | 5.509409 | 49.247744 | OpenStreetMap gazetteer VERDUN: node/263740609 place=village |
| Dieppe-sous-Douaumont (village block) | fit | 1317 | 653 | 5.509546 | 49.220209 | OpenStreetMap gazetteer VERDUN: node/263740227 place=village |
| Samogneux (village block) | fit | 745 | 467 | 5.33782 | 49.25438 | OpenStreetMap gazetteer VERDUN: node/1708015937 place=village |
| Brabant-sur-Meuse (village block) | fit | 660 | 375 | 5.311548 | 49.272274 | OpenStreetMap gazetteer VERDUN: node/1300728827 place=village |
| Consenvoye (village block) | fit | 568 | 299 | 5.286165 | 49.287529 | OpenStreetMap gazetteer VERDUN: node/263745912 place=village |
| Vacherauville (village block) | hold-out | 830 | 632 | 5.35964 | 49.22068 | OpenStreetMap gazetteer VERDUN: node/1708015947 place=village |
| Champneuville (village block) | fit | 707 | 557 | 5.32603 | 49.23663 | OpenStreetMap gazetteer VERDUN: node/1708015695 place=village |
| Charny-sur-Meuse (village block) | fit | 830 | 707 | 5.36177 | 49.20715 | OpenStreetMap gazetteer VERDUN: node/1708015697 place=village |
| Marre (village block) | fit | 627 | 690 | 5.302078 | 49.210528 | OpenStreetMap gazetteer VERDUN: node/1133123726 place=village |
| Haudainville (village block) | fit | 1022 | 1130 | 5.420031 | 49.126514 | OpenStreetMap gazetteer VERDUN: node/263002707 place=village |
| Fort de Dugny | fit | 875 | 1207 | 5.378938 | 49.112777 | OpenStreetMap gazetteer VERDUN: way/669246197 historic=fort |
| Haudiomont (village block) | fit | 1500 | 1190 | 5.560342 | 49.115686 | OpenStreetMap gazetteer VERDUN: node/223933053 place=village |
| Eix (village block) | fit | 1285 | 865 | 5.496132 | 49.17894 | OpenStreetMap gazetteer VERDUN: node/230318690 place=village |
| Fort de Belleville | fit | 895 | 847 | 5.383959 | 49.180811 | OpenStreetMap gazetteer VERDUN: way/421696415 historic=fort |
| Fort du Regret | fit | 737 | 1075 | 5.337751 | 49.137834 | OpenStreetMap gazetteer VERDUN: way/669229167 historic=fort;castle |
| Fort de Belrupt | fit | 1071 | 1020 | 5.434902 | 49.147947 | OpenStreetMap gazetteer VERDUN: way/417175150 historic=fort |
| Fort de Haudainville | hold-out | 1058 | 1189 | 5.433288 | 49.115382 | OpenStreetMap gazetteer VERDUN: way/578086303 historic=fort |
| Fort de Marre | hold-out | 655 | 767 | 5.314753 | 49.195732 | OpenStreetMap gazetteer VERDUN: way/417167495 historic=fort |
| Mogeville (village block) | hold-out | 1401 | 532 | 5.530557 | 49.242751 | OpenStreetMap gazetteer VERDUN: node/263740867 place=village |
| Moulainville (village block) | hold-out | 1287 | 945 | 5.496352 | 49.162308 | OpenStreetMap gazetteer VERDUN: node/230317524 place=village |
| Bras-sur-Meuse (village block) | fit | 870 | 697 | 5.37561 | 49.20958 | OpenStreetMap gazetteer VERDUN: node/1708015686 place=village |
| Fresnes-en-Woëvre (village block) | hold-out | 1735 | 1291 | 5.630749 | 49.096322 | OpenStreetMap gazetteer VERDUN: node/240063704 place=village |
| Saint-Mihiel (town block) | hold-out | 1428 | 2350 | 5.542305 | 48.891207 | OpenStreetMap gazetteer VERDUN: node/26694447 place=village |
| Sivry-la-Perche (village block) | hold-out | 446 | 1036 | 5.251177 | 49.144222 | OpenStreetMap gazetteer VERDUN: node/1708050452 place=village |

Abandoned: Dugny village (two black clusters, could not tell which is the village), Belleville-sur-Meuse village (block not identifiable), destroyed villages (Fleury, Ornes, Bezonvaux, Douaumont: OSM nodes are memorials), fort symbols for Douaumont, Vaux, Souville (only partial red outlines).
