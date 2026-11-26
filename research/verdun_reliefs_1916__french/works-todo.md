# Works and their traces: verdun_reliefs_1916__french (state after pass 2a)

Traced paths are copied and thinned by `works_paths.py` into `works_paths.json`; `spec.py` and `replay_build.py`
read that file. Sheets: Reichsarchiv, Der Weltkrieg Band 10 (1936), Skizze 16 (west bank, April) and Skizze 11
(east bank, starting position of 16 April). Each traced work rests on a trace claim awaiting its vote
(`verify/batch-5.md`, `batch-6.md`); if a claim is CUT the work goes back to the fallback named here.

| Where | Id | Trace | Claim | Fallback if cut |
|---|---|---|---|---|
| chart + replay | `front_leftbank` / `w_fr_front` | sk16_french_34 | chart: c303, c304, c392; replay: c451 | Hill 304, 500 m south of Béthincourt, Mort-Homme (reconstructed) |
| chart + replay | `front_avocourt` / `w_fr_avo` | sk16_french_01 | chart: c303, c239, c302; replay: c450 | Avocourt to Hill 304 (reconstructed) |
| chart + replay | `front_sbeth` / `w_fr_sbeth` | sk16_french_51 | chart: c303, c235; replay: c452 | out |
| replay | `w_fr_caur` | sk16_french_72 | c453 | Mort-Homme to Cumières (reconstructed) |
| replay | `w_second` (Jubert's second position) | sk16_french_66 | c454 with c388, c389 | out |
| replay | `w_ger_start` | sk16_german_start_4apr | c438 | Malancourt, Béthincourt, Bois des Corbeaux (reconstructed) |
| gate | `gt_line_11apr_west`, `gt_line_11apr_east` | sk16_german_reached_9_11apr_west / _east | c439, c440 | out |
| chart | `front_rightbank` | sk11_french_front_thiaumont_caillette_vaux, the part east of 5.438 E | c375, c374, c307 | Caillette wood, Vaux pond, Damloup (reconstructed) |
| chart | `front_fortvaux` | sk11_french_front_fort_vaux | c375, c153 | out |
| replay | `w_fr_right`, `w_fr_fortvaux` | the same two lines, whole | c448, c449 | Thiaumont farm, Caillette wood, Vaux pond (reconstructed) |
| replay | `w_ger_right`, `w_ger_vaux` | sk11_german_start_16apr_douaumont_caillette, _vaux_woevre | c446, c447 | Douaumont village, Fort Douaumont, Vaux village (reconstructed) |

Sheet claims every traced work also cites: c435, c436, c437 (Skizze 16: what it is, its legend, its red lines);
c443, c444, c445 (Skizze 11). c442 (the French lines in depth as a group) is cited by the replay's opening shot.

Still RECONSTRUCTED, by decision:
- `works_barrage` (Avocourt to Fort de Marre): Skizze 16's rear line runs to Fort Bourrus, not Fort de Marre, so it is not the line Pétain names.
- `w_night` (replay only): from 170 m south of the Mort-Homme point to the west end of sk16_french_68; the sheet hides the trenches on the Toter Mann under hatching.
- `w_crest`, `w_crest_holes`, `w_last` (June): no sheet traced for those dates.
- Forts and the Vaux pond dyke: at their OpenStreetMap positions. The sketches put them 33 to 97 m off (Fort Vaux 97 m east), so the surveyed modern positions were kept.
- `works_craters_mh` / `w_craters`: a point and a radius from the Seventh Corps report.

Not drawn: Jubert's communication trench from the Bois Bourrus (no sheet prints communication trenches);
the works Wasserstelle, Bärentatze, Wiesenburg and Spinne (north of the line reached, or west of the story;
no verified text claim here says when each fell); Skizze 10 (a generalised sketch; Skizze 11 serves); Skizze 15
(March: before the line this briefing shows).
