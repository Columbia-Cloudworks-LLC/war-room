# Floods trace (key `floods`): the Cotentin inundations, causeways and anti-airlanding outlines

Sheets: GSGS 4347 "Defences" 1:25,000 (BIGOT), NARA RG 38 (NAID 152914250), all `whose: ALLIED_BEFORE`, information as at 19 May 1944 (the Stop Press sheets) or May 1944 (the two St-Jean-de-Daye copies). Claims are AT_THE_TIME and word what the sheet plots, never what was there. Helper scripts and every crop and overlay are in `research/normandy_1944__common/scratch/trace-floods/`.

Files: one `floods-<sheet>.json` per fitted sheet (listed in `floods.index.json`), `floods.claims.json` (87 claims, each with `claimKey` and, for a traced entry, `traceId` and `image`), and the fits in `georeference/floods-<sheet>.json`.

## How the fits were made
Control points are OpenStreetMap road junctions (extract `scripts/terrain/.cache/NORMANDY_COAST-extract.json`, nodes shared by two or more primary/secondary/tertiary/unclassified ways), found on each sheet by eye in 300-px crops (`montage.mjs`). The printed Lambert grid was used only to predict where to look (`lam.py`), never as a coordinate. The sheets are many-road fields, so points were picked at crossings and Y/T junctions that the 1944 print and today's map share; bends and town streets were not used. Fewer than the wanted 12 points were usable on the sheets that are mostly sea (Ste-Marie-du-Mont) or faded (St-Sauveur).

| sheet | file | points | RMS m | worst m | hold-out points | hold-out RMS m | note |
|---|---|---|---|---|---|---|---|
| carentan | `georeference/floods-carentan.json` | 8 | 16.6 | 37 | 3 | 40.0 | one junction dropped as misread; hold-out 40 m, one hold-out junction (j7) 51 m, possibly misread |
| st-jean-de-daye-flood-overprint | `georeference/floods-st-jean-de-daye-flood-overprint.json` | 7 | 17.4 | 24 | 2 | 22.7 | all points in the top two thirds of the sheet |
| st-jean-de-daye | `georeference/floods-st-jean-de-daye.json` | 7 | 18.7 | 25 | 2 | 34.5 | all points in the top two thirds; one hold-out junction 37 m |
| st-sauveur | `georeference/floods-st-sauveur.json` | 6 | 14.7 | 20 | 1 | 12.4 | faded Sept 1943 base, few clear junctions; none in the east of the sheet except one; one more dropped; hold-out is one point |
| ste-marie-du-mont | `georeference/floods-ste-marie-du-mont.json` | 7 | 23.7 | 39 | 2 | 25.6 | only 7 junctions on land; none north of y=2900 px, so the Veaugoubert flood (north-west) is extrapolated |
| ste-mere-eglise | `georeference/floods-ste-mere-eglise.json` | 15 | 23.6 | 39 | 4 | 31.3 | good spread over the sheet |

Le Pont (31/20 N.W., Edition Sept 1943) was not fitted or traced: it covers the south of Cherbourg (Tollevast, Hardinvast, Martinvast), not the Merderet, and prints no inundation. It does print several anti-landing outlines (orange and blue ovals with X, e.g. about 4400-4900 E 2400-2900 N and 7100-7500 E 3300 N in pixels, and at the west edge) among the Cherbourg defences; they are outside the briefing ground named for this key and were left.

## Counts
- `floods-carentan.json`: {'INUNDATION': 3, 'POST': 8}
- `floods-st-jean-de-daye-flood-overprint.json`: {'INUNDATION': 14}
- `floods-st-jean-de-daye.json`: {'INUNDATION': 6, 'OBSTACLES': 10, 'POST': 2}
- `floods-st-sauveur.json`: {'INUNDATION': 6, 'OBSTACLES': 3}
- `floods-ste-marie-du-mont.json`: {'INUNDATION': 5}
- `floods-ste-mere-eglise.json`: {'INUNDATION': 3, 'POST': 12, 'OBSTACLES': 1, 'TRENCH': 3}

## Entries by sheet (id: what it is)

### floods-carentan

- `floods_car_inund_marais` (INUNDATION): marsh inundation north-west of Carentan
- `floods_car_inund_pommier` (INUNDATION): hatched lobe at pommier
- `floods_car_inund_beujamel` (INUNDATION): hatched lobe at beujamel
- `floods_car_bridge_17` (POST): bridge 17 on the Carentan road across the marsh
- `floods_car_bridge_18` (POST): bridge 18 on the Carentan road across the marsh
- `floods_car_bridge_19` (POST): bridge 19 on the Carentan road across the marsh
- `floods_car_bridge_20` (POST): bridge 20 on the Carentan road across the marsh
- `floods_car_bridge_15` (POST): bridge 15 on the Carentan road across the marsh
- `floods_car_bridge_16` (POST): bridge 16 on the Carentan road across the marsh
- `floods_car_bridge_14` (POST): bridge 14 on the Carentan road across the marsh
- `floods_car_lock_la_barquette` (POST): La Barquette lock and weir on the canal

### floods-st-jean-de-daye-flood-overprint

- `floods_sjo_inund_b1` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b2` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b3` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b4` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b5` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b6` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b7` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b8` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b9` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_b10` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_strip_o` (INUNDATION): ground the sheet overprints "liable to sheet flooding" [LIABLE TO SHEET FLOODING]
- `floods_sjo_inund_pont_fromond` (INUNDATION): ground drawn as inundated at Pont de St-Fromond
- `floods_sjo_inund_sw_peanut` (INUNDATION): ground drawn as inundated south of the Bois du Hommet
- `floods_sjo_inund_sw_bottom` (INUNDATION): ground overprinted "liable to sheet flooding" [LIABLE TO SHEET FLOODING]

### floods-st-jean-de-daye

- `floods_sjp_sat_o1a` (INUNDATION): ground the sheet notes as heavily saturated on 10 May 1944 [HEAVILY SATURATED 10.5.44]
- `floods_sjp_sat_o1b` (INUNDATION): ground the sheet notes as heavily saturated on 10 May 1944 [HEAVILY SATURATED 10.5.44]
- `floods_sjp_sat_o2` (INUNDATION): ground the sheet notes as heavily saturated on 9 May 1944 [HEAVILY SATURATED 9.5.44]
- `floods_sjp_sat_o3a` (INUNDATION): ground the sheet notes as heavily saturated on 9 May 1944 [HEAVILY SATURATED 9.5.44]
- `floods_sjp_sat_o3b` (INUNDATION): ground the sheet notes as heavily saturated on 9 May 1944 [HEAVILY SATURATED 9.5.44]
- `floods_sjp_sat_o5` (INUNDATION): ground the sheet notes as heavily saturated on 10 May 1944 [HEAVILY SATURATED 10.5.44]
- `floods_sjp_poles_x1` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x2` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x3` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x4` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x5` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x6` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x7` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x8` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x9` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_poles_x10` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_sjp_note_dried_out_1` (POST): note that the flooded ground drawn nearby had dried out
- `floods_sjp_note_dried_out_2` (POST): note that the flooded ground drawn nearby had dried out

### floods-st-sauveur

- `floods_ssv_inund_douve_south` (INUNDATION): saturated ground liable to flooding in the Douve valley [SATURATED GROUND LIABLE TO FLOODING]
- `floods_ssv_inund_douve_nehou` (INUNDATION): Douve inundation at Nehou and Ste-Colombe
- `floods_ssv_inund_douve_nehou_west_arm` (INUNDATION): west arm of the Nehou inundation
- `floods_ssv_poles_oval_x` (OBSTACLES): anti-airlanding obstacles (posts) in fields [SINGLE PYLON (lettered beside it, with "?")]
- `floods_ssv_poles_tree_felling` (OBSTACLES): area outlined and lettered as extensive tree felling with timber stacks (an obstruction against air landings) [EXTENSIVE TREE FELLING / NUMEROUS TIMBER STACKS]
- `floods_ssv_poles_nehou_orange` (OBSTACLES): anti-airlanding obstacles (posts) in fields
- `floods_ssv_inund_douve_south_west_block` (INUNDATION): dashed-hatched inundation at the foot of the St-Sauveur sheet
- `floods_ssv_inund_ollonde_arm_north` (INUNDATION): narrow dashed-hatched arm along the Ollonde stream
- `floods_ssv_inund_ollonde_arm_west` (INUNDATION): narrow dashed-hatched arm along the Ollonde river

### floods-ste-marie-du-mont

- `floods_stm_inund_veaugoubert` (INUNDATION): flooded ground behind Utah north of Veaugoubert [ROAD ALSO FLOODED IN PLACES]
- `floods_stm_inund_varreville_mid_north` (INUNDATION): flooded ground behind Utah east of St-Martin-de-Varreville [ROAD NOT FLOODED / ROAD FLOODED]
- `floods_stm_inund_drying_out` (INUNDATION): flooded area noted as drying out on 7 May 1944 [FLOODED AREA NOW DRYING OUT 7 MAY 44]
- `floods_stm_inund_audouville` (INUNDATION): flooded ground at Audouville-la-Hubert
- `floods_stm_inund_bridge1` (INUNDATION): small flooded patch at bridge 1

### floods-ste-mere-eglise

- `floods_sme_inund_merderet_douve` (INUNDATION): Merderet and Douve inundation as plotted on 31/18 N.E.
- `floods_sme_inund_etienville_west` (INUNDATION): Douve inundation west of the Etienville causeway
- `floods_sme_inund_merderet_east_block` (INUNDATION): small separate inundated block east of the Merderet railway
- `floods_sme_bridge_7` (POST): bridge 7 across or beside the flood
- `floods_sme_bridge_12` (POST): bridge 12 across or beside the flood
- `floods_sme_bridge_11` (POST): bridge 11 across or beside the flood
- `floods_sme_bridge_6` (POST): bridge 6 across or beside the flood
- `floods_sme_bridge_8` (POST): bridge 8 across or beside the flood
- `floods_sme_bridge_14` (POST): bridge 14 across or beside the flood
- `floods_sme_poles_etienville` (OBSTACLES): anti-airlanding obstacles (posts) in fields [AIR LANDING OBSTACLES ON BOTH SIDES OF ROAD]
- `floods_sme_post_camouflet` (POST): unconfirmed camouflet holes (craters left by a mine) in the road
- `floods_sme_trench_town_n1` (TRENCH): fire trench north of Ste-Mere-Eglise [5]
- `floods_sme_trench_town_n2` (TRENCH): fire trench north-east of Ste-Mere-Eglise [5]
- `floods_sme_trench_town_ne3` (TRENCH): fire trench north-east of Ste-Mere-Eglise [4]
- `floods_sme_post_town_tps_nw` (POST): area in military occupation (legend: TPS), north-west of Ste-Mere-Eglise
- `floods_sme_post_town_tps_se` (POST): area in military occupation (legend: TPS), south-east of Ste-Mere-Eglise
- `floods_sme_post_town_excav_1` (POST): small excavations in the outlined area west and south of Ste-Mere-Eglise
- `floods_sme_post_town_excav_2` (POST): small excavations in the outlined area west and south of Ste-Mere-Eglise
- `floods_sme_post_town_excav_3` (POST): small excavations in the outlined area west and south of Ste-Mere-Eglise

## Things an author needs to know
1. **The wording differs by sheet and must stay apart.** The Ste-Mere-Eglise, Carentan, Ste-Marie-du-Mont and St-Sauveur hatching is the legend's "Inundations" symbol and prints no "liable" or date on the hatching (Ste-Marie-du-Mont has the orange note "FLOODED AREA NOW DRYING OUT 7 MAY 44" on one oval, and "ROAD NOT FLOODED / ROAD FLOODED / ROAD ALSO FLOODED IN PLACES"). The St-Sauveur south block says "SATURATED GROUND LIABLE TO FLOODING" (blue, dashed hatching): it is *liable*, not flooded. The St-Jean-de-Daye overprint copy says "LIABLE TO SHEET FLOODING" in red across ten blue outlines; the pink wash on that sheet is the legend's "Ground probably soft" tint and is not traced. The other St-Jean-de-Daye copy adds, in orange, "HEAVILY SATURATED 9.5.44 / 10.5.44" and "FLOODED AREA(S) NOW DRIED OUT" (dated notes, May 1944). "Flooded" is said only on the Ste-Marie-du-Mont drying-out oval and on the road "FLOODED" / "ROAD FLOODED" lettering.
2. **Outlines are envelopes, read at 20 to 60 px (40 to 130 m).** They run round the outer wave line or the thin blue limit line; islands of dry ground inside (Le Port and the R17 road, Liveteau, Les Moitiers, the causeways lettered CLEAR) are not cut out, and the main Ste-Mere-Eglise, Carentan and St-Sauveur outlines are the least precise (a few edges 60 to 100 px off in places). A flood continues across sheet joins: the Merderet/Douve outline meets the St-Sauveur sheet at its east edge (about E 24) and the Carentan marsh outline meets Ste-Mere-Eglise at N 190; closed at the neatline where it stops.
3. **Bridges and the La Barquette lock are POST points with the sheet's own bridge table in the note** (L overall length in feet, W width of stream in feet, R road width in feet, CL load class). Bridge 7 is the La Fiere causeway bridge; 12 the Merderet road bridge south-west of Chef-du-Pont; 11 and 14 are railway crossings (table W.R.R. 30); Carentan's causeway on road R20 ("R20 (CLEAR)") has bridges 17 (printed "Pont de Douve"), 18, 19 and 20, load class 50 or under 50 on 17, 18 and 20. The lock is printed "LOCK & WEIR" at the canal's end on the sheet's east edge, so its point is the canal's end at the neatline (+-40 px) and the village "la Barquette" is 300 px west of it. Identifying bridge 12 as the Chef-du-Pont bridge and 7 as La Fiere is the tracer's reading from position, not printed.
4. **Anti-airlanding obstacles.** The legend's symbol is an oval with an X. Traced as OBSTACLES `POLES` with a centre and radius: ten orange X outlines on the St-Jean-de-Daye amendments copy (orange = amendment), one blue oval with X on the St-Sauveur sheet ("SINGLE PYLON" with "?w" lettered beside), one orange outline with X at Nehou, and the strip "AIR LANDING OBSTACLES ON BOTH SIDES OF ROAD" at Etienville (a long strip, not a round field). The big St-Sauveur outline lettered "EXTENSIVE TREE FELLING / NUMEROUS TIMBER STACKS" is an obstruction, not posts: it is kept with the POLES kind only because no kind fits better, its own outline in `outline` / `outlinePx`; authors should word it from the lettering. Many more orange X outlines on the amendments copy are untraced.
5. **Ste-Mere-Eglise town** (the sheet prints little there): three blue fire-trench zigzags among arrows (numbers 5, 5 and 4), two blue "TPS" (the legend's "area in military occupation") letterings north-west and south-east, and three small ellipses joined by lines lettered "SMALL EXCAVATIONS IN THESE AREAS" on the town's south-west side. No casemate, battery or strongpoint is printed there. Vertices of the zigzags are approximate.

## Not traced, and why
- Le Pont sheet (above). The Utah exits (bridges 1 to 3 and the "Exit 1 to 4" red lettering) and the Utah beach defences on Ste-Marie-du-Mont: left to the Utah tracer. Carentan town's blue defence symbols (fire trenches, wire) at the south-east corner of the Carentan sheet: outside the task's ground.
- The orange outlines at Nehou on the St-Sauveur sheet (two loops, one with an X) and the orange loop at its foot east of the road: amendments whose meaning is not lettered (the Nehou one with the X is entered as anti-landing; the others are not).
- Interior features of the inundations (ponds, streams, field boundaries), the Merderet and Douve river lines, the railway embankments: terrain, not plotted works.
- Bridges 1, 2, 3 at Etienville (on the Douve causeway), 9, 10 (roads over the railway at La Fiere) and 13 on the Carentan sheet: they carry no inundation of their own.
- Sheets east and north of those listed (Montebourg, Le Molay, Isigny, Quettehou) were outside the key.