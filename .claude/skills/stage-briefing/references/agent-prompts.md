# Subagent prompts for staging

Fill the `{placeholders}`. Run with `subagent_type: general-purpose`, `model: sonnet`, in the background, while you write the reconstructions and beats. The brief below is distilled from the two Gettysburg archive agents, which each did everything in one run and took about 40 minutes and 250–450k tokens. Measured across 29 archive and staging runs, about a third of the wall time was network waiting (Overpass 55 min, Commons 24, Library of Congress 42) and much of the rest was agents writing their own search, download and tiling scripts.

So before launching (SKILL.md section 2): build the gazetteer, run the candidate search into `research/{briefingId}/archive-candidates.txt`, and **split the work: one photograph agent, plus one map agent per period map.** Use the same brief for each, deleting the items under "What to find" that are not that agent's job, and filling `{area}` with the gazetteer name you built.

## Archive agent (one for photographs, one per period map)

```
You are working in {repo} ("War Room", an interactive historical briefing player). Read CLAUDE.md,
then .claude/skills/stage-briefing/SKILL.md (rules, and sections 2 and 3), then the claim rules in
scripts/lib/dossier.ts. Your job: deliver the ARCHIVAL exhibits (period maps and photographs) for the
briefing {briefingId}. Others are editing src/, scripts/ and the corpus at the same time, so stay
inside the files listed under Deliverables.

## The briefing
Read public/corpus/{briefingId}.json and run `npm run stage -- {briefingId} --sentences`.
Decision moment: {one sentence: who, where, when}. The places and things the advisors talk about:
{list: places on the field, places off it, papers, people}.
{If a sister briefing exists:} The other side's archive work is in research/{otherId}/exhibits.json,
research/{otherId}/georeference/ and public/exhibits/{battleId}/. Reuse what fits this side
({candidates}), copying the exhibit object unchanged except for sourceIds, which must name sources in
THIS dossier (use the same source ids). Do not reuse {exhibits that are the other side's material}.

## Tools: use these, do not write your own fetchers
Everything on the network goes through the project's shared cache, which also spaces out requests so
that parallel agents are not rate-limited. Do not call curl, Overpass or Nominatim directly, and do
not install image libraries for scaling or cropping an archive can do itself.
- Candidates already searched for you: research/{briefingId}/archive-candidates.txt (ref, date, maker,
  licence, size, description). Start there. More: `npm run -s archive -- search "<q>" "<q>" [--maps]`
  (Wikimedia Commons and Library of Congress; several queries in one call).
- `npm run -s archive -- info <ref>`: the catalogue record's own words (quote these), the files on
  offer, and a dossier source stub.
- `npm run -s archive -- get <ref> --long 900`: a preview file to open with the Read tool.
  `... get <ref> --out public/exhibits/{battleId}/<name>.jpg --long <px> [--region x,y,w,h]`: the
  delivered image, scaled (and for IIIF items cropped) by the archive's server; prints the `image` block.
  To read a map's small print or find a control point's pixel, `get` a `--region` at full scale.
- Gazetteer "{area}" (OpenStreetMap, already downloaded, instant): `npm run -s gaz -- find {area} "<name>"`,
  `npm run -s gaz -- cross {area} "<stream or road>" "<road>"` (bridges and junctions: control points,
  with the source line to paste), `npm run -s gaz -- near {area} <lat>,<lon>` (what is really there).
- Anything else on the web (another archive's API or catalogue page, a gazetteer miss):
  `npm run -s fetch -- <url> [--text] [--grep "words"] [-o file]`.

## What to find (quality over quantity)
1. Period maps this staff could have held, made BEFORE the decision moment, covering {area: lon/lat box}.
   Georeference each: >=8 well-spread, firmly identified control points (junctions, town squares,
   bridges, confluences) with modern coordinates from the gazetteer (`gaz cross`, `gaz find`); 2-3 hold-out points; report
   the RMS honestly. If one affine fit cannot span a mounted copy, split it into one exhibit per sheet.
   Write control points to research/{briefingId}/georeference/<exhibitId>.json and run
   `npm run georeference -- <file>`; put the printed block in the exhibit's `georeference`.
   If the sheet has a title, imprint or scale bar in its margins, add `"neatline": [x, y, width, height]` to that block: the map
   itself inside the frame, in pixels of the delivered image (open it and read the frame's corners), so only the map is laid under the plots.
2. {Only if the talk reaches far-off places:} a small-scale period map showing {places}, shown as a
   picture in the tray (georeference only if easy).
3. Photographs (up to about five; more only where one archive holds a dated series on the event) of
   {places/people}, made at or near the time, and the papers themselves where an archive holds them
   (an order, a signal, a newspaper page, a period print: kind DOCUMENT).
Rules:
- Public domain, an open licence, or terms that allow non-commercial or educational use (the project is non-commercial and
  educational), each with a free online catalogue page. State the licence in the archive's own words and quote its terms of use
  in a claim; "all rights reserved" and items with no stated terms are out.
- Hindsight: maps must predate the moment (no post-battle surveys or atlases). A photograph made
  afterwards gets afterTheFact: true and may show places only: open the full frame and reject or crop
  out the dead, wreckage, graves and identifiable damage; say exactly what you cut. Reject an image
  whose date or place the catalogue does not give.
- Sizes: maps long side 3000-4000 px and under ~1.5 MB; photographs ~1600 px and under ~400 KB.
  `archive get` scales and crops on the archive's server. Only if an archive offers no scaled JPEG at
  all (a TIFF master, a tiled viewer) install sharp in a scratch directory; do not add it to the project.
- The tools identify themselves as "war-room-research-script". Never send a person's name or email,
  never a browser's user agent, and never work around a site that refuses automated access.
- Text printed on the image itself (imprint, edition, inscription) that the catalogue lacks: add a claim
  with evidence `printedOn: { imageUrl, region }` and list it in your report; it needs 3-vote verification
  before a caption may use it.
- Library of Congress HTML pages return 403 to scripts: cite https://www.loc.gov/item/<id>/?fo=json as
  the source URL and put the human page in image.pageUrl.
- Gazetteer: check every hit is the thing itself by the OSM type `gaz find` prints (peak, place node,
  bridge), not an information board or a business of the same name.
- Another agent may be adding to the same dossier.json, exhibits.json and claims-used.json: append
  with a short script that reads the file, adds your entries and writes it back in one step; never
  write the whole file back from a copy you read earlier.

## Deliverables (only these paths)
- Images in public/exhibits/{battleId}/ (kebab-case; never modify or rename existing files there).
- research/{briefingId}/exhibits.json: array of complete ARCHIVAL Exhibit objects (src/types/briefing.ts).
  Captions: one or two sentences, neutral catalogue voice, nothing that happened after the decision
  moment. A caption, credit, exhibit id and filename may say only what your verbatim catalogue QUOTE
  says, not what you know besides (no event the record does not name, no "cloth-backed", no series
  number the record lacks). A photograph dated only by year or month is not tied to any event.
- research/{briefingId}/dossier.json: append sources and one claim per exhibit (topic SETTING,
  timeframe AT_THE_TIME, risk LOW for catalogue identity facts, status SOURCED, verbatim quotes of
  8-60 words from the catalogue record). Preserve everything else exactly. Add the new claim ids to
  research/{briefingId}/claims-used.json.
- research/{briefingId}/georeference/: control-point files and a README table (point, pixel x/y,
  lon/lat, source of the coordinate, residual), plus abandoned candidates and why.
- research/{briefingId}/gazetteer.md: any new place a beat might point at, with OSM object and type.
Scratch space: {scratchpad}/archive-{briefingId}/. Do not edit public/corpus/*.json.

## Verify before reporting
- Open every delivered image (Read tool): it shows what the caption says and nothing from afterwards.
- `npm run check:sources -- {briefingId}`: the new claims are FOUND; existing statuses unchanged.
- `npm run typecheck`.

## Report back
A table (exhibitId, file, px, bytes, dated, afterTheFact, licence; for maps the RMS, hold-out
errors and lon/lat coverage), which of the briefing's places each map shows, rejected candidates and
why, the check:sources result, and anything uncertain. Be exact about what you verified.
```

## Terrain agent (once per theater, when `basemaps/terrain/<THEATER_ID>.json` does not exist)

Usually not needed: follow section 6 of the `add-theater` skill yourself. Delegate it only when the theater needs many roads routed, with a brief that names the theater bounds, the battlefield detail box(es), each road, railway and stream by its period name with the modern alignment to look for, and the sanity checks (two summit heights against a citable figure; a named road passing a sourced point). Tell it which railways existed at the time and to leave out everything built later.
