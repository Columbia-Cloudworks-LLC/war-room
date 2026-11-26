# Georeferencing: Railway map of Western Australia, 1931

Exhibit `map_railway_wa_1931`, file `public/exhibits/emu_war_deployment_1932/railway-wa-1931-wheatbelt.jpg` (3040 x 2000 px). Source: State Library of Western Australia, https://purl.slwa.wa.gov.au/slwa_b1915552_80 (Western Australian Government Railways, 1931; full image 5785 x 6319 px). The delivered file is the full-resolution Zoomify region x 1800, y 2000, 3040 x 2000, tiles stitched and re-encoded, not resampled.

Reproduce: `npm run georeference -- research/emu_war_deployment_1932__australian/georeference/map_railway_wa_1931.json`.

Result: 15 fit points, RMS 2077 m, worst 5194 m (Southern Cross). Hold-out (3): Campion 652 m, Kellerberrin 2027 m, Coolgardie 4551 m; hold-out RMS 2901 m. Scale about 167 m/px across, 170 m/px down. Coverage lon 116.47 to 121.81, lat -29.97 to -33.03.

Why only a sub-area, and why the misfit: the sheet is not a plain affine image of lon/lat. Its graticule converges southward (the 121 E mark sits about 55 px (of 2893) further west at the foot of the sheet than at the head), and station spacing is locally uneven (Burracoppin to Southern Cross is about 8% shorter on the map than the modern positions give). An affine fit cannot absorb that, so errors grow toward Southern Cross and Kalgoorlie. A first fit over the whole state sheet gave RMS 4.7 km with errors near 10 km at Kalgoorlie and Esperance, which is why the exhibit is cropped to the wheatbelt. Station symbols under red co-operative markers were read to about 2 to 5 px (330 to 850 m).

Modern coordinates are OpenStreetMap (Overpass API and Nominatim, queried 2026-11-18); stations use `railway=station|halt|stop` nodes, places use `place=*` nodes.

| Point | Use | x | y | OSM | Residual (m) |
|---|---|---|---|---|---|
| Wongan Hills | fit | 138 | 608 | OpenStreetMap node 6115114006 (railway=station, Wongan Hills) (-30.8931252, 116.716302) | 1064 |
| Wyalkatchem | fit | 528 | 797 | OpenStreetMap node 6872758358 (railway=station, Wyalkatchem) (-31.1809401, 117.3807162) | 1424 |
| Koorda | fit | 580 | 558 | OpenStreetMap node 275954995 (railway=station, Koorda) (-30.8247169, 117.4810858) | 954 |
| Bencubbin | fit | 795 | 548 | OpenStreetMap node 275991312 (railway=station, Bencubbin) (-30.8110164, 117.8597667) | 1414 |
| Mukinbudin | fit | 988 | 618 | OpenStreetMap node 6052305716 (railway=station, Mukinbudin) (-30.9141334, 118.2076094) | 1327 |
| Northam | fit | 128 | 1103 | OpenStreetMap node 1793989736 (railway=station, Northam) (-31.6491331, 116.676404) | 1857 |
| Meckering | fit | 312 | 1088 | OpenStreetMap node 1793989741 (railway=station, Meckering) (-31.623775, 117.0134891) | 1026 |
| Cunderdin | fit | 440 | 1106 | OpenStreetMap node 1793989733 (railway=station, Cunderdin) (-31.6464492, 117.2436165) | 1359 |
| Tammin | fit | 585 | 1104 | OpenStreetMap node 1793989752 (railway=station, Tammin) (-31.6420351, 117.4871961) | 1397 |
| Merredin (junction) | fit | 1020 | 989 | OpenStreetMap node 1766793735 (railway=station, Merredin) (-31.4825147, 118.2765712) | 2217 |
| Burracoppin | fit | 1142 | 932 | OpenStreetMap node 1793989728 (railway=station, Burracoppin) (-31.3864043, 118.4834498) | 1194 |
| Southern Cross (junction) | fit | 1588 | 828 | OpenStreetMap node 1793989750 (railway=halt, Southern Cross) (-31.2149523, 119.3105722) | 5194 |
| Corrigin | fit | 803 | 1545 | OpenStreetMap node 6096661012 (railway=station, Corrigin) (-32.3308001, 117.8726589) | 856 |
| Bruce Rock | fit | 965 | 1247 | OpenStreetMap node 6092845744 (railway=station, Bruce Rock) (-31.8773859, 118.1496233) | 1747 |
| Narembeen | dropped | 1098 | 1358 | OpenStreetMap node 6872672986 (railway=station, Narembeen) (-32.0656404, 118.396968) |  |
| Kalgoorlie | fit | 2864 | 546 | OpenStreetMap node 8555390040 (railway=stop, Kalgoorlie) (-30.7467209, 121.4660901) | 3388 |
| Campion | hold-out | 1157 | 698 | OpenStreetMap node 6052305354 (place=locality, Campion) (-31.0261112, 118.5049693) | 652 |
| Coolgardie | hold-out | 2700 | 674 | OpenStreetMap node 345132637 (place=town, Coolgardie) (-30.951181, 121.162113) | 4551 |
| Kellerberrin | hold-out | 708 | 1097 | OpenStreetMap node 1793989739 (railway=station, Kellerberrin) (-31.6320948, 117.7298064) | 2027 |

Dropped: Narembeen (symbol on a paper crack under a red square; 3.6 km off in a trial fit). Abandoned as unreadable: Walgoolan and Merredin-area symbols beside Burracoppin (adjacent symbols indistinguishable at this scale), Chandler (not on the map).
