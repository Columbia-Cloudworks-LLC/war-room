# Georeferencing the period maps

Each map exhibit carries an affine fit from image pixels to longitude and latitude (`Georeference` in `src/types/briefing.ts`). The fit is least squares over control points picked by eye on the delivered image; pixel x runs right and y runs down from the top-left corner of the delivered file. Modern coordinates are from OpenStreetMap (Overpass API and Nominatim, queried 2026-11-18): a road junction or bridge is the computed intersection of the two named ways.

Reproduce any fit with `npm run georeference -- research/gettysburg_1863__union/georeference/<file>.json`.

Rules used when picking points: road junctions, village crossroads and the bridges of turnpikes over the main creeks are fit points. Crossings of minor runs and hill symbols are recorded as check points only, because the surveyors sketched them loosely. Hold-out and check points are left out of the fit. The minor-run rule was adopted during the work, after the Willoughby Run crossing of the Chambersburg Pike was found to sit about 400 m from where the bridges and junctions put it; all three Willoughby Run crossings were then moved to check points together, including the two that fit well.

Candidates abandoned because the feature on the map could not be matched with confidence to one modern feature (none is in the control files): Adams County: the northern Harrisburg Road crossing of Rock Creek, the Baltimore Pike crossing of White Run, the Pumping Station Road crossing of Willoughby Run, Granite Hill. Carroll County: Bruceville, New Windsor, the Washington road junction at Westminster, Cranberry Station, Carrollton, Snydersburg, Houcksville (the map's Houcksville is not at the modern hamlet node), the Bachmans Valley Road junction on the Littlestown pike (not on the 1862 map). Several of these were set aside only after a trial fit showed a large miss, so the reported RMS values describe the well-identified points and are not an unbiased estimate of error everywhere on the sheet.

## Map of Adams Co., Pennsylvania (1858)

File `public/exhibits/gettysburg_1863/adams-county-1858.jpg` (2548 x 3150 px). IIIF region `5500,6300,2548,3150` of `service:gmd:gmd382:g3823:g3823a:la002001` at full size, unmodified. This is the south-western mounted sheet of the Library of Congress copy only. The copy is mounted in four sheets; the sheet east of this one (Hanover road, Two Taverns, Hunterstown) does not share this fit: Hunterstown, Two Taverns and Bonneauville, read on that sheet in the same pixel frame, missed by about 580 m, 280 m and 770 m, so that sheet was left out of the exhibit. South of about 39.77 N the paper is torn away.

Fit: 13 control points, RMS 64 m, worst 117 m.

| Point | Use | x | y | lon | lat | Modern coordinate from | Residual (m) |
|---|---|---|---|---|---|---|---|
| Chambersburg Pike bridge over Marsh Creek | fit | 697 | 907 | -77.287890 | 39.854060 | OpenStreetMap (Overpass API, 2026-11-18): way 340633720 (Marsh Creek) x way 340633705 (Chambersburg Road) | 33 |
| Fairfield Road bridge over Marsh Creek (Black Horse Tavern) | fit | 748 | 1850 | -77.284421 | 39.818413 | OpenStreetMap (Overpass API, 2026-11-18): way 1212407677 (Marsh Creek) x way 340633708 (Fairfield Road) | 82 |
| Sachs bridge over Marsh Creek | fit | 882 | 2420 | -77.276201 | 39.797421 | OpenStreetMap Nominatim: way 792392802 (Sachs Covered Bridge) | 36 |
| Baltimore Pike bridge over Rock Creek | fit | 2218 | 2190 | -77.211260 | 39.805002 | OpenStreetMap (Overpass API, 2026-11-18): way 108735260 (Rock Creek) x way 340633699 (Baltimore Pike) | 37 |
| Hanover Road bridge over Rock Creek | fit | 2092 | 1500 | -77.217889 | 39.830943 | OpenStreetMap (Overpass API, 2026-11-18): way 1212412880 (Rock Creek) x way 340633711 (Hanover Road) | 59 |
| York Pike bridge over Rock Creek | fit | 2083 | 1385 | -77.219695 | 39.834579 | OpenStreetMap (Overpass API, 2026-11-18): way 1212412880 (Rock Creek) x way 340633745 (York Street) | 71 |
| Harrisburg Road bridge over Rock Creek | fit | 2003 | 1105 | -77.222688 | 39.844820 | OpenStreetMap (Overpass API, 2026-11-18): way 1212412879 (Rock Creek) x way 369321162 (Old Harrisburg Road) | 77 |
| Emmitsburg Road x Wheatfield Road (Peach Orchard) | fit | 1405 | 2315 | -77.250056 | 39.801682 | OpenStreetMap (Overpass API, 2026-11-18): way 310579878 (Emmitsburg Road) x way 11818186 (Wheatfield Road) | 117 |
| Chambersburg Pike x Herr Ridge road (F. Herr) | fit | 1222 | 1203 | -77.261877 | 39.842499 | OpenStreetMap (Overpass API, 2026-11-18): way 1110114783 (Chambersburg Road) x way 11814889 (Herrs Ridge Road) | 40 |
| York Pike x Hunterstown road fork | fit | 2148 | 1330 | -77.215835 | 39.836496 | OpenStreetMap (Overpass API, 2026-11-18): way 11814176 (York Road) x way 11816771 (Hunterstown Road) (Hunterstown road is drawn faintly on the map) | 36 |
| Taneytown Road x Blacksmith Shop Road | fit | 1820 | 2481 | -77.231129 | 39.794381 | OpenStreetMap (Overpass API, 2026-11-18): way 488502405 (Taneytown Road) x way 11802054 (Blacksmith Shop Road) | 61 |
| Chambersburg Pike x Knoxlyn Road | fit | 827 | 988 | -77.280804 | 39.850902 | OpenStreetMap (Overpass API, 2026-11-18): way 11806831 (Chambersburg Road) x way 340633716 (Knoxlyn Road) | 31 |
| Mummasburg crossroads | fit | 657 | 77 | -77.290441 | 39.886010 | OpenStreetMap (Overpass API, 2026-11-18): midpoint of way 1257254992 (Mummasburg Road) x way 11809516 (Goldenville Road) and x way 1016448072 (Hilltown Road) (the map draws one crossing; the two modern junctions are about 130 m apart) | 88 |
| Gettysburg town square | hold-out | 1822 | 1490 | -77.231112 | 39.830914 | OpenStreetMap (Overpass API, 2026-11-18): midpoint of the Baltimore Street and Carlisle Street ends on Lincoln Square (ways 493786799, 493786800) | 55 |
| Baltimore Street x Emmitsburg Road fork | hold-out | 1825 | 1662 | -77.231017 | 39.824094 | OpenStreetMap (Overpass API, 2026-11-18): way 493786819 (Baltimore Street) x way 369321160 (Steinwehr Avenue) | 81 |
| Emmitsburg Road x Taneytown Road | hold-out | 1787 | 1733 | -77.233013 | 39.821522 | OpenStreetMap (Overpass API, 2026-11-18): way 493786824 (Steinwehr Avenue) x way 11812237 (South Washington Street / Taneytown Road) | 75 |
| Willoughby Run x Fairfield Road | check | 1252 | 1670 | -77.259091 | 39.825041 | OpenStreetMap (Overpass API, 2026-11-18): way 779810776 (Willoughby Run) x way 1062609320 (Fairfield Road) (minor-stream crossing: check point only) | 26 |
| Willoughby Run x Chambersburg Pike | check | 1407 | 1321 | -77.256294 | 39.839922 | OpenStreetMap (Overpass API, 2026-11-18): way 783196863 (Willoughby Run) x way 1052081402 (Chambersburg Road) (minor-stream crossing: check point only. The map draws the run about 400 m too far east along the pike) | 410 |
| Willoughby Run x Mummasburg Road | check | 1302 | 822 | -77.258065 | 39.858152 | OpenStreetMap (Overpass API, 2026-11-18): way 783196872 (Willoughby Run) x way 11816882 (Mummasburg Road) (minor-stream crossing: check point only) | 159 |
| Round Top (unlabelled hill symbol) against Big Round Top summit | check | 1728 | 2705 | -77.239410 | 39.786749 | gazetteer.md: OSM node 7128731210 (Big Round Top) (the map marks the hill with one schematic hachure symbol, not a surveyed summit) | 415 |

## Martenet's map of Carroll County (1862), western mounted sheet

File `public/exhibits/gettysburg_1863/carroll-county-1862-west.jpg` (3300 x 3442 px). IIIF region `2300,1000,5465,5700` of `service:gmd:gmd384:g3843:g3843c:la000287`, scaled to 3300 x 3442 and re-encoded as JPEG (quality 72). The copy is cut and mounted on two cloth sheets with a gap of 60 to 105 scan pixels between them that narrows from top to bottom, so the two halves are delivered and fitted separately. The residuals here are not random: points in the middle of the sheet fall west of the fit and points at the west edge and the north-east corner fall east of it, which an affine fit cannot absorb.

Fit: 12 control points, RMS 216 m, worst 427 m.

| Point | Use | x | y | lon | lat | Modern coordinate from | Residual (m) |
|---|---|---|---|---|---|---|---|
| Emmitsburg road bridge over Monocacy River (Bridgeport) | fit | 656 | 834 | -77.234485 | 39.679029 | OpenStreetMap (Overpass API, 2026-11-18): way 88297014 (Monocacy River) x way 506265926 (Taneytown Pike) | 214 |
| Harney crossroads | fit | 1051 | 182 | -77.206883 | 39.714051 | OpenStreetMap (Overpass API, 2026-11-18): way 52969914 (Harney Road) x way 11537319 (Conover Road) | 132 |
| Road bridge over Double Pipe Creek (Detour) | fit | 264 | 2239 | -77.269787 | 39.603765 | OpenStreetMap (Overpass API, 2026-11-18): way 88312554 (Double Pipe Creek) x way 53050749 (Rocky Ridge Road) | 327 |
| Union Bridge: Main Street over Little Pipe Creek | fit | 1551 | 2758 | -77.176240 | 39.572466 | OpenStreetMap (Overpass API, 2026-11-18): way 106977158 (Little Pipe Creek) x way 106976298 (North Main Street) | 119 |
| Taneytown-Westminster road over Big Pipe Creek | fit | 2029 | 1526 | -77.138505 | 39.640431 | OpenStreetMap (Overpass API, 2026-11-18): way 106669237 (Big Pipe Creek) x way 106670442 (Old Taneytown Road) | 189 |
| Taneytown-Westminster road x Mayberry road | fit | 2441 | 1763 | -77.110007 | 39.626761 | OpenStreetMap (Overpass API, 2026-11-18): way 315464692 (Old Taneytown Road) x way 11537839 (Mayberry Road) | 163 |
| Emmitsburg road over Piney Creek | fit | 1200 | 1023 | -77.197372 | 39.669090 | OpenStreetMap (Overpass API, 2026-11-18): way 110185611 (Piney Creek) x way 727836581 (Taneytown Pike) | 142 |
| Middleburg-Crouse's mill road over Big Pipe Creek | fit | 1089 | 2123 | -77.210471 | 39.607899 | OpenStreetMap (Overpass API, 2026-11-18): way 106670012 (Crouse Mill Road) x way 106669237 (Big Pipe Creek) | 237 |
| Frizzellburg | fit | 3108 | 2181 | -77.063873 | 39.605283 | OpenStreetMap (Overpass API, 2026-11-18): way 11546761 (Old Taneytown Road) x way 11547175 (Pleasant Valley Road South) | 200 |
| Uniontown: main street x Trevanion/Middleburg road | fit | 2338 | 2374 | -77.119006 | 39.593052 | OpenStreetMap (Overpass API, 2026-11-18): way 1572035927 (Uniontown Road) x way 1564801741 (Trevanion Road) | 111 |
| Taneytown-Littlestown road at the Pennsylvania line | fit | 2258 | 60 | -77.122721 | 39.719856 | OpenStreetMap (Overpass API, 2026-11-18): northern end of MD 194 (Francis Scott Key Highway) at the state line | 31 |
| Westminster-Littlestown pike at the Pennsylvania line | fit | 3120 | 48 | -77.066957 | 39.720029 | OpenStreetMap (Overpass API, 2026-11-18): northern end of MD 97 (Littlestown Pike) at the state line | 427 |
| Taneytown square | hold-out | 1505 | 1184 | -77.176327 | 39.659742 | OpenStreetMap (Overpass API, 2026-11-18): way 11544938 (West Baltimore Street) x way 11543515 (York Street) | 98 |
| Middleburg: main street x Crouse's mill road | hold-out | 962 | 2378 | -77.218044 | 39.594726 | OpenStreetMap (Overpass API, 2026-11-18): way 11550242 (Crouse Mill Road) x way 53054637 (Middleburg Road) | 86 |
| Taneytown-Harney road over Piney Creek | hold-out | 1431 | 952 | -77.180663 | 39.672212 | OpenStreetMap (Overpass API, 2026-11-18): way 110185611 (Piney Creek) x way 727836154 (Harney Road) | 143 |

## Martenet's map of Carroll County (1862), eastern mounted sheet

File `public/exhibits/gettysburg_1863/carroll-county-1862-east.jpg` (2749 x 3442 px). IIIF region `7848,1000,4552,5700` of the same scan, scaled to 2749 x 3442 and re-encoded as JPEG (quality 74). Westminster's street plan on the map is schematic; only the railroad crossing of Main Street was used there. Two junctions whose modern identity is uncertain are listed as check points.

Fit: 8 control points, RMS 129 m, worst 230 m.

| Point | Use | x | y | lon | lat | Modern coordinate from | Residual (m) |
|---|---|---|---|---|---|---|---|
| Union Mills: Littlestown pike over Big Pipe Creek | fit | 473 | 1010 | -77.019813 | 39.667200 | OpenStreetMap (Overpass API, 2026-11-18): way 106672213 (Big Pipe Creek) x way 106672220 (Littlestown Pike) | 55 |
| Silver Run: Littlestown pike x road west | fit | 120 | 696 | -77.046144 | 39.684098 | OpenStreetMap (Overpass API, 2026-11-18): way 106199739 (Littlestown Pike) x way 11548368 (Mayberry Road East) | 60 |
| Westminster: Main Street x Western Maryland Rail Road | fit | 775 | 2743 | -76.995920 | 39.575127 | OpenStreetMap (Overpass API, 2026-11-18): way 11538844 (East Main Street) x way 11551672 (Maryland Midland Railway) | 156 |
| Manchester: Main Street x Westminster road | fit | 2444 | 1163 | -76.884777 | 39.661294 | OpenStreetMap (Overpass API, 2026-11-18): way 883344450 (Main Street) x way 59525362 (Westminster Street) | 125 |
| Mexico crossroads | fit | 1527 | 2236 | -76.945143 | 39.600183 | OpenStreetMap (Overpass API, 2026-11-18): way 11537437 (Old Manchester Road) x way 44704937 (Hampstead Mexico Road) | 166 |
| Bachman's Mills: road over Big Pipe Creek | fit | 1504 | 1101 | -76.948172 | 39.661042 | OpenStreetMap (Overpass API, 2026-11-18): way 106672373 (Big Pipe Creek) x way 883407693 (Bachmans Valley Road) (the 1862 road through the mill hamlet may have crossed a little north of the modern MD 496 bridge) | 230 |
| Bachman's road x Hanover-Manchester pike | fit | 2167 | 463 | -76.904766 | 39.698164 | OpenStreetMap (Overpass API, 2026-11-18): way 1326186635 (Bachmans Valley Road) x way 1326186617 (Hanover Pike) | 45 |
| Hanover-Manchester pike at the Pennsylvania line | fit | 2032 | 47 | -76.915950 | 39.720533 | OpenStreetMap (Overpass API, 2026-11-18): northern end of MD 30 (Hanover Pike) at the state line | 65 |
| Westminster: west end of Main Street x Uniontown road | hold-out | 682 | 2624 | -77.002259 | 39.580972 | OpenStreetMap (Overpass API, 2026-11-18): way 53052635 (West Main Street) x way 1564800164 (Uniontown Road) | 97 |
| Westminster-Manchester road x road at C. Royer (Sullivan Road?) | check | 1725 | 1719 | -76.933005 | 39.628037 | OpenStreetMap (Overpass API, 2026-11-18): way 115240822 (Manchester Road) x way 1079658058 (Sullivan Road) (identification uncertain: check point only) | 187 |
| Littlestown pike x district-line road (Stone Road?) | check | 661 | 1560 | -77.006374 | 39.640771 | OpenStreetMap (Overpass API, 2026-11-18): way 1289470155 (Littlestown Pike) x way 1289470156 (Stone Road) (identification uncertain: check point only) | 359 |
