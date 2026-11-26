# Gazetteer: troy_horse_1184bc__trojan (theater TROAD)

Every point the briefing plots. Sources: the theater file's hand-set `places`
(`src/components/skins/WWIIPlottingRoom/basemaps/troad.ts`, Pleiades and OpenStreetMap) and the local
OpenStreetMap gazetteer (`npm run -s gaz -- find TROAD "<name>"`, Overpass API, 2026-11-20).
The coast on the chart is today's. Each ancient name's place on it is somebody's identification:
the last column says whose, and the spec's `inference` notes say the same.

| Place in the briefing | lat | lon | Object | Whose identification |
|---|---|---|---|---|
| Ilios, the citadel (Troy) | 39.957362 | 26.238011 | OSM way/423938794, historic=archaeological_site "Troya'nın Arkeolojik Alanı" (Hisarlık); the theater file's "Troy" | Hisarlık as the Troy of the poems: taken so since at least the seventh century BC (Rose 2004, c354); held to be the scene by the Tübingen project (c465); denied by Strabo (c295) |
| The Greek camp (centre of a 2 km circle) | 39.97812 | 26.195977 | OSM way/217554471, historic=archaeological_site "Kumtepe" (`gaz find TROAD "Kumtepe"`; the same point the landing briefing centres its shore circle on) | Strabo's Naval Station "near Sigeium", twenty stadia from Ilium (c301), which a University of Delaware report on Kraft's work (2003, c331) says Strabo appears to have calculated correctly at about four kilometres from Troy. The centre on Kumtepe is this project's step: 4.3 km from Hisarlık (Strabo's twenty stadia are about 3.7 km; the Delaware report says about four) and 1.7 km from the site the modern map names Sigeion (OSM way/183394806, 39.989753, 26.18372), which lies inside the circle. Moved here by the fact-check (20 November 2026): the first centre, on Sigeion itself, was 5.9 km from Hisarlık and disagreed with the reading the note names. Rival: Beşik Bay (Dörpfeld, per Burgess, c333) |
| Tomb of Achilles (by Sigeum?) | 40.007837 | 26.198955 | The theater file's "Cape Sigeum": Pleiades 550878 Sigeion (promontory), the point at Kumkale | The Odyssey: a projecting headland by the Hellespont (c282). Strabo: near Sigeium (c294). Burgess: the larger of the two mounds shown there, it seems, cannot be dated before the sixth century BC (c335) |
| Mount Ida | 39.704414 | 26.829193 | OSM node/1326637741, natural=peak "Kazdağı" (alt. names Kaz Dağı; Ida; Ἴδα), 1774 m; the theater file's "Mount Ida" | The name Ida on this peak is OpenStreetMap's and the theater chart's (Pleiades 550592 is 1.6 km away). Ida is a range; no text says where on it Helenus lived. No page in the dossier states the identification in words |
| Tenedos (debrief only) | 39.820585 | 26.035321 | The theater file's "Tenedos": Pleiades 550912 Tenedos (island), today's Bozcaada | The chart's own point. Leaf (1912) describes the peak of Tenedos as seen from Hisarlık (c324). No page in the dossier states Tenedos = Bozcaada in words |
| Beşik Bay (debrief only: the rival site for the camp) | 39.916958 | 26.159399 | OSM way/212382335, historic=archaeological_site "Beşiktepe" | Burgess (c333): the theory that the ships were moored at Besika Bay, Dörpfeld its most prominent adherent; Rutter (c337): Beşik Tepe, about 8 km south-west of Troy |
| The open sea west of the camp (the fleet "gone for Mycenae") | 39.97 | 25.92 | No object: a point on open water chosen by this project | Nobody's. Virgil has the Trojans think the fleet bound for Mycenae (c174); no text says where any Trojan looked. Marked PROJECT |

Lines:
- The way the horse was dragged: a straight line from the camp circle's centre (Kumtepe) to Ilios
  (Hisarlık). No text gives the way; the line is this project's and is marked PROJECT. On the ground
  as Kraft, Kayan, Rapp and Luce (2001, c328) reconstruct it, part of this line was water or marsh.

Looked up and not used:
- Kumkale village (OSM node/959686363, 39.981594, 26.237026): the modern village, inland; not Leaf's fort of Kum Kaleh.
- Mouth of the Karamenderes (OSM "Karamenderes Çayı", about 40.004, 26.217 to 26.229): today's mouth, not the Bronze Age one.
- Rhoiteion (OSM way/183604717, 40.009613, 26.303306): the tomb of Ajax is Strabo's (c291); left off because no text has the Trojans know of Ajax's death.
- "Demetrius tumulus" (OSM way/855695000, 39.960782, 26.168): no page equates it with a named ancient mound (not-found.md).
