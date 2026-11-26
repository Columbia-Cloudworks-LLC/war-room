# Author brief (the three early battles: Megiddo, Lagash and Umma, the Tollense valley)

You are writing one War Room briefing from its research dossier. You did not research it; the
dossier is all you may state. The orchestrator verifies the risky claims you choose and then asks
you to finish. Work in the repo root. Do not launch subagents. Touch only the files named here
(your briefing's `research/<id>/` folder; in phase 2 also `public/corpus/<id>.json` via the build
and `public/corpus/manifest.json`).

These are the oldest battles in the project and the first in the new tier `TIER_4_SPECULATIVE`.
The owner's decision (20 November 2026): they may be reconstructed beyond what the record says,
**provided every reconstruction is marked**. That makes this brief different from every earlier one.
Read "Three kinds of statement" below before anything else.

## Read first
1. `CLAUDE.md` (the data/presentation split, fog of war).
2. `.claude/skills/research-battle/references/authoring.md` (the rules; "What fact-checkers keep
   finding" is the list of faults you must not commit), `references/depth.md` (how much a finished
   briefing carries) and `references/dossier.md` (the risk rubric).
3. `research/poland_1939__german/spec.py` (the worked example of a spec) and
   `research/early_history__common/build.py` (what a spec must contain; read its docstring: it is
   the copy that understands inference). In `src/types/briefing.ts` read `Inference`, `Cited`,
   `BriefingNode.inferred` and `SpeakerTraits.assumed`.
4. `research/<id>/scope.md`, including its "Conventions agreed with the owner" and "Corrections
   after scouting", and the task message. Where the dossier contradicts the scope (or the popular
   story), follow the dossier and say so.
5. The dossier: `python3 research/early_history__common/show.py <id> [from] [to] [width]` lists
   claims one per line; read every claim, and read the quotes of those you use in
   `research/<id>/dossier.json`. `research/<id>/not-found.md` says what could not be sourced.

## Three kinds of statement
Every sentence, plot, choice and debrief item is exactly one of these, and the reader can always
tell which:

1. **Recorded** (unmarked). What an ancient text itself says, or what an excavated find itself is.
   "The Annals have the officers say…" content, a bone with an arrowhead in it, a date on a wall.
   It rests on AT_THE_TIME claims listed in `claims` (before the gate) as in every other briefing.
   A victor's text written afterwards is still the only record of what was said before: it counts
   as recorded, and the editorial note says who wrote it and when.
2. **A scholar's reading** (`SCHOLAR`). An identification, reconstruction or interpretation by a
   named scholar or excavation team: where Yehem was, that the messengers were spies, which mound
   is Umma, that the causeway was where the fight began, that some of the dead came from the south.
   Mark the sentence `("text", "SCHOLAR")`, or the element `inference=dict(by="SCHOLAR",
   note="Nelson (1913) identifies…")`, and list the reading's claims in `basis`. A modern reading is
   always HINDSIGHT in the dossier; `basis` is the only place hindsight may sit before the gate.
   Where scholars disagree, follow one, name him in the note, and give the rival in the debrief.
3. **This project's inference** (`PROJECT`). Something no source says and no scholar has published,
   which follows closely from sourced facts: that a man at the causeway could see the reeds the
   pollen record shows; that a herald of the kind Intef's stela describes went ahead of this army
   too; that springs Nelson counted in 1909 were there in the Bronze Age. Mark it `"PROJECT"`, list
   in `basis` the claims it is inferred FROM, and make the `note` (or, for sentences, the editorial
   note) say from what. Keep these few, short and modest: an inference is one step from a sourced
   fact, never a story. Never infer a number, a name, a quotation, a motive, a weather report or an
   outcome. If you would need two steps, leave it out.

What stays forbidden, marked or not: invented names, invented numbers, invented speech presented as
a quotation, anything the dossier contradicts, and any unmarked sentence that goes beyond its
claims. A sentence that mixes a recorded fact with a reading is marked as the reading. When in
doubt, mark. The fact-checker will hold unmarked sentences to the old standard (cut, not hedged)
and marked ones to this: is the basis real, is the note honest, is it one step.

In the gate and debrief: an outcome, ground-truth item or correction that is a reading carries
`inference`; one that is recorded does not. The debrief is where rival readings and "nobody knows"
belong: say them plainly.

## Phase 1: review the dossier, write the spec, list what needs verifying
1. **Tidy the dossier** (edit `research/<id>/dossier.json` with small python scripts; keep claim ids
   stable, never renumber):
   - Sources. Several scouts cited the same book at different URLs (archive.org `stream/` and
     `download/` of one item; two scans of one book): merge them onto one `sourceId` where it is the
     same file, re-pointing the evidence. Give unclear ids a proper one (`breasted_are2`,
     `nelson_megiddo_1913`, `cooper_1983`, `inselmann_2024`). Fix `publisher` (an archive.org copy
     has the book's publisher) and `kind`: an ancient text in a published translation and an
     excavation's own primary publication are PRIMARY; peer-reviewed and university-press
     scholarship, old or new, is ACADEMIC; museums, state heritage offices, expedition and
     university project pages, CDLI and OpenStreetMap are INSTITUTIONAL; newspapers, magazines and
     popular sites are SECONDARY (a HIGH claim on one SECONDARY publisher cannot be used).
   - **Sources of doubtful standing are not cited** unless the task message says the owner allowed
     them: a user-uploaded scan of an in-copyright book, a third-party copy of a toll-access
     article on someone else's site. Mark their claims CUT with reason "source not free under the
     project's rule (owner's decision pending)" unless the same statement also rests on an open
     source, in which case drop only that evidence.
   - Evidence the quote checker could not find (`research/<id>/check.log`, written by
     `npm run -s check:sources -- <id> > research/<id>/check.log 2>&1`): fix the quote from the
     page (`npm run -s fetch -- <url> --text --grep "words"`), or drop that evidence, or the claim
     if nothing is left. OCR text and pages that interleave transliteration with translation fail
     for long quotes: shorten to words on one line.
   - Merge near-duplicates by using one and ignoring the rest. Split or narrow a compound claim you
     intend to use with `python3 research/early_history__common/addclaim.py <id> '<json>'` (it
     reuses the evidence; check the new text against the quote).
   - Timeframes, with `retag.py` (`--hindsight` for the other direction): AT_THE_TIME is what the text says was known, said, seen or done
     up to the decision moment (and, for Tollense, what a person in the valley then could see or
     carry: the river, the mire, the causeway, weapons of the kinds found). Everything after the
     moment, every laboratory result, every count of the dead and every scholar's reading is
     HINDSIGHT, whatever its tag says.
   - Risk: an attributed statement of what a text or a scholar says ("In Breasted's translation
     the officers say…", "Inselmann et al. (2024) hypothesise…") whose quote the machine found on a
     PRIMARY, ACADEMIC or INSTITUTIONAL page is LOW. Numbers, dates, positions, identifications
     stated flatly, and everything the gate rests on stay HIGH.
2. **Write `research/<id>/spec.py`** in the shape of the Poland example, with the additions the
   build's docstring lists:
   - **Advisors are unnamed roles** (the task message proposes them): `rank` and `name` together
     read as the role ("The" + "army officers"; "An" + "army scribe"), `post` says in a few words
     what such a person did, `assumed=True`, and an `age` you choose plainly (a round figure). Their
     `claims` are what the sources say of such people (the Annals' "officers", the stele's ranks of
     spearmen, a find that shows the trade); where even that is a reading, give the advisor an
     `inference`. A named person is used only where a source places him there. Accent `en-GB` for
     all three briefings, by convention.
   - 4 to 5 nodes (3 if the record gives no more; a short honest briefing beats a padded one), 110
     to 180 words each as a list of sentences, one sentence per list item, one showable thing per
     sentence (a place, a body of men, a paper, a message, a find), written for the ear: numbers as
     words where they are spoken, no abbreviations, no parentheses, no "c.", no square brackets.
     Expect a third to a half of the sentences to be marked in Megiddo and Lagash and most of them
     in Tollense. A node whose every sentence is marked should also carry a node-level `inference`.
   - Do not put quotation marks round an ancient speech as if it were a transcript of the room:
     the advisor says it in his own voice, and the editorial note says whose translation the
     wording follows.
   - 6 to 12 map features, each a recorded place or a marked reading. An ancient place whose modern
     identification is a scholar's is a feature with `inference` SCHOLAR and a note naming who
     identifies it and how firmly; an identification nobody disputes (Megiddo at Tell
     el-Mutesellim, Girsu at Tello) still names its source in the note. A place located only "near"
     something is a ZONE with an honest radius. Coordinates come from the dossier's gazetteer
     claims, the theater file's `places`, or `npm run -s gaz -- find <THEATER_ID> "<name>"` where
     the theater has a gazetteer; record every place used in `research/<id>/gazetteer.md` (place,
     lat, lon, OSM object and type, whose identification). Roads and river courses that are
     readings are ROUTE features marked SCHOLAR, with a path of gazetteer points and a note that
     the line is approximate. Size `mapState` zooms so a node's plots fit a 1000 by 640 frame.
   - The gate: exactly three choices, one `isHistorical`. For Megiddo the historical choice is
     recorded. For Lagash it is recorded by the victor's monument; the other two are not recorded
     as weighed and the note says so. For Tollense no order is recorded at all: the historical
     choice carries `inference` SCHOLAR naming the excavators' reading, and so does the gate. The
     outcome of a road not taken rests on a named scholar's assessment, attributed and marked, and
     otherwise says plainly that it is unknowable. `groundTruth`: 4 to 7 believed/actual pairs, the
     "actual" marked where it is a reading. `groundTruthMap`: corrections and 1 to 5 `unplotted`.
     List claims on every element, the gate's figures and dates especially.
   - `editorialNote`, 250 to 450 words. It must say: that this is a speculative reconstruction and
     how the three kinds of statement are marked; what the record actually is (which wall, stele,
     cone or excavation, written or dug by whom and when) and whose translation the wording
     follows; that the advisors are unnamed roles with assumed ages and voices (accent by
     convention); which options are not recorded as weighed; which scholar's reading the briefing
     follows where they disagree, and the rivals; that the BC date is a scholarly estimate and
     whose; what is modern on the chart (coast, relief, river channels) and what that gets wrong
     for the period; that the skin is a placeholder drawn for a later era; and what notable thing
     was cut. Every fact in it needs a claim like any other. The exhibit and portrait sentences are
     added after staging.
3. `python3 research/early_history__common/build.py <id> --draft` until it reports no problems
   other than unverified claims. Then `python3 research/early_history__common/mkverify.py <id>`
   writes `research/<id>/verify/batch-N.md`. Keep the claims to verify to what the briefing needs
   (about 40 to 70).
4. Stop and report: the advisors, node titles with word counts and how many sentences are marked
   SCHOLAR and PROJECT, the count of claims used and to verify, the number of batches, anything in
   the task's framing the dossier does not support (say so plainly; do not write round it), every
   PROJECT inference in one line each with its basis, and what you would ask a further scout for.

## Phase 2 (when the orchestrator writes back that votes are applied)
1. Read `research/<id>/verify/summary.md` and `rewrites.md`. A CUT claim's statement leaves the
   briefing, along with any title, summary, label or note that leaned on it; a rewritten claim's
   sentence is reworded to the narrower text. An inference whose basis was cut goes with it.
2. `python3 research/early_history__common/build.py <id>` until it writes
   `public/corpus/<id>.json`; add the battle to `public/corpus/manifest.json` as the task message
   says (`historicalConfidenceTier: "TIER_4_SPECULATIVE"`, `dateApproximate: true`, `date` the
   astronomical year alone, e.g. `"-1456"`; title with no date in it; sourced coordinates).
3. `npm run validate:corpus` and `npm run typecheck` until clean (a missing flag or `sides` error
   is the orchestrator's to fix after staging: report it). Never edit the corpus file by hand.
4. Report what changed and what was lost to cuts.
