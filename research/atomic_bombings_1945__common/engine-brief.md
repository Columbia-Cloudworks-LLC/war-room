# Engine brief: a city bombed, told by the clock (skin work)

War Room (read CLAUDE.md first, especially "After the order comes the replay", "A landing from the
sea is drawn as such", "An expedition is drawn as such" and "A document may do the briefing, and a
deportation is drawn as such": this is the next such extension and follows their pattern). The
owner asked for two scenarios, Hiroshima (6 August 1945) and Nagasaki (9 August 1945). After the
order the replay is ONE telling that cuts between four viewpoints (the strike aircraft, the city,
Tokyo, Allied command) with a running clock. The owner's rulings: nobody is drawn on the chart;
survivors' and officials' recorded words are quoted; archive photographs, including photographs of
the injured and the dead, may be shown; the project's own voice does not soften ("No softening").

The data contract, the validator and the stateless state are DONE (do not redesign them; if you find
a real defect, fix it minimally and say so in your report):
- `src/types/briefing.ts`:
  - `ReplayScene.place` (a heading: "Tokyo", "Over Kokura"), `ReplayScene.theaterId` (the chart this
    scene is played on, when not the replay's own: the telling CUTS to it), `ReplayScene.offChart`
    (true: the place is on no chart of the briefing, e.g. a ship in the Atlantic; no map is shown,
    its shots have no events).
  - `ReplayClock { local, offsetMin, zone }`; `ReplayShot.clock`; `Replay.zero` (a ReplayClock with
    `label`, e.g. "the bomb's release").
  - `ReplayShot.exhibit` (an `Exhibit.exhibitId` of the briefing, ARCHIVAL or RECONSTRUCTION, laid
    beside the telling while the shot plays) and `ReplayShot.words` ({ text, by, where?, given? }:
    somebody's own recorded words, verbatim).
  - REPLAY_EVENT_KINDS adds DETONATE (`at`, `heightM?`, `rings?: { radiusKm, label }[]`).
  - WORK_KINDS adds DEVASTATION (an outline `path` of three or more points, or `position` and
    `radiusKm`; SURVEYED with `tracedFrom`, or RECONSTRUCTED). In a replay it is `unbuilt` and a
    WRECK event (state BATTERED or LEVELLED) brings it on; a second WRECK may take BATTERED to
    LEVELLED.
  - REPLAY_CONDITIONS adds BLACK_RAIN.
- `src/lib/replay.ts`: `moment.blasts` (`Blast`: key, at, heightM, rings, p; they last to the end of
  the replay), `moment.clock`, `moment.sinceZeroS`, `clockSeconds()`. A work brought on by WRECK has
  `was: 'ABSENT'` and `change` running 0 to 1, as a dug work does.
- `src/lib/validateBriefing.ts` knows all of it; an exhibit shown only by a replay shot counts as shown.
- Three new theaters are registered: WESTERN_PACIFIC (112 to 164 E, 12 to 42 N), HIROSHIMA_BAY
  (132.17 to 132.735 E, 34.18 to 34.48 N) and NORTHERN_KYUSHU (129 to 132 E, 32.5 to 34.1 N). The
  two close sheets are placeholder Natural Earth coast for now; the orchestrator is replacing
  their land and adding terrain while you work. Stay out of `basemaps/` and `scripts/`
  (except `scripts/shoot-replay.ts`, which you will need to teach about cuts and off-chart scenes).

`npm run typecheck` currently fails ONLY because the skin does not yet know the new enum members
(ReplayMap.tsx: BLACK_RAIN; staging/Works.tsx: DEVASTATION). Your job is everything in
`src/components/skins/WWIIPlottingRoom/` that makes this playable and right to look at.

## What to build
1. **Cuts between charts.** The chart a scene plays on is `scene.theaterId ?? replay.theaterId ??
   briefing.theaterId`. When the telling passes from a scene on one chart to a scene on another the
   map cross-fades (no camera flight between sheets); within one chart the camera flies as now.
   Forces keep their geographic positions across charts (a B-29 that crosses the WESTERN_PACIFIC
   sheet arrives over the HIROSHIMA_BAY sheet). The preload (`preload.ts`) must fetch every
   theater a replay's scenes name (terrain, places, backdrop, shade), as it does for
   `replay.theaterId`. Jumping to any shot (the transport controls, `&shot=`) must land on the
   right chart: keep it stateless.
2. **A scene on no chart** (`offChart`): the map area shows no map but a plain desk: the place
   heading large, the clock, and the shot's exhibit (or its words) given the room. It must be
   obvious that the telling has gone somewhere the chart does not reach, without any picture of
   that place being invented.
3. **The clock and the place heading.** When a shot has `clock`: the date and time as the place
   kept it with `zone` ("6 August 1945, 08:15:17, Japanese time"), and under it how long that is
   before or after `replay.zero` in plain words ("45 seconds after the bomb's release", "16 hours
   after", "2 minutes before"), using `zero.label`. The scene's `place` heads the story panel and
   the chart whenever the place changes; a cut is announced by it. Shots without a clock show the
   scene's `when` as now. It must not collide with the tally, instruments or lettering.
4. **Papers and photographs in the telling.** `shot.exhibit`: the exhibit shown beside the telling
   while that shot plays, with its caption, date, credit and licence exactly as the briefing's
   exhibit viewer shows them (reuse that component; an ARCHIVAL image, or a RECONSTRUCTION note,
   table or diagram), marked `afterTheFact` where the exhibit is. It must be large enough to read
   and must not hide the part of the chart the shot is about; on an off-chart scene it has the
   whole area. Everything it can show must be preloaded.
5. **Recorded words.** `shot.words`: set as a quotation in the story panel under the shot's text,
   plainly apart from the narrator's telling: the words in quotation marks, then who (`by`), where
   they were (`where`) and when the account was given (`given`). The storyteller reads the shot's
   `text` and then the words, introduced by `by` ("<by>:" then the words): engines speak
   `toSpoken()`. `shotSeconds` in `lib/replay.ts` must allow for the words (you may change it).
   Transcript highlighting in the panel should follow, as it does for sentences of `text`.
6. **The burst** (DETONATE). At the instant: the whole chart goes to white and comes back over a
   second or two (a flash, nothing more; on an off-chart or far wide sheet it is a point of light
   at `at`). Then the `rings` grow out from `at` to their radii and stay for the rest of the
   replay, each lettered with its `label` (lettering carries `data-ink`, is placed clear of other
   lettering by `labels.ts`, and reads at the zooms it is seen at); `heightM` is lettered at the
   point ("burst 580 m above this point") when given. Over the city a cloud stands for the rest of
   the scene, drawn in plan as a soft shape the chart shows through; it is a reconstruction and
   the legend says so. NOBODY IS DRAWN: no figures, no bodies, no fallen marks come from this
   event. A DETONATE makes no sound at the flash; a long low rumble follows after a pause. Do not
   make it spectacular. It should be exact, quiet and hard to look away from.
7. **Devastation** (`staging/Works.tsx`, used by the briefing chart and the replay alike): a
   DEVASTATION work is ground laid waste: BATTERED a broken hatch over the ground (damaged),
   LEVELLED a flat ash-grey with nothing left on it (destroyed or burnt out); the outline firm
   when SURVEYED, dashed when RECONSTRUCTED; its `label` lettered. Coming on by WRECK it spreads
   from the nearest blast point outward over the event (`change`), else fades in. With BURN events
   inside it the existing fires burn; it must look right with twenty BURNs across a city (a
   firestorm is told by the shots, not invented by the skin). Legend names for both states.
8. **BLACK_RAIN**: dark, heavy drops over the scene, visibly not ordinary rain; legend word
   "black rain".
9. **Aircraft over a city.** Check an AIRCRAFT force of one to three aircraft reads as high
   bombers at city scale (about 10 km across) and at ocean scale, with its label, and that a MOVE
   with a tight turn after the release (given as `via` points) is flown as a turn.
10. **The legend** says what is reconstruction: the flash, the cloud, the spread of the
   devastation between survey lines, the tracks of aircraft between sourced places; the rings are
   distances given by the sources named in References; nobody is drawn.
11. **The author brief**: add a section "A city bombed, told by the clock" to
   `research/replay__common/author-brief.md` saying how to use all of this (one scene = one place;
   `place`, `theaterId`, `offChart`; `clock` on every shot whose time a claim gives, with the
   place's own offset, and `zero`; `exhibit` and `words`, the latter verbatim from a claim's quote
   with who, where and when; DETONATE with `heightM` and `rings` only from claims, labels in the
   source's words; DEVASTATION works unbuilt then WRECKed, SURVEYED only from a georeferenced
   survey map; no PEOPLE forces in a bombed city, no FALL events there; plain words).

## How to check it
- An invented test replay that exercises every item above, kept as a script and never in the
  corpus, as `research/terra_nova_1912__common/engine-shots/polar-test.py` and
  `expedition-test.py` do. Write `research/atomic_bombings_1945__common/engine-shots/city-test.py`
  (`in` writes a throwaway briefing `public/corpus/city_test__x.json` and its manifest entry, with
  an invented replay; `out` removes both and anything else it added). The invented replay: an
  aircraft flying up the WESTERN_PACIFIC sheet, a cut to HIROSHIMA_BAY, a burst with three rings,
  devastation coming on (one SURVEYED outline, one RECONSTRUCTED radius), fires, black rain, a cut
  to an off-chart scene with a reconstruction exhibit, a cut to NORTHERN_KYUSHU, shots with clocks
  in three zones, shots with words, shots with an archival exhibit (reuse an image already under
  public/exhibits/ for the test). Use invented place-neutral wording ("test city"): it is a test
  of drawing, not a telling of the event. Leave it OUT when you finish.
- Look at it: `npm run shoot:replay -- city_test__x` (and `--live 2`), read the PNGs, fix what
  looks wrong, repeat. Start any dev server on your own port and stop it by pid when done.
- `npm run typecheck`, `npm run validate:corpus` (with the test out), and
  `npm run fallow -- dead-code` must be clean of anything you added.
- Check two existing replays still look right (`npm run shoot:replay -- wannsee_1942__interior
  --shot 3` and `-- normandy_1944__allied --shot 3`, or whichever ids exist).

## Rules
- Skins never contain facts about a battle; `src/types` and `src/lib` never import from a skin.
- No new dependencies. No audio or image files. TypeScript strict, `noUncheckedIndexedAccess`.
- Do not commit. Do not touch `public/corpus/*` other than through the test script, nor
  `research/` outside `research/atomic_bombings_1945__common/engine-shots/` and the author brief.
- Other agents are writing `research/atomic_bombings_1945__common/scouts/`; the orchestrator is
  editing basemaps, `scripts/terrain`, `scripts/places` and `src/types/briefing.ts` THEATER_IDS.
- Do not launch subagents.
- Final report: what you built, file by file; what you could not make look right; any change to
  the contract; the shots worth looking at (paths).
