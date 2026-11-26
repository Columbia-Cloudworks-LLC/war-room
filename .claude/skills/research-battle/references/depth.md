# What a finished scenario contains

This is the standard a new briefing is held to: what the nineteen briefings in `public/corpus/` have between them (measured November 2026). A new scenario is not done until it has each layer below, or its report says why a layer is absent. The live figures come from the script, so trust it over the numbers written here:

```bash
python3 .claude/skills/research-battle/scripts/depth.py               # the corpus, one row per briefing
python3 .claude/skills/research-battle/scripts/depth.py <briefingId>  # one briefing beside the others: LOW, MISSING, LOOK AT
```

**Depth comes from research, never from padding.** Every item below is a sourced fact or an archive item. If the record is thin (the Japanese ground briefings on Guadalcanal have three nodes and no archive photograph), the briefing is short and the report says what was searched. A LOW measure is a reason to go back to the sources, not to write more.

## The layers

| Layer | The corpus has | Where it is made | What research must have found |
|---|---|---|---|
| **People** | 2 to 4 advisors (1 where only one is documented), each with rank, post, `speaker` (gender, accent, age) | briefing / `spec.py` | appointment on the date; birth year and birthplace |
| **Faces and flag** | a portrait of the commander and of **every** advisor, and the national flag of the date; each credited in the debrief | `research/<id>/portraits.json`, `npm run stage` | an archive likeness with its catalogue record; the flag in use on the date; for a person with no likeness, sourced age, origin, rank and dress for a generated one |
| **Reports** | 4 to 6 nodes (median 5), 130 to 190 words each, 650 to 1,050 words in all; 2 to 3 keyword anchors a node, most leading to another advisor | briefing / `spec.py` | enough AT_THE_TIME claims for 8 to 12 sentences a node, each sentence resting on a named claim |
| **The chart** | 5 to 13 plotted features (22 for a whole invasion front) of three or four kinds: SITE, UNIT, ZONE, FRONT, ROUTE, BEACH, HERD; `confidence` as the staff held it; overlays so a node shows only its own plots | briefing / `spec.py` | a named place for every plot (geocoded once, in `gazetteer.md`); how sure the staff were |
| **A visual for every sentence** | every node staged: 40 to 55 beats; 80 to 100% of beats put an exhibit on the table; 30 to 60% carry a gesture; 3 to 5 gesture kinds, with MOVE for forces that went somewhere, SIGNAL for word sent, `earlier` on what is past | `research/<id>/staging.json` | start, waypoints and end of each movement; where each message was sent from and received; dates for what happened before the moment |
| **Papers on the table** | 4 to 13 reconstructions (NOTE, TABLE, DIAGRAM), one fact per line, 3 to 9 lines each | `staging.json` | the lists the advisors read from: returns, strengths, orders, minutes, questions put, in the source's own words |
| **Archive images** | 1 to 5 photographs, prints or documents (12 where an archive holds a series), dated, with `afterTheFact` where made later | `research/<id>/exhibits.json` | catalogue records (title, maker, date, licence) |
| **Period maps** | for a single battlefield, 1 to 4 maps the staff could have held, georeferenced and laid under the plots; optional at continental scale | `exhibits.json`, `georeference/` | a pre-moment map under a usable licence (public domain, open, or non-commercial) and 8 or more control points |
| **Weather** | a `WeatherPicture` for every sentence that speaks of weather or the ground it left: a still, or a loop of 2 or 3 frames for a forecast | `staging.json` `weather` | kind, strength, when, the places named, and any direction, each from a claim |
| **The reveal** | 4 to 7 `groundTruth` pairs; a `groundTruthMap` with a correction for each plot whose truth is documented (AS_PLOTTED, MISPLACED, GHOST, DISPERSED) and 1 to 5 `unplotted` things the room never saw; three outcomes of 50 to 150 words | briefing / `spec.py` | VERIFIED hindsight claims; actual positions; a named historian's assessment for each road not taken, or a plain "unknowable" |
| **Sourcing on show** | 15 to 45 sources cited; an `editorialNote` of 170 to 450 words that owns up to what is reconstructed, who was not in the room, what is archival and from where, how well the maps fit, what is modern on the chart, and what was cut | briefing / `spec.py` | the cut list and `not-found.md` |
| **The scenario screen** | a `manifest.json` entry (title, ISO date, battlefield coordinates, tier, one entry per side); a theater whose frame holds every node's view | manifest, `add-theater` | sourced battlefield coordinates |

## What decides depth, in order

1. **The scope.** The staging questions in `scope.md` (step 1) are what make scouts bring back waypoints, weather directions, message routes, returns and birth years. A briefing staged from a dossier that never asked for them ends up pointing at single places with reconstructions only.
2. **The gap scout.** After the first merge, one more scout takes `not-found.md` and the staging questions still unanswered. In both German dossiers it was the most valuable agent of the run.
3. **Archive work split by kind.** One photograph agent, one agent per period map, one portrait agent, all started while verification runs.
4. **Claims per sentence.** Authoring from a spec that lists the claim ids behind each element keeps the transcripts dense and honest at once; fact-checkers keep finding gate text (casualties, dates, first-person lines) leaning on claims that were never listed.

## Before reporting

Run the script on the new briefing and paste its table into `research/<id>/report.md`. Clear everything under MISSING, or state for each item what was searched and why it is absent. For each LOW and each LOOK AT line, either fix it from the dossier or give the reason in one line (a thin record, a continental scale, a state with no flag).
