---
name: research-battle
description: Research, source and write a War Room briefing for a battle, end to end, from free online sources only. It produces a research dossier with verbatim quotes, verifies risky claims adversarially, cuts anything unsourced, writes public/corpus/<id>.json with citations, and validates it. Use this whenever the user wants a battle, operation, siege or campaign added to War Room, wants an existing briefing rebuilt or re-sourced, names a battle and a side ("do Gettysburg from Lee's HQ"), or asks to grow the corpus. Use it even when they only say "research X" or "add X" without mentioning sources or dossiers.
---

# Research a battle

War Room puts the player in a commander's chair at one decision moment. Advisors report what the staff believed *then* (fog of war). After the player gives an order, the debrief shows what was actually true. Every fact in that experience must trace to a free online source that a reader can open. **If a fact can't be sourced online, it's cut, not hedged.** The user is cost-constrained and won't buy books, so never fall back to "check a book".

The pipeline:

```
scope (with staging questions) → scout (parallel agents) → dossier → gap scout → quote check
      → verify HIGH-risk claims (votes)
        ↘ at the same time: photograph agent, one agent per period map, portrait agent ↗
      → write briefing (spec + build) → validate → stage (a visual for every sentence, weather, portraits)
      → depth check against the corpus → independent fact-check → report
```

Each artifact lives in `research/<briefingId>/`. The briefing goes in `public/corpus/<briefingId>.json`.

**The standard is the corpus we already have.** `references/depth.md` lists every layer a finished scenario carries (people and portraits, reports, plots, a visual for every sentence, papers, archive images, period maps, weather, the reveal, the editorial note) with what the existing briefings have of each, and `scripts/depth.py` measures a new briefing against them. Read it before scoping: most of that depth is decided by what the scouts are asked to find, not by the staging step.

## Before you start

- Read `CLAUDE.md` for the data/presentation split and the fog-of-war rule.
- Ids: `battleId` = `<slug>_<year>` (e.g. `cannae_216bc`, `waterloo_1815`), `factionId` = slug of the side, `briefingId` = `<battleId>__<factionId>`. Use `bc` for years before the common era.
- **Theater:** the battle needs a basemap whose id is in `THEATER_IDS`. If none covers it, run the `add-theater` skill first (it takes a few minutes and needs sourced coordinates, so it can run in parallel with scouting). An inland battle also needs terrain (roads, streams, contours; section 6 of `add-theater`), or the chart is a blank sheet.
- **Skin:** `eraSkinId` must exist in `src/components/skins/index.ts`. Until an era skin exists, use `wwii-plotting-room` and say so in the final report. Don't build a skin inside this skill.
- **Progress:** the user can't see subagents or workflows in their editor. Post a one-line status at each phase change with counts and a rough time estimate, e.g. "Scouting: 5 agents running, ~5 min."

## 1. Scope (you, ~5 tool calls)

Pick the decision moment: one commander, one place, one time, one order with roughly three real options. It must be a moment where the staff's picture was demonstrably incomplete or wrong, because that's what makes the debrief land. Do a few quick searches to confirm the moment is documented online in enough depth. Ancient and medieval battles often have one or two surviving accounts; that's acceptable if those texts are online (see `references/sources.md`).

Write `research/<id>/scope.md` with `**Battle:**`, `**Date:**` (ISO), `**Faction:**` and `**Decision moment:**` lines (the merge script reads them), then candidate advisors (real people only), the likely options, and the five scouting angles with 3–6 concrete questions each.

**Staging questions.** Everything the staged briefing shows must be sourced, so the scouts have to be asked for it now; a dossier that was never asked gives a briefing that can only point at single places. Spread these across the angles (most belong to 3 and 4), worded for this battle:

- **People:** for the commander and each candidate advisor, rank and appointment on the date, birth year and birthplace (casting and portraits need them; advisors have been dropped for want of a birth year), and who was actually in the room.
- **Movements:** for each force that had moved or was moving, where it started, the places it passed, where it stood at the moment, and when (a MOVE needs sourced ends and waypoints).
- **Messages:** each order, report or sighting the room had received: who sent it, from where, where and when it arrived (a SIGNAL needs at least the receiving place).
- **Papers:** the lists the advisors would read from: returns of strength, guns, supply and losses so far, the wording of orders and minutes, the questions put to a council (these become NOTEs and TABLEs, in the source's own words).
- **Weather and ground:** what it was, how hard, when, which places are named, any direction; and what was forecast as distinct from observed.
- **Places:** every place named, as the source names it, so each can be geocoded once.
- **The flag** the state flew on that date.
- **The reveal:** where each believed thing actually was, and anything that mattered which the room never plotted.

**A campaign in several decisions, or one side at two moments,** is several manifest entries, each scoped like this (Guadalcanal is four battles; the Emu War is two decisions by one minister). Share scouts across them (see "Both sides" below) and keep helpers and briefs in `research/<name>__common/`.

## 2. Scout (parallel subagents)

Launch **five Agent subagents in one message**, one per angle, using the scout prompt in `references/agent-prompts.md`. The default angles:

1. **Setting and decision**: where and when; the commander; the order given; the options open.
2. **Staff and reports**: who advised; what each reported or argued at the moment.
3. **The picture at the time**: what this side believed about the enemy, terrain, weather and supply, *including its errors*.
4. **Positions**: coordinates of units, places and routes, both as believed then and as they actually were.
5. **Outcome and hindsight**: what happened; what was actually true; what historians assess about the options not taken; where historians disagree.

Each scout returns sources and claims with verbatim quotes as JSON. Scouts are told to prefer the sources in `references/sources.md` and never to cite paywalled or purchase-only material.

Where the advisors are not well-known figures, add a **biography scout** (birth year, birthplace, appointment on the date, for the commander and every candidate advisor); several battles of one campaign can share one.

## 3. Build the dossier (you)

Scouts write their JSON to `research/<id>/scouts/<n>-<angle>.json` themselves (see the prompt). Check all five files exist, then run:

```bash
npm run merge:scouts -- <briefingId>
```

This writes `research/<id>/dossier.json` (format in `scripts/lib/dossier.ts`, explained in `references/dossier.md`) and `not-found.md`. It dedupes sources by URL and gives them stable ids, numbers the claims, merges exact duplicates, and pre-sets `risk` with a cautious heuristic. Then review the dossier by hand:

- Merge near-duplicate claims (same fact, different wording), keeping all their evidence.
- Check each source's `kind` and `publisher` (scouts guess), and rename an unclear `sourceId` if you like (e.g. `harrison_cca_ch8`).
- Review `risk` against the rubric in `references/dossier.md`. Be honest: numbers, clock times, positions, motives, who-knew-what, superlatives and disputed points are HIGH.
- New claims start as `SOURCED`.
- **Split compound claims.** Scouts return long paragraphs; rewrite each into single falsifiable statements before verification, and check each claim's text against its own quote. At Cannae 106 scout claims became about 55 tight ones and every one passed round 1; left compound, they are refuted for one clause.
- `merge:scouts` refuses to overwrite a dossier and numbers claims by scout-file order, so add late scouts and re-merge **before** any verification to keep ids stable.

**Then run a gap scout.** Give one more scout `not-found.md` and the staging questions from `scope.md` that are still unanswered (same prompt, angle "Gaps"). It has been the most valuable agent in a dossier. Merge its file in the same way.

## 4. Quote check (script)

```bash
npm run check:sources -- <briefingId>
```

This fetches every source and confirms each quote is on the page. Then:
- **MISSING:** the quote isn't on the page. Re-fetch the page (WebFetch) and replace the quote with the exact words, or drop that evidence.
- **UNREACHABLE:** a dead link (404) means finding another free copy (an archive.org mirror, a HyperWar copy of a CMH text) or dropping the evidence. A site that refuses automated fetches (HTTP 403, as some .mil hosts do) is fine if a verifier can open it. Prefer an HTML mirror where one exists, because those check automatically. Never work around a block (no fake browser user agents).
- **UNCHECKABLE** (scanned PDFs with no text layer, script-rendered pages): fine, but the claim must pass verification in step 5 to be used. Text PDFs are checked automatically.

A LOW claim with no FOUND quote left is either sent to verification (if important) or CUT.

## 5. Verify the risky claims (parallel subagents)

**At the same time, launch the archive agents** (step 2 of the `stage-briefing` skill: warm the cache first, then one photograph agent and one agent per period map, prompts in `.claude/skills/stage-briefing/references/agent-prompts.md`) **and the portrait agent** (brief: `.claude/skills/stage-briefing/references/portraits.md`; it finds the commander's and every advisor's likeness and the flag of the date, and writes `research/<id>/portraits.json`). They need the dossier to exist, because they append their sources and catalogue claims there with a script that re-reads the file, and they take about as long as verification. Tell them the decision moment, the people and the places the scouts found; they do not need the briefing to be written yet. Their claims are LOW and are checked by their own `check:sources` run.

Collect the HIGH claims that the briefing will plausibly use, plus LOW claims whose only evidence is UNCHECKABLE or blocked (403). Batch them in groups of up to 8. For each batch, launch **three independent verifier agents** (all in one message) with the verifier prompt in `references/agent-prompts.md`. Each verifier sees the claim text and cited URLs but not the other verifiers' votes.

A HIGH claim resting on one SECONDARY publisher can never be used as it stands (`strongEnough`), however the vote goes: tell its verifiers to look for a second publisher or a stronger source, and expect to cut it otherwise (every timed order resting on combinedfleet.com alone was lost this way). Verify everything the decision gate will state, casualties and dates in `historicalOutcome` included: a fact-checker cannot launch verifiers, so an unverified figure found there is simply cut.

Write each batch to `research/<id>/verify/batch-N.md` (claim ids, text, cited URLs and quotes) and have the verifiers read it, so you don't paste claims into 18 prompts. Verifiers write their ballots to `verify/batch-N.<A|B|C>.votes.json`. When all are in, run:

```bash
npm run apply:votes -- <briefingId>
```

It applies the rules below, adds SUPPORT voters' extra evidence, and writes `verify/summary.md` and `verify/rewrites.md`. The rules, per claim:
- **2 or 3 SUPPORT:** `status: VERIFIED`, and record the votes and a one-line note.
- **2 or 3 REFUTE:** refutations are usually overstatement, not falsehood. If the verifiers agree in substance on a narrower wording, rewrite the claim to it (adding their quotes as evidence) and verify it once more in a second round. Move round-1 ballots into `verify/round1/` first so the rounds don't mix. A claim refuted twice is CUT, and the briefing is rewritten to do without it; don't run a third round.
- **Anything else** (UNCLEAR, split votes): CUT, reason "not confirmable online".

Rerun `npm run check:sources -- <briefingId>` until it passes. If a verifier's extra quote shows as MISSING, drop that evidence item; don't keep an unchecked quote. Verifier-found sources arrive as `extra_*` SECONDARY; give the ones the briefing will cite a proper id, title and kind, and prefer official and institutional sources over popular sites when choosing what to cite.

**A restoration round.** Fact-checkers and stagers list sourced-but-unvoted HIGH claims as "restorable by verification". After the fact-check, put those worth having (a debrief figure, a note disclosure, a MOVE waypoint) through one more three-vote round, apply the votes, and make the small additions in `spec.py` or `staging.json`; a claim refuted there stays out. For a campaign of several briefings, give each briefing's writing to an author agent in two phases (spec and `--draft`, then finish after the votes; brief in `research/stalingrad_1942__common/author-brief.md`) and keep the scope's premises open to correction: scouts overturned four of seven at Stalingrad, and one briefing was re-scoped.

Budget (the Normandy pilot): 5 scouts, 18 round-1 verifiers for 41 claims, 6 round-2 verifiers for 12 rewrites and 1 fact-checker, about 30 agents and ~5M subagent tokens in all, plus about 1.5 hours of wall time. If more than about 40 claims are HIGH, verify only those the briefing needs (the core decision, the ground-truth reveal, the map plots) and leave the rest unverified (unusable).

## 6. Write the briefing (you)

Follow `references/authoring.md`. **Author from a spec, not by hand:** write `research/<id>/spec.py` (every advisor, node, feature, choice, ground-truth item and correction lists the dossier claim ids it rests on; transcripts are lists of sentences) and build the corpus file with `python3 research/germany_1939_1941__common/build.py <briefingId>` (`--draft` lists the claims still to verify in `verify-needed.json`). The build refuses CUT claims, unverified HIGH claims and hindsight before the gate, derives every `sourceIds`, and writes `claims-used.json`. `research/poland_1939__german/spec.py` is the worked example; the last ten briefings were made this way. The script is not tied to that battle, but it writes `gender: MALE` and `wwii-plotting-room` for everyone: copy it into your own `research/<name>__common/` and change those lines if either is wrong. It does not check that a listed claim actually supports the sentence, so list claims sentence by sentence as you write. After the first build the spec is the source: never edit the corpus file, and run `npm run stage -- <id>` after every build (the build drops portraits, the flag and weather until staging puts them back).

The short version of the rules:
- State only what a usable claim supports (`usableClaims` in `scripts/lib/dossier.ts`), worded no more strongly than the claim.
- AT_THE_TIME claims go in transcripts and plots; HINDSIGHT claims go only in `decisionGate`.
- Every advisor, node, map feature, choice, ground-truth item, correction and the gate itself lists `sourceIds`. `briefing.sources` lists exactly the dossier sources cited, copied unchanged.
- Transcripts are reconstructions in the advisor's voice; the `editorialNote` says so and names what's reconstructed.
- Transcripts are read aloud, so write them for the ear: spell out what the speaker would say. A lone-letter unit ("Company A") is misread by text-to-speech; use the spoken form of the period and service (US forces 1941–56: Joint Army/Navy alphabet, "Able Company", "Item Company"; never the modern NATO "Alfa/Bravo" for WWII), or reword where no phonetic alphabet existed. `validate:corpus` rejects lone-letter designations. Title and place abbreviations ("St.", "Gen.", "Mt.") are fine before a name, whether joined by a full stop, a hyphen ("St-Laurent", "Ste-Mère-Église") or only a space ("Lt Cdr"): `lib/speech.ts` expands them and `lib/sentences.ts` does not end a sentence on them. Any other abbreviation is spelled out letter by letter, so write the word in full; `validate:corpus` rejects one of the known abbreviations left unexpanded. Write 24-hour times as HH:MM ("04:45", "16:00") everywhere in the briefing, never as bare digits ("0445"): speech reads HH:MM as "zero four, forty-five" / "sixteen hundred", and `validate:corpus` rejects bare times in transcripts.
- Every advisor has a `speaker` (`gender`, `accent` as BCP-47 from where they were born and raised, e.g. `en-GB`, `en-GB-scotland`, `en-US`, and `age` in whole years at the decision moment). Casting uses it to pick a voice of the right gender, accent and age, so it needs an ADVISOR claim with birthplace and birth year (a LOW claim; a reference biography or archive catalogue entry will do), cited in the advisor's `sourceIds`. If `VOICE_POOL` in `src/lib/castingDirector.ts` has no voice of that gender and language, `validate:corpus` fails: add one.

If `ANTHROPIC_API_KEY` is set and the user prefers it, `npm run compile:battle -- --dossier research/<id>/dossier.json ...` drafts the briefing from the dossier instead. Either way, continue with steps 7 to 9.

Add or update the battle in `public/corpus/manifest.json` (coordinates of the battlefield, ISO date, confidence tier).

## 7. Validate

```bash
npm run validate:corpus && npm run typecheck
```

Fix every error. `validate:corpus` also confirms that each cited source exists in the dossier.

## 8. Stage it

Follow the `stage-briefing` skill: write `research/<id>/staging.json` (reconstructions, weather pictures and one beat per sentence) from usable claims, merge the archive agents' exhibits and the portrait agent's `portraits.json` with `npm run stage -- <id>`, and click through every sentence with `npm run shoot -- <id>`. Update the `editorialNote` to cover the exhibits and the map layers.

Then measure it:

```bash
python3 .claude/skills/research-battle/scripts/depth.py <briefingId>
```

Clear what it lists under MISSING and go through LOW and LOOK AT as `references/depth.md` says: back to the dossier (or one more targeted scout) for what a sentence could show, never to invention. Anyone with no likeness in any archive goes into `research/portraits-to-generate.md` with a sourced basis, for the user to generate (ask which tool made it; the credit names it).

## 9. Independent fact-check

Run the `fact-check-briefing` skill on the new file **as a subagent** (fresh context, so it isn't anchored on what you meant to write). It audits the exhibits and beats as well as the text. Apply its cuts and rewordings (staging fixes go in `research/<id>/staging.json` or `exhibits.json`, then `npm run stage`), then re-validate.

## 10. Report

Write `research/<id>/report.md` and give the user a short summary:
- the decision moment and advisors
- counts: sources, claims, verified, cut
- the notable cuts (things popularly repeated that couldn't be sourced online)
- any coordinates or theater caveats (e.g. modern coastline)
- the exhibits: archival (with dates, and which were made after the moment) and reconstructed; the period maps' fit
- portraits and flag: who has an archive likeness, whose identification is noted as uncertain, who needs a generated one
- the `depth.py` table, with a reason for each MISSING, LOW and LOOK AT line left standing
- what is owed: cuts that verification could restore (claim ids), anything not fact-checked
- whether a placeholder skin was used

## When things go wrong

- **No record to brief from** (a battle known only from a victor's monument, a wall text or an excavation): this is the speculative tier, and it needs the owner's say for each new battle. Megiddo, Lagash and Umma and the Tollense valley were done this way; follow `research/early_history__common/` (its author brief defines the three kinds of statement and how each is marked; its scout brief asks for readings attributed by name and year; its staging brief allows only two kinds of paper, a translation's wording or modern evidence, and bars the outcome from both). Expect the scouts to overturn the scope's premise (they did for two of the three), no period map, no movements or messages with two sourced ends, portraits that are period depictions of a kind of person, and for a place with no surviving depiction of anyone, generated portraits.
- **Thin record** (some ancient battles): fewer nodes and advisors is fine (the validator needs ≥1 advisor and 3 choices). A short honest briefing beats a padded one. If you can't support three documented options, choose a different decision moment; if the moment is worth keeping and the sources record only two as weighed, the third may be posed only if the `editorialNote` says plainly that it is not recorded as considered, and its outcome says it is unknowable.
- **An advisor has no birth year online:** casting cannot place them, so they cannot speak. Where an age can be inferred from sourced facts (the offices a Roman had held and their minimum ages, at Cannae), use it and say so in the `editorialNote`. Otherwise use another documented person for the role, or leave the role out and say in the `editorialNote` who is absent and why (the Japanese ground briefings on Guadalcanal run with three nodes for this reason).
- **Sources disagree** on a number: state it as attributed ("Polybius gives…, Livy…"). An attributed claim is a sourced claim.
- **No advisor is documented for a role** (WEATHER at Hastings): leave the role out. Never invent a person.
- **An advisor was present but their words aren't recorded** (Strong and Gale at Southwick House): they may still report, but every fact they state must come from the documented estimates of their branch, and the `editorialNote` must say their words are drawn from those estimates rather than from a record of what they said. Prefer an advisor whose own words survive (Ramsay's naval arguments) for any role you can.
- **Sources disagree on the moment itself** (0400 vs 0415 vs 0430): pick the time given by the most authoritative primary source (the commander's own report), and say so in the `editorialNote`.
- **Both sides of one battle:** scout each side's setting and picture separately (2 scouts each) and share the positions, outcome and counterfactual scouts (`research/<battleId>__shared/scouts`, copied into each dossier before merging). Verify shared claims once and copy the ballots to the other dossier under its own claim ids. Gettysburg and Waterloo were done this way. Exhibits are shared the same way: the images live once in `public/exhibits/<battleId>/`, the second side's archive agent reuses the first side's maps and photographs where they fit (copying the exhibit and its catalogue claims into its own dossier), and each side keeps its own exhibits.json. Not everything transfers: a photograph taken from one side's lines is not the other side's material.
- **A source shows UNREACHABLE but opens in a browser:** `check:sources` caches failures in `research/<id>/.cache`; delete the cached entry and rerun. Some hosts fail only from Node's fetch (encyclopediavirginia.org, npshistory.com): send claims that rest on them to verifiers.
- **More than 20 verifiers:** the session runs at most 20 subagents at once. Launch the rest as the first ones report.
- **`apply:votes` crashes on a ballot:** a verifier wrote JSON with unescaped quotes. The prompt tells them to validate it; fix the file by hand, never the vote.
- **A quote shows MISSING but is on the page:** it straddles a page break or marker (HyperWar's `--3--`), a footnote mark or trailing punctuation. Shorten the quote to the words on one side of the break; do not paper over it. A stale `research/<id>/.cache` hides a fix: delete the entry.
- **A source cannot be read by script at all** (a slow PDF, a script-rendered page): extract its text once (`node_modules/unpdf` for a PDF with a text layer) and hand verifiers the text file with the URL. See the access notes in `references/sources.md`.
