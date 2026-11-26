# War Room

An interactive historical briefing player. You sit in a commander's chair at one
decision moment, hear your staff report with only what they knew at the time,
follow up through keyword links between advisors, then give an order and see
what was true.

Vertical slice: **Southwick House, 5 June 1944, 0415 hours** (Eisenhower's
launch decision, Allied side).

## Run it

```bash
npm install
npm run dev              # http://localhost:5173, no API key needed
npm run validate:corpus  # checks every briefing and the voice casting
npm run build            # typecheck + production build
```

## How it is put together

```
public/corpus/
  manifest.json                  BattleManifest[]: what exists
  normandy_1944__allied.json     one FactionBriefing (hand-written seed)
src/
  types/briefing.ts              the data contract; no presentation in here
  lib/
    castingDirector.ts           seeded role -> voice assignment
    validateBriefing.ts          runtime checks shared by app and compiler
    corpus.ts                    fetch + validate
    transcript.ts                sentences and keyword-anchor runs
    sentences.ts                 the sentence splitter everything counts in
    staging.ts                   resolves a sentence's beat for a skin
    weather.ts                   where each weather system is between two frames
  audio/narrator.ts              engine chain: R2/S3 clips, then Web Speech
  hooks/
    useBriefingPlayer.ts         navigation state, skin-agnostic
    useNarration.ts              speaking state and sentence sync
  components/skins/
    index.ts                     registry keyed by eraSkinId
    WWIIPlottingRoom/            map, transcript, decision gate, basemap
      basemaps/terrain/          generated roads, streams, rail and contours
      staging/                   gestures, exhibit tray, terrain layer
public/exhibits/<battleId>/      archive photographs and period-map scans
scripts/
  compile-battle.ts              offline compiler (Anthropic SDK)
  validate-corpus.ts
  make-terrain.ts                inland terrain from OpenStreetMap + elevation tiles
  georeference.ts                fits a period-map scan to the ground
  stage-briefing.ts              merges staging research into a briefing
  shoot-briefing.ts              screenshots each sentence for review
```

**Data and presentation are separate.** A briefing JSON holds history: nodes,
transcripts, coordinates, what was plotted and how firmly it was believed. A
skin holds look, motion and sound. Nothing in `src/types` or `src/lib` imports
from a skin, and a skin never contains a fact about a battle.

**Fog of war is in the schema.** Transcripts and `mapFeatures` carry only what
the staff believed (`confidence`: CONFIRMED / PROBABLE / SUSPECTED, and
`allegiance: NOTIONAL` for deception formations). Hindsight lives only in
`decisionGate`, which the UI reveals after the order is given.

**Every sentence shows something.** A staged node carries one `beat` per
sentence: plotted features to bring forward, a pencil gesture (point, ring,
sweep, trace, measure), a camera frame, an exhibit to lay on the table, or a
period map to slide under the plots. Exhibits are either archive items shown
as they are (public domain, openly licensed or licensed for non-commercial use, credited, cited, and flagged if
made after the decision moment) or reconstructions the skin draws in pencil
from sourced facts and labels as such. The skin follows the narration sentence
by sentence; with the voice off, click any sentence to see what goes with it.
When a sentence speaks of weather, the beat lays a weather picture over the
chart, drawn like a rainfall radar in the chart's own colours: banded rain and
storm cells, cloud, fog, dust, wind arrows, soaked ground, heat, or the outline
of a fair spell. A forecast of several frames plays as a loop with its time
label, and the "W" button keeps the last picture up. What the weather was, when
and where is sourced; its outline is a reconstruction and the legend says so.
Both Gettysburg briefings are staged. Staging is authored in
`research/<id>/staging.json` and `exhibits.json` and merged into the briefing
with `npm run stage`; `npm run shoot` screenshots every sentence for review.
See the `stage-briefing` skill.

**The chart is built from sourced layers.** Land is Natural Earth. Roads,
railways, streams and contours come from OpenStreetMap and open elevation
tiles (`npm run make:terrain`): modern alignments of roads that existed at the
time, chosen by name, with later building left out. Period maps are archive
scans fitted to the ground with control points (`npm run georeference`); the
map prints how far out the fit is.

**Casting is deterministic.** `castingDirector.cast()` hashes `briefingId`
(FNV-1a), seeds a PRNG, shuffles the voices allowed by `accentPool`, and deals
one per role. Same briefing, same voices, and never the same voice twice. It
throws if the pool is too small.

## Audio

With no configuration the browser's Web Speech voices read the reports, one
utterance per sentence so the transcript highlight stays in step.

To use pre-rendered clips, set `VITE_AUDIO_BASE_URL` to a bucket or CDN and
upload one file per node per voice:

```
{VITE_AUDIO_BASE_URL}/{briefingId}/{nodeId}.{voiceId}.mp3
e.g. .../normandy_1944__allied/wx_forecast.gb-calder.mp3
```

A missing clip falls back to Web Speech. `VoiceProfile.providerVoiceIds` is
where each cast voice maps to an ElevenLabs or OpenAI voice for a render
script; that script is not written yet. To call a TTS API live instead,
implement `NarrationEngine` and add it to the chain in `createNarrator`.

## Compiling a new briefing

```bash
cp .env.example .env     # add ANTHROPIC_API_KEY
npm run compile:battle -- --battle "Operation Overlord" --date 1944-06-05 \
  --faction "German Seventh Army" --moment "Whether to raise the alert on the night of 5 June"
npm run compile:battle -- --battle "..." --date ... --faction "..." --dry-run   # show the request only
```

The script sends a JSON Schema through `output_config.format`, reshapes the
result into a `FactionBriefing`, validates it, retries with the error list if
validation fails, then writes the file and updates `manifest.json`.

Two things to know:

- Structured outputs need `additionalProperties: false` on every object, so
  the `nodes` map travels as an array and is keyed afterwards.
- The schema guarantees shape, not truth. Treat compiled briefings as drafts
  and check them against sources.

## Limits of this slice

- One basemap, `ENGLISH_CHANNEL`, with a hand-simplified coastline. A battle
  elsewhere needs new geometry in `skins/WWIIPlottingRoom/basemaps/` and its id
  added to `THEATER_IDS`, or a move to tiled maps.
- Map labels are not de-cluttered beyond a few simple rules.
- Speeches in the seed file are reconstructions, as its `editorialNote` says.

## Licence

Code and the project's own text: MIT (see `LICENSE`). Archive images, map data and
quoted sources keep their own licences, some of them non-commercial: see `NOTICE.md`.
