# Research report: stalingrad_evacuation_1942__soviet

- **Decision moment:** The Kremlin, by telephone to the Stalingrad front command post, night of 23 to 24 August 1942: are the factories to be evacuated across the Volga and mined, or kept working and defended?
- **Advisors:** Andrei Yeremenko (OPS); Aleksei Chuyanov (LOGISTICS); Aleksandr Vasilevsky (INTEL). No WEATHER advisor: nobody is documented reporting weather.
- **Counts:** 75 dossier sources, 300 claims (70 verified by three votes, 3 cut, the rest sourced only and unused where HIGH). The briefing cites 36 sources across 5 nodes and 11 map features, and rests on 82 claims (claims-used.json).
- **Method:** five scouts and a gap scout per briefing, biography scouts shared across the campaign (research/stalingrad_1942__common/scouts), an author agent writing spec.py, three-vote verification of the HIGH claims used (21 ballots under verify/, a second round for rewordings and for restorations), a stager, and one independent fact-check (fact-check.md). The corpus file is generated from spec.py by research/stalingrad_1942__common/build.py, then `npm run stage`.
- **Skin and map:** `wwii-plotting-room`. Theater `STALINGRAD` is new: Natural Earth land (modern coast and river courses; the Tsimlyansk and Volgograd reservoirs did not exist), 10 m contours, eight streams and four railways from open data. Coordinates are OpenStreetMap points for the places the sources name (gazetteer.md).
- **Staging:** 47 beats, one per sentence; 14 exhibits (2 archival, 12 reconstructed); 0 weather picture(s). Archival: The first tractor, Stalingrad Tractor Plant, 1930 (dated 1930; Public domain (Commons: public domain in Russia, article 1281 of the Civil Code)). Archival: Stalingrad, Square of October, 1933 (dated 1933; Public domain). No georeferenced period map.
- **Portraits and flag:** archive likeness for Joseph Stalin, Andrei Yeremenko, Aleksei Chuyanov, Aleksandr Vasilevsky; flag set.
- **Notable cuts and caveats:**
  - Re-scoped after scouting. The request was for Stalin's refusal to evacuate civilians; no document or named participant could be found for such a ban (Stelnik, 2025, calls it a legend, and the city defence committee resolved on 24 August to evacuate women and children). What is sourced is his refusal that night to evacuate or mine the factories, in Yeremenko's memoir alone. The briefing is built on that, is marked TIER_3_CONTESTED, and the debrief treats the civilian ban as an unsourced legend.
  - Order No. 227 is quoted from its published text; figures for blocking detachments are the NKVD report's as historians print them, attributed.
  - The third option (mine now and prepare to give the city up) is not recorded as weighed; the note says so and its outcome is given as unknowable.
  - Chuyanov sits in the logistics chair as the party secretary responsible for the factories and the population; no intelligence officer is documented by name.

## Depth against the corpus

```
stalingrad_evacuation_1942__soviet beside 25 other briefings

measure                              this  median       range
advisors                                3       3         1-4
nodes                                   5       5         3-6
transcript words                      931     819    276-1125
words per node (median)               188     164      83-211
anchors per node                      2.2     2.6     1.7-3.2  LOW
map features                           11       8        4-22
feature kinds                           4       3         2-4
sources cited                          36      28       13-46
beats                                  47      47       20-61
beats with a gesture %                 43      38       20-73
beats with an exhibit %               100      95      50-100
gesture kinds used                      6       4         2-6
gestures marked earlier                 7       6        1-15
archival photographs/documents          2       2        0-12
archival maps                           0       0         0-4
georeferenced maps                      0       0         0-3
reconstructions                        12       7        3-14
weather pictures                        0       0         0-2
ground truth items                      7       5         4-7
plot corrections                        3       2         1-6
unplotted reveals                       3       3         0-5
outcome words (median)                 90      92      49-149
editorial note words                  442     301     169-456
advisor portraits                       3       3         0-4

MISSING: nothing

LOOK AT
  - no georeferenced period map (optional at continental scale; expected for a single battlefield)
  - LOW against the corpus: anchors per node
```

Reasons for what is left standing:

- Anchors per node (2.2) is just under the corpus median: three advisors, and Vasilevsky's line to Moscow was cut that night, so fewer cross-references are honest.
- Archive images: see Staging above.

