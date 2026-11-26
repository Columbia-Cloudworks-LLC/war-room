# Research report: stalingrad_surrender_1943__german

- **Decision moment:** Headquarters 6th Army near Gumrak, 8 January 1943: the Soviet ultimatum; accept, ask for freedom of action, or reject it.
- **Advisors:** Arthur Schmidt (OPS); Hans-Valentin Hube (INTEL); Wilhelm Adam (LOGISTICS). No WEATHER advisor: nobody is documented reporting weather.
- **Counts:** 63 dossier sources, 364 claims (108 verified by three votes, 2 cut, the rest sourced only and unused where HIGH). The briefing cites 29 sources across 5 nodes and 10 map features, and rests on 115 claims (claims-used.json).
- **Method:** five scouts and a gap scout per briefing, biography scouts shared across the campaign (research/stalingrad_1942__common/scouts), an author agent writing spec.py, three-vote verification of the HIGH claims used (36 ballots under verify/, a second round for rewordings and for restorations), a stager, and one independent fact-check (fact-check.md). The corpus file is generated from spec.py by research/stalingrad_1942__common/build.py, then `npm run stage`.
- **Skin and map:** `wwii-plotting-room`. Theater `STALINGRAD` is new: Natural Earth land (modern coast and river courses; the Tsimlyansk and Volgograd reservoirs did not exist), 10 m contours, eight streams and four railways from open data. Coordinates are OpenStreetMap points for the places the sources name (gazetteer.md).
- **Staging:** 56 beats, one per sentence; 10 exhibits (1 archival, 9 reconstructed); 0 weather picture(s). Archival: Soldiers beside a Ju 52, captioned Pitomnik, 1942-43 (dated 1942-43, marked made after the moment; Creative Commons Public Domain Mark 1.0, applied by the Flickr uploader (Commons: PDM-owner)). No georeferenced period map.
- **Portraits and flag:** archive likeness for Friedrich Paulus, Hans-Valentin Hube; none found for Arthur Schmidt, Wilhelm Adam (to be generated: research/portraits-to-generate.md); flag set.
- **Notable cuts and caveats:**
  - The deadline is given two ways by the sources (10:00 in the text Izvestiya printed on 17 January 1943; 15:00 in Adam and a 2021 Ministry of Defence publication); the briefing states the conflict.
  - Hube's whereabouts on the 8th: Manstein has him at Army Group Don's headquarters that day, returning; the note says so.
  - Reworded after refuted votes: c138 (now c359), c229 (now c360). Ten note disclosures were restored after a second vote.
  - The prisoner and return figures are each attributed (91,000; Hayward's 108,000; about 6,000 returned).

## Depth against the corpus

```
stalingrad_surrender_1943__german beside 25 other briefings

measure                              this  median       range
advisors                                3       3         1-4
nodes                                   5       5         3-6
transcript words                      924     819    276-1125
words per node (median)               185     164      83-211
anchors per node                      2.4     2.6     1.7-3.2
map features                           10       8        4-22
feature kinds                           3       3         2-4
sources cited                          29      28       13-46
beats                                  56      47       20-61
beats with a gesture %                 27      40       20-73  LOW
beats with an exhibit %                98      95      50-100
gesture kinds used                      4       4         2-6
gestures marked earlier                 4       7        1-15
archival photographs/documents          1       2        0-12
archival maps                           0       0         0-4
georeferenced maps                      0       0         0-3
reconstructions                         9       7        3-14
weather pictures                        0       0         0-2
ground truth items                      6       5         4-7
plot corrections                        5       2         1-6
unplotted reveals                       1       3         0-5  LOW
outcome words (median)                130      90      49-149
editorial note words                  446     301     169-456
advisor portraits                       1       3         0-4

MISSING
  - no portrait for OPS Arthur Schmidt (archive rendition, else list under NEEDS GENERATED PORTRAIT)
  - no portrait for LOGISTICS Wilhelm Adam (archive rendition, else list under NEEDS GENERATED PORTRAIT)

LOOK AT
  - transcripts tell of messages but no beat uses SIGNAL (needs a sourced receiving place)
  - no georeferenced period map (optional at continental scale; expected for a single battlefield)
  - LOW against the corpus: beats with a gesture %, unplotted reveals
```

Reasons for what is left standing:

- Schmidt and Adam have no portrait: listed in research/portraits-to-generate.md.
- Gestures on 27% of beats and no SIGNAL: the briefing is about a paper and returns; the ultimatum's route into the pocket is not sourced to a named place.
- One unplotted reveal: the Soviet side's dispositions for Operation Ring are plotted corrections rather than new points.
- Archive images: see Staging above.

