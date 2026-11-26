# Trace brief: reading the Atlantic Wall off the period sheets (D-Day detail pass)

The D-Day briefings draw the defences as field works. A path or position is marked SURVEYED, with
the sheet's name, only when it is traced from a georeferenced period sheet; you make those traces.
You add nothing the sheet does not print and you tidy nothing into something it is not.

Read first: `research/normandy_1944__common/works/maps-*.md` for what each sheet is (the entry for
your sheets, and the "Notes for the tracers" in `maps-loc-nara.md`: grid, dates, the confirmed /
not confirmed colours and the `?`, `u`, `!`, `u/c` marks); `src/types/briefing.ts` for
`WORK_KINDS`, `OBSTACLE_KINDS`, `Fieldwork` and `Shore` (the data your traces become).

**Whose knowledge a sheet is decides where its traces may be shown**, so record it on every sheet
and every claim:
- `ALLIED_BEFORE`: Allied intelligence printed before 6 June 1944 (the Task Force 122 sheets, the
  GSGS 4347 "Defences" sheets, the April assault map of Pointe du Hoe, the May inundation plan).
  Claims are timeframe AT_THE_TIME: this is what an Allied staff had plotted. It is NOT evidence of
  what was really there, and it is hindsight for a German staff.
- `AFTER`: drawn or photographed after the landings (the Army histories' maps, the 1947 IGN air
  photographs). Claims are HINDSIGHT.
- A wartime air photograph (the RAF's of Merville, c. May 1944; the 25 April strike photograph of
  Pointe du Hoc) is AT_THE_TIME for what it shows; say exactly what can be seen, no more.

## 1. Georeference each sheet

- Look at the sheet: `npm run -s mapcrop -- <image> --out <png> [--region x,y,w,h] [--scale n] [--grid 100]`
  (from the repo root) cuts a piece with a grid labelled in the image's own pixels. Read the PNG
  with the Read tool. Work in pieces of about 600 px a side, so a position can be read to 2 or 3 px.
  **Orientation:** several beach sheets are drawn with the sea at the bottom (Omaha: north at the
  bottom; Utah: north to the left; the Pointe du Hoe assault map: its arrow points down). The
  affine fit absorbs any rotation; just never assume north is up.
- Control points: 12 or more, spread over the whole sheet, each certain on both the sheet and the
  ground: churches, crossroads and road junctions, bridges, the mouths of streams, road ends at the
  beach, sharp corners of the coast (headlands, the Pointe du Hoc itself, harbour moles that
  existed in 1944), railway crossings. Coordinates only from the local gazetteer:
  `npm run -s gaz -- find NORMANDY_COAST "<name>"`, `near NORMANDY_COAST lat,lon`,
  `cross NORMANDY_COAST "<road a>" "<road b>"`; check each hit's OSM type (a church, a junction:
  not a memorial, museum or business of the same name; much of this coast is covered in them).
  For the coast and beach roads you may also read points off the theater's own terrain and coast
  (`src/components/skins/WWIIPlottingRoom/basemaps/normandyCoast.ts`, the OSM coastline) and off
  the IGN 1947 air photographs in `works/maps/ign-1947-*.png`, which are georeferenced by
  construction (their `.bbox.json` gives the corners; pixel to lon/lat is linear).
- **Do not use the printed grid or graticule values as coordinates.** The sheets' Lambert Zone I
  grid and their latitude and longitude are on the old French datum, tens of metres or more off
  today's. The grid is still useful: it must come out square and evenly spaced under your fit, and
  a point that makes it skew is a misread point.
- Write `research/normandy_1944__common/works/georeference/<sheet>.json` in the format
  `scripts/georeference.ts` documents (image path as on disk, a quarter of the points
  `"holdout": true`) and run `npm run georeference -- <that file>`. Re-read any point with a large
  residual. State the fit: points, RMS, worst, hold-out RMS. Wanted: about 15 m RMS or better for a
  1:7,920 or larger sheet, 40 m for 1:25,000. A sheet that cannot be brought under about 40 m
  (1:7,920) or 90 m (1:25,000) is reported as such and not traced; a schematic with no true scale
  (several of the Army histories' sketches) is a picture, not a survey: say so and trace nothing.
- A sheet in two halves or with a visible join is fitted in halves.

## 2. Trace

Only within the ground your task names, and only what the legend or the sheet's own lettering
identifies. For each thing printed, one entry:

| What the sheet prints | `kind` | Geometry |
|---|---|---|
| a row or band of beach obstacles (Element C, ramps, stakes, hedgehogs, tetrahedra) | OBSTACLES, with `obstacle` GATES / RAMPS / STAKES / HEDGEHOGS / TETRAHEDRA / MIXED as the sheet labels it | a line along the row; one entry per row the sheet distinguishes |
| posts against gliders in fields | OBSTACLES, `obstacle` POLES | the field's centre and a radius |
| a minefield | MINEFIELD | its outline's centre line if it is a belt, else centre and radius |
| wire | WIRE | line |
| a trench, a communication trench | TRENCH, COMMUNICATION | line |
| an anti-tank ditch | DITCH | line |
| a seawall, an anti-tank wall, a road block wall | WALL | line (a road block: a short line across the road) |
| the shingle bank, an embankment | BANK | line |
| a pillbox, casemate or concrete gun position | CASEMATE | point; `gun` as lettered ("75 mm", "88?"); `bearingDeg` ONLY where the sheet prints an arc or arrow of fire: then also `arcDeg` and `rangeKm` as drawn |
| an open gun position or a battery | BATTERY | point |
| a machine-gun pit, a mortar pit, an observation post, a shelter | POST | point (`note` says which) |
| a defended locality outlined or named as a strongpoint | STRONGPOINT | centre and the radius of its outline |
| a fort or old fortification | FORT | point |
| flooded ground, "liable to flooding" | INUNDATION | its outline as a closed line (20 to 80 points), `note` with the sheet's own words and date |
| hedges round fields (IGN 1947 only, where your task asks) | HEDGEROW | `paths`: one line per hedge, a point at each corner |
| the low-water line and the high-water line of a beach | (shore) | two lines, run the same way along the beach, in `shores` (see Deliver) |
| craters, a bombed area (air photographs) | CRATERS | centre and radius |

- Record on each entry the sheet's certainty exactly as printed: `printedAs`: "confirmed" /
  "not confirmed" (by colour), `?` (unconfirmed weapon), "unoccupied", "dummy",
  "under construction". Do not turn these into the project's enums yourself; authors do that.
- Copy lettering as printed in `label` (calibres, "M/G", numbers of guns, "Inf Posn"). German
  designations (WN, StP) appear only on after-the-fact sheets: give them only where printed.
- Read a line along its whole length, a point at every bend that matters at the sheet's scale
  (every 20 to 60 m of ground on a 1:7,920 sheet; 100 to 300 m at 1:25,000). Where the print is
  broken, ambiguous or hidden by lettering, end the entry there, start another after the gap, and
  say so in `note`.
- Check every entry: write your lines and points to an overlay file and
  `npm run -s mapcrop -- <image> --overlay <file> --region … --out <png>`; look at every stretch.
  More than about 3 px off the print is re-read.
- Convert pixels to coordinates with the fit (`npm run georeference -- <file> --json` prints
  `lon: [a, b, c]`, `lat: [a, b, c]`: lon = a·x + b·y + c, likewise lat; the constant is LAST).
- Sanity checks before you finish: obstacles lie seaward of the high-water line and the coast in
  `normandyCoast.ts`, strongpoints on the bluff or at the draws they should, a battery on land;
  distances between named things agree with the sheet's scale bar.
- A dense sheet has hundreds of symbols. Trace everything in the priority ground your task names;
  beyond it, batteries, casemates, strongpoints, anti-tank ditches and floods only. Say what you
  left out.

## 3. Deliver

`research/normandy_1944__common/works/traces/<sheet>.json`:

```json
{
  "sheet": {
    "title": "…as printed…",
    "tracedFrom": "Commander Task Force 122, Omaha Beach West, 1:7,920, 21 April 1944, defences from air photographs to 22 May 1944",
    "whose": "ALLIED_BEFORE",
    "image": "research/normandy_1944__common/works/maps/….jpg",
    "pageUrl": "…", "imageUrl": "…",
    "informationDated": "22 May 1944",
    "fit": { "points": 14, "rmsMetres": 60, "worstMetres": 120, "holdoutRmsMetres": 85 },
    "georeference": { "lon": [..], "lat": [..] }
  },
  "lines": [
    {
      "id": "sk15_german_start_6mar",
      "legend": "Ausgangslage am 6. März",
      "means": "German front line before the attack of 6 March 1916",
      "side": "GERMAN",
      "date": "1916-03-06",
      "kind": "TRENCH",
      "px": [[x, y], …],
      "path": [{ "lat": …, "lon": … }, …],
      "note": "broken between x=… and x=… under the lettering 'Forges'"
    }
  ]
}
```

`kind` is one of the project's work kinds (TRENCH for a position or front line, WIRE, DUGOUTS,
STRONGPOINT, BATTERY, FORT, POST, COMMUNICATION); a closed outline of a strongpoint is given as
its centre (`position`) with its printed name. A "line reached" on a date is a TRENCH only in the
sense of "the line held that evening": say so in `means`.

Also write `research/normandy_1944__common/works/traces/<sheet>.claims.json` in the scout format of
`research/normandy_1944__common/scout-brief.md` (sources + claims): one claim per fact a briefing
will rest on when it draws these lines: what the sheet is (title, publisher, date, scale, quoting
the catalogue record or the page), what its legend says each line style means (quote the legend
as printed; for words that exist only on the image give `"printedOn": "<full-resolution image
URL>"` in that evidence entry, with the quote exactly as printed), and for each traced line a
one-sentence claim such as "Skizze 15 of the Reichsarchiv's Band 10 (1936) draws the German
starting line of 6 March 1916 running from … by … to …" naming three or four places it passes, as
read off the sheet. Mark timeframe HINDSIGHT (the sheet is of 1936) unless the sheet itself is a
document of the time.

Finish with `research/normandy_1944__common/works/traces/README.md` updated (one section per sheet: fit, the lines by id with
what each means, the gaps), and report: fits, lines traced, what you would not trace and why.

Edit nothing outside `research/normandy_1944__common/works/`. Do not launch subagents.

## D-Day additions to the deliverable

- Each entry in `lines` also carries `printedAs`, `label`, and for point works `position`
  (`{lat, lon}`) and `px` as one `[x, y]`; `radiusKm` where it has an outline; `obstacle`, `gun`,
  `bearingDeg`, `arcDeg`, `rangeKm` as the table above allows. `side` is "GERMAN" for defences,
  "NEUTRAL" for floods, hedges and shores.
- `shores`: `[{ "id", "lowWater": {"px": […], "path": […]}, "highWater": {…}, "legend": "as printed", "note" }]`
  where the sheet prints both lines (the TF 122 sheets print the low-water line and the contours
  from "mean sea level, 13 ft above low water"; say exactly which printed line you took for each).
- Any tide, gradient, sun and moon table printed on the sheet or its reverse: copy its figures
  into the claims file, one claim per figure a replay will use (time and height of low and high
  water on 6 June, the rise per hour, beach gradients), with `printedOn`.
- Claims: timeframe AT_THE_TIME for an ALLIED_BEFORE sheet, worded as what the sheet plots
  ("The Task Force 122 sheet Omaha Beach West, with defences from air photographs to 22 May 1944,
  plots a row of Element C about … yards off the high-water line from … to …"), never as what was
  there. HINDSIGHT for AFTER sheets. Topic PLOT for works plotted, GROUND_TRUTH for AFTER sheets.
- Write the README section for your sheets in `works/traces/README-<your key>.md` (not the shared
  README), and keep helper files in your own scratch folder (given in your task).
- The example above is from the Verdun pass (German line names); your ids start with your sheet
  key, e.g. `tf122ow_obst_gates_1`.
