# Georeferencing the period maps

Each map exhibit carries an affine fit from image pixels to longitude and latitude (`Georeference` in `src/types/briefing.ts`). Points were picked by eye on the delivered image (x right, y down from the top-left corner). Modern coordinates are OpenStreetMap place nodes (`place=town|village|city`, checked by type) from the Overpass API and Nominatim, queried 2026-11-18; Carentan uses its parish church because its commune node is a merged-commune boundary centroid.

Reproduce: `npm run georeference -- research/normandy_1944__allied/georeference/gsgs-2738-cherbourg-caen-1943.json`

## France 1:250,000, sheet 3A & 8, Cherbourg & Caen (AMS, 1943)

File `public/exhibits/normandy_1944/gsgs-2738-cherbourg-caen-1943.jpg` (3400 x 1977 px, 1.44 MB). Region `270,1150,4730,2750` of the 6000 x 6303 px scan (`txu-pclmaps-oclc-6621442-cherbourg-and-caen-3a-8.jpg`, Perry-Castañeda Library; same file on Wikimedia Commons), scaled to 3400 px wide. The margins with the imprint are cut off; the full sheet reads "Geographical Section, General Staff, No. 2738. Published by War Office 1914. 4th Edition 1943", "Revised 1938. Partially revised 1942. Revised from Survey Photographs and Photolithographed at O.S. 1943" and "Army Map Service, U.S. Army, Washington, D.C., 113617, 1943, 12-43". Nothing on it postdates 1943. The sheet is drawn on a Lambert conformal grid; over this crop an affine fit absorbs the grid convergence.

Coverage of the crop (corners): top-left 49.690 N, 2.104 W; top-right 49.746 N, 0.084 E; bottom-left 48.859 N, 2.058 W; bottom-right 48.915 N, 0.130 E. About 46.8 m per pixel.

Fit: 13 control points, RMS 277 m, worst 537 m (Isigny). Hold-outs (3): RMS 231 m (Trévières 309 m, Villers-Bocage 224 m, Sainte-Mère-Église 122 m). At 1:250,000 one millimetre of paper is 250 m, and a town is drawn as a circle or a block several hundred metres across, so this is about the precision of the sheet itself. The worst residuals are north-south at Isigny and Port-en-Bessin (both about 400-530 m): OSM's village node may not sit where the map's town symbol does. Use the underlay for the coast and the towns, not for anything finer than half a kilometre.

| Point | Use | x | y | lon | lat | Modern coordinate from | Residual (m) |
|---|---|---|---|---|---|---|---|
| Carentan, Église Notre-Dame | fit | 1303 | 967 | -1.243119 | 49.305578 | OpenStreetMap Nominatim (2026-11-18): way 154020387, amenity=place_of_worship (Église Notre-Dame) | 94 |
| Bayeux | fit | 2141 | 1064 | -0.702474 | 49.276462 | OpenStreetMap (Overpass API, 2026-11-18): node 409700749, place=town | 168 |
| Valognes | fit | 963 | 464 | -1.470624 | 49.509070 | OpenStreetMap (Overpass API, 2026-11-18): node 26696530, place=village | 269 |
| Caen | fit | 2655 | 1310 | -0.363561 | 49.181340 | OpenStreetMap (Overpass API, 2026-11-18): node 412476714, place=city | 197 |
| Isigny-sur-Mer | fit | 1523 | 952 | -1.100807 | 49.319431 | OpenStreetMap (Overpass API, 2026-11-18): node 392301604, place=village | 537 |
| Ouistreham | fit | 2827 | 1094 | -0.258479 | 49.276124 | OpenStreetMap (Overpass API, 2026-11-18): node 26698295, place=town | 59 |
| Saint-Sauveur-le-Vicomte | fit | 866 | 755 | -1.531845 | 49.385446 | OpenStreetMap (Overpass API, 2026-11-18): node 26697654, place=village | 220 |
| Montebourg | fit | 1108 | 519 | -1.380821 | 49.488299 | OpenStreetMap (Overpass API, 2026-11-18): node 26697386, place=village | 201 |
| Port-en-Bessin | fit | 2067 | 908 | -0.752661 | 49.345850 | OpenStreetMap (Overpass API, 2026-11-18): node 392050040, place=village | 417 |
| Troarn | fit | 2942 | 1318 | -0.182062 | 49.181939 | OpenStreetMap (Overpass API, 2026-11-18): node 520367805, place=village | 308 |
| Lessay | fit | 847 | 1147 | -1.532420 | 49.218803 | OpenStreetMap (Overpass API, 2026-11-18): node 34646956, place=village | 313 |
| Balleroy | fit | 1918 | 1290 | -0.836998 | 49.180865 | OpenStreetMap (Overpass API, 2026-11-18): node 409691356, place=village | 270 |
| Saint-Jean-de-Daye | fit | 1463 | 1158 | -1.136766 | 49.228429 | OpenStreetMap (Overpass API, 2026-11-18): node 611540255, place=village | 165 |
| Trévières | hold-out | 1830 | 985 | -0.904728 | 49.308495 | OpenStreetMap (Overpass API, 2026-11-18): node 520364005, place=village | 309 |
| Villers-Bocage | hold-out | 2191 | 1538 | -0.655506 | 49.080523 | OpenStreetMap (Overpass API, 2026-11-18): node 520411659, place=village | 224 |
| Sainte-Mère-Église | hold-out | 1199 | 718 | -1.316553 | 49.408615 | OpenStreetMap (Overpass API, 2026-11-18): node 1769980848, place=village | 122 |

## Candidates considered and abandoned

- Saint-Lô, Coutances, Cherbourg, Barfleur, Torigni-sur-Vire, Creully: the town symbol could not be told apart with confidence from road junctions and lettering at this scale; not used as fit or check points.
- Le Havre, Honfleur, Lisieux: at or beyond the right edge of the crop.
- UT PCL France 1:50,000 (AMS M761): the index lists no sheet for the Calvados or Cotentin coast.
- A 1:250,000 sheet was preferred over larger scales because one sheet covers every place in the briefing from Valognes and St-Sauveur to the Orne; no pre-June-1944 1:50,000 or 1:25,000 Normandy sheet with a free catalogue page was found in the time allowed.
