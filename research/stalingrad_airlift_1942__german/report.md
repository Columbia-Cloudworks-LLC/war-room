# Research report: stalingrad_airlift_1942__german

- **Decision moment:** The Wolfsschanze, 24 November 1942: 6th Army is encircled; order a breakout, or hold and supply it by air.
- **Advisors:** Kurt Zeitzler (OPS); Hans Jeschonnek (LOGISTICS); Alfred Jodl (INTEL). No WEATHER advisor: nobody is documented reporting weather.
- **Counts:** 69 dossier sources, 330 claims (103 verified by three votes, 3 cut, the rest sourced only and unused where HIGH). The briefing cites 40 sources across 5 nodes and 10 map features, and rests on 113 claims (claims-used.json).
- **Method:** five scouts and a gap scout per briefing, biography scouts shared across the campaign (research/stalingrad_1942__common/scouts), an author agent writing spec.py, three-vote verification of the HIGH claims used (39 ballots under verify/, a second round for rewordings and for restorations), a stager, and one independent fact-check (fact-check.md). The corpus file is generated from spec.py by research/stalingrad_1942__common/build.py, then `npm run stage`.
- **Skin and map:** `wwii-plotting-room`. Theater `DON_VOLGA` is new: Natural Earth land (modern coast and river courses; the Tsimlyansk and Volgograd reservoirs did not exist), the great rivers from Natural Earth centre lines. Coordinates are OpenStreetMap points for the places the sources name (gazetteer.md).
- **Staging:** 53 beats, one per sentence; 15 exhibits (1 archival, 14 reconstructed); 1 weather picture(s). Archival: Demyansk pocket: air transport with a Junkers Ju 52 (dated 22 December 1941; CC BY-SA 3.0 DE (Creative Commons Attribution-Share Alike 3.0 Germany)). No georeferenced period map.
- **Portraits and flag:** archive likeness for Adolf Hitler, Kurt Zeitzler, Hans Jeschonnek, Alfred Jodl; flag set.
- **Notable cuts and caveats:**
  - Zeitzler, Jeschonnek and Jodl report. Göring was in Paris and is in the debrief only.
  - Göring's 600-ton assurance could not be dated to the 24th (c034 and c156 refuted twice; Ziemke gives it undated), so it is told in the debrief as undated.
  - The aircraft figures do not agree and are set side by side, attributed: Vaughan and Donoho, Richthofen's diary as Hayward quotes it, and Greiner's note of 25 November.
  - Cut: c171; reworded: c120 (now c321), c161 (now c322). The manifest gives the date only: an hour first entered for the decision had no source.
  - Seven beats look far off the theater (Rastenburg, the Berghof, Vitebsk); the chart shows the theater as an island there (a skin limitation, reported to the owner).

## Depth against the corpus

```
stalingrad_airlift_1942__german beside 25 other briefings

measure                              this  median       range
advisors                                3       3         1-4
nodes                                   5       5         3-6
transcript words                      908     819    276-1125
words per node (median)               189     164      83-211
anchors per node                      2.8     2.5     1.7-3.2
map features                           10       8        4-22
feature kinds                           4       3         2-4
sources cited                          40      28       13-46
beats                                  53      47       20-61
beats with a gesture %                 34      40       20-73
beats with an exhibit %               100      95      50-100
gesture kinds used                      4       4         2-6
gestures marked earlier                13       6        1-15
archival photographs/documents          1       2        0-12
archival maps                           0       0         0-4
georeferenced maps                      0       0         0-3
reconstructions                        14       7        3-14
weather pictures                        1       0         0-2
ground truth items                      7       5         4-7
plot corrections                        3       2         1-6
unplotted reveals                       3       3         0-5
outcome words (median)                120      90      49-149
editorial note words                  427     301     169-456
advisor portraits                       3       3         0-4

MISSING: nothing

LOOK AT
  - no georeferenced period map (optional at continental scale; expected for a single battlefield)
```

