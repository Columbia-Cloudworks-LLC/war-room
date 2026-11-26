# Research report: stalingrad_city_1942__german

- **Decision moment:** Headquarters 6th Army at Golubinsky on the Don, 13 October 1942, the eve of the attack on the Tractor Factory: one more concentrated assault, stop and build a reserve, or propose a winter line.
- **Advisors:** Walther von Seydlitz-Kurzbach (OPS); Arthur Schmidt (INTEL). No WEATHER advisor: nobody is documented reporting weather.
- **Counts:** 49 dossier sources, 321 claims (71 verified by three votes, 1 cut, the rest sourced only and unused where HIGH). The briefing cites 22 sources across 5 nodes and 10 map features, and rests on 81 claims (claims-used.json).
- **Method:** five scouts and a gap scout per briefing, biography scouts shared across the campaign (research/stalingrad_1942__common/scouts), an author agent writing spec.py, three-vote verification of the HIGH claims used (27 ballots under verify/, a second round for rewordings and for restorations), a stager, and one independent fact-check (fact-check.md). The corpus file is generated from spec.py by research/stalingrad_1942__common/build.py, then `npm run stage`.
- **Skin and map:** `wwii-plotting-room`. Theater `STALINGRAD` is new: Natural Earth land (modern coast and river courses; the Tsimlyansk and Volgograd reservoirs did not exist), 10 m contours, eight streams and four railways from open data. Coordinates are OpenStreetMap points for the places the sources name (gazetteer.md).
- **Staging:** 47 beats, one per sentence; 14 exhibits (3 archival, 11 reconstructed); 0 weather picture(s). Archival: Luftbild Stalingrad, 13 August 1942 (dated 13 August 1942; CC BY-SA 3.0 de). Archival: Air photograph of Stalingrad, dated 1941 (dated 1941, marked made after the moment; CC BY-SA 3.0 de). Archival: Stalingrad, sheet M-38-114, Rußland 1:100,000 (1942) (dated VIII.1942 (Truppenausgabe 1, August 1942); Scan shared by Mapster (igrek.amzp.pl) for non-commercial use). Period map under the chart: Stalingrad, sheet M-38-114, Rußland 1:100,000 (1942).
- **Portraits and flag:** archive likeness for Friedrich Paulus, Walther von Seydlitz-Kurzbach; none found for Arthur Schmidt (to be generated: research/portraits-to-generate.md); flag set.
- **Notable cuts and caveats:**
  - The scope's premise that Paulus stripped his own flanks did not survive the sources: the reinforcements for the assault (305th Infantry Division, 14th Panzer Division, later the engineer battalions) were released from above him. The briefing says what was moved and by whom.
  - Two advisors only (Seydlitz, Schmidt). Niemeyer (Ic) and the quartermaster have no birth year online and cannot be cast; the note says who is absent.
  - Reworded after a refuted vote: c037 (now c313). The fact-checker removed a weather picture whose kind and place had no claim, so the one sentence mentioning rain shows no weather.
  - The period sheet covers the city and the factories only (Gumrak, Gorodishche and Beketovka are off it); its fit is 83 m on ten points, 69 m on three held out, and extrapolated in the north-east quarter. The imprint on the sheet (a German reprint of a captured Soviet map) is not stated: its scan is served over http only, which the dossier does not accept for evidence printed on an image.
  - Owed: c207 (Greiner's entry of 17 October naming the tractor works) is sourced but was not put to a vote, so it is not used.

## Depth against the corpus

```
stalingrad_city_1942__german beside 25 other briefings

measure                              this  median       range
advisors                                2       3         1-4
nodes                                   5       5         3-6
transcript words                      942     819    276-1125
words per node (median)               188     164      83-211
anchors per node                      3.2     2.5     1.7-3.2
map features                           10       8        4-22
feature kinds                           3       3         2-4
sources cited                          22      28       13-46
beats                                  47      47       20-61
beats with a gesture %                 26      40       20-73  LOW
beats with an exhibit %                96      95      50-100
gesture kinds used                      3       4         2-6
gestures marked earlier                 3       7        1-15  LOW
archival photographs/documents          2       2        0-12
archival maps                           1       0         0-4
georeferenced maps                      1       0         0-3
reconstructions                        11       7        3-14
weather pictures                        0       0         0-2
ground truth items                      6       5         4-7
plot corrections                        6       2         1-5
unplotted reveals                       3       3         0-5
outcome words (median)                120      90      49-149
editorial note words                  449     301     169-456
advisor portraits                       1       3         0-4

MISSING
  - no portrait for INTEL Arthur Schmidt (archive rendition, else list under NEEDS GENERATED PORTRAIT)

LOOK AT
  - node intel_means uses a weather word ('rain') but no beat lays a weather picture (right only where it is a bare criterion)
  - transcripts tell of messages but no beat uses SIGNAL (needs a sourced receiving place)
  - LOW against the corpus: beats with a gesture %, gestures marked earlier
```

Reasons for what is left standing:

- Schmidt has no portrait in any archive searched; he is listed in research/portraits-to-generate.md.
- Gestures on 26% of beats: most sentences read from strength returns and orders, shown as papers. No SIGNAL: the orders' receiving places are not named by the sources.
- The 'rain' line: see above.

