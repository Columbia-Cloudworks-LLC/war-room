# Author brief (Caesar and Pompey, January 49 BC)

You are writing one War Room briefing from its research dossier. You did not research it; the
dossier is all you may state. The orchestrator verifies the risky claims you choose and then asks
you to finish. Work in the repo root. Do not launch subagents. Touch only the files named here
(your briefing's `research/<id>/` folder; in phase 2 also `public/corpus/<id>.json` via the build
and `public/corpus/manifest.json`).

## Read first
1. `CLAUDE.md` (the data/presentation split, fog of war).
2. `.claude/skills/research-battle/references/authoring.md` (the rules; "What fact-checkers keep
   finding" is the list of faults you must not commit), `references/depth.md` (how much a finished
   briefing carries) and `references/dossier.md` (the risk rubric).
3. `research/poland_1939__german/spec.py` (the worked example of a spec) and
   `research/civil_war_49bc__common/build.py` (what a spec must contain; it derives `sourceIds`).
4. `research/<id>/scope.md` and the task message: the decision moment, the framing of the three
   options, the theater and the people. The scope's premises are open to correction by the dossier:
   where the dossier contradicts the scope (or the popular story), follow the dossier and say so.
5. The dossier: `python3 research/civil_war_49bc__common/show.py <id> [from] [to] [width]` lists
   claims one per line (id, topic, T/H timeframe, risk+status, sources, text); read every claim, and
   read the quotes of those you use in `research/<id>/dossier.json`. `research/<id>/not-found.md`
   says what could not be sourced.

## Phase 1: review the dossier, write the spec, list what needs verifying
1. **Tidy the dossier** (edit `research/<id>/dossier.json` with small python scripts; keep claim ids
   stable, never renumber):
   - Source kinds. PRIMARY: the ancient authors in a published translation (Caesar's Civil War,
     Hirtius, Cicero's letters and the letters of Pompey, Caelius and others preserved among them,
     Plutarch, Suetonius, Appian, Cassius Dio, Velleius, Florus, Orosius, the Periochae, Strabo,
     Pliny; Lucan only as a poem), whatever site hosts the text. They are not equal: Cicero's
     letters and Caesar's book are contemporary (Caesar a party to the quarrel), the rest wrote 100
     to 250 years later, and every statement from any of them is attributed ("Plutarch says").
     ACADEMIC: named historians in free full text (Rice Holmes 1923, Mommsen, Heitland, Long,
     Warde Fowler, Tyrrell and Purser, open-access modern articles). INSTITUTIONAL: the Digital
     Prosopography of the Roman Republic, museum and collection records, OpenStreetMap, ToposText
     for coordinates. SECONDARY: Smith's dictionaries and the 1911 Britannica (the project's
     standing convention from Cannae), Livius.org, popular history sites.
     Fix `publisher` where a scout guessed: the publisher is the site that hosts the text
     ("LacusCurtius, University of Chicago", "Perseus Digital Library, Tufts University",
     "Wikisource"); an archive.org copy of a book has the book's publisher. Two copies of the same
     ancient passage on two sites are one witness, not two.
   - Evidence the quote checker could not find (`research/<id>/check.log`): drop that evidence item,
     or the claim if nothing is left.
   - ADVISOR claims (birth, rank, appointment) from a reference work whose quote was found by
     machine: set `risk` to LOW.
   - Merge near-duplicates by using one and ignoring the rest. Split or narrow a compound claim you
     intend to use into single statements with
     `python3 research/civil_war_49bc__common/addclaim.py <id> '<json>'` (it reuses the evidence;
     check the new text against the quote). The shared scouts served both sides, so many timeframe
     tags are wrong for yours: retag with `retag.py`. AT_THE_TIME means known or believed by YOUR
     side at YOUR decision moment; everything after it, and everything only the other side knew, is
     HINDSIGHT whatever its tag says.
   - Rerun `npm run -s check:sources -- <id> > research/<id>/check.log 2>&1`.
2. **Write `research/<id>/spec.py`** in the shape of the Poland example:
   - 2 to 4 advisors (1 if only one is documented), real people with a sourced birth year (or an
     age inferable from sourced facts, said so in the editorial note), birthplace or origin, rank
     or standing and post on the date. Accents are in the task message. Someone with no usable age
     cannot speak: leave him out and say so in the editorial note. An advisor states only what he
     reported, saw or is documented as saying, or what his own post would have had before it; where
     his words are not recorded, the note says his report is drawn from the documented facts.
   - 4 to 6 nodes (3 only where the record gives no more; a short honest briefing beats a padded
     one), 130 to 190 words each as a list of sentences, one showable thing per sentence (a place,
     a body of men, a paper, a message, a figure from a return), written for the ear: 24-hour times
     as HH:MM (the sources give watches and "before dawn", not clock hours: use their words),
     legions by ordinal word ("the Thirteenth legion", never "Legio XIII" or a Roman numeral),
     abbreviations and praenomina spelled out ("Gaius", not "C."), money and distances as the
     source gives them. Every sentence rests on claims you list on its node.
     Nothing dated after the moment, nothing undated, no historian's verdict, before the gate.
   - 8 to 13 map features of three or four kinds, each from an AT_THE_TIME claim that names the
     place. Coordinates come from `research/civil_war_49bc__common/gazetteer.md` and the
     `places` of `src/components/skins/WWIIPlottingRoom/basemaps/italia.ts` (ancient names, modern
     town coordinates); otherwise `npm run -s gaz -- find ITALIA "<modern name>"` if that gazetteer
     has been built (check the OSM type is the place itself), or the coordinates on a dossier claim;
     record every place used in `research/<id>/gazetteer.md` (place, lat, lon, OSM object). A force
     known only to be "about" somewhere is a ZONE with an honest radius. Give nodes overlays so
     each shows its own picture. Size `mapState` zooms so the node's plots fit a 1000 by 640 frame
     (the theater is about 800 km across at zoom 1; Ravenna to Ariminum is about 50 km, so a node
     on that road needs a zoom of about 8 to 10, and one on all Italy zoom 1 to 1.5). Labels are
     two or three words. A force the sources put only "in Apulia" or "beyond the Alps" is a ZONE
     with an honest radius, or is left off the chart and spoken of.
   - The gate: exactly three choices, one historical. An option the sources do not record as
     weighed may be posed only if the editorial note says so plainly. Outcomes of the roads not
     taken rest on a named author's assessment or a participant's report of what was on that road,
     attributed, and otherwise say plainly that the outcome is unknowable. `groundTruth`: 4 to 7
     believed/actual pairs. `groundTruthMap`: a correction for each plot whose truth is documented
     and 1 to 5 `unplotted`. List claims on every element, the gate's figures and dates especially.
     Disputed figures are given as attributed ("Plutarch gives 5,000 foot and 300 horse").
   - `editorialNote`, 170 to 450 words, making every disclosure `authoring.md` lists, including: that
     every report is a reconstruction in English from named ancient authors, which of them were
     contemporaries and which wrote generations later; who is and is not recorded as present and
     whose words are drawn from the documented facts of the day; where the accounts disagree and
     which was followed; that the date is the Roman calendar's (then running well ahead of the
     sun) and how far the day itself is modern reckoning; that which stream was the Rubicon is
     disputed and how it is plotted; ages inferred from offices; the en-GB voices as a
     convention; the flag as a modern unofficial emblem; where the briefing departs from the
     popular story; and that the skin is a placeholder drawn for a later era; the exhibits and map-layer sentences will be
     added after staging.
3. `python3 research/civil_war_49bc__common/build.py <id> --draft` until it reports no problems
   other than unverified claims. Then `python3 research/civil_war_49bc__common/mkverify.py <id>`
   writes `research/<id>/verify/batch-N.md`. Keep the number of claims to verify to what the
   briefing needs (about 50 to 90).
4. Stop and report: the advisors and who was left out and why, node titles with word counts, the
   count of claims used and to verify, the number of batches, anything in the task's framing the
   dossier does not support (say so plainly; do not write round it), and what you would ask a
   further scout for.

## Phase 2 (when the orchestrator writes back that votes are applied)
1. Read `research/<id>/verify/summary.md` and `rewrites.md`. A CUT claim's statement leaves the
   briefing, along with any title, summary, label or note that leaned on it; a rewritten claim's
   sentence is reworded to the narrower text.
2. `python3 research/civil_war_49bc__common/build.py <id>` until it writes
   `public/corpus/<id>.json`; add or update the battle in `public/corpus/manifest.json`
   (battleId as in your briefing id, title with no date in it, the date as the orchestrator's
   task message gives it (astronomical year: 49 BC is `-0048`), sourced coordinates,
   TIER_3_CONTESTED if the sources disagree on material points and otherwise
   TIER_2_RECONSTRUCTED, one faction entry: yours).
3. `npm run validate:corpus` and `npm run typecheck` until clean (a missing flag or `sides` error
   is the orchestrator's to fix after staging: report it). Never edit the corpus file by hand.
4. Report what changed and what was lost to cuts.

## This run's particular traps
- The two briefings are separate battles in the manifest (`rubicon_49bc`, `rome_abandoned_49bc`),
  a week apart. Each has its own dossier; the three shared scouts' claims are in both.
- "AT_THE_TIME" for Caesar means on the night at the river; for Pompey, the day he spoke in Rome.
  What Rome did on the news is hindsight for Caesar; what Caesar really had is hindsight for Pompey
  except as rumour and report reached him.
- The famous lines ("the die is cast", "let the die be cast", the words to his friends about the
  little bridge, "stamp your foot") are each one late author's version: give them only as that
  author's, and where authors differ, follow one per node. If the commander's own words at the
  decision are part of the reveal, they belong after the gate.
- A speech an ancient historian composes for a character is evidence that the historian gave him
  those arguments, no more. An advisor may voice arguments a source puts in his own mouth, or facts
  his office would have had before it; the editorial note says which.
- Omens and apparitions are told as the author tells them ("Suetonius tells of..."), never as fact,
  and never as WEATHER.
- Nothing about the true solar season unless a claim carries a named scholar's computation.
- `build.py` writes `gender: MALE`, `eraSkinId: wwii-plotting-room` for everyone: right for this run.
