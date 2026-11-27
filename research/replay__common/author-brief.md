# Replay author brief

You are writing the **replay** for one War Room briefing: what happened after the historical
order was given, told by a narrator and played on the map with units that move, meet, fight
and break. It is the payoff for a user who has sat through the whole briefing, so it should be
the most watchable thing in the app. It is also held to the project's sourcing rule: every
fact traces to a free online source, and what cannot be sourced is cut, not hedged.

Read first, in this order:

1. `CLAUDE.md` (the sourcing policy, and how briefings are built).
2. `src/types/briefing.ts`, the section "Replay" (the data contract, with every event kind).
3. `public/corpus/<briefingId>.json`: the node transcripts (what the advisors said), the
   `decisionGate` (the historical choice's `outcome`, `historicalOutcome`, `groundTruth`,
   `groundTruthMap`) and `mapFeatures`.
4. `research/<briefingId>/dossier.json` (claims with `topic` OUTCOME and GROUND_TRUTH are your
   raw material), `gazetteer.md`, `report.md`, `not-found.md`.
5. `.claude/skills/research-battle/SKILL.md` for how claims are added and verified.

## What you deliver

`research/<briefingId>/replay.json`, merged into the briefing by `npm run stage -- <briefingId>`
(never edit `public/corpus/` by hand, and do not re-run a `build.py`). Shape:

```json
{
  "briefingId": "…",
  "places": { "angle": { "lat": 39.8127, "lon": -77.2362, "label": "The Angle", "from": "gazetteer.md" } },
  "replay": {
    "title": "The third of July",
    "otherwise": { "text": "Three sentences.", "claims": ["…"] },
    "forces": [
      { "forceId": "pickett", "label": "Pickett's division", "allegiance": "ENEMY", "kind": "INFANTRY",
        "strength": 5000, "position": "@spangler_woods", "front": ["@a", "@b"], "claims": ["…"] }
    ],
    "ground": { "note": "After Chard's own plan.", "claims": ["…"], "marks": [ { "shape": "LINE", "points": ["@w1", "@w2"], "label": "Mealie-bag wall" } ] },
    "scenes": [
      { "title": "The cannonade", "when": "3 July, about 13:00", "light": "DAY",
        "frame": { "center": "@angle", "spanKm": 4 },
        "shots": [
          { "text": "At one o'clock two signal guns broke the silence, and every Confederate gun on the ridge opened.",
            "caveat": "The hour is Alexander's; Hunt says about one.",
            "claims": ["…"],
            "events": [ { "kind": "FIRE", "force": "csa_guns", "target": "second_corps", "weapon": "ARTILLERY" } ],
            "tally": [ { "label": "Confederate guns", "value": "about 140", "allegiance": "ENEMY" } ],
            "advice": { "advisorRole": "INTEL", "nodeId": "…", "said": "verbatim from the transcript", "verdict": "BORNE_OUT" } }
        ] }
    ],
    "result": { "text": "The assault was repulsed.", "claims": ["…"] }
  }
}
```

`claims` are dossier claim ids; the stage script derives `sourceIds` from them and refuses a
claim that is unknown, CUT, or HIGH and not VERIFIED. Any place may be written `"@key"` and
looked up in `places`; give each place a `label` and say where its coordinates are `from`
(the gazetteer, `npm run -s gaz`, or a claim id).

## The story

- **Scope:** from the moment the order is given to the end of the battle (not the campaign).
- **Shape:** 3 to 6 scenes (acts: one place and time each), 14 to 28 shots in all. A shot is one
  or two sentences (three at most) and should last five to ten seconds spoken.
- **Voice:** a storyteller, plain past tense, active verbs, short sentences. Concrete things
  (the wall, the guns, the wheat) rather than abstractions. No "according to", "reportedly",
  "it is said": state what the claims support, and put who says so, doubt and disagreement in
  the shot's `caveat`, which the app keeps in a collapsed "References and caveats" section. If
  the sources genuinely disagree on a number, say the safer thing aloud ("hundreds") and give
  the figures in `caveat` and `tally`.
- **Nothing invented:** no weather, feelings, last words, motives, sounds or numbers that a
  claim does not carry. Quotations only verbatim from a claim. Excitement comes from pace,
  selection and what the map shows, never from embroidery.
- **Every shot shows something:** at least one event, except a closing reflection. Think like a
  director: where is each force standing, who moves, who fires, who breaks.
- **Advice from the briefing:** where an advisor's report proved wrong, was borne out, or went
  unheeded *and it mattered to the outcome*, say so in the narration and attach `advice`
  (`said` is a verbatim substring of that node's transcript, one sentence or less). Two to four
  per replay, only where true. Compare `decisionGate.groundTruth`.
- **`otherwise`:** exactly three sentences, read to a user who chose a different order. The
  first two say that the other order is the one history records (name it); the third says why
  the commander chose it. Do not address the counterfactuals.
- **`result`:** one line for the end card.
- **`tally`:** sourced figures worth keeping on screen (strengths, losses, ships sunk). `value`
  is text, so "about 350" and "as many as 28,000" are fine.
- Speech rules apply as in transcripts: clock times as HH:MM, period spoken forms ("Able
  Company"), no bare four-digit times. `npm run validate:corpus` flags hazards.
- Tier 4 and 5 briefings only: see "Speculative and legendary briefings" below.

## Speculative and legendary briefings (tiers 4 and 5; owner's choices, 26 November 2026)

Read a finished one first: `research/megiddo_1457bc__egyptian/make_replay.py` (speculative) or
`research/troy_horse_1184bc__trojan/make_replay.py` (legendary). Each replay there is written by a
`make_replay.py` in the briefing's folder: edit it, not `replay.json`.

- **A reading is underlined, and told plainly.** A sentence that is a scholar's or excavator's
  published reading (`SCHOLAR`) or this project's own one-step inference (`PROJECT`) is listed in
  the shot's `inferred: [{ "sentence": 0, "by": "SCHOLAR" }]` (0-based, as the app cuts sentences).
  The narrator reads it like any other sentence; the skin underlines it as a transcript does and
  prints the key. The shot's `caveat` then says whose reading it is and what the record itself
  says (the validator requires a caveat on such a shot). A shot that is a reading as a whole
  carries `inference: { by, note }` instead; so does a force whose place on the chart is an
  identification (`inference` on the force, the note copied from the briefing's plot).
- Keep record and reading in separate sentences, so the underline is exact. A sentence that
  states the record ("A southern wing stood at Taanach") but depends on a reading for its sense
  (whose wing) is marked.
- Advice verdicts rest on the record where they can: quote an unmarked sentence of the
  transcript, and give WRONG or BORNE_OUT on a marked shot only when its caveat carries the doubt.
- A place nobody records (how far a wing stood from the town, where ships lay off an island) is
  this project's placing: say so in the caveat and in the place's `from`. A work nobody locates
  (Megiddo's timber wall) is not drawn; show the forces instead.
- No strengths, times or weather that the record does not give. A scholar's estimate goes in the
  caveat, not on the chart.
- **A legend is framed once, then told.** The skin speaks the briefing's `legend` before the first
  shot and tags every shot with it, so the telling needs no "the poem says". Tell it in the
  story's present tense ("The Trojans turn to feasting"), which also sets it apart from a record.
  Follow the earliest text; where a later text alone supplies something the chart needs (a place
  for the beacon), use it and name it in the caveat and in the chart's NOTE. Every variant goes in
  the caveat. `otherwise` and `result` are worded as the story's ("The story tells another order";
  "In the story Troy is sacked"). End on one shot, in the past tense and marked SCHOLAR, saying
  what excavation has and has not found.
- **Finds first, where the finds are all there is** (Tollense: `research/tollense_1250bc__incomers/make_replay.py`).
  A `FIND` event (`at`, `text`, `radiusKm` for a layer or a scatter) shows something where it was
  excavated and stays to the end of the replay. Act one lays the finds out one by one, unmarked:
  what was dug, where, how many. Act two plays the excavators' reading over them: `inference` on
  every shot and on both forces, and no movement a published reading does not give. Say in the
  caveats what nobody knows (who attacked, from where, how many). End with the rival reading and
  the unknowns. `otherwise` and `result` carry `inference` too when the order itself is a reading.
- Where the only account is one side's own (Lagash), say "the Stele says" once or twice in the
  telling and in `result`, and close on whose account it is.
- A briefing on the Troad says, in a caveat, that the coast drawn is today's and the plain north
  of Hisarlik was a bay.

## The choreography

Read the event kinds in `src/types/briefing.ts`. How the engine treats them:

- A force is **on the field** if it has a `position`, or after `ENTER`. It must be on the field
  before it acts. After `ROUT` it can only suffer (`LOSS`, `DESTROY`, `LEAVE`) until `RALLY`.
  After `DESTROY` it is gone; after `LEAVE` it is off the field (it may `ENTER` again).
- Within a shot, movements and fights fill the whole shot unless you give `start`/`end`
  (fractions 0 to 1). Blows (`LOSS`, `ROUT`, `DESTROY`, `FALL`) default to the second half.
  Use `start`/`end` to sequence inside one shot: advance 0 to 0.6, clash 0.6 to 1.
- State carries from shot to shot and scene to scene: where a force ends one shot is where it
  begins the next. `BURN` and `NOTE` last to the end of their scene.
- `position`, `to`, `front`: a force with a `front` (two ends) is drawn as a line that long and
  facing as the ends imply; without one it is a column or mass. Give fronts to lines of
  battle. For a `CLASH` bring the forces to touching distance first (a charging line's `to`
  is a few tens of metres short of the defender's line, not on top of it). Do not stack two
  forces on one point: offset them as they really stood.
- Places are sourced, tracks are not: put forces at named places the sources put them at
  (coordinates from the gazetteer). The skin labels tracks and formations as approximate. Use
  `via` to bend a track along a known road or round an obstacle.
- `LOSS.remaining` only when a source counts it; otherwise `severity`. The skin drops that
  share of the force's men where they stand, and they stay on the field.
- `FALL` for named leaders hit; `BURN` for buildings and ships afire; `ILLUMINATE` for
  searchlights and star shell; `NOTE` to letter a place the story turns on.
- `light`: DAY, DUSK or NIGHT per scene, from the sourced hour. Night fights are drawn dark,
  lit by gun flashes and fires.
- `frame`: `{ center, spanKm }` is the ground across the shorter side of the map. Set one per
  scene to hold the camera steady; set one on a shot to cut in close or pull back. With none,
  the camera frames whatever the shot's events involve.
- `ground`: for fights at close quarters (a mission station, a ridge crest), the works that no
  chart shows, as LINE, AREA and POINT marks with labels, from a sourced plan or description.
- Pick forces at the level the story is told: 6 to 16 of them. Brigades and batteries for a
  field battle; individual ships for a naval one; companies and the works for a siege.
- Link a force to the briefing's plot with `featureId` where the room had it plotted.

## Trench warfare (field works, bombardment, gas, ground and sky)

Where the fighting was over dug ground, the replay shows it as such. All of this is in
`src/types/briefing.ts` (`ReplayWork`, `Fieldwork`, the BOMBARD / WRECK / DIG events, `into`,
`conditions`); read it there. In short:

- **`replay.works`**: every work the action is fought over. `kind` TRENCH, COMMUNICATION, WIRE
  (each a `path`), DUGOUTS (a `path` or a `position`), STRONGPOINT, BATTERY, FORT, POST (a
  `position`), CRATERS, RUINS (a `position` and `radiusKm`). `state` INTACT (default), UNFINISHED,
  BATTERED, LEVELLED: the state as the replay OPENS. `allegiance` is whose it is as the replay
  opens. `label` is lettered when the chart is close enough: use the source's own name. `claims`
  as everywhere. `unbuilt: true` for a work dug during the replay (a DIG event makes it).
- **`basis`** is the honesty of the trace. `SURVEYED` with `tracedFrom` (the sheet, as a reader
  would look it up) only when the path was traced from a georeferenced period map: such paths are
  given to you in `research/<battle>__common/works/traces/*.json`; never invent one.
  `RECONSTRUCTED` when sources name the places the work ran by (its claims must name them) and you
  join those places: put a path point AT each named place (gazetteer coordinates), add only the
  points needed to follow the ground between them (a crest, a wood edge, a stream as the terrain
  shows it), and keep it honest: no bays, salients or zigzags of your own. The skin draws the
  teeth and says the trace is a reconstruction. A work whose places you cannot source is not drawn.
- **Men in works**: a force's `into: "<workId>"` (on the force, or on its ENTER or MOVE) puts its
  men along the trench, or scattered in the holes of a CRATERS work, a FORT or RUINS. Along a
  trench they take the stretch between the ends of the force's `front` (else a stretch about its
  position). A later MOVE without `into` takes them out; with `pace: "CHARGE"` they go over the top
  in waves. Use it for every force a source puts in a trench, in shell holes or in a fort; a force
  the sources have in the open stays in the open.
- **Nobody stands about in the open** (owner's instruction, November 2026: "make sure that the
  troops actually go in the trenches and not stand in awkward lines and columns; if a unit is
  firing at something it needs to look like it's where it would've been"). In a replay with
  works, every force that holds ground is somewhere a soldier would be: in a trench, in shell
  holes, in a fort, in a ruin, at a battery position. So: (1) give each holding force `into`, and
  if the line it holds is not yet a work, make it one (a TRENCH if a source says a trench or a
  position; a CRATERS work if the source says shell holes or that no trench was left; RUINS for
  a village held as a strongpoint), with the claim that says so. (2) A force's `front` ends lie
  ON the work it holds, so its men fill the stretch the source gives it. (3) An attack starts
  from the attackers' own work (`into` their start line) and, when it takes ground, ends `into`
  the work or the shell holes it took: never parked on bare ground beside a trench. (4) A
  battery is a force standing AT a BATTERY work or at the place a source gives its guns (behind
  a ridge, in a wood), never in the front line; guns turn to what they fire at. (5) Whoever
  FIREs does so from where it stood: defenders from their work at the attackers crossing the
  open, machine guns from the strongpoint a source names, flamethrowers and grenades only from
  a force that has closed to the enemy's work. (6) Columns are for roads behind the front:
  reliefs, lorries, reserves coming up. The skin helps (a halted force within about 300 m of a
  work it could hold is drawn in it, and in a replay with works halted infantry in the open goes
  to ground in loose order), but only the data can say which work a force held.
- **BOMBARD** is shellfire on ground (FIRE stays for aimed fire on a force): `weight` HARASSING,
  HEAVY or DRUMFIRE (use DRUMFIRE only where a source says Trommelfeuer, drumfire, or gives a rate
  that amounts to it); `at` + `radiusKm`, or `front` (two ends) + `radiusKm` (the depth either
  side); `to` makes it creep; `weapon` HEAVY_ARTILLERY for the super-heavy pieces, MORTARS for
  Minenwerfer, GAS_SHELLS for gas (a cloud that lies through the scene; needs a claim for gas at
  that place and date); `force` when the batteries are a force on the chart, else `from` (a place
  on the side the fire came from). The ground stays torn for the rest of the replay, so the chart
  ends as the sources describe it. Where, when and how heavy need claims; where each shell fell is
  the skin's reconstruction and it says so.
- **WRECK** (`work`, `state` BATTERED or LEVELLED) when a source says what the fire did to that
  work; **DIG** (`work`, optional `state`, optional `force`) when a source says a line was dug,
  re-dug or wired. Time them inside the bombardment or the night they belong to (`start`, `end`).
- A CRATERS or RUINS work that comes into being during the replay (a wood shot to pieces, a
  village levelled) is written `unbuilt: true` and made by a WRECK event (`state` BATTERED or
  LEVELLED) at the bombardment that did it: not by DIG, which is drawn as spades.
- New FIRE weapons: HEAVY_ARTILLERY, MORTARS, GRENADES, FLAMETHROWERS, GAS_SHELLS. Each needs a
  claim for that weapon at that place and time (a source saying flamethrowers were "attached" is
  not one saying they were used).
- **`scene.conditions`**: SNOW_LYING, SNOWFALL, RAIN, FOG, MUD, each resting on a claim cited by
  a shot of that scene, for that place and date.
- Works change hands in the telling, not in the data: a captured trench keeps its `allegiance`
  (the men in it show whose it now is).
- Check it with `npm run shoot:replay -- <briefingId> [--shot 3,7] [--u 0.5,1] [--live 2]`, which
  writes one PNG per moment to `research/<id>/.shots/replay/`. Look at them: men should line the
  trench they are said to hold, a bombardment should fall where the source puts it, and nothing
  should be drawn that no claim supports.

## A landing from the sea, and from the air (D-Day engine, November 2026)

Built for the D-Day briefings; usable by any replay. The contract is in `src/types/briefing.ts`
(`Shore`, the new `WORK_KINDS`, `OBSTACLE_KINDS`, `LANDING_CRAFT`, `GLIDERS`, `outOf`, `by`,
`scatterKm`, the paces SWIM / WADE / CLIMB, SMOKE, ROCKETS, `tide`, `Replay.theaterId`).

- **Coastal works** in `replay.works` (and as WORKS plots on the briefing chart), with `basis`
  and `claims` like any work:
  - `CASEMATE` (a `position`): a concreted gun. `bearingDeg` is the way its embrasure looks, only
    when a source says so ("sited to fire west along the beach": 270). With `arcDeg` and
    `rangeKm` as well, the skin draws the fan it swept: give them only from a source (a fire
    plan, a stated arc, a stated range); else leave the fan off and let its FIRE events show it.
    A STRONGPOINT or BATTERY may carry the same three fields.
  - `STRONGPOINT` with `radiusKm`: a resistance nest as a defended locality, by its German
    number in `label` ("WN 62"); the casemates and other works inside it are their own works.
  - `OBSTACLES` (`path` for a belt, or `position` + `radiusKm` for a field): `obstacle` GATES
    (Element C), RAMPS, STAKES, HEDGEHOGS, TETRAHEDRA, POLES (anti-glider posts) or MIXED. One
    work per band the source distinguishes, seaward first. A gap blown is a WRECK to BATTERED
    (some gaps) or LEVELLED (cleared); partial clearance needs the claim for how many gaps.
  - `MINEFIELD` (`path` or `position` + `radiusKm`), `WALL` (a seawall, an anti-tank wall),
    `DITCH` (an anti-tank ditch), `BANK` (the shingle bank, an embankment), all paths.
  - `HEDGEROW`: a `path`, or `paths` (a list of lines) for the net of hedges round a group of
    fields, traced from a 1944 sheet or air photograph (SURVEYED) and nowhere else. The skin
    draws a net only when the chart is close. Allegiance NEUTRAL.
  - `INUNDATION`: the outline of flooded ground as a `path` (three or more points, closed by the
    skin) or `position` + `radiusKm`. Its extent needs a claim or a traced sheet.
  - Men can be put `into` a WALL, a BANK, a DITCH, a HEDGEROW (they line it, on the side away
    from what they face), OBSTACLES (only where a source has men sheltering behind them), a
    CASEMATE or BATTERY (its guns and crews). Not into MINEFIELD, INUNDATION, WIRE or POST.
- **The tide**: `replay.shores` holds each beach's `lowWater` and `highWater` lines (running the
  same way along the shore; SURVEYED from a named chart or map with `tracedFrom`, else
  RECONSTRUCTED from sourced widths), and `tide` on a scene (as it opens) and on any shot (as it
  ends) says where the water stands: 0 at the low-water line, 1 at the high-water line. Work it
  out from sourced heights and times (height above low water divided by the range, the beach
  taken as an even slope: say so in the shot's `caveat` once) and cite those claims on the shot.
  The skin draws the bare flat, the water up to the tide line and over whatever lies below it
  (so the obstacles go under as the tide makes), and the tide in its legend.
- **Landing craft**: a force of kind `LANDING_CRAFT` (`strength` the number of craft, `counted:
  "craft"`), drawn abreast as a wave, bows to the beach; with a `front` they spread along it.
  MOVE them to where they grounded (on or just seaward of the tide line of that moment). The
  men they carry then ENTER with `outOf: "<the craft's forceId>"` and a `to` on the beach,
  `pace` on a following MOVE as WADE where a source has them wading. Craft that were lost take
  LOSS (`remaining` when counted); the skin leaves a ring on the water, not a wreck.
- **Amphibious tanks**: an ARMOUR force MOVEs with `pace: "SWIM"` from where it was launched; a
  LOSS in the same shot is drawn as foundering. Tanks landed dry come `outOf` their craft.
- **Airborne**: aircraft are an AIRCRAFT force flying a track (ENTER, MOVE, LEAVE). Parachutists
  ENTER with `outOf` the aircraft, `by: "PARACHUTE"`, `to` the centre of where they came down and
  `scatterKm` the spread the source gives (a stated radius, or half the distance between the
  furthest places named). They stay scattered until a MOVE gathers them (a MOVE with its own
  `scatterKm` leaves them still spread). `scatterKm` needs a claim; never guess a spread.
  Gliders are a `GLIDERS` force (`strength` the number, `counted: "gliders"`): ENTER with a
  `from` on the side they came in from, `to` the landing zone, `scatterKm` when a source gives
  it; they stay where they stopped. The men ENTER `outOf` the gliders.
- **Smoke**: SMOKE (`at` + `radiusKm`, or `front`) lies until the scene ends: a screen laid by a
  named ship or mortar unit (`force`), or burning grass and buildings a source says hid the beach.
- **Rockets**: `weapon: "ROCKETS"` on a FIRE (a salvo from a rocket craft) or a BOMBARD.
  BOMBARD also takes NAVAL_GUNS (the bombarding ships on ground targets) and BOMBS (bombers:
  the fall is drawn from overhead). A bombardment that missed is drawn where it fell, at the
  place the source gives (inland of the beach), not where it was meant to fall.
- **Climbing**: a MOVE with `pace: "CLIMB"` goes up in files, slowly.
- **Sea and sky**: scene `conditions` ROUGH_SEA (what floats is never still) and OVERCAST, each
  from a claim for that place and hour.
- **Another chart**: `replay.theaterId` plays the replay on a different theater from the
  briefing's (the launch decision is briefed on the Channel and fought on the Normandy coast).
- "Nobody stands about in the open" holds on a beach as in a trench line. Men ashore under fire
  are at the shingle bank, the seawall, behind the obstacles or a tank, or in the lee of the
  bluff, wherever the source puts them (`into`); the defenders are in their numbered nests and
  fire from them at what the source says they hit; craft do not sit in parade order off a beach
  under fire. A force with nowhere sourced to be is not on the chart.

## An expedition (polar engine, November 2026)

Built for Scott's journey of 1911 to 1912; usable by any replay of a journey where nature is the
adversary and nobody fires. The contract is in `src/types/briefing.ts` (`SLEDGE_PARTY`, `PONIES`,
`DOG_TEAM`, `MOTOR_SLEDGE`, `members`, DEPOT / CAIRN / TENT / HUT, CAMP, the paces HAUL / SKI /
SAIL, BLIZZARD and DRIFT, the ends ABANDONED and PERISHED, the fates DIED / INJURED /
FROSTBITTEN / SICK / SNOW_BLIND, and on a shot `when`, `conditions`, `elements`, `gauges`).

- **One shot is a day, or a run of days** the sources tell as one stretch ("the Barrier, 12 to 14
  February"). Give it `when` ("11 February", "12 to 14 February"): the skin runs it on the clock
  over the act's own `when`. A day the diaries dwell on gets a shot of its own.
- **The forces are the means of travel.** A `SLEDGE_PARTY` is men in harness with their sledge
  (`strength` the men, `members` their names in the order a source lists them); `PONIES`
  (`counted: "ponies"`), `DOG_TEAM` (`counted: "dogs"`, or `"teams"` when only teams are counted)
  and `MOTOR_SLEDGE` (`counted: "motors"`) likewise. A party that splits is two forces (the
  returning party LEAVEs or MOVEs off on its own). Every number needs a claim, as ever.
- **Camp at each sourced camp.** MOVE the party to where it camped (`pace` HAUL, SKI or SAIL only
  when a source says they hauled, went on ski or set the sail), then CAMP (with `at` when the
  camp is not where the MOVE ended). It is a tent until its next MOVE; the site stays marked for
  the rest of the replay and its track runs on the snow behind it. The track between two sourced
  camps is a reconstruction and the legend says so; do not add `via` points no source gives.
  A day lying up in a blizzard is a shot with CAMP and no MOVE.
- **Elements and gauges only from claims, in the source's own units.** `elements.temperature`
  is the reading as written (`unit: "F"` for Scott's diaries; `low` a second, lower reading the
  source gives for the same stretch, such as the night's minimum), `wind.fromDeg` only where a
  source names the quarter (SSW is 202.5), `wind.force` only where it gives a Beaufort figure or
  names a force the scale names, `surface` from the source's own word ("sastrugi", "soft snow",
  "like sand" is CRYSTALS, "blue ice", "crevasses"). Leave out what is not recorded: the skin draws
  a wind with no needle when only its force is known, and a blizzard streaming from a fixed
  quarter its legend does not claim when no bearing is given. `gauges` are stores and distances
  the source counts ("food for 7 days", "1 gallon of oil", "11 miles to the depot"): `max` the
  full load or the stage's length, `low` where the source treats it as short. A later entry with
  the same `label` replaces the earlier; each figure needs its claim on that shot.
- **Weather as conditions.** BLIZZARD on a shot (`conditions` replaces the scene's for that
  shot) is a day the sources say they could not march or could not see; DRIFT is snow driving
  along the surface under a clearer sky. Each needs a claim for that day.
- **Fates by name.** A FALL with `force` (the party) and `name` (one of its `members`): DIED is
  marked on the chart where it happened, like a death in battle; INJURED, FROSTBITTEN, SICK and
  SNOW_BLIND show on the roster beside the chart and as a word by the party, never as a mark on
  the ground. One man may take several in turn; each needs a claim for when. A man who dies is
  struck through on the roster and no longer counted with the party.
- **Animals and machines.** Ponies shot or dogs killed are a LOSS (`remaining` when counted) or,
  for the last of them, DESTROY with `how: "PERISHED"`: they lie where they fell for the rest of
  the replay. A motor that breaks down for good is DESTROY `how: "ABANDONED"` where a source says
  it was left: it stays there as a derelict. A sledge left behind is the same.
- **Depots and cairns are works.** `DEPOT`, `CAIRN`, `TENT` (one left standing) and `HUT` are point
  works with `position`, `basis` and claims like any work. A depot laid during the replay starts
  `unbuilt: true` and is built by a DIG on the shot that lays it (with `start` where in the day);
  one found drifted over or broken into can take a WRECK to BATTERED.
- **Gauges** merge by `label` within a scene and start empty in each new scene, so restate what still holds
  on a scene's first shot. A count that no longer applies is taken down with
  `{ "label": "Food (meals)", "clear": true }`. One label, one unit: never switch units under a label.
- **A polar sheet** (ROSS_BARRIER_TO_POLE) is a polar stereographic chart: north is not up
  everywhere, and the skin turns bearings for it. Positions between two places are interpolated
  in latitude and longitude, so a leg from 179 E (179) to 179 W (-179) runs the long way round the
  Pole. A longitude west of 180 is therefore written past it (164 W as 196; the validator takes
  -180 up to 360), every place on one sheet the same way, and no leg ever crosses the meridian.
  At the Pole
  itself every longitude is the same place: take the Pole's
  longitude from the leg that reaches it (the same longitude as the camp before), so the last
  stretch runs straight in.
- What is not drawn: anyone's gait, the colour of a pony, how a man leans in the harness. The
  figures, the snow, the drift and the blizzard are the skin's picture and its legend says so;
  what the replay asserts is where and when, the elements as recorded, the stores and the fates.

## A city bombed, told by the clock (atomic-bombing engine, November 2026)

Built for Hiroshima and Nagasaki; usable by any replay told as ONE telling that cuts between
places with a running clock. The contract is in `src/types/briefing.ts` (`ReplayScene.place`,
`.theaterId`, `.offChart`; `ReplayClock`, `ReplayShot.clock`, `Replay.zero`; `ReplayShot.exhibit`
and `.words`; DETONATE with `heightM` and `rings`; the work DEVASTATION; the condition BLACK_RAIN).
The owner's rulings: nobody is drawn on the chart; survivors' and officials' recorded words are
quoted; archive photographs, including photographs of the injured and the dead, may be shown; and
the project's own voice does not soften (CLAUDE.md, "No softening").

- **One scene is one place.** A scene's `place` heads it ("Tokyo", "Over Kokura", "Tinian"); the
  skin sets it large at the top of the story panel and over the chart, and a change of place is
  announced as a cut. Do not mix two places in one scene: cut instead, even for a single shot.
- **Which chart.** `theaterId` on a scene plays it on that chart (the telling cuts to it: the chart
  cross-fades, there is no camera flight between sheets); without it the scene plays on the
  replay's `theaterId`, else the briefing's. Forces keep their geographic positions across charts,
  so a bomber flying up the WESTERN_PACIFIC sheet arrives over the HIROSHIMA_BAY sheet where it
  should. Give every scene on a cutting replay a `frame` (or each shot one): a shot's own extent is
  framed only from what lies on its own sheet.
- **A place on no chart** (`offChart: true`, with `place`; no `theaterId`, no `frame`, no events):
  a ship at sea, a capital, a radio room. The skin shows a plain desk with the place, the clock
  and the shot's exhibit or words, and says nothing of the place is drawn. Use it for what was
  said or sent there, not for anything that moves.
- **The clock.** Every shot whose time a claim gives carries `clock`: `local` the time as the
  place kept it (`"1945-08-06T08:15"`, seconds only when the source gives them), `offsetMin` that
  clock's minutes ahead of GMT (Japan 540, Tinian 600, Washington on Eastern War Time -240; each
  zone's offset needs a claim the first time it is used), `zone` as a reader says it ("Japanese
  time"). `Replay.zero` is the instant the telling counts from, with `label` in plain words ("the
  bomb's release"); the skin prints under each clock how long before or after it that is ("45
  seconds after the bomb's release", "16 hours after"). A shot whose time no source gives has no
  `clock`; the scene's `when` stands for it. Never round a time a source gives to the second, and
  never invent seconds.
- **Papers and photographs.** `exhibit` names an exhibit of the briefing (ARCHIVAL or
  RECONSTRUCTION) laid beside the telling while that shot plays, with its caption, date, credit
  and licence as the briefing's exhibit viewer shows them; mark `afterTheFact` on anything made
  after the moment told. An exhibit shown only by the replay is listed in `exhibits.json` like any
  other and counts as shown. On a chart the camera frames the shot in the part of the chart the
  paper does not cover, so it may be large.
- **Recorded words.** `words` is somebody's own recorded words, verbatim from a claim's quote (in a
  named translation where the source is not English): `text` the words, `by` who (with age and
  calling where the source gives them: "Akiko Takakura, 20, bank clerk"), `where` where they were
  ("300 m from the hypocentre"), `given` when the account was given ("testimony recorded in
  1985"). The storyteller reads the shot's `text` and then the words, introduced by `by`; the panel
  sets them apart as a quotation. Never trim words so they say more than they did; an ellipsis
  must be the source's or marked as yours.
- **The burst.** DETONATE with `at` (the point under the burst, from a claim), `heightM` only from
  a claim, and `rings` only from claims: each a distance a source gives for an effect, `label` in
  the source's own words ("almost everything destroyed", "windows broken"). The skin draws a
  flash, then the rings growing to their radii; they stay to the end. The cloud over the city is
  the skin's reconstruction and its legend says so. Nothing else comes from the event: no figures,
  no bodies, no fallen marks.
- **Devastation.** DEVASTATION works (`path` of three or more points, or `position` and
  `radiusKm`) start `unbuilt: true`; a WRECK with `state` BATTERED (damaged) or LEVELLED (destroyed
  or burnt out) brings one on, spreading outward from the nearest burst; a second WRECK may take
  BATTERED to LEVELLED (a firestorm in the afternoon). `basis: SURVEYED` with `tracedFrom` only for
  an outline traced from a georeferenced survey map (the US Strategic Bombing Survey's or the
  Japanese surveys' sheets); otherwise RECONSTRUCTED with the claims that give its extent, and the
  outline is drawn dashed. `label` in the survey's words.
- **Fires** are BURN events at sourced places, as many as the sources place (twenty across a city
  draws well). A firestorm is told by the shots, not invented by the skin.
- **BLACK_RAIN** in a shot's `conditions` only where and when a source places it.
- **Aircraft.** An AIRCRAFT force of one to three aircraft is drawn aircraft by aircraft (in a
  replay with a DETONATE as four-engined bombers flying high); `strength` from a claim. A turn
  away after the release is a MOVE with `via` points round the turn, only as the sources give it;
  the track between sourced places is a reconstruction and the legend says so.
- **No PEOPLE forces in a bombed city and no FALL events there.** The dead and the injured are
  told by the shots, their numbers in `tally` from claims, and their faces, where the owner allows,
  in archive photographs with their captions. Say what happened in plain words: killed, burned,
  died of radiation sickness.

## Sourcing

- Use the dossier's existing usable claims wherever they carry the fact.
- For what the story needs and the dossier lacks, research online with
  `npm run -s fetch -- <url> --text --grep "…"` (never curl; the cache in `research/.cache/` is
  shared). Add each new source and claim to `research/<briefingId>/dossier.json` in the
  existing format (`topic` OUTCOME or GROUND_TRUTH, `timeframe` HINDSIGHT, verbatim `quote` of
  8 to 60 words). Claim ids: prefix new ones `rp_`.
- `npm run check:sources -- <briefingId>` must find every new quote on its page.
- HIGH claims (numbers, clock times, positions, quotations, superlatives, disputed points) need
  3-vote adversarial verification before they are usable. Prefer facts already VERIFIED; batch
  the new HIGH claims and verify them the way the briefing's own run did (see the `verify/`
  folder, the common folder's `verifier-brief.md` and `mkverify.py` if present, and
  `npm run apply:votes`): three independent verifier subagents, each given the claims and the
  source URLs but not your conclusions. Keep new HIGH claims to what the story truly needs.
- What cannot be sourced is cut. List it in your report.

## Lessons from the three pilots

Read one finished replay before you start: `research/gettysburg_1863__union/replay.json` (a field
battle), `research/rorkes_drift_1879__british/replay.json` (close quarters, with a `ground` plan) or
`research/guadalcanal_naval_1942__allied/replay.json` (ships, night).

- **The other side of a pilot's battle** tells the same events from the other room. Start from the
  pilot's `replay.json`: flip every `allegiance`, re-check that the scope still runs from *this*
  briefing's order, rewrite `otherwise`, `advice` and the tallies' allegiance for this side, and
  copy the claims and sources it rests on into your own dossier (with their `verification`; a claim
  verified there need not be verified again). Retell the narration from this side's point of view
  rather than copying it word for word.
- **Shots of one or two sentences.** Three is the limit, not the target: the pilots ran long.
- **Give a force its `strength` whenever a usable claim counts it.** A force with no strength is
  drawn with a default number of marks and shows no figure, and lines look thin.
- **Frames at close quarters should be tight:** the ground the fight covers plus a little, so a
  post 80 m across gets a span of about 0.15 km, not 0.3.
- **Do not crowd one spot.** Ten forces inside a hundred metres cannot all be lettered. Merge
  sectors that the story never tells apart.
- **Verdicts on advice must be fair.** WRONG only where the advisor asserted something the event
  contradicted; a hedged "might" that did not happen is not WRONG. If none of the three verdicts
  is fair, leave the callout out.
- **`npm run apply:votes` re-reads every old ballot** and can re-attach stale evidence to older
  claims, or add `extra_*` sources. After running it, diff `dossier.json` and restore any older
  claim it changed; `check:sources` must still pass.
- `BURN` and `NOTE` end with their scene: repeat them in the next scene if the fire is still
  burning. `light` is per scene: split a scene where day turns to night.

## Lessons from the second batch

- **Length is a hard limit now:** at most 24 shots and about 700 spoken words (five minutes). No
  shot of three sentences unless the third is under eight words. Cut incident before you cut pace.
- **Your own scratch folder.** Agents share the session scratchpad and have overwritten each
  other's helper scripts. Make a folder named for your briefing inside it and keep every script
  and backup there; run Python with `-I`. If a generator writes your `replay.json`, keep it in
  the repo under `research/<briefingId>/` (or the battle's `__shared/replay/`) and say so.
- **Dev server:** if you start one to look at your replay, use a port of your own (not 5173,
  5198 or 5199) and stop only the process you started, by its pid.
- **A claim reworded after its vote must be voted on again.**
- A long line with few marks is now drawn as a solid bar along its `front`, so give lines of
  battle a `front` even where no strength is sourced.
- Both sides of one battle from one agent: research and choreograph once, tell twice.

## Decisions bigger than one battle

Some orders govern a campaign, a siege or a policy, not one fight. The rule is the same (to the
end of what the order governed, not of the war), and the length limit does not move:

- Say in your report where you stopped and why. Stop where the order's consequence is settled:
  the pocket closed, the army surrendered, the party recalled, the city entered.
- Forces are armies, corps or groups; frames are hundreds of kilometres for the sweep, with one
  or two acts cut in close on the fight the story turns on.
- Weeks pass inside a scene: put the span in `when`, and letter dates on the chart with `NOTE`.
- A front line is a force with a `front`; move it to show ground won and lost.
- A decision with no fighting at all (a march, a withdrawal, a recall) is still shown: who went
  where, what they found, what it led to. `PEOPLE`, `TRANSPORT` and `ANIMALS` exist for this.
- Where sibling briefings on the same campaign already have a replay or verified claims, copy
  the claims with their verification and do not tell the sibling's story for it.

## Checks before you report

```bash
npm run stage -- <briefingId>            # merges and validates; fix every error
npm run check:sources -- <briefingId>
npm run validate:corpus
npm run typecheck
```

Work only inside `research/<briefingId>/` (and the corpus file via `npm run stage`). Do not
edit `src/`, `scripts/` or another briefing's folder. If the event vocabulary cannot express
something the story needs, do the nearest thing and say so in your report.

## Report (your final message)

1. Scenes and shot count, and the running time you estimate.
2. New sources and claims added, and which were verified.
3. What you wanted to show and cut for want of a source.
4. Each `advice` callout and why it earns its place.
5. Anything the engine could not express.
