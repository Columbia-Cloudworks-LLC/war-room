# Gazetteer: Hiroshima and Nagasaki, 1945 (shared by both authors; append)

## hiroshima_1945__american (WESTERN_PACIFIC chart)

Coordinates are the hand-set places of `src/components/skins/WWIIPlottingRoom/basemaps/westernPacific.ts` (OpenStreetMap objects, modern features placing the 1945 names) unless noted.

| Place | Lat | Lon | Source / object | Used for |
|---|---|---|---|---|
| Hiroshima | 34.3917 | 132.4518 | OSM node 1590291928 (place=city) | site_hiroshima, n_order crosshair |
| Kokura | 33.8845 | 130.8743 | OSM way 153209407 (Kokura Castle; the arsenal is not mapped; Kokura is today part of Kitakyushu) | site_kokura |
| Niigata | 37.9164 | 139.0365 | OSM relation 4237973 (label point of the city boundary) | site_niigata |
| Nagasaki | 32.7502 | 129.8781 | OSM node 568515366 (place=city) | site_nagasaki |
| Kyoto | 35.0253 | 135.7623 | OSM way 554879249 (Kyoto Imperial Palace) | site_kyoto |
| Tokyo | 35.6838 | 139.7507 | OSM way 534754971 (Imperial Palace) | site_tokyo, crosshairs labelled "Japan" and "Tokyo" |
| Tinian (North Field) | 15.0699 | 145.6389 | OSM way 165351798 | unit_509th |
| Kyushu | 32.6 | 131.0 | basemap label point, placed by eye on the Natural Earth island (no object); centre of a 140 km ZONE | zone_kyushu, n_invasion crosshair |
| Hiroshima hypocenter | 34.3914 | 132.4575 | Hiroshima Peace Memorial Museum board no. 43: 132°27'27" E, 34°23'29" N (dossier c897) | gt_hypo_hiroshima, gate map |
| Nagasaki hypocenter | 32.7733 | 129.8632 | OSM way 497057024, Atomic Bomb Hypocenter Park (dossier c787) | gt_hypo_nagasaki |
| Luzon | 15.592 | 120.7397 | OSM relation 6995280 (place=island), via Nominatim through `npm run fetch` | staging: "the price of Luzon", "aircraft based in the Philippines" (n_invasion) |
| Okinawa | 26.5 | 127.95 | basemap label point placed by eye on the Natural Earth island (westernPacific.ts) | staging: "Okinawa cost" (n_invasion) |

## nagasaki_1945__american (NORTHERN_KYUSHU chart)

Coordinates are the hand-set places of `src/components/skins/WWIIPlottingRoom/basemaps/northernKyushu.ts` and `westernPacific.ts`, or the dossier's OpenStreetMap coordinate claims (scout t11), unless noted. All are modern features placing the 1945 names.

| Place | Lat | Lon | Source / object | Used for |
|---|---|---|---|---|
| Kokura | 33.8845 | 130.8743 | OSM way 153209407 (Kokura Castle; the arsenal is not a mapped feature and no source gives its coordinates; the plot is a 3 km ZONE round the castle) | zone_kokura, zone_flak, zone_fighters, route_nagasaki, crosshairs |
| Nagasaki | 32.7502 | 129.8781 | OSM node 568515366 (place=city) | site_nagasaki, route_nagasaki |
| Nagasaki Prefectural Office (modern site) | 32.7499 | 129.8674 | OSM way 561130215 (dossier c790); centre of the planning summary's "commercial district east of the harbor", a 0.8 km ZONE | zone_ap_summary |
| Lower Urakami valley, east bank | 32.7650 | 129.8660 | by eye on the chart from Craven and Cate's "east bank of the Urakami River in the northern arm of the city" (c600); no object, no source coordinates; a 1.2 km ZONE | zone_ap_field, intel_nagasaki crosshair |
| Yakushima | 30.3479 | 130.5245 | OSM relation 4098977 (dossier c797) | site_yakushima |
| Iwo Jima | 24.7803 | 141.3206 | OSM way 635777603 (dossier c798) | site_iwo |
| Nagasaki hypocenter | 32.7733 | 129.8632 | OSM way 497057024, Atomic Bomb Hypocenter Park (dossier c787) | gt_burst, gate map crosshair |
| Urakami Cathedral | 32.7762 | 129.8684 | OSM way 280652259 (rebuilt after 1945 on its site; dossier c788) | gt_cathedral |
| Nagasaki Medical College | 32.7733 | 129.8686 | OSM way 90567268, Nagasaki University School of Medicine, its successor (dossier c791; the 1945 site is given by no source read) | gt_medcollege |
| Yawata | 33.8809 | 130.7940 | OSM way 88818243, the steel works (now Nippon Steel; dossier c786) | gt_yawata |
