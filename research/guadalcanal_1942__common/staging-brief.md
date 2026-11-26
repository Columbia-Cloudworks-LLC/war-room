# Staging brief (Guadalcanal 1942 briefings)

You are staging both sides of ONE battle for the War Room project (repo root:
/home/viralarchitect/projects/war-room). Read, in this order:
1. CLAUDE.md (project rules: sourcing, fog of war, data/presentation split).
2. .claude/skills/stage-briefing/SKILL.md and .claude/skills/stage-briefing/references/agent-prompts.md
   and follow the skill end to end for each side (Allied first, then Japanese).
3. research/guadalcanal_1942__common/gazetteer.md (sourced coordinates for `places`).

How this run differs from the skill text:
- You do the archive search yourself (step 2 of the skill) instead of launching a subagent. Do it once
  for the battle: images go in public/exhibits/<battleId>/; each side keeps its own
  research/<briefingId>/exhibits.json and its own dossier claims for the catalogue records. Before
  searching, look in public/exhibits/guadalcanal_*_1942/ and tenaru_1942/, edsons_ridge_1942/ and the
  other Guadalcanal dossiers' exhibits.json: reuse what fits by copying the file into your battle's
  folder and copying the catalogue claim (python3 research/guadalcanal_1942__common/copyclaim.py
  <fromBriefingId> <toBriefingId> <claimId>...).
  Good free archives here: U.S. National Archives catalog (catalog.archives.gov, public domain),
  Naval History and Heritage Command photo pages as mirrored on HyperWar (ibiblio.org/hyperwar) and
  Wikimedia Commons (public-domain U.S. government photographs: cite the Commons file page and quote
  its description/source lines), Library of Congress (cite the ?fo=json URL), Australian War
  Memorial (public-domain items), the U.S. Army/Marine official histories' maps on HyperWar
  (U.S. government works, public domain; NOTE they were drawn after the battle, so they are hindsight:
  do not use them as period maps or underlays). A photograph only the enemy could have taken is not
  the speaker's material. Japanese-side photographs are scarce: lean on reconstructions (NOTE, TABLE,
  DIAGRAM) there. history.navy.mil and usmcu.edu block scripts: do not work around blocks, never
  spoof a browser user agent.
- A georeferenced period map is optional. Only attempt one if you find a pre-battle chart or map with
  an open licence and at least 8 identifiable control points; otherwise skip underlays.
- New catalogue claims you add to a dossier are topic SETTING, risk LOW, status SOURCED, with a
  verbatim quote from the catalogue page; run `npm run check:sources -- <briefingId>` afterwards and
  fix or drop anything it reports MISSING.
- The briefing text is generated: public/corpus/<id>.json is written by
  `python3 research/guadalcanal_1942__common/build.py <id>` from research/<id>/spec.py (which keeps
  beats and exhibits when a transcript is unchanged). Do NOT edit transcripts, features or the gate.
  To update the `editorialNote` (skill step 5), edit it in research/<id>/spec.py, run build.py, then
  `npm run stage -- <id>` again.
- Reconstructions and gesture notes may state only what a usable claim in research/<id>/dossier.json
  supports; research/<id>/claims-used.json lists the claims the transcript already rests on, which
  are all usable. Beats obey fog of war: nothing from the decision gate, no outcome.
- `npm run shoot` starts its own dev server; other agents may be shooting other battles at the same
  time, so if it fails on a port or a lock, wait a minute and retry. Look at the screenshots for at
  least the first and last sentence of every node and every sentence that shows an exhibit.
- Do not launch subagents. Do not touch other battles' files except to read or copy from them.

Finish with: `npm run stage -- <id>` for both sides, `npm run validate:corpus && npm run typecheck`
passing, and a short report (per side: exhibits archival/reconstructed with dates and licences, any
afterTheFact images, sentences you could not stage well, anything you cut and why).
