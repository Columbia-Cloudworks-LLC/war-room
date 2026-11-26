# Fact-check: megiddo_1457bc__egyptian (20 November 2026)

Independent audit against `dossier.json`, the archive.org scans of Breasted (Ancient Records II, sections 415-435, with his brackets) and Nelson (1913, the translation of lines 18-49, pages 7-13 and 21-28, notes 43-54), the verifiers' reasons in `verify/` and `verify/round1/`, every archive image used, and the screenshots. Fixes are in `spec.py`, `staging.json` (edited directly: the generator `scratch/mkstaging_megiddo.py` was NOT re-run and is now behind), `exhibits.json`, `portraits.json`, `dossier.json` and `gazetteer.md`. Rebuilt, re-staged, re-shot.

Final checks: `build.py` wrote the corpus (96 claims used, 0 to verify); `npm run stage` 49 beats, 15 exhibits (3 archival), 4 of 4 portraits, flag; `validate:corpus` clean for this briefing; `typecheck` clean; `check:sources` "every usable claim rests on a quote that was found, or on adversarial verification".

## What was checked

49 transcript sentences (29 now marked: 19 SCHOLAR, 10 PROJECT), 5 titles and summaries, 3 advisors, 9 map features, the gate (3 choices, the historical outcome, 7 ground-truth pairs, 4 corrections, 3 unplotted), the editorial note, 12 papers line by line, 3 archive exhibits, 4 portraits and the emblem, 49 beats, the manifest entry. Roughly 260 atomic statements: about 235 OK, 11 OVERSTATED, 0 UNCITED, 3 LEAK (outcome before the gate), 9 UNSUPPORTED or unmarked (4 unsourced negatives, 3 restorations followed silently, 2 facts with no claim).

## Rulings asked for

1. **log_march sentence 8** ("the Asiatics had fallen into disagreement, each man fighting against his neighbour"). Breasted prints "Now, (at) that period [the Asiatics had fallen into] disagreement, each man [fighting] against [his neighbor]", with a note that "fighting" is restored from the determinative. Only "disagreement, each man ... against" stands on the wall. The restoration carries the meaning: **marked SCHOLAR**. Its beat now shows the last row of the paper `tab_march`, which prints the brackets.
2. **The author's policy held against the bracketed text.** Two more unmarked sentences failed it:
   - ops_council sentence 5, "Will not horse come behind horse, and man behind man likewise?": Breasted has "horse come behind [horse and man behind] man", four restored words after Maspero, and Nelson restores differently ("[horse, the troops] and the people likewise"). **Marked SCHOLAR.**
   - log_march sentence 1, "your majesty was at Tjaru": "[his majesty was in]" is restored. **Reworded** to what stands: "The record of this campaign opens at Tjaru, in year twenty-two, on the twenty-fifth day of the fourth month of the second season: the first victorious expedition." Left unmarked.
   - Passed as written (one restored word or a translator's supplied word in round brackets, sense plain): ops_council 0, 2, 3, 7, 8, 9, 10; intel_enemy 0, 2, 3, 8; log_march 3, 4, 5.
3. **The wrong mouth (intel_enemy).** The node carries a SCHOLAR note saying the news is the king's own speech in the Annals and that the messengers are Nelson's reading; the paper `doc_king_words` says in its caption "these words are in the king's own mouth, spoken to his troops at Yehem". The first sentence still read as the messenger's own news, so it now begins "Majesty, as you have told your army, that enemy of Kadesh has come and entered into Megiddo." Sentences 5 to 7 (the men sent ahead, their return, their report) are marked and match Nelson pages 22-23 and note 43. Nelson's "in all probability" for the return causing the council is carried by the note's "Nelson's reading".
4. **log_aruna (wholly PROJECT).** Every figure matches Nelson pages 10-12: a third to half a mile; about nine miles with five or six good springs and wells and smaller sources; best watered of the roads; 'Ar'arah about two hours from the mouth and seven or eight miles from Megiddo; about three miles from 'Ain Ibrahim to the mouth; two travellers abreast; ten yards about half a mile above the mouth; the tell unseen until a few hundred yards from the mouth; the watcher above Lejjun, a mile; several thousand troops in the opening. The node note began with an unsourced negative ("No ancient text describes this road"); it now reads "The Annals say of this road only that it threatened to be narrow ... Every sentence here is Harold Nelson's own observation of the Wadi 'Arah road on visits in 1909 and 1912, put in the scribe's mouth by this project on the assumption that the valley, its springs and its widths were much the same in the king's day." The same negative was in the caption of `doc_aruna_valley` and is narrowed the same way.
5. **Place equivalences by name only.** None has a dossier claim. Each is now said to be a step of this project, in the feature note (the mark on the feature stays SCHOLAR because `Inference` carries one `by`), in `gazetteer.md`, and in the editorial note:
   - Tel Esur as Nelson's Tell el-Asawir: `site_junction`, `road_aruna`, `road_zefti` notes.
   - Tel Yokneam as Tell Kaimun: `road_zefti` note (Nelson only says Tell Kaimun "probably marks the site of Jokneam").
   - Yamma as Nelson's Yemma: `zone_yehem` note.
   - Nahal Qeni as the brook Kina: only the debrief camp leans on it; `gt_camp_kina` note says so. The chart itself prints the modern name "Nahal Qeni".
   - Gaza as the modern city: acceptable as a staging point if labelled; the label now reads "Gaza (the modern city)".
   - The chart's printed place names (skin basemap, not mine to edit) put Nelson's names "Yemma (Yehem?)", "Tell el-Asawir" and "Tell Kaimun (Jokneam)" on the OSM points: the same equivalence, unmarked there.
6. **Gaza points restored.** `POINT @gaza` with `earlier` "the fourth day" (sentence 3) and "the fifth day" (sentence 4) added to `staging.json`. Screenshots: Gaza sits on the coast with land under it, the pencil ring and the dated slip are clear of the paper. The MOVE on sentence 5 runs as a straight dashed track from Gaza to the Yehem circle, on land, with the slip "the sixteenth day"; the paper covers the right half of the chart but not the track.
7. **The Annals wall photograph: dropped.** I opened the file and the record. The picture shows the king standing before registers of vessels and other goods; the record's own English is "where the king recorded his tributes" and its Arabic description says it shows him before the offerings presented after his campaigns abroad. That is an image of what the campaigns brought in, shown before the gate on a sentence it does not illustrate (the council text is not in the frame). Removed from `exhibits.json` and from the editorial note; the file stays on disk. The beat it sat on shows `tab_march` row 5 instead.
8. **Portraits and emblem.** All opened, crops seen in the screenshots (king: head of the statue; OPS: the leading ensign bearer; INTEL: head and shoulders of the man with the chariot; LOGISTICS: the scribe's head; emblem: the cartouche). Changes: "who are not recorded" was an unsourced negative in three notes, now "whom the Annals do not name"; "of the Eighteenth Dynasty" removed from OPS as redundant; the INTEL note now gives the Museum's own title, 'Offerings of a Chariot and Horse', and description; the LOGISTICS note names Bologna and says the Commons page carries Italy's cultural-heritage notice. "The next king after Thutmose III" rested on no quote: added LOW claim **c248** (Breasted: "it is clear that Amenhotep II reigned his first year with Thutmose III"; "son, Amenhotep II, on the march into northern Syria"; both FOUND by the checker) and cited it on the two notes. Added the notice's own words as evidence on `portrait_logistics` (FOUND).
9. **The opposing card** (`flag_opponent`, dossier only). The name in `opponents.json` repeats the record ("Baal ... Megiddo, Strata IX-VII, Late Bronze Age, 1550-1200 BC, bronze, Oriental Institute Museum") and begins "Not a flag:". It claims no more than the record. Worth knowing: the range runs to 250 years after the battle, so the figurine may be much later than 1457 BC; the name gives the range and does not hide it.
10. **Chart findings (reported, not patched).**
    - On the corrected plot ("As it was") the labels at Megiddo lie on each other: "Enemy said to be waiting ?" appears twice, across "The camp by the brook of Kina, day 20", "The enemy's camp (Nelson)" and "Northern wing, day 21" (`_truth-2.png`). A skin matter.
    - "The three roads come together": Nelson says Yehem lay "at or near the junction of three roads" and that the three "meet on the coast plain at the foot of the Ridge not far from Tell el-Asawir", but also that "two roads start from Tell el-Asawir" and that the fourth (Taanach) road runs "from ez-Zeita". On the modern map Tel Esur is about 12.7 km north of Yamma and outside the 8 km Yehem circle, while Zeita is inside it. So Nelson's "meet" is a neighbourhood, not a point. Narrowed: the sentence is now "Near here the three roads over the ridge come together"; the feature is relabelled "Where two of the roads part (Tell el-Asawir)" and its note says the Taanach road is described from ez-Zeita (c237 added to its basis); ops_roads sentence 5 no longer has the Zefti road leave "the same meeting of the roads" but "most likely sets out where the road by Aruna does" (Nelson's hedge kept).

## Other changes

| Where | Before | After | Why |
|---|---|---|---|
| gate, choice aruna, label | "straight through the ridge, the king at the head" | "with the king at the head of his army" | the course is Nelson's reading in an unmarked label |
| gate, choice aruna, rationale | "and this is the road that leads to him" | cut | glue; Nelson says this is learned from later events |
| historicalOutcome | "The Annals themselves say that ... it would have captured Megiddo" | adds "in Breasted's translation and with the word 'captured' restored by him" | c177: restored word |
| groundTruth 5 | "The only record is the wall at Karnak." | "The record followed here is the wall at Karnak." | unsourced negative |
| gt_camp_kina note | "half a mile from the mouth of the pass and about a mile from the walls" | "along the south bank of the Kina, at the opening of the pass" | Nelson's half mile is from the mouth to the stream, not to the camp |
| road_zefti note; `doc_other_roads` caption; gazetteer | "Zefti itself is not located" / "No source locates Zefti" | Maspero, as Nelson reports, identified it with Saffa; Nelson objects and gives it no place | contradicted by c047 |
| `doc_officers_speech` line 5 | "[horse, and man behind]" | "[horse and man behind]" | quotation marks: Breasted has no comma |
| editorial note | "more interested in the booty"; "the victor's text"; "any length for the siege" | "made by a priest"; "the king's own monument"; cut | LEAK: the note is shown on the opening screen, before the gate |
| editorial note | "Yehem near Yemma ... Nelson's identifications" | Yemma is Petrie's, "which Nelson calls little more than guesswork" | c009 |
| editorial note | "Maspero placed Yehem" | "Maspero, as Nelson reports, placed" | verifier's narrowing of c010 |
| editorial note | "any count of the armies" left out | cut | Nelson's estimate is in the dossier (c113) |
| editorial note | no word on portraits, emblem, the Bologna notice or the name matches | added | disclosures the brief lists; Thaneni sentence and "our calendar's month and day" cut for room |

Editorial note: 506 words (allowed 520).

Marks added: ops_council 5 (SCHOLAR), log_march 8 (SCHOLAR). Marks removed or changed: none.

## Restorable by verification

No statement was cut for want of a verified HIGH claim. An open source could settle, and so turn a project step into a cited identification:
- Tel Esur is Tell el-Asawir; Tel Yokneam is Tell Kaimun (Tell Qamun); Yamma is the Yemma of the Survey of Western Palestine; Nahal Qeni is the brook Kina; the Annals' Gaza is the modern city.
- The Annals wall photograph could return in the debrief, with a claim that identifies the scene, if the skin comes to show exhibits there.

## Not resolved

- Breasted prints "messengers" in half brackets (his sign for a doubtful rendering) and Nelson reads "messages". The INTEL advisor rests on that one word. The advisor note says "a damaged line ... mentions messengers" and the paper gives both versions, but nothing says the word itself is doubtful, because no claim states Breasted's convention.
- The tomb-painting facsimile is typed PHOTOGRAPH in the tray; its caption says facsimile.
- `place_megiddo_carmel` is in `exhibits.json` but no beat shows it (the stager leaves it out with a warning). `claims-used.json` still lists `exhibit_annals_wall` and `exhibit_nelson_map`, which nothing uses now.
- "Aston reports that only 1479 BC fits" drops his range "between 1504 and 1454 BC"; left for room.
- ops_roads sentence 4 (the plain dry by this month) is Nelson's own remark, not part of his reconstruction of the officers' case; it is marked SCHOLAR and attributed on its paper, but the node note calls the whole node "their reasons".

## Not done

- Of 160 screenshots I opened eleven full frames and two contact sheets (the Gaza points, the MOVE, the junction, the last sentence of log_march, the opening, the gate, both corrected plots, one frame per portrait), not every one.
- The Baal figurine image and the unused Carmel photograph were not opened.
- `scratch/mkstaging_megiddo.py` was not updated to match `staging.json`.

## Depth after the audit

```
measure                              this  median       range
advisors                                3       3         1-4
nodes                                   5       5         3-6
transcript words                      791     857    276-1125
words per node (median)               162     171      83-211
anchors per node                      3.0     2.7     1.7-3.2
map features                            9       9        4-22
sources cited                          16      28       13-46  LOW
beats                                  49      48       20-61
beats with a gesture %                 47      38       20-73
beats with an exhibit %               100      97      50-100
gestures marked earlier                 3       7        1-19  LOW
archival photographs/documents          3       2        0-12
reconstructions                        12       9        3-18
ground truth items                      7       6         4-7
plot corrections                        4       2         0-8
unplotted reveals                       3       3         0-5
editorial note words                  506     427     169-519
advisor portraits                       3       3         0-4
MISSING: nothing
LOOK AT: no SIGNAL beat; no georeferenced period map; LOW sources cited, gestures marked earlier
```
