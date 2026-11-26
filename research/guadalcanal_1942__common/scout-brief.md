# Scout brief (Guadalcanal 1942 briefings)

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
  locator (e.g. "coords: Nominatim 'Lunga Point' -> OSM node 123"). Check the hit is the place itself
  by its OSM type, not a monument, board or business of the same name. Nominatim: light use, honest
  User-Agent, about one request a second. Never estimate a unit's position beyond what the text says.
- Never work around a site that blocks automated fetches (no fake browser user agents, no
  web.archive.org copies of bot-walled pages). history.army.mil returns 403: use the HyperWar copy.
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 12–20 claims and 3–8 sources. Depth beats breadth.

## Where to look (in order of preference)
- HyperWar (ibiblio.org/hyperwar), HTML official histories, easiest to quote:
  - Hough, Ludwig & Shaw, *Pearl Harbor to Guadalcanal* (History of USMC Operations in WWII, vol. I): https://www.ibiblio.org/hyperwar/USMC/I/index.html (Part VI is Guadalcanal)
  - Zimmerman, *The Guadalcanal Campaign* (USMC monograph): https://www.ibiblio.org/hyperwar/USMC/USMC-M-Guadalcanal/index.html
  - Miller, *Guadalcanal: The First Offensive* (US Army Green Book; strong on Japanese plans): https://www.ibiblio.org/hyperwar/USA/USA-P-Guadalcanal/index.html
  - Shaw, *First Offensive: The Marine Campaign for Guadalcanal*: https://www.ibiblio.org/hyperwar/USMC/USMC-C-Guadalcanal/index.html
  - ONI Combat Narratives (Savo Island; Landing in the Solomons; Battle of Guadalcanal 11–15 Nov): under https://www.ibiblio.org/hyperwar/USN/
  - USSBS *Interrogations of Japanese Officials* and *The Campaigns of the Pacific War*: under https://www.ibiblio.org/hyperwar/AAF/USSBS/
  - Morison is NOT free online; do not cite it. Dyer, *The Amphibians Came to Conquer* (Turner) is on HyperWar.
  - Japanese Monographs and *Reports of General MacArthur*, vol. II (Japanese operations), where a free HTML or text copy exists (HyperWar or archive.org full text).
  - Gill, *Royal Australian Navy 1942–1945* (AWM, free PDF) for Savo.
- Naval History and Heritage Command (history.navy.mil): action reports, H-Grams, biographies.
- Marine Corps University / History Division (usmcu.edu) biographies and free PDFs; Naval War College
  (digital-commons.usnwc.edu), including Bates's Savo Island analysis; National Park Service.
- Combined Fleet (combinedfleet.com): tabular records of movement for Japanese ships (SECONDARY, well sourced).
- pacificwrecks.com, generals.dk, The Pacific War Online Encyclopedia (pwencycl.kgbudge.com): SECONDARY, for
  identities, birth data and places. A HIGH-risk fact needs an official/institutional source or two of these.
- Kinds: PRIMARY (contemporary reports, diaries, interrogations), OFFICIAL_HISTORY, ACADEMIC,
  INSTITUTIONAL (NHHC, NPS, museums, USMC History Division), SECONDARY.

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
