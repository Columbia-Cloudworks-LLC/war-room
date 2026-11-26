# Fact-check: troy_landing_1194bc__achaean (20 November 2026)

Independent audit against `dossier.json`, under `research/troy__common/factcheck-brief.md` and the
early-history brief it amends. Fixes are in `spec.py`, `staging.json`, `portraits.json` and two
evidence lines in `dossier.json`; the corpus file was rebuilt and restaged, never hand-edited.

## State at the end
- `build.py`, `npm run stage`: clean (124 claims used, 0 need verification; 54 beats, 18 exhibits).
- `npm run typecheck`: passes.
- `npm run -s check:sources`: "every usable claim rests on a quote that was found, or on adversarial
  verification"; both added quotes FOUND on theoi. Every `perseus.tufts.edu` second copy was
  UNREACHABLE in that run (the host did not resolve), so the Perseus copies were not re-read.
  It was not re-run after the last one-word change to `commanderTitle` (no dossier change).
- `npm run validate:corpus`: **this briefing passes; the run as a whole FAILS on `manifest.json`**
  ("sides out of date for troy_landing_1194bc, troy_horse_1184bc: run `npm run make:sides`"). It
  passed on my first run. Cause, read from the files: the Trojan emblem's `flag.name` in
  `troy_horse_1184bc__trojan.json` was changed at 15:40 (the words "the city's goddess," are gone),
  and the manifest (last written 15:33) still carries the old name on both battles' Trojan side.
  The Achaean flag is unchanged. I did not run `make:sides`: the manifest is outside this brief.

## Changed (before → after, reason)
| Where | Before | After | Reason |
|---|---|---|---|
| `setting.dateLabel` | "about 1194 BC by a later Greek reckoning" | "about 1194 BC: ten years before the 1184 BC that a modern list gives for Eratosthenes's reckoning" | OVERSTATED. No Greek reckoned the landing; 1184 is Rutter's modern list (c398), the ten years are the project's subtraction (c247). |
| `commanderTitle` | "Lord of many isles and of all Argos" | "Commander of the whole army" | UNSUPPORTED: rests only on c075, HIGH and not verified. Now c006 (verified). |
| commander `rank` (portraits.json) | "King" | "Lord" (+ source `iliad_2_theoi`) | No usable claim calls Agamemnon king (only c230, HIGH unverified). Murray's "lord Agamemnon, captain" is c076. |
| Nestor `post` | "who has outlived two generations of men" | "leader of ninety hollow ships" | WRONG DAY: c083 is the Iliad's tenth year, told as true ten years earlier. |
| intel_troy s3 (SCHOLAR) | "near the head of that bay" | "beside that bay" | TWO SOURCES SPLICED: the 2001 shore (within 1 km of Troy, c328) and the 1982 bay running 7-8 km inland (c329) are different reconstructions. |
| intel_troy s4 (SCHOLAR) | "...into the bay to the south-west of the city" | "...into the bay" | Same splice: "4 km south-west" belongs to the 1982 reconstruction only. |
| `site_troy` note; ground truth 7 | "the Greeks themselves had placed the Trojan War" | "had been identified as the place of the Trojan War" (Rose) | OVERSTATED: Rose's sentence is passive and names no one (c354). |
| `site_tenedos` note | "forty stadia" | "not more than forty stadia" | Strabo's own wording (c304). |
| `site_sigeum` note | "Strabo, some seven centuries after Homer," | "Strabo" | UNSUPPORTED: Strabo's date is c424, HIGH unverified. |
| land_now rationale | "...tenth year of a war that has not yet begun" | "...tenth year" | Glue. |
| hold_off outcome | "and only for a moment" | cut | Glue: Hyginus gives no duration. |
| hold_off outcome; historicalOutcome | "no text says" / "no text dates" | "no text found says / dates" | Negatives worded as statements about the texts searched (c036, c247). |
| envoys_first outcome | "Herodotus has..." | "Herodotus, reporting what Egyptian priests told him, has..." | Attribution kept (c026). |
| historicalOutcome | 1183 only | adds "Rutter's list ... gives 1184" | The date label rests on it. |
| ground truth 1 | "In Ovid's Heroides ...; Hyginus says ..." | "Of the texts found, it first appears in Ovid's Heroides ... and in Hyginus ..." | Orchestrator's requirement; claims c418, c419 added. |
| ground truth 2 | "Quintus of Smyrna says Cycnus" | "..., in Way's translation, says Cycnus" | c213 is worded to the translation. |
| ground truth 6 | "Cook thought the bay was not so deep as drawn" | names the earlier Kraft, Kayan and Erol reconstruction | Cook was not commenting on the 2001 paper; c329 added. |
| editorial note | "survives only in a summary by Proclus" | "is known from a summary" | "only" is unsourced. |
| editorial note | "No wind, season or hour is told" | "The tellings followed give no wind, season or hour" | False as written: Dictys 2.10 has "favourable winds" (c170). |
| editorial note | Calchas mirror | adds "photographed for the Vatican Museums' site" | Disclosure asked for. Two phrases trimmed to stay at 480 words. |
| paper `doc_bay_basis` line 3 | "Cook, of the reconstruction..." | "Cook, of the earlier reconstruction ... (1982)" | As above. |
| paper `doc_priam_basis` caption | "Evidence for what is said here" | "The passage the inference is drawn from, not something told of this moment"; "spoken ... long after this moment in the story" | The basis is a tenth-year speech; "evidence" overstated it. |
| omens beat 10 note | "Apollo's island" | "Apollo rules over Tenedos" | The text's own words (c283). |
| dossier c094, c020 | | one evidence quote each | See below. |

No mark was added, removed or changed.

## The orchestrator's points
- Gate: sound. Three choices are worded as courses; headers read "the order the story tells"; no
  outcome says anything happened; c197 passed 3-0; the note says no telling used records a council
  or an order by Agamemnon.
- Oracle: no advisor names a giver; Calchas is not its source; the debrief now says where it first appears.
- Date label: narrowed (above).
- "Captain": sound for both. Murray's word at 2.685 (c102) and 2.636 (c087), both verified.
- Stager's two lines: both on the cached theoi page and added to the claims' evidence:
  "the son of crooked-counselling Cronos turned him to stone" (c094); "these with their seven ships
  were led by Philoctetes, well-skilled in archery" (c020).
- Portraits and emblem: all six images opened. Nestor's `identification` says the choice of figure is
  this project's reading, and the crop is the white-haired elder. `flag.name` begins "Not a flag:".
  The note discloses all three.

## Checked and found sound
All 54 transcript sentences against the quotes; node titles and summaries; seven map features;
14 papers line by line; four archival captions against their catalogue quotes; beats and gesture
notes; seven ground-truth pairs, four corrections, three unplotted reveals. Nothing of Protesilaus's
death, Hector, Cycnus or the wall before the gate; the Catalogue row for Protesilaus stops before
"while yet he lived".

## Restorable by verification
- c075 (Iliad 2.108): would restore "Lord of many isles and of all Argos".
- c424 (Britannica on Strabo's date): would restore a date for Strabo.
- c230 or a new claim for "king of men": would restore the rank "King" for Agamemnon.

## Not resolved, not done
- Calchas mirror licence: Commons calls the file a "mere mechanical scan or photocopy of a public
  domain original", but it is a photograph of a bronze object from the Vatican's site. Used on the
  owner's line and disclosed; the public-domain statement itself is weak.
- Skin wording, not patched: "As plotted at No text gives the hour" and "Believed at No text gives
  the hour" (`localTime` dropped into a sentence); the debrief legend's "As plotted, now confirmed"
  reads as fact for a legend. Left for one decision across both Troy briefings.
- Chart lettering in the debrief map: "The crossing from Tenedos" under "Western headland (Sigeum)";
  "Eastern headland (Rhoeteum)" cut by the frame; the Elaeus label printed twice.
- `shoot` flagged `log_ships-01` STILL on the first run and `log_ships-01` and `-04` on the second;
  I changed nothing in that node and did not find why the second differs.
- Of the 175 screenshots I read `_intro`, `_gate`, `_truth-1` to `-3`, and the three debriefs (top of
  each, and of `land_now` also the ground truth and portrait credits). The per-sentence contact
  sheets were not opened; papers and gestures were checked in the data.
- The three archival exhibits no beat shows (coin, Met statue, Admiralty chart) were not opened.

## Depth after the audit
775 transcript words, 7 features, 54 beats, 14 reconstructions, 7 ground-truth items, note 480 words.
MISSING: nothing. LOW: beats with a gesture (26%). LOOK AT: "winds" (omens) and "storm" (log_before)
with no weather picture: both are told of Aulis and Mysia, off this chart, and the scope allows none.
