# Report: hiroshima_1945__american

**Decision moment.** President Truman at the "Little White House", Babelsberg, on the evening of 25 July 1945, after the directive to use the bomb has gone to General Spaatz with Stimson's and Marshall's approval. Historical choice: let the order stand and issue the declaration. The other two courses (a warning naming the weapon or a demonstration; holding the bomb while blockade, bombing and Soviet entry work) are posed by the project, and the gate and the editorial note say so: no document shows either put to him at Potsdam, and no written record shows him ordering the bombing.

**Who reports.** Stimson (OPS, as of 24 July: he left on the 25th), Marshall (LOGISTICS), Byrnes (INTEL), and one document seat, "The Secretary of War's papers" (WEATHER slot), whose two nodes record Groves's report on the Trinity test and Bard's memorandum of 27 June. What Marshall and Byrnes said to Truman about using the bomb is not recorded: their reports are drawn from their departments' documented papers. Leahy is left out.

**Counts.** 334 sources and 992 claims in the dossier (184 verified, 7 cut, 801 sourced and unvoted). Verification: 113 claims in round 1 (106 verified, 6 refuted, 1 cut), 8 rewrites verified in round 2; replay: 70 voted (65 verified, 5 refuted), 5 rewrites verified. No claim was refuted twice.

**Notable corrections to the owner's pasted design and the popular story.** The four advisers named never sat in one meeting; Bard had left office and his memorandum went to Stimson's office; the Kyushu casualty table was deleted from the paper for the President and "a million" was added to Truman's 1953 letter by his staff; the Target Committee's "focussing" hills did not reach Truman's room, and the 1946 surveys found the city flat; the castle held the Chugoku Military District headquarters, the Second General Army sat at Futabanosato; Truman learned at sea and the statement went out sixteen hours after the bomb; Tokyo's council first met on 9 August; no source gives computed overpressure rings (the rings are the Manhattan District's measured distances).

**Charts.** Briefing on WESTERN_PACIFIC; replay cuts between WESTERN_PACIFIC, HIROSHIMA_BAY and three places on no chart (Potsdam, the Augusta, Washington). Coast and rivers are today's: the delta has a later shore and five of its seven channels of 1945.

**Exhibits.** 30 archival (US National Archives, Truman Library, Strategic Bombing Survey, Army Map Service; each with the holder's words on rights), 13 reconstructions quoting the documents. Before the order: the directive, the Trinity photographs, Potsdam photographs, the April air mosaic. After: the cloud, the city, photographs of the injured (the keloid photograph is now unused), the surrender, the Army Map Service plan (fit about 29 m) and the Survey's extent-of-fire map (about 54 m), from which the devastation outlines are traced. Unused and stored: Truman's diary pages, a Trinity eyewitness report, a desk photograph, an Okinawa photograph, the Missouri.

**Portraits and flag.** Archive photographs for all (Truman, Stimson (undated Army-history scan), Marshall, Byrnes; Groves and Bard as the recorded men, Bard cropped from a 1944 Navy press photograph). 48-star flag; Japan's flag on the card from the Guadalcanal briefings.

**Depth.** Table below. LOW: anchors per node, gesture kinds (nearly every cable has an end off the chart, so they are papers, not gestures). No weather picture for "cloud" in the Trinity report: Alamogordo is off the chart. The "missing portrait" for the document seat is by design.

**Fact-check.** fact-check.md: about 330 statements; 14 overstated, 5 uncited and 16 unsupported corrected or cut; no hindsight before the gate; one verdict removed (Bard's advice marked UNHEEDED).

**Owed.** Restorable by one more vote: c117/c038, c113, c2014 (the Survey map's printed title and legend), c344, c380, c921, c747, c370, c919, c453, c429. Three verifier-found sources keep placeholder ids (extra_history, extra_nsarchive, extra_en) and do not show as citations. Photograph rulings (Matsushige and others) await the owner. The replay is long (about 1,400 spoken words with quotations). Placeholder skin: wwii-plotting-room.

## depth.py

```
hiroshima_1945__american beside 45 other briefings

measure                              this  median       range
advisors                                4       3         1-4
nodes                                   6       5         3-8
transcript words                     1135     857    276-1134
words per node (median)               188     164      83-211
anchors per node                      2.0     2.7     1.0-3.3  LOW
map features                            8       9        4-39
feature kinds                           3       3         1-6
sources cited                         140      30      13-100
beats                                  54      51       20-61
beats with a gesture %                 31      38       10-73
beats with an exhibit %               100      98      50-100
gesture kinds used                      2       4         2-6  LOW
gestures marked earlier                 7       7        0-24
archival photographs/documents         27       2        0-16
archival maps                           2       0         0-4
georeferenced maps                      2       0         0-3
reconstructions                        13      10        3-19
weather pictures                        0       0         0-4
ground truth items                      5       6         4-7
plot corrections                        3       3         0-9
unplotted reveals                       2       3         0-8
outcome words (median)                124     107      49-159
editorial note words                  411     442     169-758
advisor portraits                       3       3         0-4

MISSING
  - no portrait for WEATHER The Secretary of War's papers (archive rendition, else list under NEEDS GENERATED PORTRAIT)

LOOK AT
  - node n_test uses a weather word ('cloud') but no beat lays a weather picture (right only where it is a bare criterion)
  - transcripts tell of messages but no beat uses SIGNAL (needs a sourced receiving place)
  - LOW against the corpus: anchors per node, gesture kinds used

```
