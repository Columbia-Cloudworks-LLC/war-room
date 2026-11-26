# Fact-check: guadalcanal_landing_1942__japanese

Checked: advisers, 5 nodes (title, summary, 40 transcript sentences), 5 map features and 2 unplotted ground-truth sites, 5 reconstruction exhibits (every line), beat gesture notes, gate prompt, 3 choices, historicalOutcome, 4 groundTruth items, editorialNote. Roughly 120 atomic statements against dossier claims in claims-used.json and the HyperWar pages (Miller ch. III/IV, JM-45). Counts: about 100 OK, 10 OVERSTATED, 1 LEAK/unsupported, 0 uncited-source gaps (sourceIds derive from claims), 1 allegiance error.

## Changes (spec.py, staging.json; corpus regenerated)
| Before | After | Reason |
|---|---|---|
| Summary: "the rest committed to Port Moresby" | "the South Seas Detachment is committed" | c018 covers only that unit |
| intel_enemy summary/transcript: "no means, here or in Tokyo" | "in Tokyo" (also in exhibit line, choice rationale) | c125 (Miyazaki) speaks of Tokyo only |
| intel_savo: "cruisers and destroyers" | "cruisers and a destroyer" | c175/Miller: one destroyer |
| intel_savo summary: "did not go on to the transports" | "then withdrew northward" | no usable claim (JM-45 says it, but not in dossier) |
| "my flag is ashore here" | "was returned ashore here" | c176 says sources do not place him there on 13 Aug |
| ops_shipping: "rests on its experience in China and Malaya" | "apparently rests" (transcript, exhibit, groundTruth) | c036 says "apparently" |
| ops_shipping: "advance unit alone is nearly a match for the enemy in numbers" | cut clause | unit size (1,000) is hindsight c130; no at-the-time claim |
| ops_moresby: "The army was built for Port Moresby"; "That is why so little ... free" | "work has been"; "And so little ... free" | causal/overstated beyond c122 |
| site_tulagi: ENEMY, "garrison silent since 7 August" | FRIENDLY, "garrison's last signal, 7 August" | the garrison was Japanese; silence not a claim |
| groundTruth: "By the evening of 8 August" 10,900 | "By 9 August" | c095 says 9 August |
| gate all_in outcome: "Tokyo came to this later" (2d Division) | states 29 Aug 2d Division fact, not an equivalent decision; unknowable outcome kept; Zimmerman quote clarified "the enemy being Japan" | 2d Division order is not halting Port Moresby |
| historicalOutcome: "decided to retake the airfield at once with about 6,000" | "planned to use ... 28th Infantry, Yokosuka SNLF, then 35th Brigade, about 6,000" | c010 wording; gate claims gained c016, c127, c130, c133 ("disastrously low" had no claim) |
| gate choice 2 rationale: "Nobody at Rabaul or in Tokyo" | "Tokyo has no means" | c125 |

## Unresolved / notes
- "Night of the eighth" and "after dark" are not stated in a usable claim; they follow from c042 (noon 8 Aug) and the 8 Aug night action date, and are accurate per JM-45/Miller. Kept.
- "Admiral Mikawa is here" on 13 August is unsourced framing; the editorialNote already says nothing shows he reported in person. Kept.
- c040 (Miller): the "ten transports" report appears in context of the 7-8 Aug air attacks; the transcript says only "another of our reports", which fits.
- check:sources: c005 quote straddles a page break and is "not found" mechanically, but it passed 3-vote verification. Nominatim lookups were unreachable (429).
- editorialNote adequately owns up to reconstruction, Mikawa's presence and non-recorded options. No change.

Final: build.py, `npm run stage`, validate:corpus and typecheck all pass.
