# Scout brief (Stalingrad campaign, July 1942 to January 1943: seven briefings)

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
- Say who said or reported it. Memoirs (Zhukov, Vasilevsky, Chuikov, Yeremenko, Manstein, Zeitzler,
  Paulus's papers) are evidence only of what the author later said: attribute them.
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
  "about 2,000"). Attribute disputed facts ("Miller says…", "the Marine history gives…").
- Separate what this side BELIEVED at the decision moment (timeframe AT_THE_TIME) from what was known
  only afterwards or only to the enemy (HINDSIGHT). Beliefs that turned out wrong are the most
  valuable thing you can find.
- For people who may serve as advisors (staff officers, subordinate commanders): rank and
  appointment on that date, AND birth year and birthplace (a reference biography, an official
  biography page or an archive catalogue entry will do). Real people only.
- For positions, give the place named by the source; add lat/lon only if the source or a gazetteer
  (GeoNames, OpenStreetMap Nominatim) gives it, and put the gazetteer and its id in the evidence
  locator (e.g. "coords: Nominatim 'Rastenburg / Ketrzyn' -> OSM relation 123"). Check the hit is the place itself
  by its OSM type, not a monument, board or business of the same name. Nominatim: light use, honest
  User-Agent, about one request a second. Never estimate a unit's position beyond what the text says.
- Never work around a site that blocks automated fetches (no fake browser user agents, no
  web.archive.org copies of bot-walled pages). history.army.mil returns 403: use a HyperWar or archive.org full-text copy.
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 12–20 claims and 3–8 sources. Depth beats breadth.

## Where to look (in order of preference)
Find the exact URLs yourself; the list says what exists free online, not where every page is.
- U.S. Army histories written from German records (OFFICIAL_HISTORY): Ziemke & Bauer, "Moscow to
  Stalingrad: Decision in the East" (CMH Pub 30-12; July 1942 to the end at Stalingrad); Ziemke,
  "Stalingrad to Berlin" (CMH Pub 30-5; from November 1942); "The German Campaign in Russia: Planning
  and Operations (1940-1942)" (DA Pam 20-261a, archive.org PAM20-261A_djvu.txt). history.army.mil
  returns 403 to scripts: use archive.org full-text or HyperWar (ibiblio.org/hyperwar) copies.
- German primary record: Hitler's Directives No. 41 (5 April 1942) and No. 45 (23 July 1942) in a free
  full text; Halder's war journal (to 24 September 1942; archive.org, CARL at
  cgsc.contentdm.oclc.org); the Nuremberg record (Avalon Project, nuremberg.law.harvard.edu), which
  includes Paulus's testimony of 11-12 February 1946; 1000dokumente.de; Bundesarchiv; "Fuehrer
  Conferences" fragments; published war-diary extracts of the OKW and of 6th Army where free.
- The air side: USAF Historical Studies (AFHRA / Air University free PDFs: Plocher, "The German Air
  Force versus Russia, 1942", No. 154; Morzik, "German Air Force Airlift Operations", No. 167);
  Joel Hayward, "Stalingrad: An Examination of Hitler's Decision to Airlift" (Airpower Journal, free)
  and his other free papers; Air University / Air War College papers on the airlift.
- Soviet primary record: Order No. 227 (28 July 1942) in a free full text (1000dokumente.de has the
  Russian with a German translation); the Soviet surrender ultimatum of 8 January 1943; Stavka
  directives published online; Sovinformburo communiques. Soviet memoirs in free full view on
  archive.org (Zhukov, Vasilevsky "A Lifelong Cause", Chuikov "The Beginning of the Road", Yeremenko,
  Rokossovsky) and in Russian on militera.lib.ru: quote the Russian verbatim and gloss it in English.
- Open-access scholarship (ACADEMIC): Army University Press / Combat Studies Institute, the Soviet
  Army Studies Office and Foreign Military Studies Office papers (Glantz's free papers; DTIC full
  texts at apps.dtic.mil), Parameters, Journal of Slavic Military Studies only where open access, open
  theses and university repositories. Paywalled journals and Google Books are NOT allowed. Glantz's,
  Beevor's and Kehrig's books are not free: do not cite them.
- Institutions (INSTITUTIONAL): Deutsches Historisches Museum (dhm.de/lemo), Bundesarchiv, German
  History in Documents and Images (ghdi.ghi-dc.org), Imperial War Museums, the National WWII Museum,
  U.S. Holocaust Memorial Museum, the Volgograd "Battle of Stalingrad" museum-reserve
  (stalingrad-battle.ru), Russian Ministry of Defence document publications (mil.ru), the Presidential
  Library (prlib.ru), West Point history department atlases.
- Biographies (birth year, birthplace, appointments): deutsche-biographie.de, dhm.de/lemo,
  Bundesarchiv, the Nuremberg record; for Soviet officers warheroes.ru, encyclopedia.mil.ru;
  generals.dk (SECONDARY).
- German- and Russian-language sources are fine: quote the original verbatim and put an English gloss
  in the claim text.
- Kinds: PRIMARY (contemporary directives, orders, diaries, war diaries, minutes, trial testimony),
  OFFICIAL_HISTORY, ACADEMIC, INSTITUTIONAL, SECONDARY. A HIGH-risk fact needs a non-SECONDARY source
  or two SECONDARY sources from different publishers.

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
