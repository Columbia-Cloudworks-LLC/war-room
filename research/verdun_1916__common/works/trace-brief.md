# Trace brief: reading the lines off a period map (Verdun works pass)

The briefings draw trenches and front lines. Where a free period map prints them, the path comes
from that map and is marked SURVEYED with the sheet's name; nothing else may be. You georeference
the sheets you are given and trace their printed lines into coordinates. You add no line the sheet
does not print and you smooth nothing into something it is not.

Read `maps.md` in this folder for what each sheet is, its source and rights.

## 1. Georeference each sheet

- Look at the sheet: `npm run -s mapcrop -- <image> --out <png> [--region x,y,w,h] [--scale n] [--grid 100]`
  cuts a piece with a pixel grid labelled in the image's own pixels. Read the PNG with the Read tool.
  Work in pieces of about 600 px a side so that a position can be read to 2 or 3 px.
- Control points: 12 or more places spread over the whole sheet that are certain on both the sheet
  and the ground: forts (the OSM fort polygon's centroid against the fort symbol), village centres
  (church or main crossroads against the village block), bridges, road and rail junctions, river
  confluences, spot heights that are OSM peaks. Coordinates only from the local gazetteer
  (`npm run -s gaz -- find VERDUN "<name>"`, `near`, `cross`); check each hit's OSM type. Destroyed
  villages (Fleury, Douaumont, Ornes, Bezonvaux, Haumont, Beaumont, Louvemont, Cumières,
  Vaux): their OSM nodes are often memorials, use them only as hold-outs.
- Write `works/georeference/<sheet>.json` in the format `scripts/georeference.ts` documents (put
  the image path as it is on disk), keeping a quarter of the points as `"holdout": true`, and run
  `npm run georeference -- <that file>`. Re-read any point with a residual over about 150 m. State
  the fit: points, RMS, worst, hold-out RMS. A sheet that cannot be fitted to better than about
  200 m RMS is reported as such and not traced (a sketch at 1:300,000 is a picture, not a survey).

## 2. Trace

For every line the legend distinguishes (each side's position on each date, and any second line,
strongpoint outline, battery or work symbol the sheet prints), and only within the ground the
briefings need (given in your task):
- read it in pixels along its whole length, a point at every bend that matters at 1:40,000 (a
  point every 150 to 400 m of ground; 15 to 60 points a line). Follow the printed line, not the
  contour or the stream beside it. Where the print is broken, ambiguous or hidden by lettering,
  end the line there and start a new one after the gap, and say so in `note`;
- check it: write your lines to an overlay file and
  `npm run -s mapcrop -- <image> --overlay <traces.json> --region … --out <png>`; look at every
  stretch. A trace more than about 3 px off the printed line is re-read;
- convert pixels to coordinates with the fit (`npm run georeference -- <file> --json` prints
  `lon: [a, b, c]`, `lat: [a, b, c]`: lon = a·x + b·y + c, likewise lat (the constant is LAST)).

Sanity checks before you finish: each line passes the right side of the villages it should (e.g.
north of Béthincourt), and distances between a line and named places agree with the sheet's scale.

## 3. Deliver

`works/traces/<sheet>.json`:

```json
{
  "sheet": {
    "title": "…as printed…",
    "tracedFrom": "Reichsarchiv, Der Weltkrieg 1914 bis 1918, Band 10 (1936), Skizze 15, 1:40,000",
    "image": "research/verdun_1916__common/works/maps/….jpg",
    "pageUrl": "…", "imageUrl": "…",
    "informationDated": "6 to 30 March 1916",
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

Also write `works/traces/<sheet>.claims.json` in the scout format of
`research/verdun_1916__common/scout-brief.md` (sources + claims): one claim per fact a briefing
will rest on when it draws these lines: what the sheet is (title, publisher, date, scale, quoting
the catalogue record or the page), what its legend says each line style means (quote the legend
as printed; for words that exist only on the image give `"printedOn": "<full-resolution image
URL>"` in that evidence entry, with the quote exactly as printed), and for each traced line a
one-sentence claim such as "Skizze 15 of the Reichsarchiv's Band 10 (1936) draws the German
starting line of 6 March 1916 running from … by … to …" naming three or four places it passes, as
read off the sheet. Mark timeframe HINDSIGHT (the sheet is of 1936) unless the sheet itself is a
document of the time.

Finish with `works/traces/README.md` updated (one section per sheet: fit, the lines by id with
what each means, the gaps), and report: fits, lines traced, what you would not trace and why.

Edit nothing outside `research/verdun_1916__common/works/`. Do not launch subagents.
