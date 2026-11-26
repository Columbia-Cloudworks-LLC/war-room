# Author brief (Verdun 1916 briefings)

You are writing one War Room briefing from its research dossier. You did not research it; the
dossier is all you may state. The orchestrator verifies the risky claims you choose and then asks
you to finish. Work in the repo root. Do not launch subagents. Touch only the files named here.

## Read first
1. `CLAUDE.md` (the data/presentation split, fog of war).
2. `.claude/skills/research-battle/references/authoring.md` (the rules; "What fact-checkers keep
   finding" is the list of faults you must not commit) and `references/depth.md` (how much a
   finished briefing carries) and `references/dossier.md` (the risk rubric).
3. `research/poland_1939__german/spec.py` (the worked example of a spec) and
   `research/verdun_1916__common/build.py` (what a spec must contain; it derives `sourceIds`).
4. `research/<id>/scope.md` and the task message: they give the decision moment, the framing of the
   three options, the theater and the people.
5. The dossier: `python3 research/verdun_1916__common/show.py <id> [from] [to] [width]` lists
   claims one per line (id, topic, T/H timeframe, risk+status, sources, text); read every claim, and
   read the quotes of those you use in `research/<id>/dossier.json`. `research/<id>/not-found.md`
   says what could not be sourced.

## Phase 1: review the dossier, write the spec, list what needs verifying
1. **Tidy the dossier** (edit `research/<id>/dossier.json` with small python scripts; keep claim ids
   stable, never renumber):
   - Source kinds: a participant's memoir (Pétain, Falkenhayn, Crown Prince Wilhelm, Mangin, Pierrefeu,
     Castelnau as quoted by Giraud) is PRIMARY testimony of what the author later said, and every
     claim resting on it must say "X writes/recalls that..."; the British official history (Edmonds) is
     OFFICIAL_HISTORY; period narrative historians and Revue des Deux Mondes essays (Madelin, Bidou,
     Giraud, Heuzé, Hanotaux) and regimental histories are ACADEMIC by the project's standing
     convention, attributed by name; the Mémorial de Verdun, Musée de l'Armée, Assemblée nationale,
     BnF, Service historique de la Défense, École polytechnique are INSTITUTIONAL; Michelin guides,
     Jollivet, Larousse, HistoryNet, historyofwar.org, chtimiste.com, France Catholique (Gmeline),
     forums, family sites and Simonds (1916 journalism) are SECONDARY. Fix `publisher` where a scout
     guessed (archive.org and Wikisource are hosts: the publisher is the book's or the review's).
     A HIGH claim resting on one SECONDARY publisher cannot be used: do not build on Gmeline, chtimiste
     or HistoryNet alone.
   - Evidence the quote checker could not find (`research/<id>/check.log`): drop that evidence item,
     or the claim if nothing is left.
   - ADVISOR claims (birth, rank, appointment) from a reference biography whose quote was found by
     machine: set `risk` to LOW.
   - Split or narrow a compound claim you intend to use into single statements with
     `python3 research/verdun_1916__common/addclaim.py <id> '<json>'` (it reuses the evidence;
     check the new text against the quote). Retag with `retag.py` only what this side demonstrably
     knew at its moment. A claim about a date after the moment is HINDSIGHT whatever its tag says:
     fix the tag.
   - Rerun `npm run -s check:sources -- <id> > research/<id>/check.log 2>&1`.
2. **Write `research/<id>/spec.py`** in the shape of the Poland example:
   - 2 to 4 advisors, real people with a sourced birth year, birthplace, rank and post on the date.
     French officers speak `en-FR`, German ones `en-DE` (`accentPool` lists the tag). Someone with no
     birth year in the dossier cannot speak: leave him out and say so in the editorial note. An
     advisor states only what his own branch reported or what he is documented as saying; where his
     own words are not recorded, the note says his report is drawn from the documented estimates.
   - 4 to 6 nodes, 130 to 190 words each as a list of sentences, one showable thing per sentence
     (a place, a formation, a paper, a message, a figure from a return), written for the ear:
     24-hour times as HH:MM, no bare "0445", no lone-letter unit names, abbreviations spelled out.
     Every sentence rests on claims you list on its node. Nothing dated after the moment, nothing
     undated, no historian's verdict, before the gate.
   - 8 to 13 map features of three or four kinds, each from an AT_THE_TIME claim that names the
     place. Coordinates: take them from the theater's basemap file
     (`src/components/skins/WWIIPlottingRoom/basemaps/<theater>.ts` `places`) where the place is
     printed, otherwise `npm run -s gaz -- find <THEATER_ID> "<name>"` (check the
     OSM type is the place itself), and record every place used in `research/<id>/gazetteer.md`
     (place, lat, lon, OSM object). Labels of two or three words. Give nodes overlays so each shows
     its own picture. Size `mapState` zooms so the node's plots fit a 1000 by 640 frame.
   - The gate: exactly three choices, one historical. Outcomes of the roads not taken rest on a
     named author's assessment, attributed, or say plainly that it is unknowable. `groundTruth`:
     4 to 7 believed/actual pairs. `groundTruthMap`: a correction for each plot whose truth is
     documented and 1 to 5 `unplotted`. List claims on every element, the gate's figures and dates
     especially.
   - `editorialNote`, 170 to 450 words, making every disclosure `authoring.md` lists; the exhibits
     and map-layer sentences will be added after staging.
3. `python3 research/verdun_1916__common/build.py <id> --draft` until it reports no problems
   other than unverified claims. Then `python3 research/verdun_1916__common/mkverify.py <id>`
   writes `research/<id>/verify/batch-N.md`. Keep the number of claims to verify to what the
   briefing needs (about 60 to 100).
4. Stop and report: the advisors and who was left out and why, node titles with word counts, the
   count of claims used and to verify, the number of batches, anything in the task's framing the
   dossier does not support (say so plainly; do not write round it), and what you would ask a
   further scout for.

## Phase 2 (when the orchestrator writes back that votes are applied)
1. Read `research/<id>/verify/summary.md` and `rewrites.md`. A CUT claim's statement leaves the
   briefing, along with any title, summary, label or note that leaned on it; a rewritten claim's
   sentence is reworded to the narrower text.
2. `python3 research/verdun_1916__common/build.py <id>` until it writes
   `public/corpus/<id>.json`; add the battle to `public/corpus/manifest.json` (title from the
   scope's Battle line, ISO date, sourced coordinates of the place the decision is about,
   TIER_2_RECONSTRUCTED unless minutes survive, one faction entry).
3. `npm run validate:corpus` and `npm run typecheck` until clean. Never edit the corpus file by hand.
4. Report what changed and what was lost to cuts.
