# Fact-check: Cannae reconstruction positions (both briefings)

Scope: only the change. That means the new camps, the crossing route and the battle-line FRONT features, their coordinates, fog of war, `decisionGate.groundTruthMap`, the editorial-note paragraph on the reconstruction, and beats that reference the new feature ids. Files: `public/corpus/cannae_216bc__roman.json` and `public/corpus/cannae_216bc__carthaginian.json`. Claims are cited from `research/cannae_216bc__<side>/dossier.json` and the georeference files in `research/cannae_216bc__shared/georeference/`. Plotting the reconstruction as CONFIRMED with plain labels is the user's choice, so it is not treated as a finding here.

`npm run validate:corpus` passes for both briefings. No file other than this report was edited.

## Findings

1. **Editorial note, both sides: "and no excavation has settled it"**
   - Problem: UNSUPPORTED. No claim mentions excavation: not p01, not p02, and none anywhere in either dossier.
   - Claims: none.
   - Fix: **cut** the clause. The sentence becomes "...Arnold (1886) and the Cambridge Ancient History (1930) put the battle on the left bank instead." (see also finding 2).

2. **Editorial note, both sides: "Arnold (1886) and the Cambridge Ancient History (1930) put the battle on the left bank instead"**
   - Problem: OVERSTATED for Arnold. In p01 Arnold reports that others (Mommsen, Ihne) put the battle on the left bank and calls that view "almost universal". He does not himself place it.
   - Claims: p01.
   - Replace with: "Arnold (1886) called the left-bank view almost universal, and the Cambridge Ancient History (1930) puts the battle on the left bank."

3. **Editorial note, both sides: "The camps, the crossing and the lines are plotted where ... puts them, on the right bank below Cannae."**
   - Problem: WRONG as written. The larger Roman camp and both of Hannibal's camps lie north of the river on Kromayer's map (p04, p05). Only the smaller camp and the battle are on the right (south) bank (p02, p03).
   - Claims: p02, p04, p05.
   - Replace with: "The camps, the crossing and the lines are plotted where Kromayer and Veith's map puts them, with the battle on the right bank below Cannae."

4. **Editorial note, both sides: "(after Kromayer 1912, Strachan-Davidson and Wilms)" and "map of 1922"**
   - Problem: OVERSTATED or uncited.
     - No claim says the atlas sheet follows Strachan-Davidson and Wilms. p01 says only that they argued the right-bank view after visiting the field.
     - "1922" appears only in the source title of `kromayer_atlas_6`, not in any verified claim.
   - Claims: p01, p04.
   - Replace with: "where Kromayer and Veith's map puts them (Kromayer's reconstruction of 1912)". Keep "of 1922" only if a claim quoting the sheet's or the atlas's date is added.

5. **Editorial note, both sides: "Their map was fitted to modern ground at six points, with a misfit of about 200 to 300 metres."**
   - Problem: Incomplete, slightly understated.
     - `npm run georeference` on `kromayer-blatt6.json` gives an RMS of 310 m (worst 472 m) over the six points, and 393 m RMS on the two hold-outs.
     - The undisclosed second step (`kromayer-features.py`) then shifts everything 172 m west and 87 m south by the mean residual of the four points near the field. After that shift those four points sit 47 to 245 m off (RMS about 170 m).
   - Claims: georeference files.
   - Replace with: "Their map was fitted to modern ground at six points (root-mean-square misfit about 310 metres) and then shifted to sit best on the four points nearest the field, which it now matches to within about 250 metres."

6. **groundTruthMap.corrections, both sides (Roman `front_roman_inf`, Carthaginian `front_punic_inf`): "...and the Cambridge Ancient History (1930) returned to the left bank."**
   - Problem: OVERSTATED. "Returned" asserts a reversal of scholarly opinion that p01 does not state. p01 only says the CAH places the battle on the left bank.
   - Claims: p01.
   - Replace with: "...and the Cambridge Ancient History (1930) placed it on the left bank."

7. **groundTruthMap.corrections, Roman `front_roman_inf`, `sourceIds`**
   - Problem: UNCITED. "Plotted where Kromayer and Veith draw it" rests on the map sheet, but `kromayer_atlas_6` is missing. The Carthaginian twin already has it.
   - Claims: p06.
   - Fix: change `sourceIds` to `["arnold_1886","cah_viii_1930","kromayer_atlas_6","kromayer_veith_3"]`.

8. **Label "Africans, Spaniards and Celts: the crescent"**
   - Where: Carthaginian `mapFeatures.front_punic_inf` and Roman `groundTruthMap.unplotted.gt_front_punic_inf`.
   - Problem: OVERSTATED. Polybius forms the crescent from the Spaniards and Celts only. The Africans stand at either end as a reserve (Kromayer's map steps them back). The label puts the Africans inside the crescent.
   - Claims: s16, s17, p07.
   - Replace with: "Spaniards and Celts in a crescent, Africans at either end"

9. **Roman `mapFeatures.route_crossing`, label "The crossing this morning"**
   - Problem: Tense and fog of war.
     - The Roman decision moment is sunrise, before the order to cross. The gate's alternatives include "Keep the army in its camps today".
     - The `ops_line` transcript is conditional ("if you lead us over the river, this is the line as you have ordered it").
     - A FRIENDLY route labelled as done presents the historical choice as already made.
   - The Carthaginian label is correct: there the moment is "as the Romans cross the river".
   - Claims: s12, p06, p08.
   - Replace with (Roman only): "The crossing, if ordered"

10. **Carthaginian `nodes.ops_crossing.beats[1]`**
    - Sentence: "Just after sunrise the consul began to move his forces out of both camps."
    - Current beat: TRACE `route_crossing`, note "out of both camps, across the river".
    - Problem: OVERSTATED. Only the troops of the larger camp crossed. Those of the smaller camp were already on that bank and were drawn up beside them. The note says both crossed, and the TRACE of the crossing belongs to the next sentence.
    - Claims: s12, p08, p06.
    - Fix, in `research/cannae_216bc__carthaginian/staging.json`, then `npm run stage -- cannae_216bc__carthaginian`:
      - beats[1] becomes `{"focus": ["camp_large","camp_small"], "exhibit": {"exhibitId": "photo_ofanto_park"}}`
      - beats[2] becomes `{"focus": ["front_roman_cav","front_roman_inf","front_allied_cav"], "gesture": {"kind": "TRACE", "refs": [{"featureId": "route_crossing"}], "note": "the larger camp crosses and forms at once"}, "exhibit": {"exhibitId": "doc_roman_seen"}}`

11. **Carthaginian `nodes.ops_crossing.beats[10]`**
    - Sentence: "Our slingers and pikemen are over the river and stationed in front."
    - Current beat: POINT `front_punic_inf`, note "slingers and pikemen in front".
    - Problem: Minor. The POINT sits on the main infantry line, which per k09 is not yet formed: Hannibal sends the light troops over first, then crosses at two places and draws up. The note reads as if the skirmishers were at the plotted line.
    - Claims: k09.
    - Replace the note with: "in front of where our line will form". Keep the gesture.

12. **Roman `nodes.ops_ground.beats[6]`**
    - Sentence: "I fortified a second camp beyond the river, to the east of the ford, to cover our foragers and to harass his."
    - Current beat: SWEEP `camp_large` to `camp_small`, note "beyond the river, east of the ford".
    - Problem: Minor. A SWEEP implies a movement, but the sentence and s08 describe a position, not a march between the camps.
    - Claims: s08, p03.
    - Fix: replace the gesture with `{"kind": "POINT", "refs": [{"featureId": "camp_small"}], "note": "beyond the river, east of the ford"}`. Edit staging.json, then `npm run stage -- cannae_216bc__roman`.

13. **Georeference input `kromayer-features.py`, `roman_large_camp` second corner (2315,625)**
    - Problem: Minor, no corpus change needed.
      - That point falls on the "Großes Lager" label, about 40 px (about 250 m) north of the camp's actual east corner, which is near (2328,665).
      - It moves the plotted centre (`camp_large.position`) by only about 10 px (about 65 m), well inside the fit misfit.
    - Claims: p05.
    - Optional: change the corner to (2328,665) and regenerate. The centre would move to about 41.33361, 16.16502.

## Checked and found sound

### Coordinates
- Every new feature in both files matches `kromayer-features.json` exactly. This covers the four camp centres, the 3-point crossing, the three Roman fronts, and on the Carthaginian side the cavalry, the 5-point crescent and the Numidians.
  - The Roman fronts are stored east to west. The skin draws front teeth on the left of the path direction (`TheaterMap.tsx` `frontTeeth`), so the Roman teeth face south and the Carthaginian teeth (west to east) face north. That matches Polybius's facing (s15).
- I recomputed three points from the affine coefficients plus the 172/87 m shift: large camp corner, Roman right end, crescent east end. All three reproduce the stored values to 5 decimals.
- The shift equals the mean residual of Cannae, Paulustimolo, Boccuto and Basso (dE 172.5, dN 87 m).

### Against the map image
I drew every source pixel over the Kromayer sheet (scratch `/tmp/claude-1000/-home-viralarchitect-projects-war-room/92626aa1-e416-4baa-b800-539449bfcf0c/scratchpad/audit/marked.jpg`) and compared with `verify-camps.jpg` and `verify-lines.jpg`:
- The larger Roman camp and Hannibal's second camp (L'Oliva) are both north/west of the river, on the same bank, as Polybius says (s09, p04, p05).
- The smaller camp at Mad.na del Petto is south-east, across the river (s08, s09, p03).
- Hannibal's first camp (dashed) is south-west of Monte di Canne (p05).
- The crossing follows the blue arrow from the large camp south-east across the river to C. Carcere (p06).
- The Roman line lies north of the Carthaginian line (p02, p07).
- The Roman right (west) end sits at R. del Carcere on the escarpment, and the left end at Cas.e Vecchie (p02, p06).
- The three blue blocks and the red Schwere Reiter / Libyer / Gallier und Spanier / Libyer / Leichte Reiter segments are traced correctly. The crescent's apex point is at the forward step of "Gallier und Spanier".
- The Roman right stands about 1 km from the modern channel. The editorial note discloses this (Kromayer: the river may then have run closer to the escarpment, s43).

### Map feature labels and citations
| Feature | Claims |
|---|---|
| Larger and Smaller Roman camp | s08, s09, p03, p04, p05 |
| Hannibal's camp | s09, p04, p05, p08 |
| Hannibal's first camp, by Cannae | p05 |
| Roman cavalry (Aemilius), Roman infantry, Allied cavalry (Terentius) | s13, s14, p06; the end blocks are unlabelled on the map, and the cavalry identification comes from Polybius and Livy |
| Spanish and Celtic horse (Hasdrubal) | s16, s18, p07 |
| Numidian horse | s16, p07; Polybius and Livy disagree on the commander, so none is named, as the note says |
| Carthaginian "The crossing this morning" | s12 / decision moment |

All `sourceIds` include a source of the supporting claims.

### Fog of war, Roman side
- No Carthaginian line, no "crescent", no Hasdrubal or Numidian-horse label and no crescent coordinate appears anywhere in the Roman file outside `decisionGate`: not in mapFeatures, beats or exhibits.
- The crescent appears only as `gt_front_punic_*` in `groundTruthMap.unplotted` and in the gate's crosshair.

### Fog of war, Carthaginian side
- The Roman lines and the crossing are things the room is watching (decision moment: "as the Roman army crosses the river and forms up"; s12 and s13 are AT_THE_TIME here).
- The Punic line is Hannibal's own order (s16, s17 are AT_THE_TIME in this dossier).

### groundTruthMap
- Roman `gt_front_punic_cav` note: s16, s18, s26.
- Roman `gt_front_punic_inf` note: s16, s17, s19, s25. The label is covered under finding 8.
- Roman `gt_front_numidians` note: s16, s13, s26 (it was the allied horse the Numidians engaged).
- Roman `site_cannae` wind correction: s20, s21.
- `gt_venusia` and `gt_vultur` are unchanged and cited.
- On both sides the mapState crosshair is at the crescent apex (41.29817, 16.19363), matching the plotted path.

### Editorial note
Apart from findings 1 to 5, the paragraph checks out:
- The modern Ofanto channel and Kromayer's remark on the river: s43.
- "gained more and more ground since the late nineteenth century": p01 ("seit Ende des vorigen Jahrhunderts").
- Polybius's facing versus the Roberts Livy: s15.
- The two sides' paragraphs are identical.

### Beats on new ids
These match their sentences:
- **Roman `ops_ground`:** POINT camp_large "two thirds" (s08); POINT camp_hannibal "by this same bank" (s09); covering forces focused on both camps (s10).
- **Roman `intel_numidians`:** POINT camp_small "not held by the enemy" (s09); SWEEP camp_hannibal to camp_small (s11, Livy "across the river", a sourced movement).
- **Roman `ops_line`:** TRACE route_crossing "cross and form at once" (s12, p08); one focus per wing (s13, s14); "ten thousand foot in my own camp" focused on camp_large (s30, s08); SWEEP camp_large to camp_hannibal "to take all his baggage" (s30, a stated conditional order).
- **Carthaginian `ops_crossing`:** fronts, apart from the beats in findings 10 and 11.
- **Carthaginian `ops_line`:** one focus per segment (s16, s17).
- **Carthaginian `ops_ground`:** POINT on both lines "Romans face south, we face north" (s15).
- **Carthaginian `ops_supply`:** SWEEP camp_hannibal to camp_small "to the palisade" (s10, s11).
- Beats that only focus a camp during non-spatial sentences show nothing false.
