# Fact-check: verdun_west_bank_1916__german

Independent audit, 19 November 2026. Decision moment: Falkenhayn at the Crown Prince's headquarters on 29 February 1916, after his early-morning order (X Reserve Corps headquarters, 11th Bavarian and 22nd Reserve Divisions, 21 heavy batteries) and before he agreed to an immediate west-bank attack (c346, the order's wording c233/c234/c274, and everything later go only in the gate).

How it was checked: each Band 10 claim was grepped in `research/verdun_1916__common/texts/weltkrieg-bd10.txt` and read with about 15 lines either side (pp. 38-39, 69, 84, 86-87, 88, 91-92, 94-96, 100-101, 121-123, 127, 129-130, 203-209, 212-213, 221, 261-262, 278-279). The Crown Prince's memoir (pp. 183-186) and Pétain (de Bazelaire passage) were read through `npm run fetch`. All four archival images and the Bauer and Knobelsdorf portraits were opened. 14 screenshots were looked at across all five nodes, and the three changed nodes were shot again.

## Counts

About 190 atomic statements were checked (transcripts, summaries, features, 13 reconstructions, 4 archival exhibits, 4 portraits, flag, weather, gesture notes, the gate, and the editorialNote).
- OK: about 177
- OVERSTATED: 6 (the Stenay refusal attributed outright; "this army" in Bauer's mouth; the Reichsarchiv's "simultaneous" judgment, which is about the first assault; two `earlier` labels carrying words or hours their sentence lacks; the intel summary stating French intent as fact)
- UNSUPPORTED (resting on unverified HIGH claims): 3 (the "7 March" date, "failed before Vaux on 8 and 9 March", and two editorialNote sentences)
- UNCITED: 0. LEAK: 0. The weather picture removed on the orchestrator's decision is listed separately below.

Faults the brief asked about, checked and found correct: "zweimal wiederholt" is rendered as "twice repeated" (Douaumont village) and as "the fourth thrust" (Pfefferrücken). The war-diary entry "Feind hat Offensive auf Côtes vorläufig zum Stehen gebracht" is glossed correctly as the enemy halting the German offensive. The war diary Bauer cites is the Supreme Command's official diary, not Tappen's private notes. The 10:00 note at Stenay was made "beim Oberkommando", so it is the Fifth Army's note and not Heymann's. Bauer is identified through the book title, and the note says so. Falkenhayn's 20:00 reply of the 24th is dated correctly. Knobelsdorf, the Crown Prince and Bauer are 55, 33 and 47, which is correct for 29 February 1916.

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| ops_westbank s6-7 | "On the twenty-sixth, at Stenay, you refused our request in view of the general situation." / "Our note says…" | "On the twenty-sixth, when you came to Stenay, our note recorded that the request could not be approved in view of the general situation." / "It says…" | The source is a note made at Fifth Army HQ recording the decision (c227, c228). The anchor is kept. |
| ops_westbank summary | "on the 26th Falkenhayn refused" | "on the 26th, with Falkenhayn at Stenay, the request was noted as not approved" | same |
| intel_french summary | "The French mean to hold the east bank." | "Both headquarters judge that the French mean to hold the east bank." | This was a belief (c341, c071), not a fact. |
| log_guns s1 | "I reported from this army" | "I reported from the Fifth Army" | Bauer is not recorded as present. |
| hold outcome | "the attack set for 7 March was put off to the 8th" | "the Fifth Army put the resumption of the east-bank attack off to 8 March at the Third Corps' request" | "Set for 7 March" rests only on c023 (HIGH, unverified). c301 gives only the postponement. |
| hold outcome | "a simultaneous attack on the west bank could have…" | "an attack on the west bank made at the same time as the first assault could have…" | The judgment (p. 121, c310) closes the review of 21-28 February. |
| historicalOutcome | "…put off to 8 March and failed before Vaux on 8 and 9 March." | "…put off to 8 March; early on 9 March the army was wrongly told that Fort Vaux had fallen, and the Reichsarchiv says the attacks of 9 and 10 March could not be carried appreciably forward." | 8 March before Vaux rests on c305 (unverified). c302 and c304 were added to the gate's claims. |
| editorialNote | "The Crown Prince writes, without date or place, that the request was raised again before Falkenhayn;" | cut | It rests on c124/c051/c169, all HIGH and unverified. |
| editorialNote | "The postponement of the east-bank attack to 2 March came on the afternoon of the 29th" | "Nothing after the early-morning order of the 29th is in the reports" | It rests on c016 (HIGH, unverified). |
| editorialNote | Bauer "not recorded as present" | "the Crown Prince and Bauer are not recorded as present" stated next to Knobelsdorf | Disclosure, as the brief asked. |
| editorialNote | "Weather outlines are reconstructions." | It now says the flooded lowland is drawn with the mud kind and that its outline is a reconstruction. | Only one weather picture is left. |
| staging: wx_iced_roads | SNOW picture on ops_east s8 | removed, along with its beat reference; the 21 cm mortar photograph stays | Orchestrator's decision: iced roads drawn as snowfall would show weather no source reports. |
| staging: ops_westbank beat 2 | earlier "after the twenty-fourth" | removed | The words are not in the sentence. |
| staging: log_guns beat 6 | earlier "20:00, the twenty-fourth" | "that evening" | The sentence's own words. |
| staging: doc_war_diary line 0 | „…vorläufig“ halted | „Eindruck: Feind hat Offensive auf Côtes vorläufig zum Stehen gebracht“ | The full printed quote, with no English gloss added inside the quotation. |
| dossier | ex_21cm…_rec, ex_verdun_vogelschau__rec, ex_munitionslager_fel_rec | added the Commons quotes for Source and Author ("The Seattle star., November 27, 1914", "Photographer not identified. Assumed the German Government.", "Unknown author", "Unknown photographer") | The credits shown were on the file pages but not in the claim quotes. All are LOW. |

## Exhibits, portraits, weather

- **Heymer map:** a German commercial sheet (Wagner & Debes, Leipzig) after the French 1:80,000, dated 1915 by Commons. The handwritten "1916.3." appears only in the editorialNote. Its red marks are fort symbols, not lines. The hold-out error (174 m RMS, worst 335 m) matches `georeference/README.md`.
- **Vogelschau print:** opened at full size. The red lines are railways that converge on Verdun station. It shows no front line and no battle marking, so it is kept. It is afterTheFact and tied to no event.
- **Depot photograph:** dated by year only, afterTheFact, and its caption ties it to no day.
- **21 cm mortar photograph:** Antwerp 1914, and its caption says "not Verdun".
- **Bauer's portrait:** `dated` is "1918 (as dated on the file page)". The crop leaves out the printed caption about the 1918 Oak Leaves.
- **Knobelsdorf's portrait:** the crop is the head only.
- **Flag:** the Reichsflagge, which was in use in 1916.
- **wx_meuse_flood:** its place (Meuse lowland 900 m wide, Forges brook), its date (reported on the 24th) and its basis come from c218. The title says it is drawn as soaked ground.
- **Gestures:** the SIGNAL ends (Stenay, Mézières) rest on c138. The Samogneux to Regnéville MOVE (RECALLED) rests on c191.

## Cuts that matter

- The Crown Prince's undated account of the request "raised again in the presence of the Chief of Staff" is no longer in the note.
- The afternoon postponement to 2 March is no longer mentioned.
- The "set for 7 March" date and the 8 March failure before Vaux have left the debrief.

## Restorable by verification

- c124 (or c051, c169): the Crown Prince on the request raised again before Falkenhayn.
- c016: the postponement to 2 March on the afternoon of the 29th.
- c023: the east-bank attack first set for 7 March.
- c305: by 17:00 on 8 March the east part of Vaux village was taken, but not the fort.

c230, c335, c268, c012 and c241 were not used and not touched, because their verification was running.

## Not done

- No online re-check of the NDB, DHM or LeMO pages beyond what `check:sources` does.
- Screenshots of intel_french and ops_westground were sampled, not looked at sentence by sentence.

## Checks

`check:sources`: every usable claim quote found or verified. `validate:corpus`: all pass, sides current. `typecheck`: clean.

## depth.py after the audit

advisors 3; nodes 5; transcript words 925; anchors per node 3.2; map features 13; sources cited 22; beats 49 (51% with a gesture, 100% with an exhibit); archival 3 + 1 map (georeferenced); reconstructions 13; weather pictures 1; ground truth 6; corrections 4; unplotted 3; outcome words 148; editorial note 448 words; portraits 3. MISSING: nothing. LOOK AT: "storm" in ops_westbank (the 77th Brigade's storm, not weather: no action).

## Works pass fact-check (20 November 2026)

Independent audit of what the works pass added: node `ops_positions`, every WORKS feature, the gate's new ground-truth item, corrections and unplotted works, the editorial note, and the whole replay (8 scenes, 22 shots, `otherwise`, `result`). Method: each claim's quote was read against the local Band 10 text (pp. 78-80, 203-205, 207-217, 219-228, 231-233, 242, 259) with the lines round it; every SURVEYED path was checked point by point against `research/verdun_1916__common/works/traces/` (all 41 SURVEYED works, in the corpus, gate and replay, lie within 0.7 m of a traced point of the sheet their `tracedFrom` names; none is moved). Fog of war: every pre-gate statement in `ops_positions` rests on an AT_THE_TIME claim dated 22 February to 28 February or earlier (c347, c348, c351, c353, c350, c355, c354); the forts' positions are fixed places that coincide with the gazetteer; no French line is plotted before the gate.

### Counts

About 150 statements checked (10 transcript sentences, summary and 10 beats of ops_positions; 20 map features; 7 ground-truth items; 6 corrections; 8 unplotted; editorial note; 22 shots with texts, caveats, tallies, notes, conditions, BOMBARD weights and weapons; `otherwise`; `result`).
- OK: about 128
- OVERSTATED or glue: 14 (reworded)
- UNCITED: 1 (c385 cited in the 20 March caveat but not in the shot's claims; added)
- UNSUPPORTED: 4 narrowed or cut (the "marsh" remark; "Forges taken"; the French garrison's retreat and the guns' origins now disclosed as not recorded; the "SPAN" of patrols)
- LEAK: 0. Cut outright: 3 phrases ("It surprised no one", "The French used the pause", "the attack shifted west").

### Changes

| Where | Before | After | Why |
|---|---|---|---|
| ground truth 7 | "Of the French works on the west bank the reports say only that Forges was strongly held and the lowland flooded" | "Of the French trenches on the west bank ..." | The reports also name Forts Marre and Bourrus firing and batteries; the sentence was false for "works". |
| unplotted `gt_first_forges` note | "... it is not printed across the brook's marsh west of the village." | cut | A negative read off a gap between two traces (c417 ends about 1.5 km west, c418 starts about 0.9 km west); the sheet says nothing of a marsh. |
| staging ops_positions beat 2 | SPAN "no patrols" from "Our line north of Forges" (a point the gazetteer marks provisional and no longer used) to Forges; `earlier` "since the first days of February" | POINT on `trench_vires`; `earlier` "in the first days of February" | A SPAN implied patrol routes no claim gives; the `earlier` label was not the sentence's words. |
| staging place `avocourt_wood` | 49.2225, 5.1640, "computed among the three French lines Skizze 15 draws" | gazetteer node 49.2188, 5.1463 | Before the gate a point may not be derived from the French lines of a 1936 sheet. |
| replay scene 0 shot 1 caveat | "21 heavy batteries, making 67 heavy and heaviest batteries on 6 March" | "21 heavy batteries; the Reichsarchiv counts 67 ... ready on 6 March"; routes of the divisions not recorded | Glue: 27 on 21 February plus 21 is not 67 (rp_batteries, c216, c231); the drawn entry routes are not in any claim. |
| scene 0 shot 2 | "It surprised no one: Pétain had expected the blow ..." | "Pétain had expected the blow ..." | "No one" is unsourced (c213, c360 say only Pétain expected it). |
| scene 1 shot 0 | "trench mortars dug in for the purpose began shooting Forges village to pieces" | "... were to shoot Forges village to pieces" | c368 says they were dug in to do so; no firing is reported. |
| scene 1 shot 1 | "an armoured train firing at the closest range" | "supported by an armoured train that came up to the closest range" | c370 says "unterstützt", "heranfahrend"; "firing" is added. NOTE "Forges taken" became "Resistance broken at Forges" (c370 says resistance broken, not that the village fell). |
| scene 1 shot 2 caveat | (nothing on the garrison's destination) | "Where the French garrison went after the storm is not recorded; it is drawn leaving towards Cumières." | The LEAVE event's place is not in a claim. |
| scene 2 shot 1 | "Goßler called off his own assault" | "the corps called off its own assault"; caveat: whose guns laid the drumfire, and from where, is not stated | rp_8march says "das Korps" at 09:20; the drumfire's origin is drawn. DRUMFIRE kept: the source says Trommelfeuer. |
| scene 3 shot 0 | "The French used the pause." | cut | Glue; c375 says only that the lines no longer moved on the 12th and what the Germans saw. |
| scene 3 shot 1 | "opened ... at noon" | "at about noon" | c376 "gegen 12 Uhr". |
| scene 4 shot 0 | "the attack shifted west ... only trench mortars could prepare the assault, ... they threw more than thirteen thousand bombs" | "the Bavarians attacked in the Avocourt wood. ... only trench mortars could make the foremost French trenches ready for assault; ... they and the guns fired, and the mortars threw about thirteen thousand bombs" | "Shifted west" is in no claim; c380 says only the foremost trenches needed mortars; c383 gives 1,200 + 2,500 + about 10,000. |
| scene 4 shot 1 claims | caveat on the Michelin guide's liquid fire without c385 | c385 added | Uncited. No flamethrower is shown on 20 March; I read pp. 214-217 and the Reichsarchiv's only flamethrower mention there is the attachment of two companies (c380). |
| scene 6 shot 0 tally | "Bavarians, lost 24 to 29 March: almost 1,700" | two tallies: "Division and attached battalions, lost to shelling 24 to 27 March: almost 1,000" and "German loss, 29 March: almost 700" | Two figures spliced (c388, c390): different units, and the 28th was left out. Caveat now says where the shelling is drawn from (Esnes, Avocourt) and that this is not recorded. |
| scene 6 shot 1 note | "Flooded, 31 March" | "Flood: attack put off, 31 March" | The source dates the postponement, not the flood. |

### Checked and left as they were

- `ops_positions`: all ten sentences, the summary, the table (doc_positions) and the wood note (doc_wood_position) match c347, c348, c351, c353, c350, c355, c354; the German quotations are exact (hyphenation of "Drahthindernis" joined). "Already fire" for single heaviest batteries is the corps' state on 21 February (p. 204). The Caures wood POINT on a sentence that does not name the wood rests on c355 (the passage is the Caures wood account).
- WORKS features: `fort_*`, `site_fdouaumont`, `trench_vires`, `dug_vires` are SURVEYED with the right sheet in `tracedFrom`; the Skizze 15 line is disclosed in the editorial note as dated 6 and 20 March. `bty_cumieres` and `bty_chattancourt` are RECONSTRUCTED "not found" (c010). The three corrections for works, the other unplotted works and the editorial note's field-works sentences were each matched to c406, c410, c417 to c419, c421, c360, c361, c163.
- Replay: no flamethrower before 5 April (Haucourt, c396) and none on 20 or 22 March; no gas (c368 says it was given up); MORTARS only on 6 March (c368), 20 March (c380) and 9 April (c398); DRUMFIRE only on 8 March (rp_8march) and 29 March (c390); SNOWFALL on 6 March (c280) and RAIN and MUD on 22 March (c386) are the only `conditions`. The three `advice` quotations are verbatim from their nodes. `otherwise` is three sentences.

### Doubts left

- The LOSS severities and CLASH/FIRE events are drawn, not sourced (LIGHT for the 22nd Reserve Division's check at Höhe 265, for example, where the source says only that the attack was beaten down).
- `g_guns` carries a strength of 67 batteries throughout, though the Reichsarchiv has 62 on 20 March (c381) and 17 or 44 in later shots; the figure is the 6 March count.
- Entry origins of a few forces (the 22nd Reserve Division from the Forges wood, the Bavarians from Montfaucon, the 192nd Brigade) are drawn tracks, not recorded; scene 0's caveat now says so, the others rest on the general "tracks are approximate" label.
- `gt_new_line` carries state UNFINISHED for a line that was ordered; how far it was dug is not recorded, and the note says so.
- The German line from Skizze 15 for the Avocourt wood (the 20 March starting line) is shown for 29 February: Band 10 gives no attack from it before 6 March and the 11th Bavarians found a well-built position there on 4 March, but the sheet does not date the line for 29 February; the editorial note says so.
- Contact sheets and screenshots were not looked at in this pass; no `npm run shoot` was run.

### Restorable by verification

None; no claim was cut.

### Checks

`npm run typecheck`: clean. `npm run validate:corpus`: all pass, sides current. `npm run check:sources`: every usable claim rests on a found or verified quote. `depth.py`: MISSING nothing; the one LOOK AT ("storm" in ops_westbank) is the brigade's storm, not weather.
