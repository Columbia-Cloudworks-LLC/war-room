# Scout brief (Verdun 1916: six decision scenarios, French and German)

You are researching one angle of a historical battle for an interactive documentary ("War Room":
the player sits in a commander's chair at one decision moment, hears what the staff believed THEN,
gives an order, and is then shown what was actually true). Every fact you return must come from a
FREE online source that you have actually opened, with a verbatim quote.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60 words
  each. A quote you did not see on the page is worse than no quote. For the exact words use, from the
  repo root: `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around the
  phrase; cached and shared with the other agents, PDFs with a text layer included). WebFetch is for
  finding and skimming; it paraphrases, so never copy a quote from its summary.
- Date everything: say in the claim when the thing was true or was reported. A report whose date or
  hour the source does not give must say so. A figure the source calls a later estimate is HINDSIGHT.
- Say who said or reported it. Memoirs (Pétain, Joffre, Langle de Cary, Falkenhayn, Crown Prince
  Wilhelm, Poincaré) are evidence only of what the author later said: attribute them.
- Bring back what can be SHOWN: for a force that moved, its start, the places it passed and where it
  stood, with dates; for an order or report, who sent it, from where, and where and when it was
  received; for weather and ground, the kind, strength, time, places named and any direction; returns
  and lists (strengths, tanks, guns, rations, fuel, tonnages, the wording of orders) item by item in
  the source's words.
- Cite an archive.org book by its full-text `_djvu.txt` URL, not its details page.
- Never cite Wikipedia; follow its references to the free underlying source instead.
- Nothing paywalled, nothing that must be borrowed or bought (archive.org "Borrow" items), no Google
  Books previews, no AI-generated sites or content farms. Never suggest a book.
- ONE falsifiable statement per claim, short (one sentence, at most two). Do not write compound
  paragraphs: split them. Word each claim no more strongly than its quote ("about 2,000" stays
  "about 2,000"). Attribute disputed facts ("Pétain writes…", "the French official history gives…").
- Separate what this side BELIEVED at the decision moment (timeframe AT_THE_TIME) from what was known
  only afterwards or only to the enemy (HINDSIGHT). Beliefs that turned out wrong are the most
  valuable thing you can find.
- For people who may serve as advisors (staff officers, subordinate commanders): rank and
  appointment on that date, AND birth year and birthplace (a reference biography, an official
  biography page or an archive catalogue entry will do). Real people only.
- For positions, give the place named by the source; add lat/lon only if the source or a gazetteer
  (GeoNames, OpenStreetMap Nominatim) gives it, and put the gazetteer and its id in the evidence
  locator (e.g. "coords: Nominatim 'Dugny-sur-Meuse' -> OSM relation 123"). Check the hit is the place itself
  by its OSM type, not a monument, board or business of the same name. Nominatim: light use, honest
  User-Agent, about one request a second. Never estimate a unit's position beyond what the text says.
- Never work around a site that blocks automated fetches (no fake browser user agents, no
  web.archive.org copies of bot-walled pages).
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 12–20 claims and 3–8 sources. Depth beats breadth.

## Where to look (in order of preference)
Find the exact URLs yourself; the list says what exists free online, not where every page is.
French and German sources are welcome: quote the original verbatim and gloss it in English in the claim.
- French official history (OFFICIAL_HISTORY): "Les Armées françaises dans la Grande Guerre" (AFGG),
  tome IV volume 1 (Verdun, February-April 1916) and its volumes of annexes, which print the orders,
  telegrams and telephone messages verbatim with hours. Look for a full-text copy on archive.org (cite
  the `_djvu.txt` URL) or on Mémoire des hommes (memoiredeshommes.sga.defense.gouv.fr). Gallica
  (gallica.bnf.fr) refuses scripts (403): a quote found only there must say so in its locator.
- Participants (PRIMARY, as their own later testimony; attribute): Pétain, "Verdun" (1930 English
  translation, https://archive.org/download/verdun00henr/verdun00henr_djvu.txt, which gives Castelnau
  at Avize at 05:00 and his order of 05:45 on 25 February) and "La Bataille de Verdun" (1929);
  Joffre's Mémoires (1932; only a full-view copy, not a "Borrow" item); Langle de Cary, "Souvenirs de
  commandement"; Poincaré, "Au service de la France" vol. VIII; Falkenhayn, "General Headquarters
  1914-1916 and its Critical Decisions" (archive.org generalheadquart00falk) / "Die Oberste
  Heeresleitung" (dieobersteheeres00falk); Crown Prince Wilhelm, "My War Experiences" / "Meine
  Erinnerungen aus Deutschlands Heldenkampf"; war diaries (JMO) on Mémoire des hommes are page images.
- German official history (OFFICIAL_HISTORY): Reichsarchiv, "Der Weltkrieg 1914 bis 1918", Band 10
  (digitised with text at digi.landesbibliothek.at, the Oberösterreichische Landesbibliothek) and the
  "Schlachten des Weltkrieges" Verdun volumes (Band 13-15) where free.
- Period narrative histories on archive.org in full view (class ACADEMIC, attribute): Palat, "La
  Grande Guerre sur le front occidental" (the Verdun volumes); Hanotaux; Madelin; Henry Bordeaux;
  Michelin, "Verdun and the Battles for its Possession" (1919/1920; also Project Gutenberg, SECONDARY);
  Buchan; The Times History of the War; U.S. Army War College / General Service Schools studies.
- Open-access scholarship (ACADEMIC): 1914-1918-online (encyclopedia.1914-1918-online.net: Verdun,
  Castelnau, Pétain, Joffre, Falkenhayn, Langle de Cary); Revue historique des armées
  (journals.openedition.org/rha); Persée (persee.fr); Cairn only where open; open theses and
  repositories (Robert Foley's thesis on Falkenhayn, King's College London; U.S. Army CGSC / DTIC
  papers at apps.dtic.mil and cgsc.contentdm.oclc.org). Horne, Jankowski, Doughty, Ousby and Foley's
  book are NOT free: do not cite them.
- Institutions (INSTITUTIONAL): Chemins de mémoire (cheminsdememoire.gouv.fr), Mémorial de Verdun
  (memorial-verdun.fr), verdun-meuse.fr / Mission Histoire de la Meuse, ECPAD, Service historique de
  la Défense, Imperial War Museums, Deutsches Historisches Museum (dhm.de/lemo), the U.S. Military
  Academy history atlases, Musée de l'Armée.
- Biographies (birth year, birthplace, appointments): the Assemblée nationale and Sénat biographical
  databases (Castelnau was a deputy), the Léonore database of the Légion d'honneur, École
  polytechnique's "famille polytechnicienne", data.bnf.fr, deutsche-biographie.de, dhm.de/lemo,
  1914-1918-online.
- Already found free and machine-checkable in the first Verdun run (use them; cite by these URLs): Crown Prince
  Wilhelm, "My War Experiences" (https://archive.org/download/mywarexperiences00wilh/mywarexperiences00wilh_djvu.txt);
  Falkenhayn, "General Headquarters 1914-1916" (https://archive.org/download/generalheadquart00falk/generalheadquart00falk_djvu.txt);
  Edmonds, the British official history for 1916 (archive.org); Pétain, "Verdun" (verdun00henr); Madelin
  (verdun00made); Pierrefeu, "G.Q.G. Secteur 1"; and on fr.wikisource.org the Revue des Deux Mondes texts of
  Mangin ("Comment finit la guerre"), Giraud, Bidou ("La Bataille de Verdun") and Heuzé ("La Voie sacrée").
  The dossier research/verdun_right_bank_1916__french/dossier.json holds their URLs and many quotes.
- For the French road and reliefs (the third Verdun scenario), also FOUND free and machine-checkable: Paul Heuzé,
  "La Voie sacrée: le service automobile à Verdun, février-août 1916" (Revue des Deux Mondes, 1918) on
  fr.wikisource.org (the dossier research/verdun_right_bank_1916__french/dossier.json holds its URL and about twenty
  quotes on the motor service's plan of 19-22 February); Pétain's "Verdun" (chapters on the road, the thaw of 28
  February and the reliefs); the regimental histories on argonnaute.parisnanterre.fr. To look for: Pétain's French
  original "La Bataille de Verdun" (1929) on fr.wikisource.org or archive.org; Serrigny, "Trente ans avec Pétain";
  Doumenc's own "Les transports automobiles sur le front français 1914-1918" (1920); "Le service automobile" in the
  Revue du génie or Revue militaire française; Hanotaux; Poincaré; Joffre; Barrès's articles of 1916 (L'Écho de
  Paris) for the name "Voie sacrée"; the Michelin guide "Verdun, Argonne" for the road; ECPAD and Chemins de
  mémoire pages (hosts under defense.gouv.fr do not resolve from this machine's scripts: try WebFetch, and mark such
  quotes "read via WebFetch, not machine-checkable"); the Mémorial de Verdun's teaching dossiers (memorial-verdun.fr
  PDFs check by machine).
- German official history, FOUND in full text (OFFICIAL_HISTORY, publisher "Reichsarchiv / E. S. Mittler & Sohn, 1936"): "Der
  Weltkrieg 1914 bis 1918", Band 10, "Die Operationen des Jahres 1916", whole volume as plain text at
  https://digi.landesbibliothek.at/viewer/api/v1/records/AC01859962/plaintext/ (2 MB; cite exactly this URL; a local copy
  is research/verdun_1916__common/texts/weltkrieg-bd10.txt for grepping, with the Verdun chapters from about line 3300).
  It is OCR of Fraktur type: quote it character for character as the text file has it, errors included ("Vand",
  "Cumiöres", a long s read as f), keep each quote on ONE line of the file (lines break mid-sentence and words are
  hyphenated at line ends with "-" or "°"), 8 words or more where the line allows, and gloss it in English in the claim.
  Other volumes of the same work sit beside it (Band 11 is record AC01859984's neighbour: list them at
  https://digi.landesbibliothek.at/viewer/toc/AC01858814/ and check each record's title line before citing).
- German side, also to look for: "Schlachten des Weltkrieges" Band 13-15 ("Die Tragödie von Verdun 1916"); von Zwehl,
  "Maubeuge, Aisne, Verdun" (1921); Wendt, "Verdun 1916" (1931); Gallwitz, "Erleben im Westen"; Kronprinz
  Wilhelm, "Meine Erinnerungen aus Deutschlands Heldenkampf" (1923); Kronprinz Rupprecht, "Mein Kriegstagebuch";
  Ziese-Beringer; Kabisch; the Deutsche Digitale Bibliothek, archive.org, the Bayerische Staatsbibliothek
  (digitale-sammlungen.de) and other German state-library viewers; Robert Foley's open thesis on Falkenhayn
  (King's College London); deutsche-biographie.de (NDB/ADB) and dhm.de/lemo for biographies.
- If a key volume exists free online but cannot be read by script (a viewer that needs a browser, a download
  button, Gallica), do NOT work around it: put its page URL, the direct download link if there is one, and the
  pages wanted under notFound, starting the entry with "DOWNLOAD:". The project owner will fetch such files by hand.
- Kinds: PRIMARY (contemporary orders, telegrams, diaries, war diaries; a memoir as its author's
  testimony), OFFICIAL_HISTORY, ACADEMIC, INSTITUTIONAL, SECONDARY. A HIGH-risk fact needs a
  non-SECONDARY source or two SECONDARY sources from different publishers.

## Output
Write your result as JSON with the Write tool to the path given in your task, then return a
three-line summary (counts, the most important finding, the biggest gap). Format:
{
  "sources": [{ "url", "title", "publisher", "kind": "PRIMARY|OFFICIAL_HISTORY|ACADEMIC|INSTITUTIONAL|SECONDARY" }],
  "claims": [{
    "topic": "SETTING|ADVISOR|BELIEF|PLOT|CHOICE|OUTCOME|GROUND_TRUTH|COUNTERFACTUAL",
    "timeframe": "AT_THE_TIME|HINDSIGHT",
    "text": "...",
    "evidence": [{ "url": "...", "quote": "...", "locator": "..." }],
    "coordinates": { "lat": 0, "lon": 0 } | null
  }],
  "notFound": ["questions or details you searched for but could not source online"]
}
Every evidence url must also appear in sources. Writing the file matters: it is how your work
reaches the merge step.
