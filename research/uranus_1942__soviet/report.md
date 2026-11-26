# Research report: uranus_1942__soviet

- **Decision moment:** The Kremlin, 13 November 1942: Zhukov and Vasilevsky report on the counter-offensive; launch it as planned while 62nd Army is held on the minimum, or spend reserves in the city.
- **Advisors:** Aleksandr Vasilevsky (OPS); Georgy Zhukov (LOGISTICS). No WEATHER advisor: nobody is documented reporting weather.
- **Counts:** 87 dossier sources, 346 claims (102 verified by three votes, 5 cut, the rest sourced only and unused where HIGH). The briefing cites 44 sources across 6 nodes and 14 map features, and rests on 119 claims (claims-used.json).
- **Method:** five scouts and a gap scout per briefing, biography scouts shared across the campaign (research/stalingrad_1942__common/scouts), an author agent writing spec.py, three-vote verification of the HIGH claims used (36 ballots under verify/, a second round for rewordings and for restorations), a stager, and one independent fact-check (fact-check.md). The corpus file is generated from spec.py by research/stalingrad_1942__common/build.py, then `npm run stage`.
- **Skin and map:** `wwii-plotting-room`. Theater `DON_VOLGA` is new: Natural Earth land (modern coast and river courses; the Tsimlyansk and Volgograd reservoirs did not exist), the great rivers from Natural Earth centre lines. Coordinates are OpenStreetMap points for the places the sources name (gazetteer.md).
- **Staging:** 61 beats, one per sentence; 15 exhibits (1 archival, 14 reconstructed); 1 weather picture(s). Archival: Chuikov and Gurov, Stalingrad (dated November 1942, marked made after the moment; CC BY 4.0). No georeferenced period map.
- **Portraits and flag:** archive likeness for Joseph Stalin, Aleksandr Vasilevsky, Georgy Zhukov; flag set.
- **Notable cuts and caveats:**
  - Two advisors (Vasilevsky, Zhukov), both from their memoirs as attributed testimony, checked against the Stavka ciphers published on stalingrad1942-1943.ru.
  - A scout mistranslated the Stavka cipher of 26 October (it withdraws tank corps to refit; it does not commit them); caught in review and corrected before authoring.
  - Reworded after refuted votes: c226 (now c339), c249 (now c340). Restored after a second vote: c192 (Chuikov's "refused us almost nothing" beside "neither units nor tanks").
  - 62nd Army's ration and ammunition norms are given only where a source prints a figure; the popular "minimal rations" wording has no figure behind it and is not used.

## Depth against the corpus

```
uranus_1942__soviet beside 25 other briefings

measure                              this  median       range
advisors                                2       3         1-4
nodes                                   6       5         3-6
transcript words                     1125     819    276-1120
words per node (median)               189     164      83-211
anchors per node                      2.8     2.5     1.7-3.2
map features                           14       8        4-22
feature kinds                           4       3         2-4
sources cited                          44      28       13-46
beats                                  61      47       20-58
beats with a gesture %                 43      38       20-73
beats with an exhibit %               100      95      50-100
gesture kinds used                      4       4         2-6
gestures marked earlier                10       6        1-15
archival photographs/documents          1       2        0-12
archival maps                           0       0         0-4
georeferenced maps                      0       0         0-3
reconstructions                        14       7        3-14
weather pictures                        1       0         0-2
ground truth items                      6       5         4-7
plot corrections                        4       2         1-6
unplotted reveals                       3       3         0-5
outcome words (median)                112      90      49-149
editorial note words                  443     301     169-456
advisor portraits                       2       3         0-4

MISSING: nothing

LOOK AT
  - transcripts tell of messages but no beat uses SIGNAL (needs a sourced receiving place)
  - no georeferenced period map (optional at continental scale; expected for a single battlefield)
```

Reasons for what is left standing:

- No SIGNAL: the reports of 13 November were made in person; earlier ciphers are shown as papers because only their text, not their route, is sourced.

