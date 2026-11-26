# Gazetteer: cannae_216bc (shared by both briefings)

Coordinates are modern points from OpenStreetMap (Nominatim, nominatim.openstreetmap.org, and for the river the Overpass API), looked up on 18 November 2026 for the place the historical source names. Each hit was checked to be the thing itself by its OSM type. Ancient positions of camps, fords and battle lines are not in OSM and are not listed: nothing here places an army.

| Place | lat | lon | OSM | Type checked |
|---|---|---|---|---|
| Canne della Battaglia (the modern locality at the site of Cannae; dossier claim s38) | 41.2966070 | 16.1512848 | node 3702603337 | place=locality |
| Archaeological park of Canne della Battaglia (the hill with the ruins; centre of the mapped area) | 41.2969694 | 16.1514839 | way 54512985 | historic=archaeological_site (wikidata Q568611) |
| Antiquarium di Canne della Battaglia (modern museum at the foot of the hill; for orientation only) | 41.2958303 | 16.1532255 | node 4094255590 | tourism=museum |
| River Ofanto (Aufidus), the point of its mapped course nearest Canne, about 1.2 km north-north-west of the locality node | 41.306339 | 16.1457771 | way 187900654 (a node of it) | waterway=river, name=Ofanto |
| River Ofanto, seaward end of the same way (the mouth on the Adriatic) | 41.3567999 | 16.2051043 | way 187900654 (its most north-easterly node) | waterway=river, name=Ofanto |
| River Ofanto at the Ponte Romano below Canosa | 41.2294990 | 16.0199402 | relation 7202781 | man_made=bridge, name=Ponte Romano (the river ways 490311622 and 490311623 meet here) |
| Canosa di Puglia (Canusium; dossier claim s39) | 41.2196310 | 16.0674660 | relation 41121 | boundary=administrative (the comune) |
| Monte Vulture (Mount Vultur; dossier claim s41) | 40.9506693 | 15.6356387 | node 3688130067 | natural=peak, ele 1326 |
| Venosa (Venusia; dossier claim s40) | 40.9613230 | 15.8148630 | relation 40935 | boundary=administrative (the comune) |
| Barletta (modern town on the coast east of the river mouth; for orientation only) | 41.3214976 | 16.2868696 | relation 41200 | boundary=administrative (the comune) |

Notes

- Nominatim's first hits for "Canne della Battaglia" also include a railway halt (node 13073916436), a railway stop (node 687085385) and a motorway junction 3.9 km away (node 392329416): none of them is the site.
- Nominatim's hits for "Ofanto" include an information board (node 649062934) and a provincial road: not the river. The river points above come from the waterway geometry itself. The modern channel is embanked and has shifted over the centuries; a river point is where the Ofanto runs today, not where the Aufidus ran in 216 BC.
- "Monte Vulture" also returns a natural=volcano node (10945455643) 54 m from the peak node; the peak node is the one the dossier uses.
- The "ponte di Canosa" named in the photograph `photo_ofanto_canosa` is not identified more closely by its catalogue page; the Ponte Romano row is given as the named river crossing below the town, not as the place the photograph was taken.
- The photograph `photo_ofanto_park` is located by its catalogue page only to the Parco naturale regionale Fiume Ofanto (relation 16238702, a protected area along the river), so it has no point.

## Ancient places printed on the APULIA basemap (Pleiades)

Read by the positions scout from pleiades.stoa.org/places/<id> (representative points). Pleiades refuses automated fetches, so `check:sources` cannot text-check these pages; no dossier claim rests on them. Plotted features and gesture points use the OpenStreetMap Nominatim coordinates above instead.

| Name on the chart | Pleiades id | lat | lon | note |
|---|---|---|---|---|
| Cannae | 442523 | 41.2967 | 16.1518 | the modern locality Canne della Battaglia |
| Canusium | 442525 | 41.2214 | 16.0656 | Canosa di Puglia |
| Venusia | 442847 | 40.9689 | 15.8273 | Venosa (438870 is an unlocated duplicate) |
| Luceria | 442640 | 41.5086 | 15.3355 | Lucera |
| Arpi | 442476 | 41.4757 | 15.5554 | |
| Salapia | 442758 | 41.40 | 15.96 | located only to about 10 km |
| Barium | 442500 | 41.1292 | 16.8703 | Bari |
| Mount Vultur | 442857 | 40.9484 | 15.6326 | Monte Vulture |
