# Works brief: the trench-warfare detail pass (Verdun, November 2026)

The owner's instruction: "do a detail pass on all of our Verdun scenarios and replays. Trench
warfare needs to be shown as such on the map in the briefing and in the replays. Be unreasonably
ambitious with the details." His choices: trench traces from period maps where a sheet exists,
reconstructed along sourced places where none does; new research and new text are welcome.

You are doing that pass for ONE briefing. The engine is built; you write data. Everything you add
obeys the project's sourcing policy (CLAUDE.md, "Research and sourcing"): every fact rests on a
dossier claim; what cannot be sourced is cut, not hedged; nothing invented.

## What exists now

- The three Verdun briefings are built from `research/<id>/spec.py` by
  `python3 research/verdun_1916__common/build.py <id>`, then `npm run stage -- <id>` merges
  `staging.json` (beats, reconstructions, weather), `exhibits.json` (archival) and `replay.json`.
  West bank's `replay.json` is written by `replay_build.py`: edit that, run it, never the JSON.
- A works scout has added claims to your dossier: the ids are in
  `research/<id>/works-new-claims.txt` (all start SOURCED and HIGH; `python3
  research/verdun_1916__common/show.py` prints claims). The scout's own notes on what could not
  be sourced are in `scouts/w1-works.json` under `notFound`: respect them.
- Period maps on disk and what each shows: `research/verdun_1916__common/works/maps.md`.
  Traces taken from georeferenced sheets, when there are any for your ground, are in
  `research/verdun_1916__common/works/traces/` (see its README): those are your SURVEYED paths.

## The data you can now write (read the types, they are the contract)

`src/types/briefing.ts`: `WORK_KINDS`, `Fieldwork`, `MapFeature.work`, `ReplayWork`, the BOMBARD,
WRECK and DIG events, `into`, the new weapons, `ReplayScene.conditions`.
`research/replay__common/author-brief.md`, section "Trench warfare": how the replay uses them.

On the briefing's chart a work is a map feature: `kind: "WORKS"` with
`work: { kind, state?, basis, tracedFrom? }`, a `path` (TRENCH, COMMUNICATION, WIRE; DUGOUTS may
take either) or a `position` (STRONGPOINT, BATTERY, FORT, POST; with `radiusKm` for CRATERS and
RUINS), `label`, `allegiance`, `confidence`, `overlays`, `claims`. In `spec.py` it goes in
`features` like any other.

## The briefing (fog of war holds)

1. **Works on the chart.** Replace the bare FRONT lines and add the works the room knew of at the
   decision moment, from AT_THE_TIME claims only:
   - their own positions line by line (first, second, intermediate, the forts), each in the state
     the staff believed it to be in (UNFINISHED where they knew it was only traced; BATTERED or
     LEVELLED where reports said the bombardment had done that), wire, approach trenches, dugouts,
     strongpoints and works by the names the source uses, command posts, batteries, forts;
   - the enemy's works only as far as they were known, at an honest `confidence`
     (SUSPECTED is drawn fainter and broken);
   - shell-torn ground (CRATERS) and destroyed villages or woods (RUINS) where a report in the
     room's hands said so.
   Hindsight about works (what the enemy later found, what was true but unknown) belongs in the
   gate: `groundTruth`, a `correction` on a WORKS plot, or an `unplotted` work.
   There is an overlay for this, `FIELD_WORKS` (shown on the chart as "Field works"): a node about
   the positions takes it, and works that should show only there carry it.
   Keep the existing plots that are not superseded; give works `overlays` so each report shows the
   ones it talks about and the chart is never a thicket (a work with `overlays: []` shows always:
   use that for the line itself, not for every strongpoint).
2. **What the advisors say.** The reports are near their word limit (130 to 190 words, one
   showable thing a sentence). You may reword sentences, and you may add ONE node (the corpus
   standard allows six) on the state of the positions, spoken by the advisor who would have
   reported it, reachable by a keyword anchor from at least one existing node and leading back.
   Every sentence rests on named AT_THE_TIME claims. Write as that staff spoke: the period's own
   terms (first position, intermediate line, boyau, ouvrage, Stollen only where a source uses it).
   Speech rules: times as HH:MM, no "Company A" forms (`validate:corpus` flags hazards).
3. **Staging.** Every sentence still gets exactly one beat (`npm run stage -- <id> --sentences`
   lists them). New and changed sentences: focus the work spoken of, TRACE along a trench, SPAN a
   no-man's-land, POINT at a strongpoint, lay a period trench map under the plots where one is
   georeferenced (`underlay`), show an archive photograph of that kind of ground where the map
   scout found one dated not after the decision (later ones need `afterTheFact`), and add
   RECONSTRUCTION papers (a TABLE of the positions and their state, a NOTE of a report) in the
   source's words. Follow the `stage-briefing` skill for exhibits and their catalogue claims.
4. **The editorial note** gains two or three sentences: which works are traced from which sheet,
   which are reconstructed along named places, and that the teeth, holes and wire are symbols.

## The replay (hindsight is welcome)

Rework the replay so that it is trench warfare, shot by shot, wherever a claim carries it:
works with their states at the opening; forces in their trenches, shell holes and forts
(`into`); the bombardments as BOMBARD (weight, calibre, where, how long, creeping or standing)
with WRECK for what they did to named works; assaults out of trenches at the CHARGE; Minenwerfer,
flamethrowers, grenades, gas where and when a source puts them; DIG for lines dug in the night;
snow, rain, fog and mud per scene; craters and ruins that accumulate so the last scene's ground
looks like the sources' description of it. Add shots where the new claims give a story worth
telling (the replay brief's limits on length still hold: 14 to 28 shots, so trade weaker shots
for stronger). Keep `text` plain; doubt goes in `caveat`.

Do not show what no claim supports. The scouts were explicit about gaps (for instance: no source
puts Stollen on the west bank before 6 March; flamethrowers on 20 March rest on one secondary
source). A gap stays a gap.

## Order of work, and where you stop

**Pass 1 (now):**
1. Read the new claims; decide what goes where. Split or narrow a claim with
   `python3 research/verdun_1916__common/addclaim.py` rather than stretch one.
2. Edit `spec.py`, `staging.json`, `replay.json` (or `replay_build.py`).
3. `python3 research/verdun_1916__common/build.py <id> --draft` until it reports no problems
   other than unverified claims; it writes `verify-needed.json`. Add to that list the claim ids
   your `replay.json` and `staging.json` rest on that are still SOURCED and HIGH (the stage
   script refuses them). Then `python3 research/verdun_1916__common/mkverify.py <id>` to write
   the verification batches under `research/<id>/verify/`.
4. STOP and report: the batch files written, the claim count, what you changed, what you chose
   not to show and why. Do not run verifiers yourself and do not mark claims VERIFIED.

**Pass 2a (when you are told the votes are applied and the traces are on disk):**
- Read `verify/summary.md` and `verify/rewrites.md`, and re-read any claim you use whose text was narrowed
  (you will be told which). A CUT claim's content comes out; a narrowed one is used as now worded.
- Replace every provisional path in `works-todo.md` with its traced one. Read
  `research/verdun_1916__common/works/traces/README.md`, then the trace files: each line has an `id`, what
  it `means`, and a `path`. Copy the path (thin it to a point every 150 m or so if it is long; never move
  a point), set `basis: "SURVEYED"` and `tracedFrom` to the sheet's `tracedFrom` string. A work you build
  from several printed bars keeps their gaps (one work per bar, or one path only where the sheet's line is
  continuous). Where the sheet prints a named work as a position, use that position.
- The sheets are a German compilation of 1936: hindsight. In the REPLAY and in the gate (ground truth,
  corrections, unplotted) a traced line rests on its own claim: bring it into your dossier with
  `python3 research/verdun_1916__common/works/importclaims.py <briefingId> <sheet> --list`, then the same
  with the indexes you need (the claims saying what the sheet is and what its legend and colours mean, and
  the claim covering each line you draw); it prints the new claim ids. If a line you draw has no claim of
  its own in that file, write one yourself with the same evidence (addclaim.py from the nearest imported
  claim), naming the trace id and three or four places the line passes as the trace file gives them. On the BRIEFING CHART before the gate a
  work may be SURVEYED only if AT_THE_TIME claims of yours already say the room knew a line ran by those
  places: then it keeps those claims, takes the traced path, and names the sheet in `tracedFrom` (the
  editorial note says the trace is from a later German sheet). A line the room is not sourced as knowing
  is not on the briefing chart, however well the sheet draws it.
- What the sheets do not explain stays undrawn (the tracers left unexplained symbols untraced; do not
  reinterpret them). A red line with no legend entry is French only by the volume's colour convention:
  the imported claim says so, and so does your `caveat` or note where it matters.
- Run `build.py --draft` again, add the replay's and staging's still-SOURCED claim ids to
  `verify-needed.json`, and `mkverify.py` to write the batches for the trace claims. STOP and report the
  batch files (their verifiers must open the sheet image).

**Pass 2b (when you are told those votes are applied):**
5. A trace claim that was CUT takes its work with it (back to RECONSTRUCTED along sourced places, or out).
6. Build, `npm run stage -- <id>`, `npm run typecheck`, `npm run validate:corpus`,
   `npm run -s check:sources -- <id>` for the new claims.
7. Look at it: `npm run shoot -- <id>` (read `research/<id>/.shots/index.md` and the contact
   sheets; fix flags: colliding lettering, plots under the tray) and
   `npm run shoot:replay -- <id> --live 2` (open the PNGs: is it trench warfare? are men in
   their works? does each bombardment fall where the source says?). Iterate.
8. Update the briefing's `report.md` (a dated section for this pass, with the depth table from
   `python3 .claude/skills/research-battle/scripts/depth.py <id>`).
9. Report: what the chart and the replay now show, every judgement call, everything left out for
   want of a source, and anything in the engine that held you back.

Edit only your briefing's own files under `research/<id>/` and what the build and stage scripts
write. Do not touch `src/`, other briefings, or the shared briefs. Do not launch subagents.
