# Author brief (Rorke's Drift briefings)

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
   `research/rorkes_drift_1879__common/build.py` (what a spec must contain; it derives `sourceIds`).
4. `research/<id>/scope.md` and the task message: the decision moment, the framing of the three
   options, the theater and the people. The scope's premises are open to correction by the dossier:
   where the dossier contradicts the scope (or the popular story), follow the dossier and say so.
5. The dossier: `python3 research/rorkes_drift_1879__common/show.py <id> [from] [to] [width]` lists
   claims one per line (id, topic, T/H timeframe, risk+status, sources, text); read every claim, and
   read the quotes of those you use in `research/<id>/dossier.json`. `research/<id>/not-found.md`
   says what could not be sourced.

## Phase 1: review the dossier, write the spec, list what needs verifying
1. **Tidy the dossier** (edit `research/<id>/dossier.json` with small python scripts; keep claim ids
   stable, never renumber):
   - Source kinds. PRIMARY: Chard's report, Spalding's and other officers' reports and statements,
     the Parliamentary Papers, the London Gazette, Cetshwayo's own account as taken down by Poole,
     statements of Zulu deserters and prisoners (as testimony relayed by whoever took it down: the
     claim must say so), Mitford's 1883 book for what he was told and saw in 1882, Smith-Dorrien's
     memoir as his later testimony. OFFICIAL_HISTORY: the War Office "Narrative of the Field
     Operations" (1881). ACADEMIC: Laband (dictionary, thesis), journal articles of the Anglo Zulu
     War Historical Society and the South African Military History Journal by named authors;
     nineteenth-century narrative histories (Colenso and Durnford 1880, Paton's Historical Records
     of the 24th, Norris-Newman, Ashe and Wyatt-Edgell) are classed ACADEMIC by the project's
     standing convention, but Colenso is partisan: attribute ("Colenso writes"). INSTITUTIONAL:
     National Army Museum, museums, the Flag Institute, NASA's eclipse catalogue, DNB on Wikisource.
     SECONDARY: britishbattles.com, the-past.com, War History Online, forums, auction-house lot
     notes, hobby VC sites, unsigned society lectures, a later book reprinting a newspaper.
     Fix `publisher` where a scout guessed (an archive.org copy has the book's publisher, not
     "Internet Archive"). A document quoted inside another work is evidence at the strength of the
     work you can open, unless the work prints it in full (the Parliamentary Paper printing
     Chard's and Spalding's reports is PRIMARY).
   - Evidence the quote checker could not find (`research/<id>/check.log`): drop that evidence item,
     or the claim if nothing is left.
   - ADVISOR claims (birth, rank, appointment) from a reference work whose quote was found by
     machine: set `risk` to LOW.
   - Merge near-duplicates by using one and ignoring the rest. Split or narrow a compound claim you
     intend to use into single statements with
     `python3 research/rorkes_drift_1879__common/addclaim.py <id> '<json>'` (it reuses the evidence;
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
     as HH:MM, no lone-letter unit names ("B Company" must be written "Bromhead's company" or
     similar), abbreviations spelled out. Every sentence rests on claims you list on its node.
     Nothing dated after the moment, nothing undated, no historian's verdict, before the gate.
   - 8 to 13 map features of three or four kinds, each from an AT_THE_TIME claim that names the
     place. Coordinates come from `research/rorkes_drift_1879__common/gazetteer.md` and the
     `places` of `src/components/skins/WWIIPlottingRoom/basemaps/zululandBorder.ts`; otherwise
     `npm run -s gaz -- find ZULULAND_BORDER "<name>"` (check the OSM type is the place itself);
     record every place used in `research/<id>/gazetteer.md` (place, lat, lon, OSM object). A force
     known only to be "about" somewhere is a ZONE with an honest radius. Give nodes overlays so
     each shows its own picture. Size `mapState` zooms so the node's plots fit a 1000 by 640 frame
     (the theater is about 127 km across at zoom 1; the post, the drift and the hill are within 2
     km of each other, so the closest nodes need a high zoom).
   - The gate: exactly three choices, one historical. An option the sources do not record as
     weighed may be posed only if the editorial note says so plainly. Outcomes of the roads not
     taken rest on a named author's assessment or a participant's report of what was on that road,
     attributed, and otherwise say plainly that the outcome is unknowable. `groundTruth`: 4 to 7
     believed/actual pairs. `groundTruthMap`: a correction for each plot whose truth is documented
     and 1 to 5 `unplotted`. List claims on every element, the gate's figures and dates especially.
     Disputed figures are given as attributed ("Chard reports about 350").
   - `editorialNote`, 170 to 450 words, making every disclosure `authoring.md` lists, including the
     places where this briefing departs from the popular account and from the film, and that the
     skin is a placeholder drawn for a later era; the exhibits and map-layer sentences will be
     added after staging.
3. `python3 research/rorkes_drift_1879__common/build.py <id> --draft` until it reports no problems
   other than unverified claims. Then `python3 research/rorkes_drift_1879__common/mkverify.py <id>`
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
2. `python3 research/rorkes_drift_1879__common/build.py <id>` until it writes
   `public/corpus/<id>.json`; add or update the battle in `public/corpus/manifest.json`
   (battleId `rorkes_drift_1879`, title with no date in it, ISO date-time of the decision moment,
   sourced coordinates of the post, TIER_3_CONTESTED if the sources disagree on material points
   and otherwise TIER_2_RECONSTRUCTED, one faction entry per side: add yours, keep the other's).
3. `npm run validate:corpus` and `npm run typecheck` until clean (a missing flag or `sides` error
   is the orchestrator's to fix after staging: report it). Never edit the corpus file by hand.
4. Report what changed and what was lost to cuts.
