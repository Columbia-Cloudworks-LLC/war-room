# War Room

An interactive way to learn how historical decisions were made. You sit in a
commander's chair at one moment, hear your staff report with only what they
knew at the time, follow up by clicking from one advisor to another, and give
an order. Then you watch what actually happened, played out on the map.

It runs in the browser, on a desktop or laptop. There is no server and no
account, and no API key is needed to use it.

## What a briefing is

1. **The briefing.** Advisors (operations, intelligence, logistics, weather)
   report in turn, read aloud by the browser's speech voices. Every sentence
   shows something on the chart: a plotted unit, a pencil gesture, a period
   map slid under the plots, an archive photograph, or a weather picture.
   Enemy positions are shown as the staff believed them, confirmed, probable
   or only suspected.
2. **The order.** Three choices, one of which is the order that was given in
   history. Once given, it cannot be changed.
3. **The replay.** The historical order is played out to the end of the battle
   on the same chart: forces moving, firing, breaking and holding, with a
   narrator, and a note where an advisor's words were borne out or proved
   wrong. (The five speculative and legendary briefings show a written
   debrief instead.)
4. **References and caveats.** Every source cited, every doubt and
   disagreement, and the credit and licence of every image.

## What is in it

40 briefings across 31 decisions, from about 2450 BC to 1944:

| Era | Decisions |
| --- | --- |
| Ancient | Lagash and Umma; Megiddo; the Tollense crossing; Troy (the landing, the wooden horse); Cannae; the Rubicon; Rome abandoned |
| Medieval | Yehuling (the Mongols and the Jin, c. 1211) |
| 19th century | Waterloo; Gettysburg; Rorke's Drift |
| First World War | Verdun (the right bank, the west bank, the reliefs) |
| Between the wars | The Emu War (sending the guns, calling it off) |
| Second World War | Poland 1939; Barbarossa; Operation Blue; Stalingrad (five decisions) and Operation Uranus; Guadalcanal (four decisions); Operation Overlord |

Several can be played from more than one side.

### How far to trust each one

Each scenario card carries a confidence tier. Two tiers are marked apart from
the rest, and the app says so wherever it matters:

- **Speculative** (Megiddo, Lagash and Umma, Tollense): the record is too thin
  to brief from. Every statement is either recorded, a named scholar's
  reading, or this project's own one-step inference, and the last two are
  underlined on screen. Advisors are unnamed roles; nothing is invented.
- **Legendary** (the two Troy scenarios): the story as named ancient texts
  tell it, never asserted as fact.

## The sourcing rule

Every fact in a briefing traces to a **free online source**. Anything that
cannot be sourced that way is cut, not hedged.

- Each briefing has a dossier, `research/<briefingId>/dossier.json`: its
  sources, and its claims with verbatim quotes. Risky claims pass a three-vote
  adversarial check before they may be used.
- Briefings cite their sources on every element, and the app shows the
  citations under each report and in the debrief.
- Images are archive items shown as they are, each with its credit and
  licence. Nothing is AI-generated except portraits of people for whom no
  likeness of any kind exists, and those are marked "AI" with the tool named.
- What no archive holds (the track between two sourced places, the outline of
  a rain band, where each shell fell) is drawn as a reconstruction, and the
  app labels it as one.

The briefings are careful, but they are not peer-reviewed history. If you find
an error, please open an issue with a source.

## Run it

Needs Node.js 20.19 or later (or 22.12 or later).

```bash
npm install
npm run dev              # http://localhost:5173
```

Other commands:

```bash
npm run typecheck        # TypeScript, strict
npm run validate:corpus  # every briefing, the voice casting, dossier linkage
npm run build            # typecheck + production build
```

Open one briefing directly with `?battle=<battleId>&faction=<factionId>`, and
its replay with `&replay=1`.

Narration uses the browser's built-in speech synthesis, so the voices depend
on your browser and operating system. Chrome and Edge on a desktop give the
widest choice.

## How it is put together

```
public/corpus/           manifest.json and one JSON file per briefing
public/exhibits/         archive photographs, period maps, portraits, flags
src/
  types/briefing.ts      the data contract; no presentation in here
  lib/                   validation, casting, staging, weather, replay (skin-agnostic)
  audio/                 narration engines
  hooks/                 player and narration state
  components/
    Timeline.tsx         the scenario screen
    atlas/               the world chart behind it
    skins/               look, motion and sound; one skin so far
research/<briefingId>/   dossier, staging, replay and reports for each briefing
scripts/                 validation, map and terrain generation, staging, screenshots
.claude/skills/          the research, fact-check, staging and map workflows
```

**Data and presentation are separate.** A briefing file holds history: what
was said, what was plotted and how firmly it was believed. A skin holds look,
motion and sound, and never contains a fact about a battle.

**Fog of war is in the schema.** Transcripts and map features carry only what
the staff believed at the time. Hindsight lives in the decision gate and the
replay, shown only after the order is given.

**The chart is built from open data.** Land from Natural Earth; roads,
railways, streams and place names from OpenStreetMap, filtered to what existed
at the time; relief from open elevation tiles; period maps as archive scans
fitted to the ground with control points.

**Casting is deterministic.** Each advisor's gender, accent and age are
sourced, and the same briefing always gets the same voices.

`CLAUDE.md` is the full guide to the architecture and the commands.

## Adding a battle

The corpus was researched and written with [Claude Code](https://claude.com/claude-code),
using the skills in `.claude/skills/`: `research-battle` (dossier, verification,
briefing), `fact-check-briefing`, `stage-briefing` (visuals for every sentence)
and `add-theater` (a new map). They are the best description of the standard a
new briefing has to meet.

Some generation scripts expect files this repository does not carry because
of their size: the Geofabrik OpenStreetMap extracts (in `tmp/`) and the
Normandy map scans. The research folders list where each one comes from.

## Licence

Code and the project's own text: MIT (see `LICENSE`). Archive images, map data
and quoted sources keep their own licences, some of them non-commercial: see
`NOTICE.md`. The project is non-commercial and educational.
