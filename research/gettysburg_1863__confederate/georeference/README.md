# Georeferencing the period maps (Confederate briefing)

Method as in `research/gettysburg_1863__union/georeference/README.md`: least-squares affine fit from pixels of the delivered file (x right, y down from the top-left corner) to longitude and latitude; modern coordinates from OpenStreetMap (Overpass API and Nominatim, queried 2026-11-18); a junction or bridge is the computed intersection of the two named ways. Road junctions, village crossroads and bridges of roads over the main creeks are fit points; hold-outs are left out of the fit as an independent check. Reproduce any fit with `npm run georeference -- research/gettysburg_1863__confederate/georeference/<file>.json`.

Points were picked with OpenStreetMap ways drawn over the scan through a preliminary fit, so that the modern road matching each 1858 road could be seen. Candidates that could not be matched with confidence were left out (Franklin County: Greenvillage, the Falling Spring Road junction east of Chambersburg, Smoketown, the Black Gap Road junction at Scotland; Adams County: the US 30 crossing of the county line at Goodyear's, which needs a county-boundary geometry that the Overpass servers did not return). The RMS values therefore describe well-identified points and are not an unbiased estimate of error everywhere on a sheet.

## Map of Franklin County, Pennsylvania (Davison; Riley & Hoffman, 1858)

File `public/exhibits/gettysburg_1863/franklin-county-1858.jpg` (4000 x 2592 px). IIIF region `10250,8600,5400,3500` of `service:gmd:gmd382:g3823:g3823f:la000751a` (the uncoloured copy, catalogue item 2012592178) scaled to 4000 px wide by the IIIF server, unmodified after download. The region lies on the lower sheet of the copy; the cut between thirds of that sheet (a cloth strip about 30 scan px, roughly 120 m on the ground, wide) runs down the image at about x 1140, just east of Chambersburg, and is left in the image. The affine fit spans it.

Fit: 8 control points, RMS 56 m, worst 91 m. Hold-outs: RMS 224 m. The north-west of the sheet is weakly constrained (only the Philadelphia Avenue bridge lies north of the pike among the fit points): Rocky Spring misses by 234 m. The New Franklin check compares a crossroads with a hamlet node, so its 307 m is only a weak check. Through Fayetteville the 1858 pike is the modern Main Street, not US 30, which bypasses the village about 400 m to the south.

| Point | Use | x | y | lon | lat | Modern coordinate from | Residual (m) |
|---|---|---|---|---|---|---|---|
| Chambersburg: Lincoln Way x Main Street (the square) | fit | 640 | 1338 | -77.661366 | 39.937567 | OpenStreetMap (Overpass API, 2026-11-18): way 472795238 (Lincoln Way West) x way 472795242 (North Main Street) | 56 |
| Chambersburg: Lincoln Way bridge over Conococheague Creek | fit | 591 | 1337 | -77.663225 | 39.937755 | OpenStreetMap (Overpass API, 2026-11-18): way 389490340 (Lincoln Way West) x way 299782169 (Conococheague Creek) | 91 |
| Valley road (Philadelphia Avenue) bridge over Conococheague Creek | fit | 943 | 853 | -77.640287 | 39.961918 | OpenStreetMap (Overpass API, 2026-11-18): way 473476640 (Philadelphia Avenue) x way 440850224 (Conococheague Creek) | 76 |
| Fayetteville crossroads: old pike (Main Street) x road north (Coldspring Road) | fit | 2387 | 1801 | -77.550056 | 39.911189 | OpenStreetMap (Overpass API, 2026-11-18): way 11899758 (West Main Street, the old line of the pike through the village; US 30 now bypasses it about 400 m to the south) x way 11900787 (Coldspring Road) | 33 |
| Greenwood: pike x road south (Anthony Highway) | fit | 2833 | 1885 | -77.520838 | 39.906170 | OpenStreetMap (Overpass API, 2026-11-18): way 64453503 (Lincoln Way East) x way 1017279374 (Anthony Highway) | 39 |
| Greenwood: pike x road north (Black Gap Road) | fit | 2870 | 1881 | -77.518624 | 39.906069 | OpenStreetMap (Overpass API, 2026-11-18): way 64453500 (Lincoln Way East) x way 11902030 (Black Gap Road) | 12 |
| Caledonia: pike x Pine Grove and Rocky Mountain roads, at the furnace | fit | 3497 | 1836 | -77.478017 | 39.906320 | OpenStreetMap (Overpass API, 2026-11-18): way 894570615 (Lincoln Way East) x way 489135380 (Pine Grove Road) and way 894563978 (Rocky Mountain Road) | 58 |
| New Guilford crossroads | fit | 2015 | 2377 | -77.575914 | 39.883724 | OpenStreetMap (Overpass API, 2026-11-18): way 1162855386 (Falling Spring Road) x way 1017279376 (Mont Alto Road) | 45 |
| Rocky Spring: crossroads at H. Stouffer | hold-out | 362 | 532 | -77.678962 | 39.977944 | OpenStreetMap (Overpass API, 2026-11-18): way 11901416 (Rocky Spring Road) x way 11901047 (Funk Road) | 234 |
| Scotland: road over Conococheague Creek | dropped | 1771 | 662 | -77.589784 | 39.967120 | OpenStreetMap (Overpass API, 2026-11-18): way 1141407660 (Scotland Road) x way 628123810 (Conococheague Creek) (the 1858 road through Scotland could not be matched with confidence to one modern road; listed for the record, used for nothing) | - |
| New Franklin crossroads against the hamlet node | hold-out | 1084 | 2525 | -77.635824 | 39.880925 | OpenStreetMap Nominatim: node 158294099 (New Franklin, hamlet) (a hamlet node, not a junction: a weak check) | 307 |
| Greenwood: road north (Black Gap Road) over Conococheague Creek | hold-out | 2869 | 1795 | -77.518354 | 39.910049 | OpenStreetMap (Overpass API, 2026-11-18): way 739986997 (Conococheague Creek) x way 276797348 (Black Gap Road) | 31 |

## Map of Adams Co., Pennsylvania (Hopkins; M.S. & E. Converse, 1858), hand-coloured copy, western part

File `public/exhibits/gettysburg_1863/adams-county-1858-west.jpg` (4000 x 1890 px). IIIF region `2550,5550,5500,2600` of `service:gmd:gmd382:g3823:g3823a:la000697` (catalogue item 2004629149, not the copy used by the Union briefing, item 2004629148, whose western sheet carries later pencilled annotations) scaled to 4000 px wide, unmodified. A mounting seam (cloth strip about 20 scan px) runs down the image at about x 2180 and a fold at about x 1240; roads run continuously across both and the affine fit spans them.

Fit: 8 control points, RMS 20 m, worst 38 m. Hold-outs: RMS 57 m (Hilltown 79 m, McKnightstown 14 m).

| Point | Use | x | y | lon | lat | Modern coordinate from | Residual (m) |
|---|---|---|---|---|---|---|---|
| Gettysburg town square | fit | 3663 | 1694 | -77.231112 | 39.830914 | OpenStreetMap (Overpass API, 2026-11-18): midpoint of the Baltimore Street and Carlisle Street ends on Lincoln Square (ways 493786799, 493786800), as in the Union briefing's georeference | 24 |
| Cashtown crossroads | fit | 1777 | 712 | -77.358555 | 39.883881 | OpenStreetMap (Overpass API, 2026-11-18): midpoint of way 11811281 (Old Route 30) x way 11820190 (High Street) and x way 11814361 (Orrtanna Road) (the map draws one crossing; the two modern junctions are about 125 m apart) | 3 |
| Mummasburg crossroads | fit | 2797 | 678 | -77.290441 | 39.886010 | OpenStreetMap (Overpass API, 2026-11-18): midpoint of way 1257254992 (Mummasburg Road) x way 11809516 (Goldenville Road) and x way 1016448072 (Hilltown Road), as in the Union briefing's georeference (the map draws one crossing; the two modern junctions are about 130 m apart) | 16 |
| Chambersburg Pike bridge over Marsh Creek | fit | 2825 | 1269 | -77.287890 | 39.854060 | OpenStreetMap (Overpass API, 2026-11-18): way 340633720 (Marsh Creek) x way 340633705 (Chambersburg Road), as in the Union briefing's georeference | 15 |
| Chambersburg Pike x Knoxlyn Road | fit | 2925 | 1326 | -77.280804 | 39.850902 | OpenStreetMap (Overpass API, 2026-11-18): way 11806831 (Chambersburg Road) x way 340633716 (Knoxlyn Road), as in the Union briefing's georeference | 24 |
| Chambersburg Pike x Herr Ridge road (F. Herr) | fit | 3208 | 1483 | -77.261877 | 39.842499 | OpenStreetMap (Overpass API, 2026-11-18): way 1110114783 (Chambersburg Road) x way 11814889 (Herrs Ridge Road), as in the Union briefing's georeference | 12 |
| Pike x road north to Arendtsville (Buchanan Valley Road), west of Cashtown | fit | 777 | 455 | -77.425705 | 39.897548 | OpenStreetMap (Overpass API, 2026-11-18): way 1052081361 (Chambersburg Road) x way 11854283 (Buchanan Valley Road) | 11 |
| Knoxlyn road bridge over Marsh Creek (G. Trostle's mill) | fit | 2708 | 1519 | -77.295888 | 39.840312 | OpenStreetMap (Overpass API, 2026-11-18): way 1212407679 (Marsh Creek) x way 340633715 (Knoxlyn Road) | 38 |
| Hilltown crossroads | hold-out | 1807 | 545 | -77.356037 | 39.892495 | OpenStreetMap (Overpass API, 2026-11-18): way 11820190 (High Street) x way 11811619 (Hilltown Road) | 79 |
| McKnightstown: pike x road north at the inn (Heirs of T. McKnight) | hold-out | 2252 | 964 | -77.326359 | 39.870308 | OpenStreetMap (Overpass API, 2026-11-18): way 11811281 (Old Route 30) x way 11820652 (Tillie Town Road) (the modern road is taken to follow the 1858 road north from the inn) | 14 |

## Johnson's Pennsylvania, Virginia, Delaware, and Maryland (Johnson & Browning, about 1862)

File `public/exhibits/gettysburg_1863/johnson-pennsylvania-virginia-1862.jpg` (2000 x 1900 px). IIIF region `3550,2000,2000,1900` of `service:gmd:gmdlva:glva:glva01:lva00077` (catalogue item lva0000077) at full resolution, unmodified. A small-scale atlas map (about 130 m per pixel): town symbols were matched with the centroids of the modern towns' administrative relations, and the map's projection is not affine, so the fit is a rough placement only. It is meant to be shown as a picture; it is not fit to lie under the battlefield plots.

Fit: 14 control points, RMS 2.8 km, worst 5.2 km (Winchester). Hold-outs: RMS 2.3 km.

| Point | Use | x | y | lon | lat | Modern coordinate from | Residual (m) |
|---|---|---|---|---|---|---|---|
| Gettysburg | fit | 1526.5 | 281 | -77.231012 | 39.830897 | OpenStreetMap Nominatim (2026-11-18): relation 188990 (Gettysburg) | 1877 |
| Chambersburg | fit | 1228 | 219.5 | -77.661259 | 39.937511 | OpenStreetMap Nominatim (2026-11-18): relation 188851 (Chambersburg) | 3506 |
| Hagerstown | fit | 1234 | 445 | -77.719108 | 39.643045 | OpenStreetMap Nominatim (2026-11-18): relation 133712 (Hagerstown) | 2940 |
| Frederick | fit | 1436.5 | 638.5 | -77.412756 | 39.415779 | OpenStreetMap Nominatim (2026-11-18): relation 133229 (Frederick) | 2793 |
| Martinsburg | fit | 1055 | 633.5 | -77.963960 | 39.456253 | OpenStreetMap Nominatim (2026-11-18): relation 239860 (Martinsburg) | 1414 |
| Winchester | fit | 899 | 881.5 | -78.165240 | 39.185218 | OpenStreetMap Nominatim (2026-11-18): relation 207037 (Winchester) | 5237 |
| Cumberland | fit | 554 | 458.5 | -78.762383 | 39.652650 | OpenStreetMap Nominatim (2026-11-18): relation 133569 (Cumberland) | 2427 |
| Romney | fit | 544.5 | 722.5 | -78.756452 | 39.341970 | OpenStreetMap Nominatim (2026-11-18): relation 240021 (Romney) | 1072 |
| Westminster | fit | 1713.5 | 515.5 | -76.995917 | 39.575172 | OpenStreetMap Nominatim (2026-11-18): relation 133570 (Westminster) | 3054 |
| Woodstock | fit | 707 | 1129 | -78.505843 | 38.881778 | OpenStreetMap Nominatim (2026-11-18): relation 206812 (Woodstock) | 1087 |
| Warrenton | fit | 1157 | 1275.5 | -77.795367 | 38.713550 | OpenStreetMap Nominatim (2026-11-18): relation 206947 (Warrenton) | 3549 |
| Harrisonburg | fit | 506 | 1511.5 | -78.868883 | 38.449331 | OpenStreetMap Nominatim (2026-11-18): relation 206857 (Harrisonburg) | 3479 |
| Staunton | fit | 351 | 1749 | -79.072557 | 38.149595 | OpenStreetMap Nominatim (2026-11-18): relation 3864617 (Staunton) | 1520 |
| Charlottesville | fit | 747.5 | 1845 | -78.476678 | 38.029306 | OpenStreetMap Nominatim (2026-11-18): relation 2504948 (Charlottesville) | 1705 |
| Front Royal | hold-out | 915.5 | 1082 | -78.191808 | 38.917907 | OpenStreetMap Nominatim (2026-11-18): relation 207046 (Front Royal) | 1064 |
| Leesburg | hold-out | 1316.5 | 882.5 | -77.564561 | 39.115451 | OpenStreetMap Nominatim (2026-11-18): relation 206884 (Leesburg) | 4102 |
| Moorefield | hold-out | 421.5 | 972.5 | -78.969472 | 39.062330 | OpenStreetMap Nominatim (2026-11-18): relation 240107 (Moorefield) | 1713 |
| Emmitsburg | hold-out | 1472 | 398.5 | -77.326931 | 39.704542 | OpenStreetMap Nominatim (2026-11-18): relation 133697 (Emmitsburg) (symbol identification uncertain) | 627 |
