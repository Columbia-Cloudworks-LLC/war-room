# Verdun 1916: period maps to trace trench works from (map scout, 2026-11-20)

Scope: theater VERDUN, three areas. (1) right bank 21-26 February 1916; (2) left bank end of February to
10 April 1916; (3) the whole front about 10 April. Files are in `research/verdun_1916__common/works/maps/`.
Nothing here is traced or georeferenced. Pixel sizes are of the file on disk, measured with ffprobe.

How the files were fetched: `npm run -s archive` (Commons) and `npm run -s fetch` (everything else). Two limits
shaped what is on disk, and neither was worked round:

- Wikimedia Commons does not serve originals to the tool (HTTP 429): the largest standard rendition is 3840 px wide.
- digi.landesbibliothek.at serves the three sizes its IIIF `info.json` lists (600, 900, 1800 px wide) but answers
  `full/max` and `full/full` with an Anubis bot check ("Making sure you're not a bot!"). So the sketches of
  Der Weltkrieg Band 10 are on disk at 1800 px wide; the full scans (4,600 to 7,400 px) are in the DOWNLOAD list.

## The short answer

- **No free French trench map (plan directeur / canevas de tir) dated February to April 1916 was found.** The only
  French sheets with French trenches found free are the two SECRET 1:20,000 sheets "Verdun A" and "Verdun B" on
  Commons (from Gallica), and they show the lines of **October 1918**, not 1916.
- **The best tracing source for all three areas is the German official history**: the map supplements of
  "Der Weltkrieg 1914 bis 1918", Band 10 (Reichsarchiv, 1936). Its Skizzen are 1:40,000 on a contoured base and draw
  the French positions in red as lines of trench (first, second and rear positions, strongpoints, the forts and
  Zwischenwerke) and the German start line and each day's reached line in blue, dated on the sheet. They are a
  1936 compilation by the Forschungsanstalt für Kriegs- und Heeresgeschichte, not a 1916 survey: generalised lines,
  no communication trenches as such, no wire, and French batteries only as small numbered marks without a legend.
- **Communication trenches, wire and individual battery positions for 1916 are not on any free map found.** The
  1918 sheets show all three (German wire as rows of x, dugouts, numbered batteries) but for 1918.

## Ranking: which sheet to trace each area from

| Area | First choice | Second | Fallback |
|---|---|---|---|
| 1. Right bank, French 1st and 2nd positions and German jumping-off line, 21 Feb | Weltkrieg Bd 10 **Skizze 1** (1:40,000) | Skizze 3/4 (22 and 23 Feb: the rear lines Samogneux, Côte 344, Beaumont, Fosses, Ornes) | AFGG tome IV Carte 16 (French fronts 21-26 Feb; low-res copy only) |
| 1. Right bank, intermediate and third lines, forts (Talou, Poivre, Louvemont, Douaumont, Hardaumont, Vaux) | **Skizze 6** (25 Feb) and **Skizze 7** (26 Feb) | Skizze 5 (24 Feb) | Karte 3 (1:80,000: French lines I, II, III) |
| 1. Front on the evening of 24 Feb | Skizze 6: "Ausgangsstellung am 25. Februar 1916" | AFGG Carte 16 | Michelin "East bank, 21-26 February" |
| 1. Front on the evening of 25 Feb | Skizze 7: "Ausgangsstellung am 26. Februar 1916" | AFGG Carte 16 | Michelin |
| 1. German artillery deployment, 21 Feb | **Skizze 2** (1:80,000; every battery by calibre symbol) | | |
| 2. Left bank, French positions and German front, 6 March; lines of 6, 7, 8, 10, 14, 20, 22, 28, 30 March | **Skizze 15** (1:40,000) | Karte 3 | Michelin "West bank, March 1916" |
| 2. Left bank, 1 to 22 April (start line 4 April; lines of 5, 6, 7 and 9-11 April); French rear lines back to Esnes, Montzéville, Chattancourt, Marre, Fort Bourrus | **Skizze 16** (1:40,000) | Verdun-B 1918 for the *layout* of the Marre and Bois Bourrus lines only, captioned 1918 | |
| 3. Whole front about 10 April | West: Skizze 16. East: **Skizze 11** ("Ausgangsstellung am 16. April 1916", French line in red, Douaumont, Caillette, Vaux) | Skizze 10 panel 4 (25 March to 15 April, east bank, front line only) | Karte 3 gives only 21 Feb and 28 Aug |
| Woëvre flank, 25 Feb to 10 March | Skizze 8 (1:80,000) and Skizze 9 | | |

## A. Der Weltkrieg 1914 bis 1918, Band 10: map supplements (the tracing set)

- **Catalogue record** (IIIF manifest metadata, verbatim): Titel "Die Operationen des Jahres 1916 : bis zum Wechsel in
  der Obersten Heeresleitung"; Urheber "Reichsarchiv, Potsdam"; Erscheinungsjahr "1936"; Umfang "XVI, 706 S. + 2 Karten,
  33 Skizzen, 2 Anlagen"; Signatur "II-25684/10"; AC-Nummer "AC01859962"; attribution "Digitale Landesbibliothek
  Oberösterreich".
- **Rights in the archive's words**: Lizenz "http://creativecommons.org/licenses/by-sa/3.0/at/" (manifest metadata).
  The sheets themselves print "Alle Rechte vorbehalten. Nachdruck und Vervielfältigung verboten." (1936).
- **Imprint on every sheet**: "Zu: Der Weltkrieg 1914-1918. Zehnter Band."; "Verlegt bei E. S. Mittler & Sohn, Berlin.";
  "Entwurf und Zeichnung in der Forschungsanstalt für Kriegs- und Heeresgeschichte."; "Druck von Dietrich Reimer
  (Andrews & Steiner) Berlin."
- **Manifest**: https://digi.landesbibliothek.at/viewer/api/v1/records/AC01859962/manifest/
- **Page URL** of sheet N: `https://digi.landesbibliothek.at/viewer/image/AC01859962/<page>/`
- **Image URL** fetched: `https://digi.landesbibliothek.at/viewer/api/v1/records/AC01859962/files/images/00000<page>.tif/full/1800,/0/default.jpg`
- **Georeferencing**: no grid and no graticule on any Skizze. Each has 20 m contours with spot heights, every village
  as a block plan, the forts and Zwischenwerke, the Meuse and canal, roads and the railway, and a scale bar: ample
  control points for an affine fit (villages, forts, hill tops 344, 378, 304, 295).
- **Legibility at 1800 px**: the 1:40,000 Skizzen are fully traceable (red and blue lines 3 to 5 px wide, clear of
  each other; names readable; see the crop check on Skizze 1, Bois des Caures). The 1:80,000 sheets (Karte 3,
  Skizze 2, 8) show the lines but their small lettering (unit lists, the roman numerals on the French lines) is not
  readable at 1800 px: they need the full scan.
- **Colour convention** (stated on Karte 3's legend, which is readable in part): blue "Deutsche Linie und Truppen am
  21. Februar 1916 vor Beginn des Angriffs" and a second blue line for "28. August 1916"; red "I. II. Französische
  Verteidigungslinien, nur teilweise ausgebaut" and "72. Truppen gegenüber dem deutschen Angriff am 21. Februar 1916".

| File (in works/maps/) | Page | Title on the sheet | Scale | Pixels | Ground | What it draws |
|---|---|---|---|---|---|---|
| weltkrieg10-karte3-verdun-1916-80k.jpg | 753 | "Verdun 1916." Karte 3 | 1:80,000 | 1800x1780 (scan 7411x7330) | All three areas: Montfaucon and Varennes in the west to beyond Étain in the east, Consenvoye in the north to south of Verdun (Génicourt) | On a hachured period base (the French 1:80,000): the whole German front of 21 Feb in solid blue from Avocourt wood round to the Woëvre and Combres, with corps (VI.R., VII.R., XVIII., III., V.R., XV.) and division numbers; the line of 28 Aug in blue; attack sectors A to D with their artillery lists; French defence lines in thin red numbered I, II, III, "nur teilweise ausgebaut", the fort line as red marks, French divisions (72., 51., 14.) with regiment lists in red. The one sheet with both banks. |
| weltkrieg10-karte2-front-21feb.jpg | 752 | "Die Front gegen Frankreich. Stand am 21. Februar 1916." Karte 2 | small scale | 1800x1665 | Whole Western Front | Context only; not opened in detail. |
| weltkrieg10-skizze01-ost-21feb.jpg | 758 | "Verdun-Ost. Der Angriff am 21. Februar." Skizze 1 | 1:40,000 | 1800x1158 (scan 4605x2962) | Area 1. Consenvoye wood and Brabant in the west to Gremilly and Ornes in the east; Moirey and Chaumont in the north to Champneuville, Louvemont, Bezonvaux in the south | Blue hatched band "Ausgangsstellung am 21. Februar 1916" (the German front trench), regiment numbers and battalion I/II/III along it, dash-dot division and corps boundaries, arrows and dashed blue for the line reached that day. Red: the French first position as trench lines, drawn as closed works and successive lines in Bois d'Haumont ("Haumont Sternwerk"), Bois des Caures (lines lettered a, b, c), Bois de Ville, Herbebois, and at Brabant and Ornes; French divisions 72., 51., 14. and corps XXX. No wire, no batteries. |
| weltkrieg10-skizze02-ost-artillerie-21feb.jpg | 759 | "Verdun-Ost. Artillerieaufmarsch der Abschnitte A, B und C am 21. Februar." Skizze 2 | 1:80,000 | 1800x1275 (scan 4605x3261) | German rear from Sivry and Consenvoye to Gremilly and Maucourt, south to Charny and Douaumont | The German front in solid blue and **every German battery position** in sectors A (VII.R.K.), B (XVIII.A.K.), C (III.A.K.) and V.R.K. as a calibre symbol with its number, with an arrow for its direction of fire; tables naming the Fußartillerie regiments and groups. Note on the sheet: "In der Skizze fehlen die Truppenbezeichnungen der Feldbatterien der Übersichtlichkeit halber." Symbols legible at 1800 px, battery numbers only partly. |
| weltkrieg10-skizze03-04-ost-22-23feb.jpg | 760 | "Der Angriff am 22. Februar." Skizze 3; "Der Angriff am 23. Februar." Skizze 4 (one sheet) | 1:40,000 | 1800x1573 (scan 4605x4024) | Area 1, as Skizze 1; Skizze 4 reaches south to Samogneux, Côte 344, Beaumont, Fosses wood, Ornes | Start lines of 22 and 23 Feb (blue hatched), reached lines (dashed), and in red the French trenches still held plus the **second position**: Brabant, Samogneux, the line across Côte 344 and Mormont farm, Beaumont, la Wavrille, Herbebois, Ornes. Small red numbered marks (e.g. 403, 405, 515, 520) appear here: see the caveat below. |
| weltkrieg10-skizze05-ost-24feb.jpg | 761 | "Verdun-Ost. Der Angriff am 24. Februar." Skizze 5 | 1:40,000 | 1800x1166 (scan 4580x2968) | Area 1: Consenvoye to Gremilly, south to Champ, Côte du Talou, Louvemont, Côte 378, Bezonvaux | "Ausgangsstellung am 24. Februar 1916"; the French second position in red from Samogneux across 344 to Beaumont, Fosses wood, le Chaume, Ornes, and behind it works at Regnéville, Côte du Talou, the Pfeffer-Rücken (Côte du Poivre), Louvemont, Höhe 378, Bezonvaux and Zwischenwerk Bezonvaux. French divisions 67., 72., 37., 51., 14. |
| weltkrieg10-skizze06-ost-25feb.jpg | 762 | "Verdun-Ost. Der Angriff am 25. Februar." Skizze 6 | 1:40,000 | 1800x1240 (scan 4647x3200) | Area 1: Brabant and Regnéville to Dieppe; Caures wood south to Fort Marre, Bras, Fleury, Fort Vaux, Damloup | **"Ausgangsstellung am 25. Februar 1916" = the front on the evening of 24 Feb.** Red: Côte du Talou, the Côte du Poivre lines, Louvemont, the trench groups north of Douaumont village and round the fort, Hardaumont and its Zwischenwerk, Bezonvaux, Vaux; forts drawn in plan and filled red (Douaumont, Vaux, Vacherauville, Belle Épine, Marre, Zw. Charny, Zw. Froide Terre, Zw. Thiaumont). Blue arrows of the day's attack, including on Fort Douaumont. |
| weltkrieg10-skizze07-ost-26feb.jpg | 763 | "Verdun-Ost. Der Angriff am 26. Februar." Skizze 7 | 1:40,000 | 1800x1198 (scan 4745x3157) | As Skizze 6 | **"Ausgangsstellung am 26. Februar 1916" = the front on the evening of 25 Feb**, with Fort Douaumont German. Red French lines on the Côte du Talou, the Poivre ridge, south of Douaumont village, Thiaumont, the Caillette wood, Hardaumont, Vaux and Fort Vaux; French divisions 39., 153., 14., corps XX. |
| weltkrieg10-skizze08-ost-25feb-10mar.jpg | 764 | "Verdun-Ost. Der Angriff des V. R. K. u. XV. A. K. vom 25. Februar bis 10. März." Skizze 8 | 1:80,000 | 1800x1314 (scan 4550x3322) | Woëvre: Douaumont and Vaux east to Étain and Buzy, south to Châtillon and Ville-en-Woëvre | Legend on the sheet: "Ausgangsstellung am 25.2.16 morgens"; "Erreichte Linie bis Mitternacht 25/26.2." (dashed), "26/27.2." (circles), "27/28.2." (crosses), "am 10.3. abends" (dash-cross). A red line along the foot of the Côtes is the French line. |
| weltkrieg10-skizze09-strantz-25feb-8mar.jpg | 765 | "Verdun. Der Angriff des rechten Flügels der A. A. Strantz vom 25. Februar bis 8. März." Skizze 9 | not read | 1800x1523 (scan 3652x3090) | South-east Woëvre | Not opened in detail. |
| weltkrieg10-skizze10-ost-kraefte-2mar-15apr.jpg | 766 | "Verdun-Ost. Kräfteverteilung der Angriffstruppen zwischen der Maas und Damloup vom 2. März bis 15. April." Skizze 10 | about 1:100,000 (scale bar only) | 1800x1211 (scan 5826x3921) | Area 3, east bank: Brabant to Moranville | Four panels headed "2.3.", "8.-10.3.", "11.-19.3.", "25.3.-15.4.": the German front line in blue on a bare outline base with villages, woods and forts, and the divisions behind it. Front line only; no French works. |
| weltkrieg10-skizze11-ost-16apr-27may.jpg | 767 | "Verdun-Ost. Der Angriff vom 16. April bis 27. Mai." Skizze 11 | 1:40,000 | 1800x1559 (scan 3426x2968) | Area 3, east bank centre: Louvemont and Bezonvaux south to Fort Belleville, Fort Souville, Fort Tavannes, Eix; Bras to Dieppe | Blue hatched **"Ausgangsstellung am 16. April 1916"** from the Poivre ridge by Douaumont village and fort, the Caillette wood, Vaux village to the Woëvre; the French front and the trench system behind it in red (Thiaumont, the Albain and Caillette ravines, Vaux pond, Fort Vaux, Damloup, la Laufée); forts in plan; legend "P. = Panzerturm, J. = Inf. Räume". The nearest thing to the front of about 10 April on the east bank. |
| weltkrieg10-skizze15-west-6-30mar.jpg | 771 | "Verdun-West. Die Kämpfe vom 6. bis 30. März." Skizze 15 | 1:40,000 | 1800x1074 (scan 5417x3231) | Area 2: Avocourt and Montfaucon wood in the west to Samogneux, Champneuville, Vacherauville and Charny in the east; Cuisy and Forges wood south to Montzéville and the Marre ridge forts | Two legends. East half ("Erster Angriff"): "Ausgangslage am 6. März" (blue hatched) and "Erreichte Linie am 6., 7., 8., 10., 14." each with its own line style. West half ("Zweiter Angriff"): "Ausgangslage am 20. März", reached lines of 20, 22, 28, 30. Red: the French first position from Avocourt wood ("Spinne") by Malancourt, Haucourt, Béthincourt, along the Forges brook to Forges and Regnéville, with closed works; the Côte de l'Oie, Raben-Wald (Bois des Corbeaux), Cumières wood, Toter Mann lines; forts Bourrus, Marre, Belle Épine, Vacherauville, Zw. Charny filled red. German units: VI.R. (11.R., 12.R., 11th Bavarian, 2.L.), 22.R. of X.R. |
| weltkrieg10-skizze16-west-april.jpg | 772 | "Verdun-West. Die Kämpfe im April." Skizze 16 | 1:40,000 | 1800x1467 (scan 3627x2956) | Area 2 and the west half of area 3: Cuisy to Champ; south to Montzéville and Fort Bourrus | Legend: "Ausgangsstellung am 4. April"; "Erreichte Linien am 5. April, 6., 7., 9, 10. u. 11. April"; "Ausgangsstellung am 21. April"; "Erreichte Linie am 22. April"; "Ende April am Toten Mann verlorengegangener Raum" (shaded). Red: the French trench system in depth: Béthincourt salient with named works (Wasserstelle, Bärentatze, Wiesenburg), Haucourt, Termiten-Hügel, Höhe 304 and the Camard wood, Toter Mann, les Caurettes, and **rear lines running back to Esnes, the Hesse forest edge, Chattancourt, Marre and Fort Bourrus**. German "Truppenverteilung am 1.4." and "ab 3.4." along the top. |
| weltkrieg10-skizze17-west-mai.jpg | 773 | "Verdun-West. Die Kämpfe im Mai." Skizze 17 | 1:40,000 | 1800x1377 (scan 3847x2944) | Area 2 | After our dates; fetched for the later replay scenes; not opened in detail. |

Caveats on this set:
- Hindsight. It is a 1936 German staff compilation. The French lines are what German records and post-war study
  showed; a French briefing of 25 February may not show them as "what the staff believed" without a French source
  for each line named. The German lines are the German army's own record.
- The small red numbered marks with a bracket (403, 405, 505, 511, 515, 520, 606, 637, 640 and others on Skizzen
  3 to 7) have no legend on the sheets as read at 1800 px. They look like numbered French works or battery
  positions from the German target map. Their meaning must be found in the text of Band 10 (grep
  `texts/weltkrieg-bd10.txt`) or left off: do not label them batteries on this evidence.
- The French lines are generalised: one red line per trench line, no communication trenches distinguished, no wire.

## B. French 1:20,000 plans directeurs, SECRET editions of 1918 (French trenches in red)

Both from the Bibliothèque nationale (Gallica set GG14181), uploaded to Commons by Gzen92Bot.

### Verdun-B
- **Catalogue record** (Commons, from Gallica, verbatim): "Verdun-B (36ème édition) / Service géographique de l'armée";
  "Sujet : Batailles Verdun, Bataille de (1916) Verdun -- Guerre mondiale1914-1918) Guerre mondiale (1914-1918) --
  Campagnes et batailles Échelle(s) : 1:20 000 Appartient à l'ensemble documentaire : GG14181 Couverture : France –
  Grand-Est – Meuse E 5°14' - E 5°23' / N 49°19' - N 49°9' Langue : français Éditeur : Service géographique de l'armée
  (Paris)"; date "1918"; credit "Bibliothèque nationale de France".
- **Imprint read on the sheet**: "200. GROUPE DES CANEVAS DE TIR"; "SECRET" (red stamp); "VERDUN - B"; "TIRAGE DU 9
  OCTOBRE 1918 36e Édition"; "Date de la 36e édition : 1er SEPTEMBRE"; foot: "Quadrillage Lambert. Le Cadre est orienté
  NORD-SUD"; "Publié par le Service Géographique de l'Armée"; "Echelle au 20.000e"; "Tranchées françaises schématiques
  à la date du 9 OCTbre 1918"; a red note that only batteries seen in action since 1 September 1918 are numbered.
- **Licence in the archive's words**: "Public domain" (Commons: PD France, PD US expired).
- Page: https://commons.wikimedia.org/wiki/File:Verdun-B_(36%C3%A8me_%C3%A9dition)_-_Service_g%C3%A9ographique_de_l%27arm%C3%A9e_-_btv1b53064185c.jpg
- Original (9096x12920, not fetched): https://upload.wikimedia.org/wikipedia/commons/9/9e/Verdun-B_%2836%C3%A8me_%C3%A9dition%29_-_Service_g%C3%A9ographique_de_l%27arm%C3%A9e_-_btv1b53064185c.jpg
- Gallica: https://gallica.bnf.fr/ark:/12148/btv1b53064185c
- **On disk**: `sga-pd20k-verdun-B-ed36-1918.jpg`, 3840x5454 (42% of the scan).
- **Ground**: Dannevoux, Consenvoye, Bois d'Étrayes and Crépion in the north; Sivry-la-Perche, Regret and Verdun town
  in the south; west edge Béthincourt, Mort-Homme, Montzéville, Béthelainville; east edge Bois des Caures (west
  part), Côte du Poivre, Bras, Belleville. So: all of area 2 east of Béthincourt, and the Meuse-side third of area 1.
- **What it draws, as of October 1918**: French trenches in red, heavy for the fire lines and thin for
  communication trenches, **each named** ("Tr. de Foix", "Tr. de Dantzig", "Boy. de …", "Ouv. Macker") across
  Mort-Homme, Côte de l'Oie, Cumières, Chattancourt, the Marre ridge and the Bois Bourrus forts, Samogneux, Côte
  344, Côte du Poivre; a "ZONE DES PATROUILLES" label; German works in blue north of Samogneux and Forges
  (Brabant, Haumont, Consenvoye): trenches, wire as rows of x, dugout dots, numbered points; a dashed red "Front
  approximatif à la date du … 1918" across the top; forts in black on the base; an index of the 1:10,000 and 1:5,000
  plans in the margin (Forges, Samogneux, Cumières, Bras, Béthincourt, Charny among them).
- **Grid**: numbered Lambert kilometre grid (eastings 17 to 30, northings 63 to 83) on all four sides, plus the
  catalogue's corner coordinates: georeferences directly.
- **Legibility at 3840 px**: trench names, contour figures and grid numbers read cleanly in crops (Mort-Homme and
  Cumières; Brabant and Samogneux).
- **Use**: a labelled 1918 reference for how a trench system on this ground looked, and for the *alignment* of the
  rear lines on the Marre ridge. It must not be shown as the position of February to April 1916: Mort-Homme,
  Cumières and the Côte de l'Oie were lost in 1916 and retaken in August 1917, and their trenches were re-dug.

### Verdun-A
- **Catalogue record** (verbatim): "Verdun-A (28ème édition) / Service géographique de l'armée"; "Sujet : Verdun,
  Bataille de (1916) Batailles Guerre mondiale (1914-1918) Campagnes et batailles Verdun -- Guerre mondiale1914-1918)
  Échelle(s) : 1:20 000 Appartient à l'ensemble documentaire : GG14181 Couverture : France – Grand-Est – Meuse E 5°2' -
  E 5°13' / N 49°19' - N 49°8' Langue : français Éditeur : Service géographique de l'armée (Paris)"; date "1918".
- **Imprint read on the sheet**: "199 GROUPE DES CANEVAS DE TIR"; "SECRET"; "VERDUN A"; "Date de la 28e édition : 12 AOÛT
  1918"; a red "29e Edition" overprint; foot: "Tranchées Françaises schématiques à la date du 12 OCTOBRE 1918".
- **Licence**: "Public domain".
- Page: https://commons.wikimedia.org/wiki/File:Verdun-A_(28%C3%A8me_%C3%A9dition)_-_Service_g%C3%A9ographique_de_l%27arm%C3%A9e_-_btv1b53064190j.jpg
- Original (9064x12984, not fetched): https://upload.wikimedia.org/wikipedia/commons/b/b3/Verdun-A_%2828%C3%A8me_%C3%A9dition%29_-_Service_g%C3%A9ographique_de_l%27arm%C3%A9e_-_btv1b53064190j.jpg
- Gallica: https://gallica.bnf.fr/ark:/12148/btv1b53064190j
- **On disk**: `sga-pd20k-verdun-A-ed28-1918.jpg`, 3840x5501.
- **Ground**: Gesnes, Cierges, Nantillois in the north; Neuvilly, Aubréville, Récicourt, Dombasle in the south;
  Varennes and Boureuilles in the west; Malancourt, Esnes, Bois d'Avocourt, Bois de Malancourt in the east. The
  Avocourt and Malancourt end of area 2, and the Argonne edge beyond the frame's interest.
- **What it draws**: French trenches in red (named) from Vauquois by Avocourt to Esnes and the Hesse forest, as of
  October 1918 (seen in the whole-sheet view and the imprint crops only; I did not crop this sheet's trench detail
  or check how it prints German works); Lambert grid numbered 04 to 16 and 63
  to 83.
- **Use**: as Verdun-B. Of the 1916 ground it holds Avocourt, the Bois d'Avocourt and Malancourt, where the 1918
  French line lay close to the line of April 1916, but that is an observation, not a sourced equivalence.

## C. French official history: dated French fronts (best French-side source, low resolution only)

- **AFGG tome IV, 1er volume, Carte n° 16** "Fronts français successifs au nord de Verdun du 21 au 26 février 1916"
  (title block on the sheet: "ÉTAT-MAJOR DE L'ARMÉE - SERVICE HISTORIQUE. LES ARMÉES FRANÇAISES DANS LA GRANDE GUERRE. TOME
  IV. VERDUN ET LA SOMME. 1er volume"; foot: "Imprimerie du Service Géographique de l'Armée").
- Commons record (verbatim): title "Front verdun 21-26 Février 1916p404"; description "War front at Verdun February
  21-26, 1916"; credit "https://www.memoiredeshommes.sga.defense.gouv.fr/fr/"; licence as the uploader gives it
  "CC BY-SA 4.0". The image carries a printed watermark "© Ministère des armées - Mémoire des Hommes". The Commons
  licence is the uploader's claim over a Ministry scan: check before showing; for tracing it is evidence only.
  (A second Commons file, "Attente-Front au Nord de Verdun Février 1916.jpg", is byte-identical.)
- Page: https://commons.wikimedia.org/wiki/File:Front_verdun_21-26_F%C3%A9vrier_1916p404.jpg
- Original (1597x1107): https://upload.wikimedia.org/wikipedia/commons/0/07/Front_verdun_21-26_F%C3%A9vrier_1916p404.jpg
- **On disk**: `afgg-t4-carte16-fronts-21-26fev1916.jpg`, 1280x887.
- **Ground**: Brabant and Consenvoye wood to Mogeville and Moranville; Azannes south to Fort de Belleville and Eix.
- **What it draws**: on the 1:50,000-style contoured base with a kilometre grid, the "première ligne française avant
  l'attaque" as a solid red line from Brabant by Bois d'Haumont, Bois des Caures, Herbebois, Ornes, Maucourt,
  Mogeville; then the French front on the evening of each day, 21 to 26 February, each in its own red line style,
  lettered along the line ("FRONT LE 22 FÉVRIER", "… 23 …", "… 24 FÉVRIER", "… 25 …"), ending on the line Bras,
  Douaumont village, Vaux, Damloup, Eix. A note in the legend about elements holding Anglemont farm on the 23rd.
  Front lines only, no trenches.
- **Legibility**: line styles distinguishable, legend text not readable at this size. The full-size scan is needed
  (DOWNLOAD list).
- **Also on Commons, too small to use**: "Carte N°21 - Operation dans la region de Vaux - Fort de Vaux (mars 1916)"
  (665x524; on disk `afgg-carte21-vaux-mars1916.jpg`, 500x394), credited to AFGG via a private website.

## D. Smaller pieces

| File | What | Record and rights | Use |
|---|---|---|---|
| schlachten-wk-douaumont-27feb-2mar.jpg (1920x1338; original 2000x1394) | "Kämpfe östl. u. südöstl. Fort Douaumont vom 27.2.-2.3.16. Textskizze 9." about 1:10,000 (500 m bar). Fort Douaumont in outline, Caillette-Wald, the "Ausgangsstellung am 27.2.", German companies as bars, French trenches as ladder lines **with wire as x's**, named trenches (Garibaldigraben, Kugel- od. Busengraben, Schlangengraben), field railway, armoured turret, numbered points 637 to 741 | Commons "Karte Verdun Jäger 3 Februar 1916.jpg"; credit "Schlachten des Weltkrieges in Einzeldarstellungen: Die Tragödie von Verdun 1916, Die deutsche Offensivschlacht. Verlag von Gerhard Stalling, Oldenburg 1926."; licence "Public domain". https://commons.wikimedia.org/wiki/File:Karte_Verdun_J%C3%A4ger_3_Februar_1916.jpg | The only free sketch found that draws wire and named trenches at 1916 dates; a few hundred metres of ground east of the fort. Contours for control, no grid. |
| vial-1917-1.jpg (1920x1368; original 2336x1664) | Fragment of a French plan directeur, about 1:10,000, Vacherauville ravine, Bois de la Pince, Côte 342: German trenches in blue with names ("Tr. de Nuremberg", "Boy. de Stettin", "Ouvr. de Dortmund"), four-figure point numbers, kilometre grid squares 27 to 29 | Commons "Verdun nord est 1917 1 carte annotée de la main du Colonel de VIAL positions des adversaires.jpg" (one of eight, numbered 1 to 8); uploader "Arnauddevial", "Own work", licence "CC BY-SA 3.0". No imprint in the fragment; the title says 1917 | Shows what a French sheet printed of enemy works. 1917, Côte du Poivre: not our dates. Sheets 2 to 8 not fetched. |
| michelin-east-bank-21-26feb.jpg (500x431; original 930x801), michelin-west-bank-march.jpg (960x1131; original 1114x1313), michelin-verdun-1914-1916.jpg (500x498) | Michelin guide sketch maps: the front at the start, lines dated 6/3, 7/3, 9/3 on the left bank, "Farthest German advance", forts as black marks | Commons "East bank, 21-26 February 1916.jpg", "West bank, March 1916.jpg", "Verdun 1914-1916.jpg"; credit "Michelin Guide 1919"; licence "Public domain". The book is Project Gutenberg ebook 53408 | Fallback for dated front lines only. Schematic, no control beyond village circles. |
| blondel-front-verdun-200k.jpg (3840x2690; original 8080x5660) | "Collection des Cartes du Front au 1 : 200 000 N° 5. Front de Verdun", Blondel la Rougery (Paris); catalogue date "between 1914 and 1917"; a commercial map with the front as a blue line and printed notes of dates | Commons, from Gallica btv1b85935310, "Public domain" | Not for tracing. Lowest rank. |

Looked at and dropped (not on disk): "Chemin des Dames - btv1b53064186t" (catalogued under Verdun and Meuse but it is
the Aisne sheet, dated 25 Mars 1917); "Verdun (Rive Droite) 1915" from the Historique des 39e et 239e RAC (a bare
1:80,000 extract, no positions); "Verdun attaque 1 avril 1916" (a typed report, not a map); "Verdun & ses environs"
1:50,000, Imp. Gentil 1916 (forts as red dots and a printed chronology, no lines); "Planmaterial der 3. Armee: Verdun.
Bl. 106" (1918, Clermont-en-Argonne: outside the ground).

## DOWNLOAD hand-offs (free, but not fetchable by script; save into `research/verdun_1916__common/works/maps/`)

1. **Full scans of the Weltkrieg Band 10 sheets** (the 1800 px copies are enough to trace the 1:40,000 Skizzen; the
   full scans matter for Karte 3 and Skizze 2). Open the page, use the viewer's download, or open the image URL in a
   browser:
   - Karte 3: page https://digi.landesbibliothek.at/viewer/image/AC01859962/753/ ; file
     https://digi.landesbibliothek.at/viewer/api/v1/records/AC01859962/files/images/00000753.tif/full/max/0/default.jpg
     ; save as `weltkrieg10-karte3-verdun-1916-80k-full.jpg`
   - Skizze 2: page …/759/ ; file …/00000759.tif/full/max/0/default.jpg ; save as `weltkrieg10-skizze02-full.jpg`
   - Skizze 1, 3/4, 5, 6, 7, 11, 15, 16 (pages 758, 760, 761, 762, 763, 767, 771, 772), same pattern; save as
     `weltkrieg10-skizzeNN-full.jpg`. Optional.
2. **Originals of Verdun-A and Verdun-B** (9064x12984 and 9096x12920), if the 3840 px renditions prove too coarse
   for the thin communication trenches:
   - Verdun-B: page https://gallica.bnf.fr/ark:/12148/btv1b53064185c ; file
     https://gallica.bnf.fr/ark:/12148/btv1b53064185c/f1.highres ; or the Commons original URL given above; save as
     `sga-pd20k-verdun-B-ed36-1918-full.jpg`
   - Verdun-A: page https://gallica.bnf.fr/ark:/12148/btv1b53064190j ; file
     https://gallica.bnf.fr/ark:/12148/btv1b53064190j/f1.highres ; save as `sga-pd20k-verdun-A-ed28-1918-full.jpg`
3. **AFGG tome IV, 1er volume, the map volume** (the French official history's own maps: Carte 16 at full size, and
   the maps of the defensive organisation of the Région fortifiée de Verdun before 21 February and of the left bank
   in March and April, whose numbers I could not read from here). The text volumes are on Gallica; the maps are on
   Mémoire des hommes. Old address, which fails from scripts on its certificate:
   https://www.memoiredeshommes.sga.defense.gouv.fr/fr/article.php?larub=212&titre=armees-francaises-dans-la-grande-guerre-afgg-
   The new portal https://www.memoiredeshommes.defense.gouv.fr/ answers scripts but I did not find the AFGG maps in
   its menus. Save Carte 16 as `afgg-t4-carte16-full.jpg` and any map of the "organisation défensive" as
   `afgg-t4-carteNN-<subject>.jpg`. **This is the hand-off that would most improve the French side.**
4. **Not opened, found by search only** (hosts refuse or time out from here; titles as the search engine gave them):
   - bibliotheques-numeriques.defense.gouv.fr record 619f6119-aa2a-46ca-a194-f3af6fb40cbc: a "Verdun" sheet of the
     Groupe des canevas de tir, said to be a 23rd edition of 1917, in a set with "Verdun-A", "Verdun-B" and "Étain":
     https://bibliotheques-numeriques.defense.gouv.fr/impression/document/619f6119-aa2a-46ca-a194-f3af6fb40cbc
   - same library, record 71996db4-0701-4eee-9774-d4968992b333: a fragment of plan directeur at 1:5,000 of Fort
     Douaumont.
   - Deutsche Digitale Bibliothek (Anubis bot check): https://www.deutsche-digitale-bibliothek.de/item/WPQ2CNNONFS3LU3ELT7RSXIV4FNCZ46H
     , said to be the same Skizze 11 digitised by the Staats- und Universitätsbibliothek Hamburg under "Public Domain
     Mark 1.0": a second copy of the Weltkrieg sheets with a plainer rights statement, worth checking by hand.
   - Truman Library (answered 403 after three requests; stopped): M1063 and M1064, "Verdun A", Groupe des Canevas de
     Tir, "August 12, 1918", "This item is in the public domain and can be used freely without further permission."
     Same sheet as B above, 1918.

## Gaps

- No French plan directeur of 1916 for Forges, Samogneux, Bras, Vaux, Étain, Ornes or Douaumont, at 1:20,000 or
  1:10,000, free online. McMaster's digital archive timed out on every request; the Library of Congress search
  returned nothing for these sheets; the IWM, NLS, AWM, Rumsey and Europeana were searched only through a web search
  engine, which surfaced nothing, so they are not ruled out.
- No German Stellungskarte of the Maas front of 1916 was fetched. The Bundesarchiv lists "Stellungskarte.- Verdun -
  Mittlere Maas - Toul - Nancy Blatt 14, 1 : 25 000" (PH 3-KART/4148) on archivportal-d.de with no image seen.
- Communication trenches, wire and French battery positions in February to April 1916: not on any free sheet found.
  If they are drawn, they are a reconstruction and must be labelled so.
- The French intermediate line and the "position de résistance" by their French names (ligne intermédiaire, 2e
  position) are not named on the German sketches; the German sheets number French lines I, II, III on Karte 3 only.
- "Schlachten des Weltkrieges" Bd 13 to 15 as whole volumes were not found free; one sketch from them is on Commons.
- Pétain's "Verdun" (archive.org verdun00henr), Palat, Hanotaux, The Times History and the West Point atlas were not
  opened for maps in this pass.

## Photographs worth showing (not for tracing)

All on Wikimedia Commons; refs are for `npm run -s archive -- info|get "commons:File:…"`. Dates are the catalogue's.

Before 25 February 1916:
1. `File:Verdun - Feldbahn zum Stacheldrahtverhau an die Front (7. September 1915, Nr. 224).jpg` (1048x649). Date
   "1915-09-07". Licence "Public domain"; source an auction listing (weak provenance). A German field railway
   carrying material for the wire to the front before Verdun. Already used by the west-bank briefing.
2. `File:Barrage fire on Verdun from Barancourt (February 22, 1916).png` (1882x1249). Credit "Der Krieg 1914/19 in Wort
   und Bild, 97. Heft" (digi.landesbibliothek.at AC09345259); artist "Martin Frost"; "Public domain". A drawing, not a
   photograph: the bombardment seen from the German side on 22 February.

Between 25 February and 12 April 1916:
3. `File:Construction d'abris d'artillerie devant Verdun - btv1b9044479d.jpg` (7000x5274). "photographie de presse /
   Agence Meurisse"; "Référence bibliographique : Meurisse, 59796"; "Couverture : 11 mars 1916"; BnF; "Public domain".
   Log-and-sandbag artillery shelters (seen: three shelters in a row, earth banked against them).
4. `File:Dans une tranchée de première ligne, trois soldats prêts à l'attaque - le sourire aux lèvres - btv1b90444802.jpg`
   (7000x5150). Agence Meurisse 59803, "Couverture : 11 mars 1916", BnF, "Public domain". French infantry in a front
   trench (not opened).
5. `File:Verdun 15 03 1914 Toter Mann 296.jpg` (1767x1155). Date "from 14 March 1916 until 15 March 1916"; artist
   "Hermann Rex (1884–1937)"; credit "Der Weltkrieg in seiner rauhen Wirklichkeit. Das Frontkämpferwerk. Oberammergau
   1926. S. 296."; "Public domain". German infantry leaving their trenches to attack the Mort-Homme. Rex's pictures
   are known to include staged scenes: caption with care (not opened).

After 12 April 1916 (for the debrief and replays):
6. `File:Foto des Grabensystems "Achselklappe und Spinne" bei der Straße Avocourt nach Malancourt (Luftbild) - LABW - Generallandesarchiv Karlsruhe 456 F 106 Nr. 18 Foto 37.jpg`
   (2264x1573). Date "between 24 May 1916 and 29 May 1916"; "catalogued by Generallandesarchiv Karlsruhe of the
   Landesarchiv Baden-Württemberg under ID: 456 F 106 Nr. 18 Foto 37"; "CC BY 4.0". **The best single picture of a
   trench system here**: a vertical air photograph with a grid drawn on, zig-zag fire trenches, communication
   trenches and shell holes, the German line inked in red, the roads lettered "v. Avocourt" and "n. Malancourt". It
   is the "Spinne" work that Skizze 15 and 16 name.
7. `File:Foto der "Höhe 304" im Wald von Avocourt (Luftbild) - LABW - Generallandesarchiv Karlsruhe 456 F 106 Nr. 19 Foto 58.jpg`
   (3513x2691). Date "31 May 1916"; "CC BY 4.0". Air photograph of Côte 304. The same series (456 F 106 Nr. 18 and
   19, about forty items on Commons) has air photographs of new trenches and dugouts in Avocourt wood (17 June
   1916), an observation post in the front fire trench, mine carriers at the Minenwerfer stand "Martha", and the
   view from III Corps' battle headquarters at Pillon towards the heights north of Verdun (1916).
8. `File:Fort de Douaumont - Vue aérienne du fort de Douaumont après les trois journées de lutte du 22 au 24 mai 1916 - Douaumont - Médiathèque de l'architecture et du patrimoine - APZ0002181.jpg`
   (800x584). Date "Taken on 21 June 1916"; "Opérateur Z (code armée)"; Médiathèque de l'architecture et du patrimoine;
   Commons gives "CC BY-SA 4.0" and "Licence Ouverte 1.0". The fort in a field of craters. Small file.
9. `File:Photographie aérienne - tranchée de l'Eclipse et boyau de la Lune - Verdun - Médiathèque de l'architecture et du patrimoine - APZ0002909.jpg`
   (800x570). "Taken on 16 September 1916"; same source and licence. A named trench and communication trench from
   the air. With it: "tranchée Krupp et boyau Bertha" (APZ0002908, "Taken in 1916") and "est de l'ouvrage de
   Thiaumont" (APZ0002492, "Taken on 12 August 1916").
10. `File:Tranchée, front de Verdun - btv1b69518788.jpg` (4056x2928) and
    `File:Région de Verdun (soldats dans les tranchées) - btv1b6951870z.jpg` (4176x3024). Agence Rol 47415 and 47402,
    "Couverture : .. juillet 1916", BnF, "Public domain". French trenches on the Verdun front, July 1916.

Seen and set aside: `File:French 87th Regiment Cote 34 Verdun 1916.jpg` (Côte 304, 400x499: too small; National Army
Museum credit, PD-US only); the two Bundesarchiv "Sperrfeuer bei Verdun" pictures (dated only "1916", CC BY-SA 3.0
de, 800 px); `File:Douaumontfort.jpg` (air photograph, "1916", author unknown, weak record);
`File:Granatwerferabteilung vor Verdun.jpg` (a light Minenwerfer, but 5 March 1918 and near Seuzey). No flamethrower
photograph tied to Verdun in 1916 was found: the Commons flamethrower pictures are training scenes elsewhere.
On archive.org the David Rumsey collection has air photographs "Ft. Douaumont", "Ft. De Souville" and "Verdun" dated
1918 (identifiers beginning `dr_1414…`), not examined.
