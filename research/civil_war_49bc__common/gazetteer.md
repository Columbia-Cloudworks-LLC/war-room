# ITALIA gazetteer (hand-set places)

The places hand-set in `src/components/skins/WWIIPlottingRoom/basemaps/italia.ts`, for the 49 BC briefings (`rubicon_49bc__caesarian`, `rome_abandoned_49bc__pompeian`). Each is printed under its ancient name at OpenStreetMap's place node for the modern town; the ancient town lies in or by it. Looked up on 20 November 2026.

- "gaz" = `npm run -s gaz -- find ITALIA "<name>"` (local gazetteer built from the Geofabrik extract `sud-261119.osm.pbf`).
- "Nominatim" = the place node Nominatim links to the commune's boundary relation (`https://nominatim.openstreetmap.org/details?osmtype=R&osmid=<relation>&format=json&linkedplaces=1`, linked place at distance 0; the relation's centroid is that node). Used where no extract for the region was on hand (centro, nord-est). Osimo's place node came straight from Nominatim search.
- No Pleiades ids are given: Pleiades could not be checked one by one here, and none is guessed.

| Ancient name | Modern place | Lat | Lon | OSM object | Type | Looked up by |
|---|---|---|---|---|---|---|
| Roma | Rome | 41.89332 | 12.482932 | node/72959652 | place=city | Nominatim (relation 41485) |
| Ariminum | Rimini | 44.059389 | 12.568437 | node/69300020 | place=city | Nominatim (relation 42791) |
| Ravenna | Ravenna | 44.416141 | 12.201762 | node/69300015 | place=city | Nominatim (relation 42955) |
| Pisaurum | Pesaro | 43.909811 | 12.913123 | node/266513166 | place=city | Nominatim (relation 42672) |
| Fanum Fortunae | Fano | 43.842417 | 13.014663 | node/1618242759 | place=town | Nominatim (relation 42616) |
| Ancona | Ancona | 43.617014 | 13.517098 | node/70978800 | place=city | Nominatim (relation 42499) |
| Auximum | Osimo | 43.486136 | 13.482407 | node/70979057 | place=town | Nominatim search |
| Arretium | Arezzo | 43.462896 | 11.878167 | node/61753362 | place=city | Nominatim (relation 42414) |
| Iguvium | Gubbio | 43.35176 | 12.577296 | node/842246041 | place=town | Nominatim (relation 42390) |
| Corfinium | Corfinio | 42.124175 | 13.842489 | node/70993018 | place=village | gaz |
| Sulmo | Sulmona | 42.047423 | 13.927011 | node/70992946 | place=town | gaz |
| Capua | Santa Maria Capua Vetere (not modern Capua, which is Casilinum) | 41.079906 | 14.256419 | node/5846644915 | place=town | gaz |
| Teanum Sidicinum | Teano | 41.251084 | 14.067151 | node/68579932 | place=town | gaz |
| Luceria | Lucera | 41.508273 | 15.337647 | node/68528948 | place=town | gaz |
| Larinum | Larino | 41.80057 | 14.910742 | node/67283843 | place=town | gaz |
| Canusium | Canosa di Puglia | 41.219631 | 16.067466 | node/68528723 | place=town | gaz |
| Brundisium | Brindisi | 40.637541 | 17.945496 | node/68528589 | place=city | gaz |
| Bononia | Bologna | 44.49382 | 11.342633 | node/667350399 | place=city | Nominatim (relation 43172) |
| Mutina | Modena | 44.645888 | 10.925571 | node/69300003 | place=city | Nominatim (relation 43336) |
| Placentia | Piacenza (5 km north of the frame) | 45.053475 | 9.694746 | node/1944059487 | place=city | Nominatim (relation 43981) |
| Luca | Lucca | 43.842838 | 10.502876 | node/1822616932 | place=city | Nominatim (relation 42659) |
| Adriatic Sea | (label) | 42.9 | 15.4 | - | sea label | placed by hand |
| Tyrrhenian Sea | (label) | 40.85 | 11.9 | - | sea label | placed by hand |

## Where the three Rubicon candidates cross the two roads

Where each stream line crosses the road line actually drawn on the chart (basemaps/terrain/ITALIA.json, built 20 November 2026), with the OpenStreetMap bridge it corresponds to (from a small gazetteer of the Rubicon coast, `npm run -s gaz -- build ITALIA_RUBICON --bbox=12.25,44.0,12.5,44.25 --lines`). Modern channels and modern roads.

| Stream (modern name) | Via Aemilia (modern SS9) | Coast road (modern SS16 Adriatica, the line taken for the Via Popilia) |
|---|---|---|
| Rubicone (the Fiumicino, renamed 1933), at Savignano | 44.09371, 12.39647 drawn (OSM: the Roman bridge in Savignano, "Ponte romano" way/53724717, 44.0926, 12.39599) | 44.16288, 12.42992 drawn (bridge way/60181867) |
| Pisciatello (Urgon upstream) | 44.12469, 12.28447 drawn (bridge way/216255909, Via Emilia Levante) | 44.16858, 12.42365 drawn (bridge way/60181860) |
| Uso | 44.06828, 12.43754 drawn (bridge way/28947066, Via Emilia, by Santarcangelo) | 44.14517, 12.45304 drawn (bridge way/25600379) |

For reference, the Marecchia (printed Ariminus) crosses both roads at its modern channel north of Rimini, 44.0676, 12.5555; its old bed, by the Tiberius bridge, is not drawn.

## Caveats for the briefings' editorial notes

- Coast: the basemap's shore is Natural Earth's modern one. At Ravenna and the Po delta the coast has moved kilometres seaward since antiquity (Ravenna was a lagoon port); the lagoon cut out north of Ravenna (Valli di Comacchio) is a later lagoon; the Rimini shore and the river mouths have moved as well.
- Rivers are today's channels (the Marecchia was diverted round Rimini in the 1930s; the Ronco and Montone reach the sea by the 18th-century Fiumi Uniti; the Po delta and the Tiber mouth have advanced).
- Roads are modern roads printed under Roman names where they follow the consular roads; each road's `note` in `scripts/terrain/ITALIA.json` says where the modern road leaves the ancient line. Drawn: Via Aemilia, Ariminum to Placentia (SS9 and the streets still called Via Emilia); Via Popilia, Ariminum to Ravenna (SS16); Via Flaminia, Rome to Fanum by Narnia, Interamna (Terni), Spoletium, Fulginiae, Scheggia, Cagli and Forum Sempronii (SS3, the eastern line), and Fanum to Ariminum (SS16); Via Cassia, Rome to Volsinii only (SS2; beyond, the SS2 goes to Siena, not by Clusium to Arretium); Via Appia, Rome by the Via Appia Antica and Aricia to Minturnae, Casilinum to Beneventum, and Tarentum to Brundisium (not drawn between Minturnae and Casilinum, where the Roman road went by Sinuessa, nor between Beneventum and Tarentum); Via Latina, Rome to near Casilinum on the SS6 Casilina, whose first stretch is the Via Labicana; Via Valeria, Rome to Cerfennia only (the road on to Corfinium is Claudius's); Via Salaria, Rome by Reate and Asculum to the sea. Through towns the line takes the shortest of today's streets, not a sourced Roman street.
- Which stream is the Rubicon is disputed: the chart prints the three candidates under their modern names, and the briefing plots the Rubicon as its own feature.
