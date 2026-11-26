# Fact-check: tenaru_1942__japanese

Checked against dossier.json (37 claims used), the cached source pages and scope.md. About 75 atomic statements across 2 advisers, 3 nodes, 6 features, 4 exhibits, 20 beats, the gate (prompt, 3 choices, outcome, 5 ground-truth items, map corrections, 2 unplotted features) and the editorialNote.
Counts: OK about 55; OVERSTATED 6; UNSUPPORTED 3; LEAK 4 (some statements fall in two classes). All fixed in spec.py / staging.json, then build.py, `npm run stage`, validate:corpus and typecheck all pass (corpus file regenerated; 0 claims needing verification).

## Changes

| Where | Before | After | Reason |
|---|---|---|---|
| ops_orders | "The army made its decision without a clear picture of the enemy's strength." (+ exhibit line) | Cut; next sentence now "What the army believes about the enemy's strength, I will set out for you." | LEAK: historian's verdict (Hough) put in the army staff's mouth; breaks the fog. Beat and exhibit line removed. |
| ops_estimate | "On that reckoning your first echelon alone is a match for him in numbers." | Cut (anchor `your first echelon alone` removed) | UNSUPPORTED: no claim says it; 1,000 vs 2,000 is not a match. |
| ops_estimate | maps "show the American positions clearly"; "one battalion at the mouth of the river" | "showed ... and showed them clearly"; "one battalion in line" (exhibit doc_maps line 0 too) | OVERSTATED: Brush only says the maps showed 1/1 unoccupied on the right of 2/1 and nothing beyond; "at the mouth" is not in the quote. |
| feature front_river | "American battalion at the river mouth (from the maps)" | "American front, as the maps show it" | Same. |
| log_echelons | "After it, by the army's plan, comes the Thirty-fifth Brigade." | Cut | UNSUPPORTED by any usable claim (Hough/Miller say it, but no dossier claim; c142 is only Kawaguchi's command). |
| log_echelons | "all there is on this side of the island" | "all there is of your detachment on the island" | OVERSTATED: the 500 Yokosuka SNLF also landed (Kokumbona), so "this side" was an inference. |
| feature site_patrol | claims c012, c036 gave no place; label had none | added c048 (patrol route toward Koli Point-Tetere), label "(east, toward Koli Point)" | Position had no supporting claim. Coordinates remain schematic. |
| gate prompt | "so the Americans know you are ashore" | cut | UNSUPPORTED/LEAK: rests on the "shaken at being discovered" claim (c013/c093), HIGH and not VERIFIED. |
| attack_now label and rationale | "across the sand bar"; "bayonet assault ... in the dark" | "at the river mouth"; "The airfield lies beyond the river mouth." | LEAK: sand bar details come from accounts of the attack; "bayonet plan" (c039) quote says only that 200 rushed the bar. |
| attack_now outcome | "was cut down; the attacks that followed failed ... came in behind him while tanks crossed" | 0310 rush; by 1400 confined by river, beach and envelopment from left and rear; light tanks across the sandspit at 1500 | OVERSTATED: "cut down" and "attacks failed" not in any usable claim; now quotes c071/c075/c076. |
| wait rationale | "twice the men, and the brigade after them ... nobody at Rabaul can state" | "brings the rest of your detachment ... Rabaul can only estimate, at 1,000 to 2,000" | OVERSTATED/UNSUPPORTED (arithmetic, 35th Brigade). |
| wait outcome | Marine history "concludes the defeat showed 'the impropriety'" | says Ichiki's suicide "pointed up for the Japanese the impropriety" | c105 attributes it to the suicide, not "the defeat". |
| go_round rationale/outcome | "prepared but empty"; "ground was passable" | "being prepared but not occupied"; "upper stream bed was dry" | OVERSTATED vs c049 ("preparing", "not occupying") and c064. |
| historicalOutcome | "American official histories say he was shaken at having been discovered" | cut | c013/c093 are HIGH and unverified, so not usable; cannot be stated. |
| historicalOutcome | Tanaka "wrote afterwards"; 'the defeat' | "said afterwards"; 'the tragedy'; c090 (LOW, usable) added to gate claims | Hough says "later had this to say"; quote was uncited. |
| groundTruth 5 | believed "Nothing in the army's instructions spoke of American aircraft" | believed "The airfield was the objective, to be retaken quickly"; actual "By 20 August the field was ready and the first American planes had arrived" | UNSUPPORTED negative; c096 does not say it. |
| editorialNote | inland option "not recorded as considered" | wait and inland both unrecorded; maps were captured with the patrol, so staff knowledge of them is a reconstruction; Tanaka's Midway line is adapted from postwar recollection | Honesty about reconstruction and options not in the sources. |

Staging: beats removed for the three cut sentences (ops_orders 9 to 8, ops_estimate 7 to 6, log_echelons 7 to 6); one beat per sentence still holds (stage reports 20 beats). Exhibit lines for doc_orders and doc_maps corrected.

## Unresolved / not confirmable
- Futami's age (47): sources give only birth year 1895, so he was 46 or 47. Tanaka's 50 is right (born 27 Apr 1892). Left as is; affects casting only.
- Pacific War Encyclopedia says Futami himself doubted Ichiki alone could retake the island and put the Marines near 8,000 (c133, HIGH, unverified). The briefing has him present the 1,000 to 2,000 estimate; whether that was his view on 20 August is not confirmable, so the claim is not used and his own view is not voiced.
- unit_reserve and site_patrol coordinates, and the front_river path, are approximate; no source gives coordinates.
- Quote-check flags c021 and c081 as MISSING for single evidence items; the cached pages contain the text (case and footnote marker mismatch only). The Tanaka Midway quote is a postwar remark, not words from August 1942.
- "Americans know you are ashore" and "shaken at discovery" need c013/c093 verified (3-vote) before they can return.
