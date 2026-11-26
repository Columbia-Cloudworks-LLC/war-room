# Gazetteer: lagash_umma_2450bc__lagash (theater SUMER)

The SUMER theater has no local gazetteer. Every coordinate is OpenStreetMap's (through the dossier's
claims), and every ancient name is a modern identification. Nothing here is a located battlefield,
boundary or channel.

| Place (ancient) | Modern mound | lat | lon | OSM object | Whose identification | Dossier claim |
|---|---|---|---|---|---|---|
| Girsu | Tello | 31.5636 | 46.1771 | way 307334507 (name:en "Girsu") | Penn Lagash Archaeological Project; undisputed | c118, c120 |
| Lagash | Tell al-Hiba | 31.4188 | 46.4114 | way 1272837412 | Penn Lagash Archaeological Project; McMahon et al. 2023; undisputed | c118, c119 |
| Nigin (Nina) | Tell Zurghul | 31.3771 | 46.4954 | node 10977040296 | Penn Lagash Archaeological Project | c118, c121 |
| Umma | Tell Jokha (taken to be the OSM way named "Umma", أوما; not confirmed as the Jokha mound) | 31.6687 | 45.8876 | way 1341321492 | traditional; Bartash 2015 gives "Jokha (ancient Umma ?)". Rival: Frayne puts the Umma of the period at Umm al-Aqarib | c243, c245, c123 |
| Gisha, or Umma (rival) | Umm al-Aqarib | 31.6210 | 45.9330 | node 8853904404 | Frayne (Umma); Almamori (Gisha); Bartash takes no side. Debrief only | c123, c124, c125 |
| Zabalam | Tell Ibzeikh | 31.7435 | 45.8778 | node 5279096380 | Bartash 2015 "Tell Ibzekh (Zabala)" | c244, c245 |
| Kish | Tell Uhaimir | 32.5530 | 44.5825 | way 545656327 (name "Tell Uhaimir (Kish)") | OSM name; Hritz 2021 names Kish as the northern limit of Sumer. Off the chart; debrief only | c127 |

## Computed points (not places)

| Point | lat | lon | How | Used for |
|---|---|---|---|---|
| 10 km north of Girsu | 31.6535 | 46.1771 | Girsu point moved 10 km due north (Hritz 2021: an unsurveyed 78 ha site "10 km north of Girsu" on the channel from Zabalam, her candidate for Antasura; c151, c218) | end of `route_channel_zabalam`; debrief zone `gt_antasura` (radius 4 km) |
| Gu'edena zone centre | 31.6162 | 46.0324 | midpoint of the Girsu and Umma points; radius 12 km | `zone_guedena` (PROJECT inference; nobody has located the field) |

## Lines

- `route_channel_zabalam`: Zabalam to the point 10 km north of Girsu. Hritz 2021 (c216, c139), approximate straight stroke.
- `route_channel_umma`: Umma, Girsu, Lagash, Nigin. Hritz 2021 (c216, c139), approximate straight strokes.

Straight-line distances by the project's arithmetic on these points (c128, not a scholar's figures):
Girsu to Umma about 30 km, Girsu to Lagash about 27 km, Lagash to Nigin about 9 km, Girsu to Kish about 186 km.
