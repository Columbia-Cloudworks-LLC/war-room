# Traces, key `pdh` (Pointe du Hoc, D-Day detail pass)

Whose: both sheets are `ALLIED_BEFORE`: Allied intelligence plotted before 6 June 1944. They show what the interpreters
plotted, not what was there, and they are hindsight for a German staff. Every claim is timeframe AT_THE_TIME, topic PLOT.

Files (all under `research/normandy_1944__common/works/`):
- `traces/pdh-assault.json`: the 1st Division assault map of Pointe du Hoe (entries `lines`, plus `coast`).
- `traces/pdh-gsgs.json`: the Pointe du Hoc to Pointe de la Percée part of GSGS 4347 sheet 34/18 N.E.
- `traces/pdh.index.json` lists the two; `traces/pdh.claims.json` is the one claims file (120 claims, every traced entry has a
  claim with `traceId` and `image`; claim keys `pdh-001` to `pdh-120`).
- `georeference/pdh-p1-core.json`, `pdh-p1-north.json` (assault map), `pdh-gsgs-st-pierre-du-mont.json` (GSGS sheet).
- Scratch (crops, overlays, the build scripts `tools/build_traces.py` and `tools/finish.py`): `scratch/trace-pdh/`.

## Compass on the assault map

The sheet's north arrow points down. Its top is SOUTH, its bottom (the sea) NORTH, its left EAST, its right WEST. Pixel
coordinates in `px` are the sheet's own, from the top-left of `commons-nara-assault-map-pointe-du-hoe-p1.jpg` (3840 x 3451).
All compass words in claims and notes are real compass, worked out from the fitted coordinates.

## Sheet 1: Assault Map, Point du Hoe (HQ 1st US Inf Div, April 44, 1:2,500, air photographs RB402 of 8 March 44)

Page: Commons "Assault Map - Point du Hoe - DPLA ... (page 1)" (NARA, public domain). Legend on the reverse (page 2):
"MARTIAN DEFENCE LEGEND" (sic), based on F.S.P.B. Pamphlet No 6A, 1943. The scale bar reads 0 to 500 YDS: 1,154 px to
457 m, that is 0.396 m/px; the fits come out at 0.34 to 0.41 m/px.

### Fit (two fits: the sheet is a hand-compiled mosaic and one affine does not hold)

Control points are read off the IGN 1947 air photograph `ign-1947-pointe-du-hoc.png` (georeferenced by its bbox): the cliff
line and the headland's neck, the end of the sheet's cliff spike, the fork where the lane to the headland meets the hedge that
runs west from it, and the hedge junctions along the sunken lane east of the point. Many of the points on the cliff are the
sheet's cliff line matched to the inland edge of the cliff in the photograph at the nearest point on its normal, so they
fix the position across the cliff but not along it (said plainly: that is partly circular).

| fit | used for (sheet y) | points | RMS | worst | hold-out RMS |
|---|---|---|---|---|---|
| `core` (`pdh-p1-core.json`) | y >= 1250: the cliffs, the gun group, the tip | 8 (2 held out) | 12 m | 21 m | 17 m |
| `north` (`pdh-p1-north.json`) | y < 1250: the wire and mine belts, the TPS area | 4 (1 held out) | 12 m | 20 m | 5 m (one point) |

Repair pass (key `fix-pdh`, scratch `research/normandy_1944__common/scratch/fix-pdh/`): the brief asked for 12 points. No point could be added: the lane and hedge pairings between the sheet and the photograph that I tried could not be made with confidence (the sheet draws the lane up to 60 m from the photograph's lane, shows only some of the hedges, and draws the headland's spike about half as long as the photograph shows it), and a point that cannot be told on both images was not added. So the fit still rests on 8 (core) and 4 (north) points plus 2 and 1 held out. What changed: fork A was re-read at 5x on both images (sheet (1410,1183), photograph (1545,1038); first reading (1398,1192) and (1544,1033)); the point `lane meets road J1` was dropped (it was the largest misfit, 48 m held out, and no road crossing the lane could be found on the sheet at its pixel); the headland tip was tried at the OSM cape node and put back (the fit worsened from 12 to 18 m). A free single affine of all 15 old points gives RMS 19 m and worst 39 m, so the two-fit split is kept. The north fit rests on four points, three of them along one lane, and is only as good as that; far from the lane (x > 2300) treat it as 40 to 100 m. Weak spots left: the `north` fit's extrapolation, and every cliff point being partly circular (see above).

The 3840 px copy was checked against the 6961 px original: every gun, casemate, shelter and post symbol sits within about 5 px of the printed one except `pdh_aa_1` (moved to (886,1940)), `pdh_aa_2` ((2220,1543)) and `pdh_shelter_9` ((2218,1511), it was 13 px off). The wire lines were re-read X by X: `pdh_wire_cliff_west` was up to 40 px and `pdh_wire_ne_diag` up to 42 px off the print, `pdh_wire_west_n` cut the north-west corner by 25 px, `pdh_wire_east_n` was 14 to 21 px off at its two ends and middle; those and the cliff-east and vertical wires are re-traced (`px` replaced, paths recomputed). The mine belts (bands about 30 px wide) and the zigzag communication trenches follow the centre of their bands within about 8 px and were not changed.

The sheet is not metrically true. With the north fit the lane to the headland drawn on the sheet and the white lane in the
1947 photograph are up to about 45 m apart on the right of the sheet (east of the fork all hedges agree within 20 m). At the
seam the two fits disagree by 19 to 23 m (x 900 to 2320) and by 33 to 37 m (x about 300 and x about 3130): a line that crosses y = 1250 is cut there into
`_n` and `_s` entries, each with `joinsWith`; join them with a straight segment, do not close the gap by moving either end.
`farField: true` marks entries with x > 2500 on the sheet (the east wire end, the dummy gun positions, the cliff beyond the
headland's west side): the sheet's west side is drawn at a larger scale than the photograph, the position is good to about
100 m, and the cliff line there is not the photograph's cliff line (the sheet's runs along the cliff top and then bends
away from the coast the 1947 photograph shows).

### What is traced (69 entries in `lines`, 4 in `coast`)

| kind | n | ids |
|---|---|---|
| WIRE | 10 | `pdh_wire_ne_stub`, `pdh_wire_west_n/_s`, `pdh_wire_cliff_east`, `pdh_wire_cliff_west`, `pdh_wire_vertical_n/_s`, `pdh_wire_ne_diag`, `pdh_wire_east_n/_s`: single rows of X symbols (legend 4, Wire). Concertina wire does not occur. |
| MINEFIELD | 9 | `pdh_mines_west_n/_s`, `pdh_mines_north`, `pdh_mines_ne`, `pdh_mines_east_n/_s`, `pdh_mines_inner_n/_s`, `pdh_mines_arc`: the heavy belts of X with arc symbols; the sheet prints "4 ROWS OF MINES" against the cliff end of the west belt and of the east belt, so they are belts of wire and mines, four rows. Together `west`, `north`, `ne`, `east` form one ring round the headland's defences from the east cliff round the south to the west cliff. |
| COMMUNICATION | 7 | `pdh_comm_a` to `pdh_comm_g`: red zigzags (legend: communication trench) joining the gun positions; centre line of the zigzag. There is no square-wave fire-trench anywhere on the sheet. |
| CASEMATE | 6 | `pdh_gun_conc_1` to `_6`: a bar with legs over a boxed cross (legend: gun in concrete or armoured turret, in open position bar). No calibre is printed, so no `gun`, and no arc or bearing is printed, so no `bearingDeg`. They stand in a ragged line about 200 to 400 m south of the tip. |
| BATTERY | 13 | `pdh_gun_A_1` to `_5` (an arch with the letter A: the legend's gun emplacement, an arch alone being "unoccupied"; the A is not explained), `pdh_aa_1`, `_2` (AA gun symbol), `pdh_dummy_1` to `_6` (open-position gun symbols with ! on the left: printedAs "dummy", all six far west, farField). |
| POST | 24 | `pdh_shelter_*` (plain squares: legend concrete shelter, type number not printed), `pdh_shelter_long`, `pdh_post_B_1`, `_2` (rectangles lettered B), `pdh_post_camo_box` (CAMOUFLAGED), the small boxed-cross and arrow symbols (`pdh_post_*`, kind not stated by the legend: `note` says what is drawn), `pdh_area_tps` (oval lettered TPS round a large built block: legend "Area in military occupation", radius from the oval), `pdh_area_camo` (oval with the printed words "CAMOUFLAGED AREA - PROBABLY BARRACKS AND AMMUNITION DP"). |
| coast | 4 | `pdh_coast_cliff_line` (the heavy unlabelled line round the headland and its spike), `pdh_coast_hwm_east`, `_west`, `_far_west` (the line lettered HWM). There is no low-water line, so `shores` is empty. |

No entry carries `printedAs` "confirmed" or "not confirmed": this sheet has no such colour code. It has `!` (dummy: the six
`pdh_dummy_*`) and no `u/c`, `u` or `?` marks.

### Not traced, and why

- Green lines (hedges and field boundaries drawn as foliage) and the thin black lines (field boundaries, roads, the lane to
  the headland, the sunken lane with its hedges and double dashes): not defences. The dashed double black lines are tracks.
- The pencilled range lines and arrows, lettered 485 YD., 500 YD., 375 YD., 550 YD., 115 YD., 100 YD., 110 YD., 55 YD.,
  from the gun positions to the foot of the cliff (an annotation made by hand; one claim records the lettering).
- The red dashed lines with T ticks west of the lane (legend 8: ground or overhead cable): a cable, not a work.
- The solid black rectangle at (1623,1281) and the black dot at (1445,1745): the sheet does not say what they are.
- The pale buildings printed inside the TPS oval, which is traced as one area.

## Sheet 2: GSGS 4347 Defences, sheet 34/18 N.E. St. Pierre-du-Mont (1:25,000, Stop Press Edition of 20 May 1944, information as at 19 May 44)

Page: NARA catalog `https://catalog.archives.gov/id/152914250` (series RG 38, 28 sheets, this is sheet 19). Legend sheet:
`loc-nara-nara-bigot-defence-legend-sheet.jpg`. Blue = confirmed, purple = not confirmed, orange = amendments and additions
since the basic edition of May 1944. The bar reads 1,000 yards = about 425 px (465 px per km), not the 506 px a 1 km
grid square suggests on the old French datum.

### Fit (`georeference/pdh-gsgs-st-pierre-du-mont.json`)

Re-fitted (repair pass `fix-pdh`). The first fit rested on five points all between x = 2640 and x = 4880, two of them misread (the lane's
foot read 70 px off, the cape tip read at a place with no feature), and it put Grandcamp 150 to 300 m out to sea. Now 15 points, 4 held
out: 11 OSM road junctions and four churches (Cricqueville, Saint-Pierre-du-Mont, Englesqueville, Louvieres; the sheet's ring symbol is the
church) read on 4x crops, spread over x 1932 to 5856 and y 3852 to 5376. Free six-parameter affine, RMS 16.2 m, worst 27 m, hold-out RMS
13.7 m (40 m wanted for a 1:25,000 sheet; the first fit was 49 m and 65 m). Scale 2.11 m/px across, 2.10 m/px down, which agrees to 0.5 per
cent with the printed-grid fit of the same sheet in `inland-st-pierre.json`. The sheet's grid sits about 75 m west and 100 m north of
today's ground (37 px, 47 px), the old-datum offset. Control points that fell 34 to 37 m off were tried and not used (the culvert
crossing south-west, a road branch east of Beaumont, the bridge on the Veret). The sheet's thick road along the north side of the Grandcamp
flood is not OpenStreetMap's D514 (which runs inland across the flood), so the Grandcamp end rests on the D194/D514 crossing of Le Veret
at the sluice channel (sheet (1932,3852)), the westmost point. The cape tip cannot be read to better than about 40 px on the sheet
(hachures, no point), so it is a check, not a control: the new fit puts the OSM tip at the middle of the sheet's hachured lobe.
Entries west of x 1900 (Grandcamp-les-Bains west and front) carry `farField: true` and `fitNote` (extrapolated up to 1 km, good to about 50 m);
the rest are inside the control points and good to about 25 m. Claim texts name distances and directions from the OSM cape node,
recomputed from the new fit (the first texts measured from a point about 40 m north of the cape).

### What is traced (19 entries)

STRONGPOINT 6 (clusters of blue symbols: Grandcamp harbour, Grandcamp-les-Bains west, the sea-front row, the Pointe du Hoe
enclosure, the Semaphore and Wurtzburg group, the Pointe de la Percée group; radius is the extent of the cluster, except the
Pointe du Hoe enclosure, which is a drawn blue outline), INUNDATION 2 (the large flood behind Grandcamp, lettered FLOODED on
the road beside it; a small strip at the harbour channel), WIRE 3 (blue single-fence lines: round the Semaphore group, east
of St-Pierre, along the cliff south-east of the Percée), OBSTACLES POLES 1 (GROUND OBSTRUCTED BY POSTS, inside the Pointe du
Hoe enclosure), DUGOUTS 1 (twelve dug-out symbols north of St-Pierre), BATTERY 1 (two guns, purple = not confirmed, at the
Percée), POST 5 (the boxed H lettered 4 u/c off the tip, two radar leaders, two TPS areas).

Not traced from this sheet: the hundreds of single symbols inside the clusters (weapon arrows, pits, shelters), the minefield
arcs along the Grandcamp beach (orange and blue), the "6 ROWS IN EACH MINE BELT" belts (the box is over the sea and its
leaders were not followed), the beach obstacles east of the Percée, the road and cable lines. No anti-tank ditch symbol
(legend: a line of triangles) was noticed in the ground looked at (the western edge to about x = 5900), but the sheet was read in crops at
about 1:1 to 1:3 and a small ditch could have been missed. The east third of the
sheet (Vierville and Les Moulins side) was left to the tracer who has it. No dragon's teeth, road blocks or anti-tank walls
were found either.

## The three things an author most needs to know

1. The assault map is not a survey: it is drawn from 8 March photographs, before the 25 April bombing and the June
   bombardment, on a sheet whose scale and shape change across it. Use the entries as "where the staff had plotted it" (about
   25 m near the cliffs, about 45 m in the north, about 100 m in the far west) and keep the two `_n`/`_s` halves of a belt
   joined, not snapped. Its top is south; the six guns in concrete (no calibre) are the six symbols `pdh_gun_conc_*`, in a
   line 200 to 400 m south of the tip, and the six dummy guns are far to the west, marked `!` by the sheet itself.
2. The thick belts are "4 ROWS OF MINES" of wire and mines, in one ring from the east cliff round the south of the defences
   to the west cliff; the single X lines are wire. The sheet's own wording for the area beside the lane is "CAMOUFLAGED AREA -
   PROBABLY BARRACKS AND AMMUNITION DP" (an interpreter's guess, which is how a briefing must say it). The A and B lettering
   and the small arrow symbols are not explained by the legend: do not turn them into calibres or roles.
3. The 19 May GSGS sheet shows the headland as one blue enclosure with fields "obstructed by posts", a boxed H lettered
   "4 u/c" (a hutted camp, under construction) printed over the sea above the tip, and no calibre anywhere; its Grandcamp
   west entries are extrapolated and good to about 50 m; the rest to about 25 m. The hutted camp ("4 u/c") now falls 160 m north of the cape, close to the sheet's own hachures, which fits "printed over the sea above the tip". Neither sheet prints a tide table, a gradient or a low-water line.
