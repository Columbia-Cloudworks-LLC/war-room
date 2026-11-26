# Fact-check: waterloo_1815__anglo_allied

Scope: advisors, 5 nodes, 9 map features, decision gate (3 choices, historicalOutcome, 4 ground-truth items, 3 corrections, 4 unplotted), editorialNote. About 175 atomic statements checked against usable dossier claims (LOW, or HIGH and VERIFIED). Dossier untouched, so check:sources was not re-run.

Counts: OK 158, OVERSTATED 8, UNCITED 1, LEAK 0, UNSUPPORTED 8 (cut or reworded, no new research).

| Where | Before | After | Reason |
|---|---|---|---|
| intel_prussians, gate rationale, ground truth | "two upon the march, and two more in readiness" | "Bülow's corps with the Second in support, and two more in readiness" | OVERSTATED vs c005 (II Corps "to support", not stated as marching) |
| intel_prussians | Bülow "stand on your left" | "reach the field" | UNSUPPORTED position (c005 gives only the march by Saint-Lambert) |
| intel_prussians | "his corps has those roads to march" | "Wavre is twelve miles away" | OVERSTATED: Wellington's "roads detestable" (c007) concerns the French turning move, not the Prussian route; c081 supports the distance |
| intel_prussians summary | "beaten back ... twelve miles of bad road" | "fallen back ... twelve miles to cover" | UNSUPPORTED ("beaten", "bad road") |
| "ridge" (staff_position summary, staff_right text and anchor, choice label, rationale) | "ridge" | "line" / "position" | UNSUPPORTED: only c056 says ridge, and it is HIGH but unverified, so not usable |
| staff_position | La Haye Sainte "in the centre" | "beside the Charleroi road, in front of the line" | UNSUPPORTED (c058 has no "centre") |
| staff_position | Uxbridge brought cavalry "in behind the army" | "back into this position" | UNSUPPORTED (c020) |
| staff_right | "English in Brussels"; "at once" | "the English"; cut | UNSUPPORTED (c009, c010) |
| staff_right summary | Frederick and Fourth Division "posted at Hal" | "ordered to Hal" | OVERSTATED (c022/c023 are orders) |
| ops_retreat, ground truth | "is in our front" | "is the one we must reckon with" | UNSUPPORTED: no usable AT_THE_TIME claim places the French army in front at 3 am |
| ground truth 3 | "Prussian headquarters was not of one mind" | "Gneisenau had his doubts of the English"; added clausewitz_1815 to sourceIds | OVERSTATED (c114/c115; c116 unusable); UNCITED ("promise was kept" rests on Clausewitz) |
| correction en_turn | "No turning move came." | Chesney: no detachment made, story not borne out | OVERSTATED vs c128 |
| editorialNote | "No record survives of a conference"; "reached him" | "No source used here records ..."; "reached Wellington" | Absence claim can't be sourced; ambiguous pronoun |

Kept deliberately: Blücher's answer as in hand at 3 am (Grolmann, about midnight, c005) is stated as Ropes's account; the editorialNote carries the Siborne/Ropes dispute. Transcripts are 182-189 words. All anchors verified verbatim.

Residual uncertainty:
1. The belief that the whole French army followed to Waterloo is inference, not sourced.
2. Müffling's "I did not yet know how things stood" is a light reading of "Things cannot be so bad" (c012).
3. "Grolmann wrote it" has a single source (Ropes).
4. Ground-truth "The promise was kept" is inferred from Clausewitz's timings.

Validation: validate:corpus and typecheck pass.

## Staging and exhibits audit (2026-11-18)

Scope: only what is new since the audit above, namely the 12 exhibits (7 reconstructions, 3 Capitaine map exhibits, 2 Rijksmuseum prints), the gesture notes and refs of all 53 beats, and the new editorialNote sentences on the chart terrain, the period maps and the prints. Transcripts, advisors, gate and map features were not re-audited. About 103 atomic statements were checked.

Counts: OK 96, OVERSTATED 2, UNCITED 0, LEAK 0, UNSUPPORTED 5. Two of the unsupported statements were saved by one quick check each, and the other three were cut or reworded.

What was checked:
- Reconstructions: every line, heading and caption was matched against usable claims. All 19 quoted passages are exact substrings of dossier evidence quotes (c003, c004, c009, c012, c019, c020, c022, c023, c027, c031, c033, c057). Unquoted lines rest on claim texts (c005, c007, c010, c018, c055, c058, c059). The doc_answer_from_wavre caption on the Siborne/Ropes dispute rests on c005 (VERIFIED), not on c006 (unusable). Exhibit sourceIds cover every supporting source.
- Archival items: I opened all five images. The Capitaine sheets 36 and 37 and the field crop are pre-1815 survey maps with no 1815 annotation; the only battle dates on them are 1692 and 1706. The prints (Wellington's house, Saint Joseph's church) show buildings, trees and villagers, with no damage, monuments or troops. The Rijksmuseum catalogue (c151, c152) supports the titles, the anonymous makers, the hand-coloured etching technique, the 1815-1825 dating and the series of seven views. `afterTheFact: true` is right (the series is "gezichten uit ca. 1820"). Licences were confirmed on the Commons pages: CC0 for the Rijksmuseum prints, and the LABW template (CC BY 4.0) for the sheets. The georeference fits match georeference/README.md (RMS 334, 243 and 190 m; 11, 13 and 8 points).
- Gestures: every POINT, SWEEP and SPAN follows its sentence or the promise it is about. The SWEEPs Enghien→Hal and Braine-le-Comte→Hal are ordered moves (c022, c023), and so is Quatre Bras→line (c020). The SPANs Wavre→HQ are "some twelve miles" (c081). The Saint-Lambert POINTs follow the route in the midnight answer (c005, AT_THE_TIME). No gesture shows the Prussian arrival, French intentions or anything else after about 3 a.m.

| Where | Before | After | Reason |
|---|---|---|---|
| map_capitaine_nivelles, map_capitaine_perwez captions | "Capitaine's reduction of the Ferraris survey" | "Capitaine's map drawn after Ferraris's" (wording aligned with the French briefing) | OVERSTATED: the catalogue says "dressée d'après celle de Ferraris, augmentée"; "reduction" and "survey" are not in it |
| same captions | "mounted in four sections on cloth" | "The scan shows the copy in four mounted sections." | OVERSTATED: the four sections are visible on the scan; "cloth" is in no catalogue text |
| credits of all three Capitaine exhibits | "engraved by Bellanger, Paris" | "engraved by Bellanger" | Engraver was UNSUPPORTED and is now sourced (catalogue: "gravé par la c[itoy]ene Bellanger", added as evidence to c148 and c150); "Paris" is cut because no quote holds it |
| editorialNote | "modern open data showing the present-day line of chaussées that existed in 1815" | "modern open data: the present-day line of the Charleroi and Mons roads and of the rivers" | UNSUPPORTED: no usable claim says these roads existed in 1815. The new wording names what the terrain config actually draws (N5, N6, rivers; no rail) |
| editorialNote | "the Lion's Mound (built later)" | "the Lion's Mound (raised in 1820-26)" | Was UNSUPPORTED; now sourced: new source wikipedia_lions_mound and claim c153 (LOW, HINDSIGHT) |
| editorialNote | "Capitaine's reduction of the Ferraris survey of the Austrian Netherlands" | "Capitaine's map of Belgium drawn after Ferraris's", with the scans credited to the Landesarchiv Baden-Württemberg (aligned with the French briefing) | UNSUPPORTED ("reduction", "survey", "Austrian Netherlands"); the new wording follows the catalogue title |

Uncertain or left as they are:
- doc_message_to_wavre caption, "It was a verbal message": inferred from Ropes's "The Duke told him" (c004) and Müffling's "verbal messages" (c003). Reasonable, but no source says in so many words that the reply was oral.
- The print_waterloo_chapel exhibit sits on ops_retreat sentence 0 ("how the cavalry came off yesterday"). The pairing is loose but states nothing false. The validator requires every exhibit to be used somewhere.
- The Rijksmuseum record for RP-P-OB-87.238 also says battle souvenirs were later shown in the house. The print shows none, so it is not a leak.
- The French briefing keeps "engraved by Bellanger, Paris" and "chaussées that existed in 1815". Here both were cut, because no dossier quote holds them. "Paris" does appear in the Commons catalogue field (publication place).
- check:sources was not re-run over all sources. I confirmed the two new quotes directly on their pages (Commons wikitext and the Wikipedia summary).

Validation: `npm run stage -- waterloo_1815__anglo_allied` (53 beats, 12 exhibits), `npm run validate:corpus` and `npm run typecheck` all pass.
