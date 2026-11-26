# Fact-check: stalingrad_airlift_1942__german

Checked: every node transcript, summary, title and anchor; all 10 map features; the 15 exhibits (14 reconstructed papers, 1 photograph, opened and viewed); the weather picture; beats and gesture notes; screenshots in .shots/; the gate, groundTruth, corrections, unplotted features, historicalOutcome and editorialNote. Each statement was matched against the usable claim quotes and, for the contested points, against the pages themselves (Hayward, Manstein in Russian).
Final run: build.py, `npm run stage`, `validate:corpus`, `typecheck` all pass. editorialNote 449 words.

## Sensitive points tested (all pass unless listed under Fixed)
- Göring: appears only as the 22 November answer ("Ja, it can be done") and "has since left for Paris". No confrontation with Zeitzler and no 600-ton assurance before the gate.
- Nothing dated after 05:40 on 24 November before the gate. Manstein's telephone assessment, Engel's midday notes, war diary from 25 November, Fiebig's and Pickert's warnings, and Seydlitz appear only in the debrief.
- 750 tons only before the gate, in neutral wording ("is put at"). Murray's 600 does not appear.
- 22 November Paulus message carries no time (19:00 is not shown). 21:30 and 23:45 are Hillgruber's footnote; 15:25 and 22:00 are printed in the war diary.
- Photograph: Bundesarchiv 101I-003-3445-33, Demyansk, 22 December 1941; caption, `dated` and placement (on the Demyansk sentence) say so. Image shows men and a Ju 52 on snow; no dead or prisoners.
- Papers translated from German are marked "(translation)" in title and caption.
- Aircrew: "killed" (Forsyth) against "lost" (Manstein; Vaughan and Donoho) kept apart; tonnage and loss figures each name their source.

## Problems found and fixed
1. WEICHS DATED IN A TRANSCRIPT. log_doubts said "the teleprinter message of the twenty-second" (sources give the 22nd and the 23rd). Now "he sent a teleprinter message to the High Command"; anchor and the beat's `earlier` changed to match. doc_richthofen line "(22 November)" removed. doc_weichs line now attributes the 22nd to Hayward and the other placement to Ziemke and Bauer (both verified claims c301, c313).
2. WRONG MOUTH, log_airlift: "We committed almost five hundred Junkers 52s ... against negligible Soviet air opposition" and "Those men ... needed no less than three hundred tons" are Hayward's later analysis ("The comparison with Demyansk was specious"), not recorded as Jeschonnek's words. Reworded to impersonal statements ("The air force committed ... there"); the editorialNote now says the Demyansk figures are Hayward's, not recorded as his. Sentence count and beats unchanged.
3. MANSTEIN'S DATES REVERSED (gate, breakout outcome): the staff's "not before 28 November, even with immediate consent" is a general passage; the "29 or 30 November" figure is in the 24 November entry. The text had them the other way round. Rewritten.
4. "This was close to Manstein's own judgment" (hold_then_break outcome): author's comparison, unsourced. Cut; the outcome now just reports what Manstein writes under 24 November.
5. hold_then_break rationale: "so a breakout would be timed to meet them" was glue; reworded as a description of the option.
6. ops_orders: "Your first order" (an unsourced "first"). Now "Your order".
7. intel_ring: "Only two infantry divisions are at hand" told Ziemke's 20 November availability as the present. Now "were available at once ... were not expected" (and summary). Title "the relief that is coming" implied an outcome; now "is planned". "Mine is that the summer's gains" was broken grammar; now "My counsel is that".
8. Weather: label "Until 21 November" claimed a duration no source gives (the war diary says only that weather kept Manstein from flying and he left by rail on 21 November). Frame label now "Manstein kept from flying; he leaves by rail on 21 November (war diary; Manstein)". Basis OBSERVED ("As reported") and the skin's "outline is a reconstruction" line are right. Kind changed from CLOUD to SNOW as the coordinator asked, and the editorialNote no longer says snow is drawn as cloud (it still says the outline is a reconstruction). Intensity, position (Vitebsk, war diary), radius and label kept.
9. unit_paulus "Paulus: Gumrak", CONFIRMED: the claim (c118) puts him at Gumrak airfield on the 22nd only. Now "Paulus: Gumrak (22 Nov)", PROBABLE.
10. gt_kotelnikovo label "relief start": no claim says the relief started there (c125 says only to stop the Russians north of Kotelnikovo). Label now "Kotelnikovo".
11. groundTruth: "Hitler had no direct contact with Richthofen, Fiebig or Pickert" was wider than c064 (the Berchtesgaden period and train journey) and "calls" for c300's "call". Narrowed and attributed to Hayward. "and got no closer" (Mishkova) had no claim; cut.
12. historicalOutcome: 750 and 500 tons now attributed to Hayward; Tatsinskaya to Murray, Pitomnik to Ziemke; the February 1943 remark attributed to Richthofen's diary as Hayward records it.
13. Exhibits: doc_agdon heading "as of 23 November" had no source; now "20 to 21 November" (the dates of its lines). doc_counsel heading "21 to 23 November" dated Hayward's undated counsel; now "21 November, and in these days".
14. editorialNote: it said Zeitzler's essay "is not used" but the debrief uses it for the pocket's size (c214), and it rested on unverified HIGH claims for Hitler's return (c026), Göring's return on the 27th (c024, c053), Zeitzler's undated clash (c036) and the 600-ton assurance of the 24th (c034, c058, c097, c156). Rewritten on verified claims only (c308, c205, c025, c203, c303, c301, c313); also discloses that ages are worked out from birth years and the photograph is not Stalingrad.

## Left as is (judgement calls, not errors)
- ops_appeal beats 0 and 7: SIGNAL receiver drawn at the Wolfsschanze for messages addressed to the Army High Command (OKH sat nearby, not in the same place). The briefing is set at the Wolfsschanze and Hillgruber says the message was before Hitler; reasonable, but a stricter reading would drop the receiving ref.
- ops_appeal beat 5 points at Kotluban station for "the northern front": plausible, not stated by a claim.
- Weichs's message is treated as one message (Hayward's quoted text and Ziemke's "separate message seconding Paulus"); the editorialNote discloses the conflict in date but the identity is an inference.
- The 750-ton figure is undated in Hayward (stated "within days"); kept pre-gate as the brief requires, in neutral wording. Murray and Paulus's own letter give 600 (claims c057, c226), not shown.
- Hitler's hour of arrival at the Wolfsschanze is unresolved among sources (disclosed).
- Portraits and flag: not present at time of check (portraits.json not yet merged); not reported as a fault.

## Restorable by verification (currently SOURCED HIGH, so removed from the note)
c024, c053 (Göring back at Rastenburg on the 27th), c026 (Hitler's return: Hayward 23rd, HistoryNet 24th), c036 (Zeitzler could date the Göring clash only "between 22 and 26 November"), c034, c058, c097, c156 (Göring's 600-ton assurance on the 24th), c019, c062 (Weichs message dating, Hayward's note giving 23 November), c057 (Murray's 600 tons).

## Addendum (after batch-2/3 verification)
Debrief only; no transcript or beat changed. Used: c323, c104, c149, c191, c130, c024, c053, c026. Not used: c034, c156 (refuted, still CUT).
- hold_then_break outcome and the Mishkova groundTruth item now say Manstein set the relief attack for the morning of 12 December and LVII Panzer Corps jumped off on time (Ziemke, c323).
- New groundTruth item (against Jeschonnek's "transports and bombers"): the aircraft figures side by side, each attributed (Vaughan and Donoho 320 transports and 190 bombers; Richthofen's diary via Hayward, 22 of 47 Ju 52s on the 24th and 9 of 30 on the 25th; Greiner's note of the situation report of 25 November, 298 transports against about 500 needed, 700 tons asked). The text says plainly that they disagree and does not choose.
- editorialNote (427 words): Hitler's return stated as differing (Hayward late on the 23rd, HistoryNet the morning of the 24th); Göring in Paris after the 22nd and back at Rastenburg on the 27th (Hayward).
- Run: build.py, stage, validate:corpus, typecheck, check:sources all pass.
