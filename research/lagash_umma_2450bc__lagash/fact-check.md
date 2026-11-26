# Fact-check: lagash_umma_2450bc__lagash (20 November 2026)

Independent audit under `research/early_history__common/factcheck-brief.md` and the `fact-check-briefing` skill. Fixes were made in `spec.py`, `staging.json` (edited directly: the generator `scratch/mkstaging_lagash.py` is now STALE and must not be re-run without porting these changes), `exhibits.json`, `portraits.json` and three small dossier changes. Then build.py, `npm run stage`, `validate:corpus`, `typecheck`, `check:sources` (all clean: 253 live claims, 139 usable, 0 untrusted) and `npm run shoot` (163 screenshots).

## What was checked

- Every transcript sentence (50), node title and summary, advisor notes, 8 map features, the gate (prompt, 3 choices, historicalOutcome, 6 ground-truth items, 3 unplotted), the editorial note, 17 reconstruction papers line by line, 5 archival exhibits (each image opened), 4 portraits and the emblem (each image opened), all 50 beats, against the QUOTES of the claims used.
- Pages re-read: CDLI Stele composite (order of passages: Akurgal, Ningirsu's claim, birth, proclamation, dream, then the battle), CDLI cone composite, Cooper (1983) ch. III-IV, King (1910) on Kish, Schrakamp (2010) on the chariot, the Commons records of the cone photograph and the Sarzec plate, CDLI P222532, the opposing card's Commons record.
- Verifier votes in verify/ and verify/round1 read for hedges and restorations.
- Rough count of atomic statements: about 230. OK about 200; OVERSTATED 14; WRONG MOUTH 2; LEAK/wrong day 2; UNSUPPORTED (resting on unverified HIGH or on nothing) 6; UNCITED (claim missing from an element's list) 4; missing disclosures in the editorial note 4.

## The stager's flags, ruled

1. **doc_ush_dating / Kramer (c056)**: kept. c056 (VERIFIED) added to intel_field `basis`; c196 added too (Cooper's "his father Akurgal").
2. **intel_mesilim sentence 1** ("Ningirsu is the god of Lagash, and Shara is the god of Umma"): the texts used do not say it in so many words; it is Cooper's gloss. MARKED SCHOLAR, c004 added to `basis`.
3. **c246 to c249**: each quote is on the CDLI page and is the line it is said to be (birth and span, lines after "he does proclaim(?)"; dream lines "On your right side / Utu…", "They shall raise a hand against him…"; Akurgal passage, "he made a claim(?) within the wind:", "With ... men ..."; cone opening and Ush). All stand before the battle in the Stele's own order. OK.
4. **Mace-head photograph**: moot after the re-stage; it now sits on intel_mesilim sentence 4 (the mace-head sentence), which is right. Its `afterTheFact` was false although it is a modern photograph: set true, as on the other object photographs.

## Changes (before → after, reason)

Transcripts and marks:
- intel_field s1 "In the days of Akurgal your father, king of Lagash…" → "your father" removed. Unmarked; the parentage rests only on hindsight-tagged or unverified claims (c013, c196; c040 unverified). It stays in the marked sentence 2 ("in your father's days", Cooper).
- intel_field s6 "He is not alone in this, for Kish stands with Umma." → "It may be that he is not alone in this, and that Kish stands with Umma." (SCHOLAR kept). Cooper's inference is conditional on a queried translation ("must abandon?", "if they are properly translated"); King only "conjectures".
- intel_mesilim s1: MARK ADDED, SCHOLAR (flag 2).
- log_field s0 "Lord, Ningirsu has claimed the Gu'edena in his own voice." → "Lord, it is told that Ningirsu has claimed…" WRONG MOUTH: the claim is the god's speech in the Stele.
- log_field s1 "Umma has my hay, he says, my own property…" → "Of Umma he says: my hay, my own possessions, in the field of the Gu'edena." Cooper's "has" is the auxiliary of a lost verb ("Umma has [2 fragmentary cases] my forage"), not possession; "possessions" is the CDLI wording the note says is followed.
- log_field s5 ("The boundary is marked by a levee and its channel.", PROJECT) → "The boundary is marked where Mesilim, king of Kish, struck his measuring line." MARK REMOVED, now recorded (c003). WRONG DAY: the levee and channel come from the cone's account of what Eannatum did with Enakale AFTER the battle (c025, c036); it could not stand before the gate. c025 removed from the node's basis; paper doc_boundary_channel removed; the beat now shows doc_cone lines 1-2.
- log_field s7 "One great channel" → "One channel" ("great" not in Hritz's words for it).
- ops_levy s10 "…and with what other men he holds the field." → "…and said that with other men he is able to exploit the field." Cooper's second clause is a statement, not a question.
- Summaries: log_field ("Ningirsu claims… as his own property" → "The Stele has Ningirsu claim… possession"); log_dream (the corpses and the killing now read as a promise, not as an event).

Advisors and features:
- INTEL note "two reigns later" → "later, under Enmetena"; LOGISTICS note "a priest of Ningirsu's service" → "a priest named on a vase of Ningirsu's table service" (c060 says no more).
- zone_guedena note "Nobody has located the Gu'edena." (unsourced negative) → "not securely located: Hritz (2021) says few of the places in the texts are…" (c210).

Gate:
- march: claims c097, c101, c099 added (the rationale rested on them unlisted); "the ruler of Umma was killed in Umma" → "hands were raised against the man of Umma and he was killed in Umma" (S&S's words; subject lost in a gap).
- appeal and rent outcomes: "No text says Eannatum considered this" (unsourced negative) → "This course is this project's, not the record's". "King thought" → "King conjectured". rent: "The cone says Urlumma… could not repay" → attributed to the CDLI translation, "was unable to repay that barley" (new claim c250; Cooper queries his own verb).
- historicalOutcome: the arrow now keeps the translator's query ("broke it off(?)"); "The later cone puts that strip at 215 nindan" spliced the Stele's border territory with the cone's border with Enakale, which Cooper says the Stele cannot be the source of → reworded as the cone's own statement, with Cooper's "summary conflation"; "The settlement did not last." (glue) removed; "Umma's version would be a mirror image" → "what little survives… suggests". c104 (King's scouts, unused and listed as cut) dropped from the list.
- groundTruth 2: "The preserved text of the Stele names no ruler of Umma" (refused flat by a verifier) → "King noted that Eannatum does not name Umma's leader on the Stele"; "Cooper and Bauer identify" → "Sallaberger and Schrakamp report that Cooper and Bauer suggest identifying".
- gt_kish: King's hedge "with considerable probability" restored; c063 added.

Editorial note (519 words, within the 520 allowed): added the missing disclosures (portraits of roles are carvings and not the persons; Dudu a priest of a later reign; the emblem is no flag; one image is a plate of 1886, cropped; the rest modern photographs). "D. A. Foxvog's translations" → "the translations published by the CDLI, credited there to D. A. Foxvog" (the pages credit him as the updater; verified c159 notes no translator is named). "No battlefield has been located" (unsourced negative) removed. "none under non-commercial terms" and the Winter/Steinkeller detail trimmed for room.

Papers (staging.json):
- doc_cone: three lines now give the CURRENT wording of the CDLI page ("demarcated the (border) ground.", "struck the measuring line upon it,", "and on that place he erected a stele."); the page shows the former wording struck through (new claim c251). Caption "two reigns after Eannatum" → "under Enmetena, Eannatum's nephew".
- doc_boundary_channel: removed (see log_field s5).
- doc_levy: "mostly" restored to both figures (Schrakamp: "meist").

Exhibits and portraits:
- cone_enmetena: the Commons record says only "Sumerian Cuneiform Stone Cone. Cone of Enmetena, king of Lagash, Ancient Near East Gallery, Louvre"; it gives no museum number, and CDLI's AO 3004 is clay. RULING: the caption may not name AO 3004 or CDLI's date. Caption and `dated` rewritten to what the record says; cdli_p222532 dropped from its sources.
- Commander `identification`: the sentence about the Louvre/King dispute rested on c075 to c077 (HIGH, unverified). Cut; the note now gives only the Louvre's "Eannatum (conduisant, char, lance)". king_1910 dropped from its sources.
- OPS portrait: the Sarzec "lancers" plate shows the SECOND register (fleeced skirts, spears on the shoulder, no shields), not the first as the note and claim portrait_ops said ("helmet, shield and spear"). Note rewritten; "leading spearman" dropped (the cropped man is at the rear of the group). Dossier claim portrait_ops text and first quote corrected to the second-register line.
- LOGISTICS portrait (Dudu): in this photograph the figure has NO readable head: the carving is broken above the shoulders; what the old note called a worn face is the chest and clasped hands. Crop tightened to shoulders, chest and hands (x 0.635, y 0.13, w 0.24, h 0.2844; ratio 0.8); note now says so. No crop can show a face.
- INTEL portrait: unsourced negative "No portrait of a man of the boundary survives" removed.
- Emblem: name begins "Not a flag:", quotes the Louvre; OK. The Commons file is named "…AO2394" while the Louvre's number is AO 2354: a filename slip on Commons, the credit does not repeat it.
- flag_opponent claim: quote found on the Commons page as given. Not mine to edit, but the opposing card's name in research/opponents.json ends "no emblem of Umma is recorded", an unsourced negative.

Dossier: c250 (HINDSIGHT, LOW) and c251 (AT_THE_TIME, LOW) added with machine-checked CDLI quotes; portrait_ops corrected.

## Marks added, changed, removed

- Added: intel_mesilim s1 SCHOLAR.
- Removed: log_field s5 PROJECT (sentence replaced by a recorded one).
- Unchanged and checked: 17 SCHOLAR, 5 PROJECT sentences; node log_dream's PROJECT framing reads as "you have told / it is told / you have proclaimed" throughout.

## Restorable by verification

- c075, c076, c077: the Louvre/King disagreement over the large figure on the mythological face (would restore the commander note's second sentence).
- c040 or c042: Eannatum son of Akurgal in his own inscription; Enannatum I as the reign between (would restore "your father" in an unmarked sentence and "two reigns later").

## Not resolved / to report

- "As it was" debrief plot is crowded: the Gu'edena label lies over Zabalam's, the Antasura label under it, and the Umm al-Aqarib label runs through the zone; the same Gu'edena/Zabalam collision shows on "As plotted". A skin matter, not patched.
- intel_field s5 "north-west of Girsu": by the OSM points the bearing is about 293 degrees (west-north-west). Left, marked SCHOLAR.
- log_field s4 ("As Lagash holds it, Umma has not paid…") is Cooper's general account of the excuse Lagash had to hand, not of this moment; left, marked SCHOLAR, the paper quotes him.
- The papers still say "Foxvog's translation (Cuneiform Digital Library)"; the pages credit Foxvog as author of the update, not as translator in so many words.
- shoot flags two STILL frames (log_field-04, ops_levy-06): papers with no gesture; no fault.
- Not done: contact sheets were sampled (intro, three node frames, both truth plots, the march debrief), not all 26 read.

## Depth after the audit

5 nodes, 725 words (median node 146), 8 features, 35 sources, 50 beats (96% with an exhibit, 22% with a gesture: LOW), 5 archival images, 17 reconstructions, 6 ground-truth items, 0 plot corrections (LOW), 3 unplotted, editorial note 519 words. MISSING: nothing.
