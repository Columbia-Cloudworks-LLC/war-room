# Fact-check: edsons_ridge_1942__allied

Checked against dossier.json and the HyperWar pages (Hough, Miller, Zimmerman, Shaw), read with curl. About 95 atomic statements: advisers, 5 nodes (title, summary, transcript, crosshair), 5 map features plus 3 ground-truth features, 4 reconstructions and 2 photographs, beat notes, gate (3 rationales, 3 outcomes, historicalOutcome, 6 groundTruth items), editorialNote.
Rough tally: OK about 68, OVERSTATED 9, UNSUPPORTED 10, LEAK/timing 4, UNCITED 0. Unresolved items are listed at the end.

## Changes (all via spec.py, staging.json, exhibits.json; corpus rebuilt)
| Where | Before -> after | Reason |
|---|---|---|
| ops_outside s5, summary of intel (via doc_help), GT1 | "Our own report puts enemy total at about seven thousand" cut from transcript and from doc_help; GT1 now says the division's report "written afterwards" gave 7,000 | LEAK. Miller (c060): the division report "subsequently estimated" it, so it is not what the staff held on 13 Sept. Anchor to intel_edson dropped; beat removed |
| ops_outside s3, summary, doc_help, claim c039 text | "arrivals of the first of September" -> "arrivals of late August" | Hough gives the 86 pilots/64 planes after the arrivals the day after 20 August, not 1 Sept (claim text was wrong, corrected). The editorialNote says it is not a 13 Sept count |
| ops_ridge s5 | "Henderson Field lies on the north side... knoll behind Edson is the last one in front of the field and CP" cut (beat removed, Henderson photo moved to sentence 1) | The quote (c069) describes the night fight (hindsight) and does not say the first half. Summary "a mile behind it" -> "a mile to the north of it" |
| ops_ridge s2 | "You sent them there because..." -> "You believed that the ridge, if undefended, would give..." | c028 supports the belief only |
| intel summary | "they are in the jungle south of the ridge" -> "known to be advancing toward the Lunga, but not where" | OVERSTATED vs c059. Also "had been near Tasimboko" for c001 |
| intel s3 | "shortly before we landed" -> "shortly before my attack" | c001 wording |
| ops_reserve s8 | "Everything not on those lines tonight is the one battalion" -> "The division reserve tonight is the one battalion I have named" | UNSUPPORTED overreach |
| log_guns s7 | "registration has to follow it before dark" -> "will have to be done again" | UNSUPPORTED timing |
| ops_outside s6 | "will be held by ... one battalion" -> "has the men on it, the guns, and the one battalion behind it" | softened inference |
| Gate prompt | "after dark" removed | c012 says only "they'll be back" |
| Gate rationales | "shorter line held by fewer men", "disorganized", "thin", "last ridge" removed; rewritten to c010/c053/c055/c057 facts; choice label "higher knoll" -> "stronger, higher position" | UNSUPPORTED |
| shorten outcome | claims now also c069, c009, c010, c053, c055, c057 | "held the last knoll" needed c069 in the element's list |
| commit_reserve outcome | "inland defenses" -> "in the west" | c122 refers to the western inland gap; claims add c053, c055 |
| historicalOutcome | Marine casualties (31/103/9 and 59/10/194), "more than 600 Japanese dead found", "Seventh Marines landed 18 September" CUT; "moved up behind him", "broke on the last knoll and the artillery" reworded. Now: c053, c055, c071, c069, c143, c126, c082, c138 (all VERIFIED) and gate `claims` updated | Those figures rest on c017/c018/c083/c084/c085/c099/c136/c137/c140, all HIGH and unverified; the gate listed only c012/c013 |
| GT2 | "assembled his brigade from there shortly before the assault" cut; "About 2,000 attacked" -> "Miller estimates some 2,000" | c065 quote says only that he moved north from the bivouac; the 2,000 is an estimate (c138) |
| GT4 | "The reserve would contain any penetration" -> Vandegrift expected the reserve to contain a force penetrating the inland defenses in the west; "a patrol" kept without the count | c122 context; "some 30" is not in the c080 quote |
| GT6 | "The division did not know how the enemy rated it" (no claim) replaced by c098 believed / c096 actual (17th Army, 19 Sept, 7,500); "still believed" and the 19,000 US figure not used | UNSUPPORTED; 19,000 rests on an unverified claim |
| groundTruthMap correction | "attacked the ridge from the south" -> "Miller estimates some 2,000 attacked the ridge" | "from the south" not in c138 |
| Henderson photo caption | "the day of the landing and before the airfield was brought into use" -> "dated 7 August 1942, about five weeks before this afternoon" | not in catalogue claim c187 |
| editorialNote | adds: advisers' presence/briefing not recorded; withdrawal and reserve move are Edson's/division's moves, not recorded as Vandegrift's order; Ghormley cable reaching the division not recorded; second counterattack and reserve-in-line options not recorded; Hough air figure is not a 13 Sept count; casualties discrepancy; "Colonel Thomas" -> "Lieutenant Colonel Thomas" (matches rank and c149); "only Edson's remark is recorded" -> plus Ghormley's sentence | brief item (5) |
| dossier c080 | trailing period dropped from the first quote | check:sources reported it not found (page continues "CP and near..."); claim text unchanged |

## Confirmed OK (spot-verified on the pages)
c009 and c053 (withdrawal in the afternoon, 250 yards), c013/c055, c045, c054 company positions, c056, c057 (OP, registered on areas south, no reliable maps), c058, c071/c072 (dozen attacks), c077, c082, c101, c126, c127, c143, c064, c066, c090, c096 (antecedent is 17th Army HQ), Thomas/Edson/del Valle ages and ranks, front_east length (about 3,990 yards between the plotted points).

## Not resolved
1. The transcripts present the withdrawal to the higher position and the move of 2/5 as already under way, while the gate asks Vandegrift to choose them. The sources record these as Edson's and the division's moves. Not changed (it is what was true at that hour); disclosed in the editorialNote. A stricter reading would cut those sentences.
2. Ghormley's "very critical" cable (c035): Hough does not say the division saw it; kept and disclosed. Date of the cable is not given (before 11 Sept).
3. "Warships shelling the Lunga area almost nightly" (c041) comes from Miller's 15 September passage; applied to 13 September as a pattern. Left as is.
4. c017/c018/c083/c084/c085/c099 casualty, burial and 7th Marines figures could be restored only after 3-vote verification; I did not launch verifiers. c018 and c116 quote-check failures are in unused claims.
5. zone_enemy_south (1.5 km south of the ridge, SUSPECTED) is an author's depiction of where the morning counterattack met the enemy; sources do not give a position. Label already says "exact position unknown".
6. Kawaguchi bivouac and Ilu-attack plot positions are approximate (stated in their notes). nationalww2museum source unreachable (403), not cited by any usable claim here.

Final checks: build.py, npm run stage, validate:corpus, typecheck all pass; check:sources reports every usable claim sound.
