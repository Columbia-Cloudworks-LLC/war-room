# Research report: winter_storm_1942__german

- **Decision moment:** Headquarters 6th Army at Gumrak, 19 December 1942: the relief force is on the Mishkova; break out to meet it (Thunderclap), sortie only (Winter Storm), or stay.
- **Advisors:** Arthur Schmidt (OPS); Wilhelm Adam (INTEL); Wolfgang Pickert (LOGISTICS). No WEATHER advisor: nobody is documented reporting weather.
- **Counts:** 45 dossier sources, 329 claims (111 verified by three votes, 0 cut, the rest sourced only and unused where HIGH). The briefing cites 26 sources across 6 nodes and 12 map features, and rests on 125 claims (claims-used.json).
- **Method:** five scouts and a gap scout per briefing, biography scouts shared across the campaign (research/stalingrad_1942__common/scouts), an author agent writing spec.py, three-vote verification of the HIGH claims used (39 ballots under verify/, a second round for rewordings and for restorations), a stager, and one independent fact-check (fact-check.md). The corpus file is generated from spec.py by research/stalingrad_1942__common/build.py, then `npm run stage`.
- **Skin and map:** `wwii-plotting-room`. Theater `DON_VOLGA` is new: Natural Earth land (modern coast and river courses; the Tsimlyansk and Volgograd reservoirs did not exist), the great rivers from Natural Earth centre lines. Coordinates are OpenStreetMap points for the places the sources name (gazetteer.md).
- **Staging:** 58 beats, one per sentence; 12 exhibits (1 archival, 11 reconstructed); 1 weather picture(s). Archival: Paulus and Seydlitz-Kurzbach, November 1942 (dated November 1942; CC BY-SA 3.0 DE). No georeferenced period map.
- **Portraits and flag:** archive likeness for Friedrich Paulus; none found for Arthur Schmidt, Wilhelm Adam, Wolfgang Pickert (to be generated: research/portraits-to-generate.md); flag set.
- **Notable cuts and caveats:**
  - The scope's premise that Manstein ordered an immediate breakout on the 19th did not survive the sources: his order of that day set Winter Storm in motion and held Thunderclap for a later word. The briefing follows the order's text.
  - Schmidt, Adam and Pickert report; Adam and Pickert sit in chairs that are not their own (disclosed in the note). Eismann's visit is told from Manstein's account, attributed.
  - The army's tanks: 40 to 50 (Adam) against about 100 (Manstein; Ziemke and Bauer); both in the note. The figure of 80 (c068) was refuted and is not used.
  - The relief corps' track runs through Zalivsky, a sourced waypoint added after verification.

## Depth against the corpus

```
winter_storm_1942__german beside 25 other briefings

measure                              this  median       range
advisors                                3       3         1-4
nodes                                   6       5         3-6
transcript words                     1120     819    276-1125
words per node (median)               187     164      83-211
anchors per node                      2.8     2.5     1.7-3.2
map features                           12       8        4-22
feature kinds                           4       3         2-4
sources cited                          26      28       13-46
beats                                  58      47       20-61
beats with a gesture %                 34      40       20-73
beats with an exhibit %                97      95      50-100
gesture kinds used                      6       4         2-6
gestures marked earlier                 7       6        1-15
archival photographs/documents          1       2        0-12
archival maps                           0       0         0-4
georeferenced maps                      0       0         0-3
reconstructions                        11       7        3-14
weather pictures                        1       0         0-2
ground truth items                      6       5         4-7
plot corrections                        3       2         1-6
unplotted reveals                       3       3         0-5
outcome words (median)                132      90      49-149
editorial note words                  448     301     169-456
advisor portraits                       0       3         0-4  LOW

MISSING
  - no portrait for OPS Arthur Schmidt (archive rendition, else list under NEEDS GENERATED PORTRAIT)
  - no portrait for INTEL Wilhelm Adam (archive rendition, else list under NEEDS GENERATED PORTRAIT)
  - no portrait for LOGISTICS Wolfgang Pickert (archive rendition, else list under NEEDS GENERATED PORTRAIT)

LOOK AT
  - node ops_order uses a weather word ('Storm') but no beat lays a weather picture (right only where it is a bare criterion)
  - node ops_eismann uses a weather word ('Storm') but no beat lays a weather picture (right only where it is a bare criterion)
  - no georeferenced period map (optional at continental scale; expected for a single battlefield)
  - LOW against the corpus: advisor portraits
```

Reasons for what is left standing:

- No advisor has a portrait: Schmidt, Adam and Pickert have no likeness in any archive searched and are listed in research/portraits-to-generate.md.
- The two 'Storm' lines are the operation's name, not weather.

