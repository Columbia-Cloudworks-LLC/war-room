# Staging brief (Yehuling, 1211)

You are staging ONE briefing for the War Room project (repo root:
/home/viralarchitect/projects/war-room). Read, in this order:
1. CLAUDE.md (project rules: sourcing, fog of war, data/presentation split).
2. .claude/skills/stage-briefing/SKILL.md and follow it end to end for your briefing, with the
   differences below.
3. research/<id>/spec.py (the briefing as authored: transcripts sentence by sentence, features, the
   claims each element rests on), research/<id>/claims-used.json and research/<id>/scope.md.

How this run differs from the skill text:
- ARCHIVE SEARCH, MAPS, PORTRAITS AND THE FLAG ARE NOT YOUR JOB. Archive agents delivered ARCHIVAL
  exhibits into research/yehuling_1211__mongol/exhibits.json (images in public/exhibits/yehuling_1211/;
  a georeferenced later map may still arrive there: read the file when you begin and again before
  your final merge). The Jin side copies the exhibits it uses into its own exhibits.json and the
  catalogue claims (ids `x_...`) into its own dossier with
  `python3 research/yehuling_1211__common/copyclaim.py` (read the script's header), the image files
  staying where they are. Portraits and flags are in research/<id>/portraits.json already. Append to
  exhibits.json or the dossier only with a script that re-reads the file; never create, edit or
  delete portraits.json, and do not report a missing generated portrait as a fault.
- Fog of war for exhibits: nothing was photographed or drawn at the time. Every archival image is a
  museum object as catalogued (a Jin seal, a helmet labelled only "Mongol Empire": neutral objects
  of the two worlds, never "what this army carried"), a later view of ground (afterTheFact, the
  caption saying what is later and where it is: the trench photograph is far to the north-east of
  this chart), or a later map (captioned with its true date every time it shows, as a map made
  centuries after 1211, for the lie of the land and the old names). No picture imagining the battle
  or a person. Open every image you use (Read tool).
- The papers on the table are this run's strength, and the old texts are their own words. Build a
  NOTE or TABLE for each thing an advisor reads from or reports, one fact per line, in a plain
  English rendering of the claim's Chinese or Russian (never beyond the claim's text), the caption
  naming the work and saying when it was compiled (the Shengwu qinzheng lu, a Yuan text from a lost
  Mongol chronicle; the Yuan shi, 1370; the Jin shi, 1344; Rashid al-Din, about 1310, in the Russian
  translation; Zhou Boqi, a traveller of 1352). A paper before the gate carries nothing dated after
  the decision moment, and never the outcome. Where two texts differ (the year, the numbers, who
  commanded), two papers or one attributed line each, never a blend. Numbers stay attributed
  ("called 400,000" is the Yuan shi's phrase from the Mongol side).
- Gestures: forces that moved are MOVEs through their sourced places only (the Mongol march as far
  as its named places allow; the fallen towns in the order the text gives); a message that
  travelled is a SIGNAL only where both ends are sourced places (Ming'an from the Jin line to the
  Mongol line qualifies only as far as the two plotted zones); anything before the moment is
  `earlier`. A place the gazetteer marks LOOSE or DISPUTED is not a point: use the plotted ZONE
  feature, or leave the gesture out.
- WEATHER: no source gives the weather or the state of the ground for the day. There is no weather
  picture. Do not draw one from the season.
- Reconstructions and gesture notes may state only what a usable claim in
  research/<id>/dossier.json supports (`python3 research/yehuling_1211__common/show.py <id>` lists
  claims; VERIFIED ones and LOW SOURCED ones are usable). Beats obey fog of war: nothing from the
  gate, no outcome, nothing dated after the decision moment.
- `places` for gestures are gazetteer points: research/yehuling_1211__common/gazetteer.md,
  research/<id>/gazetteer.md, spec.py and the `places` of
  src/components/skins/WWIIPlottingRoom/basemaps/northChinaFrontier.ts. Anything else:
  `npm run -s gaz -- find NORTH_CHINA_FRONTIER "<Chinese name>"` (check the OSM type; a modern
  namesake is not the place of 1211) and record it in research/<id>/gazetteer.md.
- The briefing text is generated: public/corpus/<id>.json is written by
  `python3 research/yehuling_1211__common/build.py <id>` from research/<id>/spec.py (it keeps beats
  and exhibits when a transcript is unchanged). Do NOT edit transcripts, features or the gate. To
  update the `editorialNote` (skill step 5), edit it in spec.py, run build.py, then
  `npm run stage -- <id>` again. The note must be at or under 450 words after you add the
  exhibits, map-layer and reconstruction sentences (shorten other sentences if needed, without
  dropping any disclosure .claude/skills/research-battle/references/authoring.md lists), and must
  say: which images are archival and from where, which were made afterwards, what is
  reconstructed, how well any later map fits (hold-out error), that the portraits other than the
  Khan's are generated or absent, that the flags are modern unofficial designs, and that rivers and
  relief on the chart are modern open data with no roads drawn.
- `npm run shoot -- <id> --rest` starts its own dev server; another agent may be shooting the other
  briefing at the same time, so if it fails on a port or a lock, wait a minute and retry. Look at
  the screenshots for the first and last sentence of every node and every sentence that shows an
  exhibit or a gesture. The theater NORTH_CHINA_FRONTIER is new and the skin (wwii-plotting-room)
  is a placeholder drawn for a later era: if the chart itself looks wrong (labels colliding, a
  river misnamed or missing, a frame that hides the action, relief too dense or too thin at the
  node's zoom), say so in your report with the node and sentence rather than patching the skin.
- Finish by running `python3 .claude/skills/research-battle/scripts/depth.py <id>` and put its
  table in your report with a reason for each MISSING, LOW and LOOK AT line.
- Do not launch subagents. Do not touch the other side's files (except reading), src/, scripts/ or
  the manifest.

Finish with: `npm run stage -- <id>`, `npm run validate:corpus && npm run typecheck` (a failure
about `sides`, portraits-to-generate.md or places freshness is the orchestrator's: report it), and
a short report (exhibits archival/reconstructed with dates and licences, any afterTheFact images,
sentences you could not stage well, anything you cut and why, anything wrong with the chart).
