# Trace notes, key "after" (US Army histories, drawn AFTER the landings)

Every sheet here is a redraw or an air photograph with overprinted symbols made after 6 June 1944: all claims are HINDSIGHT (`whose: AFTER`), topic GROUND_TRUTH (defences, batteries, posts) or OUTCOME (landings, routes, penetrations, positions at the end of the day). Nothing here may be shown before the gate.

Files: one trace per sheet `after-<sheet>.json` (listed in `after.index.json`), one control-point file per sheet in `../georeference/after-<sheet>.json` (`npm run georeference -- <file>` reproduces the fit), one claims file `after.claims.json` (claimKey `after-NNN`, `traceId` = the entry id, `image` = file under `works/maps/`). Helper scripts and every crop and overlay are in `research/normandy_1944__common/scratch/trace-after/` (`build_after.py` rebuilds the traces from `d_<sheet>.py`, `finalize.py` the claims).

## Vocabulary beyond the brief

The brief gave STRONGPOINT, POST, OBSTACLES, TRENCH, ROUTE (units), CASEMATE, BATTERY. The sheets print things it has no kind for, so entries use:

- `ROUTE`: a thick arrow (unit movement) or a dashed route; `px`/`path` run tail to head; arrowheads are stated in `note`. Nearly all arrows are unlabelled: the sheet puts unit symbols *near* the arrow and does not join them, so `label` says which symbols stand at its head and an author must not attribute the arrow to a unit more firmly than that.

- `POST` with note `landing: <unit>`: a landing; `spanPx`/`span` is the bracket or the arrow (tail to tip) when the sheet draws one. `POST` with note `unit position as drawn`: a unit symbol on VII and VIII ("to noon"). `POST` for OP, AA, AW, CP, Roadblock on the Pointe du Hoc sheets.

- `OBSTACLES` with `gap: true` (Map V): a mark of the legend entry "Gaps cleared in obstacles"; `obstacle` is null (the sheet gives no type).

- `PENETRATION` (closed outline): the hatched blue "Main penetrations". `RESISTANCE` (line, or closed outline for hatched areas): "Enemy resistance" tick lines (VII, VIII), "German resistance, end of D Day" brackets (XII), "Enemy Resistance Areas" (Small-I-5). `POSITION` (closed outline): the blue ovals "Positions, end of D Day" (XII; the line held at dark) and the dashed "Assembly area" (Small-I-4). `TRENCH` is used only for the heavy ticked line of F Company on Small-I-5 and I-6, and means "the line held", not a dug work.

- `BATTERY` at the Pointe du Hoc sheets: the six numbered circles (the sheet prints no calibre).

## Fits (points, RMS, worst, hold-out RMS in metres)

| sheet | points | RMS | worst | hold-out | how |
|---|---|---|---|---|---|
| omahaII | 5 (+2 held out) | 7.9 | 14.8 | 16.2 | road junctions from OpenStreetMap (two also read off the IGN 1947 photograph); roads laid over the sheet agree to about 5 px everywhere |
| omahaV | 10 (+3 held out) | 16.6 | 29.2 | 15.9 | same drawing as II at another aspect, so fitted on the beach strip only: 2 road junctions + 11 strongpoint crescents positioned by II |
| omahaVII | 5 (+1 held out) | 4.1 | 6.4 | 17.9 | 5 road junctions; few points but the OSM roads laid over the sheet agree well |
| omahaVIII | 5 (+1 held out) | 19.5 | 32.5 | 38.7 | 5 road junctions + the D-3 draw road foot; beach strip extrapolated |
| xchannelXII | 11 (+4 held out) | 32.5 | 55.7 | 51.9 | 3 road junctions + 8 crescents positioned by II; smaller-scale schematic; D514 laid over it agrees to about 5 px |
| smallI3 | 7 (+2 held out) | 2.4 | 4.2 | 3.7 | 6 ring features of the IGN 1947 photograph + OP and AA from Small-I-4 (not independent) |
| smallI4 | 8 (+2 held out) | 7.0 | 12.9 | 22.5 | 6 ring features of the IGN 1947 photograph + 2 hedge crossings; 2 hedge points held out |
| smallI5 | 6 (+2 held out) | 4.4 | 6.4 | 3.9 | rotation-scale-shift fit to 4 rings + OP + AA from Small-I-4 |
| smallI6 | 5 (+2 held out) | 3.3 | 3.7 | 4.0 | rotation-scale-shift fit to 4 rings + OP from Small-I-4 |

Each trace file repeats its `fitNote`; read it before using the sheet: it says where the fit is extrapolated.

## The Pointe du Hoc ring identification (read this)

The Small-I sheets are vertical photographs of the bombed headland. A road-and-hedge fit to the IGN 1947 photograph alone left 25 to 80 m of disagreement. Six large ring-shaped features in the IGN 1947 photograph (`ign-1947-pointe-du-hoc.png`, IGN px 1821,757; 1776,641; 1724,558; 1624,617; 1561,682; 1493,747) fall in the same arrangement as the six numbered circles of the sheets (to about 4 m after a similarity fit) and are taken as the same pits. That is an identification by layout only; nothing printed on either image says so. If it is wrong, every Pointe du Hoc position moves by up to 100 m. Two hedge points (the lane meeting the highway, a field corner) held out agree to 29 m and 13 m.

## Sheets in the task not traced, and why

- `hyperwar-cmh-omaha-3-advance-d3-e1.jpg`, `-4-advance-from-easy-red.jpg`, `-5-fox-green.jpg`: not fitted. Air photographs (3, 4) with company symbols and arrows and a sketch with hedgerows (5) with no printed scale; I did not get as far as matching their hedges against the IGN 1947 photographs (`ign-1947-omaha-easyred-colleville.png` covers them). Not judged unfittable: just not done. Their routes are duplicated at a coarser level by Maps VII and VIII.

- `hyperwar-cmh-omaha-6-pointe-du-hoe-rangers.jpg`: not fitted; it has no numbered circles, so it needs its own hedge matching. Its legend (1 Forward position, 2 Position on Pointe du Hoe, 3 German battery, 4 Road block) is in the claims file without coordinates. The Rangers' roadblock is traced from Small-I-4 (`smallI4_roadblock`).

- `hyperwar-cmh-small-I-7.jpg` (the highway position, 08:30 to 20:00) and `-I-8.jpg` (the German night attack, 6/7 "July" as printed, Rangers' positions by name, drawn on a sketch of hedges with a 100-yard bar): not done. **The Rangers' night line is therefore not traced.** I-8 is a sketch, so it would be fitted on the highway, the lane and the hedge corners against the IGN photograph (about 0.73 m a pixel).

- Pointe du Hoc strongpoints of Small-I-2 and the Omaha-2 D-3 draw schematic were outside this task.

- Also left out on the sheets that were traced: Map V "Planned landing sectors" (the dotted brackets at sea) and the sector boundary lines; Maps VII and VIII assembly areas (planned) and the red strongpoint crescents (duplicated by Maps II and XII); Map XII landings, penetrations and axes of advance (the arrows are duplicated by VII and VIII for the morning, not for the afternoon: the afternoon axes of XII are untraced).

## Three things for authors

1. Strongpoints carry no German numbers on any of these sheets (no WN or StP); they are red crescents. Do not name them from these sheets.

2. The arrows on VII, VIII and XII are the historians' summaries of movement, not tracks. Say "the sheet draws a movement from the Hamel-au-Pretre penetration along the D514 to Vierville", not that a named company marched there at a time. Only two times are printed (K Co 116th, "(1400)" on VII; Co L, 16th "(0700)" and "(0815)" at the Pointe du Hoc highway).

3. Map V is stretched against II/VII/VIII away from the beach; trust only its beach strip (landings, gaps, the strongpoints). The one thing it adds is the gaps: two pairs of marks (Dog White/Dog Red boundary; Easy Green) and the stretch "4 gaps in obstacles" on Easy Red, which it does not place singly.
