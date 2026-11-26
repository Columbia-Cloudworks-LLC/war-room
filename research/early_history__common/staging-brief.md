# Staging brief (the three early battles)

You are staging ONE briefing for the War Room project (repo root:
/home/viralarchitect/projects/war-room). Read, in this order:
1. CLAUDE.md (project rules: sourcing, fog of war, data/presentation split).
2. research/early_history__common/author-brief.md, section "Three kinds of statement": these are
   the project's first TIER_4_SPECULATIVE briefings, in which sentences and elements are marked as
   recorded, a scholar's reading (SCHOLAR) or the project's inference (PROJECT).
3. .claude/skills/stage-briefing/SKILL.md, and follow it end to end for your briefing, with the
   differences below.
4. research/<id>/spec.py (the briefing as authored: transcripts sentence by sentence with their
   marks, features, the claims and `basis` each element rests on), research/<id>/claims-used.json,
   research/<id>/scope.md and research/<id>/gazetteer.md.

How this run differs from the skill text:
- ARCHIVE SEARCH, PORTRAITS AND THE EMBLEM ARE NOT YOUR JOB. One agent per briefing delivers
  ARCHIVAL exhibits into research/<id>/exhibits.json (images in public/exhibits/<battleId>/) and
  writes research/<id>/portraits.json. It may still be running when you start: read exhibits.json
  when you begin and again before your final merge, and use what is there. Append to exhibits.json
  or the dossier only with a script that re-reads the file; never create, edit or delete
  portraits.json, and do not report a missing portrait or emblem as a fault. There are NO period
  maps for these battles: no `underlay` anywhere.
- Archive images here are objects and places, not photographs of the event (see
  research/early_history__common/archive-brief.md, point 1). Before the gate an image may show the
  record itself as an object, the ground, or the kind of people and gear, never the outcome: no
  dead, no wounds, no victory scene, no spoil. Open every image (Read tool) and decide for
  yourself; where the archive agent marked one "debrief only", do not use it before the gate (a
  beat is always before the gate, so such an image is simply not used; list it in your report).
- **Papers on the table, honestly labelled.** Nobody in these rooms held a paper we can
  reconstruct, so a NOTE, TABLE or DIAGRAM here is one of two things, and its caption says which:
  (a) "What the text says": the wording of the ancient text for the passage being spoken, line by
  line, in the named translator's words (the officers' speech and the king's oath in Breasted's
  translation; Ningirsu's claim, the dream and the boundary ruling in the Cuneiform Digital Library
  translation), with restored words named as restorations; or (b) "What this rests on": for a
  sentence marked SCHOLAR or PROJECT, the reading or the finds it rests on, each line attributed
  ("Nelson, 1913: …"; "Inselmann and others, 2024: …"; "Found at Weltzin 28: …"), from the claims
  in that node's `basis`. Kind (b) is modern evidence shown beside a reconstruction: say so in the
  caption ("Modern evidence for what is said here; nobody at the time held this"). A paper of kind
  (b) may carry HINDSIGHT claims from the node's `basis`, but never anything about the outcome:
  not the dead, their number, their wounds, who fled, who won, the spoil, the siege, the oaths
  sworn afterwards, or what later rulers did. If a basis claim mixes ground or gear with outcome,
  use only the part about ground or gear. Every line rests on a usable claim
  (`python3 research/early_history__common/show.py <id>` lists claims; VERIFIED ones and LOW
  SOURCED ones are usable), in the source's own words where possible.
- Gestures point at plotted features or gazetteer points only (research/<id>/gazetteer.md, the
  coordinates in spec.py, the theater's basemap file under
  src/components/skins/WWIIPlottingRoom/basemaps/; `npm run -s gaz -- find <THEATER_ID> "<name>"`
  works for CARMEL_RIDGE and TOLLENSE_VALLEY; SUMER has no local gazetteer). Many plots are
  readings or inferences with honest radii: point at the feature, never at a spot inside a zone. A
  MOVE needs sourced ends: the march from Gaza to Yehem has recorded dates and ends (Gaza is off
  the frame: the skin widens the view); nothing in the Lagash or Tollense record gives a movement
  with two sourced ends before the moment, so expect none there. A SIGNAL needs a sourced
  receiving place. Do not invent either to reach the usual gesture counts: these records are thin
  and the report says so.
- Weather: only where a usable claim gives it for the moment. A season that is a scholar's
  inference (Breasted's dry season) may be a SEASONAL picture only if a transcript sentence speaks
  of it. None of the three records an observed weather at the moment; if no sentence speaks of
  weather there is no picture, and you say so in the report.
- The briefing text is generated: public/corpus/<id>.json is written by
  `python3 research/early_history__common/build.py <id>` from research/<id>/spec.py (it keeps beats
  and exhibits when a transcript is unchanged). Do NOT edit transcripts, marks, features or the
  gate. To update the `editorialNote` (skill step 5), edit it in spec.py, run build.py, then
  `npm run stage -- <id>` again. The note must stay at or under 480 words after you add the
  sentences on exhibits and papers (shorten other sentences if needed, without dropping any
  disclosure the author brief lists), and must say: which images are archival and from where, that
  they are objects and places photographed in modern times and what each is; that the papers in
  the tray are either a translation's wording or modern evidence, drawn by the project; any
  non-commercial licence terms; and that coast, relief and river channels on the chart are modern
  open data.
- `npm run shoot -- <id> --rest` starts its own dev server; other agents may be shooting at the
  same time, so if it fails on a port or a lock, wait a minute and retry. Look at the screenshots
  for the first and last sentence of every node and every sentence that shows an exhibit or a
  gesture. Check in particular what is new in this run and report anything wrong rather than
  patching the skin: sentences marked as readings or inferences are underlined in the transcript
  (dotted for a scholar's reading, dashed for the project's) with a legend under the sources; an
  advisor who is an unnamed role says so under the name; the three theaters are new (labels
  colliding, a frame that hides the action, plots crowded at the closest zoom, an empty-looking
  sheet); the skin (wwii-plotting-room) is a placeholder drawn for a later era.
- Finish by running `python3 .claude/skills/research-battle/scripts/depth.py <id>` and put its
  table in your report with a reason for each MISSING, LOW and LOOK AT line (portraits, emblem and
  archive images excepted where they have not arrived; period maps, movements and weather are
  expected to be absent and the reason is the record).
- Do not launch subagents. Do not touch another briefing's files, src/, scripts/ or the manifest.

Finish with: `npm run stage -- <id>`, `npm run validate:corpus && npm run typecheck` passing (a
missing emblem or a `sides` error is the orchestrator's: report it), and a short report (papers by
kind (a) and (b), archival exhibits used with dates and licences, images not used and why,
sentences you could not stage well, anything you cut and why, anything wrong with the chart or
with how the marks show).
