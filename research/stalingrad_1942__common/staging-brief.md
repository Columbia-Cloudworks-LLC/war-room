# Staging brief (Stalingrad campaign briefings, 1942-43)

You are staging ONE briefing for the War Room project (repo root:
/home/viralarchitect/projects/war-room). Read, in this order:
1. CLAUDE.md (project rules: sourcing, fog of war, data/presentation split).
2. .claude/skills/stage-briefing/SKILL.md and .claude/skills/stage-briefing/references/agent-prompts.md
   and follow the skill end to end for your briefing.
3. research/<id>/spec.py (the briefing as authored: transcripts sentence by sentence, features, the
   claims each element rests on) and research/<id>/claims-used.json.

How this run differs from the skill text:
- You do the archive search yourself (step 2 of the skill) instead of launching a subagent. PORTRAITS AND
  THE FLAG ARE NOT YOUR JOB: one portrait agent serves all seven briefings and writes
  research/<id>/portraits.json; `npm run stage` merges that file whenever it exists, so do not create,
  edit or delete it, and do not report missing portraits as a fault. A map agent may deliver a
  georeferenced period map for the STALINGRAD theater into research/<id>/exhibits.json: append to that
  file with a script that re-reads it, never rewrite it from a copy. Images go
  in public/exhibits/<battleId>/; research/<id>/exhibits.json lists them; each needs a dossier claim
  quoting its catalogue record. Good free archives here: Bundesarchiv pictures on Wikimedia Commons
  (CC-BY-SA 3.0 DE: cite the Commons file page, quote its description/source/licence lines, credit as
  the licence requires), U.S. National Archives (catalog.archives.gov, public domain, including
  captured German records and photographs), Library of Congress (cite the ?fo=json URL), Imperial War
  Museums (public domain or its non-commercial licence: usable since the owner's decision of November 2026, stated exactly), the
  Polish National Digital Archives (NAC, public-domain items), the Nuremberg trial document scans at
  Harvard (nuremberg.law.harvard.edu) and the Avalon Project; for the Soviet side the Russian Ministry of Defence's and the Volgograd museum's
  published documents only where an open licence is stated (most Soviet wartime photographs on Commons carry
  licence notes that do not hold everywhere: use only files Commons marks public domain or CC with a stated
  basis, and quote that basis); RIA Novosti archive images on Commons are CC BY-SA 3.0 (credit as required);
  West Point atlas maps and the maps in
  the U.S. Army studies (Ziemke & Bauer, DA Pam 20-261a: U.S. government works, public domain; NOTE
  they were drawn after the event, so they are hindsight: mark them afterTheFact and never use them
  as period maps, underlays or as something the speaker shows). Period German situation maps
  ("Lage Ost") exist in NARA and on Commons: a map dated on or before the decision moment may be shown;
  one dated later may not. A photograph taken after the decision moment, or one only the enemy could
  have taken, is not the speaker's material. Portraits of the advisers dated before the moment are
  welcome. Where no archive holds what a sentence needs, use reconstructions (NOTE, TABLE, DIAGRAM)
  built from usable claims. Never spoof a browser user agent or work around a site that blocks
  automated access. Nothing AI-generated.
- This material is the Nazi high command, the Wehrmacht's 6th Army, or Stalin's Stavka. Stage it as a sober
  documentary would: documents, maps, tables, portraits, places. No propaganda imagery used for effect (German or
  Soviet), nothing that glorifies, and no photographs of the dead, of prisoners' columns or of the surrender (they
  are outcomes: rule 3).
- The papers on the table are this run's strength: the dossiers hold orders, directives, radio messages with send
  and receipt times, returns of strength, rations and tonnage, the terms of an ultimatum, war-diary entries. Build a
  NOTE or TABLE for each paper an advisor reads from, in the source's own words (translate German or Russian
  faithfully and say in the caption that it is a translation), one fact per line. Messages that travelled are
  SIGNALs with sender and receiver; forces that moved are MOVEs through their sourced places; anything before the
  moment is `earlier`. Weather and ground spoken of get a weather picture (rule 5).
- A georeferenced period map is optional at the SOUTHERN_RUSSIA and DON_VOLGA scales, and worth one honest attempt
  on the STALINGRAD theater if the task message asks you for it. Only attempt one if you find a
  dated pre-decision map with an open licence and at least 8 identifiable control points; otherwise
  skip underlays.
- New catalogue claims you add to the dossier are topic SETTING, risk LOW, status SOURCED, with a
  verbatim quote from the catalogue page; run `npm run check:sources -- <id>` afterwards and fix or
  drop anything it reports MISSING for your new claims (older entries in that log are not yours).
- The briefing text is generated: public/corpus/<id>.json is written by
  `python3 research/stalingrad_1942__common/build.py <id>` from research/<id>/spec.py (which keeps
  beats and exhibits when a transcript is unchanged). Do NOT edit transcripts, features or the gate.
  To update the `editorialNote` (skill step 5), edit it in research/<id>/spec.py, run build.py, then
  `npm run stage -- <id>` again.
- Reconstructions and gesture notes may state only what a usable claim in research/<id>/dossier.json
  supports; research/<id>/claims-used.json lists the claims the transcript already rests on, which
  are all usable. Beats obey fog of war: nothing from the decision gate, no outcome, nothing dated
  after the decision moment in research/<id>/scope.md.
- `places` for gestures must be gazetteer points: use the coordinates already in spec.py and in the
  theater's basemap file (src/components/skins/WWIIPlottingRoom/basemaps/southernRussia.ts, donVolga.ts or
  stalingrad.ts, each entry carries its OSM id) and research/<id>/gazetteer.md; look up anything else with
  `npm run -s gaz -- find STALINGRAD|DON_VOLGA "<Russian or Latin name>"` (check the OSM type) and record it in
  research/<id>/gazetteer.md. SOUTHERN_RUSSIA has no local gazetteer: use the dossier's coordinates.
- `npm run shoot` starts its own dev server; other agents may be shooting other briefings at the
  same time, so if it fails on a port or a lock, wait a minute and retry. Look at the screenshots for
  at least the first and last sentence of every node and every sentence that shows an exhibit. The
  three theaters (SOUTHERN_RUSSIA, DON_VOLGA, STALINGRAD) are new: if the chart itself looks wrong (labels colliding, rivers missing, a frame
  that hides the action), say so in your report rather than patching the skin.
- The editorialNote must stay at or under 450 words after you add the exhibits, map-layer, weather-outline and
  modern-open-data sentences: shorten other sentences of it if needed, without dropping any disclosure
  authoring.md lists. For the STALINGRAD theater the note must say: rivers and railways are modern courses of 1942
  features; the Volga above the Tractor Factory and the Don below Kalach are drawn as centre lines through modern
  reservoirs, whose drowned valleys have no contours; the railways west of Marinovka follow post-1952 routes; no
  roads are drawn. For DON_VOLGA and SOUTHERN_RUSSIA: rivers are modern Natural Earth courses running through
  modern reservoirs as centre lines.
- Finish by running `python3 .claude/skills/research-battle/scripts/depth.py <id>` and put its table in your report
  with a reason for each MISSING, LOW and LOOK AT line (portraits and flag excepted).
- Do not launch subagents. Do not touch another briefing's files, src/, scripts/ or the manifest.

Finish with: `npm run stage -- <id>`, `npm run validate:corpus && npm run typecheck` passing, and a
short report (exhibits archival/reconstructed with dates and licences, any afterTheFact images,
sentences you could not stage well, anything you cut and why, anything wrong with the chart).
