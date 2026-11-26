# Gazetteer: stalingrad_airlift_1942__german

Places plotted or named in the briefing. Source: local OpenStreetMap gazetteer (`npm run -s gaz`, Overpass, built 2026-11-19), or the DON_VOLGA basemap `places` where printed there (same OSM objects).

| Place | lat | lon | OSM object | Gazetteer / note |
|---|---|---|---|---|
| Wolfsschanze (Wilczy Szaniec, Gierłoż near Kętrzyn) | 54.0805 | 21.4983 | way/23554892 | scout's lookup recorded on claim c025 (tourism=museum, the memorial site); off the DON_VOLGA frame |
| Starobelsk (Starobilsk; Army Group B headquarters) | 49.2822424 | 38.8973860 | relation/12636384 | one Nominatim lookup via `npm run -s fetch` ("Starobilsk", boundary=administrative, addresstype town); the local gazetteer build for this area did not complete; off the DON_VOLGA frame |
| Stalingrad | 48.708191 | 44.515335 | node/27504363 | basemap |
| Kalach | 48.681876 | 43.538 | node/286982957 | basemap |
| Nizhne-Chirskaya | 48.362915 | 43.082661 | node/356772668 | basemap |
| Gumrak | 48.777797 | 44.377525 | node/6404960955 | basemap (place=suburb; the railway station node/9325339761 is 200 m north) |
| Karpovka | 48.702431 | 43.977371 | node/356772558 | basemap |
| Golubinskaya | 48.847557 | 43.564846 | node/356772592 | STALINGRAD `find "Голубинская"` (place=village) |
| Orlovka | 48.846539 | 44.532845 | node/1434305675 | STALINGRAD `find "Орловка"` (place=village) |
| Kotluban station | 48.947864 | 44.22079 | node/10621063378 | STALINGRAD `find "Котлубань"` (railway=station; the war diary's line runs south of it) |
| Dmitrievka | 48.772559 | 43.916251 | node/1468621050 | STALINGRAD `find "Дмитриевка"` (place=hamlet) |
| Marinovka | 48.692368 | 43.832142 | node/287000073 | STALINGRAD `find "Мариновка"` (place=village) |
| Novocherkassk | 47.41066 | 40.101986 | node/191846117 | basemap |
| Tatsinskaya | 48.193871 | 41.280865 | node/356772629 | basemap |
| Morozovsk | 48.352379 | 41.828762 | node/356772687 | basemap |
| Kotelnikovo | 47.633227 | 43.14109 | node/356772765 | basemap |

Not found in the gazetteer: Rynok, Konnaya station, Zybenko (the war diary's line of 22 November), the wartime Sovetskiy where the ring closed (the OSM "Советский" at 48.094, 43.518 is a different village), and Pitomnik airfield (only the localities "Питомник" 48.875, 43.705 and "урочище Питомник" 48.734, 44.209, neither confirmed as the airfield).

The "South rim: no front" zone is a shading centred between Kalach and Karpovka (48.69, 43.76, radius 16 km), the stretch Paulus named; it is not a sourced outline.

## Added at staging (off the DON_VOLGA frame; used only as SIGNAL/MOVE ends, the journey diagram and the weather picture)

| Place | lat | lon | OSM object | Gazetteer / note |
|---|---|---|---|---|
| Berghof (Obersalzberg) | 47.6307002 | 13.0417664 | node/476445399 | Nominatim via `npm run -s fetch` ("Obersalzberg", place=locality); the Berghof itself is not mapped, so the locality on which it stood is used |
| Berchtesgaden | 47.6330221 | 13.0020051 | relation/941837 | Nominatim (boundary=administrative) |
| Berlin | 52.5173885 | 13.3951309 | relation/62422 | Nominatim (boundary=administrative) |
| Vitebsk | 55.1930197 | 30.2070437 | relation/6825777 | Nominatim (boundary=administrative) |
