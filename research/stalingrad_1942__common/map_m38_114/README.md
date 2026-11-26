# Sheet M-38-114 "Stalingrad", Rußland 1:100,000, Truppenausgabe VIII.1942

Holding folder for one georeferenced period map shared by `stalingrad_city_1942__german`, `stalingrad_evacuation_1942__soviet` and `stalingrad_surrender_1943__german`. Nothing here has been merged into any briefing or dossier yet.

Files: `exhibit.json` (one ARCHIVAL Exhibit), `source.json` (two dossier sources: the catalogue record and Mapster's "O projekcie" page), `claims.json` (three claims without ids), `control-points.json` (input to `npm run georeference`). Image: `public/exhibits/stalingrad_city_1942/karte-stalingrad-m-38-114-1942-08.jpg`.

## The item

- Catalogue record: http://igrek.amzp.pl/details.php?id=11780055 (Mapster). Its words (Polish, as `npm run -s fetch -- <url> --text` returns them): "11780055 @ Rußland IIWŚ 1:100 000 (Blatt 1x)", "godło arkusza M-38-114", "tytuł arkusza Stalingrad [2]", "rok wydania 1942", "wydawca Oberkommando des Heeres / Generalstab", "rozdzielczość 600 dpi", "uwagi Truppenasugabe 1 vom VIII.1942. Bearbeitung u. Druck: A.K.St. (mot) 560" (the record's own misspelling), "ze zbiorów Składnica Map Biblioteki Wydziału Nauk o Ziemi Uniwersytetu Śląskiego".
- File: http://maps.mapywig.org/m/German_maps/series/100K_WWII_UdSSR_x1/Russland_100K_M-38-114_Stalingrad_VIII.1942.jpg (21,243,762 bytes, 10844 x 11590 px). Fetched once through `npm run fetch` (shared cache). The host answers only over http; https timed out.

### Imprint as read on the scan

- Top margin: "Rußland 1:100 000"; in red "Unterstrichene Namen aus Karte 1:300 000"; centre "Truppenausgabe", "1. Ausgabe vom VIII. 42"; right "M-38-114 Stalingrad". Above the frame, top left, the Soviet base sheet's own line "Первое издание 1941 г." (first edition 1941).
- Corners printed in the frame: 44°30' / 49°00' (NW), 45°00' / 49°00' (NE), 44°30' / 48°40' (SW), 45°00' / 48°40' (SE). So the sheet is cut on the international numbering exactly: 44°30' to 45°00' E, 48°40' to 49°00' N. The frame also carries minute bars and a kilometre grid (eastings 64 to 98 with the prefix 84, northings 53 94 to 54 28; "Gitter Nord" in the diagram), i.e. the Soviet Gauss-Krüger grid of the base map.
- Bottom left: "Grundmaterial: Russ. Karte 1:100 000, Buntausgabe. Stand: 1937. Grundlagen: 1:25 000 u. 1:50 000, Luftbildmaterial 1937-38. Korrekturen nach Material v. Oktober 1941"; in red "Eingeklammerte Ortsnamen abweichend von Karte 1:300 000 auf Grund Originalkarte übersetzt."
- Bottom centre, red box: "Achtung! Diese Karte ist ein Nachdruck einer russischen Beutekarte! Für den weiteren Vormarsch können solche Karten nur dann ausgegeben werden, wenn Beutekarten vorhanden sind; daher: Jede erbeutete Karte schnellstens (unmittelbar) an Ia Meß der Armee senden!"
- Scale bar "1:100 000 (1 cm der Karte = 1 km der Natur)"; declination diagram "Mißweisung Ost = 6°47', mittlere Meridiankonvergenz = 0°11', mittlere Nadelabweichung = 6°58'".
- Below the frame, bottom right, the Soviet print line "Выпуск № 1 (1) Заказ 797 XI 41"; and "Bearbeitung u. Druck: A.K.St. (mot) 560".
- Also on the scan: a pencilled "20" top right (a library mark), "Schnittkante" and "Greiferkante" printed in the margins (printer's cut and gripper edges).

What the sheet is, in short: a German army reprint, troop edition 1 of August 1942, of a captured Soviet 1:100,000 sheet whose content stands at 1937 with corrections to October 1941. It shows Stalingrad as the Soviet surveyors drew it before the war, not the German situation of 1942.

## Fog of war, briefing by briefing

- `stalingrad_city_1942__german` (13 October 1942): the edition date VIII.1942 predates the moment, and a German staff could hold it. Usable as an underlay and as an exhibit, `afterTheFact: false`.
- `stalingrad_surrender_1943__german` (8 January 1943): likewise usable.
- `stalingrad_evacuation_1942__soviet` (night of 23-24 August 1942): two problems. (1) The imprint dates the edition only to the month, "VIII.42"; it cannot be shown to predate 23 August, so it could at most be shown marked as dated to the month, tied to no event. (2) It is the enemy's map: a German troop edition the Soviet side did not hold (rule 3, "a view only the enemy could have seen is not the speaker's material"). Its content is the Soviet 1937/1941 base sheet ("Первое издание 1941 г."), but this printing is German. My recommendation: do not use it on the Soviet briefing, or only by the project owner's decision as a labelled period underlay of the ground, never as a paper the Soviet speaker shows.

## Delivered image

`public/exhibits/stalingrad_city_1942/karte-stalingrad-m-38-114-1942-08.jpg`: 3355 x 3800 px, 1,593,870 bytes, JPEG (mozjpeg quality 62). Made from the full scan by cropping x 620..10120, y 420..11180 (9500 x 10760 scan px: the map body with its whole printed margin and imprint) and scaling by 0.3532 (one delivered pixel = 2.832 scan pixels, about 12.1 m on the ground). Scaling and cropping were done with `sharp` in a scratch directory, not in the project. Pixel coordinates below are in this delivered image (x right, y down from the top-left corner).

## Georeference

Affine fit, `npm run georeference -- research/stalingrad_1942__common/map_m38_114/control-points.json`. Modern coordinates are from the local OpenStreetMap gazetteer STALINGRAD (built 2026-11-19); a street junction is the node the two named ways share.

Fit: 10 control points, RMS 83 m, worst 151 m. Hold-outs (3, not in the fit): 82, 42 and 76 m, RMS 69 m.

| Point | Use | x | y | lon | lat | OSM object (type) | Residual (m) |
|---|---|---|---|---|---|---|---|
| Mamayev Kurgan summit, printed as triangulation point "102.0" | fit | 389 | 2742 | 44.536936 | 48.742416 | node/3201500614, natural=peak, ele=102 | 151 |
| Yerzovka: Oktyabrskaya x Pervomayskaya streets | fit | 1023 | 927 | 44.645650 | 48.937259 | way 1234562270 x way 117800693, shared node (highway=residential) | 11 |
| Orlovka: Volgogradskaya x Traktornaya streets | fit | 359 | 1799 | 44.534895 | 48.843188 | way 115065513 x way 707299657, shared node (highway=residential) | 47 |
| Tractor Factory settlement ("п. СТЗ"): Nogina lane x Lgovskaya street | fit | 642 | 2225 | 44.582050 | 48.796500 | way 35852465 x way 48051448, shared node (highway=residential) | 108 |
| Krasnaya Sloboda (Krasnoslobodsk): Kalininskaya x Lenina streets | fit | 551 | 3048 | 44.564568 | 48.707294 | way 98239997 x way 115644034, shared node (highway=tertiary/residential) | 85 |
| Srednyaya Akhtuba: Lenina x Lva Tolstogo streets | fit | 2335 | 3044 | 44.858792 | 48.706020 | way 112558273 x way 282399251, shared node (highway=residential) | 19 |
| Kolkhoznaya Akhtuba: Tsentralnaya x Shkolnaya streets | fit | 1997 | 2968 | 44.803055 | 48.714890 | way 117540191 x way 227744868, shared node (highway=residential) | 15 |
| Krasny Sad: Sovetskaya x Peschanaya streets (apex of the fan of streets) | fit | 2568 | 3298 | 44.896612 | 48.678135 | way 35849494 x way 144965318, shared node (highway=residential) | 35 |
| Vinovka ("Винновка"): village node against the printed house rows | fit | 1110 | 1507 | 44.658749 | 48.874477 | node/1468621044, place=village | 42 |
| Zonalny ("Зональный"): hamlet node against the two printed buildings | fit | 1337 | 2780 | 44.696071 | 48.736960 | node/1683692783, place=hamlet | 143 |
| Krasny Oktyabr settlement: Petra Goncharova x Bogunskaya streets (fork of the diagonal street) | hold-out | 472 | 2450 | 44.552979 | 48.772280 | way 35849343 x way 737081622, shared node (highway=residential) | 82 |
| Kilyakovka: Vesenniy lane x Prikanalnaya street | hold-out | 1876 | 2760 | 44.783671 | 48.737163 | way 275609170 x way 275609185, shared node (highway=residential) | 42 |
| Kuybyshev ("им. Куйбышева"): Turusova x Shkolnaya streets | hold-out | 2302 | 3289 | 44.853227 | 48.679013 | way 379865349 x way 443808821, shared node (highway=residential) | 76 |

How firm the points are. Only the Mamayev Kurgan summit is a crisp survey mark on both sides (and the summit has since been rebuilt as the memorial). Everything else is a settlement: the sheet draws blocks schematically, and the points are street junctions matched by the pattern of the grid (direction, spacing, a fan or fork), so each could be wrong by about one block (100 m); Vinovka and Zonalny are OSM place nodes set against the printed houses and are looser still. The pre-war railways could not be used: the city lines are printed, but the line through Orlovka ("раз." siding) and the lines through Verkhnyaya and Srednyaya Akhtuba on the east bank no longer exist, and the city stations have been rebuilt. Volga and Akhtuba banks were not used (the Volga above the Tractor Factory is now a reservoir; the Akhtuba has shifted in places). Candidates tried and set aside because the map feature could not be matched to one modern feature: Pichuga (OSM has no streets; the place node lies outside the printed village), Verkhnepogromnoye (the modern village lies about 1.4 km south of the printed one), Verkhnyaya Akhtuba (built over by Volzhsky), Peschanka, Burkovsky, Rynok, Spartanovka, the Barrikady settlement, central Stalingrad (station yard rebuilt), Stalingrad I station (no station symbol firm enough), Kalinina and Tutov (no streets or no printed houses at the node).

Spread. The points cover the west (city) strip from Yerzovka to Krasnaya Sloboda and the south-east (floodplain villages), plus Vinovka and Zonalny in the centre. The north-east quarter (open steppe east of the Akhtuba, north of Volzhsky) has no modern control at all: nothing printed there (field camps "пол. ст.", farms "МТФ", tracks) survives in OpenStreetMap. The fit is extrapolated there.

Independent check on the whole sheet, including the north-east: the four printed frame corners (map datum, 1930s Soviet survey, not WGS84) against where the fit puts their nominal coordinates:

| Corner | printed at (x, y) | fit puts it at | difference |
|---|---|---|---|
| NW 44°30' 49°00' | 141, 358 | 134, 358 | 7 px, about 85 m |
| NE 45°00' 49°00' | 3155, 324 | 3164, 322 | 9 px, about 110 m |
| SW 44°30' 48°40' | 156, 3425 | 163, 3435 | 12 px, about 145 m |
| SE 45°00' 48°40' | 3199, 3399 | 3194, 3399 | 5 px, about 60 m |

Part of each difference is the datum shift between the Soviet base and WGS84 and the sheet's slight trapezoid (meridians converge; an affine fit cannot follow that, which can account for up to about 7 px at the corners). So expect the underlay to sit within roughly 100 to 150 m of the modern chart across the sheet, a little worse in the empty north-east, and about 150 m at Mamayev Kurgan.

Fitted coverage of the delivered image (image corners, lat/lon): top-left 49.0390, 44.4785; top-right 49.0346, 45.0320; bottom-left 48.6273, 44.4725; bottom-right 48.6230, 45.0260. The map body is 44°30' to 45°00' E, 48°40' to 49°00' N.

Overlay check: the terrain railway "Stalingrad-Povorino railway" in `basemaps/terrain/STALINGRAD.json`, projected through the inverse of the fit onto a crop of the scan, runs on the printed railway from the north-west corner of the sheet past the "Овражная" triangulation point and round the east foot of Mamayev Kurgan (within 0 to 7 px, under 100 m), and through the city towards the station along the printed embankment. Vertices checked: 44.51265, 48.76732 -> (231, 2505); 44.52448, 48.75818 -> (304, 2588); 44.54285, 48.74123 -> (416, 2743); 44.52948, 48.72812 -> (337, 2865); 44.51833, 48.71515 -> (270, 2986).

## What the sheet shows, for beats

Places ON the sheet (pixel positions from the fit):

- Tractor Factory: ON. The settlement "п. СТЗ" (the figure "3020" printed under the label) is drawn as a street grid around x 600-760, y 2130-2300. The works themselves (OSM, 44.6065, 48.8020 -> about 797, 2178) are a large empty enclosure between the settlement and the Volga, with no buildings drawn and no name; the railway yard south-west of it (Traktornaya) is drawn.
- Barrikady: ON. The settlement "Баррикады / Barrikady" is labelled at about x 390-505, y 2305-2345; the works (about 611-700, 2340-2480) appear as an empty outlined enclosure, no buildings, no name.
- Red October (Krasny Oktyabr): ON. The settlement "Красн. Октябрь / Krassn. Oktjabr" is labelled at about 230-400, 2490-2540 (spot height 107.5 nearby); the works (the ruined central laboratory, OSM 44.5644, 48.7623 -> about 545, 2547) sit in a blank area between the town and the river. The pier "Красный Октябрь / Krassnyj Oktjabr" is marked on the Volga bank at about 658, 2556.
- Mamayev Kurgan: ON, printed as triangulation point "102.0" at 389, 2742 (unnamed), at the south edge of a wooded area; the railway curves round its east side.
- Rynok: ON, "Рынок / Rynok" at about 945-1025, 1900-1950.
- Spartakovka: ON, "Спартановка / Spartakowka" at about 700-850, 2050-2100, on the Mokraya Mechetka; "Petschetka" (Mechetka) settlement just north.
- Orlovka: ON, village "Орловка / Orlowka" at about 300-450, 1750-1870, near the west edge, with a railway and siding ("раз.") printed through it that no longer exists.
- The central landing: ON, a pier symbol labelled "прист." on the right bank at about 320, 3100, east of the main station.
- The Tsaritsa: ON only at its lowest kilometre: a blue stream from about 205, 3100 to its mouth at about 258, 3148 (fit: 44.516, 48.698). The rest of its course is west of 44°30', off the sheet.
- Stalingrad I (main station area): ON, about 259, 3008 by the fit, at the west edge; the city name "СТАЛИНГРАД / STALINGRAD" is printed over the river at about 345-575, 2995-3060.
- Also on the sheet: Krasnaya Sloboda ("Красная Слобода / Krasnaja Ssloboda") opposite the centre, the Volga islands, Yerzovka, Pichuga, Latoshanka, Akatovka and Vinovka on the right bank north of the city, and the Volga-Akhtuba floodplain villages east of the river.

Places OFF the sheet: Gorodishche (west of 44°30'), Beketovka and Sarepta (south of 48°40' and west), Gumrak, Pitomnik, Karpovka, Kotluban, Vertyachy (all far west). The southern and western parts of the city (west of 44°30', south of 48°40') are also off the sheet.

Uncertain or worth knowing: the factories are blank enclosures, so a beat that points at a factory on this underlay shows its outline only; the city is drawn as of 1937 with corrections to October 1941, not as in 1942; the place-name glosses in red Latin letters are the German editors' transliterations.

## Terms of use (Mapster)

Home page (http://igrek.amzp.pl/): "MAPSTER to zbiór materiałów kartograficznych w postaci cyfrowej, które są udostępnianane do użytku niekomercyjnego." ("MAPSTER is a collection of cartographic materials in digital form, which are made available for non-commercial use.")

"O projekcie" page (http://igrek.amzp.pl/about.php): "Mapster jest nie nastawionym na dochód przedsięwizięciem, które dostarcza skany historycznych map i planów miast Polski i Europy Środkowej i Wschodniej w rozdzielczości 400-600 dpi." and "Obecnie skany pochodzą także z wielu innych kolekcji prywatnych, archiwów i bibliotek publicznych i są udostępniane, za zgodą właścicieli, dla celów niekomercyjnych." ("Scans now also come from many other private collections, archives and public libraries, and are shared, with the owners' consent, for non-commercial purposes.") The same page says the map data are the property of MAPSTER and its collaborators: "Dane map są własnością MAPSTER i współpracowników".

Neither page states a required credit line or link-back wording. The credit used follows the record: publisher and printer as printed, the scan credited to Mapster with the holding collection the record names, and `pageUrl` linking back to the record. The project owner has confirmed the project is non-commercial and approved this sheet on that basis; this is not an open licence of the CC kind, so the `license` string says what the archive says.

## Claims and verification

`claims.json` holds three claims (topic SETTING, timeframe AT_THE_TIME, risk LOW, status SOURCED):

1. The catalogue record (four verbatim Polish quotes from the record page; the caption uses only this claim). Checked: each quote is found in the `--text` output of the record page.
2. The printed imprint (`printedOn`): "Grundmaterial ... Stand: 1937 ... Korrekturen nach Material v. Oktober 1941", "Achtung! Diese Karte ist ein Nachdruck einer russischen Beutekarte!", and the top-margin series/edition/title line. NEEDS 3-VOTE VERIFICATION before anything uses it. The caption does not use it. Known problem: `validateDossier` requires `printedOn.imageUrl` to be https, and the image host serves the file only over http (https timed out), so this claim fails the dossier validator as written. Options for the orchestrator: leave the claim out (the caption does not need it), or decide how an http-only image URL is to be cited.
3. The terms of use (two verbatim quotes from the "O projekcie" page; source `mapster_about`). Checked against the page's `--text` output.
