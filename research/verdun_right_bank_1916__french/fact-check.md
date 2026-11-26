# Fact-check: verdun_right_bank_1916__french

Independent audit, 19 November 2026, against `dossier.json` (usable claims only), the cached source pages (Giraud, Mangin, Bidou, Heuzé, Jollivet, Commons and Library of Congress records), every exhibit and portrait image, and screenshots in `.shots/`. Decision moment: Castelnau at Avize, about 05:45 on 25 February 1916.

## Counts

About 260 atomic statements checked (advisors, 5 nodes, 12 features, 17 exhibits incl. 10 reconstructions, 2 weather pictures, 48 beats, portraits and flag, gate, ground truth, map corrections, editorial note).

| Class | Count |
|---|---|
| OK | ~226 |
| OVERSTATED | 9 |
| UNCITED / quote lacking (exhibit records) | 6 |
| LEAK | 0 |
| UNSUPPORTED or wrong mouth | 19 |

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| Node `ops_reserves` (Langle de Cary) | Ten sentences on reinforcements, Pétain's staff, "on your proposal", the new army's mission | Node renamed `intel_reserves`, spoken by Herr, seven sentences: six divisions to reinforce the RFV (Bidou), two corps on the 20th (Bidou), the Twentieth Corps hurried up (Pétain), the 156th to Beauzée, Regret at 01:00, forts full (156e history) | Wrong mouth: none of these is something Giraud, Mangin, Pétain or Madelin says Langle said, ordered or saw. Herr may state his own command's documented moves |
| same | "The First Corps began detraining yesterday, and the Thirteenth begins today"; "Pétain was ordered to send his staff to Bar-le-Duc"; "On your proposal, his troops are to concentrate on the left bank"; the army's mission | cut from the nodes (still in the third choice's rationale and the hold choice's rationale, where the narrator speaks) | Not Herr's command or knowledge; Chantilly's decisions of the 24th |
| same | "Its 156th Infantry" | "The 156th Infantry" | Membership of the Twentieth Corps rests only on c242 (HIGH, unverified) |
| Reconstruction `doc_reinforcements` | rows for 1st Corps, 13th Corps, Pétain's staff | removed | Follow the node |
| Reconstruction `doc_petain_army` | exhibit | removed | Its sentences were cut |
| `intel_line` summary | "battalions are down to a few hundred men" | "Two battalions ... are down to 124 and 253 men" | Small field stronger/vaguer than the claim |
| c287 (Chaume wood, Chambrettes) | 164e history only | + two quotes from the communiqué text Jollivet prints (FOUND) | So Herr's line rests on a document of his command's reporting, not only the later regimental history |
| Gate, hold choice outcome | "Giraud and Bidou make it Castelnau's own message, and their wordings differ" | "...; Bidou's wording differs" | Giraud's and Mangin's wordings are the same; Bidou's differs |
| Gate, third choice outcome; historicalOutcome | "That evening Joffre telegraphed ... court-martialled" | "That evening, Mangin writes, Joffre telegraphed ..." | Disputed point attributed (c180 is Mangin's dating) |
| groundTruth 1 (Douaumont) | "It never was. Pétain writes ..." | "Pétain writes ..." | Pétain says only that the order had not been carried out when the Germans came |
| groundTruth 2 | "was to move forward only on the night of the 25th" | "on the night of the 25th" | "only" is glue |
| groundTruth 4 believed | "ordered them back at 20:00 on the 24th" | "and, Pétain writes, ordered them back at 20:00 on the 24th" | Disputed hour attributed |
| Correction `unit_douaumont` | "No garrison came." | "Pétain writes that the order to man it had not been carried out when the Germans came; ..." | Overstated |
| editorialNote | "Bidou the night of the 24th to 25th, Pierrefeu the evening of the 25th" | other datings "left out pending verification" | c210 and c163 are HIGH and unverified |
| editorialNote | third option "(Pierrefeu, Bidou, Giraud)" | "(Giraud, Bidou, Madelin)" | c151 (Pierrefeu) unverified; c009 (Madelin) verified |
| editorialNote | "no record ... survives online" | "no record ... was found online" | Unsourced negative |
| editorialNote | handwritten "1916.3." on the Heymer sheet "may be a library mark" | removed; Commons' 1915 only | No date beyond the catalogue's; read off the image without a printedOn claim |
| editorialNote | "it draws no roads or railways, the Meusien included" | "The lines and relief of the plain chart are modern open data, not period mapping, and the Meusien narrow-gauge line is not drawn." | Stays true whether or not roads and railways are added to the VERDUN terrain file |
| editorialNote | Herr's sources listed partially | names every source of his lines, the two regimental histories "written later ... not known to have reached him that night", and that ages come from birth dates | Disclosure |
| Beat `ops_avize` #6 | SIGNAL Chantilly → Avize, "Joffre's telegram" | SIGNAL to Avize only | Pétain prints no place of sending (c104) |
| `doc_langle_situation` caption | "Pétain notes that the Woëvre order's own text is not quoted" | "Pétain does not quote the Woëvre order's own text" | Pétain says no such thing |
| `doc_right_bank_24` caption / row | "no such table survives"; Chaume row "164e history" | "Drawn up here from those accounts"; "communiqué; 164e history" | Unsourced negative; new evidence |
| `doc_motor_problem` | « dans la boucle d'Aubréville » ; « au grand maximum, 800 tonnes par jour » | plain English for the loop; « au grand maximum, de 800 tonnes par jour » | Guillemets must hold the source's exact words (source prints "Aubrévilie" and "de 800") |
| Exhibit `photo_chateau_humbert_dugny` | credit "Cidoli (publisher)"; caption 'Dugny. - Château Humbert' | credit "Unknown author, via Wikimedia Commons"; record title 'Dugny.Château Humbert'; 1916 Berthelé record described accurately | "Cidoli, édit." is read off the card (no printedOn claim); the record's own title differs |
| Exhibit `photo_douaumont_lagrange_1916` | "It shows the place, not a result." | "Shown for the place only; it may have been taken later." | The image shows shell-torn ground; afterTheFact |
| Exhibit `map_heymer_festung_verdun_1915` | "with an error of 100 to 300 metres" | hold-out points "about 170 metres off on average, the worst about 335 metres" | georeference README: hold-out RMS 174 m, worst 335 m |
| Exhibit `photo_kahn_verdun_snow_1916` | entry in exhibits.json, c324 in claims-used.json | removed (image file left) | Unused |
| Portrait INTEL identification | "... as a general of division" | dropped | Read off the uniform, not in the record |
| Portrait LOGISTICS identification | "the other Commons photographs are from 1932" | dropped | Unsourced |
| Dossier, LOW claims | c322, c327, c334 quotes lacked photographer, dates, scale, publisher, original holder | added verbatim quotes from the records (all FOUND) | Captions and credits must rest on the catalogue quote |

## Cuts that matter for the experience

- Langle de Cary now speaks one report (Avize); the reinforcements report is Herr's. The player no longer hears in a report that Pétain's staff were ordered to Bar-le-Duc or that his army is to gather on the left bank; this is still in the third choice's rationale.
- The editorial note no longer gives Bidou's and Pierrefeu's datings of the Woëvre withdrawal.

## Checked and left as is

- Langle's Avize report: every sentence rests on Giraud (c273, c270), Pétain (c278, c279, c104, c105, c280) or Mangin (c277, dated the 24th in Mangin's text).
- Herr's line and forts reports: the 164e strengths (c252) and rifle pits (c290) come from the later regimental history; kept as his command's documented facts, disclosed in the note. The artillery figure is labelled as at the opening of the battle (21 February).
- Doumenc: Heuzé's context places the commission's creation on the 20th ("le premier obus allemand allait tomber le lendemain matin"), and the road reserved, the cantons and the regulating plan were all settled by then; mud from the 21st. Nothing after 05:45 on the 25th.
- Bidou c314 (time to organise the right bank on the 25th) is Bidou's account of the reasoning at the Centre Group's headquarters, so it can stand in the hold rationale.
- Counterfactuals: only named assessments (Pétain c309, c135, Falkenhayn c134, Mangin c310, Crown Prince c313), each followed by "unknowable".
- Weather: the flood (c270, "la Meuse est débordée", drawn along the Meuse from Samogneux to Verdun) and the road mud (c305, "le 21, par une effroyable boue", Bar-le-Duc to Verdun) both say what was reported; the outlines are reconstructions and the note says so.
- Images opened: all six remaining photographs and maps, the four portraits; the Heymer caption names it a German commercial sheet after the French staff map, dated only 1915 (Commons).

## Restorable by verification

- c210 (Bidou: Woëvre move in the night of 24-25) and c163 (Pierrefeu: evening of the 25th): would restore the three datings in the note.
- c151 (Pierrefeu: Chantilly's 20:30 meeting on the GAC's report): would restore Pierrefeu among the sources for the third option.
- c242 (156e in the 78th Brigade, 39th Division, XX Corps): would allow "Its 156th Infantry".
- c216 / c172 (Giraud: telephoned to Chantilly, "probably the right bank"): already covered by verified c273 and c274.
- Not used, being verified now by another round: c319, c167, c069, c070, c294, c304, c081, c173.

## Not done

- Portrait INTEL `dated` 1915 rests on the Commons Date field, which the portrait claim's quote does not contain (the page does say 1915).
- Screenshots: viewed a sample (ops_avize-02, intel_line-04, intel_forts-08, log_road-07) and re-shot the new `intel_reserves` node (viewed -04); the other nodes were not re-shot after the edits (their beats changed only in the Joffre SIGNAL and exhibit captions). The stale `ops_reserves-*` shots were removed.
- No verifier subagents were run.

## Re-validation

- `npm run check:sources -- verdun_right_bank_1916__french`: 340 live claims, 135 usable, every usable claim found or verified.
- `npm run validate:corpus`: passes, sides current. `npm run typecheck`: passes.

## Depth (after the audit)

```
measure                              this  median       range
advisors                                3       3         1-4
nodes                                   5       5         3-6
transcript words                      842     864    276-1125
words per node (median)               186     170      83-211
anchors per node                      2.8     2.6     1.7-3.2
map features                           12       9        4-22
sources cited                          36      28       13-46
beats                                  48    47.5       20-61
archival photographs/documents          5       2        0-12
archival maps                           2       0         0-4
reconstructions                        10     7.5        3-18
weather pictures                        2       0         0-2
ground truth items                      7       5         4-7
editorial note words                  484     345     169-456
MISSING: nothing   LOOK AT: nothing
```

---

# Works pass fact-check (20 November 2026)

Independent audit of the works pass (trench-warfare detail) and of the whole `replay`, against `dossier.json` (usable claims only: 255 of 496), the cached source pages (Madelin, Bidou, Jollivet, Pétain, Giraud, Mangin, Heuzé, the 362nd, 164th and 156th Infantry histories, the Crown Prince, the Reichsarchiv text), the trace files in `research/verdun_1916__common/works/traces/` and the staged exhibits. Decision moment unchanged: Avize, 05:45 on 25 February 1916, before the fall of Fort Douaumont.

## Counts

About 230 atomic statements checked: node `intel_works` (10 sentences and its summary), 23 map features (18 WORKS traced from sketches, 5 reconstructed), the 5 new ground-truth items, corrections and unplotted works, the editorial note's new sentences, the two new reconstructions (17 cells and lines), and the whole replay (24 shots, their captions, the `otherwise` and the `result`).

| Class | Count |
|---|---|
| OK | ~190 |
| OVERSTATED or glue (reworded) | 27 |
| UNSUPPORTED event or outcome (cut) | 6 events, 1 sentence |
| LEAK | 0 |
| UNCITED | 0 |

Fog of war: no leak found. Nothing in the briefing before the gate rests on a claim after 05:45 on the 25th. The WORKS bars are geometry only, from sketches 1 (21 Feb), 4 (23 Feb) and 6 (25 Feb) of the German official history, and each sits at a place a French account (Bidou, the Bulletin des armées) already gives for that position. Every one of the 18 paths is a subset of its trace's own points (checked programmatically), every `basis: SURVEYED` names its sheet in `tracedFrom`, and sheet and trace id agree. Sketch 7 is used only after the gate (`gt_resistance`).

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| `intel_works` transcript 3 and beat note; replay shot 1 | "the woods hacked down" | "hacked to pieces" | Madelin's "hachés" is not "felled" |
| `intel_works` transcript 6 | "The second position ran from..." | "As it was laid out, the second position ran..." | Herr's own `intel_line` calls the Côte du Poivre the second position (the communiqué's word for the 24th); this is Bidou's planned line |
| `intel_works` transcript 8; summary | "where many of the trenches have fallen in and the wire is broken" (the third position); "trenches of the fort line have fallen in" | "between and beyond them lie innumerable trenches, many fallen in, and the wire is broken"; "between the forts many trenches have fallen in" | Pétain (c353) says the ground between and beyond the forts, not the third position's own trenches |
| `intel_works` summary | "wrecked on the 21st: at Haumont the concrete redoubt collapsed"; "The second position is lost" | "wrecked within two days"; "broken at Samogneux, Beaumont and the Fosses wood" | The redoubt fell on the 22nd; no claim says the whole second position was lost |
| Feature `works_second` | "Second position: lost" | "Second position: broken" | Same |
| `doc_positions` caption and third row | "no such table is known"; Pétain's quotation beside "Third: line of the forts" | "Drawn up here from those accounts"; cell now "between and beyond the forts (Pétain): ..." | Unsourced negative (the same fault the 19 November audit removed from `doc_right_bank_24`); the pairing said Pétain described the third position |
| Feature `gt_resistance` | label "French line, evening of the 25th" | "French line on the sketch for the 26th" | The note itself says that reading is the project's; the label stated it as fact |
| Correction `works_third` | "the battlefield had no trench networks, only stretches wrecked by craters" | "men coming up to the battlefield found no trench networks, only stretches left wrecked by shell craters" | The Mémorial's sentence is about relieving troops later in the battle, not 25 February |
| Ground truth 5 (believed) | "works on the Jumelles d'Ornes and in the forest of Spincourt" | adds "at the Cap" | Puts the places beside the Crown Prince's "in front of our lines", so the pair does not read as a contradiction it is not |
| Editorial note, fit | "fitted to the ground to about 50 metres" | fit errors 35 to 45 m (worst 74), held-back errors about 60 m (sketches 1, 4) and about 140 m (sketches 6, 7); sketch 8 for one replay line named, 110 and 175 m | The note must give hold-out errors, not only the fit; sketch 8 was used and not disclosed |
| Editorial note | sketch for the 25th | adds that it is dated the 25th, so a line on it may be later than 05:45 | Disclosure |
| Replay s1 shot 2 | "Driant's last hundred and twenty men were cut off" | Driant and 120 chasseurs made their last stand on the R line; about 15:00 a regiment carried R3 and cut off the centre, where he had 80 survivors | Two figures spliced (c393 says 120 at R2, c394 says 80 survivors cut off) |
| Replay s1 shot 2, BOMBARD at the Caures wood | `DRUMFIRE`; caveat "drawn as drumfire" | `HEAVY`; caveat says the account does not use the word | No claim says Trommelfeuer or drumfire; the museum page gives a shell count only |
| Replay s1 shot 3 | "heavy shells fell twenty to the minute"; "the men held the shell holes until the flamethrowers came" | "eight to ten to the minute, at times twenty"; Bidou's shell holes, then the work on the support line attacked with flamethrowers at noon on the 23rd | c379 says 8 to 10, at times 20; the "until" was glue (flamethrowers hit work K, not the shell-hole men) |
| Replay s1 shot 3 events | MOVE of the VII Reserve Corps into the Haumont wood line; LEAVE of the 362nd to Samogneux | cut; caveat says neither is moved | No usable claim says the Germans took Haumont or where the 362nd went (c395, c396, c408 are unverified) |
| Replay s1 shot 4 text | "the second position was gone too"; "The French fell back to a line sketched out on the Côte du Talou and the Côte du Poivre"; "dug rifle pits" | "broken at Samogneux, Beaumont and the Fosses wood"; "still held the Côte du Talou and the crests of Louvemont, with the Côte du Poivre behind them, where a line had been sketched out"; "took up position in rifle pits" | c320: they held Talou and Louvemont; c350 is a line behind; c290 says "took up position in" |
| Replay s1 shot 4 event | ENTER of the Thirtieth Corps from Louvemont to the Poivre line | ENTER at the Louvemont work | The retreat was unsourced; the French held Louvemont (c320) |
| Replay s2 shot 2 | "Twentieth Corps ... with no trenches to go into" | the corps "hurried forward without reconnaissance"; the reinforcements "took their stand where fate led them, without trenches" | Pétain describes the trenchless reinforcements of the first days separately from the Twentieth Corps (c295, c411) |
| Replay s3 shot 1 | WITHDRAW of the 77th Brigade into the second position at Samogneux | cut | Admitted in the caveat as the project's choice; an unsourced destination |
| Replay s3 shot 2 | "The French came back off the crests to the line by Bras"; LOSS and WITHDRAW events | "took the north-eastern slopes of the Côte du Poivre in spite of violent French counter-attacks" (c140); events cut | The retreat to Bras rests on no usable claim (c209 unverified); only the project's reading of an unexplained red line |
| Replay s3 shot 3 | tally "23 gunners"; origin of the 24th Regiment | tally labelled "(Mangin)"; caveat says its start, the Fosses wood, is a drawing choice | Pétain gives another figure; the origin is in no claim |
| Replay s4 shot 2 | "a second line was organised along the road from Bras towards Douaumont" | "the 156th Infantry was sent to hold Bras and the road..., as part of a second line"; caveat adds the brigade's task and the 18:30 move | c246 says "charged with organising", not organised |
| Replay s5 shot 2 | the Eighteenth Corps "shown going back to the village it held" | WITHDRAW cut | The Crown Prince says it was stopped south of Louvemont |
| Replay s5 shot 4 | "The worn-out Thirtieth Corps was now the army's only reserve" | "No reserves remained but some completely exhausted detachments of the Thirtieth Corps" | Pétain's "detachments" |
| Replay s5 shot 5 | "the enemy had brought the offensive to a standstill" | "for the time being ... on the Côtes" | The diary's "vorläufig" |
| Replay s6 shot 1 | "Everything came up one road"; Meusien "carried food" | "Practically everything" (Heuzé's "pratiquement"); "what food it could" | c229 and c302 |
| Replay s7 shot 1 | "attacked Douaumont village twice behind concentrated heavy fire"; "Their attack corps had lost about 25,000 men" | attacks on Point 613 and the village, repeated, "after a heavy bombardment that mostly fell too far forward"; "By the end of February" | rp_village_28 and rp_german_losses (loss figure is to 29 February) |
| Replay s7 shot 2 and 3 | "gave the twenty-ninth to"; "more than 700,000" | "chiefly"; "about 700,000" | The order says "chiefly"; Wendt's net total (698,831) is below 700,000 and the Mémorial's is 712,000 |

## Checked and left as is

- `intel_works` sentences 1, 2, 4, 5, 7 and 9: c417, c347, c380 (22nd, about 14:00, confirmed in the war diary's own sequence), c403, c401 (noon on the 23rd, confirmed in the 164th history), c350, c411. "You found it well constituted" is Madelin's report of Castelnau's inspection, which the addressee can be told.
- Gas, flamethrowers and mortars in the replay: tear gas only on the boyau de Samogneux on the 21st (c378, verified); flamethrowers at the Caures wood on the 22nd (c392) and at the Herbebois on the 23rd (c401). No mortar appears. The Caures flamethrower is drawn as fire on the garrison where c392 says the abatis was burned: a depiction, not a claim; left.
- `conditions`: SNOW_LYING rests on c403 (21 to 24 Feb) and on c221 and c079 (25th); MUD on the thaw claims c083 and rp_thaw_road. Weight HEAVY and weapons rest on c204, c379 and c388.
- Paths and states: LEVELLED (first position, c375, c376), UNFINISHED (second and intermediate, c420, c350), BATTERED (third, c353). The Haumont redoubt, the boyau de Samogneux, the Herbebois ruins, the forts: gazetteer points, marked RECONSTRUCTED.
- Exhibit `doc_bombardment`: all seven lines compared with their pages; the quotations are exact. `doc_positions`: quotations exact.
- The `otherwise` is exactly three sentences; `result` and the advice quotations are verbatim from their nodes.

## Doubts left

- Sketches 6 and 7 carry information dated to the 25th and 26th. The bars from sketch 6 (intermediate line, North of Bras, the Douaumont line) are placed only where Bidou's list puts a position, but whether each line existed at 05:45 on the 25th is not known; the note now says so.
- Several replay placements are disclosed in their caveats as the project's reading and were left: the Woëvre troops on sketch 8's undated line, the 156th's second line on four dashes the sketch does not explain, the Twentieth Corps on the sketch-7 line at Douaumont village, Guillaumat's group at the Bras ravine, and the origin of the Fifth Reserve Corps at Ornes.
- Advice verdict WRONG on Langle de Cary's "necessity of a withdrawal" is the engine's hindsight label; the gate says the counterfactual is unknowable. Not changed.
- The 164th's "dug in ... in rifle pits" (node `intel_line`, the DIG event) goes beyond c290 ("took up position ... in rifle pits"); the earlier audit left it.
- The works node cites the German official history (via c401's second quotation), which the room could not have had; it is a citation, not a fact in the text.
- The beat on `intel_works` sentence 10 focuses the 24th front line for "the reinforcements", which Pétain does not place there.

## Restorable by verification or by adding a claim

- DRUMFIRE at the Caures wood: Madelin's page says "le fameux trommelfeuer de Verdun" began on the 21st (OCR "trommelf'euer"); a LOW claim with that quote would allow it back.
- The German advance into the Haumont wood on the 21st-22nd and the 362nd's loss of it: c395, c396, c408, c416 (SOURCED, HIGH).
- The retreat of the French from Louvemont to Bras on the 25th: c209 (Bidou, SOURCED, HIGH).

## Not done

- No screenshots were taken after the edits (`npm run shoot`, `shoot:replay` not run); the cut events change only what moves, not which works are drawn.
- Sketch images were not re-opened; the trace files and their claims were relied on for geometry.
- No verifier subagents were run; no claim status was changed and no claim was added.

## Re-validation

- `python3 research/verdun_1916__common/build.py verdun_right_bank_1916__french`, `python3 research/verdun_right_bank_1916__french/make_replay.py` (7 scenes, 24 shots, 824 spoken words, 16 forces, 41 works), `npm run stage -- verdun_right_bank_1916__french` (58 beats on 6 of 6 nodes, replay of 7 scenes and 24 shots): all pass.
- `npm run check:sources -- verdun_right_bank_1916__french`: 496 live claims, 255 usable, every usable claim found or verified.
- `npm run validate:corpus`: passes, sides current. `npm run typecheck`: passes.
- Depth: MISSING nothing, LOOK AT nothing (6 nodes, 34 map features, 58 beats, 12 reconstructions, 7 ground-truth items, 758 words of editorial note).
