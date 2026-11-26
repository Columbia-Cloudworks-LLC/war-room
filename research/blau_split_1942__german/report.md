# Research report: blau_split_1942__german

- **Decision moment:** Hitler's headquarters at Vinnitsa, 23 July 1942, as Directive No. 45 is drafted: send both army groups on at once (Stalingrad and the Caucasus together), or take them in turn.
- **Advisors:** Franz Halder (OPS); Reinhard Gehlen (INTEL); Eduard Wagner (LOGISTICS). No WEATHER advisor: nobody is documented reporting weather.
- **Counts:** 63 dossier sources, 351 claims (87 verified by three votes, 4 cut, the rest sourced only and unused where HIGH). The briefing cites 24 sources across 5 nodes and 12 map features, and rests on 96 claims (claims-used.json).
- **Method:** five scouts and a gap scout per briefing, biography scouts shared across the campaign (research/stalingrad_1942__common/scouts), an author agent writing spec.py, three-vote verification of the HIGH claims used (27 ballots under verify/, a second round for rewordings and for restorations), a stager, and one independent fact-check (fact-check.md). The corpus file is generated from spec.py by research/stalingrad_1942__common/build.py, then `npm run stage`.
- **Skin and map:** `wwii-plotting-room`. Theater `SOUTHERN_RUSSIA` is new: Natural Earth land (modern coast and river courses; the Tsimlyansk and Volgograd reservoirs did not exist), the great rivers from Natural Earth centre lines. Coordinates are OpenStreetMap points for the places the sources name (gazetteer.md).
- **Staging:** 47 beats, one per sentence; 12 exhibits (1 archival, 11 reconstructed); 1 weather picture(s). Archival: Situation briefing, Army Group South headquarters, Poltava, 1 June 1942 (dated 1 June 1942; CC BY-SA 3.0 DE). No georeferenced period map.
- **Portraits and flag:** archive likeness for Adolf Hitler, Franz Halder, Reinhard Gehlen, Eduard Wagner; flag set.
- **Notable cuts and caveats:**
  - Halder, Gehlen and Wagner report; Halder's diary (volume VII, free on militera.lib.ru) and the OKW war diary (scanned PDFs on znaci.org) carry most of the at-the-time picture. Jodl and List are in the debrief only.
  - Quotes first taken from a garbled archive.org OCR of the U.S. Army history were moved to the clean HyperWar chapters (`repoint.py`); three that could not be found there were dropped.
  - Cut: Shirer's account of Hitler's outburst at Halder (a single secondary source, c045); every figure for Soviet reserves that rested on one popular site.
  - The roads not taken rest on Ziemke and Bauer's and Doerr's assessments, attributed; Doerr is classed as a participant's testimony and used only as "Doerr writes".

## Depth against the corpus

```
blau_split_1942__german beside 25 other briefings

measure                              this  median       range
advisors                                3       3         1-4
nodes                                   5       5         3-6
transcript words                      871     819    276-1125
words per node (median)               189     164      83-211
anchors per node                      3.0     2.5     1.7-3.2
map features                           12       8        4-22
feature kinds                           4       3         2-4
sources cited                          24      28       13-46
beats                                  47      47       20-61
beats with a gesture %                 32      40       20-73
beats with an exhibit %               100      95      50-100
gesture kinds used                      4       4         2-6
gestures marked earlier                 8       6        1-15
archival photographs/documents          1       2        0-12
archival maps                           0       0         0-4
georeferenced maps                      0       0         0-3
reconstructions                        11       7        3-14
weather pictures                        1       0         0-2
ground truth items                      7       5         4-7
plot corrections                        5       2         1-6
unplotted reveals                       4       3         0-5
outcome words (median)                141      90      49-149
editorial note words                  447     301     169-456
advisor portraits                       3       3         0-4

MISSING: nothing

LOOK AT
  - transcripts tell of movement but no beat uses MOVE (needs sourced start and end)
  - no georeferenced period map (optional at continental scale; expected for a single battlefield)
```

Reasons for what is left standing:

- No MOVE: the armies' advances before 23 July are told by front line and date in the sources, not by route, so they are shown as SWEEPs and SPANs between sourced places.
- No period map: none is expected at continental scale.

