# Merville (key `merville`): the battery, the two bridges and the ground between

Files: `merville-site.json` (the battery ground, 1947), `merville-benouville.json` (canal and Orne
bridges, 1947), `merville-raf.json` (the RAF photograph of c. May 1944: pixels only, NOT fitted),
`merville.index.json`, `merville.claims.json` (56 claims; each traced entry has one, `claimKey`
`merville-NNN`, `traceId` the entry, `image` the file under `works/maps/`).
Georeference files: `georeference/merville-ign-1947-merville-battery-site.json`,
`...-benouville-ranville-orne.json`, `...-merville-battery.json`, `...-dives-varaville.json`.
Scratch (crops, overlays, the trial tools `tools/view.mjs`, `blend.mjs`, `reg*.mjs`, `snap.mjs`, the
generator `gen.py`): `scratch/trace-merville/`.

## Sheets and fits

| Sheet | Whose | Fit |
|---|---|---|
| `ign-1947-merville-battery-site.png` (new: 2182 x 2592 px, 0.60 m/px, 49.262 to 49.276 N, 0.207 to 0.189 W) | AFTER (Aug 1947) | by construction (exact EPSG:4326 rectangle, sidecar `.bbox.json`): 13 points, RMS 0 m, hold-out 0 m. Absolute accuracy of IGN's mosaic not surveyed |
| `ign-1947-benouville-ranville-orne.png` (4096 x 2833, 0.98 m/px) | AFTER | by construction, 13 points, RMS 0. Checked against OSM: the canal bridge and the Orne bridge read off the sheet lie 11 m and 10 m from the OSM bridges |
| `commons-merville-battery-raf-may44-bombardment.jpg` (1280 x 986) | AT_THE_TIME (IWM caption: "after air bombardment, c May 1944") | **not fitted**: see below |

The sheet `ign-1947-merville-battery.png` named in the task does not reach the battery: it ends at
49.270 N and the battery (Wikipedia gives 49.26944 N, 0.19778 W, used only to find the place) is just
south of it. I fetched a new cut of the same layer round the battery (`ign-1947-merville-battery-site.png`
with its sidecar) and two more for context (`ign-1947-dives-varaville.png`, not traced).
The task's "pale mottled ground at x 1500-2000, y 2650-3050 of the old sheet" is not the battery.

### Why the RAF photograph is not fitted
I could not bring it under any tolerance. It prints no scale, grid or north, the 1944 features (ditch,
spoil, earthed-up casemates, craters) are gone or changed by 1947, and the only things the two share
are a few roads and hedges, none unmistakable. I tried by eye: poses of rotation 0, 90, 180, 270 and
about -30, -37 and 135 degrees at 0.35 to 0.52 m per photograph pixel, each time looking at 50/50
stripe overlays; and I ran a brute-force normalised correlation over rotation and scale. A pose that
lined up the road at the left of the photograph left the orchard, houses and the road at the right in the
wrong place, and none of the correlation runs had a peak above the noise. A wrong fit would put the
ditch 100 m or more from where it was, so I give no lon/lat for anything on this sheet. Its entries
carry `pxRaf` (photograph pixels), `path: null`, `registered: false`.
A person with the IGN sheet beside the photograph (or a source that prints the battery's plan to scale)
could do better; the casemate group is the natural anchor once the four casemates are told apart in the
photograph (they are earthed up there and I could not).

## What was traced

`merville-site.json` (AFTER, 20 entries)
- CASEMATE x 3 "seen" (`merville_site_casemate_1..3`): concrete blocks with a clear L plan and a shadow,
  centres to about 3 px (2 m). At 49.26962 N 0.19827 W, 49.26969 N 0.19763 W and 49.26919 N 0.19861 W.
- CASEMATE x 3 "candidate" (`..._4a, 4b, 4c`) for the fourth: three objects with a pale wall and a
  shadow but no L plan (95 m SSE of casemate 2; 112 m south of casemate 1; 70 m east of casemate 2).
  At most one is the fourth casemate. Do not draw any as certain.
- HEDGEROW x 14 (`merville_site_hedge_*`): the hedges and tree lines of the fields round the battery,
  mostly south and south-west (the field system there is plain) and one orchard north-east, nearest
  point 113 to 726 m from the casemates (`distanceFromBatteryM` in each). Read as rough corners and
  snapped to the dark ridge; 3 to 6 px (2 to 4 m) where clear. Hedge B below y 1650 is a thin fence or track
  line, not a hedge (its note says so).

`merville-benouville.json` (AFTER, 18 entries)
- POST x 4: the ends of the canal bridge deck (1141,1417 and 1187,1435 px) and of the Orne bridge deck
  (1696,1650 and 1782,1682 px), as `merville_bv_*_bridge_{west,east}_end`.
- INUNDATION x 1 (`merville_bv_pond_candidate`), `confidence: UNCERTAIN`: a dark soft-edged patch
  36 x 54 m south of the road 70 m east of the canal bridge. It may be a pond, rushes or willow shade;
  at 1 m per pixel I cannot tell. Do not draw open water from it.
- HEDGEROW x 13 (`merville_bv_hedge_*`): the net of hedges, fences and one ditch line (bv5) between the
  bridges. See the glider fields below.

`merville-raf.json` (ALLIED_BEFORE for what it shows, pixels only, 12 entries)
- DITCH: the perimeter ditch, a dark line along the outer edge of a pale band (spoil or track) on its
  inner west side, 790 px long, kinked at (857,348) and (932,535), blunt at the north-west end (635,167)
  and tapering to the south at (824,822). It encloses the casemate group on the east side only. A second
  straight double line (a ditch or hedge) lies north-west of the casemates, 225 px long.
- TRENCH x 2 (a zigzag of three arms; a bent line), BANK x 1 (a curved bank at the western edge of the
  casemate group), CRATERS x 4 (centre and radius in photograph pixels; counts rough: about 60, 25, 30
  and 20 craters; thin at the west edge and in the cultivated strips east of the ditch), and three
  TRACK/lane entries (the road at the left, the lane through the ditch's first kink, the curved road at
  bottom right with a walled yard) as ground, not works.

## Not traced, and why
- Minefields: cannot be seen. The outer cattle fence and the inner Dannert wire: not told from the
  ditch, spoil and tracks in the photograph, so none is traced (the intelligence appendix says two
  belts; the photograph shows no wire I can name).
- The 1944 ditch, wire, trenches and craters on the 1947 sheets: levelled and ploughed; no line could be read.
- Gonneville's buildings: the RAF photograph shows one walled yard only, and a village is not told from it;
  I name no village. In the 1947 site sheet the nearest buildings are a hamlet 250 m north-west and a
  row of white huts about 300 m north-east; not traced.
- The Dives marsh toward Varaville: the sheet `ign-1947-dives-varaville.png` (Varaville itself is at
  about x 2040, y 860) shows, east of the village, small drained paddocks, ditches and one meandering
  stream and a mottled dark and pale ground; **no standing water or flood shows in August 1947**, so no
  INUNDATION outline is traced and nothing there may be drawn as flooded from this sheet.
- Which parcel was glider field X or Y (the three coup-de-main landings): the sheet cannot say.
  By shape the wedge east of the canal bridge, between the road and the lane along the canal with its
  apex at the bridge's east end, is the only triangular parcel at the bridge, but in 1947 it is dark
  wooded wet ground; field Y is probably the large field between hedge bv7 and the Orne embankment
  north of the road. These are guesses from position (`fieldsNote` in `merville-benouville.json`);
  the third glider (No. 94) landed on the Dives, beyond every sheet here.
- The 1947 casemates' numbering, guns and embrasures: the sheet prints nothing.

## The three things an author most needs to know
1. **The RAF photograph is unregistered.** Nothing on it has a coordinate. The perimeter ditch,
   trenches and crater field can be described and counted but not placed; place the ditch only by the
   casemates (three are certain) and only as approximate, or leave it out.
2. **Only three casemates are certain.** The fourth is one of three candidates; and what stands
   in 1947 is the casemate as it stands, not the 1944 earthed-up mound the staff saw.
3. **All 1947 traces are AFTER (hindsight)**: hedges as a proxy for 1944, bridges where the bridges
   were. For the room before the gate, only the photograph (ALLIED_BEFORE) counts, and it cannot be
   drawn on the map. No flood, pond or wire is established by these sheets.
