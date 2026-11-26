# Fact-check: winter_storm_1942__german

Checked against dossier.json, the sources (re-read: Adam ch. 4 on militera, Ziemke ch. IV on HyperWar, Doerr G.IV-V on militera, Defense Media Network article, the verifier notes for c210/c212) and the screenshots of ops_order 0 and 10, log_air 4 (before) and ops_order 0 (after the fix). Not opened: the other 55 screenshots, so paper line-runoff and pointer collisions were not checked beyond those.

Approx. 190 statements (transcripts, summaries, 12 features, 11 papers, weather, gate, ground truth, corrections, editorialNote). OK 171, OVERSTATED 11, UNCITED 0, LEAK 0, UNSUPPORTED 3 (all in the editorialNote or a caption).

## The sensitive points, as tested

- Manstein/Adam never blended in a node, paper or gesture: ops_order, ops_eismann (Manstein only), intel_conference, intel_eismann, intel_front (Adam only). Papers are labelled per account. Passed.
- Gate prompt DID blend them: Adam has Paulus say Army Group "is silent" and its only answer was "wait, and begin Thunderclap only on a direct order", with no breakout order yet on his return that evening; Manstein has the 18:00 order. Fixed (attributed each).
- Tanks: transcripts use only Adam's 40 to 50 (16 Dec). Manstein's "about 100" appeared only in the editorialNote on unverified HIGH claims: cut.
- "Easter" is in ops_eismann and its paper only; Adam's nodes do not have it. The claim "the only source" was untrue (a Defense Media Network article repeats it, from Manstein): reworded to "from whom the remark comes" in the note and the paper caption.
- Fuel before the gate: 30 km only (c061, c062, c098). 20 to 30 km, 18 miles, 12 miles appear only after the gate, each attributed (Hitler heard 18, Schmidt 12 on the 21st, Greiner 30 km on the 20th, Paulus 30 km by Doerr).
- Spearhead: 48 km only in Manstein's mouth/papers, tagged "(Manstein)"; 35 miles only in the note; Adam's "over 50 km" in his node.
- Nothing dated after the evening of 19 December before the gate. Checked every transcript, feature label, paper line, beat note.
- Panzer division: now attributed three ways (see below). Doerr: only "Doerr writes/judges/says" in the debrief. Counterfactuals: both roads not taken end in "unknowable"; the hold choice states what happened, not a counterfactual.
- Airlift figures are the army's reports as Ziemke gives them (c067, c181), distances Manstein's (c147); Pickert's own words are only the 22 November exchange (c321-c324, Hayward). Passed.
- Weather: the claim (c113, Ziemke p. 70) is a general remark about "the early winter", in a passage written after the relief attempt failed; it does not date any particular day. The picture is SEASONAL, so basis and label ("Usual for the season", reconstruction note) fit. Frame label said "Some days this winter": changed to "Some days of the early winter (Ziemke)". Fog radius 35 km (larger than the pocket's 27) cut to 27. The FAIR "MODERATE" intensity at the air bases has no source word behind it (Ziemke says "clear"); left as drawn, noted here.
- SIGNALs: sender end is sourced in both accounts (Novocherkassk: Manstein c141, Adam c053). The receiving end was drawn to Gumrak, but no free source places Sixth Army headquarters at Gumrak (not-found.md line 33 and 51; Adam passes the command post on the way TO Gumrak, and has Eismann land at Pitomnik). Fixed: all three SIGNALs now end on the pocket (zone_pocket), which Manstein's English gloss supports ("sent his intelligence officer into the pocket", c001). Re-shot ops_order 0: renders correctly. The other two (ops_eismann 0, intel_eismann 0) use the same change, not re-shot.

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| Gate prompt | one voice: army group answers "wait", and order makes Winter Storm first phase | "By Adam's account ... By Manstein's, his order of 18:00 ..." | two conflicting accounts blended |
| Winter Storm rationale | "Forty to fifty tanks stand ... lorries wait at Karpovka ... Eighth Air Corps is to drop" as present facts | dated to Adam's conference of 16 Dec, past tense; 48 km "by Army Group's reckoning" | wrong day, spliced accounts |
| Winter Storm outcome | Schmidt and Paulus thought breakout better if evacuation followed at once | adds "though they regarded evacuation as an act of desperation ..." (c196) | half of the claim only |
| Hold rationale | fuel, 40 km and thin infantry as bare facts | "In Adam's account ..." | Adam's (and Paulus's) reports; Doerr's 11 of 22 in another outcome differs from "most" |
| Hold outcome | "A panzer division was then taken from the relief force: the 6th in Doerr and the High Command's report, the 11th in Ziemke" | Doerr: 6th released on about 23 Dec; OKH report of 25 Dec: parts of the 6th disengaging; Ziemke: Manstein takes the 11th from Fourth Panzer Army | the report does not say "taken from the relief force"; Ziemke says Fourth Panzer Army, and the 25 Dec report also names the 11th |
| historicalOutcome | Paulus "had the LI Corps hand companies ... and formed fortress battalions" | Paulus told Adam LI Corps had been ordered ..., battalions were to be formed (c313) | an order reported, not executed formation |
| Ground truth, Hitler 20 Dec | "a figure Warlimont's commentary doubts" | "a note by Warlimont in the same volume says may not be exact" | verifier notes say "may not be exact", not "doubts" |
| unit_tepke | "Lorries, Karpovka", CONFIRMED | "Tepke, Karpovka (16 Dec)", PROBABLE | the report is of the 16th |
| editorialNote | "about 100 (Manstein)"; "the only source for the 'Easter' remark"; Hube sentence; "drawn to Gumrak" | cut; "from whom the 'Easter' remark comes"; cut for the word limit; "drawn into the pocket" plus a line that Adam's 30 degrees of frost and Ziemke's near-freezing differ | unverified HIGH; false "only"; signal fix; temperature conflict is in the corpus (c111 note) and was undisclosed. 444 words |
| doc_eismann_answers caption | "the only source for the 'Easter' remark" | "where the 'Easter' remark comes from" | as above |
| ops_eismann beat 3 | POINT at the two air bases for "no way to improve our air supply" | gesture removed (paper highlight stays) | the sentence names no place; Manstein does not name the bases in Eismann's message |
| Weather | see above | | |
| Three SIGNALs | receiver site_gumrak | zone_pocket | see above |

Build, `npm run stage`, `validate:corpus`, `typecheck` all pass after the changes.

## Left as is, for the reader to know

- ops_order and the Winter Storm paper mix Manstein (order, 48 km) and two lines marked "(Ziemke)" (breakout "as far as the Myshkova", "get ready but do not start until ordered"). These are marked per line and do not conflict; not an error.
- doc_relief line 1 (6th and 23rd Panzer Divisions, plan of 1 December, Ziemke; c120 is tagged HINDSIGHT by its author). A 1 December plan the army knew as "Winter Storm"; its composition at that date is attributed. Judged acceptable; the 17th Panzer Division is not named there.
- intel_conference beat 3 focuses the "Breakout armour" zone (PROBABLE) for a report of 16 December with no `earlier`; the zone's position rests only on "near the intended breakout point" and the label carries no tank count. Minor.
- c008 says "quartermaster"; the Russian text says "chief of the rear" and the transcript uses "chief of rear services". Fine.
- c113's claim text adds "varied sharply over short distances"; the transcript says only what the quote says.
- No free source places the 6th Army headquarters at Gumrak; the setting says "near Gumrak" (scope.md). The editorialNote already says the site is not sourced.
- Features site_morozovsk and site_tatsinskaya are plotted at the towns' OSM positions, labelled "airfield"; the note says places are modern OSM positions.
- c312 and the 18:00 order conflict in time (Adam: no order on his return; Manstein: order at 18:00) is now disclosed in the gate prompt only; no node asserts either as fact in the other's voice.

## Restorable by verification (HIGH, SOURCED, not VERIFIED)

c021, c069, c095, c183 (Manstein: Paulus reported about 100 usable tanks with fuel for 30 km); c068, c180 (Ziemke: about 100 tanks reported in early December). With any of these verified, "about 100 (Manstein)" can go back into the editorialNote as a disclosed conflict with Adam's 40 to 50.

## Portraits and flag

None exist yet (portraits.json absent); not checked, not reported as a fault. depth.py's MISSING list is only those, plus "no archival exhibit" (the note says so) and "weather word, no weather picture" on ops_order and ops_eismann (the word is "Winter Storm", the operation).

## Addendum, 19 November 2026 (after verification batches 12 and 13)

- editorialNote: restored the tank conflict as "40 to 50 (Adam), about 100 (Manstein, undated; Ziemke and Bauer, reported in early December)" (c021/c069/c183/c095, c180 verified; c068 not used); the temperature line now says Adam's 30 degrees of frost differs from Ziemke's near-freezing weather of about 23 December (c199/c112), debrief note only; 448 words.
- Relief march: MOVE on ops_order sentence 9 now runs Kotelnikovo, Zalivsky (47.978, 43.460, OSM village node/913602070), the corps' zone. Sourced by c123/c230 (13 December). Those are HINDSIGHT-tagged and build.py refuses them in a node's claims before the gate, so they are not listed there; no text added. The waypoint sits on the route and the shot (ops_order-09) renders the track through it.
- build, stage, validate:corpus, typecheck, check:sources pass.
