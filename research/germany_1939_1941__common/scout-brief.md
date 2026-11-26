# Scout brief (Germany 1939 and 1941 briefings)

You are researching one angle of a historical battle for an interactive documentary ("War Room":
the player sits in a commander's chair at one decision moment, hears what the staff believed THEN,
gives an order, and is then shown what was actually true). Every fact you return must come from a
FREE online source that you have actually opened, with a verbatim quote.

## Rules
- Open every page you cite (WebFetch) and copy quotes character for character from what you read,
  8 to 60 words each. A quote you did not see on the page is worse than no quote.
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
- Nuremberg record, free and quotable: the Avalon Project (avalon.law.yale.edu) has the IMT
  proceedings, the judgment, "Nazi Conspiracy and Aggression" documents, the British War Blue Book,
  the French Yellow Book and "Nazi-Soviet Relations 1939-1941". The Library of Congress hosts the
  full "Nazi Conspiracy and Aggression" and IMT "Blue Series" volumes as PDFs. Document numbers worth
  knowing: 798-PS and 1014-PS (Hitler to the commanders, 22 Aug 1939), L-79 (23 May 1939), C-126 and
  C-120 (Fall Weiss and Directive No. 1), 446-PS (Directive 21, Barbarossa), 2718-PS, EC-126.
- Halder's war journal (the Halder Diary) in English: full text on archive.org and as PDFs in the
  Combined Arms Research Library digital library (cgsc.contentdm.oclc.org). PRIMARY. Give the entry date
  as the locator.
- U.S. Army historical studies written from German records (OFFICIAL_HISTORY): Kennedy, "The German
  Campaign in Poland (1939)" (DA Pam 20-255); "The German Campaign in Russia: Planning and Operations
  (1940-1942)" (DA Pam 20-261a); Ziemke & Bauer, "Moscow to Stalingrad"; the German Report Series.
  Look for HTML or full-text copies on HyperWar (ibiblio.org/hyperwar) and archive.org.
- "Documents on German Foreign Policy", Series D (archive.org full view only, not "Borrow");
  Hitler's war directives where a free full text exists; "Fuehrer Conferences on Naval Affairs".
- Open-access scholarship (ACADEMIC): Army University Press / Combat Studies Institute papers,
  Parameters, Naval War College Review, open university repositories and open-access theses
  (e.g. university e-doc servers), David Glantz's free papers (e.g. "The Soviet-German War
  1941-1945: Myths and Realities", Clemson), open-access journal articles. JSTOR and Taylor & Francis
  paywalled articles are NOT allowed.
- Institutions (INSTITUTIONAL): U.S. Holocaust Memorial Museum encyclopedia (ushmm.org), Imperial War
  Museums, the National WWII Museum, Deutsches Historisches Museum (dhm.de/lemo), Bundesarchiv,
  German History in Documents and Images (ghdi.ghi-dc.org), Polish Institute of National Remembrance,
  the UK National Archives, West Point history department atlases, 1000dokumente.de.
- Biographies (birth year, birthplace, appointments): dhm.de/lemo, Deutsche Biographie
  (deutsche-biographie.de), ushmm.org, Bundesarchiv, the Nuremberg record, generals.dk (SECONDARY).
- German-language sources are fine: quote the German verbatim and put an English gloss in the claim text.
- Memoirs are evidence only of what the author later said: attribute them ("Guderian wrote after
  the war that..."), and use them only where a free full-view copy exists.
- Kinds: PRIMARY (contemporary directives, diaries, minutes, diplomatic documents, trial testimony),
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
