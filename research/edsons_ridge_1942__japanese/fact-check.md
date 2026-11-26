# Fact-check: edsons_ridge_1942__japanese

Checked: 2 advisers, 3 nodes (title, summary, 22 sentences), 6 features, 3 reconstruction exhibits and their beats, the gate (prompt, 3 choices, historicalOutcome, 5 ground-truth rows, corrections, reserve unit), editorialNote. About 95 atomic statements: roughly 70 OK, 12 OVERSTATED, 10 UNSUPPORTED, 1 transcript leak-adjacent (none true LEAK), 0 UNCITED.

| Where | Before | After | Reason |
|---|---|---|---|
| intel_orders s3 | "has estimated ... has been optimistic" | "In mid-August ... estimated ... was optimistic" | c034 is mid-August |
| intel_rear s7 | "the base ... can give you nothing more" | "That is the base you marched from." | no claim for "nothing more" (OVERSTATED) |
| site_oka | "near Kokumbona", PROBABLE | "near Kokumbona on 8 September", SUSPECTED | c008 dates the position to 8 Sept |
| attack_ridge rationale | "not the enemy", "shortest way", "fleet and army expect the airfield" | rewritten to c028 (avoid jungle, open ground, just after dark) | UNSUPPORTED |
| attack_ridge outcome | "drove defenders back to last knoll and stopped there"; "scratched" | c150 (hold final knoll), 1,992 rounds, "on the ridge itself", "tactically ... scratched" | OVERSTATED; added c150, c026 |
| postpone rationale | "nobody has seen the ridge", "thirty miles away", "three attacks into one" | c022/c008-based wording, last sentence now regrouping (c026) | UNSUPPORTED speculation |
| postpone outcome | rations "soon exhausted" | "seem to have been quickly exhausted" | Miller hedges |
| withdraw label/rationale | "join Oka"; "Surprise is gone" | "Break off west..."; guns/supplies left behind, Tasimboko raided (c016, c019) | UNSUPPORTED |
| historicalOutcome | "close to breaking through ... failed", "other two prongs struck weakly", "ordered survivors west" | attributed to Marine monograph (c108), c073 forces, c138 "decided to try to concentrate" | OVERSTATED; gate claims extended |
| groundTruth 1 | "Tokyo estimated" | "In mid-August IGHQ estimated" | date |
| groundTruth 4 | "eastern line"; composition stated flatly | "3d Bn, 1st Marines on the Ilu"; Miller's caveat on composition | OVERSTATED |
| groundTruth 5 | "raid from inside the perimeter" | "Edson's troops, who went on to hold the ridge" (c019 added) | UNSUPPORTED |
| editorialNote | Oka "out of touch" | "more than thirty miles ... on 8 September"; added that postpone/withdraw options are reconstructed, not recorded as considered on the 13th | honesty |

Notes:
- c166 quote-check flags its first quote MISSING (formatting); I confirmed the page shows "5th of July 1890", Colonel and 124th command, so Oka's age 52 stands. c155's birth year 1895 is on the page heading (not in the quote text), so Futami's age 47 stands.
- The 8 September raid date rests on c019's claim text; its quotes carry no date (verified 3-0 on the claim). Left as is.
- Exhibits and beats checked: no hindsight, no change needed; sentence counts unchanged so staging.json untouched.
- Hindsight items kept behind the gate only. Nothing unresolved.
- Ran build.py, npm run stage, validate:corpus, typecheck: all pass.
