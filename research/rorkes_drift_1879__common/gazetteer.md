# Gazetteer: Rorke's Drift and Isandlwana, January 1879 (theater ZULULAND_BORDER)

Modern coordinates for the places the 1879 sources name. **Take plot coordinates from this table**, so that a
plot and a printed name never disagree. The historical source is the citation for a unit being at a place;
this table says only where the place is.

- Theater frame: west 30.20, east 31.50, south -28.80, north -28.05 (`basemaps/zululandBorder.ts`).
- OSM = OpenStreetMap, read 2026-11-19 through Nominatim and the Overpass API
  (`https://www.openstreetmap.org/<type>/<id>`). GN = GeoNames (`https://www.geonames.org/<id>`), used only
  where OSM has nothing or to identify an unnamed OSM object.
- Local lookups: `npm run -s gaz -- find ZULULAND_BORDER "<name>"` and `... near ZULULAND_BORDER lat,lon`.
- "Printed" = the name is in the theater's `places`, at exactly this coordinate.
- Heights marked DEM are read from the AWS Terrain Tiles (SRTM) used for the contours, not a published figure.

## Printed places

| Period name (as printed) | Modern name | lat | lon | Source (type and id) | Note |
|---|---|---|---|---|---|
| Rorke's Drift | Rorke's Drift mission / museum | -28.3579 | 30.5365 | OSM node 7201124054 (tourism=museum, in the mission buildings on the battle site) | The post of 22-23 January 1879. GN 959262 "Rorke's Drift" (-28.35794, 30.53708) agrees to 60 m; memorial and cemetery OSM node 95643816 (-28.35798, 30.53735). DEM ground level about 1,141 m. NOT OSM node 1348609692 (place=suburb, the modern settlement 1 km north at -28.34924, 30.53238), nor the hotel of the name (node 5407588023, 7 km south). |
| Isandlwana | Isandlwana hill | -28.3517 | 30.6517 | OSM node 10669819694 (natural=peak) | Summit. Trig beacon "Isandlwana", OSM node 7208644814 (man_made=survey_point), is 110 m south at -28.35269, 30.65132. Published height 1,284 m (Wikidata Q3782078, P2044); the highest 20 m contour in the terrain file is 1,280 m. **GeoNames 994530 and the Wikidata/Wikipedia coordinate (-28.3587, 30.6513) are 800 m south, on the lower stony koppie across the nek (DEM 1,249 m): do not use them for the hill.** |
| Helpmekaar | Helpmekaar | -28.4461 | 30.4203 | OSM node 262706980 (place=suburb: the hamlet) | On the Biggarsberg heights; the modern R33 passes through it. |
| oNdini (Ulundi) | oNdini, south-east of the modern town of Ulundi | -28.3253 | 31.4603 | OSM node 262714315 (place=suburb "oNdini") | Stands for Cetshwayo's royal homestead. GN 968027 "oNdini" (hill) is 350 m east at -28.32374, 31.46339. OSM has no object for the homestead site itself or for the 4 July 1879 battlefield: a briefing that needs either to better than about 1 km must source it. The modern town (OSM node 262722327, -28.29194, 31.42944) was founded after the war and is not printed. |
| Msinga | Msinga mountain | -28.7008 | 30.5033 | OSM node 6253199372 (natural=peak, ele 1525.8) | The mountain the district is named for; printed as a district label. For the 1879 magistracy and fort see "Umsinga" and "Fort Bengough" below. |
| Mangeni falls | Mangeni Falls | -28.4621 | 30.7670 | OSM node 2689692104 (waterway=waterfall) | On the Mangeni river (OSM way 263349906). GN 979439 "Mangeni" (farm) is 950 m east. |
| Siphezi (Isipezi) | Siphezi | -28.3917 | 30.8567 | OSM node 6255289042 (natural=peak, ele 1546.9) | The "Isipezi hill" of the 1879 British sources. GN 955451 agrees. |
| Babanango | Babanango mountain | -28.3925 | 30.9967 | OSM node 6251173242 (natural=peak, ele 1606.9) | The mountain. The village of Babanango (OSM node 262694925, -28.37667, 31.08583) is later and is not printed. |
| Fugitives' Drift | Fugitives' Drift (Sothondose's Drift) | -28.3883 | 30.6150 | **No ford in OSM.** Point of the Buffalo River, OSM way 273663056, nearest OSM node 1816451367 (the lodge named for the drift, on the Natal bank above it) | **Good only to about 1 km along the river.** Other objects of the name are not the crossing: the lodge (-28.39069, 30.61019), the nature reserve (OSM way 1306390760, centre -28.4016, 30.6066), trig beacon "FUGITIVES DRIFT" (OSM node 7208644819, -28.40004, 30.6131), GN 1003555 (farm, -28.3985, 30.5925). An unnamed river (OSM way 188675774) joins the Buffalo 1.0 km downstream at -28.3892, 30.6255. |
| Nqutu plateau | Nyoni heights, the southern lip of the plateau above the Isandlwana camp | -28.3376 | 30.6675 | OSM node 9316740925 (natural=cliff "Nyoni Cliff") | A label for the high ground north of the camp, placed on its edge. The plateau runs north for many kilometres; the town of Nqutu is 15 km north and later than the war (see below). |
| Batshe valley | Batshe stream | -28.3095 | 30.5946 | Point of OSM way 775888982 (unnamed stream) abreast of OSM node 1348609633 (hamlet "Ngedla") | The way is identified as the Batshe by its mouth: it joins the Buffalo at -28.3517, 30.5718, 130 m from GN 1020847 "Batshe" (stream; alt. Ibashe; the "Bashee" of 1879). **Sihayo's homestead is not in OSM or GeoNames**: see below. |
| Ngwebeni valley | Ngwebeni stream | -28.3100 | 30.7364 | Point of OSM way 188954142 (unnamed river) nearest Mabaso hill (GN 981006) | The way is identified as the Ngwebeni by GN 970901 "Ngwebeni" (stream, -28.26195, 30.78585), 900 m from its lower end, and by the hamlet OSM names "Ngwebini" (node 262713409, -28.3125, 30.71944) at its head. Where in the valley any force lay must come from the briefing's sources. |
| Oscarberg (Shiyane) | iShiyane | -28.3569 | 30.5481 | OSM node 11936579347 (natural=peak "iShiyane", alt_name Oscarberg) | Summit, 1.15 km east of the mission. GN 955925 "Shiyane" (peak) is 90 m away. DEM summit about 1,309 m (highest 10 m contour 1,300 m); **no published summit height was found**, so do not state one. minZoom 5. |

## Rivers (drawn and named by the terrain file, not in `places`)

| Period name (as printed) | Modern name | lat | lon | Source | Note |
|---|---|---|---|---|---|
| Buffalo River (Mzinyathi) | Buffalo River / uMzinyathi | -28.2932 | 30.5224 | OSM relation 2628935 (waterway=river; name:zu uMzinyathi) | Coordinate is one vertex above Rorke's Drift. Joins the Tugela at -28.7187, 30.6468. The Natal-Zululand border of 1879. |
| Buffalo at Rorke's Drift (the drift and ponts) | D30 road bridge | -28.3463 | 30.5378 | OSM way 195337105 (highway=tertiary, ref D30, bridge=yes) | **No ford or ferry in OSM.** The modern bridge is 1.3 km north of the mission; the nearest point of the river to the mission is -28.3486, 30.5415 (1.15 km north-east). Where the 1879 drift and ponts lay along this reach must be sourced. |
| Batshe mouth | Batshe / Buffalo confluence | -28.3517 | 30.5718 | End of OSM way 775888982; GN 1020847 | 3.4 km east of the mission. |
| Tugela River | Tugela / Thukela | -28.7554 | 30.5606 | OSM relation 2627078 (waterway=river) | Coordinate is one vertex below Tugela Ferry. Only the reach between 30.20 E and about 30.98 E is inside the frame; Middle Drift and the lower Tugela are south of it. |
| White Mfolozi | White Mfolozi River | -28.3487 | 31.4037 | OSM relation 2778921 (waterway=river) | The "White Umvolosi" of 1879. Coordinate is where the modern R66 bridge crosses it below Ulundi (OSM way 205482915). |
| Mangeni | Mangeni | -28.4775 | 30.7474 | OSM way 263349906 (waterway=river "Mangeni") | Mouth on the Buffalo at -28.5107, 30.6768 (GN 979436). |
| Ngwebeni | (unnamed in OSM) | -28.3019 | 30.7534 | OSM way 188954142 | See "Ngwebeni valley" above. |

## Looked up, not printed

| Period name | Modern name | lat | lon | Source | Note |
|---|---|---|---|---|---|
| Sihayo's kraal (kwaSokhexe) | none | -28.313 | 30.611 | **NOT FOUND in OSM or GeoNames.** The coordinate is the one on the English Wikipedia article "Action at Sihayo's kraal", unverified | Do not plot from this row without a source. It falls 1.6 km east of the Batshe stream on the Ngedla slope, which fits the valley but proves nothing. Nearest OSM objects: hamlet "Ngedla" node 1348609633 (-28.30905, 30.60491); trig beacon "NGEDLA" node 7208644806 (-28.32442, 30.61238). GN 971154 "Ngedla" (mountains) -28.30239, 30.6358. |
| The nek at Isandlwana (the camp's southern end) | Isandlwana monument | -28.3542 | 30.6530 | OSM node 95643817 (historic=monument "Battle of Isandlwana 1879") | A monument, used here only to show where the saddle between the hill and the stony koppie is (280 m south of the summit). |
| Stony koppie (Mahlabamkhosi, "Black's Koppie") | none in OSM | -28.3586 | 30.6516 | DEM high point (about 1,249 m); GN 994530 and Wikidata Q3782078 put "Isandlwana" here | Name not in OSM or GeoNames; the identification as the koppie south of the nek rests on the heights only. Source it before naming it. |
| Manzimnyama stream | none | | | **NOT FOUND** under this name in OSM or GeoNames (the only GN "Manzimnyama" is near Melmoth) | The modern P372 crosses a stream west of Isandlwana by a bridge at -28.3562, 30.6320 (OSM way 509182691). An unnamed OSM river, way 188675774, runs from -28.3709, 30.6933 west to the Buffalo at -28.3892, 30.6255. Neither is identified; not drawn. |
| Nyogane and Nxibongo dongas, Amatutshane (Conical Hill), iThusi, Mkwene, Mpethe | none | | | **NOT FOUND** in OSM or GeoNames | OSM hamlets "Kwa-Thusi" (node 1348609635, -28.3662, 30.70087) and "Mathutshana" (node 1348609752, -28.36867, 30.68247) carry related names but are modern settlements, not the hills. |
| Mabaso | Mabaso | -28.3195 | 30.7359 | GN 981006 (mountain) | Not in OSM. Above the Ngwebeni valley. |
| Magaga knoll | Magaga | -28.3369 | 30.6524 | OSM node 1348609652 (place=hamlet) | A modern hamlet on the plateau north of Isandlwana, not a summit. |
| Nyoni ridge | Kwa-Nyoni | -28.3504 | 30.6718 | OSM node 1348609659 (place=hamlet) | Modern hamlet below the cliff; the cliff is the printed "Nqutu plateau" point. |
| Ngedla heights | Ngedla | -28.3024 | 30.6358 | GN 971154 (mountains) | East side of the Batshe valley. |
| Masotsheni | Masotsheni | -28.3283 | 30.5667 | OSM node 262709550 (place=hamlet); GN 978389 (hills, -28.30074, 30.57119) | Zulu bank north-east of Rorke's Drift. |
| St Augustine's mission | Saint Augustine's | -28.2967 | 30.5673 | GN 958365 (mission) | Believed later than the war: source before use. |
| Hlazakazi | Hlazakazi | -28.4367 | 30.7133 | OSM node 6253199248 (natural=peak, ele 1525.8); GN 996304 | Heights above the Mangeni. |
| Malakatha | Malakatha | -28.4370 | 30.6540 | GN 979890 (mountain) | Not in OSM. |
| Magogo | Magogo | -28.4338 | 30.8069 | GN 980454 (mountain; alt. Amagogo) | OSM has only the hamlet "aMagogo" (node 1348631620). |
| Silutshana | Silutshana | -28.4108 | 30.7904 | GN 955598 (mountain) | OSM has only the hamlet (node 1348609687, -28.38637, 30.77492). |
| Mdutshana | Mdutshana | -28.4543 | 30.7715 | GN 977376 (mountain); OSM trig beacon "MOUTSHANA" node 7208644809 (-28.45437, 30.77161) | Beside the Mangeni falls. |
| Qudeni | Qudeni | -28.6726 | 30.7291 | OSM node 6149137207 (natural=peak, ele 1779) | Highest ground in the frame. |
| Ntanyandlovu | Ntanyandlovu | -28.2633 | 30.6800 | OSM node 6251173247 (natural=peak, ele 1532.8) | High point of the Nqutu range between the town and Isandlwana. |
| Nqutu (town) | Nqutu / Nquthu | -28.2167 | 30.6733 | OSM node 94823679 (place=town) | **Founded after the war: not for an 1879 map.** OSM also has a hamlet "Nquthu" (node 262714076, -28.23194, 30.56556). |
| Vant's Drift | Vant's Drift | -28.2461 | 30.5092 | OSM way 195337104 (R68 bridge "Vant's Drift Bridge"); GN 944824 (-28.24246, 30.50328) | On the Buffalo about 11 km north of Rorke's Drift. A modern bridge, not the ford. |
| Knostrope | Knostrope | -28.3719 | 30.4764 | GN 988713 (farm) | Farm on the descent from Helpmekaar. Not in OSM. |
| Umsinga (magistracy / mission) | Umsinga | -28.6667 | 30.5667 | GN 946070 (mission; coordinate rounded to the minute) | Not in OSM. Whether this is the 1879 magistracy must be sourced. OSM "Msinga Top" (node 4488815102, place=locality) is at -28.67203, 30.58048. |
| Fort Bengough | Fort Bengough (ruins) | -28.5646 | 30.4316 | GN 1003951 (ruins) | Not in OSM. Its date must be sourced before it is plotted. |
| Pomeroy | Pomeroy | -28.5520 | 30.4256 | OSM node 262714901 (place=village) | Not printed (believed later than the war). |
| Tugela Ferry | Tugela Ferry | -28.7485 | 30.4435 | OSM node 95777668 (place=village) | Modern village on the Tugela below Msinga. |
| Elandskraal | Elandskraal | -28.4659 | 30.5317 | OSM node 1348631602 (place=suburb) | |
| Dundee | Dundee | -28.1614 | 30.2350 | OSM node 94825540 (place=town) | Believed founded after the war; not printed. |
| Blood River (Ncome) | Bloedrivier | -28.1055 | 30.5406 | OSM node 94831435 (the 1838 battlefield memorial); river ways 273663851, 634465372 | Joins the Buffalo near -28.218, 30.513. |
| Gqokli hill | Gqokli Hill | -28.3813 | 31.3611 | OSM node 5929460688 (tourism=attraction) | 1818 battlefield marker south-west of Ulundi; not an 1879 place. |
| Mthonjaneni heights | Mtonjaneni | -28.4729 | 31.3403 | GN 972846 (farm; alt. Entonjanei) | Not in OSM as a place (only the modern municipality). |
| Mahlabathini | Mahlabatini | -28.2342 | 31.4703 | OSM node 262709061 (place=suburb) | North of Ulundi; source before use for 1879. |
| kwaNodwengu, the Ulundi battlefield of 4 July 1879 | none | | | **NOT FOUND** in OSM or GeoNames | Wikipedia gives -28.3111, 31.4264 for the battle, unverified. |
| Melmoth | Melmoth | -28.5867 | 31.3981 | OSM node 262710046 (place=town) | Believed founded after the war; not printed. |
| Lake Phobane | Goedertrouw Dam | -28.7649 | 31.4290 | OSM relation 7595547 (water=reservoir) | **Modern reservoir** on the Mhlathuze in the south-east corner of the frame. Not drawn; the contours there are the modern water level. |

## Roads in the terrain file (modern alignments: see `scripts/terrain/ZULULAND_BORDER.json`)

| Printed name | Modern roads used | From | To | Caveat |
|---|---|---|---|---|
| Helpmekaar road | P53, P190 | -28.4423, 30.4199 (R33 at Helpmekaar) | -28.3588, 30.5358 (110 m from the mission) | 22.8 km along the modern graded road; the 1879 track may differ by hundreds of metres on the descent. |
| Wagon track to Isandlwana | P190, D30, P372 | -28.3588, 30.5358 | -28.3445, 30.6605 (north-east of the hill) | Crosses the Buffalo by today's bridge; passes about 700 m north of the nek and round the north of the hill, where the 1879 track crossed the nek south of it. 17.3 km. |
| Track to Ulundi | P372, R68, R34/R66, R66 | -28.3445, 30.6605 | -28.3488, 31.4046 (R66 bridge on the White Mfolozi) | The corridor only (past Siphezi and Babanango, round by Mthonjaneni). A tarred twentieth-century road, 136 km: never measure distances along it. |

There were no railways in the frame in 1879; the modern coal line through Ulundi is not drawn.
