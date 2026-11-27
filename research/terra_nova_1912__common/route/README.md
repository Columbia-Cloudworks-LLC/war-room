# The southern journey as the Track Chart draws it

`track-chart-trace.json` is the line of Scott's southern journey traced from one printed map, the
"British Antarctic Expedition 1910-13. Track Chart of Main Southern Journey", a fold-out in Scott's
Last Expedition, vol. 1 (London: Smith, Elder & Co., 1913). **It is the chart's line, not a survey of
where the men walked.** The chart was drawn after the expedition from the sledging records; between
its camp marks it draws straight lines, and where its draughtsman put a mark is what this file gives.
It is a hindsight document (it draws the whole return to the Tent): for the debrief and the replay,
never for a chart before the order.

## Files
- `track-chart-trace.json`: `outward` and `return` as `[lon, lat]` (east longitude 0 to 360), a point
  at every mark and bend the chart prints and straight interpolation between them, at least every
  15 km (every 8 km on the Beardmore Glacier); `marks`, every label printed beside the lines with
  `side` (out or return), lon/lat, the pixel on the scan, and a note where something is odd;
  `georeference`, the fit used; `misfitKm`.
- `trace.py`: the pixel readings and the build (re-run after changing a reading).
- `track-chart-georef.json`: the control points (also in
  `research/terra_nova_buckley_1912__british/georeference/`, whose README has the residual table).
- `track-chart-overlay.json`: the trace in scan pixels, for
  `npm run -s mapcrop -- public/exhibits/terra_nova_1912/track-chart-main-southern-journey-1913.jpg --overlay research/terra_nova_1912__common/route/track-chart-overlay.json --only out,return --out <png>`.
- `polarfit.py`: the same fit on an equidistant or stereographic plane, and a quadratic variant, for
  comparison.

## The scan and the fit
The Internet Archive scan of the Biodiversity Heritage Library copy (item ScottquotslasteIScot, leaf
0945, 2357 x 3277), twice the size of the Commons copy cut from the same page; delivered as
`public/exhibits/terra_nova_1912/track-chart-main-southern-journey-1913.jpg`. Lettering and camp
numbers read at 4x. No larger free scan was found: the Biodiversity Heritage Library's own pages
answer 403 to scripts, and the Toronto and Illinois copies on the Internet Archive were not searched
leaf by leaf.

Fitted on the polar stereographic plane (170 E up) from 16 graticule crossings and the chart's Pole
mark: **RMS 5.4 km, hold-outs 5.0 km**, about 10 px. The sheet itself is uneven at that level (the
170 E meridian is 5 to 10 px off straight; the 80 S parallel is about 20 px nearer the Pole on its
east side than its west); an equidistant plane (5.0 km) or a quadratic warp (leave-one-out 5.3 km)
does no better. So any traced point may sit some 5 km from where the chart's own graticule would put
it, and the chart's Pole mark itself comes out at 89 deg 56' S.

The trace against the printed line: every reading was redrawn over the scan with `mapcrop
--overlay` and corrected until the drawn lines lay on the printed ones; they now agree to 2 to 4 px
(1 to 2 km) all the way, a little more on the upper Beardmore where the outward and return lines run
together under the lettering of the glacier's name.

## What the marks are
On this sheet the numbers beside the lines are **dates**, not camp numbers: the return side runs Jan.
18th at the Pole, 19 ... 31, Feb. 1st ... 29, Mar. 1st ... Mar. 9th at Mount Hooper, and the
outward side from Nov. 27 to 30, Dec. 1st at the Southern Barrier Depot, through the glacier in
December to Jan. 1st 1912 and 17 by the Pole. The labels are kept as printed. Not every day is
marked (outward 5 to 8 December, the blizzard at the glacier's foot, and 8 January; on the return
9 to 12 and 14 February, 5 to 8 March and everything north of Mount Hooper except the crosses for
Oates and the Tent). Two return marks are printed twice (31 near 86 deg 50' S; 24 at and just north
of the Southern Barrier Depot; 4 twice near 81 deg S, of which one is probably a 5 misprinted or
misread: both look like 4 at 4x).

North of Mount Hooper the outward marks (Nov. 1st at Corner Camp, then 2 to 15) do **not** match the
journal: One Ton was reached on 15 November but its ring stands between the marks 8 and 9, and Mount
Hooper is Camp 17 (21 November) in the journal but the ring marked 15 on the chart, followed at once
by 21. What these first marks count is not printed on the sheet.

## Against the journal latitudes
Journal figures from `research/terra_nova_1912__common/gazetteer.md` (JOURNAL_FIX, MAPPED_FEATURE and
DERIVED rows as marked). Traced latitudes carry the fit's 5 km (about 3').

| Place (journal) | Journal / gazetteer | Chart mark (as printed) | Traced | Chart minus journal |
|---|---|---|---|---|
| Corner Camp | -78.033, 169.0 (SCAR, approximate) MAPPED | Nov. 1st Corner Camp | 78 deg 01.2', 169.08 | about 1' |
| Bluff Depot | 79 S (Atkinson, not quoted) NO_FIX | 6 Bluff Depot | 78 deg 56.5' | |
| One Ton Depot | 79 deg 29' (camp 79 deg 28.5') JOURNAL_FIX | One Ton Depot | 79 deg 25.8' | 3' north |
| Camp 17, Mount Hooper, 21 Nov | 80 deg 35' JOURNAL_FIX | 21 (the ring 15 Mt Hooper at 80 deg 30.0') | 80 deg 33.8' | 1' north (ring 5' north) |
| Middle Barrier Depot, 26 Nov | 81 deg 35' JOURNAL_FIX | Mid Barrier Depot | 81 deg 33.5' | 1.5' north |
| Southern Barrier Depot, Camp 27, 1 Dec | 82 deg 47' JOURNAL_FIX | Dec. 1st S. Barrier Depot | 82 deg 44.0' | 3' north |
| Camp 28, 2 Dec | 83 deg JOURNAL_FIX | 2 | 82 deg 56.8' | 3' north |
| Lower Glacier Depot, 10 Dec | about -83.6, 171 DERIVED | 10 Lower Glacier Depot | 83 deg 30.6', 171.65 | 5' north of the estimate |
| Camp 37, 15 Dec | about 84 deg 8' JOURNAL_FIX | 15 | 83 deg 59.8' | 8' north |
| Mid Glacier Depot | about -84.3, 169.4 DERIVED | 17 Mid Glacier Depot | 84 deg 24.5', 170.45 | 6' south, 1 deg east of the estimate |
| Upper Glacier Depot, Camp 43, 21 Dec | 85 deg 7', 163 deg 4' JOURNAL_FIX | 21 (depot ring at 85 deg 04.0', 162.69) | 85 deg 06.9', 163.22 | 0' (longitude 8' east) |
| Camp of 22 Dec | 85 deg 13.5', 161 deg 55' JOURNAL_FIX | 22 | 85 deg 13.3', 161.87 | 0' |
| Three Degree Depot, Camp 53, 31 Dec | 86 deg 56' JOURNAL_FIX | 31 Three Degree Depot | 87 deg 00.3' | 4' south |
| Camp 55, 3 Jan | 87 deg 32' JOURNAL_FIX | 3 (Lt Evans party ret.d at 87 deg 28.3') | 87 deg 33.3' | 1' south |
| Camp 62 depot, 10 Jan | 88 deg 29', 159 deg 33' JOURNAL_FIX | 10 (ring; the ring 1½ Degree Depot at 88 deg 26.5') | 88 deg 31.6', 159.02 | 3' south (longitude 0.5 deg west) |
| Camp 66, 14 Jan | lunch 89 deg 20' 53" JOURNAL_FIX | 14 | 89 deg 21.2' | 0' |
| Depot left 15 Jan | lunch 89 deg 26' 57" DERIVED | 15 (and the ring Last Depot at 89 deg 11.5') | 89 deg 27.9' | 1' (the ring 15' north) |
| Camp 68, 16 Jan | noon 89 deg 42' JOURNAL_FIX | 16 | 89 deg 38.5' | 3.5' north |
| Camp 69, Pole Camp, 17 Jan | lunch 89 deg 53' 37" JOURNAL_FIX | 17 | 89 deg 54.9' | 1' south |
| The Pole | 90 | Jan. 18th 1912 South Pole | 89 deg 56.3' | the fit's misfit at its own Pole mark |
| Upper Glacier Depot, back 7 Feb | as above | 7 (return) | 85 deg 07.0', 162.89 | 0' |
| Camp R. 22 under Mount Buckley, 8 Feb | about -84.98, 164 DERIVED | 8 (return) | 85 deg 01.3', 163.73 | 2' south of the estimate |
| Evans collapsed 17 Feb | NO_FIX | Evans (cross) | 83 deg 34.0', 171.33 | |
| Lower Glacier Depot, back 18 Feb | as above | 18 (return) | 83 deg 29.8' | |
| Southern Barrier Depot, back 24 Feb | 82 deg 47' | 24 (return) | 82 deg 44.1' | 3' north |
| Middle Barrier Depot, back 1 Mar | 81 deg 35' | Mar. 1st | 81 deg 33.5' | 1.5' north |
| Mount Hooper Depot, back 9 Mar | 80 deg 35' (Camp 17) | Mar. 9th | 80 deg 30.0' | 5' north |
| Oates walked out, 16/17 Mar | NO_FIX | Oates (cross) | 79 deg 49.0', 169.49 | |
| The Tent, 19 to 29 Mar | "within 11 miles" of One Ton; Speyer letter 79.5; cairn note 79 deg 50'; DERIVED 79 deg 40' | Tent (cross) | 79 deg 31.8', 169.54 | 8' north of the derived figure |

Where the chart and the journal agree is the plateau and the upper glacier, where Scott and Bowers
took sights: there the marks fall within 0 to 4' of the printed fixes, inside the fit's own misfit.
The Barrier marks run about 3' north throughout, which is about the fit's misfit and may be no more.

## Against the gazetteer: what disagrees
- **The Tent.** The chart draws the Tent only 6' (about 6 nautical miles) south of its own One Ton
  ring, not the 11 miles of Scott's "within 11 miles of depot", and at 79 deg 32' S against the
  cairn note's 79 deg 50'.
- **Which depot is "Last".** The gazetteer calls the depot of Camp 62 (10 Jan, 88 deg 29') the "Last
  depot". The chart calls that one "1½ Degree Depot" and prints "Last Depot" on a second ring at
  89 deg 11.5', between the outward marks 13 and 14; the journal left its last depot on 15 January at
  about 89 deg 27'. The chart's ring stands 15' north of that.
- **Mount Hooper.** The depot ring is labelled 15 at 80 deg 30'; the journal's Camp 17 of 21 November
  (80 deg 35') is the chart's next mark, 21.
- **Upper Glacier Depot.** The ring is drawn 3' north and a little west of the camp mark 21, which
  itself agrees with the journal's fix to the minute.
- **The Barrier marks before Mount Hooper** follow neither the journal's dates nor its camp numbers
  (above).
- The return labels confirm the gazetteer's return dates where it has them (Upper Glacier 7 Feb,
  Buckley 8 Feb, Mid Glacier 13 Feb, Lower Glacier 18 Feb, Southern Barrier 24 Feb, Middle Barrier
  1 Mar, Mount Hooper 9 Mar).
