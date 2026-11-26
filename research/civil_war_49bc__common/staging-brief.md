# Staging brief (Caesar and Pompey, January 49 BC)

You are staging ONE briefing for the War Room project (repo root:
/home/viralarchitect/projects/war-room). Read, in this order:
1. CLAUDE.md (project rules: sourcing, fog of war, data/presentation split).
2. .claude/skills/stage-briefing/SKILL.md and follow it end to end for your briefing, with the
   differences below.
3. research/<id>/spec.py (the briefing as authored: transcripts sentence by sentence, features, the
   claims each element rests on), research/<id>/claims-used.json and research/<id>/scope.md.

How this run differs from the skill text:
- ARCHIVE SEARCH, MAPS, PORTRAITS AND THE FLAG ARE NOT YOUR JOB. Archive agents deliver ARCHIVAL
  exhibits into research/<id>/exhibits.json (images in public/exhibits/<battleId>/); the map agent
  writes its maps into research/rubicon_49bc__caesarian/exhibits.json and the Pompey side copies
  the ones it uses (the exhibit entry and its catalogue claims, with copyclaim.py, the image file
  staying where it is). A portrait agent writes research/<id>/portraits.json. They may still be
  running when you start: read exhibits.json when you begin and again before your final merge.
  Append to exhibits.json or the dossier only with a script that re-reads the file; never rewrite
  either from a copy, never create, edit or delete portraits.json, and do not report a missing
  portrait or flag as a fault. If an archival exhibit you want has not arrived, stage the sentence
  with a reconstruction or the chart and list the sentence in your report.
- Fog of war for exhibits: nothing was photographed or drawn at the time. Every archival image is
  an ancient object as catalogued, a later view of a place (afterTheFact, the caption saying what
  in the frame is later than 49 BC), or a later map or manuscript, dated honestly. A scholar's
  printed map of ancient Italy laid under the plots is captioned as a modern scholar's map every
  time it shows. No painting or engraving imagining a scene. Open every image you use (Read tool).
- The papers on the table are this run's strength, and the ancient texts are their own words.
  Build a NOTE or TABLE for each thing an advisor reads from or reports, one fact per line, in the
  translation's wording, the caption naming author, work and passage and saying when he wrote
  (Caesar's own account; a letter of Cicero's with its date; Plutarch, Suetonius, Appian, Dio
  generations later): the Senate's decree of 7 January as each author gives it; Caesar's offers,
  each version on its own paper; the forces as each source counts them; the commands handed out;
  a letter as a letter (sender, place, date, the lines used). A paper before the gate carries
  nothing dated after the decision moment, and never the outcome. Where two authors differ, two
  papers or one attributed line each, never a blend.
  Messages that travelled are SIGNALs (sender and receiver places only where both are sourced: the
  letter Curio carried from Ravenna to Rome, the decree's news coming north); forces that moved are
  MOVEs through their sourced places (the cohorts sent ahead to Ariminum, the tribunes' flight, the
  legions called from Gaul only as far as a sourced place); anything before the moment is `earlier`.
  Weather: no ancient statement of that night's or day's weather was found except in Lucan's poem.
  A weather picture is allowed only if a usable claim gives kind, time and place; if none does,
  there is none, and you say so in the report. Do not draw a poet's flood as weather.
- Reconstructions and gesture notes may state only what a usable claim in
  research/<id>/dossier.json supports (`python3 research/civil_war_49bc__common/show.py <id>`
  lists claims; VERIFIED ones and LOW SOURCED ones are usable). Disputed figures and accounts stay
  attributed on the paper as in the transcript. Beats obey fog of war: nothing from the gate, no
  outcome, nothing dated after the decision moment.
- `places` for gestures are gazetteer points: use the coordinates in spec.py,
  research/civil_war_49bc__common/gazetteer.md, research/<id>/gazetteer.md and
  src/components/skins/WWIIPlottingRoom/basemaps/italia.ts; look up anything else with
  `npm run -s gaz -- find ITALIA "<modern name>"` if that area is built (check the OSM type) and record it in
  research/<id>/gazetteer.md. A place the sources give only loosely ("in Apulia", "beyond the Alps",
  the river bank) is not a point: use the plotted ZONE feature, or leave the gesture out.
- The briefing text is generated: public/corpus/<id>.json is written by
  `python3 research/civil_war_49bc__common/build.py <id>` from research/<id>/spec.py (it keeps
  beats and exhibits when a transcript is unchanged). Do NOT edit transcripts, features or the gate.
  To update the `editorialNote` (skill step 5), edit it in spec.py, run build.py, then
  `npm run stage -- <id>` again. The note must stay at or under 450 words after you add the
  exhibits, map-layer and reconstruction sentences (shorten other sentences if needed, without
  dropping any disclosure .claude/skills/research-battle/references/authoring.md lists), and must
  say: which images are archival and from where, which were made afterwards, what is reconstructed,
  how well any period map fits (hold-out errors), any non-commercial licence terms, and that roads,
  rivers and relief on the chart are modern open data.
- `npm run shoot -- <id> --rest` starts its own dev server; another agent may be shooting the other
  briefing at the same time, so if it fails on a port or a lock, wait a minute and retry. Look at the
  screenshots for the first and last sentence of every node and every sentence that shows an
  exhibit or a gesture. The theater ITALIA is new and the skin (wwii-plotting-room) is a
  placeholder drawn for a later era: if the chart itself looks wrong (labels colliding, a river or road
  missing or misnamed, a frame that hides the action, the coast wrong at Ravenna), say so in your report rather than patching the skin.
- Finish by running `python3 .claude/skills/research-battle/scripts/depth.py <id>` and put its
  table in your report with a reason for each MISSING, LOW and LOOK AT line (portraits, flag and
  archive images excepted where they have not arrived).
- Do not launch subagents. Do not touch the other side's files, src/, scripts/ or the manifest.

Finish with: `npm run stage -- <id>`, `npm run validate:corpus && npm run typecheck` passing, and a
short report (exhibits archival/reconstructed with dates and licences, any afterTheFact images,
sentences you could not stage well, sentences waiting for an archive image, anything you cut and
why, anything wrong with the chart).
