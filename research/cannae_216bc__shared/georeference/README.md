# Kromayer's reconstruction on modern ground

Source: Kromayer and Veith, *Schlachten-Atlas zur antiken Kriegsgeschichte*, Römische Abteilung Blatt 6 (1922), "Schlachtkarte" 1:50,000, the same map as Karte 8 of *Antike Schlachtfelder* III.1 (1912). Scan: https://archive.org/download/kromayerveithschlachtenatlas/page/n30_w2400.jpg (4166 x 3450 px). The map draws the battle, so it is hindsight and is not shown in either briefing; it is used only to measure positions.

## Fit (`kromayer-blatt6.json`, `npm run georeference`)

| point | map px | modern point | residual |
|---|---|---|---|
| Cannae citadel (Monte di Canne) | 2088, 1278 | OSM way 54512985, archaeological park | 397 m |
| C. Paulustimolo | 2110, 942 | OSM node 1352411949, Masseria Paolostimolo | 282 m |
| Mas. Boccuto | 1921, 1515 | OSM node 3506768479, La Boccuta (hamlet) | 69 m |
| Ma di Basso | 1594, 1155 | OSM way 408457588, Masseria di Basso (ruins) | 152 m |
| San Ferdinando | 896, 1242 | OSM relation 41202 | 472 m |
| Barletta | 3755, 925 | OSM relation 41200 | 301 m |
| hold-out: Pera di Sotto | 1047, 1534 | OSM node 963684164, the ford named after the farm | 546 m |
| hold-out: Staz. di Canne | 1558, 1557 | OSM way 407383283, Stazione di Casalonga (identification a guess) | 105 m |
| dropped: Monte Altino | 2938, 1632 | OSM node 612206966 is the hamlet, about 1.7 km from the summit | |

Affine fit RMS 310 m; scale 6.35 x 6.40 m/px (the printed bar gives 6.08), axes within 0.5 degrees of north-up. The map is a redrawn sketch at 1:50,000 and most field names on it (Madonna del Petto, Rione del Carcere, Rione Vecchia, Cas.e Vecchie) are not in OpenStreetMap, so no better control exists.

`kromayer-features.py` reads each camp's corners, the crossing arrow and both lines off the scan, applies the fit, and then shifts everything by the mean residual of the four control points near the field (172 m west, 87 m south) so the field sits against the modern ground; the local misfit is then about 200 m. Output: `kromayer-features.json`, read by `write_briefings.py`.

Checked after the fit: the larger Roman camp and Hannibal's second camp fall north of the modern Ofanto, the smaller Roman camp south of it, as on Kromayer's map. The river drawn on the chart is the modern channel, which the west end of the Roman line touches; Kromayer allows that the ancient channel may have run closer to the escarpment.
