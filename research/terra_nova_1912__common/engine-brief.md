# Engine brief: an expedition in the replay (skin work)

War Room (read CLAUDE.md first, especially "After the order comes the replay", "Trench warfare is
drawn as such" and "A landing from the sea is drawn as such": this is the third such extension and
follows their pattern). The owner asked for Scott's polar journey of 1911 to 1912 as a scenario, and
that "nature and all of its trials" be represented effectively: cold, wind, blizzard, surface,
distance, hunger and fuel are the adversary. There is no enemy on the field and nobody fires.

The data contract, the validator and the stateless state are DONE (do not redesign them; if you find
a real defect, fix it minimally and say so in your report):
- `src/types/briefing.ts`: FORCE_KINDS adds SLEDGE_PARTY, PONIES, DOG_TEAM, MOTOR_SLEDGE;
  `ReplayForce.members` (names); WORK_KINDS adds DEPOT, CAIRN, TENT, HUT (point works);
  REPLAY_EVENT_KINDS adds CAMP; REPLAY_PACES adds HAUL, SKI, SAIL; REPLAY_CONDITIONS adds BLIZZARD,
  DRIFT; REPLAY_ENDS adds ABANDONED, PERISHED; REPLAY_FATES adds DIED, INJURED, FROSTBITTEN, SICK,
  SNOW_BLIND; `ReplayShot.when`, `.conditions` (replaces the scene's for that shot), `.elements`
  (`Elements`: temperature value/low/unit, wind fromDeg/force (Beaufort), `Surface`), `.gauges`
  (`Gauge`: label, value, max, unit, low).
- `src/lib/replay.ts` (`momentAt`): `ForceMoment.camped` / `.campP`; `moment.camps` (sites, `struck`
  once left), `moment.tracks` (what each sledge kind has covered so far, for good), `moment.roster`
  (each named member and the fates a FALL has given them, `gone`), `moment.elements`,
  `moment.gauges`, `moment.conditions` (the shot's or the scene's); `falls[].force`.
- The chart can now be a polar sheet (`Basemap.polar`, `Projection.curved`): north is NOT up
  everywhere. `Projection.northAt(p)` gives, in degrees clockwise from the top of the chart, where
  north points at `p`. Anything that turns a compass bearing into a screen angle must add it:
  `field.ts` (pose.headingDeg, about line 224), `Weather.tsx` (headingDeg), `staging/Works.tsx`
  (bearingDeg fans), and the new wind. On a flat chart it returns 0, so nothing else changes.
  The theater is ROSS_BARRIER_TO_POLE.

`npm run typecheck` currently fails ONLY because the skin does not yet know the new enum members
(four errors: ReplayMap.tsx, field.ts, Works.tsx). Your job is everything in
`src/components/skins/WWIIPlottingRoom/` that makes this playable and good to look at:

## What to build
1. **The parties on the field canvas** (`replay/field.ts`). Close in, a SLEDGE_PARTY is its men
   (strength, less those `gone` on the roster or lost) in their traces ahead of a loaded sledge:
   leaning into it at HAUL, on ski at SKI, a square sail on the sledge's mast at SAIL with the men
   beside it. PONIES: each pony led by a man, its sledge behind. DOG_TEAM: dogs in pairs on a
   centre trace, sledge, driver. MOTOR_SLEDGE: a boxy tracked motor towing loaded sledges. Far out,
   each is a small clear mark that still reads as what it is. A force DESTROYed as ABANDONED stays
   where it stopped as a derelict; PERISHED ponies or dogs lie where they fell (the existing
   fallen-where-they-fell logic).
2. **Tracks and camps.** `moment.tracks` as the faint twin lines of runners with footprints
   between, on the snow for good. A `camped` force is a pyramid tent (the party inside, the sledge
   beside it, ski stuck upright), pitched over `campP`; `moment.camps` that are `struck` stay as a
   small mark (trodden snow, a low cairn). In a BLIZZARD a camped tent drifts up.
3. **Depots, cairns, tents, huts as works** (`staging/Works.tsx`, used by the briefing chart and
   the replay alike): DEPOT a snow cairn with a flag on a bamboo; CAIRN a low cairn; TENT; HUT.
   `state` BATTERED / LEVELLED fade them as for other works; legend names for each.
4. **The elements.** BLIZZARD: wind-driven snow across the whole chart, thick enough that the
   party and the ground go dim and nothing far off can be seen, streaming from the wind's bearing
   when `elements.wind.fromDeg` is given (remember `northAt`), else from a fixed quarter that the
   legend does not claim. DRIFT: low streamers along the surface. Surface drawn round the party
   where the chart is close: SASTRUGI as wind-cut ridges (aligned with the wind when known), SOFT
   as deep footprints and a ploughed track, CRYSTALS as a dull granular sheen, ICE as blue glare,
   CREVASSED as cracks. Cold itself: let `elements.temperature` drive the look subtly (breath,
   frost on the edges of the chart glass at very low readings) and, above all, the instruments.
5. **Instruments beside the chart** (`replay/Replay.tsx` / `ReplayMap.tsx`): a thermometer showing
   the reading in the source's unit (and `low` as a second mark), a wind dial (bearing, turned for
   the sheet, with the Beaufort force in words; drawn without a needle when only the force is
   known), the surface in a word; `gauges` as bars that turn to the warning colour at or below
   `low`; the roster: each member's name with what has befallen them, struck through when `gone`.
   `shot.when` on the clock. They must not collide with the tally or the chart's lettering; all
   lettering on the chart carries `data-ink` as the CLAUDE.md rule says.
6. **Fates.** DIED is marked where it happened like a death in battle (and, like one, the mark
   stays); INJURED, FROSTBITTEN, SICK and SNOW_BLIND are NOT ground marks: they show on the roster
   and as a brief word by the party.
7. **Sound** (`replay/sound.ts`, synthesised, no files): wind that rises with the Beaufort force
   and howls in a BLIZZARD, the hiss of drift, runners and footfalls at HAUL, canvas flapping in
   camp, dogs, a pony, a motor that coughs and stops.
8. **The legend** says what is reconstruction: the track between sourced camps, the figures, the
   snow and drift; temperature, wind, surface, distances and stores are as recorded.
9. **The author brief**: add a section "An expedition" to `research/replay__common/author-brief.md`
   saying how to use all of this (one shot = a day or a run of days, `when`, CAMP at each sourced
   camp, elements and gauges only from claims in the source's units, FALL with a member's name,
   DEPOT works `unbuilt` until laid, a polar sheet's longitudes written so a path never crosses
   the 180th meridian, the Pole's own longitude taken from the leg that reaches it).

## How to check it
- An invented test replay that exercises every item above, kept as a script and never in the
  corpus, as `research/normandy_1944__common/engine-shots/engine-test-inject.py` does. A throwaway
  briefing on the polar sheet already exists for this:
  `python3 research/terra_nova_1912__common/engine-shots/polar-test.py in` writes
  `public/corpus/polar_test__x.json` and a manifest entry (it is IN now; leave it in when you
  finish, the orchestrator removes it). Write
  `research/terra_nova_1912__common/engine-shots/expedition-test.py` that adds an invented replay
  to that file (Beardmore Glacier, about 84.3 S 169 E: a party of five hauling, ponies, dogs, a
  motor that is abandoned, depots, camps, a blizzard day, drift, each surface, falling
  temperatures, gauges running down, members frostbitten and one dying).
- Look at it: `npm run shoot:replay -- polar_test__x` (and `--live 2`), read the PNGs, fix what
  looks wrong, repeat. Start any dev server on your own port and stop it by pid when done.
- `npm run typecheck`, `npm run validate:corpus` (the polar_test stub may make `validate:corpus`
  complain about sides or portraits lists: ignore complaints that are only about `polar_test`),
  and `npm run fallow -- dead-code` must be clean of anything you added.
- Check one existing replay still looks right (e.g. `npm run shoot:replay -- rorkes_drift_1879__british --shot 3`).

## Rules
- Skins never contain facts about a battle; `src/types` and `src/lib` never import from a skin.
- No new dependencies. No audio or image files. TypeScript strict, `noUncheckedIndexedAccess`.
- Do not commit. Do not touch `public/corpus/*` other than through the two test scripts, nor
  `research/` outside `research/terra_nova_1912__common/engine-shots/` and the author brief.
- Keep scratch files in `research/terra_nova_1912__common/engine-shots/`.
- Other agents are editing `research/terra_nova_1912__common/scouts/` and the orchestrator is
  editing basemaps and scripts: stay out of `scripts/` and `basemaps/`.
- Final report: what you built, file by file; what you could not make look right; any change to
  the contract; the shots worth looking at (paths).
