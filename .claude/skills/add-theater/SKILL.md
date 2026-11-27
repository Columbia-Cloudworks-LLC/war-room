---
name: add-theater
description: Add a new map theater (basemap) to War Room for a battle outside the existing maps. It generates coastlines from Natural Earth public-domain data, adds sourced place names, and registers the theater id. Use this whenever a battle being researched or compiled falls outside every theater in THEATER_IDS, when the validator or compiler rejects a theaterId, or when the user asks for a new map, region or theater.
---

# Add a theater

A theater is a basemap the skin draws under the plots: land rings, a frame, and printed place names. Geometry comes from **Natural Earth** (public domain, naturalearthdata.com), so it needs no permission and no attribution. Place names need sourced coordinates, like everything else in the project.

## 1. Choose the frame

The frame (`bounds`) should hold every point any node will look at, at zoom 1, with a little margin: the battlefield, the approach routes, and the places the staff talk about. Ground-truth points can lie off the frame (the map draws an off-chart pointer), so don't stretch the frame to fit them.

Typical spans: a single battlefield like Cannae or Gettysburg about 1–2° across; a campaign like Normandy about 6–10°; an ocean battle like Midway 15° or more. The chart is drawn 1000 by 640, so shape the frame to about that proportion on the ground (remember a degree of longitude shrinks with latitude) or the land sits in a band with empty margins.

One battle may need two theaters: the same fight is seen at island scale by one side and at sea scale by the other (`GUADALCANAL` and `SOLOMON_ISLANDS`). Each briefing names its own `theaterId`; the scenario screen reads the frame and land of each side's theater from `BASEMAPS` and zooms to it, so a registered theater needs nothing more there (`npm run make:world` is only for the world chart itself).

Pick an UPPER_SNAKE_CASE id named for the region, not the battle, so other battles can share it: `APULIA`, `PENNSYLVANIA`, `BELGIAN_BRABANT`, `CENTRAL_PACIFIC`. Reuse an existing theater if one already covers the frame.

## 2. Generate the land

```bash
npm run make:basemap -- --id APULIA --west 15.2 --east 17.4 --south 40.7 --north 41.9
```

Write negative values with an equals sign: `--west=-6.2`. Use `--scale 50m` for ocean-scale theaters (lighter geometry). It writes `src/components/skins/WWIIPlottingRoom/basemaps/<camelId>.ts`.

The default simplification (`--tolerance`, the frame's span divided by 400) is right for a whole-theater view but turns small islands into blobs once a briefing zooms in: for a frame of ten degrees or more that a briefing also uses at zoom 4 or 5, pass `--tolerance 0.008` or so (SOLOMON_ISLANDS was regenerated that way). Natural Earth itself is a 1:10,000,000 coast, several hundred metres out at a river mouth; where briefings fight over a beach or a creek, replace the rings of islands wholly inside the frame with OpenStreetMap coastline, as `scripts/basemap-osm/guadalcanal-coast.py` does for GUADALCANAL (ODbL: the theater's terrain file carries the attribution the map prints). For a mainland coast, `scripts/basemap-osm/troad-coast.py` (from an Overpass export) and `scripts/basemap-osm/normandy-coast.py` (from Geofabrik extracts: `npx tsx scripts/basemap-osm/pbf-ways.ts --box=… --tag natural=coastline --out … tmp/<region>.osm.pbf`) rebuild all the land of the box; where the regional extracts stop short of the box edge (Brittany west of the Couesnon, the Channel Islands on NORMANDY_COAST), the Normandy script carries the coast on along Natural Earth from where the extract's coastline ends and keeps Natural Earth's islands that no OSM ring covers. OpenStreetMap's coastline is today's: harbour moles, marinas and reclaimed port land are in it and cannot be told apart by tag, so say what is modern in the basemap's header comment.

Natural Earth land has no lakes. For a continental frame pass `--lakes 5`: it cuts out the land's own holes (the Caspian) and the natural lakes and lagoons of Natural Earth 10m lakes that reach into the frame (Ladoga, the Frisches Haff, the Sivash), never reservoirs, which are modern; `--lake NAME` adds a natural lake Natural Earth files as a reservoir (EASTERN_FRONT passes `--lake "Lake Il'Men'"`). Regenerating overwrites `places`, so save them first.

Check the result looks right. Render it (`npm run dev`, or a throwaway SVG screenshot) and look for missing coasts or slivers. Natural Earth 10m has no small inland lakes or rivers; if a river matters to the battle (the Aufidus at Cannae, the Sambre at Ligny), plot it as a sourced `ROUTE` map feature in the briefing instead.

## 3. Coastline caveats

Natural Earth is the **modern** coastline. If the battle's coast has materially moved (the Thermopylae pass, the silted harbour at Ephesus, drained fens), then either:
- draw a historical shoreline ring by hand from a sourced map, citing it in a code comment, or
- keep the modern coast and say so in each briefing's `editorialNote`.

## 4. Places

Fill `places` with 6 to 15 names the briefings will mention, using historically appropriate names for the period where the briefing uses them. Each place needs a coordinate from a citable gazetteer:
- Pleiades or ToposText for the ancient world
- GeoNames or OpenStreetMap Nominatim for modern places

Note the source URL in a comment beside each entry. Check each hit is the place itself by its OSM type (a `natural=peak` node for a hill, a town relation): name searches also return information boards, monuments and businesses, and one such board put Culp's Hill 690 m off its summit. Give the minor ones a `minZoom` so they appear only when zoomed in. Seas and rivers get `sea: true`. Keep the OSM object id in the comment: briefings and staging take their coordinates for these places from this file, so that a plot and a printed name never disagree.

Then build the theater's local gazetteer once, in the background, for everyone who researches or stages a battle on it: `npm run -s gaz -- build <THEATER_ID> --theater <THEATER_ID>`. With the region's Geofabrik extract in `tmp/` (see section 6), add `--pbf tmp/<region>.osm.pbf` (repeat it for a frame that straddles regions): about 12 seconds, no Overpass. Built that way it lacks only objects mapped as relations (58 of 39,175 places for VERDUN; every shared place had identical coordinates).

### The rest of the chart's places are generated

The hand-set `places` are the few the theater is known by. Everything else a reader needs to find a village an advisor mentions comes from `npm run make:places -- --id <THEATER_ID>` (config `scripts/places/<THEATER_ID>.json`; the header of `scripts/make-places.ts` documents every field and the three policies). For a new theater:

1. Build the margin's gazetteer as well as the frame's: `npm run -s gaz -- build <THEATER_ID>_WIDE --bbox=<frame grown by 0.6 of its width and height> --no-lines --pbf tmp/<region>.osm.pbf`.
2. Write the config: `year` (the earliest briefing), `policy` (`SETTLED` for long-settled country from 1800 on, `ATTESTED` where today's settlements are later than the battle, `ANCIENT` for Pleiades), `areas` (the gazetteers), and for `SETTLED` a `far` box of Natural Earth towns.
3. Run it with `--list` and read the list as far as zoom 3: every "named in a transcript" match must be the place and not a general or a namesake (`notPlaces`, `drop`); a place whose name was different at the date gets a `rename` with its source, as the hand-set places carry period names; anything later than the battle that the Wikidata check missed gets a `drop` with the reason; places the briefings name that the gazetteer lacks get an `add` with a sourced coordinate.
4. Run it again whenever a briefing on the theater gains or changes transcripts or staging: what briefings name is always printed.

## 5. Register

- Add the id to `THEATER_IDS` in `src/types/briefing.ts`.
- Import it and add it to `BASEMAPS` in `src/components/skins/WWIIPlottingRoom/basemaps/index.ts`.
- `npm run typecheck`. If any other skin keeps its own basemap registry by then, register the theater there too.
- Open a briefing on it (or the scenario screen once the battle is in `manifest.json`) and look: at theater zoom, and at the zoom the briefing's closest node uses. Long plot labels collide at continental zoom, so tell the briefing's author to keep labels to two or three words there.

The basemaps currently live in the WWII skin. When a second era skin exists, move `basemaps/` somewhere both can import it (geometry isn't era-specific) and update this skill.

## 6. Inland terrain

What the existing theaters carry, as the standard for a new one: a battlefield on land has contours and streams, and the roads and railways the briefings name (`SOUTHERN_PENNSYLVANIA`: 12 roads, a railway, 15 streams; `BELGIAN_BRABANT`: 2 roads, 15 streams; `APULIA`: 3 streams, no road named by the sources); an island fought over at creek scale has an OpenStreetMap coast, streams and relief (`GUADALCANAL`); continental frames have the great rivers and lakes (`CENTRAL_EUROPE`, `EASTERN_FRONT`); only sea theaters and one open plain go without (`ENGLISH_CHANNEL`, `SOLOMON_ISLANDS`, `WA_WHEATBELT`).

Natural Earth gives only coastlines. Under every theater the skin draws the world backdrop (coarse land, rivers and relief for the whole world, `npm run make:backdrop`), so no chart is blank; but that is a 1:10,000,000 picture, and a battle needs its own ground. `scripts/make-terrain.ts` adds roads, railways, streams and contour lines from free open data and writes them as a `Terrain` (see `basemaps/types.ts`) to `basemaps/terrain/<THEATER_ID>.json`, which the skin loads on demand.

- Relief: AWS Terrain Tiles (Mapzen terrarium; USGS 3DEP, SRTM), no key.
- Roads, railways, streams: OpenStreetMap through the Overpass API (ODbL).

The file carries its own `attribution` string; the map must show it.

For a continental frame (CENTRAL_EUROPE, EASTERN_FRONT) use `npm run make:rivers -- --id <THEATER_ID>` instead (with `"pad": 0.6` and `"fill": true`, so the named rivers are joined by the rest of Natural Earth's out to the land's edge, thinned as the backdrop thins its own, and the two meet without a seam; relief comes from the backdrop): it writes the same file with only the big named rivers, from Natural Earth river centerlines (public domain), configured in `scripts/rivers/<THEATER_ID>.json` (`RiversConfig` at the top of `scripts/make-rivers.ts`); OSM is too heavy for whole rivers and contours are noise at that scale. Natural Earth courses are modern and run through modern reservoirs as centerlines; say so in the config's `comment`.

**A frame that is both continental and close** (ITALIA: 800 km across, with briefings that zoom to 50 km): use `make:terrain`, not `make:rivers`, with no theater-level `contours` (the backdrop carries the relief), a `details` pocket where the briefings zoom in, the consular roads as `roads` with `routeBridge` for ref-less roundabouts, `minLevel` to drop the 0 m contour that would draw a second coast, and `water` boxes naming the area the extracts actually cover (outside them the backdrop's rivers still draw; `Terrain.backdrop.rename` prints them under period names). Read several regional extracts with `npm run osm:extract -- --id <ID> --lean …` (keeps only the roads the config asks for and rivers and streams). `make:basemap --europe-lakes N` cuts lakes from Natural Earth's European layer (the world layer lacks Trasimeno). `scripts/terrain/ITALIA.json` is the worked example; each option is documented in its script's header.

### Write the config

Create `scripts/terrain/<THEATER_ID>.json`. `scripts/terrain/SOUTHERN_PENNSYLVANIA.json` is the worked example and `TerrainConfig` at the top of the script documents every field.

- `bounds`: the same frame as the basemap.
- `margin`: 0.6. The theater's own ground is drawn that fraction of the frame past the frame on every side (as far as the basemap's land goes), so the chart never shows an edge where the detail stops. Routes for roads and railways run to that edge, not to the frame's; streams are cut to it by the script. `osm:extract` reads the margin too.
- `surround`: coarse relief `pad` frames past the frame (1.5 to 2; more if a briefing points at a place further out), traced at a tile zoom two or three below the theater's and at the theater's index interval, `minZoom` 0. It also stands in for the theater's contours below zoom 1. Beyond it the world backdrop (`npm run make:backdrop`, nothing to configure) carries on.
- `autoStreams`: every other named river of the margined frame, under its OpenStreetMap name (`strip` takes "La ", "Fiume " and the like off; `latin` prints `name:en` where the map is not in Latin script). Read the names it prints and take out canals. It runs only when the config also has at least one configured road, railway or stream and the build is given `--osm` (a relief-only config prints no rivers and no warning: NORTH_CHINA_FRONTIER lost a build to this).
- A far place a briefing names from the theater (Chantilly from Verdun, Gaza from Megiddo) gets a `details` box of its own, outside the margin, with the theater's `contours`: a pocket of full relief when the chart goes there.
- `contours`: the theater level. Tile zoom 10 or 11, an interval that gives roughly five to twelve levels across the frame (50 m for rolling country, 100 to 200 m for mountains), index contours at `indexMinZoom` 1 and intermediates at `minZoom` 2.
- `details`: one box per battlefield the briefings zoom into (a few kilometres across). Tile zoom 13 or 14, a 5 to 20 m interval, `minZoom` 5 or 6. Inside the box the theater contours are replaced by the box's own, and any level the theater also draws keeps the theater's `minZoom`. Keep the box's `indexEvery` equal to the theater's, or the shared levels change weight at the box edge.
- `roads`, `rails`, `streams`: one entry per line with the name it had **at the time**, a `minZoom` (1 for what matters to the campaign, 4 to 6 for battlefield-only detail), a `rank` (1 = main road, river), and a `note` saying which modern alignment was used.
  - `select` picks OSM ways by `ref`, `name` or `operator` (optionally only those with a node `within` a `[west, south, east, north]` box), or one way by id with `way`. Without `select` the entry's `name` is used.
  - `route` is a list of `[lon, lat]` waypoints (start, optional vias, end). The line is then the shortest path through the selected ways, which gives one clean polyline and ignores dual carriageways and sidings. If the ways do not connect, the script stops and says where it got to; add a selector for the missing stretch. Use a via point to force an old alignment through a village the modern road bypasses. Roads and railways should always have a `route`.
  - Without `route` the selected ways are merged end to end, which suits streams.
- `modernRelief`: boxes around quarries and open pits. The script flattens pits inside them. Run once, read the "closed depression" warnings, add a box for each real pit, and run again.

A full (not `--lean`) extract holds only named or numbered roads, so an unnumbered roundabout breaks a road selected by `ref`; on NORMANDY_COAST `routeBridge` 200 with a `detour` on every road carried the routes through (the script prints each stretch off the selected ways: read them). A road with no 1944 number found in a free source can be drawn unnamed (`"name": ""`: the skin prints nothing on a line without a name), with its modern number only in the `note`. Look out for modern roads laid on old trackbed (the D 400 Dozulé-Dives runs on the Mézidon-Dives railway). The `places` config prints settlements by `place` value over the whole frame; hamlets wanted only in the detail pockets go in as generated `add`s (research/normandy_1944__common/scratch/theater/mkplaces.py).

Confirm every road in OSM by ref and name before trusting a route: look at what the script reports (length, number of ways) and at the rendered result.

### Run it

```bash
npm run make:terrain -- --id SOUTHERN_PENNSYLVANIA
```

**Prefer a local extract to Overpass.** The public Overpass servers are often at capacity for hours (the VERDUN build waited on them most of an afternoon). Download the region's `.osm.pbf` from download.geofabrik.de into `tmp/` (ask the user to fetch it if a download is blocked: give the page link and the filename), then:

```bash
npm run osm:extract -- --id VERDUN tmp/lorraine-latest.osm.pbf tmp/champagne-ardenne-latest.osm.pbf   # about 12 s for 280 MB
npm run make:terrain -- --id VERDUN --osm scripts/terrain/.cache/VERDUN-extract.json
```

`osm:extract` (dependency-free reader, `scripts/osm-extract.ts`) keeps every named or numbered road and stream, every railway way named or not, and every way the config selects by id, inside the frame plus a margin; a frame that straddles two regions takes both files. A `way` id is only as stable as the data: unnamed trackbed that mappers are still re-splitting had different ids in the extract than in Overpass the same day, so when a route "does not connect", look for the new ways along the old line and add their ids (ids missing from the data are ignored, with a warning).

Downloads are cached in `scripts/terrain/.cache/` (gitignored); `--refresh` ignores the cache. The public Overpass servers are often at capacity. The script retries the mirrors; if they all fail, try later, or print the query with `--query`, run it on another Overpass instance (overpass-turbo.eu, Export, raw data), and pass the saved JSON with `--osm export.json`.

Then check it:
- With its margin and surround a theater's file runs to 1 to 3 MB (it is loaded on demand and compresses about four to one). Raise `tolerance`, `minLength` or the interval if it is much larger.
- Render the JSON to a throwaway SVG at theater zoom and at battlefield zoom and look at it.
- Compare two or three summit heights with a citable figure (the highest contour should be the last interval below the summit) and check that a named road passes where a sourced map puts it.

### Anachronism caveats

OSM and the elevation tiles describe the present day. The terrain file must not put anything on the map that was not there.

- **Lines are modern alignments of features that existed then.** Choose each road, railway and stream by name from the briefing's sources, and print the period name ("Chambersburg Pike", not "US 30"). Straightened, widened and relocated roads are accepted; say what was used in the entry's `note`.
- **Leave out anything built later**: bypasses, freeways, later railways and branch lines, canals, reservoirs. A railway that reached only part of the way at the time must be routed only that far.
- **No land cover.** Woods, buildings and town footprints are modern; do not add them.
- **Relief is taken as unchanged, except where it visibly is not.** Quarries, open pits, and large embankments and cuttings are in the DEM. Pave the pits with `modernRelief`. Reservoirs show as flat water at the modern level, so a drowned valley loses its contours; if that valley matters to the battle, say so in the briefing's `editorialNote`.
- **Streams follow modern channels**, including straightened or dammed reaches.

Terrain is a drawing aid, not evidence: a briefing must still source any statement about ground, roads or distances from its dossier.

## 7. A theater that holds a Pole

The usual projection (equirectangular at the theater's mid-latitude) cannot draw a Pole: there a degree of longitude is nothing, and the frame would be a smear. Such a theater is a **polar sheet**: its basemap carries `polar` (`up`, the meridian that runs straight up the sheet, and `frame`, the theater's rectangle in kilometres on the sheet from the Pole) and the skin draws it polar stereographic about the South Pole. Do not use `make:basemap` or `make:terrain` for it: write `scripts/polar/<THEATER_ID>.json` (copy `ROSS_BARRIER_TO_POLE.json`, the worked example for Scott's journey) and run

```bash
npm run make:polar -- --id <THEATER_ID> tmp/antarctica-<date>.osm.pbf
```

It writes the basemap module (grounded ice, ice shelves and their ice front from Natural Earth; keep `places` by hand), the terrain file (rock outcrops and crevasses from OpenStreetMap, contours from the REMA elevation model) and the shaded-relief images in `public/basemaps/<THEATER_ID>/`. The two large inputs are not in the repository: `scripts/polar/README.md` says where they come from; ask the owner for the downloads up front. Then register the id as in step 5. Things that differ on such a sheet, and that a briefing on it must respect: longitudes west of 180 are written past it (164 W as 196) so nothing interpolated crosses the 180th meridian; a period map is georeferenced with `"polar": { "up": <meridian> }` in its control file; `bounds` is only the geographic box that holds the sheet (what the scenario screen closes in on); and everything drawn is today's surface: an ice front moves, and the editorial note must say so. Only the South Pole is supported.
