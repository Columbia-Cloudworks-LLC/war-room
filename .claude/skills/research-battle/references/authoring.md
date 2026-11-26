# Writing the briefing from the dossier

The contract is `src/types/briefing.ts`; the validator is `src/lib/validateBriefing.ts`. Read both before writing. Worked examples: `research/poland_1939__german/spec.py` (a briefing authored as a spec, claim ids on every element), `public/corpus/normandy_1944__allied.json` (the fullest chart: 22 features on five overlays) and `public/corpus/gettysburg_1863__union.json` (a single battlefield). `depth.md` beside this file says how much of each part the corpus has.

## The one rule

Every factual statement must be supported by a usable dossier claim, and the element containing it must list that claim's sources in `sourceIds`. If you want to say something the dossier doesn't support, either go back and research it (a scout or verifier pass on that point) or leave it out. Richness never justifies an unsourced detail.

What isn't a factual statement and needs no claim: the reconstructed *voice* of a report (forms of address, "sir", the order in which an advisor presents facts), and the UI phrasing of the three choice labels.

## What fact-checkers keep finding

Seventeen fact-checks found the same faults again and again. Write so that they cannot occur; each is checked again in step 9.

- **The wrong mouth.** An advisor may state only what his own branch reported or what he is documented as saying. Another man's report, note or later recollection is not his (Gercke's railway report was given to Wagner; Halder's notes to Ribbentrop). Check who the claim says said it.
- **The wrong day.** A fact dated after the moment, or with no date or hour at all, does not go before the gate, even when its claim is tagged AT_THE_TIME (a "30 hours" dated the 14th used on the 13th; a directive whose hour of signature is unknown). A camp or position from before a move is not "today".
- **A historian's verdict in the room.** "Subsequently estimated", "it is now clear" and any figure worked out afterwards are hindsight, whoever's strength they describe.
- **Negatives.** "No record survives", "no landing came", "the division did not know" are facts and need a claim that says so. Without one, leave the absence unsaid.
- **Glue.** A cause, an advantage or a "so" joining two sourced facts is a third fact. Rationales and outcomes are where these appear ("a shorter line held by fewer men").
- **Two sources merged.** Where two accounts give incompatible orders of events or figures, follow one per node and attribute it; do not splice them.
- **The small fields.** `title`, `summaryText`, feature `label`s and the crosshair label must say no more than the transcript, and must be rewritten when a claim under them is cut ("Abe withdrew at 02:00" outlived its claim).
- **The gate.** Every number, date and quotation in `historicalOutcome`, the outcomes and `groundTruth` rests on a claim listed on that element and VERIFIED. Nine briefings lost casualty figures here because the claim was never listed or never verified.
- **Plots.** A feature's position comes from an AT_THE_TIME claim naming the place, never from the hindsight position or a placeholder; its `allegiance` needs a claim too (a town is NEUTRAL unless a source puts a side in it).

## Fog of war

| Part of the briefing | May use |
|---|---|
| `nodes[*].transcript`, `title`, `summaryText`, `mapState` | AT_THE_TIME claims only |
| `mapFeatures` (positions, `confidence`) | AT_THE_TIME claims only: where they *believed* things were |
| `advisors` | ADVISOR claims |
| `decisionGate.prompt`, `choices[*].label`, `rationale` | AT_THE_TIME |
| `choices[*].outcome`, `historicalOutcome`, `groundTruth`, `groundTruthMap` | HINDSIGHT and AT_THE_TIME |

`confidence` on a map feature reflects how firmly *the staff* held the plot: CONFIRMED (they had it located), PROBABLE, or SUSPECTED. If the dossier doesn't say how sure they were, use PROBABLE and keep the claim's wording vague. A formation that existed only in a deception plan is `NOTIONAL`.

## The chart

The plots are what every gesture points at, so plot everything the reports name that has a sourced place: the corpus runs from 5 features to 13 (22 for Normandy), of three or four kinds.

- `SITE` a headquarters, town, airfield, bridge; `BEACH`; `UNIT` a formation located at a named place; `ZONE` (`position` + `radiusKm`) a force known only to be "about" somewhere, with an honest radius; `FRONT` and `ROUTE` (`path`) a line held, a road, a river, a sea lane, from gazetteer points or the generated terrain; `HERD` animals, never a unit (`position`, `radiusKm` for where they may be, optional sourced `headcount`).
- `overlays`: put enemy plots on `ENEMY_DISPOSITIONS`, deception on `DECEPTION`, convoy routes on `SEA_LANES`, and so on, and give each node the `overlayType` its report is about, so a node shows its own picture. A feature with no overlays is always visible; a beat can focus only features visible on its node.
- Labels: two or three words at continental zoom, where long ones collide; a little more on a single battlefield.
- Coordinates: geocode each named place once and record it in `research/<id>/gazetteer.md` (place, lat/lon, gazetteer and object id). Staging reuses the same file.

## Shape

- **Advisors**: 2 to 4 real people, each with an ADVISOR claim (name, rank, appointment as held on that date) and a claim giving birth year and birthplace. `speaker.accent` is the English the narration should carry: `en-GB`, `en-GB-scotland`, `en-US`, `en-US-south`, `en-AU` for native speakers; for others, English with their accent (`en-FR`, `en-DE`, `en-JP`; the Romans at Cannae are cast `en-GB` and the Carthaginians `en-FR`, by convention, said in the `editorialNote`). `accentPool` lists the tags used. Prefer people who were in the room; one who was not may report only if the note says so. The roles are INTEL, LOGISTICS, OPS and WEATHER; map an older era's officers onto the nearest role (scouts and spies → INTEL; quartermaster → LOGISTICS; a deputy or second-in-command arguing tactics → OPS; omens and sea state are not WEATHER unless someone was actually reporting weather). Leave a role out rather than invent one.
- **Nodes**: 4 to 6 (the corpus median is 5; 3 only where the record gives no more). 130 to 190 words of transcript each, 8 to 12 sentences, addressed to the commander, plain enough to read aloud (it's narrated by TTS). The root node is the most important report.
- **Write sentences that can be shown.** Each sentence gets its own visual, so give each one thing to show: name the place, the formation, the paper or the message, one to a sentence. "Fourth Army attacks from Pomerania, with its headquarters at Jastrow" can be pointed at; "our dispositions are complete" cannot. Read a return line by line rather than summing it up. Say where a force came from and where word was sent from when the dossier knows.
- **Keyword anchors**: every non-root node is reachable. A `triggerTerm` is 2 to 6 words copied exactly from the transcript. Two or three anchors a node; most should lead to a different advisor.
- **`mapState`**: zoom 1 = whole theater, ~4 = a corps sector, ~8 = a single beach or village. `crosshairTarget` is the most important point in the report, at a sourced coordinate.
- **Decision gate**: exactly three choices, exactly one `isHistorical`. Each `rationale` is the case as the commander heard it then. Each counterfactual `outcome` must rest on COUNTERFACTUAL claims: a named historian's assessment, attributed. If no historian assesses an option, its outcome says only what the sources support (often very little) and says plainly that the outcome is unknowable. Never invent a counterfactual result.
- **Outcomes**: 50 to 150 words each, and `historicalOutcome` as long as it needs (40 to 250 in the corpus).
- **`groundTruth`**: pairs of "believed" (a belief voiced in a transcript) and "actual" (HINDSIGHT). Aim for 4 to 7 items. These are the debrief's payoff, so every one must rest on VERIFIED claims.
- **`groundTruthMap`** (optional but encouraged where positions are documented):
  - a correction per plotted feature whose truth is documented: AS_PLOTTED, MISPLACED (with `actualPosition` from a sourced coordinate), GHOST (never there), or DISPERSED (a HERD that would not stay together)
  - `unplotted`: things the staff never plotted but which mattered (1 to 5 in the corpus; these are often the strongest part of the debrief)
  - points may lie off the theater; the map draws an off-chart pointer
  - frame it with its own `mapState` so every entry is visible at once

## Sources and notes

- `briefing.sources`: exactly the dossier sources cited anywhere in the briefing, copied unchanged (same `sourceId`, `url`, `title`, `publisher`, `kind`). The validator rejects listed-but-uncited sources.
- `editorialNote`: the briefing's full account of itself, 170 to 450 words in the corpus. It says: that the dialogue is reconstructed and from what; which advisors are not recorded as present, or spoke words drawn from their branch's estimates; any option not recorded as weighed, and whether the decision was already under way; where sources disagree and which was followed; accent conventions; what is archival and from where, what is reconstructed, which images were made afterwards, how well each period map fits (give the hold-out error, not only the RMS); that roads, relief and coast on the chart are modern open data; and what notable thing was cut because it could not be sourced online. Every fact in it needs a claim like any other (a named lost historian, a fit "to within 20 metres"), and fact-checkers have had to add the disclosures above in seven briefings: write them first.
- `setting.dateLabel` / `localTime`: as people of the time would say it ("2 August 216 BC", "just after sunrise", "about three o'clock in the morning"); a clock time is written HH:MM ("04:00"), never bare digits.

## Manifest

Add or update the battle in `public/corpus/manifest.json`:
- `title`: the battle and the decision ("Waterloo: the morning of the battle"), with no date in it: the scenario screen prints `date` beside every title
- `coordinates`: the battlefield, sourced
- `date`: ISO local date-time of the decision moment; before the common era a minus, astronomical year (216 BC is `-0215`); month-only (`1932-10`) where no day is sourced
- `availableFactions`: one entry per side, `briefingFile` named `<briefingId>.json`. The scenario screen is driven only by this file and zooms to each side's theater frame, so check both sides open: `?battle=<battleId>&faction=<factionId>`
- `sides`: the flags on the scenario card, left to right. Generated, never hand-edited: run `npm run make:sides` after adding a side or changing a flag (`validate:corpus` fails when it is stale). A side with a briefing brings its own `flag`; an enemy with no briefing is listed in `research/opponents.json`, borrowing a flag already in the corpus (`flagFrom`) or carrying its own, sourced like any exhibit image. A one-nation affair (the Emu War) lists nobody else and its one flag fills the card
- `historicalConfidenceTier`:
  - TIER_1_DOCUMENTED: minutes, orders or diaries survive for this meeting
  - TIER_2_RECONSTRUCTED: the event is well sourced but the dialogue is reconstructed
  - TIER_3_CONTESTED: the sources disagree on material points
  - TIER_4_SPECULATIVE: too little survives to brief from without inference (owner's decision, November 2026). Only here may a briefing carry marked readings and inferences, unnamed roles and an emblem in place of a flag; the rules are in `research/early_history__common/author-brief.md` ("Three kinds of statement"), and the entry also sets `dateApproximate: true` with `date` the astronomical year alone
  - TIER_5_LEGENDARY: epic tradition, not record (owner's decision, November 2026; the two Troy scenarios). Every unmarked statement is what a named ancient text says, the earliest text wins a conflict, the briefing carries `legend`, and advisors are the tradition's named figures with `speaker.assumed`; the rules are in `research/troy__common/author-brief.md`. The entry sets `dateApproximate: true` like the speculative tier.

## Last checks before validating

- Every `sourceIds` is non-empty.
- No transcript mentions anything learned later (the debrief's job).
- Every number, time and position in the briefing appears in a VERIFIED claim.
- Every person named exists in an ADVISOR or other claim.
- Every first-person line is the speaker's own, and nothing before the gate is dated after the moment or undated.
- `summaryText`, titles and labels say no more than their transcript.
- The `editorialNote` makes each disclosure listed above.
