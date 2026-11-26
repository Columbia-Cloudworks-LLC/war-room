---
name: fact-check-briefing
description: Audit a War Room briefing (public/corpus/*.json) sentence by sentence against its research dossier and online sources. It cuts or rewords anything unsupported, overstated, or leaking hindsight into the fog of war, then re-validates. Use this whenever a briefing has just been written or edited, before publishing one, when the user doubts a fact in a briefing ("is that right about Rommel?"), or when asked to check, audit, verify or fact-check corpus content. Also use it as the independent review step of the research-battle skill.
---

# Fact-check a briefing

The project rule: every fact in a briefing traces to a free online source, and anything that can't be sourced online is **cut, not hedged**. The validators check structure and that citations exist. They can't tell whether a sentence actually says what its sources say. That's this skill's job.

Inputs: `public/corpus/<briefingId>.json` and `research/<briefingId>/dossier.json` (`claims-used.json` lists the claims the author relied on; `scope.md` gives the decision moment). If the dossier is missing, stop and say so: the briefing must go through the `research-battle` skill first.

**Where fixes go.** Parts of the corpus file are generated, and a fix made in the wrong place is overwritten:

| What | Fix it in | Then run |
|---|---|---|
| text, advisors, features, the gate, `editorialNote`, when `research/<id>/spec.py` exists | `spec.py` (each element lists its claims in `claims=[...]`; keep each anchor phrase verbatim in its transcript) | the `build.py` CLAUDE.md names for that briefing, then `npm run stage -- <id>` |
| the same, in a briefing with no spec | the corpus file | `npm run stage -- <id>` |
| beats, reconstructions, weather | `research/<id>/staging.json` | `npm run stage -- <id>` |
| archival exhibits; portraits and flag | `research/<id>/exhibits.json`; `portraits.json` | `npm run stage -- <id>` |

Read pages with `npm run -s fetch -- <url> --text --grep "words"` (cached, honest about what it is), not curl. You may add a LOW claim with a checked quote to the dossier; you cannot verify a HIGH one alone (step 3).

## 1. Extract statements

Walk the briefing in this order: `commander` and `flag` (rank and name on the date; the flag's name and the date it was in use), advisors (rank, post, and `speaker`: gender, accent, age from the birth year), each portrait (`dated`, `identification`, `generated.basis`), each node (title, summaryText, transcript, mapState crosshair label), each map feature (label, position, `confidence`, `allegiance`, a HERD's `headcount`), each exhibit (title, caption, `dated`, credit, every line, row and diagram label of a reconstruction), each weather picture (title, `basis`, frame labels, each system's kind, intensity, label and `headingDeg`), the gesture notes and `earlier` labels in each node's `beats`, the decision gate (prompt, choices, historicalOutcome, groundTruth, groundTruthMap), editorialNote, and the battle's `manifest.json` entry (date, coordinates). Break the prose into **atomic factual statements**: one fact each (a name, a number, a place, a time, a belief, an event, a cause).

Skip the non-factual parts: forms of address, rhetorical framing, and the reconstructed voice itself.

## 2. Match each statement

For each statement, find the usable dossier claim(s) that support it (`usableClaims` in `scripts/lib/dossier.ts`: not CUT, and VERIFIED if HIGH risk). Check that:

1. **It's supported.** Some usable claim says this.
2. **It's not stronger than the claim.** Watch for "about" becoming exact, "some" becoming "most", "probably" becoming certain, an attributed figure stated as fact, and an added superlative.
3. **Citations line up.** The element's `sourceIds` include at least one source of the supporting claim.
4. **No hindsight leaks.** Anything in transcripts, map features, the prompt or rationales rests on AT_THE_TIME claims only. Watch for knowledge the staff couldn't have had: enemy intentions, later-discovered positions, outcomes.
5. **Map plots match.** Positions and `confidence` match the PLOT/BELIEF claims, and the position is where the room had it, not the hindsight position or a placeholder. `allegiance` has a claim. Ground-truth positions match HINDSIGHT claims.

These are the faults seventeen earlier fact-checks found most; look for each by name:

- **The wrong mouth** (10 briefings): an advisor voicing another person's report, note or later words. For every first-person or "I told you" line, check who the claim says said it.
- **The wrong day** (10): a fact dated after the moment, or a position from before a move, told as the present. Check each claim's own date against the decision moment, whatever its `timeframe` tag says. A document or report whose date or hour is unknown does not go before the gate.
- **A later verdict in the room** (6): "subsequently estimated", "hindsight makes clear", a figure from an after-action report.
- **Unsourced negatives** (9): "no record survives", "no landing came", "they did not know".
- **Glue** (8): a cause, an advantage or a "so" joining two sourced facts, mostly in rationales and outcomes.
- **Two sources spliced** (5): incompatible chronologies or figures merged across nodes.
- **The small fields** (9): `summaryText`, titles, labels and crosshair labels stronger than the transcript or left over from a cut claim.
- **The gate on claims not listed or not verified** (9): every number, date and quotation in `historicalOutcome`, outcomes and `groundTruth`.
- **The `editorialNote`** (8 with unsourced facts, 7 missing a disclosure): each fact in it has a claim, and it owns up to what is reconstructed, to advisors not recorded as present, to options not recorded as weighed or a decision already under way, to inferred ages and voice conventions, and to what the map fit really was (hold-out errors, not only the RMS).

Classify each statement:
- **OK**
- **OVERSTATED**: reword it down to what the claim supports.
- **UNCITED**: a usable claim supports it but `sourceIds` doesn't include the source. Add the source id.
- **LEAK**: hindsight in the fog. Remove it from the briefing part, or move it to the decision gate.
- **UNSUPPORTED**: no usable claim. See step 3.

## 2b. Staging (if the briefing has `exhibits` or `beats`)

Beyond the statements above, check what is *shown*:

1. **Reconstructions say no more than their claims.** Each line, cell and label of a NOTE, TABLE or DIAGRAM is matched like a transcript statement. Quotation marks must enclose the source's exact words. A DIAGRAM's marks sit on gazetteer or plotted coordinates, and an ARROW is a movement some claim states.
2. **Archive items are what they say and are allowed.** The catalogue claim's verbatim *quote* (not the claim's own text) supports every word of the title, caption, credit and `dated`; the exhibit id and filename assert nothing the record lacks; the licence is open; a map predates the decision moment; a photograph made afterwards, or dated only by year or month, has `afterTheFact: true`, is tied to no event, and shows no outcome, crop included. Open the image (`public/<image.file>`) and look. Where both sides of a battle share an exhibit, make the same correction in the other side's `exhibits.json`. A fact read off the image itself (an imprint, edition, engraver, inscription) needs a claim whose evidence has `printedOn` and which is VERIFIED; without one, cut it from captions and credits.
3. **Gestures follow their sentence.** Each beat's places are ones its sentence names (or the plotted feature it is about); a SWEEP or SPAN implies a movement or a distance some claim supports (a question, a choice or a destination is a POINT); every place of a MOVE, and its `leg`, is in a claim; a SIGNAL's sender and receiver are sourced (one ref where only the receiving place is); `earlier` uses the sentence's own words and the beat does not focus a present position; a SCATTER is something the speaker saw or was told; no gesture reveals what the room did not know.
4. **Pairings imply nothing unsourced.** An exhibit or focus shown on a sentence says they belong together: a group photograph on the sentence naming a man who is not in it, or a headquarters focused for a corps that was elsewhere, is a false statement.
5. **Weather is sourced except its outline.** Kind, intensity, when (`basis`, frame labels), the places it sits on and any `headingDeg` each rest on a claim; a forecast is FORECAST and shows what was expected, never what came; the extent is modest. A weather plot whose place no source gives is removed.
6. **Portraits and the flag.** The catalogue quote names the sitter (or says who it is thought to be, and `identification` says so); the likeness shows no outcome; a generated one has `generated.model` and a `basis` whose facts are claims and which says what is unsourced; the flag was in use on the date, or is named as modern and unofficial. Open each file and the screenshot of its crop.
7. **Exhibits are cited.** Their `sourceIds` include a source of each claim they rest on.

Look at the contact sheets in `research/<id>/.shots/sheets/`, starting from `index.md` (run `npm run shoot -- <id>` if there are none): what is on screen for a sentence is what gets checked, and a paper whose line runs off the tray or a pointer under it is a finding.

Staging fixes go in `research/<id>/staging.json`, `exhibits.json` or `portraits.json`, never in the corpus file; then `npm run stage -- <id>`. A rewording that keeps a transcript's number of sentences keeps its beats aligned; if the count changes, fix that node's beats (`npm run stage -- <id> --sentences`).

## 3. Unsupported statements

Do a quick targeted search (one or two queries, WebFetch the best free result) for the specific fact:
- If a free source supports it with a verbatim quote, add the source and claim to the dossier. If it's HIGH risk, it still needs verification: run three verifier subagents with the verifier prompt in `.claude/skills/research-battle/references/agent-prompts.md`. If you are yourself a subagent and cannot launch them, cut the statement and list the claim id in the report under "restorable by verification", so the figure is not silently lost.
- Otherwise **cut** the statement. A replacement line is a new statement: check it for hindsight as hard as the one it replaces (one replacement used a line already dated to later that day). Rewrite the surrounding sentence so it still reads naturally aloud. Don't leave a dangling "as noted" or a broken anchor.

Cutting can break structure: a keyword anchor's `triggerTerm` may vanish, or a node may become unreachable. Fix the anchors, and remove a node if nothing sourced remains in it.

## 4. Re-validate

```bash
npm run check:sources -- <briefingId>
npm run validate:corpus && npm run typecheck
```

Also drop any source from `briefing.sources` that's no longer cited.

## 5. Report

Write `research/<briefingId>/fact-check.md` and return a summary:
- statements checked; counts of OK, OVERSTATED, UNCITED, LEAK and UNSUPPORTED
- a table of every change: before → after, with the reason
- cuts that matter for the experience (e.g. "the 4 June departure date is gone from the ground truth")
- restorable by verification: the claim ids whose verification would bring a cut statement back
- what you did not do (images or screenshots not opened, `check:sources` not re-run), plainly
- the `python3 .claude/skills/research-battle/scripts/depth.py <briefingId>` result after your cuts, so a briefing thinned by the audit is seen to be

Be specific about uncertainty. "Not confirmable online" is a finding, and saying so plainly is what the user wants.
