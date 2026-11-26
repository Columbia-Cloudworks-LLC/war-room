# Fact-check: gettysburg_1863__union

Checked against the usable claims in dossier.json (quote-check.json marks 115 usable; the 63 in claims-used.json were all usable). About 120 atomic statements across advisors, 5 nodes, 6 map features, the gate (3 choices, outcome, 5 ground-truth items, 2 corrections, 4 unplotted features) and the editorial note.

Counts: OK about 98; OVERSTATED 9; UNCITED 3 (choice-level sourceIds); UNSUPPORTED 5 (cut); LEAK 0 (one near-leak, see below); wrong source attached 1.

## Changes (before -> after, reason)

| Where | Before -> After | Reason |
|---|---|---|
| commanderTitle | "Major General commanding..." -> "Commanding General, Army of the Potomac" | No usable claim gives Meade's rank; c059/c019 support "commanding" |
| setting.location | "..., Taneytown road, Gettysburg" -> "The Leister house, Gettysburg" | Leister house's road not in any usable claim (UNSUPPORTED) |
| ops_opinions summary | "Most would wait a day" -> "Williams, Birney and Sykes: wait one day" | OVERSTATED; c035/c037: only 3 of the recorded answers say one day, Howard says until 4 p.m. |
| ops_opinions transcript | "This morning General Slocum reported" -> "Earlier today" | c054: Meade ordered it in the morning; time of the report not sourced |
| ops_opinions transcript | "might reach the Taneytown road..." -> "might occupy our lines of communication, the Taneytown road and the Baltimore pike" | c047 says "occupy" |
| groundTruth[2].believed | same "reach" -> "occupy ... his lines of communication" | same (c047) |
| intel_prisoners transcript | cut "set down the regiment of every man" | UNSUPPORTED embellishment (c018 says only prisoners from ~100 regiments) |
| intel_prisoners transcript | cut "which is still coming up from the rear" | Historian's gloss in American Heritage, not shown to be known to Sharpe that night; also edges toward hindsight on Pickett's whereabouts |
| intel_prisoners transcript | "Pickett's are the only troops he has not yet put in" -> "...only troops from whom we have taken no prisoner" | OVERSTATED inference (c018 notes: no prisoner from Pickett's) |
| intel_prisoners transcript | cut "What I cannot give you, sir, is his intention" / "I do not have that for you tonight" -> "What he means to do next is a question for the council, not for the prisoners" | UNSUPPORTED assertions about what Sharpe lacked |
| intel_prisoners transcript | "Halleck has warned that Lee may attempt to turn..." -> "Halleck asked last night whether Lee may not attempt to turn..." | OVERSTATED: c049 is a question sent 1 July 9:15 p.m. |
| log_pipe_creek transcript | Halleck "asks" -> "asked last night" | c049 dated 1 July |
| log_trains summary | "All trains are at Westminster. Supplies will answer..." -> "All trains ordered to Westminster. Plenty of supplies, Ingalls thinks..." | OVERSTATED (c052 is an order; c016 carries "I think") |
| log_trains transcript | "trains have been sent to the rear" -> "were directed to the rear" | c052 says "directing all trains to be sent" |
| log_trains transcript | "Meigs expects us to have a depot" -> "Meigs wrote that if this movement succeeds we will probably have a depot" | c016 is conditional and "probably" |
| log_trains transcript | "So the army is not obliged to move tonight for want of supplies" -> "On that footing, supplies do not oblige us to move tonight" | c016 is a 1 July judgement; marked as inference |
| mapFeature us_westminster | "trains and base of supplies" -> "base of supplies, trains ordered here" | OVERSTATED (location of trains not established) |
| mapFeature en_seminary | "Lee's army: Seminary Ridge" -> "Confederate forces: Seminary Ridge" | c087 says "Confederate forces"; Ewell's troops were at Culp's Hill |
| stay_defend rationale | "most of the generals would wait at least a day" -> "Williams, Birney and Sykes would wait the attack for a day" | OVERSTATED |
| stay_defend sourceIds | + civilwar_official_records_ser_2, americanheritage_americas_unknown_intell, army_col_george_h | UNCITED: rationale rests on c035/c036/c018 |
| retire_pipe_creek rationale | "Hancock says the army cannot wait long" -> "Newton warns that waiting gives the enemy a chance to cut the line" | Misleading: Hancock explicitly rejected giving up the field (c037); Newton's remark is c036 |
| retire_pipe_creek sourceIds | + civilwar_official_records_ser, _series_2, _ser_2, archive_battles_leaders_civil_2 | UNCITED: rationale rests on c015, c038, c036, c075 |
| retire_pipe_creek outcome | "No source can say what a retreat..." -> "...cannot be known"; Butterfield's quote now includes "but it was settled to remain" | Overbroad absence claim; c174 quoted selectively |
| stay_attack outcome | "No source assesses a Federal attack..." -> "...cannot be known" | Overbroad absence claim |
| stay_attack sourceIds | + civilwar_official_records_ser_2, civilwar_official_records_ser | UNCITED: Howard (c037), Gibbon/Newton (c036), Halleck telegram (c015) |
| groundTruth[1] sourceIds | removed nps_high_water_mark | Wrong source: the item rests on c041, c039, c145 (ABT figures), not the NPS casualty page |
| editorialNote | Ingalls' words "from his telegram, Meade's dispatches and Hunt's account" -> also circular, testimony, Halleck's dispatch | Note did not list all sources his lines draw on |

Node transcripts are now 189, 187, 172, 179 and 185 words. All triggerTerms are verbatim in their transcripts. briefing.sources was left unchanged: it still equals the set cited (validator confirms).

## Checked and left alone
- Advisors: Butterfield (Maj. Gen., b. 1831, age 31), Sharpe (Col., b. 1828, age 35; birth month not sourced, so 34 is possible), Ingalls (Brig. Gen., b. 1818, age 44) match c019/c021/c022/c023.
- Council questions (c006), the seven recorded answers (c035-c037), 58,000 effectives (c039), 100,000 estimate (c041), Sixth Corps march (c053), Sickles wounded and "repulsed at all points" (c044), Halleck telegram quotes (c015, c049), Pipe Creek line (c051, c075), Hunt's ammunition (c017), Slocum's ground (c054), fighting on the right during the sitting (c003).
- All gate outcome figures and quotes (c012, c013, c115, c117, c130, c136, c138, c141, c145, c147, c169-c182), ground-truth items, corrections and unplotted features (c081, c084, c087, c088, c091, c129).
- Map positions match gazetteer.md.

## Not resolved / caveats
- Ingalls and Sharpe are not in Gibbon's list of the twelve present (c005); the editorial note says so. Their on-stage presence is a reconstruction, not a sourced fact.
- Birney's "Third Corps used up" (c038) is his answer in the vote, but Butterfield reports it in the opening node, before the vote. Kept (same night, cited), but chronologically loose.
- c115 (Culp's Hill fighting "until near 11 o'clock") has no date in the quote; it is taken as the morning of 3 July.
- c087 (Seminary Ridge) is Longstreet's statement about the morning of 3 July, used as the 2 July belief plot; it is kept at PROBABLE and the label softened.
- Gate says "Meade stayed and awaited the attack": supported only indirectly by c012/c013 and the 3 July outcomes; no claim states the decision in words.

## Staging audit, 2026-11-18

Scope: step 2b of the fact-check skill, on what staging added, by a reviewer who did not stage the briefing. Every exhibit (8 archival: 3 map sheets and 5 photographs; 8 reconstructions: 6 NOTEs, the TABLE `doc_council_replies` and the DIAGRAM `sketch_pipe_creek`), all 51 beats (gesture, note, focus, highlight, underlay, frame) against their sentences, and the editorialNote sentences on the chart, period maps and photographs. Every image under `public/exhibits/gettysburg_1863/` that this briefing uses was opened and looked at (the Leister house crop also enlarged); all seven Library of Congress catalogue records were fetched again as item JSON on 2026-11-18. Decision moment: the council at the Leister house, night of 2 July 1863.

Counts (about 180 statements: 22 NOTE lines, 21 filled TABLE cells, 7 headings and column sets, 7 diagram marks, 16 reconstruction titles and captions, about 48 archival fields, 51 beats, 4 note sentences): OK about 157; OVERSTATED 12 (9 gestures, 2 captions, 1 note sentence); UNSUPPORTED 4 (2 diagram arrows, 1 caption phrase, 1 note sentence); claim text ahead of its quotes 7 (quotes added, nothing reworded); LEAK 0.

### Changes

| Where | Before -> After | Reason |
|---|---|---|
| staging.json `sketch_pipe_creek` | ARROW "railroad to Baltimore" (Westminster to 39.4899, -76.8804) removed; the Westminster mark now reads "Westminster: base, railroad to Baltimore" | The arrow's end was a point 30 per cent of the way to Baltimore, not a gazetteer or terrain coordinate, and a railroad is not a movement. c075 supports the words, which stay. UNSUPPORTED |
| staging.json `sketch_pipe_creek` | ARROW "withdraw" (Gettysburg to 39.645, -77.06) removed | The end point was estimated. The circular of 1 July (c051) speaks of withdrawing from the army's positions of that day, not from Gettysburg, and no claim gives a route. UNSUPPORTED |
| staging.json log_pipe_creek[1], [2] | sketch highlight [6,1,2,0] -> [1,2,0]; [3,4] -> [3] | Follows the two removed marks; sentence 1 no longer lights a withdrawal from Gettysburg while quoting the circular. |
| staging.json `doc_state_of_army` caption | "The chief of staff's summary, set out from Meade's dispatches and testimony and the note of strength that closes the council minutes." -> "A summary set out for this briefing from Meade's dispatches, report and testimony and from the council minutes: Birney's remark on the Third Corps and the note of strength that closes them." | No claim says Butterfield drew up such a summary; the lines also rest on Meade's report (c053) and Birney's remark (c038), which the caption did not name. OVERSTATED |
| staging.json `doc_council_replies` caption | "Each general's answers to the three questions, ..." -> "Answers of eight of the generals to the three questions, ..." | The table has eight of the nine generals who voted and leaves Gibbon's third answer blank, because the claims for Sedgwick and for that answer (c009, c011) are not usable. OVERSTATED |
| staging.json ops_council[9] | SWEEP Leister house -> Westminster, "nearer the base" -> POINT at both, "remain, or retire nearer the base?" | The question (c006) names a position "nearer its base", not the base, and no route. |
| staging.json ops_council[10] | SWEEP Second Corps -> Seminary Ridge -> POINT at Seminary Ridge, "attack, or wait the attack?", our two plotted corps in focus | The sweep drew an axis of attack from the Second Corps that no claim states. |
| staging.json ops_opinions[9] | SWEEP Seminary Ridge -> Round Top -> Powers Hill, "to our left and rear" -> POINT at the Taneytown road and the Baltimore pike, "our lines of communication" | c047 names the movement and the two roads but no route; Round Top is not in the sentence and Powers Hill rests only on c076, which is not usable. The two new places are vertices of the generated terrain roads. |
| staging.json intel_prisoners[10] | SWEEP Seminary Ridge -> Frederick, "turn your left?" -> POINT at both, "cut you off from Frederick?" | Halleck (c049) asks whether Lee may cut Meade off from Frederick; he does not send Lee to Frederick. |
| staging.json log_trains[0] | SWEEP Leister house -> Westminster, "the trains" -> POINT at Westminster, "the trains: to the rear, at Westminster" | c052 gives the destination only; the trains did not start from the Leister house. |
| staging.json log_trains[3] | SPAN Leister house -> Westminster, "to the base" -> no gesture, Westminster in focus | A SPAN shows a distance; the sentence gives none and no at-the-time claim states one (c175 is hindsight testimony). |
| staging.json log_trains[7] | SWEEP Leister house -> Pipe Creek line -> TRACE of the plotted Pipe Creek line | No usable claim routes a retirement from Gettysburg to that line. |
| staging.json log_pipe_creek[4] | SWEEP Westminster -> Frederick, "a better base?" -> POINT at both, "a better base than Westminster?" | A choice between two places (c049), not a movement. |
| staging.json log_pipe_creek[6] | SWEEP Leister house -> Pipe Creek line, "give up this field?" -> POINT at the Leister house with the line in focus, "give up this field to gain that line?" | As log_trains[7]. |
| staging.json `places` | added `taneytown_road` (39.80632, -77.23035) and `baltimore_pike` (39.80689, -77.21628) | Vertices of the terrain lines "Taneytown Road" and "Baltimore Pike"; recorded in gazetteer.md. |
| exhibits.json `map_adams_1858` caption | "... is imperfect, and its lower edge here is torn." -> "... is imperfect and was later annotated in ink with underlines and place-name changes, which are not part of the printed map." | No tear shows on the delivered crop; ink additions do ("Seven Stars", "Greenmount P.O."), and the record notes them. Same wording as the Confederate briefing. New claim c195. UNSUPPORTED |
| dossier.json c195 (new, LOW, SOURCED) | Adams copy hand coloured and annotated in ink | Supports the new caption. |
| dossier.json c188 | added quotes "Shows election districts and landowners." and "Baltimore : lith. by A. Hoen & Co., [1862]" | Caption and credit of the Carroll sheets said this; the quotes did not. |
| dossier.json c016 | added quote "Supplies of shoes are on the cars. M. C. MEIGS, Quartermaster-General." | `doc_supply_wires` caption calls Meigs Quartermaster General. |
| dossier.json c190 to c194 | added the catalogue's medium line and, for the two-plate items, its "halves of a stereograph pair" note; claim texts now say what the record says | See "Photograph captions" below. |
| corpus editorialNote | "fitted to the ground to within about 60 to 220 metres" -> "fitted to the ground with a root-mean-square error of about 65 to 215 metres at their control points, and more in places" | Fits are 64 m (Adams), 216 m (Carroll west) and 129 m (Carroll east) RMS; the worst control point is 427 m (georeference/README.md). OVERSTATED |
| corpus editorialNote | "The photographs were made after this night and are marked so." -> "The photographs are from negatives dated 1863, are marked as after the fact, and do not show this night." | The seminary negative is dated only "1863" (c193); no claim says it was made after 2 July. UNSUPPORTED |

After the fixes: `npm run stage -- gettysburg_1863__union` (51 beats, 16 exhibits). The changed sentences were shot and looked at: ops_council 9 and 10, ops_opinions 9, intel_prisoners 10, log_trains 0, 3 and 7, log_pipe_creek 1, 2, 4 and 6. Two notes were shortened or moved to stay clear of the exhibit tray, and a POINT at the Pipe Creek FRONT feature (which marks only its Middleburg end) was replaced as above.

### Photograph captions: "glass negative" and "stereograph"

Settled from the catalogue records. No caption changed; the words now rest on quotes that `check:sources` finds.

| Exhibit | LoC item | Record's medium | Caption words kept |
|---|---|---|---|
| photo_leister_house | 2018666296 | "1 negative : glass, stereograph, wet collodion." | "glass negative", "Detail of the plate" |
| photo_federal_centre | 2018666303 | "1 negative (2 plates) : glass, stereograph, wet collodion."; "Two plates form left (LC-B811-2384A) and right (LC-B811-2384B) halves of a stereograph pair." | "stereograph negative", "One half of the stereograph pair" |
| photo_little_round_top | 2018666301 | "1 negative : glass, wet collodion." (not a stereograph) | "glass negative" |
| photo_lutheran_seminary | 2018670707 | "1 negative (2 plates) : glass, stereograph, wet collodion."; "Two plates form left (LC-B811-2393A) and right (LC-B811-2393B) halves of a stereograph pair." | "stereograph negative", "One half of the stereograph pair" |
| photo_confederate_prisoners | 2018666315 | "1 negative (2 plates) : glass, stereograph, wet collodion."; "Two plates form left (LC-B811-2288B) and right (LC-B811-2288A) halves of a stereograph pair." | "stereograph negative", "One half of the stereograph pair" |

### Checked and left alone
- NOTE lines: `doc_state_of_army` (c038, c039, c044, c045, c053), `doc_three_questions` (c006, the minutes' own words and heading "Questions asked"), `doc_halleck_wires` (c015, c044, c049: all five quotations are character for character), `doc_prisoner_finding` (c018, c041), `doc_supply_wires` (c016, three exact quotations), `doc_ammunition` (c017, c019).
- TABLE `doc_council_replies`: all 21 filled cells are the minutes' words (c035, c036, c037).
- `sketch_pipe_creek`: the line and the four points sit on gazetteer coordinates (c051, c075).
- Archival: maps are dated 1858 and 1862 and the Library of Congress says its Geography and Map digitised content is "free to use and reuse"; the photographs carry "No known restrictions on publication". All five photographs are `afterTheFact: true`. None shows dead, graves or wreckage: the Leister house crop shows the house, picket fences and a field wall; the view from Little Round Top and the Little Round Top slope show empty ground; the seminary view shows the building and one civilian on a fence; the prisoners stand by a pile of logs.
- Beats: every highlight is the line being spoken. TRACEs of "our line" (c065, c066, c087, c099), of the railroad between Union Bridge and Westminster (c016), of the plotted Pipe Creek line (c051) and of the Taneytown road and Baltimore pike (c047; places on the terrain roads) are lines, not movements. The one SWEEP left, log_pipe_creek[3] Leister house -> Westminster, is Meade's own "I shall fall back to my supplies at Westminster" (c015).
- No beat on a node with overlay NONE shows the enemy feature; Seminary Ridge is pointed at as a place (c087).

### Could not confirm (flagged, not changed)
- `photo_leister_house`: the crop keeps a gap in the shingles at the roof ridge and leaning, broken fence panels. The house was under fire on 3 July, so these may be battle damage, which would be an outcome; nothing in the frame or the record identifies them as such. The dead horses of the full plate are outside the crop.
- `photo_lutheran_seminary` is shown at intel_prisoners[7] over the plot "Confederate forces: Seminary Ridge". No claim says the seminary building stands on that ridge or was in enemy hands, and the view is from ground the enemy held that night. The Confederate briefing dropped the same photograph for a similar reason.
- `photo_confederate_prisoners` is shown while Sharpe speaks of the prisoners of 1 and 2 July. The record dates the negative only "July 1863"; these three men may have been taken later. The caption claims nothing more than the record.
- `photo_little_round_top` at "He has attacked both of our flanks": no usable claim says the attack on the left fell on Little Round Top (c073 is not usable); the hill is shown as the left of the line (c087, c099).
- `doc_council_replies`: Gibbon's third cell is blank and Sedgwick has no row, because c009 and c011 are HIGH and not verified. Verifying them would complete the table.
- ops_opinions[7]: the CIRCLE of 0.55 km for "the ground in his front" is centred on the Twelfth Corps plot, not on ground in front of it; c054 gives no extent.
- log_trains[7] and the transcript's "the ground has been chosen": c050 (a battlefield "being selected") is not usable; the sentence rests on c051 and c075.
