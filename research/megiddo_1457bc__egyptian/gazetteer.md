# Gazetteer: megiddo_1457bc__egyptian (theater CARMEL_RIDGE)

Coordinates from the local OpenStreetMap gazetteer (`npm run -s gaz -- find CARMEL_RIDGE "<name>"`, Overpass API, built 2026-11-20).
"Whose identification" says who ties the ancient or 1913 name to the modern object.

| Place in the briefing | lat | lon | OSM object | Whose identification |
|---|---|---|---|---|
| Megiddo (Tell el-Mutesellim) | 32.585482 | 35.184072 | relation/7548260 "Tel Megiddo" (historic=archaeological_site) | Nelson 1913 (c236); Breasted 1906 against Conder (c161) |
| Yehem, provisional (Nelson's and Petrie's "Yemma") | 32.368364 | 35.030288 | node/278473042 "Yamma" (place=village) | Petrie; Nelson 1913 "little more than guesswork" (c009). Rival: Maspero, el-Kheimeh (c010). **That OSM's Yamma is Nelson's Yemma is by name only (c127): the modern place of that name, taken here to be his. A PROJECT step, said so in the feature note** |
| Aruna (Nelson's 'Ar'arah) | 32.496551 | 35.095558 | node/278476869 "Ar'ara" (place=village) | Nelson 1913 (c130); Petrie (c045) |
| Taanach (Tell Ta'annek, Breasted's "Tannuk") | 32.523658 | 35.217745 | node/11275477099 "Tell Ta'annek" (historic=archaeological_site) | Breasted 1906 (c144) |
| Where the roads part (Nelson's Tell el-Asawir) | 32.482077 | 35.019416 | node/278474140 "Tel Esur" (historic=archaeological_site, Wikidata Q6989380) | Nelson 1913 names Tell el-Asawir (c044, c046). **That Tell el-Asawir is the object OSM calls Tel Esur is NOT in the dossier**: the modern place of that name (Wikidata Arabic label of Q6989380, "تل الأساور"), taken here to be Nelson's mound. A PROJECT step, said so in the feature notes; an open source could settle it. Nelson starts two roads here (Aruna, and most likely Zefti); the Taanach road he describes from ez-Zeita |
| 'Ain 'Arah (road waypoint) | 32.505951 | 35.078758 | node/275585096 "'Ara" (place=village) | Nelson 1913: the modern village of 'Arah stands at 'Ain 'Arah (c240) |
| 'Ain Ibrahim (top of the pass, road waypoint) | 32.535632 | 35.146172 | node/278473108 "Ein Ibrahim" (place=village) | Nelson 1913 (c044, c240) |
| Lejjun (mouth of the pass; "enemy said to be waiting") | 32.571714 | 35.176385 | node/8744741320 "אללג'ון" (historic=ruins) | Nelson 1913: Lejjun directly at the mouth of the pass, about a mile from the tell (c236) |
| ez-Zeita (Taanach road, start) | 32.385333 | 35.049873 | node/332786256 "Zeita" (place=village) | Nelson 1913 (c237) |
| Plain of 'Arrabeh (Taanach road waypoint) | 32.404610 | 35.203339 | node/332785606 "Arabah" (place=town) | Nelson 1913 (c237); the town stands for the plain |
| Jenin (Taanach road waypoint) | 32.461884 | 35.297566 | node/300254767 "Jenin" (place=town) | Nelson 1913 (c237, c046) |
| Tell Kaimun (end of the road north of Zefti) | 32.664487 | 35.108966 | way/571400096 "Tel Yokneam" (historic=archaeological_site, Q4026101) | Nelson 1913: Tell Kaimun "probably marks the site of Jokneam" (c238). **That OSM's Tel Yokneam is Nelson's Tell Kaimun is NOT in the dossier**: the modern place named Yokneam, taken here to be the mound Nelson says probably marks Jokneam. A PROJECT step, said so in the feature note; an open source could settle it |
| Camp by the Kina (debrief) | 32.5755 | 35.1790 | none: a point between Lejjun and the tell | Nelson 1913 (c151); approximate |
| Enemy camp (debrief) | 32.5810 | 35.1840 | none: just south of the tell | Nelson 1913, "mound G just south of Megiddo" (c166); approximate |
| Northern wing, day 21 (debrief) | 32.5950 | 35.1720 | none: north-west of the tell | Annals "at the northwest of Megiddo" (c173); the distance is the project's placing |

Not plotted as features: Gaza (a staging point only, below), Tjaru, Kadesh. Zefti (Djefti): not placed by Nelson; Maspero, as Nelson reports, identified it with Saffa (c047); not plotted.

Also in the gazetteer, for the basemap or staging: stream "נחל קיני" (Nahal Qeni; way/121054674, way/121054678, way/554272393, way/554272394 and one more; 14.2 km, lon 35.136..35.235, lat 32.546..32.611). Nelson identifies the Kina with the stream from the Wady es-Sitt past the tell (c152); that this OSM stream is it is not sourced: the modern stream of that name, taken here to be the Kina (a PROJECT step, said so in the note of the debrief camp, the only plot that leans on it). Stream "נחל עירון" (Nahal Iron, the Wadi 'Arah; 29 ways, lon 34.970..35.148). Umm al-Fahm 32.515839, 35.152491 (node/278477604); Musmus 32.542929, 35.155096 (node/278470039).

## Added at staging (20 November 2026)

| Place | lat | lon | OSM object | Note |
|---|---|---|---|---|
| Gaza (start of the MOVE in log_march) | 31.5128679 | 34.4581358 | relation/10521584 "غزة" (boundary=administrative, city), Nominatim search "Gaza" through `npm run -s fetch`, 2026-11-20 | Off the CARMEL_RIDGE frame. The Annals name Gaza (c004, c006); that it is the modern city is by name only, no dossier claim says so: the modern place of that name, taken here to be the Annals' Gaza (a PROJECT step; the staging label reads "Gaza (the modern city)" and the editorial note says so). Tjaru is not located by any open source and is not pointed at. |

Staging `places`: `@gaza` (above), `@ain_ibrahim` and `@lejjun` (rows above; used on log_aruna, where the plot at Lejjun is not on the overlay).

Fact-check, 20 November 2026: every row above ties a 1913 or ancient name to an OSM object by the name alone unless a claim is cited for the tie itself; none of the ties is a dossier claim. The four the briefing leans on most (Yamma, Tel Esur, Tel Yokneam, Nahal Qeni) and Gaza are marked in the feature notes, the staging label and the editorial note as this project's step. The two POINTs at Gaza on log_march sentences 3 and 4 were restored at fact-check.
