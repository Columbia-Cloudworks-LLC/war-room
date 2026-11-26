---
name: stage-briefing
description: Stage a War Room briefing sentence by sentence, so that every spoken sentence shows something: a highlight on the chart, a pencil gesture, a period map under the plots, an archive photograph, or a hand-drawn reconstruction. It sources archive images and period maps from free online collections, georeferences the maps, writes research/<id>/staging.json and exhibits.json, merges them into public/corpus/<id>.json with `npm run stage`, and checks the result by screenshot. Use this whenever a briefing has no `beats`, when the user asks for maps, photographs, intelligence material, diagrams, visuals, highlights or animation for a briefing, as the staging step of `research-battle`, or when a transcript has been edited and its beats no longer line up.
---

# Stage a briefing

A staged briefing shows what the advisor would show while saying each sentence. The data lives in the briefing; the look and motion live in the skin.

- `briefing.exhibits`: things laid on the table. **ARCHIVAL** (a real image from an archive, shown as it is) or **RECONSTRUCTION** (a NOTE, TABLE or DIAGRAM the skin draws in pencil from sourced facts, always labelled as a reconstruction).
- `node.beats`: exactly one `SentenceBeat` per sentence of `node.transcript`, in order. A beat is stateless and says everything shown for its sentence: `focus` (plotted features), `gesture` (POINT, CIRCLE, SWEEP, TRACE, SPAN, MOVE, SIGNAL, and for animals SCATTER and MIGRATE; a gesture may be followed by another with `then`, and marked `earlier` when it tells of the past), `frame` (camera), `exhibit` (+ `highlight` lines, rows or marks), `underlay` (georeferenced period-map sheets under the plots), `weather` (a weather picture laid over the chart, see section 4).
- `briefing.weather`: weather pictures the skin draws like a rainfall radar: rain, storm, snow, cloud, fog, wind, dust, mud, heat or a fair spell, each with an intensity and an extent, in one frame or several (a forecast that plays as a loop).
- `briefing.commander`, `briefing.flag` and each advisor's `portrait`: who the user plays, the national flag of the date, and a likeness of everyone who speaks, from `research/<id>/portraits.json` (section 2b).

Types and their doc comments: `src/types/briefing.ts`. Rules enforced: `src/lib/validateBriefing.ts`. Worked examples: `research/gettysburg_1863__union/` and `__confederate/` (a single battlefield, both sides: `staging.json`, `exhibits.json`, `georeference/`, `portraits.json`); `research/waterloo_1815__anglo_allied/` (messages and marches: seven SIGNALs, MOVEs, `then` chains, archival prints); `research/normandy_1944__allied/` (a forecast as weather loops); `research/poland_1939__german/` (continental scale, no period map: papers on the table for nearly every sentence); `research/emu_war_recall_1932__australian/` (HERD, SCATTER, an archive series).

**Never hand-edit beats, exhibits, weather or portraits in `public/corpus/*.json`.** They are generated from the research files by `npm run stage`, which overwrites them. Where the briefing itself is built from `research/<id>/spec.py` (CLAUDE.md lists which), transcripts and the `editorialNote` are edited there and rebuilt, then staged again.

## How much to show

The existing briefings set the standard (`.claude/skills/research-battle/references/depth.md`; measure with `python3 .claude/skills/research-battle/scripts/depth.py <id>`):

- every node staged, 40 to 55 beats in all;
- a paper or picture on the table for 80 to 100% of sentences, held across the sentences that read from it;
- a gesture on 30 to 60% of sentences, of three to five kinds: if every gesture is a POINT, the sentences about marches, messages and the past have not been read closely (rule 7);
- 4 to 13 reconstructions; 1 to 5 archive photographs, prints or documents; for a single battlefield 1 to 4 georeferenced period maps;
- a weather picture wherever weather is spoken of; a portrait for everyone and a flag.

What cannot be sourced is not shown. When a sentence could show more than the dossier supports (a march with no waypoints, a message with no sender), go back to the sources for that one fact, with a targeted scout and three verifiers if it is HIGH, before settling for a POINT. Where nothing is found, say so in the report: ten briefings have no period map and three have no archive image, each with what was searched.

## Rules that do not bend

1. **Sourcing.** Everything shown is a fact. A reconstruction may contain only what a usable dossier claim supports (`usableClaims` in `scripts/lib/dossier.ts`), in the source's own words where possible and in quotation marks when quoted. A gesture's `note` is a fact too. An archive image needs a dossier source and a claim quoting its catalogue record (title, maker, date), and its caption, credit, id and filename say only what that quote says (not what the claim's own text adds: "the day of the landing" and "cloth-backed" were both cut). Cut what cannot be sourced; never draw a plausible guess. Nothing is AI-generated, with the one exception of a portrait of a person no archive shows (section 2b), which the skin marks "AI".
2. **Licences.** Public domain, open licences (CC0, CC BY, CC BY-SA), or terms that allow non-commercial or educational use (CC BY-NC and its variants, an archive's own non-commercial licence), from a catalogue page anyone can open. War Room is non-commercial and for educational purposes only (the project owner's decision, November 2026), so a non-commercial restriction is not a reason to reject an item. Record credit, the licence in the archive's own words and the page URL in `image`, quote the archive's terms of use in a dossier claim, follow any credit or link-back it asks for, and say in the `editorialNote` which exhibits are under non-commercial terms. Still not usable: "all rights reserved", items with no stated terms at all, and anything a site refuses to serve to an automated client.
3. **Fog of war.** Show only what the speaker could have shown at the decision moment.
   - A period map must predate the moment. Post-battle surveys (Bachelder, Warren, the Official Records Atlas, a staff officer's sketch made afterwards) are hindsight.
   - A photograph made afterwards may show a place or people, never an outcome: open the full frame, and reject or crop out the dead, wreckage, graves and damage you can identify. Say what you cut. Set `afterTheFact: true`; the skin prints "made afterwards". One dated only by year or month cannot be called before or after: treat it as after, and tie it to no event. A present-day photograph of an ancient field is a place, marked the same way; a museum object not tied to the armies is not an exhibit.
   - An exhibit shown on a sentence says the two belong together. Do not lay a group photograph on the sentence naming a man who is not in it, or focus a headquarters for a corps that was elsewhere.
   - A view only the enemy could have seen (a photograph from his lines) is not the speaker's material.
4. **Gestures point at real places.** A ref is a plotted feature (`{ featureId }`) or a named point from the gazetteer (`"@key"` in staging.json `places`). Never invent a unit position, a start line or an axis of advance to have something to point at. A SWEEP or SPAN implies a route or a distance: use one only when both ends are named by the sentence (or its sources) and the movement itself is sourced. If in doubt, POINT. A question, a choice or a destination not yet set out for is a POINT at each place, not a SWEEP. A CIRCLE's radius is a drawing device, not a fact: keep it tight round the place named.
5. **Weather is sourced; only its outline is reconstructed.** A weather picture is the one place a plausible shape is allowed, by the project owner's decision (November 2026). What must come from a usable claim: the kind of weather, how hard, when (`basis` and each frame's `label`), the places or region it is said to touch, and any direction (`headingDeg`: give one only where the source names it, "from the west", "the wind that blows from Mount Vultur"). What you may reconstruct: the extent around those places (`radiusKm`, `widthKm`), kept modest. The skin draws soft cells inside it and prints that the outline is a reconstruction. A forecast is FORECAST, never OBSERVED, and shows what was expected, not what the weather then did.
6. **Every sentence shows something, and it is what the sentence is about.** If nothing fits, focus the feature the speaker stands at rather than decorating.
7. **Movement moves, word travels, and the past looks like the past.** Read every sentence for a verb of going or of telling.
   - A force that went somewhere is a `MOVE`: `refs` are the start, any places the sources say it passed, and the end; `mover` (a plotted UNIT) or `side` says whose it is. `leg` says how far it got: `ARRIVED` (default), `BOUND` (set out, not there yet) or `RECALLED` (set out, ordered back, returned; the skin shows the order reaching it). Every place is sourced; the skin draws the track between them as approximate. Go back to the dossier for waypoints (verify a HIGH claim before using it) so a track does not run straight across land. An intention or a threat is still a `SWEEP`.
   - An order, report or sighting sent from one sourced place to another is a `SIGNAL` (`refs`: sender, receiver; the view widens to hold both, even off the theater). When only the receiving place is sourced, give that one ref. When neither end is sourced there is no envelope: do not guess who sent it. A recollection or a belief is not a message.
   - A sentence about something before the briefing's moment gets `earlier` on its gesture, with when in the sentence's own words ("October", "last night"). The skin draws it broken and dull with that date on a slip, and stands the present plots back. Do not `focus` a unit's present position for a sentence about its past.
   - The pointer (crosshair) is the skin's and follows the beat: it shows only for a present-tense beat about one place (one `focus`, or a POINT or CIRCLE on one place). Do not add a focus just to have one; an exhibit alone is a full beat.
   - `then` chains up to three gestures for a sentence that tells things in order ("was ordered back; he sailed again this afternoon").
   - Where a plotted feature stands at a place, refer to it by `featureId` rather than a `places` entry, so two labels do not sit on each other.
8. **Animals are not formations.** A plotted `HERD` breaking up is a `SCATTER` (one ref, the HERD feature), only where the speaker has seen or been told it happened. A seasonal movement of animals is a `MIGRATE`: `flows`, each a list of places from where they come to where they go (`refs` optional, for places to ring); it is as exact as the sources that name its ends, and no more.

## The tools

```bash
npm run stage -- <id> --sentences   # every node's sentences, numbered, with the beats they have now; feature ids and overlays
npm run stage -- <id> --check       # merge research/<id>/{staging,exhibits}.json and validate, without writing
npm run stage -- <id>               # merge, validate, write public/corpus/<id>.json (adds cited sources from the dossier)
npm run shoot -- <id> [--node n] [--sentence 0,3] [--frames 1] [--gate] [--all]   # screenshot each sentence, several frames through its animation, into research/<id>/.shots/
npm run georeference -- research/<id>/georeference/<exhibitId>.json   # affine fit of a map scan; prints the block and misfits

# Shared cache and lookups (research/.cache/, used by you and by every subagent; see section 2)
npm run -s archive -- search "<query>" "<query>" [--maps]   # Commons + Library of Congress candidates: date, maker, licence, size, description
npm run -s archive -- info <ref>                            # the catalogue record's words, files on offer, a dossier source stub
npm run -s archive -- get <ref> [--out file] [--long px] [--region x,y,w,h]   # preview, or the delivered image scaled/cropped by the archive
npm run -s gaz -- build <area> --theater <THEATER_ID> | --bbox=W,S,E,N       # one OpenStreetMap download per area
npm run -s gaz -- find <area> "<name>" … | cross <area> "<stream or road>" "<road>" | near <area> lat,lon   # instant, offline
npm run -s fetch -- <url> [--text] [--grep "words"] [-o file]                 # cached, rate-limited fetch: use it instead of curl
```

`shoot` takes a briefing id, a battle id (every side) or words from the title. A whole run (about two minutes) shoots every sentence early, midway and settled (a MOVE, a SIGNAL or a `then` chain gets a frame in the middle of each link; a weather loop one more), then the opening, the gate, each outcome and the corrected plot turning over. The page's clock is stepped by hand, so each frame is the picture at the time printed on it. Read `research/<id>/.shots/index.md` first: it lists the flags (`STILL`: nothing on the chart moved while the sentence played, wrong when the beat has a gesture, frame or weather; `SAME AS PREVIOUS`: the settled chart is the last sentence's to the pixel; and, measured on the page itself, `OVERLAP`: two pieces of lettering print over each other; `UNDER THE TRAY`, `UNDER A PANEL`, `OFF THE CHART`: a plot the beat focuses or points at, or the pencil's own lettering, is hidden, which a `frame` or a shorter paper usually cures; `HIGHLIGHT CUT OFF`: a picked line of the paper is not wholly in view) and the contact sheets, `sheets/<node>-<p>.jpg`, two sentences each with every frame, the sentence and what its beat asks for. Look at every sheet; open a full-size frame (`<node>-<nn>.png` settled, `<node>-<nn>.<k>.png` the others) where lettering or a crop needs a closer look. `index.html` is the same on one page for the owner. A second run shoots only the reports whose data, or the skin, changed since the first (`--all` shoots everything; `--node` always shoots the nodes named), so after a fix just run it again and read the flags. It shoots four nodes at a time (`--jobs`), starts its own dev server and needs a Chromium in `~/.cache/ms-playwright` (or `CHROME_PATH`); run `npx playwright install chromium-headless-shell` once if it says there is none.

## 1. Read the briefing as sentences

Run `--sentences`. For each sentence write down what the speaker would do with his hands: tap a place, run a finger along a road, lay down a paper, turn to the other map. Note which features are on which overlay: a feature on `ENEMY_DISPOSITIONS` cannot be focused or referenced on a node whose overlay is `NONE`; point at the place with a `places` entry instead.

## 2. Find archive material (warm the cache, then subagents)

Archive agents used to spend most of their time waiting on the network and rewriting the same download scripts: an Overpass query averaged 90 s (and the public servers are often at capacity for minutes), a Library of Congress search 30 s, and every agent, verifier and fact-checker fetched the same pages again. So do the slow, shared downloads **once, yourself, before any agent starts**, and hand the agents the results:

1. **Gazetteer** (in the background, while you do step 1): `npm run -s gaz -- build <THEATER_ID> --theater <THEATER_ID>`. If the region's Geofabrik extract is in `tmp/`, add `--pbf tmp/<region>.osm.pbf` and it takes seconds; if it is not and the area is new, ask the user to download it (give the download.geofabrik.de page link and filename) rather than wait on Overpass. If the period map covers a smaller or different area than the theater, build that box too (`--bbox=W,S,E,N`, any name). Up to 1.5 square degrees it includes every named road, stream and railway with geometry, which is what control points are made of (`gaz cross`). Check `npm run -s gaz -- list` first: a theater built for an earlier battle is already there.
2. **Candidates**: one `npm run -s archive -- search` with every query you can think of (each place, person and paper the advisors name; with `--maps`, the county, region and "seat of war"), output saved to `research/<id>/archive-candidates.txt`. All queries run together and are cached, so a second side or a later agent pays nothing. Other archives (NARA, national libraries, museum APIs) have no search command yet: agents reach them with `npm run -s fetch`, which caches and rate-limits them the same way.
3. **Agents**, on `model: sonnet`, in the background while you write reconstructions and beats, with the prompts in `references/agent-prompts.md`: **one photograph agent per briefing, separately one map agent per period map worth georeferencing, and one portrait agent (section 2b).** Photographs are quick; a georeferenced map is the long job, so they must not queue behind each other in one agent. For both sides of one battle, the second side reuses the first side's files instead of searching again.

Reference the exhibit ids you expect and the `--check` run tells you what is still missing. The agents deliver images in `public/exhibits/<battleId>/`, `research/<id>/exhibits.json`, georeference files, and new sources and claims in the dossier (two agents on one dossier: tell each to append with a script that re-reads the file, never to rewrite it from memory).

What it should look for, in order: period maps the staff could have held (county and state maps, ordnance sheets) to lay under the chart; a small-scale period map when the talk reaches places far off the theater; photographs of the places and people named, made at or near the time; and, where an archive holds them, the papers themselves (an order, a signal, a newspaper page, a period print: `kind: DOCUMENT`, `provenance: ARCHIVAL`, as Waterloo's Rijksmuseum etchings are). Typical yield for a well-photographed battle: one to four maps per side and three to five photographs; an archive with a series on the event can give a dozen (both Emu War briefings). For battles before photography expect maps and engravings only, and lean on reconstructions.

Where to look beyond Commons and the Library of Congress (through `npm run -s fetch`): the U.S. National Archives catalogue (public domain, captured records included); Bundesarchiv pictures on Commons (CC BY-SA 3.0 de: cite the Commons file page and credit as the licence requires); the Rijksmuseum and the Met (CC0, with APIs); national libraries' digital collections (Gallica, the State Library of Western Australia); the Polish National Digital Archives; the Nuremberg document scans at Harvard. Also usable since November 2026 (non-commercial terms; state them exactly): Imperial War Museums' non-commercial licence, the David Rumsey Map Collection, Mapster's scans of German and Polish army maps (igrek.amzp.pl). Commons images carrying the Italian cultural-heritage notice ({{Italy-MiBAC-disclaimer}}) are usable too, by the owner's decision of November 2026: the notice is not a copyright restriction but Italy's rule that reproducing state-held heritage for commercial gain needs the ministry's authorisation, and it permits personal use and study. Quote the notice in the exhibit's dossier claim and say in the `editorialNote` that the image carries it. Still not usable: anything with no stated terms. Maps drawn for a later official history or atlas (the U.S. Army studies, West Point atlases) are public domain but hindsight: never an underlay or something the speaker shows. A later scholarly reconstruction may go under the plots only by the project owner's decision, named as such with verified claims (Kromayer's Cannae).

Sober material stays sober: for a regime's high command show documents, maps, tables and portraits, never propaganda imagery used for effect.

Both sides of one battle share images and catalogue claims; when a caption is corrected on one side, correct it on the other (the Waterloo captions drifted apart until a follow-up). An exhibit no beat shows is dropped by the merge with a warning: delete its file from `public/exhibits/` too, or find the sentence it belongs to, but do not attach it loosely just to keep it.

Lessons from the Gettysburg run, already in the prompt:
- Facts printed on the image but not in the catalogue text (a map's edition and imprint, a print's plate inscription) can be sourced: quote them in a claim with `printedOn: { imageUrl, region }` (see `Evidence` in `scripts/lib/dossier.ts`), then put the claim through 3-vote verification (verifiers download the full image and crop the region). `check:sources` reports such evidence ON_IMAGE and trusts it only once VERIFIED.
- Wikimedia Commons serves images freely only at its standard thumbnail widths (250, 330, 500, 960, 1280, 1920 px); a request for the original file or any other size is answered with HTTP 429 and a ten-minute wait. `archive get` asks for the standard width nearest `--long` and prints what it got; never fetch `upload.wikimedia.org` directly. (Seven staging agents and a portrait agent lost about an hour to this before it was found: a 429 that repeats is a reason to read the error page, not to wait.)
- Library of Congress item pages return 403 to scripts: cite `https://www.loc.gov/item/<id>/?fo=json` in the dossier and put the human page in `image.pageUrl`. Its IIIF service crops and scales on the server; some photograph items only serve the master TIFF.
- A map mounted in sections (cloth-backed sheets with gaps) cannot take one affine fit. Split it into one exhibit per sheet; a beat's `underlay` takes the list.
- Fit with at least 8 well-spread, firmly identified points; judge with hold-out points; report the RMS without flattering it. Minor streams on old county maps are drawn loosely: use them as checks, not control points.
- Check a gazetteer hit is the thing itself: a Nominatim "Culp's Hill" was an information board 690 m from the summit. `gaz find` prints each hit's OSM type (use the `natural=peak` node for a hill, the `place=` node for a town) and `gaz near` shows what else sits at a point.
- Nominatim and Overpass rate-limit quickly when several agents call them. Agents use the local gazetteer; only a place it lacks goes to Nominatim, through `npm run -s fetch` (which queues the requests).

## 2b. Portraits and the flag

Every briefing shows the commander's portrait with the flag behind it in the header, and each advisor's portrait above the transcript; the debrief credits every image. They come from `research/<id>/portraits.json` (`PortraitsFile` in `scripts/stage-briefing.ts`), merged by `npm run stage`. Give `references/portraits.md` to one agent per briefing (a second side or a later battle with the same people reuses the files). In short:

- **Everyone gets one.** An archive likeness first, close to the date, never one that shows the outcome; a disputed or later rendition with an `identification` note; a `crop` to a 4:5 head and shoulders.
- **No rendition of any kind:** the agent lists the person under NEEDS GENERATED PORTRAIT with a sourced basis (sex, age, origin, rank, dress). Add an entry to `research/portraits-to-generate.md` in the form already there (path, sourced and unsourced facts marked, a prompt, a style that cannot be mistaken for an artefact). The user generates it; ask which tool made it, then add `generated: { model, basis }`, and the skin marks it "AI" and the debrief names the tool.
- **The flag** is the one in use on the decision date, with a claim that says so; a state with none gets none unless the user picks a modern emblem, named as modern and unofficial.
- A blocked download is handed to the user (name, the archive's page, the path to save to; they drop it in `tmp/`), never worked around.

## 3. Write the reconstructions

Use a reconstruction where the advisor would hold a paper no archive image shows: minutes, a tally, the questions put to a council, a dispatch, a sketch of a line.

- `NOTE`: a heading and lines, **one fact per line**, so a beat can highlight the one being spoken. Three to nine lines, each short: a long line overflows the tray.
- `TABLE`: columns and rows of strings; rows are highlightable. Keep cells short; the tray is narrow. Use one wherever the advisor reads figures: a return of strength, guns against guns, days of supply, a timetable.
- Build one paper per report or topic and keep it up while the advisor reads from it. The fullest briefings have ten or more (Normandy 13, Poland 11) because each advisor's source documents were researched line by line.
- `DIAGRAM`: up to about eight marks (POINT, LINE, ARROW, AREA) in real coordinates; the skin frames them north-up. Coordinates come from the gazetteer, plotted features or the generated terrain (for a road's line), never estimated.
- `kind` is DOCUMENT or SKETCH (PHOTOGRAPH and MAP must be ARCHIVAL). The caption says what it is drawn from, and names a contested source as contested.
- Every exhibit must be shown by at least one beat. Reconstructions go in `staging.json`; archival ones in `exhibits.json`.

## 4. Write the beats

`research/<id>/staging.json`:

```json
{
  "briefingId": "gettysburg_1863__confederate",
  "places": { "round_top": { "lat": 39.786749, "lon": -77.2394101, "label": "Round Top" } },
  "exhibits": [ /* RECONSTRUCTION exhibits */ ],
  "beats": {
    "ops_longstreet": [
      { "gesture": { "kind": "POINT", "refs": ["@round_top", "@little_round_top"], "note": "the Federal left" }, "underlay": ["map_adams_1858"] },
      { "focus": ["cs_seminary"], "exhibit": { "exhibitId": "doc_longstreet_objections", "highlight": [1] } }
    ]
  }
}
```

Patterns that worked:

| The sentence… | Show |
|---|---|
| opens a node ("General, …") | focus where the speaker stands; a photograph of the place if there is one |
| reads a list (minutes, objections, returns) | one NOTE or TABLE kept on the table across consecutive sentences, `highlight` moving to the line being spoken |
| gives a number (strength, guns, miles) | highlight that line; SPAN only between two sourced ends |
| names a threat or a proposed movement | SWEEP between the places the sentence names, `note` in its own words |
| tells of a force that went, is on its way, or was called back | MOVE through its sourced places, `leg` ARRIVED, BOUND or RECALLED, `mover` the plotted unit |
| tells of an order, report or sighting sent | SIGNAL from sender to receiver (or the receiving place alone), with the paper as a NOTE in the tray |
| tells what happened earlier ("yesterday", "in October") | the gesture with `earlier` in the sentence's words; no focus on present positions |
| tells two things in order | `then` (up to three gestures) |
| tells of animals breaking up, or of where they come from each season | SCATTER on the HERD; MIGRATE with `flows` |
| names a line (road, ridge, front, railway) | TRACE a ROUTE/FRONT feature, or gazetteer places along it |
| talks about the ground at battlefield scale | `underlay` the period map |
| reaches a place off the theater (a distant base, a capital) | an archival small-scale map or a DIAGRAM in the tray; a gesture there would run off the chart |
| is a question or a choice between options | POINT at each option's place, `note` as the question |

**Weather.** Whenever a sentence speaks of weather or of the ground it left (rain, storm, snow, wind, cloud, fog, dust, mud, heat, a fair spell), by any advisor, add `"weather": { "weatherId": "…" }` to its beat alongside whatever else it shows, and define the picture in `staging.json` `weather`:

```json
"weather": [
  {
    "weatherId": "wx_break", "title": "The break behind the front", "basis": "FORECAST", "sourceIds": ["tna_stagg_story"],
    "frames": [
      { "label": "Monday 5 June, before dawn", "systems": [
        { "systemId": "front_rain", "kind": "RAIN", "intensity": "HEAVY", "path": [{ "lat": 52.4, "lon": -0.9 }, { "lat": 48.0, "lon": -4.3 }], "widthKm": 170, "headingDeg": 80, "label": "The front" } ] },
      { "label": "Monday evening", "systems": [
        { "systemId": "break", "kind": "FAIR", "intensity": "MODERATE", "position": { "lat": 50.0, "lon": -2.4 }, "radiusKm": 230, "label": "Fair interval" } ] }
    ]
  }
]
```

- A system lies round a point (`position`, `radiusKm`) or along a line (`path`, `widthKm`: a front, a coast, a wind's track). `label` is a few of the source's words ("Wind force 3 to 4").
- One frame is a still. Several are steps in time: the skin moves a system from one frame to the next when both use the same `systemId`, and fades in or out those only one has. A beat with no `frame` plays the loop; `"frame": 1` holds on that frame, for a sentence about one moment of a forecast.
- `basis`: OBSERVED (reported), FORECAST (expected), SEASONAL (what the season usually brings). `sourceIds`: the sources of the claim the sentence rests on.
- Skip sentences that only use a weather word (a criterion such as "the Navy can manage force five", "in dry weather the bar can be forded").
- Worked examples: `research/normandy_1944__allied/staging.json` (a forecast in two loops), `waterloo_1815__french` (rain, then soaked ground), `cannae_216bc__carthaginian` (a wind with a sourced direction, and its dust).

- `frame` only when the sentence needs a different view; the skin already widens a frame so every ref and focus is on the chart and clear of the exhibit tray.
- Consecutive beats that name the same exhibit keep it on the table; changing exhibit every sentence is tiring to watch.
- After a transcript edit, `--sentences` again: beats are matched by position.

## 5. Merge, look, fix

```bash
npm run stage -- <id> && npm run validate:corpus && npm run typecheck
npm run shoot -- <id>
```

Read `index.md`, then open every contact sheet (Read tool) and check every sentence, in motion as well as settled (the marker is on its track midway, the envelope is between sender and receiver, the camera is going where the sentence goes): the thing pointed at is on screen and not under the tray (at zoom 1 the tray covers the east of the chart: give such a beat a `frame`, or a shorter paper); highlights land on the line being spoken; no line of a paper runs off the tray; the underlay lines up with the plots and terrain; labels do not collide badly; each portrait's crop frames the face; nothing shown gives away the outcome. Fix staging.json and re-run for the nodes you changed (`--node`). If the chart itself is wrong (rivers missing, a frame that hides the action), report it rather than patching the skin.

Then update the briefing's `editorialNote` (in `spec.py` where the briefing is built from one) to say what is archival (and from where), what is reconstructed, that photographs made afterwards are marked, how well the period maps fit (the hold-out errors, not only the RMS: "20 to 60 metres" was claimed where hold-outs reached 224), that weather outlines are reconstructions, any generated portrait and uncertain identification, and that roads and relief on the plain chart are modern open data. Run `npm run stage -- <id>` again after editing the briefing so nothing is out of step.

Last, `python3 .claude/skills/research-battle/scripts/depth.py <id>`: clear MISSING, and answer each LOW and LOOK AT line from the dossier or with a reason in the report.

When a transcript is reworded later, keeping its number of sentences keeps the beats aligned; then re-read each beat against its new sentence.

## 6. Fact-check

Run the `fact-check-briefing` skill as a subagent over the briefing; its step for exhibits and beats audits this work. Apply its fixes in the research files (staging.json, exhibits.json, dossier), never in the corpus file, and merge again.
