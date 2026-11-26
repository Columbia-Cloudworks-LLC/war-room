# Staging brief (Germany 1939 and 1941 briefings)

You are staging ONE briefing for the War Room project (repo root:
/home/viralarchitect/projects/war-room). Read, in this order:
1. CLAUDE.md (project rules: sourcing, fog of war, data/presentation split).
2. .claude/skills/stage-briefing/SKILL.md and .claude/skills/stage-briefing/references/agent-prompts.md
   and follow the skill end to end for your briefing.
3. research/<id>/spec.py (the briefing as authored: transcripts sentence by sentence, features, the
   claims each element rests on) and research/<id>/claims-used.json.

How this run differs from the skill text:
- You do the archive search yourself (step 2 of the skill) instead of launching a subagent. Images go
  in public/exhibits/<battleId>/; research/<id>/exhibits.json lists them; each needs a dossier claim
  quoting its catalogue record. Good free archives here: Bundesarchiv pictures on Wikimedia Commons
  (CC-BY-SA 3.0 DE: cite the Commons file page, quote its description/source/licence lines, credit as
  the licence requires), U.S. National Archives (catalog.archives.gov, public domain, including
  captured German records and photographs), Library of Congress (cite the ?fo=json URL), Imperial War
  Museums items marked public domain or IWM Non-Commercial is NOT enough (open licences only), the
  Polish National Digital Archives (NAC, public-domain items), the Nuremberg trial document scans at
  Harvard (nuremberg.law.harvard.edu) and the Avalon Project, West Point atlas maps and the maps in
  the U.S. Army studies (DA Pam 20-255, DA Pam 20-261a: U.S. government works, public domain; NOTE
  they were drawn after the event, so they are hindsight: mark them afterTheFact and never use them
  as period maps, underlays or as something the speaker shows). Period German situation maps
  ("Lage Ost") exist in NARA and on Commons: a map dated on or before the decision moment may be shown;
  one dated later may not. A photograph taken after the decision moment, or one only the enemy could
  have taken, is not the speaker's material. Portraits of the advisers dated before the moment are
  welcome. Where no archive holds what a sentence needs, use reconstructions (NOTE, TABLE, DIAGRAM)
  built from usable claims. Never spoof a browser user agent or work around a site that blocks
  automated access. Nothing AI-generated.
- This material is the Nazi high command. Stage it as a sober documentary would: documents, maps,
  tables, portraits. No propaganda imagery used for effect, and nothing that glorifies.
- A georeferenced period map is optional at this continental scale. Only attempt one if you find a
  dated pre-decision map with an open licence and at least 8 identifiable control points; otherwise
  skip underlays.
- New catalogue claims you add to the dossier are topic SETTING, risk LOW, status SOURCED, with a
  verbatim quote from the catalogue page; run `npm run check:sources -- <id>` afterwards and fix or
  drop anything it reports MISSING for your new claims (older entries in that log are not yours).
- The briefing text is generated: public/corpus/<id>.json is written by
  `python3 research/germany_1939_1941__common/build.py <id>` from research/<id>/spec.py (which keeps
  beats and exhibits when a transcript is unchanged). Do NOT edit transcripts, features or the gate.
  To update the `editorialNote` (skill step 5), edit it in research/<id>/spec.py, run build.py, then
  `npm run stage -- <id>` again.
- Reconstructions and gesture notes may state only what a usable claim in research/<id>/dossier.json
  supports; research/<id>/claims-used.json lists the claims the transcript already rests on, which
  are all usable. Beats obey fog of war: nothing from the decision gate, no outcome, nothing dated
  after the decision moment in research/<id>/scope.md.
- `places` for gestures must be gazetteer points: use the coordinates already in spec.py and in the
  theater's basemap file (src/components/skins/WWIIPlottingRoom/basemaps/centralEurope.ts or
  easternFront.ts, each entry carries its OSM id); look up anything else once via Nominatim with an
  honest User-Agent and record it in research/<id>/gazetteer.md.
- `npm run shoot` starts its own dev server; another agent may be shooting the other briefing at the
  same time, so if it fails on a port or a lock, wait a minute and retry. Look at the screenshots for
  at least the first and last sentence of every node and every sentence that shows an exhibit. These
  two theaters are new: if the chart itself looks wrong (labels colliding, rivers missing, a frame
  that hides the action), say so in your report rather than patching the skin.
- Do not launch subagents. Do not touch the other briefing's files.

Finish with: `npm run stage -- <id>`, `npm run validate:corpus && npm run typecheck` passing, and a
short report (exhibits archival/reconstructed with dates and licences, any afterTheFact images,
sentences you could not stage well, anything you cut and why, anything wrong with the chart).
