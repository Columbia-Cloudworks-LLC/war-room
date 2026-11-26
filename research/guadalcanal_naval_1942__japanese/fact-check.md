# Fact-check: guadalcanal_naval_1942__japanese

Checked: advisers, 4 node titles/summaries/transcripts (about 30 sentences), 4 map features, 5 exhibits (4 reconstructions, 1 photograph), 30 beats, the gate (prompt, 3 choices, historicalOutcome, 5 groundTruth, 3 unplotted features, correction), editorialNote. Checked against dossier claims and the HyperWar Marine history text.

Residue of cut combinedfleet.com claims: none found in text, labels, beats or exhibits (searched 0200, 1530, 1,370, 0737, Junyo, Hiyo, wounded). Only the editorialNote mentions, truthfully, that a timed-order record was not used. Nothing before the gate says Hiei was abandoned or scuttled (c113 appears only after the gate, dated 14 Nov).

## Changes (before -> after, reason)
- ops_plan summary: "Abe withdrew at 0200" -> cut. UNSUPPORTED (leftover of a cut claim).
- ops_plan transcript: "Admiral Abe met enemy ships" -> "The bombardment force met enemy ships" (anchor updated). No usable claim ties Abe to the action; c137 speaks of the bombardment force. Adviser post "Commander of the bombardment force (Hiei, Kirishima)" -> "Commander, Combat Division 11" (c197).
- ops_enemy: "Admiral Abe's officers believe" -> "Officers of the bombardment force believe"; same in the doc_assumptions exhibit line and groundTruth 3 ("Hiei's fire-control officer", c046).
- unit_hiei position and the intel_night crosshair: lat -8.964 north of Savo (a precision found only in HINDSIGHT claims c098/c099, not usable before the gate) -> Savo Island position, label "Near Savo Island" (c022 says only "near Savo").
- Gate claim lists: rationales used claims not listed. Added c064, c007, c016 (choice 1), c030 (choice 2), c011, c006, c051 (choice 3), and c201, c054, c102, c127, c125, c113 to the gate (for historicalOutcome). Added c093 to choice 1 and groundTruth 5, c079 to unit_enterprise and unit_lee, removed c007 from groundTruth 1.
- Choice 1 outcome: "Before he arrived, ..." (unsupported sequence) -> "Shortly after midnight that morning ... had shelled the field"; Kondo order dated "on the 14th" (c201). "Kondo's officers ... under the guns of American battleships" -> "the Japanese officers, who had expected cruisers, found they were up against American battleships" (c127). "Four transports were run aground at Tassafaronga" -> the four survivors lay there on 15 Nov, three beached and unloading per the Army history (c093; the fourth was pulling away). OVERSTATED.
- Choice 3 rationale: "Hold ... in the Shortlands" -> "Turn the eleven transports back" (the convoy was already at sea).
- historicalOutcome: cut "Tanaka wrote the last large-scale effort ... had ended" (c138/c162, HIGH, only SOURCED) and "31 December IGHQ cancelled" (c142, same). "Kondo was beaten by two American battleships" and "aircraft from the field that was to have been silenced" (unsupported) -> rewritten from c201, c054, c102, c127, c125, c113.
- groundTruth 1: "as the battleships had in October" (implied success the claim does not state) -> "once and for all" (c051).
- groundTruth 2: "damaged but in action" cut (no claim).
- groundTruth 3: "had not yet arrived" -> "were with the Enterprise group to the south" (c076/c079).
- groundTruth 4: "learned only when the battleships opened fire" -> "found they were up against battleships only in the action itself" (c127 quote does not mention gunfire).
- groundTruth 5 and Tassafaronga feature: "four ships were beached" / "only ships of the eleven to reach Guadalcanal" -> four survived, three beached and unloading, fourth pulling north (c093, c105).
- editorialNote: added that Abe and Tanaka were at sea and appear as a staging device, with no source recording their reports reaching headquarters.

## Left as is / not resolved
- Abe as speaker of the Hiei/Kirishima officers' recollections: disclosed in the editorialNote as reconstruction; no usable claim states Hiei and Kirishima were Abe's division.
- log_convoy last sentence rests on c064, whose claim dates Tanaka's knowledge to 14-15 Nov; the sentence states the need without a date.
- The order to Kondo was given on the 14th, so choice 1 ("shell the airfield tomorrow night") is an option framed from documented facts, as the outcome text admits.
- Beat CIRCLE radius 20 km around Savo is a drawing device, not a sourced distance.

Final: build.py, npm run stage, validate:corpus and typecheck all pass. check:sources not rerun.
