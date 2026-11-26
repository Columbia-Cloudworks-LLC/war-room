# Staging brief (Rorke's Drift briefings)

You are staging ONE briefing for the War Room project (repo root:
/home/viralarchitect/projects/war-room). Read, in this order:
1. CLAUDE.md (project rules: sourcing, fog of war, data/presentation split).
2. .claude/skills/stage-briefing/SKILL.md and follow it end to end for your briefing, with the
   differences below.
3. research/<id>/spec.py (the briefing as authored: transcripts sentence by sentence, features, the
   claims each element rests on), research/<id>/claims-used.json and research/<id>/scope.md.

How this run differs from the skill text:
- ARCHIVE SEARCH, PERIOD MAPS, PORTRAITS AND THE FLAG ARE NOT YOUR JOB. A photograph agent and a
  map agent deliver ARCHIVAL exhibits into research/rorkes_drift_1879__british/exhibits.json (images
  in public/exhibits/rorkes_drift_1879/), and a portrait agent writes research/<id>/portraits.json.
  They may still be running when you start: read exhibits.json when you begin and again before your
  final merge, and use what is there (the task message says how the Zulu side takes its share).
  Append to exhibits.json or the dossier only with a script that re-reads the file; never rewrite
  either from a copy, never create, edit or delete portraits.json, and do not report a missing
  portrait or flag as a fault. If an archival exhibit you want has not arrived, stage the sentence
  with a reconstruction or the chart and list the sentence in your report so it can be added later.
- Fog of war for exhibits: the decision moment is before any attack on the post. Almost every image
  of Rorke's Drift was made afterwards. A photograph or print made afterwards may show a place or
  people only, marked afterTheFact, and never the fight, the burnt hospital, ruins, graves, the dead
  or the later fort. Plans of the defences (Chard's, the Narrative's plates) are outcomes: not
  before the gate. Open every image you use (Read tool) and check it yourself.
- The papers on the table are this run's strength. Build a NOTE or TABLE for each paper or account
  an advisor reads from, in the source's own words, one fact per line: for the British, the note
  from the column, the return of the garrison line by line, Spalding's errand, Reynolds's own
  report of what was seen from the hill, the horsemen's words; for the Zulu, the king's address as
  each source records it (each version on its own paper, with who took it down in the caption), the
  regiments with their ages and shields as Laband gives them, the stages of the march, Vumandaba's
  recorded words. The caption names the source and, for Zulu testimony, who recorded it and when.
  Messages that travelled are SIGNALs (sender and receiver only where both are sourced); forces
  that moved are MOVEs through their sourced places; anything before the moment is `earlier`.
  Weather or the state of the river gets a weather picture only if a usable claim gives it (rule 5);
  if none does, there is none, and you say so in the report.
- Reconstructions and gesture notes may state only what a usable claim in
  research/<id>/dossier.json supports (`python3 research/rorkes_drift_1879__common/show.py <id>`
  lists claims; VERIFIED ones and LOW SOURCED ones are usable). Disputed figures and accounts stay
  attributed on the paper as in the transcript. Beats obey fog of war: nothing from the gate, no
  outcome, nothing dated after the decision moment.
- `places` for gestures are gazetteer points: use the coordinates in spec.py,
  research/rorkes_drift_1879__common/gazetteer.md, research/<id>/gazetteer.md and
  src/components/skins/WWIIPlottingRoom/basemaps/zululandBorder.ts; look up anything else with
  `npm run -s gaz -- find ZULULAND_BORDER "<name>"` (check the OSM type) and record it in
  research/<id>/gazetteer.md. A place the sources give only loosely (the ponts, a crossing place,
  a bivouac valley) is not a point: use the plotted ZONE feature, or leave the gesture out.
- The briefing text is generated: public/corpus/<id>.json is written by
  `python3 research/rorkes_drift_1879__common/build.py <id>` from research/<id>/spec.py (it keeps
  beats and exhibits when a transcript is unchanged). Do NOT edit transcripts, features or the gate.
  To update the `editorialNote` (skill step 5), edit it in spec.py, run build.py, then
  `npm run stage -- <id>` again. The note must stay at or under 450 words after you add the
  exhibits, map-layer and reconstruction sentences (shorten other sentences if needed, without
  dropping any disclosure .claude/skills/research-battle/references/authoring.md lists), and must
  say: which images are archival and from where, which were made afterwards, what is reconstructed,
  how well any period map fits (hold-out errors), any non-commercial licence terms, and that roads,
  rivers and relief on the chart are modern open data.
- `npm run shoot -- <id> --rest` starts its own dev server; another agent may be shooting the other
  side at the same time, so if it fails on a port or a lock, wait a minute and retry. Look at the
  screenshots for the first and last sentence of every node and every sentence that shows an
  exhibit or a gesture. The theater ZULULAND_BORDER is new and the skin (wwii-plotting-room) is a
  placeholder drawn for a later era: if the chart itself looks wrong (labels colliding, the river
  missing, a frame that hides the action, the post, hill and drift crowded together at the closest
  zoom), say so in your report rather than patching the skin.
- Finish by running `python3 .claude/skills/research-battle/scripts/depth.py <id>` and put its
  table in your report with a reason for each MISSING, LOW and LOOK AT line (portraits, flag and
  archive images excepted where they have not arrived).
- Do not launch subagents. Do not touch the other side's files, src/, scripts/ or the manifest.

Finish with: `npm run stage -- <id>`, `npm run validate:corpus && npm run typecheck` passing, and a
short report (exhibits archival/reconstructed with dates and licences, any afterTheFact images,
sentences you could not stage well, sentences waiting for an archive image, anything you cut and
why, anything wrong with the chart).
