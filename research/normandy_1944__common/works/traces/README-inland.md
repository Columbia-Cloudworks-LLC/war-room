# Inland tracer (key `inland`): GSGS 4347 "Defences" sheets behind Omaha

Whose: ALLIED_BEFORE. Every sheet is "Stop Press Edition of 20 May 1944", "Information as at 19 May 44",
marked BIGOT and "TOP SECRET until issued for briefing ground troops". What these traces say is what an
Allied staff had plotted, not what was there. Blue is confirmed, purple (it prints magenta) is "NOT
Confirmed", orange is an amendment "since the basic edition of MAY 1944" (legend on every sheet). Sheet
images and URL pattern: `works/maps-loc-nara.md` section 2.1.

Files: `traces/inland-st-pierre.json`, `inland-trevieres.json`, `inland-ryes.json`, `inland-isigny.json`,
`inland-le-molay.json` (index: `inland.index.json`); claims `inland.claims.json` (159, keys `inland-001`
to `inland-159`; each traced entry's claim has `traceId`); georeference files
`works/georeference/inland-<sheet>.json`. Scratch: `scratch/trace-inland/` (crops, overlays, the build
scripts `build.py`, `ent_*.py`, `mkclaims.py`, `lamb.py`).

## How the sheets were fitted (read this before using the coordinates)

**Re-fitted on ground control** (fix pass, key `inland`). The first fit used only each sheet's four neatline
corners, converted from the printed Lambert grid. That put every symbol about 100 to 140 m (80 m east and 100 m
south) off today's ground on all five sheets, the same offset the batteries tracer found on its sheets (the
printed grid sits that far from the road net of the day on the old-datum conversion), which dropped batteries,
a minefield and wire into the sea. Each sheet is now fitted to **OpenStreetMap road junctions** (nodes where
three or more roads of any class meet, Geofabrik Basse-Normandie extract of 2026-11-20), plus, where one was
certain, a coast point (the tip of the Pointe du Hoc on the St-Pierre sheet) or a sharp bend of a canal or
river (`bend of ...` in the point's name; used only where no junction was found in that part of the sheet).
No printed grid or graticule value is used as a coordinate any more, nor are the corners.

Method: (1) a first guess of the transform was found by sliding and nudging the OSM road net (primary,
secondary and tertiary roads) over the sheet's thick black road lines (a blurred mask of the dark road
pixels, hill-climbed on the six affine parameters; scratch `scratch/fix-inland/reg.ts`); this was only used to
show where on the sheet to look, and each result was checked by eye on overlays of the roads, streams and
coast over the scan. (2) On those overlays the sheet pixel of each clearly drawn road junction was read by
eye (to about 10 to 15 px, 20 to 30 m, from crops at 0.65 scale with a labelled pixel grid), snapped to the
nearest OSM junction within 45 m of where the first guess put it, and entered as a control point (ground
coordinates from OSM, pixel from the sheet). Junctions that did not match within 45 m were left out, not
forced. (3) Every fourth point (in the order read, which runs across the sheet) is a hold-out; the fit is a
plain six-parameter affine by least squares through the rest (`npm run georeference`), with no point dropped.
Points are spread over the whole land part of each sheet, west to east and north to south, and none is taken
along one road only. The point lists with each point's pixel, ground coordinates and the roads at the node are
in `works/georeference/inland-*.json`.

| Sheet | Control points (fit + hold-out) | RMS | worst | hold-out RMS | Before (4 corners, hold-out of grid crossings) |
|---|---|---|---|---|---|
| St-Pierre-du-Mont 34/18 NE | 16 (12 + 4) | 17.5 m | 25 m | 29.8 m | 4 pts, RMS 6.0 m, hold-out 15.3 m |
| Trevieres 34/18 SE | 48 (36 + 12) | 22.6 m | 44 m | 21.1 m | 4 pts, RMS 11.6 m, hold-out 14.0 m |
| Ryes 37/18 SW | 32 (24 + 8) | 24.5 m | 42 m | 27.1 m | 4 pts, RMS 8.1 m, hold-out 8.2 m |
| Isigny 34/18 SW | 39 (30 + 9) | 20.0 m | 32 m | 24.0 m | 4 pts, RMS 13.1 m, hold-out 6.3 m |
| Le Molay 34/16 NE | 44 (33 + 11) | 20.6 m | 43 m | 22.8 m | 4 pts, RMS 6.5 m, hold-out 10.6 m |

The old figures were small only because four points fix an affine almost exactly; their hold-outs were on the
same grid and could not show the 100 m datum offset. The new RMS is larger and is the honest one: it contains
the sheet's own distortion (these 1:25,000 sheets were compiled from air photographs) and my pixel reading.
After the re-fit the OSM Longues battery bunker (49.3434 N, 0.6954 W) lies 40 m from the sheet's printed Longues
battery symbol (it was about 100 m, in the sea side, before). The shifts of the traces from the old fit are
80 m east and 100 m south on average (up to 140 m). Weak spots: the beach strip itself has no control point
but the Pointe du Hoc tip and the road junctions at Arromanches, Port-en-Bessin, Vierville and Colleville that
touch it; the two points on a stream bend (Trevieres, Isigny) are the least certain (38 to 41 m snap).
Treat any point from these sheets as good to about 40 m for the fit, and to about 100 m as a drawn position
(a symbol on a hand-compiled 1:25,000 sheet), never as the surveyed place of a gun.

**What checktraces.py prints now (all of it true of the sheet, not of the fit).** Three Ryes notes and one
St-Pierre note stand over or beside the sea on the print, so they still show up "in the sea" and are left
there: `inland_ryes_post_pob_walls` is the centre of the lettering "ALL ROADS LEADING TO HARBOUR ARE BLOCKED
BY WALLS" printed over the sea margin (no wall is drawn; the point is the lettering, 354 m out);
`inland_ryes_battery_flak_boats_note` is the end of the arrow of "3-4 LIGHT FLAK BOATS BASED HERE", which
points into the mouth of the Port-en-Bessin harbour, water in OSM (294 m); `inland_ryes_post_longues_op` is
the O.P. symbol the sheet draws on the shore below the Longues cliff, with the leader line down to it
(124 m); `inland_ryes_mines_upper` is the extent of the orange bracket "?ANTI-PERSONNEL MINES" over the beach at
Sainte-Honorine, its corners reach the foreshore (141 m); `inland_sp_post_percee_flak` is the end of the leader
of "MOBILE LIGHT FLAK REPORTED HERE", which stops on the sand flat beside the Pointe de la Percee (124 m). An
author must not move any of them inland, and must word them as the sheet plots them: a note over the sea, a
symbol on the foreshore. One entry had its pixel misread and was corrected, not left:
`inland_ryes_battery_unconfirmed_2` had been read at the lettering "2 / UNCONFIRMED", which stands over the
sea; the gun it speaks of is where the orange leader line ends, on the works at the foot of the Longues cliff,
and the entry now sits there (px 5923, 2045; its claim's coordinates and locator changed with it, the claim
key and traceId are as before). No claim's `claimKey` or `traceId` changed. Every traced claim's coordinates and
the "lat ..., lon ..." quoted in its text moved with its entry (by the same shift); no wording changed.

## What was traced

135 entries: BATTERY 20, POST 43 (TPS and H areas, shelters, pits, lettered notes), STRONGPOINT 14, WIRE 35,
MINEFIELD 11, OBSTACLES 4, INUNDATION 2, WALL 3 (road-blocks, a demolished dyke), TRENCH 2, CASEMATE 1.
Ids start `inland_<sheet>_`. `printedAs` quotes the colour or mark; `label` is the lettering (joins with
"," or "/" are mine where several words sit together). Strongpoints are marked STRONGPOINT because of the
cluster of symbols (shelters, pits, wire, arrows) unless the symbol itself is the legend's asterisk or
square-with-ticks: the sheet names none. Radius `radiusKm` is of the drawn outline or cluster.

### St-Pierre-du-Mont (eastern third only, from the Pointe de la Percee east; `inland-st-pierre.json`)
Percee group (strongpoint, shelters, wire in a loop and along the cliff, mine belts), three purple gun
boxes with leaders (2 guns; ?75 and ?120; 81 and ?75; plus "?75 / 4 IN THIS AREA"), the orange "MOBILE LIGHT
FLAK REPORTED HERE", two TPS areas and the Chateau de Vaumicel pits, orange wire and anti-landing X.
Gaps: Hamel au Pretre and the Vierville draw works, the Les Moulins mines, "A SERIES OF ROAD BLOCKS ... ALONG
THE ROAD" and "FORTIFIED HOUSE" at St-Laurent are on the beach strip or its first 400 m, which the two TF 122
tracers have; the Giant Wurzburg lettering west of the Percee is outside the third.

### Trevieres (`inland-trevieres.json`)
The flooded Aure valley (`inland_trev_inundation_aure`): outline of the dark-blue wave hatch, lettered
"FLOODED AREA NOW DRYING OUT. 9 MAY 44" in orange (read at 1.8x: the digit is a 9, though
`maps-loc-nara.md` noted "5 May"), with "ROAD IS OPEN 9 MAY 44 FLOODED" and "ROAD FLOODED" across it. The
west edge of the polygon is the sheet edge (the water goes on onto the Isigny sheet, whose east flood is
traced there). Chau de Lucoville (two groups with wire belts, one concrete shelter with type number, a TPS
circle and TPS+H), about 20 TPS areas along the Formigny and Longueville roads and round St-Laurent, wire
rings at Montigny, Hau de France, east of St-Laurent and at Mandeville. Gaps: the 40-odd orange and blue
anti-landing X fields (legend: oval with X; Rommel's poles) are NOT traced except Cabourg and Vaumicel; the
"S or A / NO HEDGE / WK ALONG HEDGES" dashed outline is traced as an unidentified work (the legend does not
explain S or A); the telegraph lines (-T-T-), "TREES FELLED", "HEDGE CLEARED" and "TREE FELLING" marks, and the
beach-strip works at St-Laurent and Colleville (NE corner) are left out.

### Ryes (west half to Longues; `inland-ryes.json`)
Sainte-Honorine-des-Pertes (strongpoint, orange "?ANTI-PERSONNEL MINES" and "ANTI-PERSONNEL" brackets,
"T33"), Port-en-Bessin west and east (wire chains, mine arches, "27/28" and "T22/T23/24" red hand numbers,
purple 75), Bouffay and the cliff group east of it ("WALLS DEMOLISHED", "GAP"), and **Longues** (purple
"155" beside "SMALL TOWER", four gun-barred squares, wire, the east mine belts, "UNCONFIRMED", an O.P. u/c,
orange "SHALLOW TRENCHING"). Also three TPS circles, purple ?75 with an asterisk near Chateau du Boscq. Gaps:
the Colleville-end groups at the sheet's west edge (x < 3300 px) belong to the Omaha east end; only the
outermost of several parallel mine belts at Longues is read; the 20-odd orange fields are not traced.

### Isigny (Isigny town and the Vire/Aure crossing; `inland-isigny.json`)
North of Isigny at the Vire causeway: purple box "2" (guns), purple "75", the movable road-block, wire fans,
mine arches along the dyke, "DYKE DEMOLISHED", "30' GAP IN BRIDGE 9-5-44". Isigny: purple concrete
strongpoint and asterisk, AA gun "3", "TPS", "3 ROWS ELEMENT 'C'", "ELEMENT 'C'", "STACKED TIMBER". Pont du
Vey on the N13: wire, battery "6", "2", "2", "47", AA guns, shelter 621. The flood east of Isigny
("FLOODED AREA NOW DRYING OUT / RIVER NORMAL", no date): the east edge is the sheet edge. Gaps: the Carentan
and Brevands half (Utah's ground), the Vire-estuary dyke wire at Pte du Grouin, Neuilly-la-Foret, the many
orange fields; "SATURATED GROUND NOW DRYING OUT 7 MAY 44" (south-west) is not an inundation outline.

### Le Molay (`inland-le-molay.json`)
25 km inland and outside the stated ground: only "HEAVY GUNS REPORTED HERE MARCH 44. UNCONFIRMED" (orange)
and the "?TPS" at Chateau du Molay. The other TPS marks (about 4) were not read.

## What would not be traced, and why
No anti-tank ditch, no covered tank-trap and no anti-tank wall was found on these five sheets (none of
the legend's `^^^` ditch symbols was seen); say so rather than inventing one. Minefields are arches or a
bracketed area, never an outlined field; a flooded area is a hatch, so its outline is the hatch's edge.
Calibres and gun numbers are as lettered: only "155" (Longues), "75" and "47" (Isigny, Port-en-Bessin),
"?75", "?120", "81", "2", "4", "6" appear; nothing else was read or supplied.
