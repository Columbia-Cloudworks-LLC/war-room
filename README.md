# War Room

An interactive way to learn how historical decisions were made. You sit in a
commander's chair at one moment, hear your staff report with only what they
knew at the time, follow up by clicking from one advisor to another, and give
an order. Then you watch what actually happened, played out on the map.

It runs in the browser, on a desktop or laptop. There is no server and no
account, and no API key is needed to use it.

## What a briefing is

1. **The briefing.** Start with the map and the advisor’s summary. Select a
   mark for its full label, confidence and sources. Zoom in for more names.
   **Map** holds the key, terrain settings, period maps and saved views.
   **Guided reading** follows the report one sentence at a time. Choose
   **Full transcript** to jump to any sentence and see it on the map.
   Open **Follow-ups** for related reports or **Reports** for the full list.
2. **The order.** Three choices, one of which is the order that was given in
   history. Once given, it cannot be changed.
3. **The replay.** Watch the historical outcome with short captions.
   **Replay details** opens the running account, chapters and references.
4. **The debrief.** Start with your order and its outcome, then explore
   reports, alternative orders, sources and the comparison map where available.

## What is in it

46 briefings across 37 decisions, from about 2450 BC to 1945:

| Era | Decisions |
| --- | --- |
| Ancient | Lagash and Umma; Megiddo; the Tollense crossing; Troy (the landing, the wooden horse); Cannae; the Rubicon; Rome abandoned |
| Medieval | Yehuling (the Mongols and the Jin, c. 1211) |
| 19th century | Waterloo; Gettysburg; Rorke's Drift |
| Polar exploration | Scott's last expedition (three decisions) |
| First World War | Verdun (the right bank, the west bank, the reliefs) |
| Between the wars | The Emu War (sending the guns, calling it off) |
| Second World War | Poland 1939, Barbarossa, Wannsee, Operation Blue, Stalingrad (five decisions) and Operation Uranus, Guadalcanal (four decisions), Operation Overlord, Hiroshima and Nagasaki |

### Campaign Mode

Choose a campaign from the scenario screen or open its direct link.

| Campaign | Chapters | Link |
| --- | ---: | --- |
| Scott's Last Expedition | 3 | `?campaign=terra-nova` |
| Verdun | 3 | `?campaign=verdun` |
| The Emu War | 2 | `?campaign=emu-war` |
| Guadalcanal | 4 | `?campaign=guadalcanal` |
| Stalingrad, including Operation Blue and Operation Uranus | 7 | `?campaign=stalingrad` |

Each journal saves confirmed orders separately in this browser. A briefing
left before confirmation starts again at its opening. The journal follows
the historical record even if your orders differ. Full replays and reports
open in the retrospective to avoid revealing later events. Standalone play
gives an immediate replay and leaves campaign progress untouched.

At Guadalcanal you can start each chapter on either side. After your first
order, **Take the other chair** to compare both choices, **Finish with one
order** to advance, or **Save for later** to leave the first order sealed.
Reopen the journal to resume. Both orders count as one chapter.

### Across the Lines

Start on either side at Gettysburg, Waterloo, Cannae, Yehuling, Rorke's Drift
or any of the four Guadalcanal decisions. Confirm your order, then choose
**Take the other chair** to hear the other side or **Reveal history** to
go straight to your replay. Each briefing has its own date and time.

After the second order, compare both choices with the historical orders
and expand each side's reports to see what they got right or wrong.
Watch either replay and use **Compare orders** to return to both sides.
The two orders stay in memory for this visit. Reloading starts a fresh
briefing for the side in the URL.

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
With the dev server running, `node scripts/check-briefing.mjs` checks the
atlas, map controls, reader, orders, replay and debrief at desktop and phone
widths. `node scripts/check-across.mjs` exercises both
starting sides of each paired decision in Playwright Chromium.
`node scripts/check-campaign.mjs` checks the expedition journal, saved
orders, retrospective and standalone play at desktop and phone widths.
`node scripts/check-campaigns.mjs` runs the other four campaigns, including
Guadalcanal's two starting perspectives and interrupted handoffs.

Narration uses the browser's built-in speech synthesis, so the voices depend
on your browser and operating system. Chrome and Edge on a desktop give the
widest choice.

### Documentary replays

Choose **Cinema** and play to expand the map. Move over the lower-right
controls or use Tab to reveal them. Escape leaves cinema mode.

For optional on-device English narration, open **Replay details** and enable
**Local neural voice**. The first use fetches Kokoro-82M, a voice and the
WebAssembly runtime from Hugging Face and jsDelivr (roughly 100 MB).
The browser generates speech locally. No API key or recordings are needed.
Wait for **Ready** before playing to hear the current shot with Kokoro.
If a shot starts before all its sentences are ready, it uses system speech.
The worker prepares the current and following shots and keeps up to 32
spoken lines in memory. Editing a line changes its cache key. Closing the
replay releases the worker and audio buffers.

The shared renderer lives in `src/components/skins/WWIIPlottingRoom/replay/`.
Waterloo uses the Belgian Brabant landscape in `landscape.tsx`. Fields and
building footprints are illustrative. The landmarks follow replay coordinates.
To reuse the terrain, set the landscape seed, crop palette, soil tint,
hedge and grove densities, and separate terrain and lighting spans in km.
Assign the replay's named polygons to wood or orchard. The canopy is
generated in metres and stays fixed through zooms and seeks.

The optional `ranks` profile sets group spacing in km and the zoom range
(pixels/km) for the transition to individuals. Groups illustrate relative
mass. Their count is symbolic. Bespoke formations and cavalry weaving
among squares keep their individual paths.

The `direction.ts` profile selects portraits, standards, camera motion and
routes from existing events. When inserting or reordering shots, check the
zero-based cue and portrait indices for both perspectives. Other theaters
retain the original chart until assigned their own profiles.

For an overlapping maneuver, give a cue an `ensemble` of force IDs to frame
together and `routes` for the advances to emphasize. An optional `contact`
triple gives the fractions of the shot at which the camera begins closing,
settles, and starts to widen. All forces share the shot's event timeline.
Use `sentences[briefingId][shotIndex]` for the start fractions of sentences
after the first. These values must increase within (0,1). Rewrites with a
different sentence count fall back to word weights. Check both sides with
`npx tsx scripts/test-replay-score.ts`. The timeline takes durations from
local synthesis and word boundaries where available from system voices.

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
    skins/               WWII plotting room and polar expedition field journal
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
## Replay editor

Run `npm run dev` and open **Credits & tools** on the world map, then **Replay editor**. Open the relevant section for camera settings, movement or timing. **Draft** contains import, export and restore controls. A direct link such as `?editor=waterloo_1815__french` selects a briefing. The first visit opens the first shot with squares when available.

### Marching and crowds

Choose infantry, cavalry, people or animals in the force list. Set **Block**, **Line**, **Staggered** or **Crowd** as the opening layout. Use **Move to…** for a new destination. For an existing move, **Destination…** changes the endpoint and **Add bend…** inserts a waypoint before it. Trace the road in order from A to B. Roads are drawn on the map and the route is hand-plotted.

Pick the number abreast and press **Field → road → field**. This replaces the selected group's formation keys in this shot, using the opening layout at both ends. The preset times the changes against its first MOVE. With no MOVE, it rehearses in place. Use **↺** to watch the whole shot. Select any percentage to edit that layout and its timing, or scrub and press **+ Here** to copy the preceding layout at a new time. Repeating a layout at two times holds it between them. To end the shot in column, delete the final field key.

**Files** sets how many stand side by side. **Marks** controls the number of representative figures before losses, separately from the group's historical strength. For six full ranks of eight choose 48 marks and eight files. **Break every** and **Extra gap** separate groups of ranks. Set **Disorder** to zero for straight ranks or raise it for a crowd. Disable **Follow route** to set a compass bearing. The final layout carries into later shots until replaced. Existing FORM events supersede the layout, and cover, dispersal and special animations can take precedence.

The data is in `shot.formations`, one track per force, each storing a mark count and increasing fractional key times beginning at 0. Run `npx tsx scripts/check-formations.ts` to check geometry, seeking and validation.

### Reveals and drafts

For a Waterloo rehearsal, choose **Reveal squares at 40%**, then **↺** to play the shot from the start. Drag the gold cue slider to move the reveal. Scrub across the cue to check the silhouettes and lettering. **Watch from here** opens the actual player paused at the start of this shot. Check the narration too, since the words may give away a surprise before the chart does.

Each cue is a shot-local direction. For example, `"reveals": [{"forces":["maitland","alten"],"atFraction":0.4}]` keeps two markers and their associated actions out of view until 40% of the shot. The underlying formation continues to change. Earlier shots, captions, annotations and ground remain visible. This is manual staging and makes no claim about terrain sightlines.

Add shots or scenes within an existing replay. Set the narration and select sources before leaving. Only valid drafts autosave, one per briefing per browser origin. Export to keep alternate cuts. Import with the same briefing open. **Original** restores the published cut and can be undone during the session.

For a small authoring handoff, expand **Scene and shot data** and copy just the shot, along with its briefing ID, scene and shot number. Paste a replacement there to validate and try it. For publication, transfer the reviewed edits into the research generator or `research/<briefingId>/replay.json`, preserving its place references and dossier claims. Exported drafts contain resolved coordinates and sources and cannot replace the research file. Check new claims, run `npm run stage -- <briefingId> --check`, then stage and validate the corpus. Run `npx tsx scripts/check-reveal.ts` for the Waterloo cue regression check.
