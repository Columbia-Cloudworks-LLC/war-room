# Fact-check: cannae_216bc__carthaginian

Audit only. No corpus, staging, dossier or script file was edited; every fix below is a recommendation for `research/cannae_216bc__shared/write_briefings.py` / `write_staging.py`.

Checked against: `dossier.json` (59 usable claims of 61; k10 and x05 are CUT), `staging.json`, `exhibits.json`, the four image files (opened), and the live pages for Polybius 3.107-118 (LacusCurtius), Livy 22.40-47 (York, Roberts), Plutarch Fabius 15-16, Gellius 5.17, the four Commons file pages, and Livy's Latin for 22.46.8 (The Latin Library, not a dossier source).

`npm run validate:corpus` passes. `quote-check.json` shows all 184 evidence quotes FOUND.

## Summary

About 170 atomic statements checked (transcripts 41 sentences, 3 map features, 10 exhibits with 23 lines/rows, 41 beats, gate, ground truth, ground-truth map, editorial note).

- No hindsight leak found in transcripts, plots, beats, gesture notes or captions. The outcome, Polybius's 80,000/6,000, the 10,000 left in camp and the wind's effect in the battle appear only in the gate.
- Every phrase inside quotation marks in the six reconstructions is verbatim in a dossier quote.
- 21 findings: 1 factual error (F1), 4 moment/attribution problems (F2-F5), 8 overstatements (F7-F11, F15, F16, F18), 4 unsupported (F11-F12, F17, F19), 3 citation problems (F6, F13, F14), 1 licence caveat (F20), 1 disclosure gap (F21). None is a fabricated fact; most are one-phrase fixes.

All transcript rewordings below keep the sentence count (so beats stay aligned) and keep every `triggerTerm` and every ground-truth `believed` string verbatim.

## Findings

### Higher priority

**F1. ops_crossing, summaryText** — wrong against its own claim.
"The consul has brought both camps over the river" — only the larger camp's forces crossed; the smaller camp was already on that side and its troops were drawn up beside them (Polybius 3.113.2; Livy 22.45 "After crossing, they strengthened their line with the force in the smaller camp"). Sentence 3 of the transcript has it right.
Claims: s12, s09.
Replace with: "The consul has drawn up the forces of both camps across the river: an army more than double ours, its maniples massed deep."

**F2. ops_ground, sentence 1 and summaryText** — stronger than any claim.
"Brother, you chose this ground" / "Cavalry ground of your own choosing". No claim says Hannibal chose the field. k05 (Polybius 3.111) has him say the gods "have led the enemy on to such ground" and thank himself for compelling them to fight; k08 (Livy 22.44) says he "saw his hopes fulfilled"; s20 says he chose the camp site. The day before, the Romans declined the ground he offered (s10); today's field is where the consul crossed and formed (s12).
Claims: k05, k08, s10, s12, s20.
Sentence 1: "Brother, this is the ground you hoped for, and you told the army why."
summaryText: "Cavalry ground such as you hoped for, the sun in no one's eyes, and the wind from Mount Vultur at our backs."

**F3. ops_supply, sentence 8** — a different moment made present.
"We know what goes on in their camp as well as in our own." Livy 22.41 (k07) says this of Hannibal at the camps before the move to Cannae, just before the empty-camp stratagem. The verifier note on k07 says the same. Mago states it as today's knowledge.
Claims: k07.
Replace with: "Before we marched, you knew what went on in their camp as well as in your own."
Sentence 9 ("Their commanders quarrel, and two thirds of their army are recruits.") can stand unchanged; it keeps the anchor and the `believed` string.

**F4. ops_supply, sentence 6 and summaryText** — a causal link no claim makes.
"So you seized the citadel of Cannae" ties Livy's starvation (s22) to Polybius's seizure, whose stated motive is to compel a battle (k06, and sentence 7 says so). Likewise "Want of corn drove the army to Cannae and its stores": Livy's stated reasons for the move are the earlier harvest and making desertion harder (22.43, not in a claim); Polybius's is forcing a fight.
Claims: s01, s22, k06.
Sentence 6: "Then you seized the citadel of Cannae, where the Romans had collected the corn and other supplies from the country round Canusium."
summaryText: "Want of corn would not let the army stay where it was, and at Cannae you took the Roman stores. The Roman commanders quarrel, and most of their men are recruits."

**F5. doc_supply, lines 2, 3 and 5, and caption** — same moment problem, on the paper.
Lines 2-3 (nothing to seize; arrears and starvation) and line 5 (what was known of the Roman camp) are Livy 22.40-43 on the camp before the move, but the note does not say so and reads as the present state at Cannae. Transcript sentences 3-5 do place them correctly.
Claims: k12, s22, k07.
Line 2: "Before the move: nothing left to seize, the corn stored in the cities"
Line 3: "Before the move: the men “demanded their arrears of pay”; complaints of starvation"
Line 5: "The Roman camp, as known before the move: “differences and quarrels between the commanders”; “two-thirds of the army consisted of recruits”"
Caption: "... as Polybius (3.107, 3.112) and Livy (22.40-45) tell them." (line 6 rests on Livy 22.45, which is in sourceIds but outside the caption's range).

**F6. ops_ground, sentence 6, sourceIds, and editorial note** — a cited page says the opposite.
"The Romans face south and we face north" is Polybius 3.114.5 (s15). The node cites `livy_22_46` and `livy_22_york`, and both print Roberts's "the Romans faced the north, the Carthaginans the South". Nothing else in the node rests on 22.46 (the wind in the battle is hindsight and is not said). A reader following the citation finds the contradiction and the editorial note does not mention it.
I checked Livy's Latin: "Romanis in meridiem, Poenis in septentrionem versis" — Romans south, as Polybius. Roberts has it reversed. That is from The Latin Library, which is not a dossier source, so it cannot be stated in the briefing without adding a source and claim.
Claims: s15.
Fix: drop `livy_22_46` from ops_ground sourceIds, and add to the editorial note: "The facing of the two lines is Polybius's; the Roberts translation of Livy cited here prints it the other way round."

**F8. groundTruthMap correction (zone_field), zone_field label, editorial note** — present-tense claims resting on a 1912 source.
"The field is still not located", "(sites not located today)" and "scholars dispute which bank" all speak of the present. The only claim is s37, Kromayer in 1912, and it concerns the battlefield, not the camps; `not-found.md` records that no source read gives camp positions. Nothing sourced says what scholars hold now.
Claims: s37.
Correction note: "No source read for this briefing fixes the field. Kromayer (1912) says the dispute is only whether the fight was on the right or the left bank and above or below Cannae; he concludes for the right bank below Cannae."
Label: "The camps on the Aufidus (not located by any source read)"
Editorial: "The camps and the field are not located by any source read: Kromayer (1912) records a dispute over which bank of the river the battle was fought on, so they are drawn as one ring round Cannae, not as plotted positions."

**F9. editorialNote** — "may" became "has".
"the present channel of the Ofanto, whose lower course has shifted since antiquity". The only support is s43: Kromayer says the river "kann damals noch näher am Rideau entlang geflossen sein" (may then have flowed closer to the escarpment). `not-found.md` records that no modern study of the ancient course could be read.
Claims: s43.
Replace with: "the river is the present channel of the Ofanto, which Kromayer (1912) thought may have run closer to the escarpment by Cannae in antiquity."

**F10. editorialNote** — a name not in the evidence.
"from Claudius Quadrigarius". Gellius 5.17.5 and Macrobius 1.16.26 both read "Q. Claudius annalium quinto" (checked on the Gellius page: "Quadrigarius" does not occur in the passage). The identification is in scout claim c085 only as a parenthesis and is not in the final claim.
Claims: s36.
Replace with: "given by Aulus Gellius and Macrobius from the fifth book of the Annals of Quintus Claudius."

**F11. editorialNote** — "only" with no claim, and probably untrue.
"the false deserters and the ambush reported only by Livy and Appian". No usable claim covers either story. k10 was cut precisely because verifiers refuted "alone". From memory, not checked here: Frontinus and Valerius Maximus also tell the false-deserters story.
Claims: none (k10 CUT; scout c038, c040 not carried into the dossier).
Replace with: "the false deserters and the ambush told by Livy and Appian".

### Lower priority

**F7. ops_line sentences 2-5, ops_ground sentence 6, historicalOutcome** — tense against the decision moment.
The gate says "Your line is ready to follow" and the outcome says Hannibal then "crossed the river in two places and drew up" (k09). But Mago says the troops "stand" in line and "we face north". The crescent is correctly future ("You mean to advance"). "drew up as planned" also asserts a prior plan no claim states; Polybius gives the order only as it was formed.
Claims: k09, s16, s15.
ops_line 2: "On our left, close to the river, the Spanish and Celtic horse under Hasdrubal will stand facing the Roman cavalry."
ops_line 3: "Next to them will stand half of the heavy-armed Africans."
ops_line 4: "Then will come the Spanish and Celtic infantry, and after them the other half of the Africans."
ops_line 5: "On the right wing will be the Numidian horse."
ops_ground 6: "The Romans face south and we shall face north, so the rising sun troubles neither army."
historicalOutcome, first sentence: "Hannibal crossed the river in two places and drew up his line."

**F12. editorialNote** — three small unsupported phrases.
(a) "who wrote long after the battle": no claim dates any author. Cut the clause: "built from the accounts of Polybius, Livy and Plutarch, who disagree on numbers, on commanders and on details of the day".
(b) "no birth year survives for Hasdrubal, Hanno, Maharbal or Gisco": the evidence is only that no source read gives one (`not-found.md`). Replace with: "no source read gives a birth year for Hasdrubal, Hanno, Maharbal or Gisco".
(c) "the calendar debate over the season of the battle": `not-found.md` says no free source for any such debate was found, so the note asserts an unsourced fact while cutting it. Replace with: "and any reckoning of the solar season of the Roman date".

**F13. decisionGate sourceIds** — sources that cover nothing the gate says.
- `livy_22_61`: s35's Livy half (Varro thanked) is not in historicalOutcome; this is the source's only citation in the briefing.
- `gellius_5`, `macrobius_sat_1`: the date appears only in `setting.dateLabel` and the editorial note, neither of which carries sourceIds.
- `livy_22_46`, `livy_22_47`: the prompt and historicalOutcome use only Polybius for the deployment and the cavalry fight.
Claims: s35, s36, s24.
Fix: add two sentences to historicalOutcome and drop the other two ids from the gate:
"Livy says Varro, on his return, was formally thanked because he had not despaired of the republic."
"The Roman date, the fourth day before the Nones of Sextilis, is given by Aulus Gellius and Macrobius from Quintus Claudius."
(Or cut `livy_22_61` from the gate and from `briefing.sources`.)

**F14. groundTruthMap unplotted gt_venusia, sourceIds** — `plutarch_fabius` covers nothing in the note.
The note cites Polybius and Livy. Plutarch does say Varro "galloped off with a few followers to the city of Venusia" (Fabius 16.5, seen on the page) but no dossier claim quotes it.
Claims: s28, s40.
Fix: drop `plutarch_fabius` from this element (or add that quote to s28).

**F15. historicalOutcome** — two attributions flattened.
(a) "Livy reports 8,000." Livy: "it is said that there were as many as 8000 of his best troops" collected for burial. Replace with: "Livy reports it said that as many as 8,000 of his best troops were collected for burial."
(b) "The Romans were surrounded and killed where they stood." is Polybius's sentence stated as fact, while the next sentence gives Plutarch's dead and (in s28's quote) thousands taken alive. Replace with: "Polybius says the Romans were surrounded and finally all killed where they stood."
Claims: s29, s27, s28.

**F16. groundTruth item 3 (cavalry ground), actual** — Livy's reason given under Polybius's name.
"By the river there was no room to manoeuvre: Polybius says the horsemen dismounted". The lack of room is Livy 22.47 (s24); Polybius gives no reason.
Claims: s24.
Replace the first sentence with: "Livy says that by the river there was no room to manoeuvre, and Polybius that the horsemen dismounted and fought man to man."

**F17. mapFeatures site_canusium, allegiance ENEMY** — no claim.
s01 says only that the Romans had collected supplies "from the country round Canusium". No usable claim says the town was Roman-held on the day.
Claims: s01, s39.
Recommend: allegiance NEUTRAL (or add a sourced claim).

**F18. ops_line, sentence 8** — a qualifier dropped.
"A man might take them for Romans." Livy: "for the most part a body of Romans".
Claims: s19.
Replace with: "A man might take most of them for Romans."

**F19. advisors[OPS].rank "General"** — no claim.
The sources give Mago no rank; they say he commanded the centre with Hannibal (s18, k02). If the schema needs a value, add a clause to the editorial note: "Mago's rank is a label for the chart, not a title from the sources."

**F20. photo_canne_site — licence caveat for the owner to decide.**
The Commons page is CC BY-SA 3.0 as stated, but it also carries the Italian cultural-heritage notice (Codice Urbani): "Reproduction of this image is permitted for personal use or study. A further authorization by the Italian Ministry of Heritage and Culture is required for reproduction for any other purpose, and particularly for commercial use." The other three photographs carry no such notice. This is not a copyright restriction, but the project rule is "public-domain or openly licensed archive items only", so it should be a conscious choice. Also, the stored file is named `canne-citadel-view-over-plain.jpg`; the catalogue (x01) says "archaeological area", not citadel. The name is not displayed.

**F21. editorialNote — disclosure gap.**
The note says the wind is Livy's but not that the supply troubles and the knowledge of the Roman camp are too. Polybius's picture is different (he has Hannibal leave Geronium once the crops could feed the army); scout claim c018 said so but was not carried into the dossier.
Claims: s22, k07, k12, k11.
Add: "The want of corn, the arrears of pay and what Hannibal knew of the Roman camp are Livy's, told of the camp before the move to Cannae."

## Checked and found sound

**Setting and advisor.** Location, morning, 2 August (s36, s09, s12). Mago as Hannibal's brother in the centre (s18, k02). Age and voice are disclosed conventions.

**ops_crossing.** All 11 sentences match s12, s13, k03, k04, k09. Plutarch's wording confirmed on the page: "confounded at first", "more than double their own", the Gisco exchange. "More than double" is Plutarch's and is labelled so in doc_gisco; it is not one of the exact Roman figures.

**ops_line.** Order of battle, Hasdrubal on the left, no name on the right, Roman-style arms, the crescent and its purpose, the strengths (s05, s16, s17, s18, s19). Apart from F7 and F18, sound.

**ops_ground.** The address (k05) is correctly in the past: Polybius puts it three days before the battle. Hopes fulfilled (k08), sun (s15), camp and wind from Mount Vultur (s20). Sentences 7-8 say only where the wind blows from and that it raises dust; they do not state Livy's "proved advantageous afterwards" or the dust in Roman faces. No leak.

**ops_supply.** Sentences 2-5 correctly place Livy's supply troubles at the camp before the move ("there" = Geronium). Sentences 10-11 match Polybius 3.112 on the day before (s10, s11).

**Map features.** Coordinates match s38, s39. One ring for the camps, as agreed.

**Reconstructions.** All 13 quoted phrases in doc_gisco, doc_punic_strength, doc_address and doc_supply are verbatim in dossier quotes. doc_roman_seen and doc_punic_line rows match s13, s16-s19. Captions' chapter references are right (except F5).

**Photographs.** All four images opened and match their captions. Author, date and licence confirmed on each Commons page, including the "Wiki Loves Monuments" and "Wiki Loves Earth 2025" credits. All are `afterTheFact` and show no outcome.

**Beats.** 11/11/8/11 beats for 11/11/8/11 sentences. Every highlight index points at the row or line its sentence speaks of. Both SWEEPs are supported: Vultur to Cannae (s20, "blows from Mount Vultur") and Canusium to Cannae (s01, supplies collected from the country round Canusium). No gesture note carries hindsight.

**Gate.** Prompt; all three labels and rationales; all three outcomes (s25, s26, s31, s33; s06, s10, s22, s23, k06). The inference that the consul who refused would command again on the morrow follows from s06, s10, s12. "Nobody can know" for both counterfactuals matches `not-found.md`. historicalOutcome matches s24-s29, s34, s35 apart from F15. Ground truth items 1, 2, 4, 5 match s04, s30, s25, s33, s21, s07, s12; Plutarch's wind and dust confirmed on the page. gt_vultur and gt_venusia positions match s41, s40.

**Editorial note.** Hanno/Maharbal, wind absent from Polybius, Hannibal born 247, reconstructions and photographs disclosed, placeholder skin: sound.
