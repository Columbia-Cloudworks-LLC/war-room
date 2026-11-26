# Fact-check: gettysburg_1863__confederate

Checked against usable dossier claims (quote-check.json). About 95 atomic statements across advisors, 5 nodes, 8 map features, gate (3 choices, 5 ground-truth items, 3 corrections, 2 unplotted), editorial note.
Counts: OK about 84; OVERSTATED 5; UNCITED 1; LEAK 0 (none found); UNSUPPORTED 5 (reworded or cut). Offline check:sources not run.

## Changes
| Where | Before -> After | Reason |
|---|---|---|
| ops_longstreet transcript | "Colonel Long has studied the enemy's centre" -> "Colonel Long can speak to the enemy's centre" (anchor trigger updated) | c007: Long attributes the reconnaissance to Lee, not to himself. UNSUPPORTED |
| ops_longstreet transcript | "attack them where they are, hear me first" -> "You wish me to take Pickett's division and make the attack. I must object." | No quote for the first wording; c013/c014 support the objection. UNSUPPORTED |
| intel_centre transcript | "the absence of the cavalry has made it impossible to obtain accurate information" -> "left us without accurate information of the enemy's movements before this battle" | c049 is Lee's report of 27 June; Stuart was with the army by dawn on 3 July (c050). OVERSTATED |
| log_supply transcript | "Whatever is fired away here cannot soon be replaced" -> "The ordnance train is very limited and the reserve is farther off" | Original wording not in any claim; c055 (Pendleton) supports the new one. UNSUPPORTED |
| ops_plan sourceIds | added npshistory_nps_historical_handbook | Hood/McLaws worn and Heth/Pender last engaged 1 July rests on c062. UNCITED |
| map feature en_round_top | label "Federal force and guns" -> "Federal force on the high rocky hills: the Round Tops" | Sources say a force on the hills (c011); Round Top guns were only a feared possibility (c006). OVERSTATED |
| correction en_round_top | "Not suppressed. Hunt says the assault came under the fire of McGilvery's and Rittenhouse's guns" -> Hunt: Pickett's men drifted under flanking fire from those guns; Alexander doubted the Confederate guns could suppress Federal artillery on commanding ridges (added archive_military_memoirs_confederate) | c142 says Pickett's men, not "the assault", and does not say the guns were on Round Top; c025 is a doubt, not a measurement. OVERSTATED |
| groundTruth item 2 | same Hunt wording tightened to "Pickett's men drifted under flanking fire" | c142 |
| groundTruth item 3 | McGilvery's 41 guns "on the crest beside it" -> "on the crest to the south" | c127/claim text |
| move_left outcome | Longstreet's claim now follows c164/c165 ("quite cut off his guard of Washington", obliged to attack wherever they pleased); "by eight that morning" -> "by 8 a.m. on 2 July" | Date was ambiguous and read as 3 July (c047) |
| stand_defensive outcome | Hunt's "stark madness" now "an advance of 20,000 men ... after the repulse" | c188 is about an advance after the repulse |
| editorialNote | Added that Long places the conference during the morning, not at sunrise, and that the advisors are gathered at one moment for the game | c004; honest about compression of time |
| briefing.sources | now 20 (adds the handbook), copied unchanged from dossier | cited set equals listed set |

## Checked and left alone
- Advisor ranks, posts, ages: Longstreet 42, Pendleton 53 (births 1821, 1809); Long 35 rests on the 1827 birth year (disputed with 1825, already flagged in the note).
- Hindsight: no transcript uses Alexander's later-morning claims (c024 75 guns by 10 a.m., c041 Wright's remark). Pendleton's "nearly sixty guns" and "very early hour" are his own timing (c020). The cannonade, assault, ammunition shortage and Culp's Hill end appear only in the gate.
- Lee's report material (c009, c010, c011, c044, c052, c064) is placed in advisors' mouths as the plan and beliefs of the time; it was written months later, which is flagged in the editorial note.
- Gate outcomes, ground-truth items 1, 4, 5, corrections for en_centre and cs_johnson, unplotted items, and the other map plots match their claims and sources.

## Unresolved
- No claim locates the "weak point" on a map. en_centre is plotted at the clump of trees, a place known only from later events (c141); Long's description is the depression where the Emmitsburg road crosses. Left as SUSPECTED; position is a placeholder.
- Pickett's route (cs_pickett) ends at Seminary Ridge as CONFIRMED (c089: joined on the night of 2 July) while the transcript has him not yet in line (c003); consistent but worth a glance.
- Pendleton, Long and Longstreet speaking in one scene is a staging device, not sourced; Pendleton is not recorded at the meeting (c005).
- Longstreet's objections come from his contested post-war accounts (c014, c015).
- Dossier claims were not edited; no new sources needed.

## Author's follow-up

- log_supply: the fact-checker's replacement line ("The ordnance train is very limited and the reserve is farther off") was removed again. Pendleton's report makes that observation during the cannonade, later on 3 July (a verifier flagged this in round 1), so in a sunrise transcript it would leak hindsight. The node now says only that the batteries were cautioned against waste.

## Staging audit

Scope: only what staging added. Every exhibit (6 reconstructions: 5 NOTEs and the DIAGRAM `sketch_long_centre`; 6 archival items shown, plus `photo_lee_headquarters`, which no beat uses and the stage script leaves out), all 52 beats (gesture, note, focus, highlight, underlay, frame) against their sentences, and the new editorialNote sentences on the chart, period maps, photographs and reconstructions. Each archival image under `public/exhibits/gettysburg_1863/` was opened and looked at; the four maps' Library of Congress catalogue records were re-read (loc.gov item JSON, 2026-11-18). Decision moment: soon after sunrise, 3 July 1863.

Counts (about 145 statements: 28 NOTE lines, 5 headings, 7 diagram marks, 12 reconstruction titles/captions, about 36 archival fields, 52 beats, 5 note sentences): OK about 137; OVERSTATED 5; UNSUPPORTED 3 (all reworded to what the catalogue or claims support, nothing cut); UNCITED 0; LEAK 0 changed (2 borderline, flagged below).

### Changes

| Where | Before -> After | Reason |
|---|---|---|
| staging.json `doc_artillery` line 1 | "Artillery along our entire line to open, as early as possible, ..." -> "... to be prepared to open, as early as possible, ..." | c020: Pendleton says "to be prepared for opening"; the transcript already says so. OVERSTATED |
| staging.json `doc_plan` caption | "The plan for 3 July and how it stood at sunrise, ..." -> "The plan for 3 July and the changes to it spoken of this morning, ..." | Lines 6-7 (Hood and McLaws held back; Heth and two of Pender's brigades under Trimble) are Lee's report of the morning's change (c011, c044), not the state at sunrise; Long puts the conference "during the morning" (c004). OVERSTATED |
| staging.json beat intel_centre[3] note | "Wright, yesterday" -> "the crest of that ridge" | A labelled POINT on en_centre said Wright reached that spot; c039 says only that he gained "the crest of the ridge itself", and en_centre is a placeholder at the clump of trees. OVERSTATED |
| exhibits.json `map_adams_1858` caption | "The Library of Congress copy is imperfect, and its lower edge here is torn." -> "... is imperfect and was later annotated in ink with underlines and place-name changes, which are not part of the printed map." | No tear is visible on the lower edge of the delivered crop; the scan does show hand marks (e.g. "Seven Stars", "Greenmount P.O."), which the LoC record notes ("Annotated in ink: underlines and place name changes."). New claim c202. UNSUPPORTED |
| exhibits.json `map_adams_1858_west` caption | "surveyed by G. M. Hopkins" -> "credited to G. M. Hopkins" | c198 and the record credit Hopkins (with R. P. Smith) and say nothing of who surveyed. OVERSTATED |
| exhibits.json `map_johnson_1862` credit | "Library of Virginia, digitised for the Library of Congress" -> "Map Collection of the Library of Virginia; digital image from the Library of Congress, Geography and Map Division" | The record says the item is in the Library of Virginia's Map Collection; "digitised for" the LoC is not stated. UNSUPPORTED |
| dossier.json c199 | added evidence quotes "Davison, D. H." and "Lithographed, mounted, and varnished by W.H. Rease." | Supports the Franklin map's caption and credit (Davison, Rease), which the existing quote did not. |
| dossier.json | new claim c202 (LOW, SOURCED): Adams copy hand coloured and annotated in ink | Supports the new caption. |
| editorialNote | "fitted to the ground to within about 20 to 60 metres" -> "fitted to the ground with a root-mean-square error of about 20 to 65 metres at their control points, and more in places" | Fit RMS is 64 m (Adams, Gettysburg sheet), 20 m (Adams west), 56 m (Franklin); hold-outs reach 224 m RMS on the Franklin sheet (georeference/README.md). OVERSTATED |
| editorialNote | "The photographs were made after this morning and are marked so." -> "The photographs are from negatives dated 1863, are marked as after the fact, and do not show this morning." | The seminary negative is dated only "1863" (c196); no claim says it was made after 3 July. UNSUPPORTED |

After the fixes: `npm run stage -- gettysburg_1863__confederate` (52 beats, 12 exhibits), `npm run validate:corpus`, `npm run typecheck` and `npm run check:sources` all pass (the new LoC quotes were found on their pages; Encyclopedia Virginia and Gutenberg were unreachable, as before).

### Checked and left alone
- NOTE lines of `doc_longstreet_objections` (c002, c014, c015), `doc_plan` lines 1-5 (c010, c064), `doc_cavalry` (c049, c050), `doc_artillery` lines 2-6 (c020, c021, c052), `doc_supply` (c023, c059): none uses quotation marks, and each stays within its quote.
- `sketch_long_centre`: Seminary Ridge, our batteries (Peach Orchard to Spangler's Woods), Cemetery Hill and the weak point sit on gazetteer or plotted coordinates. The Emmitsburg road vertices are on OSM way 310579878 "Emmitsburg Road" (terrain cache), not in the gazetteer.
- Archival: all six are public domain (published 1858 to 1863; LoC says G&M digitized content is "free to use and reuse"). Maps are dated 1858 and about 1862, before the moment. Both photographs are `afterTheFact: true` and show no outcome: Little Round Top shows an empty rocky slope (plate "No 318"), and the seminary photo shows the building with one civilian on a fence.
- Beats: every highlight matches its sentence. SWEEPs Round Top -> centre (c002), Seminary -> centre or Cemetery Hill (c003, c013), Round Top <-> Peach Orchard (c006), and Pickett's TRACE from Chambersburg (c089) are movements or lines of fire some claim states. No SPAN is used.
- The basemap sentence matches `scripts/terrain/SOUTHERN_PENNSYLVANIA.json` (modern alignments of roads that existed in 1863).

### Could not confirm (flagged, not changed)
- `sketch_long_centre` ARROW "the assaulting column" runs from the Spangler's Woods end of the gun line to the clump of trees. The attack on the centre is the proposal under discussion (c003, c008, c013), but no claim gives where the column steps off. The arrowhead sits on en_centre, a placeholder known from later events (see Unresolved above). It therefore points at the historical target with more precision than the sources give the room.
- "guns on Round Top" (diagram mark 6 and the intel_centre SWEEPs) is placed on Little Round Top, the plotted en_round_top coordinate. Long writes only "Round Top".
- log_supply[6]: the TRACE Seminary -> Cashtown -> Chambersburg for "withdraw through the mountains" uses the road over the mountain named in c117 and the army's line of approach. No claim names a withdrawal route, and the wagon train actually went this way (c104, hindsight, not usable). Consider a focus-only beat.
- log_supply[7]: the CIRCLE on Cashtown (2.5 km) labelled "the mountain passes". No claim says which passes Lee meant, or that Cashtown is one.
- intel_centre[0] shows the Lutheran Seminary photograph with "you have made your own reconnaissance". Nothing sourced ties Lee's reconnaissance to the seminary. The photo is accurate but the pairing may suggest that tie.
- `doc_supply` and its caption ("can neither wait nor withdraw") use Lee's reasons as given for after the first day (c059) in present tense. This is consistent with the transcript the earlier run accepted.
- The "glass negative" and "stereograph" wording in the photo captions rests on the claim texts (c196, c197). The quoted catalogue lines do not contain those words.

### Flags resolved after the audit

- `sketch_long_centre`: the assault ARROW is removed (no claim places the column's start or its exact target); "guns on Round Top" now sits on Round Top (Big Round Top), as Long names it. `intel_centre[5]` no longer highlights the arrow.
- `intel_centre[0]`: the seminary photograph is no longer shown with "you have made your own reconnaissance"; the beat focuses the enemy's plotted positions on the period map. `photo_lutheran_seminary` and its source drop out of the briefing.
- `log_supply[6]` and `[7]`: the route trace through Cashtown and the circle labelled "the mountain passes" are removed; the beats show the 1858 county maps of the mountains with the supply note's lines highlighted.
- `doc_supply` caption reworded so Lee's reasons are attributed to his report rather than stated in the present tense.
- Still open: the photograph captions' "glass negative" and "stereograph" rest on the claim texts, not on the quoted catalogue lines.

### Photograph captions settled, 2026-11-18

The open point above is closed. The Library of Congress records were fetched again (item JSON) and their own medium lines say what the captions say, so no caption changed; the lines are now quoted in the dossier and `check:sources` finds them.

| Exhibit | LoC item | Record's words | Claim |
|---|---|---|---|
| photo_lutheran_seminary | 2018670707 | "1 negative (2 plates) : glass, stereograph, wet collodion."; "Two plates form left (LC-B811-2393A) and right (LC-B811-2393B) halves of a stereograph pair." | c196: both quotes added |
| photo_little_round_top | 2018666301 | "1 negative : glass, wet collodion." (not a stereograph; the caption says only "glass negative") | c197: quote added |
| photo_lee_headquarters | 2018666297 | "1 negative (2 plates) : glass, stereograph, wet collodion."; "Two plates form left (LC-B811-2395B) and right (LC-B811-2395A) halves of a stereograph pair." | c201: medium quote added (the pair note was already quoted) |

`photo_lee_headquarters` and `photo_lutheran_seminary` are still in exhibits.json but no beat shows them, so `npm run stage` leaves them out of the briefing.
