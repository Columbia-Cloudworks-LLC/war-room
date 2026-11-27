# Georeferenced period maps (Scott's polar journey)

Three sheets, each fitted with `npm run georeference -- <file>` on the polar stereographic plane about
the South Pole (`"polar": { "up": 170 }`, the plane of the ROSS_BARRIER_TO_POLE theater). Control points
are graticule crossings printed on each sheet, read at 2 to 4 times enlargement with `npm run -s mapcrop`;
the Track Chart also uses its own Pole mark. No peaks or capes were used: these are exploration maps,
and fitting them to modern peak positions would hide how far their mapping was off, which is the point
of laying them under the plots. Longitudes west of 180 are written past 180 (175 W = 185).
Residuals: dE/dN in metres on the plane (right and up the sheet), err in metres.

| Sheet | file | points (fit + hold-out) | RMS fit | RMS hold-out | neatline |
|---|---|---|---|---|---|
| Route and Surveys of the Southern Journey Party, 1909 | shackleton-southern-journey-1909.json | 9 + 3 | 0.70 km | 0.98 km | [178, 168, 2220, 3677] |
| General Map ... Explorations and Surveys, 1907-09 (1909) | shackleton-general-map-1909.json | 8 + 3 | 2.62 km | 3.45 km | [262, 266, 1910, 3470] |
| Track Chart of Main Southern Journey (1913) | track-chart-main-southern-journey-1913.json | 16 + 3 | 5.36 km | 5.42 km | [125, 167, 2148, 2869] |

Notes
- The Shackleton sheets are from the Library of Congress IIIF server, scaled to a 4000 px long side
  (2574 x 3999 and 4000 x 3920). Their graticules are drawn as an azimuthal projection with evenly
  spaced parallels (about 455 px a degree on the Southern Journey sheet, 167.5 on the General Map). A
  stereographic fit of the General Map leaves about 1 km more than an equidistant one would
  (`route/polarfit.py` reports 1.7 km equidistant against 2.6 km stereographic); over the Southern
  Journey sheet's six degrees the two are the same.
- The General Map's neatline stops at the left edge of its inset (a map of the whole Antarctic in the
  lower right), so the part of the sheet east of about 180 below 80 S is not laid under the chart.
  The Southern Journey sheet's title block and legend are printed inside its frame (about 86 to 88 S,
  175 E to 175 W) and are laid with it; they lie east of the route.
- The Track Chart is the Internet Archive scan of Scott's Last Expedition vol. 1, leaf 0945
  (ScottquotslasteIScot, 2357 x 3277), twice the size of the Commons copy cut from the same page. Its
  5 km misfit is not reading error alone: points read twice agree to 2 px (1 km); the 170 E meridian
  runs 5 to 10 px off the straight line through the Pole mark, and the east half of the 80 S parallel
  lies about 20 px nearer the Pole than the west half. A quadratic fit does no better on points left
  out (leave-one-out RMS 5.3 km), so the misfit is spread over the sheet, not a simple bend.
- Abandoned candidates: on the Southern Journey sheet 85 S x 170 E is drawn through the shading of
  Mount Westminster and was kept only as a hold-out. On the General Map 80 S x 155 E (under lettering),
  82 S x 165 W (inside the inset), 86 S x 150 E and 88 S x 165 E (meridians too close together to tell
  apart) were dropped. On the Track Chart 78 S, 82 S and 84 S on the 170 E meridian are hidden under
  the route, 86 S x 160 E and 88 S x 160 E under its numbers, 84 S x 180 under lettering, 86 S x 170 W
  shows no parallel.

## Residuals
```
### shackleton-southern-journey-1909
Control points used in the fit (9):
  point                                               x      y         lon       lat    dE m   dN m  err m
  82S 160E                                          785    204   160.00000 -82.00000     564   -253    618
  82S 180                                          2050    248   180.00000 -82.00000    -102     28    106
  83S 175W                                         2222    762   185.00000 -83.00000    -180    373    415
  84S 155E                                          668   1145   155.00000 -84.00000    -725    772   1059
  84S 180                                          1857   1141   180.00000 -84.00000     269   -468    540
  86S 160E                                         1030   2008   160.00000 -86.00000     310   -540    622
  86S 180                                          1659   2031   180.00000 -86.00000    -678   -675    957
  87S 175W                                         1683   2499   185.00000 -87.00000     616    857   1055
  88S 155E                                         1073   2920   155.00000 -88.00000     -73    -95    120
  RMS 699.8 m, worst 1059 m
Hold-out points, not used in the fit (3):
  point                                               x      y         lon       lat    dE m   dN m  err m
  83S 165E                                         1121    626   165.00000 -83.00000    -243    462    522
  85S 170E                                         1361   1539   170.00000 -85.00000    -818   -943   1248
  88S 175E                                         1392   2900   175.00000 -88.00000     542    857   1014
  RMS 976.3 m
Polar sheet, 170° up: 243.9 m/px across, 245.0 m/px down.
### shackleton-general-map-1909
Control points used in the fit (8):
  point                                               x      y         lon       lat    dE m   dN m  err m
  72S 165E                                         1222    799   165.00000 -72.00000    2503  -1120   2742
  72S 170W                                         2537    742   190.00000 -72.00000    -727  -3078   3163
  76S 170E                                         1596   1405   170.00000 -76.00000   -1582   1511   2187
  76S 165W                                         2622   1445   195.00000 -76.00000     493   1893   1956
  78S 160E                                         1316   1828   160.00000 -78.00000   -1370    894   1636
  80S 180                                          2010   2036   180.00000 -80.00000    -268   3727   3737
  84S 160E                                         1668   2774   160.00000 -84.00000    -708  -2793   2882
  86S 170W                                         2134   3052   190.00000 -86.00000    1659  -1033   1955
  RMS 2619.5 m, worst 3737 m
Hold-out points, not used in the fit (3):
  point                                               x      y         lon       lat    dE m   dN m  err m
  74S 180                                          2008   1031   180.00000 -74.00000     -57    983    984
  82S 170E                                         1776   2389   170.00000 -82.00000    -802   5108   5170
  84S 180                                          2010   2706   180.00000 -84.00000   -1913   2108   2847
  RMS 3454.8 m
Polar sheet, 170° up: 661.5 m/px across, 670.0 m/px down.
### track-chart-main-southern-journey-1913
Control points used in the fit (16):
  point                                               x      y         lon       lat    dE m   dN m  err m
  78S 160E                                          755    442   160.00000 -78.00000    1880  -1183   2221
  78S 180                                          1641    452   180.00000 -78.00000   -1302   -876   1569
  80S 150E                                          467    967   150.00000 -80.00000    -213  -2969   2976
  80S 170E                                         1213    838   170.00000 -80.00000    7621   1086   7698
  80S 170W                                         1920    982   190.00000 -80.00000   -5221  -1742   5504
  82S 180                                          1514   1303   180.00000 -82.00000    9252    -81   9253
  84S 150E                                          759   1783   150.00000 -84.00000   -1875  -2872   3430
  84S 170W                                         1645   1784   190.00000 -84.00000    3279   2086   3886
  86S 180                                          1350   2141   180.00000 -86.00000     152   5054   5057
  South Pole                                       1203   3010   170.00000 -90.00000    -312  -6798   6805
  82S 150E                                          607   1362   150.00000 -82.00000   -4249   4018   5848
  86S 150E                                          898   2178   150.00000 -86.00000   -6106   3212   6899
  82S 170W                                         1788   1377   190.00000 -82.00000    1997   3563   4085
  78S 170W                                         2063    578   190.00000 -78.00000   -6927  -2972   7537
  88S 180 (ring)                                   1280   2578   180.00000 -88.00000    1754  -2076   2718
  86S 170E                                         1202   2131   170.00000 -86.00000     267   2548   2562
  RMS 5358.5 m, worst 9253 m
Hold-out points, not used in the fit (3):
  point                                               x      y         lon       lat    dE m   dN m  err m
  82S 160E                                          908   1290   160.00000 -82.00000    2756   2893   3996
  88S 170E (ring)                                  1213   2577   170.00000 -88.00000    5444  -5352   7634
  84S 160E                                          979   1723   160.00000 -84.00000     469   -629    784
  RMS 4995.4 m
Polar sheet, 170° up: 521.4 m/px across, 516.9 m/px down.
```
