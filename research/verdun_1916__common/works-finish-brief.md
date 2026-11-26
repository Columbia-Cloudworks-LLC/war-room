# Finishing brief: the last pass of the Verdun works pass (pass 2b)

You are finishing the trench-warfare detail pass for ONE Verdun briefing. An earlier author wrote
the data and stopped before the final build; all the claims it rests on are now VERIFIED. You
build it, look at it on screen, fix what is wrong, and report. You did not write it, so read first.

## Read, in this order
1. `CLAUDE.md` (the project's rules; the sections on research and sourcing, staging, replay, and
   "Trench warfare is drawn as such").
2. `research/verdun_1916__common/works-brief.md` (what the pass is for; you are at "Pass 2b").
3. `research/replay__common/author-brief.md`, the section "Trench warfare", above all the bullet
   "Nobody stands about in the open": the owner's own instruction, and the thing he will look for.
4. `src/types/briefing.ts`: `Fieldwork`, `ReplayWork`, the replay events.
5. Your briefing's folder `research/<id>/`: `works-todo.md` (the state the author left: every
   work, its trace, its claim, the fallback), `spec.py`, `staging.json`, the replay generator if
   there is one (`make_replay.py` or `replay_build.py`: then edit it and never `replay.json`), and
   the trace helper beside them.
6. `research/verdun_1916__common/works/traces/README.md` for what the traced sheets are and their
   caveats.

## Do
1. `python3 research/verdun_1916__common/build.py <id>` (no `--draft` now), run the replay
   generator if there is one, `npm run stage -- <id>`, `npm run typecheck`,
   `npm run validate:corpus`, `npm run -s check:sources -- <id>`. Fix what they report in the
   author's files. A claim that is CUT or refused takes its content out; never mark a claim
   yourself and never edit `dossier.json` statuses.
2. Look at the briefing: `npm run shoot -- <id>`; read `research/<id>/.shots/index.md`, open the
   contact sheets (Read tool) and fix flags: colliding or hidden lettering, plots under the tray,
   a chart that is a thicket (give works overlays, shorten labels, drop the least important bar,
   never move a traced point), a beat that shows nothing new.
3. Look at the replay, every shot: `npm run shoot:replay -- <id> --u 0.5,1 --live 2` and open the
   PNGs in `research/<id>/.shots/replay/`. For each shot ask:
   - Is every force that holds ground IN a work (its men along the trench, or in the shell holes,
     fort or ruins), with nobody parked in ranks or a column on open ground near the front?
   - Does each attack start from the attackers' own trench and end in the work it took?
   - Do guns stand at battery positions behind the line and fire at what the text says?
   - Does each bombardment fall where the source puts it, and does the ground stay torn?
   - Can you read it: are forces and works lettered without collisions, is the frame close enough
     to see the trenches (a `frame` with a smaller `spanKm` where it is not)?
   - Is anything drawn that no claim supports? Take it out.
   Fix in the generator or `replay.json`, re-stage, re-shoot the shots you changed
   (`--shot 3,7`), and look again. Iterate until it reads as trench warfare.
4. `python3 .claude/skills/research-battle/scripts/depth.py <id>`; add a dated section for this
   pass to `research/<id>/report.md` with that table, what the chart and replay now show, the
   judgement calls (the author's are in `works-todo.md` and in the notes below your task), and
   what was left out for want of a source.
5. Run `npm run typecheck` and `npm run validate:corpus` once more at the end.

## Rules that bind you
- Every fact rests on a VERIFIED or LOW claim in the dossier; nothing invented; a gap stays a gap.
- Before the gate only AT_THE_TIME claims; the traced German sheets are hindsight (their geometry
  may be used for a line the room is sourced as knowing; their claims only in the gate and replay).
- `basis: "SURVEYED"` only for a path copied from a trace file, with its `tracedFrom`.
- Edit only `research/<id>/` and what the build and stage scripts write. Do not touch `src/`, the
  shared briefs or other briefings. If the engine draws something wrong, do not work round it in
  the data: describe it precisely in your report (shot, what you saw, the PNG).
- Do not launch subagents.

## Report
What the chart and the replay now show; what you changed and why; each shot you could not make
read as trench warfare and why; engine defects with the PNG path; the checks' final output.
