# Fact-check: waterloo_1815__french

Method: every atomic statement in advisors, node summaries and transcripts, map features, the decision gate, ground truth and the editorial note was compared with the dossier's usable claims and quotes. No new research; unsupported statements were cut. Edited only `public/corpus/waterloo_1815__french.json`.

Statements checked: about 115. OK 103, OVERSTATED 3, UNCITED 0, LEAK 5, UNSUPPORTED 3 (one statement counted in two classes where noted).

## Changes

| Where | Before -> After | Class and reason |
|---|---|---|
| ops_english transcript | Full French array (first line, d'Erlon's corps and cavalry at La Haye/Papelotte, Lobau, Guard, Kellermann, Milhaud) -> only Second Corps composition (Jérôme, Foy, Bachelu) | LEAK. The array comes from Ropes/Siborne's order of battle; c012 has only Reille's corps up at nine and c088 has the formation complete about 11. It could not be true at 8 am. |
| mapFeatures | `fr_first_line` ("First line: Reille left, d'Erlon right", CONFIRMED) removed | LEAK, same reason. |
| editorialNote | Dropped "describes the array as ordered" | No claim says it was ordered. |
| ops_english | "as Wellington knows how to post it" cut | UNSUPPORTED by any usable claim (c006 lacks it, though the phrase is in Houssaye's text). |
| intel_genappe | "they would come upon our right, where Count d'Erlon's cavalry is watching" cut; anchor `a_int_ops` and the two Ropes source ids removed | UNSUPPORTED inference plus formation leak. |
| intel_genappe | "Marshal Ney reports" -> "Word from the outposts" | LEAK (timing). Ney's report came as he entered mid-conference (c002); the outposts report is c029. |
| wx_ground | Artillery officers "report it will soon be possible to manoeuvre" cut | LEAK (timing). c010 places it after Drouot's advice. |
| wx_ground | "and Your Majesty is one too" cut | UNSUPPORTED; only c140 (a hindsight claim) says Napoleon was an artillery officer. |
| staff_grouchy | Soult stating Napoleon's "Fleurus, two days, Grouchy on their heels" -> Soult's own judgement (c023) | LEAK (timing). c009 is Napoleon's reply to Jérôme, given later in the conference. Still in the gate as belief. |
| staff_army | "he has not moved" cut | OVERSTATED; contradicted by the next sentences (reports of retreat, c029). |
| gate prompt | "Grouchy is at Gembloux", "the English stand" -> "wrote from Gembloux last night", "you judge that the English will stand" | OVERSTATED; the staff knew a 10 pm letter and a 1 am judgement (c024, c028). |
| attack_now outcome | "begun early" -> "about six or seven o'clock"; Clausewitz clause tied to 6-7 am | OVERSTATED; c134, c136, c137 are about a 6-7 am start, not "at once". |
| recall_grouchy outcome | Shaw Kennedy "answers" -> "argues" | OVERSTATED; Kennedy (1865) predates Ropes (1892). |
| wait_ground outcome, historicalOutcome | "Napoleon waited for the ground" -> "put the attack off", reasons attributed to Clausewitz and Chesney | OVERSTATED; the ground as the true reason is disputed (c011, c142). |

Transcripts now 140-183 words.

## Notes
- Reille's remark is disputed (c007); the editorial note discloses it, so the transcript was left.
- Drouot's "at daybreak the weather was so frightful" is from his later Peers testimony (c010). Kept as his stated view.
- Map coordinates were not re-derived; they follow `gazetteer.md` (modern centroids). The `fr_grouchy` correction position (50.6145, 4.7205) is an estimate for Sart-les-Walhain that I could not confirm.
- Cuts that matter: the French order of battle is gone from Reille's report and the map.

## Validation
`npm run validate:corpus` and `npm run typecheck` pass. `check:sources` not re-run (no dossier change).

## Staging and exhibits audit (2026-11-18)

Scope: only what is new since the audit above. Checked were the 10 reconstructions (captions, headings, every line), the 4 archival exhibits (catalogue claims, licence, dating, hindsight; each image opened), all 50 beats with their gesture refs and notes (`npm run stage -- waterloo_1815__french --sentences`), and the editorialNote. Transcripts, advisors, gate and map features were not re-audited.

Statements checked: about 125. OK 115, OVERSTATED 6, UNCITED 1, LEAK 0, UNSUPPORTED 3 (one saved with a new source, two cut).

Reconstructions: every quotation-marked passage in all 10 reconstructions was matched character for character (allowing for curly quotes) against a usable dossier quote (c001, c004, c006, c008, c010, c012, c018, c021, c023, c024, c025, c028, c029, c030, c034, c049). The unquoted paraphrases rest on claim texts (c006, c008, c017, c024, c025, c029, c035, c043, c050). The exhibits' sourceIds include a source of each claim. Nothing in them is hindsight: c043 is used only for the names of the three divisions, not their positions in the line.

Archival: the Capitaine sheets 36 and 37 and the field crop (the north-east section of sheet 36) show the places their captions name (Enghien, Hal, Nivelles, Genappe, Soignes; Wavre, Gembloux, Pervez, Jodoigne; Waterloo, Mont-St-Jean, Braine-la-Leude, Planchenoit, Ohain). Their dating (circa 1795) comes from the catalogue, the Commons page shows CC BY 4.0 (LABW template), and they predate the battle with no outcome drawn. The Genappe print is CC0, dated 1650-1750, and correctly marked `afterTheFact: false`. The georeference misfits are 334, 243 and 190 m, which matches the note's "about 190 to 330 metres".

Beats: every gesture is a POINT. Each one's places are named in its sentence or are the plotted feature it is about. The notes quote or condense the sentence. No gesture shows anything the staff did not know at about 8 a.m. (no Prussian approach, no later positions).

| Where | Before -> After | Class and reason |
|---|---|---|
| exhibits.json, map_capitaine_nivelles and map_capitaine_perwez captions | "Capitaine's reduction of the Ferraris survey" -> "Capitaine's map drawn after Ferraris's" | OVERSTATED: the catalogue says "dressée d'après celle de Ferraris", which says nothing of a reduction |
| same two captions | "The copy is mounted in four sections on cloth." -> "The scan shows the copy in four mounted sections." | UNSUPPORTED: no source says cloth; the four sections are visible on the scan |
| exhibits.json, print_genappe_castle title and caption | "Castrum Genappe" -> "Castrum Genapiense" (inscription on the plate), "catalogued as Castrum Genappe", plus "long before 1815" | OVERSTATED: the plate reads CASTRUM GENAPIENSE; the Rijksmuseum title differs |
| staging.json, ops_english sentence 5 | focus site_caillou removed (the doc_second_corps exhibit still shows) | OVERSTATED: the sentence does not name Le Caillou, and highlighting it implied a position for the Second Corps |
| editorialNote | "reduction of the Ferraris survey of the Austrian Netherlands" -> "Capitaine's map of Belgium drawn after Ferraris's"; scans credited to the Landesarchiv Baden-Württemberg | OVERSTATED: neither the reduction nor the Austrian Netherlands is in the dossier |
| editorialNote | "The prints are from the Rijksmuseum (CC0); views made after the battle are marked as after the fact and show the places only." -> "The print of Genappe castle is from the Rijksmuseum (CC0) and dates from 1650-1750; it shows the place only, not the inn or anything of 1815." | OVERSTATED or inapplicable: this side has one print, made before the battle |
| editorialNote | "Lion's Mound (built later)" -> "(raised in 1820-26)" | UNSUPPORTED, saved: new source `wikipedia_lions_mound` and claim c159 (HINDSIGHT, used only in the note) |
| editorialNote | duplicate sentence "Positions are those of the places the sources name." removed | redundant; the chart sentence already says it |
| dossier c155, c157 | added the quote "gravé par la c[itoy]ene Bellanger" | UNCITED: the exhibit credit names the engraver Bellanger, which no evidence quoted |

Notes and uncertainty:
- "the present-day line of chaussées that existed in 1815" is kept. The dossier names the Brussels or Charleroi turnpike (c001, c041) and the c.1795 sheets show the chaussées, but the dossier has no claim covering each road drawn in `scripts/terrain/BELGIAN_BRABANT.json`.
- "Root-mean-square error" figures come from the georeference fits, not from a source.
- The field-crop georeference (243 m) sits inside the stated range. The sheet 36 fit (334 m) is rounded to 330.
- These exhibits and images are shared with waterloo_1815__anglo_allied, whose captions were not touched.
- `check:sources` was not re-run. The three new quotes were each confirmed on their live pages by fetch.

Validation: `npm run stage -- waterloo_1815__french` (50 beats, 14 exhibits), `npm run validate:corpus` and `npm run typecheck` all pass.

Follow-up (aligned with the Anglo-Allied audit): map credits "engraved by Bellanger, Paris" → "engraved by Bellanger" (no dossier quote holds Paris); editorialNote "present-day line of chaussées that existed in 1815" → "the present-day line of the Charleroi and Mons roads and of the rivers" (no claim says every drawn road existed in 1815; the new wording names what the terrain draws).
