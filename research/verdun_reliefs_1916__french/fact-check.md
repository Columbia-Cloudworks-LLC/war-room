# Fact-check: verdun_reliefs_1916__french

Independent audit, 19 November 2026, of `public/corpus/verdun_reliefs_1916__french.json` against `dossier.json` (current claim texts), Pétain's *Verdun* (archive.org OCR, read in full around pp. 112-124), the Reichsarchiv Band 10 local text (lines 14510-14535) and the Commons / Library of Congress records of every image used. Decision moment: Pétain at Souilly on 12 April 1916, before his reply to GQG.

## Counts

About 260 atomic statements checked (advisors, portraits, flag, 5 nodes, 13 features, 21 exhibits, 48 beats, the gate, the editorial note).

| Class | Count |
|---|---|
| OK | ~244 |
| OVERSTATED | 6 |
| LEAK / wrong day | 3 |
| Wrong mouth | 2 |
| UNCITED (claim not listed) | 2 |
| UNSUPPORTED | 3 |

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| `log_road` s.7 (orchestrator's decision) | "The Meusien ... carries our food and some materiel: twenty-two trains a day at the start of the year, thirty-one in March." | "The Meusien ... has carried our food and some materiel; the trains supplying the Verdun sector ran twenty-two a day at the start of the year, thirty-one in March." | c361: the Musée du génie does not say these are the Meusien's trains. Sentence count kept. |
| `log_road` summary | "The Meusien ran 31 trains a day in March" | "Trains supplying the Verdun sector ran 31 a day in March" | same |
| `doc_railways` (staging) | "Meusien: « 22 trains journaliers ... »" | "Trains supplying the Verdun sector: « ... » (Musée du génie, which does not say they are the Meusien's)", moved below the Pétain Meusien line; caption says the same | same |
| beat `log_road` 6 note | "22 trains a day, then 31 in March" (on the Meusien's track) | "the Meusien" | the gesture tied the figures to the Meusien |
| `log_road` s.8 | "is often shelled ... carries little but" | "has often been shelled ... has carried little but" | Pétain describes the line at the end of February, not in April |
| `intel_rightbank` s.10 | "He wrote to you that I was counting on ..." | "I am counting on making the best of any advantage I can gain on either side of Douaumont." | Wrong mouth: Nivelle relaying Joffre's telegram to Pétain. Kept as Nivelle's own intent as Joffre's telegram (c352) reports it. |
| `intel_rightbank` s.11 | "And he wrote that I should be backed by ... the 270 and 370 millimetre mortars you still have." | "Beside me on the north front stands General Descoins, with the staff of the Twelfth Corps." (c310) | Wrong mouth: Joffre's letter to Pétain (Madelin, c350) is not Nivelle's to voice. The anchor on the mortars to `log_road` is gone (`log_road` is still reached from `ops_telegram`). Beat now shows `doc_groups` rows 3-4. |
| `intel_rightbank` summary | "General Joffre ... wants the heavy mortars behind him" | "General Joffre inspected the sector on the 10th" | same |
| `ops_reliefs` s.4 | "Since then the principle ... has been quick and frequent reliefs" | "The principle, arranged with General Headquarters, is quick and frequent reliefs" | Glue: Pétain (p. 117) states the principle without dating it from 5 March |
| gate rationale (new units) | "Quick and frequent reliefs have been the principle since March"; "General Joffre, after his visit, wants Fort Douaumont prepared for." | "... arranged with General Headquarters, are the principle"; "General Joffre, after his visit, has written that General Nivelle's advances on either side of Douaumont should be backed with all the heavy guns of large calibre needed." | "since March" undated in the source; the Joffre line overstated c350 |
| groundTruth 2 believed | "Since March the principle has been ..." | "The principle is ..." | same |
| gate claims | – | added c229, c247 (GQG's "recommendation to spare forces", behind the second choice's rationale), c350 | uncited statements |
| historicalOutcome | "On 19 April Castelnau telephoned Pétain ...; Pétain handed over at midnight on 1 May." | "On 19 April, Pétain writes, Castelnau telephoned him ...; by his account he handed over at midnight on 1 May." | Attribution (c208, c359 are his book) |
| editorialNote | "Madelin, a liaison officer at Souilly, dates them to April." | "Madelin dates them to April." | Madelin's post rests only on unverified HIGH claims c059/c119 |
| editorialNote | – | adds: Nivelle speaks only of his own sector, his Douaumont aim as Joffre's telegram reports it, Joffre's letter only in the first rationale; the 27 Feb-6 March totals are Pétain's 1930 figures, no return of the time found; the Musée's trains are not said to be the Meusien's; the second choice is GQG's position, not recorded as weighed by Pétain; the third is not recorded as proposed or weighed by anyone between 2 and 12 April, modelled on what followed | missing disclosures |
| `doc_joffre_visit` caption | "Madelin gives the same words in French as a letter, with the line on the mortars" | "The last line is from a letter of Joffre's after the visit as Madelin quotes it (French); no other copy was found." Line 4 now says "Madelin's text of Joffre's letter". | "same words" rested on unverified c244 |
| `doc_reliefs` line 5 | Each division "returned to the rear or was sent to a quieter sector, there to recover" | Each division, "following a sort of rotary movement like that of a millwheel", then to the rear or a quieter sector | The quoted words were not in any claim's quote; now c229's own quote |
| `doc_april_8` line 4 | (unchanged) "an energetic and powerful offensive to be launched as soon as possible" | – | The words were not in c235's quote: I added the checked quote (Pétain p. 112) to c235's evidence; check:sources FOUND |
| `ops_leftbank` beats 2-4 | Avocourt trench photo (year only) on the 9 April assault sentence | photo moved to the sentence on the present line; beat 4 shows `doc_ninth_april` line 0; beat 3 shows `doc_leftbank` lines 4-5 | A year-only photograph was paired with a dated event |
| Kahn autochrome caption | "... motor transport, road, snow and soldiers" | "... snow and the poilu" | Record's sub-themes; added "Sous-thème : Neige" and "Sous-thème : Poilu" quotes to ex_k34 (FOUND) |
| Doumenc portrait credit | "Photographer unknown" | "Photographer not given" | The record's Author field is "np" |

## Checked and left as they are

- ops_telegram: every sentence matches c218, c219, c228, c367, c235, c236/c237, c242, c352; the 9 April telegram is told without a bank, the paper shows Pétain's "east bank" and Madelin's « rive gauche » as two attributed readings; the English edition's "March 9th" / "March 11th" misprints are named in captions and note. SIGNAL ends are Chantilly and Souilly only for GQG-to-Second-Army messages (c218, c235, c236, c352); no hours. `earlier` labels use the sentence's own words (beat 8 "back at Chantilly" has no date in it).
- ops_leftbank: Bidou used only for 28 March-8 April and the line after; nothing of his from 9 April. 9 April from Madelin (c239, c356, c357), the regiment count unused.
- The 27 Feb-6 March totals: the paper says "as Pétain's own book of 1930 prints them"; the note now says so too.
- Gate: Joffre yielding is "Pétain writes" / "by his own account"; 40 divisions by 1 May and 70 for the battle are Pétain's, no denominator; the "three quarters of the French army" claim appears only as cut in the note; Reichsarchiv text at lines 14520-14533 checked: "Die hierdurch entstehenden Spannungen führten ... zu der ... Ernennung" supports "led to"; opening of the new line attributed (Heuzé, Madelin 21 June; Musée 20 June); Heuzé's noon on 22 February; Commandant Richard "the Musée du génie credits"; Barrès's 'La route sacrée' dated by the contents of his volume. Second and third outcomes each end "unknowable" beside attributed facts; the third says no source records it as proposed.
- Images opened: Heymer sheet (title, "Nach der französischen Generalstabskarte 1:80.000", "Verlag von H. Wagner & E Debes, Leipzig", handwritten "1916.3." top left: in the note only); LoC sheet X-Nancy (Verdun, Bar-le-Duc, St Mihiel visible; imprint matches ex_c335; "Western Front" is in the LoC record title); Kahn A11034 (a tipping lorry in snow, men round it: the file name describes what is visible); Souilly mairie (modern view, caption says so); Avocourt C6 (summer foliage, year only, afterTheFact); Gare Meusienne postcard (afterTheFact). Portraits: Pétain (LPdF 73, 9 March 1916), Nivelle (crop of LPdF 83, record dated "18 mai 1916", filed under Nivelle and Birdwood; note says no more), de Barescut (LPdF cover 12 Sept 1918, "1918 or before"), Doumenc (undated, "commandant"). The folder also holds unused files (french-motorcades, verdun-camp-snow, verdun-pont-chaussee, portraits/bazelaire, portraits/berthelot): not shown by this briefing; Berthelot is not an advisor.
- Weather: none drawn; not touched (the orchestrator adds the thaw).

## Restorable by verification

- c059 / c119: Madelin as a liaison officer / observer at Souilly (would restore "a liaison officer at Souilly" in the note).
- c244: Madelin's letter and Pétain's telegram being the same message from Joffre (would restore "the same words" in the `doc_joffre_visit` caption).
- c249 / c313: Nivelle took the Éix-Douaumont sector on 5 April and was authorised on 8 April to prepare a counter-attack (Reichsarchiv; gate only in any case).

## Not done

- No new verifier votes (subagent). Joffre's letter on the mortars is now only in the first choice's rationale and the paper; Nivelle no longer voices it.
- Screenshots: all five nodes re-shot after the changes; I opened log_road 06 and 08, intel_rightbank 10, ops_leftbank 02, ops_telegram 05, ops_reliefs 04. Not every frame was opened.
- The Musée du génie sheet and Heuzé were not re-read; I relied on the dossier quotes, which check:sources finds.

## Re-validation

`npm run check:sources -- verdun_reliefs_1916__french`: 386 live claims, 173 usable, 0 usable but untrusted. `npm run validate:corpus`: all pass, sides current. `npm run typecheck`: clean.

## Depth after the audit

```
measure                              this  median       range
advisors                                3       3         1-4
nodes                                   5       5         3-6
transcript words                      877     864    276-1125
words per node (median)               177     173      83-211
anchors per node                      2.8     2.6     1.7-3.2
map features                           13     9.5        4-22
sources cited                          27      28       13-46
beats                                  48      48       20-61
beats with a gesture %                 58      39       20-73
beats with an exhibit %               100    96.5      50-100
gestures marked earlier                19       7        1-16
archival photographs/documents          4       2        0-12
archival maps                           2       0         0-4
georeferenced maps                      1       0         0-3
reconstructions                        15     8.5        3-18
weather pictures                        0       0         0-2
ground truth items                      7     5.5         4-7
plot corrections                        7       2         1-8
unplotted reveals                       2       3         0-5
outcome words (median)                145    93.5      49-159
editorial note words                  554     365     169-456
advisor portraits                       3       3         0-4
MISSING: nothing
LOOK AT: transcripts tell of movement but no beat uses MOVE
```

The editorial note (554 words) is now above the corpus range because of the added disclosures.

## Works pass fact-check

Independent audit, 20 November 2026, of the works pass: node `ops_line` and its beats and exhibits, every WORKS feature, the new ground-truth items, corrections and unplotted items, the editorial note, and the whole `replay` (24 shots; 7 scenes after the split below). Claims read as they stand in `dossier.json`; the Reichsarchiv text (`research/verdun_1916__common/texts/weltkrieg-bd10.txt`, pp. 219-228) and the 254th's journal page (cached) were opened for the points marked. Fixes were made in `spec.py` and `replay_build.py`; `build.py`, `replay_build.py` and `npm run stage` were re-run.

### Counts

About 215 atomic statements checked (ops_line 9 sentences, summary and 9 beats; 15 WORKS features with states, labels and claims; 6 new ground-truth/corrections items and 6 unplotted items; the works part of the editorial note; the replay's 24 shots with their events, weights, weapons, conditions, caveats and 20 works and 24 forces).

| Class | Count |
|---|---|
| Supported as written | ~178 |
| Reworded or narrowed (OVERSTATED, wrong day, glue, wrong mouth) | 25 |
| Cut (an unsourced event or destination) | 4 |
| LEAK before the gate | 0 |
| UNSUPPORTED, left | 1 (the barrage position's UNFINISHED state, now disclosed; see below) |

### Changes

| Where | Before | After | Why |
|---|---|---|---|
| `ops_line` s.3 and summary | "told a regiment going up in March" | "told the officers of a regiment about to go up to the right bank in March" | c382: Jubert places it on the way to the right bank; beside the Mort-Homme sentences it read as the left-bank line |
| `ops_line` s.5 | "the companies go up by night through more than two kilometres of communication trench" | "One company went up past the Bois Bourrus by night, through more than two kilometres of winding communication trench" | c387 is Jubert's own company, once, between 29 March and 8 April; "the companies" and the present tense generalised it |
| `ops_line` summary | "relieved decimated units there, one battalion losing its way until noon" | "on the Mort-Homme, one battalion wandering in the Bois Bourrus until daybreak and arriving only at noon" | c398, c399: the place and the two times |
| `works_craters_mh` label | "Shell holes overlap" | "Shell holes overlap, 5 March" | c372 is the Seventh Corps report of the evening of 5 March, not a state on 12 April |
| `works_vaux_dyke` confidence | CONFIRMED | PROBABLE | c374 (Madelin) is about the last days of the fight for the village, up to 31 March; nothing puts the dyke in French hands on 12 April |
| correction `front_leftbank` | note ran straight into the 10-11 April losses | "The plotted line ends at the Mort-Homme. Beyond it ..." | c417's trenches (NW of Les Caurettes; just east of the Mort-Homme) are not on the plotted stretch, which ends 300 m south of the Toter Mann |
| correction `works_craters_mh` | "no fewer than seventeen and a half ammunition trains" | adds "(the scan prints '17V?', read here as 17½)" | the OCR is not clean; c407 says so, the note did not |
| unplotted `gt_line_11apr_west`, `_east` | "A line reached is the line held that evening, not a dug trench." | "The sheet's legend calls it a line reached ('Erreichte Linien'), not a trench." | the first was this project's gloss, not in c436/c439; the second is the legend's word |
| editorial note | the barrage position "a reconstruction joined through the two places Pétain names" | adds "drawn unfinished because no source says it was completed" | c115 says only that he decided on it; the UNFINISHED glyph is a convention, now said |
| replay s.1 shot 1 | "this was the line: trench and overlapping shell holes from Avocourt to Cumières" | "the French held a line of trenches from Avocourt to Cumières, with shell holes overlapping on the Mort-Homme" | shell holes are reported only on the Mort-Homme (c372) |
| shot 2 | "seventeen trench mortars opened" | "at the Mort-Homme, seventeen trench mortars" | c406 |
| shot 3 | "the French barrage came down behind them" | "the French barrage proved very effective" | c418 says effective; "behind them" is in no claim |
| shot 4 | "The Germans kept one trench in the saddle" | "By the tenth the Germans held one French trench in the saddle" | c415 is dated "by 10 April"; "kept" implied they took it on the 9th and held on |
| scene 2 | conditions RAIN, MUD; "10 to 12 April" | MUD only; "10 to 11 April"; c341 added to its first shot; caveat rewritten | the rain rested on Jubert's cloudburst (rp_16), a night he does not date (after the 151st left on the 11th); nothing in the scene dates rain to 10-11 April. MUD rests on the Reichsarchiv's wet-weather passage, left bank, April |
| scene 2 shot 3 | "its guides lost" | "its guides knowing the way badly" | c399; and the LEAVE of the 94th/150th to the Bois Bourrus is cut: no source says where they went |
| scene 2 shot 4 | the 151st drawn digging the trench (DIG with `force`) | DIG without a force; caveat says no one is shown digging | c394 gives neither the night nor who dug it |
| scene 2 shot 5 | "through a cloudburst and ankle-deep mud, ten hours on foot to Blercourt"; LEAVE to Nixéville | own scene "The way down" (mid-April, day not given; RAIN, MUD); "ten hours on foot, to Blercourt and the lorries. A cloud burst over them and they stood ankle-deep in liquid mud"; LEAVE cut | rp_16 stood in the mud at the embarkation place, not on the march; Nixéville is Heuzé's circuit, not where Jubert was set down (Sandrupt) |
| scene 3 shot 4 | "thirty-five trains a day supplied the sector" as the Meusien's; ambulances "from Montzéville, Marre and Bras" | the Meusien's wagons for the wounded (c429) and, separately, 35 trains a day supplying the sector; ambulances "as far as Esnes, soon pulled back to Montzéville, and to Marre and Bras" | the debrief note says the Musée's trains are never said to be the Meusien's; c424's post at Montzéville is "soon" after Esnes, undated |
| scene 4 shot 1 | "the Ninth Corps stood in the line" | "was among the Second Army's seven" | c287 lists corps; it does not say the Ninth was in line |
| scene 5 shot 1 | "closed round it" | "closed round it on three sides" | rp_01 |
| scene 6 shot 1 | "It could carry three times the freight of the road" | "It carried ..." | c364 says carried |
| scene 6 shot 2 | "On the night of the twenty-second gas shells fell on the ravines ... In the morning the Germans took the whole crest" | "On the night before the attack a gas shoot was fired, and the gas flowed down the ravines ... The Germans attacked on the twenty-third and soon took the whole crest" | rp_14 says the shoot was ordered for 22:00-05:00 and the gas mostly flowed off down the ravines; "in the morning" is in no claim (rp_04: "soon captured") |
| scene 6 shot 5 | "Before the eleventh of July ... The Germans reached the fort and were driven back, and that afternoon Falkenhayn ordered the strict defensive" | "In the night to the eleventh ... That afternoon Falkenhayn ordered the strict defensive; a German group that reached the fort next day was driven back" | wrong day: rp_10 has the group at the fort on the 12th, rp_11 the order on the afternoon of the 11th |
| scene 6 shot 6 | "fourteen attacked there on the first of July" | "Joffre said fourteen would begin the attack" (caveat: his report of 26 June) | rp_08 is a plan, not an outcome |
| replay works `w_froideterre` | claims rp_07 only | adds c383 | rp_07 names the hill, not the work; c383 has the fort |
| force `fr_mh` | claims c356, c420, c248 | c248 dropped | c248 carries Madelin's undated order of Nivelle "of the 5th" |

### Checked and left as they are

- Fog of war: nothing in `ops_line`, the WORKS features or the pre-gate map rests on c394 (the undated "on the 11th" trench is used only in the replay, as a marked reading), on Nivelle's order of the 5th (c248 is in no node), or on the German official history's text. Pre-gate WORKS paths from Skizze 16 and Skizze 11 cite only AT_THE_TIME claims in `sourceIds`; each names its sheet in `tracedFrom` and every traced path matches a trace id in `works_paths.json` (written by `works_paths.py` from `research/verdun_1916__common/works/traces/`).
- BOMBARD weights: no DRUMFIRE anywhere; no source in this briefing says drumfire for these places. All fire is HEAVY. MORTARS only at the Mort-Homme on 9 April (c406); FLAMETHROWERS and GRENADES only at Les Caurettes at ten that night (c417); GAS_SHELLS only on 22-23 June (rp_14) and the night to 11 July (rp_15). Flamethrowers, gas and mortars appear nowhere else.
- c417's "about 100 men lost" and the 1 p.m. assault hour checked against the Reichsarchiv text (p. 227-228); the caveat's figures stand.
- Scene 1's MUD (April as a whole, c341): kept; see doubts.
- `otherwise` (three sentences) and `result` supported by c220-c222 and rp_11/rp_12.
- Ground-truth items 5 and 6 and the new corrections (Malancourt, Béthincourt, Mort-Homme, Vaux, Caillette, Meusien, new line) match c319-c326, c365, c145/c349/c364/c369. Dombasle (c409) and the ambulance post (c424, dates "gives no dates" in the note) as written.
- Exhibits `doc_line_state`, `doc_jubert`, `doc_jubert_carry`, `doc_relief_254` match their claims; captions say Jubert gives no days.

### Doubts left, not changed

- **Pre-gate chart lines from 1936 sheets.** `front_leftbank`, `front_avocourt`, `front_sbeth` come from Skizze 16 (red lines undated, compiled 1936) and `front_rightbank`, `front_fortvaux` from Skizze 11 (French front facing the German start line of 16 April: four days after the decision moment). They carry PROBABLE and the editorial note says so, but the room of 12 April did not have these shapes. The owner's works-pass decision; not changed.
- **`front_sbeth` against its claim.** It cites c303 (Bidou: about 500 m south of Béthincourt), but the traced line lies about 1.1 to 1.3 km south of the village. The note says the sheet's line runs farther than Bidou's 500 m; the pairing of label and claim is still loose.
- **Béthincourt trench shown given up on 9 April** (scene 1 shot 4): rests on c440/c414 and the sheet's geometry; the caveat says French accounts say the line held. A drawn event with no sentence of its own.
- **Relief forces.** The "fresh" division stands in for the French relief attempts at Fort Vaux (scene 5), and for the French on the crest (scene 6), without a claim naming it; the caveat says no source places them.
- **BOMBARD weight HEAVY** is the middle setting and no claim gives a weight for the French barrage on 9 April, the 10 April sealing fire, or the 23 June gas; all are drawn HEAVY.
- **Scene 1 MUD.** c341 is "April as a whole" (Crown Prince, east bank; the Reichsarchiv's wet weather is for the left bank in the days before and after 9 April). Kept, disclosed in the caveat; Jubert says for 9 April only that the mist lifted.
- **Montzéville post** is drawn as a work from the start of the replay though c424 does not date the withdrawal there.
- **`works_barrage` state UNFINISHED** has no claim; now disclosed in the editorial note.

### Restorable by verification

None new. (c248's undated order stays out of the force; c394 remains HINDSIGHT.)

### Not done

- No new verifier votes (subagent); no claim status changed; no claim added.
- Screenshots: not re-shot after these edits (`npm run shoot` / `shoot:replay` not run); the replay text changes were checked against claims only, not on screen.
- Sources not re-fetched; I relied on dossier quotes plus the cached Reichsarchiv text and the 254th's journal page.

### Re-validation

`python3 research/verdun_1916__common/build.py verdun_reliefs_1916__french`, `python3 -I research/verdun_reliefs_1916__french/replay_build.py`, `npm run -s stage -- verdun_reliefs_1916__french` (56 beats on 6 of 6 nodes, replay of 7 scenes and 24 shots), `npm run typecheck` (clean), `npm run validate:corpus` (all pass, sides current, portraits list current), `npm run check:sources -- verdun_reliefs_1916__french` (487 live claims, 246 usable, 0 usable but untrusted). `depth.py`: MISSING nothing; LOOK AT nothing; editorial note 652 words (corpus range to 667).
