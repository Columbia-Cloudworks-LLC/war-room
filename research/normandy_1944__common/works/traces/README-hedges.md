# Hedges (key `hedges`): hedgerow pockets from the IGN air photographs of 1947

Whose: AFTER (photographed 9 to 28 August 1947, mission 1947_F 1411-1612_P_25000, layer
ORTHOIMAGERY.ORTHOPHOTOS.1950-1965). A 1944 proxy: no remembrement before 1947, but nothing here
is a 1944 observation. Every claim is HINDSIGHT / GROUND_TRUTH.

## Georeferencing
The four sheets are exact EPSG:4326 rectangles (their `.bbox.json` sidecars), so pixel to lon/lat is
linear: no control points, no fit (RMS not applicable). The affine coefficients are in
`georeference/hedges-<sheet>.json` (lon = a*x + c, lat = b*y + c; constant last). About 0.47 m/px
(Colleville), 0.53 (Easy Red), 0.71 (Vierville, Pointe du Hoc).

## Method
By eye on gridded crops (`mapcrop`), I read each hedge as rough corner points; a script
(`scratch/trace-hedges/snap.mjs`) snaps the ends to the nearest dark ridge and joins the points by a
least-cost path over a ridge filter of the photograph, then smooths and simplifies (tolerance
about 3 px). I looked at overlays of all four pockets. Expect the line to lie within about 3 to 6 px
(2 to 4 m) of the middle of the dark band where the hedge is clear, and to wander a few pixels more
in orchards, in tree lines of mixed trees and where the hedge is faint (flagged in `note` and in
`fitQuality.faintFraction`). Lines are one per hedge between junctions or gateways; a hedge broken
by a gateway is two lines; a sunken lane between hedges is one line with `note` "lane: ...".

## Files
- Pocket (a), behind Easy Red and the E-1 draw up to Colleville: `hedges-a1-easyred.json` (61 lines,
  sheet `ign-1947-omaha-easyred-colleville`, traced x 1450-4096, y 2400-4165) and
  `hedges-a2-colleville.json` (70 lines, sheet `ign-1947-colleville-hedgerows`, x 0-3072, y 0-1760).
  The two sheets do not touch: IGN's Easy Red sheet ends at 49.352 N and the Colleville sheet begins at
  49.350 N, a strip of about 220 m is not covered by any file on disk.
- Pocket (b), behind Dog White up to Vierville: `hedges-b.json` (22 lines, sheet
  `ign-1947-omaha-vierville-stlaurent`, x 50-1600, y 400-1650).
- Pocket (c), south of Pointe du Hoc: `hedges-c.json` (72 lines, sheet `ign-1947-pointe-du-hoc`,
  x 700-2500, y 600-2344).
- `hedges.index.json` lists them; `hedges.claims.json` has one claim per traced line (`claimKey`
  `hedges-NNN`, `traceId` the entry, `image` the file under `works/maps/`) and four sheet claims.
  A line's evidence is the GetMap URL of the sheet with a bracketed locator, because an air
  photograph prints no text: verifiers must open the image at the pixels named.
- Ids: `hedges_a1_NNN`, `hedges_a2_NNN`, `hedges_b_NNN`, `hedges_c_NNN`.

## Left out, and why
- The Normandy American Cemetery and its avenues (far left of the Easy Red sheet, x < 1450) are
  post-war; nothing west of x 1450 there is traced. No roads, tracks, field-edge crop changes or the
  pale strips of the Vierville fields are traced (crop strips are not hedges).
- Bluff scrub and the wooded ravine of the E-1 valley (Easy Red sheet) are not hedges and are left out;
  the copse blocks at Colleville and the Vierville wood are left out. Orchards: tree rows that read as
  a boundary are traced, tree-dotted orchard ground is not.
- Pocket (b) is mostly open strip fields east of the D-1 road; the hedges there are few (22 lines).
  South of Vierville village (y 1650+) and the village's garden plots are not traced.
- Pocket (a2) is the Colleville sheet down to y 1760 only; the south of the sheet (y 1760 to 3513) is
  not traced. In the village (x 400-1100, y 250-500) only the outer field hedges are traced.
- The six open gun pits and the casemates at Pointe du Hoc: not traced. At 0.45 to 0.71 m per pixel
  (I fetched a 0.45 m crop of the point as well) the point is a crater field, with pale rings 10 to 30 m
  across; no pit or casemate could be told from a crater with certainty, so, as the project rule
  says, they are cut, not guessed.
