# Georeferencing: Shepherd's Ancient Italy (1911)

No map of 49 BC survives. The two sheets below are a modern atlas's map of the ancient names (William R. Shepherd, Historical Atlas, 1911, pp. 26-27 and 30-31, from the Perry-Castaneda Library Map Collection), exhibited with `afterTheFact: true`. The sheets are conic (graticule curved), so a single affine fit cannot be exact; the misfit is reported, not hidden.

Reproduce: `npm run georeference -- research/rubicon_49bc__caesarian/georeference/shepherd-north.json` (and `shepherd-south.json`). Pixels are in the delivered files, `public/exhibits/rubicon_49bc/shepherd-ancient-italy-{north,south}-1911.jpg` (1902 x 1545 and 1989 x 1528: the largest the University of Texas serves). Each town is read at the map's own ring or dot (to about 3 px, about 1.3 km), against the modern town centre: ancient and modern town centres can differ by a kilometre or two, which is inside the misfit.

Modern coordinates: the north sheet from Wikipedia page coordinates (fetched 2026-11-20 through the project cache; the project's ITALIA gazetteer holds only the southern extract, so Rome, Ravenna, Rimini and the rest of the north are not in it); the south sheet from OpenStreetMap place nodes in the ITALIA gazetteer, Rome and Nola from Wikipedia.

## North sheet: 21 fit points, 4 hold-outs

Fit RMS 2.57 km, worst 4.87 km (Mutina). Hold-out RMS 2.68 km (Cortona 3.2, Asculum 3.6, Tarvisium 1.6, Fanum Fortunae 1.7 km). Scale about 0.43 km per pixel. Near the Rubicon: Ravenna 1.1 km, Ariminum 0.4 km, Pisaurum 2.2 km, Rome 0.4 km. A fit on the central points alone (12 points, Ravenna to Rome) gave RMS 1.5 km but hold-out 2.3 km: no better where it matters, so the whole sheet is used. Neatline [127, 134, 1643, 1276]: the map pane inside the grid-letter band and the title; the legend box (Corsica, south-west) and the Dalmatian pieces pasted over the frame lie inside it, away from the theatre.

Points (pixel x, y): Rome 1267,1393; Ravenna 1198,736; Ariminum 1269,829; Arretium 1143,984; Perusia 1241,1076; Ancona 1453,943; Sena Gallica 1392,917; Bononia 1036,719; Mutina 955,679; Parma 860,639; Placentia 737,579; Cremona 806,550; Verona 966,473; Pisae 876,919; Luca 896,890; Interamna 1292,1218; Aquileia 1406,374; Patavium 1132,483; Pisaurum 1336,866; Ticinum 644,533; Brixia 842,445. Hold-outs: Cortona 1161,1034; Asculum 1470,1141; Tarvisium 1199,407; Fanum Fortunae 1356,884. Coordinates are in the JSON file with the source of each.

The sheet's "Rubicon R." is a label beside a faint stream between Ravenna and Ariminum; the fit places it about 16 km north-west of Ariminum. Which modern stream is the Rubicon is disputed: do not plot the river from this sheet.

## South sheet: 12 fit points, 2 hold-outs

Fit RMS 2.14 km, worst 4.1 km (Rome's grey city blot, which has no point symbol). Hold-out RMS 3.15 km (Nola 1.6, Metapontum 4.1 km). Valid for the mainland between Rome and Brindisi; Sicily and Calabria were not fitted. Points (pixel x, y): Roma 374,98; Capua (Santa Maria Capua Vetere) 714,323; Neapolis 713,382; Salernum 810,427; Beneventum 817,312; Luceria 929,213; Ausculum 972,293; Canusium 1069,291; Venusia 1022,356; Barium 1231,315; Brundisium 1448,439; Tarentum 1305,476. Hold-outs: Nola 766,364; Metapontum 1226,508. Neatline [165, 117, 1663, 1301]: excludes the title, the grid letters and the Illyrian strip's margin; the Naples and Syracuse insets lie south of 39.5 N, outside the theatre.

Candidates left out: Florentia (no symbol, only the Faesulae ring above it); Tarentum's ring is hard to separate from its label (kept in the fit, pixel uncertain); Sicily, Calabria (not needed).

# Peutinger Table

`peutinger-ravenna-ariminum.jpg` (1500 x 420) is a local crop (x 560, y 740) of the Commons 3840 px rendering of the Vienna sheet (ONB, file "Tabula Peutingeriana (ONB) 07"); not georeferenced (a schematic road map). The exhibit format has no region highlight for an image, so the crop itself is the highlight: Ravenna at the left, the road with its "Rubico" station and a red river label, and the next station east.
