# Georeferencing: Capitaine's Carte chorographique de la Belgique (after Ferraris), about 1795

Shared by `waterloo_1815__french` and `waterloo_1815__anglo_allied` (identical copies of the control-point files are in both `georeference/` folders). Fits by `npm run georeference -- <file>` (affine, least squares). Pixel coordinates are measured on the delivered image in `public/exhibits/waterloo_1815/`, x right, y down; control points were read by eye from zoomed crops (church symbols, farm symbols, a crossroads), so allow about ±10 px (about ±140 m).

Source scans: Wikimedia Commons uploads of Landesarchiv Baden-Württemberg, Hauptstaatsarchiv Stuttgart N 100 Nr. 386 (CC BY 4.0), files `-36.jpg` (Blatt 36 Nivelles) and `-37.jpg` (Blatt 37 Pervez le Marchez). Each sheet is a copy mounted in four sections on cloth, with gaps of about 15 px at the seams; an affine fit across the seams absorbs only part of that, and the 18th-century survey itself is distorted by a few hundred metres locally. The residuals below are the honest misfit.

## capitaine-sheet-nivelles.json

Whole sheet 36 (2807 x 1792, unchanged size, re-encoded q70). 11 fit points, RMS 334 m (worst 681 m, Braine-le-Comte); 3 hold-outs RMS 322 m (Lasne 242, Hougoumont 487, Le Caillou 123). Covers about lon 3.97-4.54, lat 50.54-50.79.

| point | px x | px y | lon | lat | source of coordinate | residual m |
|---|---|---|---|---|---|---|
| Halle, Sint-Martinusbasiliek | 1247 | 327 | 4.2374004 | 50.7367614 | OpenStreetMap Nominatim (2026-11-18): way 203764995 (amenity=place_of_worship) | 326 |
| Enghien, Église Saint-Nicolas (town centre) | 293 | 763 | 4.0392049 | 50.6931165 | OpenStreetMap Nominatim (2026-11-18): way 40865631 (amenity=place_of_worship) | 305 |
| Braine-le-Comte, Église Saint-Géry (town centre) | 840 | 1442 | 4.13715 | 50.61292 | OpenStreetMap Nominatim (2026-11-18): way 32623653 (amenity=place_of_worship) | 681 |
| Nivelles, Collégiale Sainte-Gertrude (town centre) | 1825 | 1410 | 4.3236787 | 50.5974627 | OpenStreetMap Nominatim (2026-11-18): way 30126781 (amenity=place_of_worship) | 432 |
| Braine-l'Alleud, Église Saint-Étienne (town centre) | 1981 | 725 | 4.3708027 | 50.6824972 | OpenStreetMap Nominatim (2026-11-18): way 44080678 (amenity=place_of_worship) | 85 |
| Ohain, Église Saint-Étienne | 2486 | 590 | 4.4695932 | 50.6945025 | OpenStreetMap Nominatim (2026-11-18): way 118075224 (amenity=place_of_worship) | 62 |
| Chapelle-Saint-Lambert, Église Saint-Lambert | 2633 | 607 | 4.500052 | 50.692469 | OpenStreetMap Overpass (2026-11-18): way 249157199 (amenity=place_of_worship, building=church) | 232 |
| Plancenoit, Église Sainte-Catherine | 2314 | 870 | 4.4300087 | 50.6607676 | OpenStreetMap Nominatim (2026-11-18): way 305817699 (amenity=place_of_worship) | 166 |
| Quatre-Bras crossroads (Charleroi road x Nivelles-Namur road) | 2478 | 1572 | 4.4533151 | 50.5714372 | OpenStreetMap Nominatim (2026-11-18): node 3601137431 (place=hamlet, Quatre-Bras de Baisy-Thy) | 364 |
| La Haye Sainte farm | 2200 | 755 | 4.4116228 | 50.678016 | OpenStreetMap Nominatim (2026-11-18): way 105616615 (building, Ferme de la Haie Sainte) | 117 |
| Mont-Saint-Jean farm | 2197 | 705 | 4.4097755 | 50.6861311 | OpenStreetMap Nominatim (2026-11-18): way 425517597 (building, Ferme de Mont-Saint-Jean) | 374 |
| Lasne, Église Sainte-Gertrude (hold-out) | 2555 | 666 | 4.483771 | 50.686179 | OpenStreetMap Overpass (2026-11-18): way 107736454 (amenity=place_of_worship, building=church) | 242 |
| Hougoumont farm (hold-out) | 2137 | 784 | 4.3944377 | 50.6707778 | OpenStreetMap Nominatim (2026-11-18): way 364357193 (tourism=museum, Musée de la Ferme d'Hougoumont: the farm buildings) | 487 |
| Le Caillou farm (hold-out) | 2266 | 1010 | 4.4207359 | 50.6460869 | OpenStreetMap Nominatim (2026-11-18): way 72208608 (tourism=museum, Ferme du Caillou) | 123 |

## capitaine-sheet-nivelles-field.json

North-east mounted section of sheet 36 only (crop x 1416-2780, y 0-884 of the original; 1364 x 884, q80). One section, no seam inside. 13 fit points, RMS 243 m (worst 417 m); 3 hold-outs RMS 226 m (Rhode-Saint-Genèse 213, Lasne 97, Hougoumont 313). Covers about lon 4.25-4.53, lat 50.66-50.77 (Plancenoit is at the bottom edge; Le Caillou and Genappe are off this crop, use the whole sheet).

| point | px x | px y | lon | lat | source of coordinate | residual m |
|---|---|---|---|---|---|---|
| Huizingen, Sint-Vincentiuskerk | 65 | 198 | 4.250136 | 50.740975 | OpenStreetMap Overpass (2026-11-18): way 194914448 (building=church, amenity=place_of_worship) | dropped: misidentified: OSM Sint-Vincentiuskerk (way 194914448) is the church of Buizingen, not Huizingen |
| Alsemberg, Onze-Lieve-Vrouwekerk | 407 | 224 | 4.336127 | 50.743018 | OpenStreetMap Overpass (2026-11-18): way 405520198 (building=church, amenity=place_of_worship) | 212 |
| Dworp (Tourneppe), Sint-Gaugericuskerk | 214 | 330 | 4.299763 | 50.729122 | OpenStreetMap Overpass (2026-11-18): way 258853777 (building=church, amenity=place_of_worship) | 111 |
| Braine-le-Château, Église Saint-Rémy | 86 | 692 | 4.26712 | 50.682495 | OpenStreetMap Overpass (2026-11-18): way 164081660 (building=church, amenity=place_of_worship) | 278 |
| Wauthier-Braine, Église Saints-Pierre-et-Paul | 230 | 714 | 4.298549 | 50.680579 | OpenStreetMap Overpass (2026-11-18): way 163993822 (building=church, amenity=place_of_worship) | 170 |
| Ophain, Église Sainte-Aldegonde | 495 | 846 | 4.348554 | 50.666074 | OpenStreetMap Overpass (2026-11-18): way 1216397122 (amenity=place_of_worship) | 148 |
| Braine-l'Alleud, Église Saint-Étienne | 565 | 725 | 4.3708027 | 50.6824972 | OpenStreetMap Nominatim (2026-11-18): way 44080678 (amenity=place_of_worship) | 417 |
| La Hulpe, Église Saint-Nicolas | 1159 | 295 | 4.490539 | 50.731394 | OpenStreetMap Overpass (2026-11-18): way 217418772 (building=church, amenity=place_of_worship) | 145 |
| Genval, Église Saint-Sixte | 1195 | 443 | 4.49969 | 50.715604 | OpenStreetMap Overpass (2026-11-18): way 211661771 (building=church, amenity=place_of_worship) | 214 |
| Ohain, Église Saint-Étienne | 1070 | 590 | 4.4695932 | 50.6945025 | OpenStreetMap Nominatim (2026-11-18): way 118075224 (amenity=place_of_worship) | 223 |
| Chapelle-Saint-Lambert, Église Saint-Lambert | 1217 | 607 | 4.500052 | 50.692469 | OpenStreetMap Overpass (2026-11-18): way 249157199 (building=church, amenity=place_of_worship) | 195 |
| Plancenoit, Église Sainte-Catherine | 898 | 870 | 4.4300087 | 50.6607676 | OpenStreetMap Nominatim (2026-11-18): way 305817699 (amenity=place_of_worship) | 243 |
| La Haye Sainte farm | 784 | 755 | 4.4116228 | 50.678016 | OpenStreetMap Nominatim (2026-11-18): way 105616615 (building, Ferme de la Haie Sainte) | 194 |
| Mont-Saint-Jean farm | 781 | 705 | 4.4097755 | 50.6861311 | OpenStreetMap Nominatim (2026-11-18): way 425517597 (building, Ferme de Mont-Saint-Jean) | 395 |
| Rhode-Saint-Genèse, Sint-Genesiuskerk (hold-out) | 452 | 208 | 4.345346 | 50.744815 | OpenStreetMap Overpass (2026-11-18): way 40132720 (building=church, amenity=place_of_worship) | 213 |
| Lasne, Église Sainte-Gertrude (hold-out) | 1139 | 666 | 4.483771 | 50.686179 | OpenStreetMap Overpass (2026-11-18): way 107736454 (building=church, amenity=place_of_worship) | 97 |
| Hougoumont farm (hold-out) | 721 | 784 | 4.3944377 | 50.6707778 | OpenStreetMap Nominatim (2026-11-18): way 364357193 (tourism=museum, Musée de la Ferme d'Hougoumont: the farm buildings) | 313 |

## capitaine-sheet-perwez.json

Whole sheet 37 (2801 x 1799, unchanged size, re-encoded q70). 8 fit points, RMS 190 m (worst 241 m); 2 hold-outs RMS 441 m (Sart-lez-Walhain 328, Noville-sur-Mehaigne 531). Covers about lon 4.50-5.09, lat 50.52-50.77.

| point | px x | px y | lon | lat | source of coordinate | residual m |
|---|---|---|---|---|---|---|
| Wavre, Église Saint-Jean-Baptiste | 472 | 428 | 4.6111053 | 50.717109 | OpenStreetMap Nominatim (2026-11-18): way 615224756 (amenity=place_of_worship) | 235 |
| Gembloux, Église Saint-Guibert | 950 | 1616 | 4.6941535 | 50.5614015 | OpenStreetMap Nominatim (2026-11-18): way 24027871 (amenity=place_of_worship) | 105 |
| Perwez, Église Saint-Martin | 1508 | 1101 | 4.8115524 | 50.6226292 | OpenStreetMap Nominatim (2026-11-18): way 170315282 (amenity=place_of_worship) | 153 |
| Jodoigne, Église Saint-Médard | 1758 | 308 | 4.8689074 | 50.7211477 | OpenStreetMap Nominatim (2026-11-18): way 112669709 (amenity=place_of_worship) | 184 |
| Grez-Doiceau, Église Saint-Georges | 911 | 228 | 4.6965752 | 50.7380081 | OpenStreetMap Nominatim (2026-11-18): way 1231953162 (amenity=place_of_worship) | 216 |
| Limal, Église Saint-Martin | 300 | 606 | 4.574021 | 50.6930622 | OpenStreetMap Nominatim (2026-11-18): way 284983438 (amenity=place_of_worship) | 226 |
| Grand-Leez, Église Saint-Amand | 1289 | 1427 | 4.7663908 | 50.5813946 | OpenStreetMap Nominatim (2026-11-18): way 691099337 (amenity=place_of_worship) | 96 |
| Aische-en-Refail, Église Saint-Joseph (village centre) | 1458 | 1242 | 4.8362289 | 50.5997876 | OpenStreetMap Nominatim (2026-11-18): way 286719900 (amenity=place_of_worship) | dropped: village symbol not identified with confidence on the sheet (label at the section seam); residual 2 km in the first fit |
| Thisnes, Église Saint-Martin | 2625 | 692 | 5.048169 | 50.6653219 | OpenStreetMap Nominatim (2026-11-18): way 378776156 (amenity=place_of_worship) | 241 |
| Sart-lez-Walhain, Église Saint-Martin (hold-out) | 1044 | 1166 | 4.7195667 | 50.6145282 | OpenStreetMap Nominatim (2026-11-18): way 215079901 (amenity=place_of_worship) | 328 |
| Noville-sur-Mehaigne, Église Saint-Philibert (hold-out) | 1900 | 1150 | 4.8907328 | 50.6082303 | OpenStreetMap Nominatim (2026-11-18): way 653838506 (amenity=place_of_worship) | 531 |

## Abandoned candidates

- Craan's 1816 plan of the battlefield and any other post-battle survey: hindsight, not looked for.
- One affine fit for the whole of sheet 36 as the battlefield underlay: RMS 334 m across the four mounted sections; the north-east section alone fits to 243 m, so it is delivered separately as `map_capitaine_nivelles_field` for battlefield-scale underlays.
- Other sheets of the same set (28 Bruxelles, 29 Louvain): Brussels lies on sheet 28, but neither briefing needs it at map scale; not delivered.
- Control points dropped: Huizingen (the OSM church found was Buizingen's), Aische-en-Refail (village symbol at a seam, not identified with confidence; 2 km residual). Waterloo itself is drawn only as the 'Waterloo Barrière' at the forest edge, with no village church symbol, so it was not used as a control point.
## Images considered and rejected (prints and photographs)

- Rijksmuseum RP-P-OB-87.237, "Ruïne van de hoeve van Le Caillou" (1815-1825): shows the farm in ruins (battle damage).
- Rijksmuseum RP-P-OB-87.239, La Haye-Sainte (1815-1825): shot holes in the walls and a memorial tablet.
- Rijksmuseum RP-P-OB-87.242 and RP-P-1908-2539, La Belle Alliance: the catalogue of RP-P-OB-87.242 notes bullet holes ("kogelgaten"); the marks are visible on both prints, and RP-P-1908-2539 shows a ruin beside the inn.
- Rijksmuseum RP-P-1908-2536, "Mont St Jean" (1820-1850): the catalogue calls it La Haye-Sainte while the plate says Mont St Jean, and the roof shows dark patches like the shot damage in the same series.
- Rijksmuseum Hougoumont prints (RP-P-1908-2537, RP-P-OB-87.240/241, RP-P-1944-1808): titled as ruins.
- Library of Congress photochrom 2001697921, "Waterloo, the wells of Hougoumont" (ca. 1890-1900): shows the burnt ruins; 2001697920 shows the tombs.
- Rijksmuseum RP-F-2001-7-1337-1, Gembloux abbey (albumen print, ca. 1878-1882): faded frontispiece photographed in an open book; illegible at tray size.
