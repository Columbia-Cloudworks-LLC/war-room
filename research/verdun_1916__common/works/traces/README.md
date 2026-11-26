
## Skizzen 5, 6 and 7: Verdun-Ost, 24, 25 and 26 February 1916 (right bank)

Tracer's section for `weltkrieg10-skizze05-ost-24feb`, `weltkrieg10-skizze06-ost-25feb` and
`weltkrieg10-skizze07-ost-26feb` (Der Weltkrieg Bd 10, 1936, 1:40,000, 1800 px copies; about 8.7 m a pixel).
Files: `traces/<sheet>.json`, `traces/<sheet>.claims.json`, `georeference/<sheet>.json`.
The georeference in each trace file is `lon = lon[0]*x + lon[1]*y + lon[2]` (the order `npm run georeference -- --json` prints).

**What the legends say.** Each sheet's legend has one entry only: the hatched blue band,
"Ausgangsstellung am 24. / 25. / 26. Februar 1916". So the line reached on a day is taken from the NEXT sheet's
starting position: evening of 23 Feb = Skizze 5, evening of 24 Feb = Skizze 6, evening of 25 Feb = Skizze 7.
There is no legend-backed line for the evening of 26 February on these sheets. Red has no legend entry on any of
the three (French by Karte 3's convention and the red French division numbers): every French line carries
`legendNote` saying so. All dates in `date` are the sheet's day, not a claim that the French held the line that day.

### Fits

| Sheet | Fit points | RMS | Worst | Hold-out RMS | Notes |
|---|---|---|---|---|---|
| Skizze 5 | 9 | 34 m | 51 m | 83 m (4 points) | Under the brief's 12: the sheet has no fort with an OSM polygon and its south edge has no surviving village. 6 gazetteer points (churches of Brabant, Moirey, Flabas, Ville, Azannes, Regnéville) and 3 points carried over from Skizze 6's fit (Champneuville church as drawn, Mormont Fme, Z.W. Bezonvaux: same base drawing), marked as such in the control file. Gremilly dropped (misread mark, 306 m). Z.W. Bezonvaux lands 9 m from where Skizze 6 puts it. |
| Skizze 6 | 13 | 46 m | 74 m (Froideterre) | 140 m (8 points) | Seven forts and works, five churches, the Jumelles d'Ornes hill. Hold-outs are mostly destroyed-village chapels and rebuilt Champneuville (278 m, the worst); without Champneuville about 110 m. Damloup and Dieppe dropped: today's Damloup church is east of the old railway and the sheet's village west of it (rebuilt elsewhere), and only the west end of Dieppe is on the sheet. The old railway east of Bezonvaux, checked against OSM, fits within about 25 m, so the east margin is sound. |
| Skizze 7 | 14 | 43 m | 74 m (Froideterre) | 142 m (6 points) | Same pattern of residuals as Skizze 6 (same base drawing). |

Cross-check between sheets: the works drawn on both Skizze 6 and Skizze 7 (Fort Douaumont, Fort Vaux, Z.W. Thiaumont,
Z.W. Bezonvaux, Z.W. Hardaumont, the three unlettered Hardaumont symbols, Hohe Battr.) come out 3 to 18 m apart.
Fort Douaumont as traced is 20 m from its OSM centroid on both; Fort Vaux about 70 m east of its OSM centroid on both
(the sheets draw it there). Read every traced position as good to about 50 m, 100 m at worst.

### Skizze 6: lines by id

**German starting position** (Ausgangsstellung am 25. Februar 1916; kind TRENCH in the sense of 'the line held the evening before'), one id per printed bar, west to east; the gaps between bars are printed gaps:

- `sk06_german_start_25feb_01` (9 pts): lettered 37, II., III., I.; west end hooks back north above the Meuse road
- `sk06_german_start_25feb_02` (4 pts): lettered v. Stotzingen, III./155, R.Jg.5
- `sk06_german_start_25feb_03` (5 pts): lettered 80, I., II.; starts at the 344 hill top
- `sk06_german_start_25feb_04` (6 pts): lettered 87, II., I.
- `sk06_german_start_25feb_05` (2 pts): lettered II. (117)
- `sk06_german_start_25feb_06` (2 pts): lettered III. (117)
- `sk06_german_start_25feb_07` (2 pts): short diagonal piece, lettered 1/2 21 and III.
- `sk06_german_start_25feb_08` (2 pts): lettered 116
- `sk06_german_start_25feb_09` (5 pts): lettered II. (116); a hook open to the north
- `sk06_german_start_25feb_10` (5 pts): lettered 8, I.; printed over the name Chambrettes Fme
- `sk06_german_start_25feb_11` (2 pts)
- `sk06_german_start_25feb_12` (4 pts): lettered I./12
- `sk06_german_start_25feb_13` (2 pts): lettered II. (24)
- `sk06_german_start_25feb_14` (2 pts)
- `sk06_german_start_25feb_15` (2 pts)
- `sk06_german_start_25feb_16` (2 pts): lettered III. (24)
- `sk06_german_start_25feb_17` (2 pts): lettered 20, III.
- `sk06_german_start_25feb_18` (2 pts)
- `sk06_german_start_25feb_19` (19 pts): lettered 1/2 II., R.98, III./51, I./R.98; from the Brule ravine across the Ornes road to the Orne mill
- `sk06_german_start_25feb_20` (19 pts): V.R.K., lettered III./R.37, 1/2 II./R.98, II./R.37, I./R.37; round the south of hill 310 to the sheet's east edge; north-east of the ground asked for

**French lines** (red; no legend entry):

- `sk06_french_talou_1` TRENCH: French line along the Côte de Talou (west part) (ends at the Meuse road)
- `sk06_french_talou_2` TRENCH: French line, Côte de Talou, east of the road
- `sk06_french_talou_3` TRENCH: short French line on the north slope of the Talou, east of the old Côtelettes mill
- `sk06_french_talou_4` TRENCH: short French line on the slope south of hill 344
- `sk06_french_344_south_work` STRONGPOINT: French work drawn as an open loop on the slope south of hill 344 (a plain blue bar is printed across it)
- `sk06_french_mormont` STRONGPOINT: French work drawn as an arc round the north of Mormont Fme
- `sk06_french_poivre_main` TRENCH: French line along the Pfeffer-Rücken (Côte du Poivre) (partly under two plain blue bars and the lettering 'Rücken'; east end uncertain to about 5 px)
- `sk06_french_poivre_south` TRENCH: short French line below the Poivre crest
- `sk06_french_poivre_west` TRENCH: French line at the west foot of the Poivre ridge
- `sk06_french_poivre_east_work` STRONGPOINT: French work on the east end of the Poivre ridge
- `sk06_french_poivre_east_a` TRENCH: short French line east of that work
- `sk06_french_poivre_east_b` TRENCH: short French line
- `sk06_french_poivre_east_c` TRENCH: French line running south-west down the slope
- `sk06_french_bras_north` TRENCH: French work north of Bras at the mouth of the West-Ost-Schlucht (three short hooks printed on its west end are not traced)
- `sk06_french_bras_north_hook` TRENCH: short hook north of that work
- `sk06_french_louvemont_west` TRENCH: French line on the west face of Louvemont village (printed thick)
- `sk06_french_louvemont_north` TRENCH: French line on the north face of Louvemont village and its return on the east
- `sk06_french_louvemont_arc` TRENCH: thin red arc north-west of Louvemont village (printed thinner than the other red lines)
- `sk06_french_louvemont_east_a` TRENCH: short French line east of Louvemont village
- `sk06_french_louvemont_378` TRENCH: French line from Louvemont east towards Höhe 378 (plain blue bars are printed along it)
- `sk06_french_louvemont_south_arc` TRENCH: short French arc south-east of Louvemont
- `sk06_french_378_south_a` TRENCH: French line running south from the east end of the Louvemont line
- `sk06_french_378_south_b` TRENCH: French line west of it
- `sk06_french_chauffour_ticked` TRENCH: French line printed with cross ticks, west of the Chauffour wood, with a cross bar at its south end (line style with ticks is not explained on the sheet; cross bar from (947.5,748.7) to (963.7,742.5))
- `sk06_french_chauffour_arc` TRENCH: small French arc at point 259
- `sk06_french_347_line` TRENCH: French line by point 347 north of the Chauffour wood (a red cross mark is printed at its east end)
- `sk06_french_hermitage_a` TRENCH: French line south of the Hermitage
- `sk06_french_hermitage_b` TRENCH: French line south of the Hermitage (east piece)
- `sk06_french_hassoule_dashed` TRENCH: French line printed in dashes across the Hassoule (printed as six dashes; the dashed style is not explained on the sheet; traced through the gaps)
- `sk06_french_hassoule_dash_e1` TRENCH: dash continuing that line east of the corps boundary
- `sk06_french_hassoule_dash_e2` TRENCH: dash
- `sk06_french_bezonvaux` TRENCH: French line round the north and west of Bezonvaux village
- `sk06_french_meraucourt` TRENCH: short French line at Méraucourt Fme
- `sk06_french_zw_bezonvaux_e` TRENCH: short French line east of Z.W. Bezonvaux
- `sk06_french_hardaumont_n1` TRENCH: French line north of the Hardaumont wood
- `sk06_french_hardaumont_n2` TRENCH: French line in the north of the Hardaumont wood
- `sk06_french_hardaumont_n3` TRENCH: short French line
- `sk06_french_hardaumont_w1` TRENCH: short French line
- `sk06_french_hardaumont_w2` TRENCH: French line by the printed number 639 (the red numbers 639, 642, 643 beside it are not explained on the sheet)
- `sk06_french_douaumont_village` TRENCH: French line north of Douaumont village, turning south along the west side of the fort (the red number 613 and a cross mark are printed on it; the south end is under the blue line drawn round the fort)
- `sk06_french_douaumont_fort_north` TRENCH: French line round the north and east of Fort Douaumont (crossed by the attack arrows; its join with the village line near x=1125 is hidden by blue dots)
- `sk06_french_douaumont_fort_ne` TRENCH: short French line north-east of the fort
- `sk06_french_douaumont_fort_east` TRENCH: French line east of Fort Douaumont, a hook open to the south-east
- `sk06_french_fort_n_a` TRENCH: short French line north of the fort with a cross mark
- `sk06_french_fort_n_b` TRENCH: short French line north-east of the fort

**Works drawn in plan** (`position`, with the printed name):

- `sk06_work_fort_douaumont` FORT: Fort Douaumont at 49.21703, 5.43889 (a blue line is drawn round its south and west faces)
- `sk06_work_fort_vaux` FORT: Fort Vaux at 49.20045, 5.47114
- `sk06_work_zw_thiaumont` STRONGPOINT: Z.W. Thiaumont at 49.20666, 5.41934
- `sk06_work_zw_froide_terre` STRONGPOINT: Z.W. Froide Terre at 49.19825, 5.4041
- `sk06_work_zw_bezonvaux` STRONGPOINT: Z.W. Bezonvaux at 49.2292, 5.4697
- `sk06_work_zw_hardaumont` STRONGPOINT: Z.W. Hardaumont at 49.21621, 5.471
- `sk06_work_hardaumont_a` STRONGPOINT: unlettered at 49.2209, 5.46444 (in the Wald von Hardaumont, north of the name Hardaumont)
- `sk06_work_hardaumont_b` STRONGPOINT: unlettered at 49.21715, 5.46209 (above the name Hardaumont, west one of two)
- `sk06_work_hardaumont_c` STRONGPOINT: unlettered at 49.21679, 5.46622 (above the name Hardaumont, east one of two)
- `sk06_work_hohe_battr` BATTERY: Hohe Battr. at 49.19594, 5.47667 (on the Damloup-Rücken at the sheet's foot; partly cut by the frame)
- `sk06_work_fort_vacherauville` FORT: Fort Vacherauville at 49.20413, 5.34167 (left bank)
- `sk06_work_fort_belle_epine` FORT: Fort Belle Epine at 49.19946, 5.33031 (left bank)
- `sk06_work_zw_charny` STRONGPOINT: Z.W. Charny at 49.20026, 5.35356 (left bank)
- `sk06_work_fort_marre` FORT: Fort Marre at 49.19551, 5.31506 (left bank; cut by the frame)

### Skizze 7: lines by id

**German starting position** (Ausgangsstellung am 26. Februar 1916; kind TRENCH in the sense of 'the line held the evening before'), one id per printed bar, west to east; the gaps between bars are printed gaps:

- `sk07_german_start_26feb_01` (5 pts): at Brabant, lettered I.; north of the ground asked for
- `sk07_german_start_26feb_02` (5 pts): round the west of Samogneux
- `sk07_german_start_26feb_03` (2 pts): short piece on the Meuse road south of Samogneux
- `sk07_german_start_26feb_04` (6 pts): lettered R.13, II.; printed over the name Alte Côtelettes Mühle
- `sk07_german_start_26feb_05` (6 pts): lettered III.
- `sk07_german_start_26feb_06` (11 pts): lettered 87, I., II. and III./80; along the Pfeffer-Rücken (Côte du Poivre)
- `sk07_german_start_26feb_07` (6 pts): lettered 117, II., III.; round the south of Louvemont village
- `sk07_german_start_26feb_08` (2 pts)
- `sk07_german_start_26feb_09` (2 pts): lettered III., 115
- `sk07_german_start_26feb_10` (5 pts): lettered I.; west of Höhe 378
- `sk07_german_start_26feb_11` (9 pts): lettered 8 and 52; through the Chauffour wood to north of Douaumont village
- `sk07_german_start_26feb_12` (2 pts): lettered I. (52)
- `sk07_german_start_26feb_13` (4 pts): the hatched blue line printed round the east, south and south-west faces of Fort Douaumont
- `sk07_german_start_26feb_14` (3 pts): lettered 24, III.
- `sk07_german_start_26feb_15` (6 pts): lettered 20, I., III.
- `sk07_german_start_26feb_16` (5 pts): lettered II., 155, I.
- `sk07_german_start_26feb_17` (7 pts): lettered III., R.98, 1/2 II.; north of Z.W. Bezonvaux
- `sk07_german_start_26feb_18` (5 pts): lettered R.19; in the Woëvre at the sheet's east edge

**French lines** (red; no legend entry):

- `sk07_french_talou_1` TRENCH: short French line on the west of the Côte de Talou
- `sk07_french_talou_2` TRENCH: short French line, Côte de Talou
- `sk07_french_talou_3` TRENCH: short French line, Côte de Talou
- `sk07_french_talou_4` TRENCH: French line on the north side of the Côte de Talou
- `sk07_french_talou_east` TRENCH: short French line east of the Meuse road below the Talou (a spot height is printed on it)
- `sk07_french_west_ost_1` TRENCH: French line from north of Bras along the West-Ost-Schlucht (crossed by a boundary line at x=923; the red numbers 606 and 607 are printed north of it)
- `sk07_french_west_ost_2` TRENCH: short French line in the West-Ost-Schlucht (an angular red mark printed between this and the line west of it is not traced)
- `sk07_french_quarry_arc` TRENCH: French arc round the north of the hatched block south of Haudromont Fme
- `sk07_french_albain_arc` TRENCH: French arc at the mouth of the Albain-Schlucht
- `sk07_french_albain_259` TRENCH: short French arc at point 259 (under the plain blue line)
- `sk07_french_douaumont_village_w` TRENCH: French line from the Albain wood to the north-west corner of Douaumont village (the red number 613 and two blue arrows are printed over its east end)
- `sk07_french_douaumont_village_n` TRENCH: French line along the north of Douaumont village and down its east side
- `sk07_french_froideterre_line` TRENCH: French line from the sheet's foot west of Z.W. Froide Terre along the north slope of the Froide-Terre-Rücken by Thiaumont Fme to the west side of Douaumont village
- `sk07_french_bras_road_1` TRENCH: French line printed in dashes along the Bras to Thiaumont road (dash 1) (four separate dashes; the dashed style is not explained on the sheet)
- `sk07_french_bras_road_2` TRENCH: dash 2
- `sk07_french_bras_road_3` TRENCH: dash 3
- `sk07_french_bras_road_4` TRENCH: dash 4
- `sk07_french_hardaumont_w` TRENCH: short French line west of the Hardaumont wood
- `sk07_french_caillette` TRENCH: French line from south of Fort Douaumont through the Caillette wood to the Kolben-Wald (the red numbers 737 to 741 beside it are not explained on the sheet)
- `sk07_french_caillette_branch` TRENCH: branch of that line running south-west
- `sk07_french_pfeifenkopf` TRENCH: French line at the Pfeifenkopf, south-east of Z.W. Hardaumont
- `sk07_french_pfeifenkopf_w` TRENCH: short French line west of the Pfeifenkopf (printed double)
- `sk07_french_fumin_a` TRENCH: French line west of Vaux village at the Fumin
- `sk07_french_vaux_south` TRENCH: French line south of Vaux village to north of Fort Vaux
- `sk07_french_fort_vaux_west` TRENCH: French line round the west of Fort Vaux
- `sk07_french_fort_vaux_east` TRENCH: French line round the east and south of Fort Vaux
- `sk07_french_weinberg` TRENCH: French line on the Weinberg-Höhe
- `sk07_french_damloup` TRENCH: French line round the north of Damloup village
- `sk07_french_damloup_ruecken` TRENCH: French line along the Damloup-Rücken (printed in dashes)

**Works drawn in plan** (`position`, with the printed name):

- `sk07_work_fort_douaumont` FORT: Fort Douaumont at 49.217, 5.43884 (the hatched blue line of the German starting position is drawn round it; 'II.' is printed on it)
- `sk07_work_fort_vaux` FORT: Fort Vaux at 49.20044, 5.47108
- `sk07_work_zw_thiaumont` STRONGPOINT: Z.W. Thiaumont at 49.20663, 5.41917
- `sk07_work_zw_froide_terre` STRONGPOINT: Z.W. Froide Terre at 49.19826, 5.40398
- `sk07_work_zw_bezonvaux` STRONGPOINT: Z.W. Bezonvaux at 49.22909, 5.46965
- `sk07_work_zw_hardaumont` STRONGPOINT: Z.W. Hardaumont at 49.21619, 5.47075
- `sk07_work_hardaumont_a` STRONGPOINT: unlettered at 49.22088, 5.46447 (open ring, in the Wald von Hardaumont)
- `sk07_work_hardaumont_b` STRONGPOINT: unlettered at 49.21705, 5.46203 (above the name Hardaumont, west one of two; the red number 645 beside it)
- `sk07_work_hardaumont_c` STRONGPOINT: unlettered at 49.21682, 5.46622 (above the name Hardaumont, east one of two)
- `sk07_work_hardaumont_w_ring` STRONGPOINT: unlettered at 49.22276, 5.45068 (open ring on the west edge of the Hardaumont wood, on the German line)
- `sk07_work_hohe_battr` BATTERY: Hohe Battr. at 49.19584, 5.47667 (partly cut by the frame)
- `sk07_work_fort_vacherauville` FORT: Fort Vacherauville at 49.20416, 5.34175 (left bank)
- `sk07_work_fort_belle_epine` FORT: Fort Belle Epine at 49.19968, 5.33022 (left bank)
- `sk07_work_zw_charny` STRONGPOINT: Z.W. Charny at 49.20018, 5.35332 (left bank)
- `sk07_work_fort_marre` FORT: Fort Marre at 49.19583, 5.31489 (left bank)

### Skizze 5: lines by id

**German starting position** (Ausgangsstellung am 24. Februar 1916; kind TRENCH in the sense of 'the line held the evening before'), one id per printed bar, west to east; the gaps between bars are printed gaps:

- `sk05_german_start_24feb_01` (3 pts): lettered I. (77.Br.); north of Samogneux
- `sk05_german_start_24feb_02` (3 pts): lettered 37, III.; printed thick along the west side of Samogneux
- `sk05_german_start_24feb_03` (5 pts): lettered v. Stotzingen, III./155, R.Jg.5
- `sk05_german_start_24feb_04` (6 pts): lettered R.Jg.7
- `sk05_german_start_24feb_05` (4 pts): lettered II./R.39
- `sk05_german_start_24feb_06` (5 pts): lettered 80, I., II.
- `sk05_german_start_24feb_07` (2 pts): lettered I., II. (81)
- `sk05_german_start_24feb_08` (4 pts): lettered III./81
- `sk05_german_start_24feb_09` (4 pts): lettered II.
- `sk05_german_start_24feb_10` (4 pts): lettered 87, III.; north of the Wäldchen west of Beaumont
- `sk05_german_start_24feb_11` (2 pts): lettered 117, III.; north of Beaumont
- `sk05_german_start_24feb_12` (4 pts): lettered II. (117)
- `sk05_german_start_24feb_13` (17 pts): lettered 116, I., III., 8, I., 12; an S-shaped loop round la Wavrille; hatching not clear on its last (north-east) limb
- `sk05_german_start_24feb_14` (2 pts): lettered I.
- `sk05_german_start_24feb_15` (2 pts)
- `sk05_german_start_24feb_16` (2 pts): lettered Jg.3
- `sk05_german_start_24feb_17` (3 pts): lettered II./24
- `sk05_german_start_24feb_18` (5 pts): lettered 64, I., III.; south edge of the Herbebois
- `sk05_german_start_24feb_19` (4 pts): lettered I./R.98

**French lines** (red; no legend entry):

- `sk05_french_samogneux` STRONGPOINT: French work at the east end of Samogneux
- `sk05_french_second_pos_1` TRENCH: French second position east of Samogneux, printed as separate bars (bar 1) (the broken print is as on the sheet; its style is not explained)
- `sk05_french_second_pos_2` TRENCH: bar 2
- `sk05_french_second_pos_3` TRENCH: bar 3
- `sk05_french_344_south_work` STRONGPOINT: French work drawn as an open loop on the slope south of hill 344 (a red cross mark is printed inside it; the same work as sk06_french_344_south_work)
- `sk05_french_344_south_a` TRENCH: French line on the south slope of hill 344
- `sk05_french_344_south_b` TRENCH: French line on the south slope of hill 344
- `sk05_french_344_east_arc` TRENCH: French line drawn as an arc round the east of hill 344 (a plain blue bar is printed across it)
- `sk05_french_talou` TRENCH: French line along the Côte de Talou (printed under the name Côte de Talou; only its east part is on the sheet's lower edge)
- `sk05_french_poivre` TRENCH: French line along the Pfeffer-Rücken (Côte du Poivre) (runs off the sheet's foot to the south-west)
- `sk05_french_louvemont` TRENCH: French line round the west, north and east of Louvemont village
- `sk05_french_378` TRENCH: French line round the north and west of Höhe 378 (the west face is printed double)
- `sk05_french_378_east` TRENCH: French line running south from the east end of the Höhe 378 line
- `sk05_french_caurieres_n` TRENCH: French line north of the Caurières wood
- `sk05_french_caurieres` TRENCH: French line across the Caurières wood
- `sk05_french_caurieres_e` TRENCH: short French line east of the Caurières wood
- `sk05_french_herbebois_bezonvaux` TRENCH: French line from the south edge of the Herbebois by the east of the Chaume wood and the Vaux-Kreuz to Bezonvaux, round the east of the village and on to Z.W. Bezonvaux

**Works drawn in plan** (`position`, with the printed name):

- `sk05_work_zw_bezonvaux` STRONGPOINT: Z.W. Bezonvaux at 49.22912, 5.46966

**Under `unexplained`, not in `lines`** (no legend, no claim; for comparison only): `sk05_blue_bar_01`, `sk05_blue_bar_02`, `sk05_blue_bar_03`, `sk05_blue_bar_04`, `sk05_blue_bar_05`, `sk05_blue_bar_06`, `sk05_blue_bar_07`, `sk05_blue_bar_08`, `sk05_blue_bar_09`, `sk05_blue_bar_10`, `sk05_blue_bar_11`, `sk05_blue_bar_12`, `sk05_blue_bar_13`, `sk05_blue_bar_14`, `sk05_blue_bar_15`, `sk05_blue_bar_16`, `sk05_blue_bar_17`, `sk05_blue_bar_18`, `sk05_blue_bar_19`, `sk05_blue_bar_20`, `sk05_blue_bar_21`, `sk05_blue_bar_22`, `sk05_blue_bar_23`, `sk05_blue_bar_24`, `sk05_blue_bar_25`, `sk05_blue_dots_01`, `sk05_blue_dots_02`, `sk05_blue_dots_03`, `sk05_blue_dots_04`.

### The line of the evening of 24 February: Skizze 6 against Skizze 5

Skizze 6's starting position (`sk06_german_start_25feb_01` to `_19`) is the legend-backed line and the one to draw.
It runs: Meuse road above the old Côtelettes mill (hooked back north), the 344 hill top, north of Mormont Fme, the
Louvemont-Fosses wood (117th and 116th, with a hook open to the north), Chambrettes Fme, point 353, north of the
Hermitage and la Vauche, the Brûle ravine, then north-east across the Ornes to Bezonvaux road to the Orne mill east
of Ornes. Fort Douaumont is 1.9 km south of its nearest point.

Skizze 5 has no legend entry for the line reached on the 24th. It prints plain blue bars and four rows of blue dots at
the heads of that day's arrows. Traced (under `unexplained`) and compared with Skizze 6's line:

- over the whole line the two are a mean 170 m apart, median 130 m, 90 per cent within 380 m;
- they coincide (within 15 to 70 m) on the 344 hill top (`_03`), north of Mormont (`_04`), in the west of the Fosses
  wood (`_07`, `_08`), north of the Hermitage and la Vauche (`_13`, `_14`, `_16`, `_17`), and at the Côtelettes mill,
  where Skizze 6's line (`_01`) follows Skizze 5's row of dots, not its bars (the bars there are 380 m further north);
- where they differ, Skizze 6's line lies further SOUTH (further forward): about 150 m at v. Stotzingen's detachment
  (`_02`), 250 m at II./117 (`_05`), 190 m at the 116th's hook (`_09`), 110 to 125 m at Chambrettes and point 353
  (`_10` to `_12`), 100 m at `_15`;
- the east end disagrees most (`_19`, mean 350 m, up to 680 m): Skizze 5 prints one bar in the Chaume wood and one
  round the south and east of Ornes with nothing between; Skizze 6 draws one continuous line from the Brûle ravine to
  the Orne mill, passing south-east of Ornes.

So the two sheets agree on the shape and on most of the centre and disagree by 100 to 250 m in a forward sense in
five sectors, which is what a line taken later in the night would do; the sheets do not say that. Use Skizze 6.

### French lines: how the sheets differ from one another

The same French position is not drawn the same on consecutive sheets (each sheet shows what mattered that day), and
each is traced as printed: the Côte de Talou line agrees between Skizze 5 and 6 (16 m); the Poivre line of Skizze 5
runs about 100 m off Skizze 6's and continues north-east where Skizze 6 prints separate short works; Skizze 5's line
round Höhe 378 has no counterpart on Skizze 6 (the nearest red there is 170 to 360 m away). The long French line on
Skizze 7 from the foot of the sheet by Z.W. Froide Terre and Thiaumont Fme to Douaumont village
(`sk07_french_froideterre_line`), the dashes along the Bras road, and the lines round Fort Vaux, Damloup and the
Caillette wood are on Skizze 7 only. Thiaumont and Froide Terre are drawn as single red symbols, with nothing round
them, on Skizze 6.

### Left out, and why

- **South of the sheets**: Souville, Tavannes, Belleville, Saint-Michel are not on any of the three (Skizze 6 and 7
  end at Fleury and Fort Vaux; Skizze 5 at Louvemont and Z.W. Bezonvaux). Skizze 5 shows no fort at all.
- **Unexplained blue on Skizze 6 and 7**: the plain blue bars and curves ahead of the starting position (the day's
  gains, by their look), the blue dots along the Meuse and at Bras and Vacherauville, arrows, boundaries, flags. Not
  traced. On Skizze 5 the bars and dots are traced under `unexplained` for the comparison above only.
- **Red numbers and their small marks** (403 to 753), the red crosses, the mark like 'P.T.' with a small roof south-east
  of the Côtelettes mill (Skizze 6), the angular mark in the West-Ost-Schlucht, the short red strokes with end ticks
  on the Froide-Terre-Rücken, a small arc over 'Stbr.' north of Vaux and one beside 644 (Skizze 7), red arrows: no legend, not traced.
- **Skizze 5, the French second position between hill 344 and Ornes** (Mormont, 511, Beaumont, the Fosses and Chaume
  woods, the works numbered 515 to 544) and the works north-west of 344: a tangle of red works, red numbers, arrows
  and blue bars at 1800 px that could not be read to 3 px; only the three bars east of Samogneux, the arcs on 344's
  south and east and the Mormont-side work are traced. Needs the full scan (4580 px). The same ground was behind the
  German line by the evening of the 24th.
- **Skizze 5, the V.R.K. starting position from Gremilly to the Orne** and **Skizze 6, the thin blue lines lettered
  R.19 and R.6 near Dieppe** (hatching not clear) and the French lines at Maucourt: north-east of the ground asked for.
- **Left bank**: the red works at Regnéville, hill 265, Marre and Charny are not traced; the left-bank forts on
  Skizze 6 and 7 are given as positions only.
- Three short hooks on the west end of `sk06_french_bras_north`; the cross bar of `sk06_french_chauffour_ticked` is in its note.
- Line styles kept in `note`, not interpreted: dashed red (`sk06_french_hassoule_dashed`, `sk07_french_bras_road_*`,
  `sk07_french_damloup_ruecken`, `sk05_french_second_pos_*`), red with cross ticks (`sk06_french_chauffour_ticked`),
  thin red (`sk06_french_louvemont_arc`).

Checked by overlay (`mapcrop --overlay`) over every traced stretch at 3.3x to 3.5x; re-read where more than about
3 px off. Hindsight throughout: a 1936 German compilation; no French source stands behind any French line here.


## East bank: Skizzen 11, 8 and 10 of Der Weltkrieg Band 10 (tracer: east bank, 2026-11-20)

All three are 1936 compilations (timeframe HINDSIGHT). Pixels are of the 1800 px files in `works/maps/`.
Coordinates: `lon = lon[0]*x + lon[1]*y + lon[2]`, `lat = lat[0]*x + lat[1]*y + lat[2]` (the form is repeated in
each file's `sheet.georeference`). Checked: the traced fort symbols of Skizze 11 come out 33 to 97 m from the
OSM forts (Thiaumont 33, Souville 53, Douaumont 74, Vaux 97).

### Skizze 11, "Verdun-Ost. Der Angriff vom 16. April bis 27. Mai." 1:40,000
`traces/weltkrieg10-skizze11-ost-16apr-27may.json`, `.claims.json`; `georeference/weltkrieg10-skizze11-ost-16apr-27may.json`

- **Fit**: 11 points (8 forts and ouvrages, Dieppe church, Sainte-Fine chapel, Croix de Vaux), RMS 72 m, worst
  152 m (Dieppe); 4 hold-outs RMS 124 m (Ornes 38, Batterie de Damloup 58, Douaumont village church 110,
  Bezonvaux 212). 6.4 m to a pixel; the scale bar agrees. The band that matters (Poivre, Thiaumont, Douaumont,
  Caillette, Vaux) fits to 20 to 80 m; the north-east corner (Bezonvaux, Dieppe) runs 150 to 200 m off. Six
  candidate points are listed as dropped with the reason (commune points of destroyed villages, field-name labels).
- **Damloup**: the sheet draws the village about 400 m west of today's church while the forts either side fit.
  Why is not established. Lines round Damloup carry that doubt.
- **Red lines have no legend entry on this sheet.** They are given as FRENCH on Karte 3's colour convention and
  their position south of the starting line; each such line says so in `legend`.
- German, legend "Ausgangsstellung am 16. April 1916." (blue, hatched), nine stretches, west to east:
  `sk11_german_start_16apr_poivre` (west edge to the saddle east of the Kl. Pfeffer-Rücken),
  `…_haudromont` (north of the quarry), `…_douaumont_caillette` (Albain wood, west and south of Douaumont village,
  south of the fort, north of the Caillette wood), `…_hardaumont`, `…_vaux_north`, `…_vaux_woevre` (west and
  south of Vaux village, north of Fort Vaux, east past Damloup to x=1597), `…_vaux_spur` (towards Fort Vaux),
  `…_feuilla_north`, `…_feuilla_south` (detached stretches in the Woëvre).
- German, no legend entry: `sk11_german_line_17apr_albain`, the dashed line lettered "17.4." from the
  West-Ost-Schlucht up the Albain ravine to Douaumont village. Read as the line held on the evening of 17 April
  by analogy with the other Skizzen; flagged in its `legend` and `note`. After both briefings' dates.
- French (red), sixteen lines: `sk11_french_front_poivre` (front line, west edge to the Haudromont quarry),
  `sk11_french_front_thiaumont_caillette_vaux` (front line, Thiaumont farm, below Fort Douaumont, Caillette wood,
  head of the Vaux-Grund, west end of Vaux village), `sk11_french_front_fort_vaux` (to the fort's north-west
  corner); behind them `sk11_french_poivre_bras`, `sk11_french_bras_westost`, `sk11_french_thiaumont_ridge`,
  `sk11_french_albain_spur`, `sk11_french_douaumont_village_south`, `sk11_french_thiaumont_farm_north`,
  `…_farm_link_west`, `…_farm_link_east`, `sk11_french_fumin_line`, `sk11_french_fort_vaux_damloup_battery`,
  `sk11_french_damloup_ridge`, `sk11_french_damloup_eix`, `sk11_french_tavannes_brook`, `sk11_french_eix`.
- Positions (`position`, printed name): Fort Douaumont (outline, German side), Fort Vaux, Fort Souville, Fort
  Tavannes, Fort Belleville, Z.W. Thiaumont, Z.W. Froide Terre, Z.W. Laufée, Z.W. Hardaumont, Z.W. Bezonvaux,
  "Hohe Battr."; from the legend "P. = Panzerturm" one turret east of Fort Douaumont and "J. = Inf. Räume" five
  shelter squares (read to about 4 px).
- **Gaps and things left off**: the hatched line is broken at the row of blue crosses on the Poivre ridge
  (x 433 to 462), at the Albain wood lettering (x 622 to 648), at the Kasematten-Schlucht (x 1107) and twice
  north-west of Vaux; whether `…_vaux_north` joins `…_vaux_woevre` is not clear in the print. The French front
  ends at x=1172 and resumes at a red ring 17 px on. Not traced because the sheet does not explain them: the
  blue crosses, thin unhatched blue lines (Poivre west end, east of Douaumont village), a small blue box south of
  Vaux, dashed blue round the Haudromont quarry (no date), red arcs lettered a to d and the red figures 746 and
  757, a T-shaped spur east of Fort Vaux, the two work outlines under the word "Hardaumont". Not traced because
  it cannot be told from the boundary lines at 1800 px: the lines lettered "7.5.". Division and corps
  boundaries (dash-dot, ticked) are not lines of position and are left off.
- Checks: the starting line passes south of Fort Douaumont and north of Fort Vaux; the French front passes 350 m
  from Fort Douaumont at its nearest. Overlays were looked at stretch by stretch; four stretches were re-read
  (Caillette, Poivre to Bras, Damloup to Eix, Tavannes brook).

### Skizze 8, "Verdun-Ost. Der Angriff des V. R. K. u. XV. A. K. vom 25. Februar bis 10. März." 1:80,000
`traces/weltkrieg10-skizze08-ost-25feb-10mar.json`, `.claims.json`; `georeference/weltkrieg10-skizze08-ost-25feb-10mar.json`

- **Fit**: 16 village churches over the whole sheet, RMS 113 m, worst 185 m; 5 hold-outs RMS 175 m (Gincrey 15,
  Étain 22, and three villages hard to tell from the hachures, 200 to 300 m). 16.8 m to a pixel. Inside the
  200 m limit but coarse: a traced point is good to about 100 to 150 m. At the west edge, where the tracing is,
  the OSM Fort de Vaux, Vaux brook and Étain railway fall on the printed ones to about 5 px (85 m).
- Traced only in the west of the sheet (x under about 600 px: Douaumont, Bezonvaux, Vaux, Damloup, Dieppe, Eix).
- "Ausgangsstellung am 25.2.16 morgens." (solid): `sk08_german_start_25feb_ornes`,
  `sk08_german_start_25feb_ornes_maucourt`, `sk08_german_start_25feb_r98`.
- "Erreichte Linie bis Mitternacht 25/26.2." (dashed; the line held at that hour): `sk08_german_reached_25feb_douaumont`
  (round the north and west of Douaumont), `…_25feb_douaumont_bezonvaux` (the flank back towards Bezonvaux),
  `…_25feb_dieppe_north`, `…_25feb_dieppe`.
- "… 26/27.2." (circles): `sk08_german_reached_26feb` (south-east of Fort Douaumont, foot of Hardaumont, Dieppe,
  then towards Abaucourt).
- "… 27/28.2." (crosses): `sk08_german_reached_27feb_hardaumont`, `sk08_german_reached_27feb_woevre`.
- "… am 10.3. abends." (dashes and crosses): `sk08_german_reached_10mar_douaumont` (west and south of the fort to
  the Caillette wood), `sk08_german_reached_10mar_vaux` (Hardaumont slope, past the west end of Vaux village to
  just north-west of Fort Vaux, east along the French line to north of Damloup, south to the Étain road).
- Red, **no legend entry and no date**: `sk08_french_line` (`date` null), south of Fort Douaumont, Caillette,
  Vaux, Fort Vaux, north of Damloup, Eix. It lies just in front of the 10 March line.
- Left off: everything east of about x=600 (the Woëvre to Étain and Buzy), regiment numbers, boundaries, the
  blue march arrow, a dark upright bar at x=211 (unexplained), a detached row of three crosses near Eix. Forts
  and works are not given as positions from this sheet: they are part of the hachured base and cannot be read
  to better than about 8 px.

### Skizze 10, "Verdun-Ost. Kräfteverteilung der Angriffstruppen zwischen der Maas und Damloup vom 2. März bis 15. April." about 1:100,000
`traces/weltkrieg10-skizze10-ost-kraefte-2mar-15apr.json`, `.claims.json`; `georeference/weltkrieg10-skizze10-ost-kraefte-2mar-15apr.panel1.json` to `.panel4.json`

- **Fit (panel 25.3.-15.4.)**: 20 village and fort symbols, RMS 106 m, worst 176 m; 5 hold-outs RMS 157 m. 23.8 m
  to a pixel. The other three panels are the same outline base: each is placed by a shift of panel 4 measured on
  seven symbols common to both, which agree to within 2 px (about 50 m); their georeference files are derived
  from panel 4's and say so. So all four panels pass the 200 m limit and were traced.
- **What it is worth**: a sketch of sectors with no legend; the front is one generalised stroke about 70 m wide
  standing for a period of days or weeks. Use it for which side of a village or fort the line ran, not as a
  trench. Each line's `legend` says there is none and `panel` gives the heading.
- Panel "2.3.": `sk10_p1_front_2mar_poivre_douaumont`, `sk10_p1_front_2mar_douaumont_dieppe`,
  `sk10_p1_front_2mar_damloup_east`, `sk10_p1_front_2mar_moranville`.
- Panel "8.-10.3.": `sk10_p2_front_8_10mar_poivre`, `sk10_p2_front_8_10mar_westost_douaumont_vaux`,
  `sk10_p2_front_8_10mar_hardaumont_dieppe`, `sk10_p2_front_8_10mar_damloup_east`.
- Panel "11.-19.3.": `sk10_p3_front_11_19mar_poivre_douaumont`, `sk10_p3_front_11_19mar_douaumont_vaux_damloup`,
  `sk10_p3_front_11_19mar_moranville`.
- Panel "25.3.-15.4.": `sk10_p4_front_25mar_15apr_poivre` (printed as long dashes),
  `sk10_p4_front_25mar_15apr_douaumont_vaux`, `sk10_p4_front_25mar_15apr_damloup_north`,
  `sk10_p4_front_25mar_15apr_moranville`. `date` on these is the last day of the panel's period.
- Left off: the line west of Vacherauville (Côte de Talou, Champneuville, Champ, Brabant to Samogneux), hooks at
  Vacherauville and le Feuilla, sector boundaries, unit numbers; in the panel 8.-10.3. the heavy dashed lines
  and arrows round the east of Vaux village, Fort Vaux and the Weinberg, which nothing on the sheet explains;
  dashed loops at Douaumont village and the Caillette wood in the panel 2.3.; a second thin stroke south-west of
  Vaux in the panel 25.3.-15.4. No French works are on this sheet.

### For the two briefings
- German, 29 February 1916: Skizze 8 gives the lines of 25, 26 and 27 February and of 10 March on the
  Douaumont to Damloup ground; Skizze 10's panel "2.3." is the nearest whole east-bank line (Meuse to Dieppe).
  The Poivre and Douaumont front of 26 February onwards is on Skizzen 6 and 7, not mine.
- French, 12 April 1916: Skizze 11 is dated 16 April, four days late, and is the only one of the three with
  French trenches; Skizze 10's panel "25.3.-15.4." covers 12 April but as a sketch. Where the two differ by
  more than about 150 m the difference is within the sketch's error, not evidence of movement.

## Left bank: Skizze 15 (6 to 30 March) and Skizze 16 (April)

Tracer: west-bank pass. Files: `weltkrieg10-skizze15-west-6-30mar.json` / `.claims.json`,
`weltkrieg10-skizze16-west-april.json` / `.claims.json`; control points in `../georeference/` under the same names.
Coefficients are [x coefficient, y coefficient, constant]: lon = lon[0]·x + lon[1]·y + lon[2], likewise lat (the
formula is also in each file's `sheet.georeference.form`). Checked: Malancourt church at pixel 395,444 of Skizze 15
comes out at 49.24109, 5.18197 (OSM 49.24096, 5.18241).

**Method.** Red and blue ink were separated by colour from the 1800 px images, thinned to a one-pixel skeleton and
the lines followed along that skeleton between waypoints read by eye, so a trace sits on the middle of the printed
line (checked by overlay, within about 2 px). Where the ink was too thin, dotted or overprinted for that, the points
were read by eye: every such stretch is named in the line's `note`. A hatched starting line is traced along the
middle of its hatched band (about 4 px wide). French lines not named below were chained automatically from the red
skeleton: each ends where the red print ends, meets another red line, or disappears under a blue line or lettering,
and nothing was joined across a gap of more than 7 px. Their `means` is generated from the nearest printed names
("from about 350 m west of Haucourt to ..."), measured with the fit.

**Only the 1800 px copies were used.** A scripted request for a larger rendition got the archive's bot check and was
not pursued. Three things suffer and are flagged in the files: on Skizze 15 the 22 March line (dash and dot against
long dashes) and the short 10 March line; on Skizze 16 the 6 and 7 April lines, which could not be told apart.

### Skizze 15, "Verdun-West. Die Kämpfe vom 6. bis 30. März." (1:40,000)
- **Fit**: 15 points (four fort symbols, churches of Malancourt, Esnes, Montzéville, Chattancourt, Marre and
  Avocourt, village centres), RMS 57 m, worst 121 m (Chattancourt church); 5 hold-outs RMS 57 m (Fort Bourrus,
  Regnéville, Brabant, the Malancourt to Haucourt bridge, Höhe 304). 10.2 m to a pixel. Dropped, with reasons in the
  file: the modern Béthincourt church and Forges (both villages rebuilt off their old sites, 600 m and more from
  the blocks on the sheet), Cumières and Champ. So the middle of the sheet (Béthincourt, Forges brook, Toter Mann)
  has no control point of its own and rests on the points round it.
- **Two legends.** A vertical blue line at x about 612 divides the sheet. West of it the left legend applies
  (second attack: "Ausgangslage am 20. März", lines reached 20, 22, 28, 30); east of it the right legend (first
  attack: "Ausgangslage am 6. März", lines reached 6, 7, 8, 10, 14). The hatched starting line is one continuous
  line across both halves and is cut at the divider.
- German lines (all `kind` TRENCH; a "reached" line is the line held that evening):
  `sk15_german_start_6mar` (divider to the Meuse valley north of Forges: the line that matters for 29 February),
  `sk15_german_start_20mar` (west edge of the sheet to the divider),
  `sk15_german_reached_6mar`, `sk15_german_reached_7mar`, `sk15_german_reached_8mar` (ends north-west of the
  Raben-Wald where the dots merge with other lines), `sk15_german_reached_10mar` (short, round the west and south
  of the Raben-Wald; uncertain), `sk15_german_reached_14mar`,
  `sk15_german_reached_20mar`, `sk15_german_reached_22mar_a` and `_b` (two pieces; style uncertain),
  `sk15_german_reached_28mar` (read by eye along the dots), `sk15_german_reached_30mar`.
- French lines (red; the sheet's legends do not explain red, Karte 3 of the volume does; no date on the sheet, so
  `date` is null): `sk15_french_first_position_malancourt_bethincourt` (works north-west of Malancourt, past
  "Wasserstelle", north of Béthincourt, along the north side of the Forges brook; ends 1.7 km west of Forges where
  the red print stops in the marsh), `sk15_french_first_position_forges` (west of Forges, round the village, to the
  railway), `sk15_french_cote_de_l_oie` (north of the Raben-Wald along the Gänserücken past the height 265 to
  Regnéville), and `sk15_french_01` to `sk15_french_65`: the three lines through the Malancourt wood, the works
  between Malancourt, Haucourt and the Termiten-Hügel, the second line south of the brook from Haucourt by
  Béthincourt to Toter Mann with its cross-links, the Toter Mann and Caurettes lines, the Raben-Wald arc.
- Works as positions: `sk15_french_work_29` ("Wasserstelle", closed outline), `sk15_french_work_spinne`
  ("Spinne"), four unnamed closed outlines (`sk15_french_work_26`, `_27`, `_28`, `_42`),
  `sk15_name_termiten_huegel` (the lettering only: no single closed work is printed for that name),
  and the Marre ridge: `sk15_fort_vacherauville`, `sk15_fort_belle_epine`, `sk15_fort_marre`, `sk15_fort_bourrus`,
  `sk15_work_charny`.
- **Gaps and things left off**: the first position is not printed between x 967 and 1047 (the brook's marsh west
  of Forges) and is two lines for that reason; the first-position trace is carried straight under the blue
  overprint at four crossings (listed in its note). Not traced because nothing explains them: the red arrow
  lettered "29.3." at the south-east corner of the Avocourt wood, the small paired blue marks along the wood's south
  edge, the orange hooks south of Toter Mann, the red marks inside Béthincourt village, the thin blue outline with
  arrows south-west of Toter Mann, "Feldwachen" and its dashes, the blue arrows dated "9.3.". Not traced because
  they are boundaries between formations: the thin dash-and-dot lines (one lettered "ab 13.3."). Not traced
  because off the left bank: the hatched German positions at Brabant, Samogneux, Champneuville, Champ, the Côte de
  Talou and Vacherauville. Red pieces under 120 m were dropped.

### Skizze 16, "Verdun-West. Die Kämpfe im April." (1:40,000)
- **Fit**: 8 points (churches of Malancourt, Esnes, Montzéville, Chattancourt and Marre, the Chattancourt
  crossroads, Cuisy, Fort Bourrus), RMS 55 m, worst 90 m; 3 hold-outs RMS 50 m (the Malancourt to Haucourt bridge,
  Höhe 304, a street junction in Montzéville). 6.8 m to a pixel. **Eleven points, not twelve**: the gazetteer has
  nothing else certain on this sheet (Béthincourt and Cumières are rebuilt or lost; Avocourt is off the sheet), and
  the north-east quarter (Forges brook, Raben-Wald) has no control point.
- German lines: `sk16_german_start_4apr` (whole sheet, west edge to the railway north of Cumières; read by eye
  along the cross-hatched Toter Mann area, x 1075 to 1322), `sk16_german_reached_5apr` (Haucourt),
  `sk16_german_reached_9_11apr_west` and `_east` (the line that matters for 12 April: from Haucourt south of
  "Bärentatze" to the Béthincourt to Esnes road, then round a re-entrant east to the starting line 800 m
  north-west of Toter Mann; the sheet gives one line for the three days and `date` is 11 April),
  `sk16_german_reached_6_or_7apr_a` and `_b` (two short pieces south and south-east of Béthincourt, `date` null).
  East of the 9 to 11 April line's end the front on 12 April is the 4 April starting line itself, as far as the
  sheet shows.
- French lines: `sk16_french_01` to `sk16_french_80`, the system in depth: the Béthincourt salient north of the
  9 to 11 April line, Höhe 304 and the Camard-Wald, the lines south of Toter Mann and the Caurettes height to
  Cumières, the lines north of Esnes and Chattancourt towards Marre, and the rear line through the Avocourt wood,
  the Eulen-Wald and the Bourrus-Wald to Fort Bourrus. `date` null, as on Skizze 15.
- Works as positions: `sk16_french_work_23` ("Wasserstelle"), `sk16_french_work_baerentatze`,
  `sk16_french_work_wiesenburg`, `sk16_french_work_spinne` (these three by eye: their outlines are open in the
  trace), `sk16_french_work_18` (unnamed, east of Haucourt), `sk16_name_termiten_huegel` (lettering only),
  `sk16_fort_bourrus`.
- **Gaps and things left off**: the full lines of 6 and 7 April; the red French line under the blue cross-hatching
  on Toter Mann (hidden, not traced: the red traces stop at the edge of the hatching); the second starting
  position of 21 April (hatched with crosses), the line of 22 April, and the cross-hatched "Ende April am Toten
  Mann verlorengegangener Raum" (after both briefings); the dashed line lettered "1.4. morgens"; formation
  boundaries ("ab 3.4.", "ab 6.4.", "ab 11.4.", "ab 15.4.") and the troop distribution strip along the top. A few
  short red strokes beside lettering were lost with it (north of the name "Béthincourt"). Red pieces under
  110 m were dropped.

### For the two briefings (left bank)
- German, 29 February 1916: `sk15_german_start_6mar` and `sk15_german_start_20mar` together are the VI Reserve
  Corps' line as the sheet draws it for March; the sheet says it of 6 and 20 March, not of 29 February, and a
  briefing needs a text claim that the line had not moved. The French first position is
  `sk15_french_first_position_malancourt_bethincourt` plus `sk15_french_first_position_forges`, with
  `sk15_french_cote_de_l_oie` behind its right. All French lines are a German compilation of 1936.
- French, 12 April 1916: the German front is `sk16_german_start_4apr` west of Haucourt and east of Toter Mann's
  north-west shoulder, `sk16_german_reached_5apr` and the two `sk16_german_reached_9_11apr` lines between. The
  French works north of that line (Béthincourt, "Wasserstelle", "Bärentatze", "Wiesenburg") were by then lost;
  the sheet does not say which French line was held on 12 April.

## Skizze 1 and Skizze 3/4: east bank, 21, 22 and 23 February 1916

Three trace files, one per sketch. Skizze 3 and 4 are two panels of one image
(`maps/weltkrieg10-skizze03-04-ost-22-23feb.jpg`); each panel has its own fit and its own files, and
pixels are always those of the whole image. Coordinates: `lon = lon[0]*x + lon[1]*y + lon[2]`, likewise
`lat` (the formula is also in each file's `sheet.georeference`). Check: the Azannes church symbol on
Skizze 1 (x=1421, y=270) comes out at 49.29118, 5.46719 against OSM 49.29103, 5.46708.

| File | Fit points | RMS | Worst | Hold-outs | Hold-out RMS |
|---|---|---|---|---|---|
| `weltkrieg10-skizze01-ost-21feb` | 10 | 45 m | 67 m | 4 | 58 m |
| `weltkrieg10-skizze03-ost-22feb` (Skizze 3, top panel) | 8 | 34 m | 71 m | 1 | 37 m |
| `weltkrieg10-skizze04-ost-23feb` (Skizze 4, bottom panel) | 8 | 34 m | 50 m | 2 | 59 m |

About the fits:
- Control is churches of villages that were rebuilt (Brabant, Flabas, Moirey, Ville, Azannes), the church
  ruin at Ornes (OSM `historic=ruins`), the road junction in Samogneux, the Regnéville crossroads, and a
  road fork and a level crossing north of Azannes. Chapels of destroyed villages (Haumont, Beaumont,
  Louvemont, Bezonvaux) are hold-outs.
- Fewer than the 12 points asked for on the two panels: each covers less ground than Skizze 1 and the
  local gazetteer has no unnamed rural roads to take junctions from. On Skizze 3 the Beaumont chapel is
  in the fit, not held out, because the panel has no other certain point in its southern half
  (Samogneux is cut by the neatline); without it the north to south scale ran 2% long.
- Dropped on Skizze 1, with reasons in the control file: Gremilly (the symbol read is not the church,
  208 m) and Champneuville (the sheet's church and today's church do not agree, 160 m).
- Independent check of the three fits against each other: the German line that did not move (west of the
  Consenvoye wood, and the V. Reserve-Korps front by Gremilly) is traced on all three. Against the Skizze 1
  trace the Skizze 3 traces lie a median 14 m (west) and 39 m (east) away, the Skizze 4 traces 19 m and
  55 m. The three panels are printed from one base plate (common features agree to 1 to 4 px).

How the lines were read: German lines and the French lines of Skizze 1 were followed along the printed
ink between waypoints read off enlarged crops (least-cost path on the colour-separated scan, corner
points kept to about 1.5 px); the French lines of Skizze 3 and 4 were taken from the red colour
separation, thinned to a centre line, and lettering and numbered marks removed by hand. Every line was
looked at on an overlay. The German line is the dark edge of the hatched band.

### `weltkrieg10-skizze01-ost-21feb.json` (56 lines, 1 position)
- `sk01_german_start_21feb`: "Ausgangsstellung am 21. Februar 1916", the German front trench before the
  attack, one line from the west neatline north of Brabant to the east neatline south-east of Gremilly.
- French first position (red; no legend entry on the sheet, meaning from Karte 3's legend):
  `sk01_french_brabant_1..7`, `sk01_french_consenvoye_wood_1..6`, `sk01_french_namenloser_wald`,
  `sk01_french_haumont_wood_1..8` (the trench system in the Bois d'Haumont),
  Bois des Caures: `sk01_french_caures_west_a`, `_west_a2`, `_west_b`, `_west_piece`, `_west_c`,
  `_north_a`, `_north_tip`, `_north_b`, `_north_b_branch`, `_centre_link`, `_centre_work_west`,
  `_centre_work_east`, `_centre_work_cross`, `_centre_sw`, `_c` (the letters a, b, c are the sheet's own;
  the ids say which letter stands beside the line); `sk01_french_ville_wood_1..3`,
  `sk01_french_ville_herbebois_main`, `sk01_french_herbebois_north`, `_inner`, `_east_1`, `_east_2`,
  `sk01_french_cap_bonne_esperance`, `sk01_french_ornes_road`, `sk01_french_ornes_1..7`,
  `sk01_french_ornes_east`.
- Position: `sk01_french_haumont_sternwerk` ("Haumont Sternwerk", placed on the small box above the
  lettering; the sheet does not say whether the name means the box or the whole system).
- Gaps: no French second position on this sheet (Samogneux, Côte 344, Beaumont, Fosses, Bezonvaux carry
  no red). Red under blue is carried through in `sk01_french_ornes_road`; elsewhere a line ends at the
  overprint and a new one starts (`ville_wood_2`/`_3`, `herbebois_north`/`_east_1`). Not traced: four
  short red strokes at x=1063..1090, y=385..400 in the Bois de Ville (cannot be told from the mark
  symbols of the later sketches), a 15 px stroke beside `ville_wood_3` at point 310, and the stroke
  running into the printed letter c at the north tip of the Bois des Caures.

### `weltkrieg10-skizze03-ost-22feb.json` (63 lines, 2 positions)
- "Ausgangsstellung am 22. Februar 1916", the line held on the evening of 21 February, printed as
  separate hatched pieces: `sk03_german_start_22feb_west` (unchanged, ends at the Ormont farm),
  `_haumont_wood_1..4`, `_caures` (unchanged round the wood, then south into the Bois de Ville), `_cap`
  (Bois de Ville to the Herbebois edge; first 60 px printed as dashes), `_east` (unchanged, from the
  hairpin at point 267 to the neatline). Between the Ormont farm and the Bois d'Haumont, and between the
  Herbebois and point 267, the sheet prints no hatched line.
- `sk03_german_kap_stellung`: thin blue line lettered "Kap-Stellung" (named on the sheet, not in the legend).
- French lines in red, in pieces numbered west to east within each area: `sk03_french_brabant_*`,
  `_consenvoye_wood_*`, `_namenloser_wald_*`, `_haumont_village_*`, `_haumont_wood_*`,
  `_south_of_haumont_*`, `_caures_*`, `_ville_wood_*`, `_herbebois_*`, `_beaumont_*`, `_wavrille_*`,
  `_north_of_ornes_*`. The sheet does not say which of them were still held.
- Positions: `sk03_french_haumont` (village ringed in red), `sk03_french_la_wavrille` (wood ringed).

### `weltkrieg10-skizze04-ost-23feb.json` (83 lines, 1 position)
- "Ausgangsstellung am 23. Februar 1916", the line held on the evening of 22 February:
  `sk04_german_start_23feb_west` (unchanged), `_brabant_ridge`, `_haumont_west`, `_haumont_south`,
  `_haumont_wood_1..2`, `_caures_west_1..2`, `_caures` (south edge of the Bois des Caures to the Bois de
  Ville), `_ville_wood_1..2`, `_herbebois`, `_east` (unchanged).
- French lines in red: `sk04_french_brabant_stellung_1..3` (lettered "Brabant-Stellung"),
  `_brabant_*`, `_south_of_haumont_*`, `_caures_*`, `_beaumont_*`, `_wavrille_*`, `_ville_wood_*`,
  `_herbebois_*`, and the rear line the scout calls the second position: `_regneville_west_*`,
  `_regneville_*`, `_samogneux_*`, `_cote_344_*`, `_mormont_*`, `_south_of_beaumont_*`, `_fosses_wood_*`,
  `_chaume_wood_*`, `_west_of_ornes_*`, `_ornes_*`. The sheet does not letter it "second position".
- Position: `sk04_french_regneville` (village ringed on three sides).

### Not traced on any of the three, and why
- **The thick blue lines without hatching** (the lines reached during each day) have no legend entry.
  The legend-backed statement of the same thing is the next sketch's start position: evening of
  21 February = Skizze 3, of 22 February = Skizze 4, of 23 February = Skizze 5
  (`weltkrieg10-skizze05-ost-24feb`, another tracer's file). So this pair of sheets gives no line for
  the evening of the 23rd.
- The small red numbered marks with brackets (402, 403, 405, 408, 415, 436, 515, 516, 520 and unnumbered
  ones of the same shape): unexplained, left alone as instructed.
- Blue arrows, unit numbers, dash-dot boundaries, the dotted blue marks north-west of Ornes.
- Faint or broken red on Skizze 3 and 4 that the colour separation did not hold together shows as a
  line ending early; a few dashes on the Côte 344 are missing. `sk04_german_start_23feb_east` has a
  5 px hook at its first vertex by point 267.
