# Scout brief (D-Day detail pass, November 2026: five decision scenarios)

You are researching one angle of 6 June 1944 for an interactive documentary ("War Room": the
player sits in a commander's chair at one decision moment, hears what the staff believed THEN,
gives an order, and is then shown what was actually true, as a replay on the map). Every fact you
return must come from a FREE online source that you have actually opened, with a verbatim quote.

The owner's instruction for this pass: "be unreasonably ambitious with the details": unit-level
forces (battalions and companies per beach sector), timed movements, named places, losses where
counted, tide, weather and sea state with sourced numbers, and the Atlantic Wall work by work
(resistance nests by their German numbers, WN and StP; casemates and their guns; obstacle belts by
type and distance from the high-water line; minefields; wire; anti-tank ditches and walls;
inundations; hedgerows). What a source places, with a time, can be drawn. What no source places is cut.

## The five briefings (the decision moments are CANDIDATES until a scout confirms a free source documents them)

1. `normandy_1944__allied` (exists): Eisenhower at Southwick House, 5 June 04:00, go or postpone.
   Being deepened: what Allied intelligence had plotted of the defences on the eve, and the truth.
2. Omaha: V Corps / 1st Division afloat off Omaha, about 08:30 on 6 June (landings of vehicles
   suspended, the assault pinned at the shingle, destroyers asked to close in; what the command
   ship knew and when; the options actually discussed).
3. Pointe du Hoc: Lt. Col. Schneider's Ranger force afloat (5th Rangers and two companies of the
   2nd), about 07:10, no signal from the Pointe: land behind Rudder or go in at Omaha.
4. British airborne: Lt-Col Otway, 9th Parachute Battalion, at the rendezvous near the Merville
   battery about 02:50 with a fraction of his battalion and almost none of his special equipment:
   attack, wait, or call it off. The replay also carries the Orne and Caen canal bridges.
5. German: General Marcks, LXXXIV Corps headquarters at St-Lô, the small hours of 6 June: airborne
   reports from both flanks, and where to send the corps reserve (Kampfgruppe Meyer, 915th
   Grenadier Regiment of the 352nd Division) and what to ask for.

Fog of war is the point of the product. For each briefing say precisely what THAT staff knew at
THAT moment (AT_THE_TIME, with the time the report reached them if the source gives it) and keep
everything else HINDSIGHT. The Allied defence maps of April-May 1944 are AT_THE_TIME for Allied
staffs; German dispositions as the Germans knew them are AT_THE_TIME for briefing 5 and HINDSIGHT
for the others. After-action maps and histories are HINDSIGHT for everyone.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60 words
  each. A quote you did not see on the page is worse than no quote. For the exact words use, from the
  repo root: `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around the
  phrase; cached and shared with the other agents, PDFs with a text layer included). WebFetch is for
  finding and skimming; it paraphrases, so never copy a quote from its summary.
- Date everything: say in the claim when the thing was true or was reported. A report whose date or
  hour the source does not give must say so. A figure the source calls a later estimate is HINDSIGHT.
- Say who said or reported it. Memoirs and post-war statements (Bradley, Eisenhower, Speidel, the German
  officers' Foreign Military Studies manuscripts written for the US Army in 1946-48) are evidence only of what the author later said: attribute them.
- Bring back what can be SHOWN: for a force that moved, its start, the places it passed and where it
  stood, with dates; for an order or report, who sent it, from where, and where and when it was
  received; for weather and ground, the kind, strength, time, places named and any direction; returns
  and lists (landing tables, strengths, guns by calibre, obstacle counts, tide heights and times, the wording of orders and of telephone-log entries) item by item in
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
- Aim for 30–60 claims and 4–10 sources. Depth beats breadth: one beach sector hour by hour beats a tour of the coast.

## Where to look (in order of preference)
Find the exact URLs yourself; the list says what exists free online, not where every page is.
- HyperWar (https://ibiblio.org/hyperwar/, machine-checkable; the first run's dossier
  research/normandy_1944__allied/dossier.json already cites about thirty of its pages: reuse those URLs):
  "Omaha Beachhead" (American Forces in Action, USA/USA-A-Omaha/), "Utah Beach to Cherbourg"
  (USA/USA-A-Utah/), "Small Unit Actions" (Pointe du Hoe: USA/USA-A-Small/), Harrison "Cross-Channel
  Attack" (USA/USA-E-XChannel/, chapters VII and VIII and its notes, which quote the German Seventh
  Army and LXXXIV Corps telephone logs with hours), Stacey "The Victory Campaign"
  (UN/Canada/CA/Victory/), Ellis "Victory in the West" vol. I if present (UN/UK/UK-NWE-I/), the
  COMINCH report "Amphibious Operations: Invasion of Northern France" (USN/rep/Normandy/Cominch/),
  the Western Naval Task Force and Force O action reports, the "Neptune Monograph" (CTF 122, April
  1944: beach intelligence as the Allies held it), ComNavEu administrative history, AAF histories,
  the London Gazette despatches (Ramsay, Leigh-Mallory, Montgomery).
- history.army.mil (CMH) and history.navy.mil (NHHC): the same works with better map scans. CMH
  answered 403 to scripts in the first run: if it still does, do not work round it; list the page
  under notFound starting "DOWNLOAD:".
- War diaries transcribed free online: the Pegasus Archive (pegasusarchive.org: 6th Airborne
  Division, 9th and 7th Parachute Battalions, 2nd Ox and Bucks, the glider pilots' reports),
  the 1st Division and 29th Division unit journals where a museum or a society has put them up
  (First Division Museum digital archive, 29th Division sites, the Maryland Military Historical
  Society), Ranger battalion after-action reports, the Combined Arms Research Library
  (cgsc.contentdm.oclc.org: after-action reports, the V Corps "Operations Plan Neptune", First Army
  "Report of Operations", the Engineer Special Brigade histories, intelligence annexes).
- German side: the Foreign Military Studies manuscripts where a free copy exists (B-432 and B-388
  Ziegelmann, 352nd Division, with the division's telephone diary; B-784 Criegern, LXXXIV Corps;
  B-403 Speidel; the Seventh Army war diary and telephone log), on archive.org (cite `_djvu.txt`),
  the Sturmpanzer / "German reports" collections, NARA catalog scans, Fold3-free items; the
  Bundesarchiv's invenio only where the scan is open; deutsche-biographie.de and the
  Bundesarchiv's person pages for biographies.
- Institutions: NARA (archives.gov, catalog.archives.gov), Library of Congress, IWM (was
  bot-walled: do not work round it), Juno Beach Centre, D-Day Story Portsmouth, Met Office and
  RMetS (Stagg's forecasts, the synoptic charts and observations of 5-6 June), the UK Hydrographic
  Office and NOAA for tides, the American Battle Monuments Commission, Canadian Military
  Headquarters reports (canada.ca, CMHQ Report 147 and others), the Australian and New Zealand
  official histories where relevant, university theses in open repositories.
- Enthusiast sites that transcribe documents (dday-overlord.com, atlantikwall.co.uk, the WN-by-WN
  sites): SECONDARY at best. Use them to FIND a document, then cite the document. A WN's
  armament resting only on such a site is risk HIGH and needs two publishers.
- If a key document exists free online but cannot be read by script (a viewer that needs a browser,
  a bot wall, a large PDF behind a button), do NOT work around it: put its page URL, the direct
  download link if there is one, and the pages wanted under notFound, starting the entry with
  "DOWNLOAD:". The project owner will fetch such files by hand.
- Kinds: PRIMARY (contemporary orders, logs, war diaries, action reports written within weeks; a
  memoir or a post-war manuscript as its author's testimony), OFFICIAL_HISTORY, ACADEMIC,
  INSTITUTIONAL, SECONDARY. A HIGH-risk fact needs a non-SECONDARY source or two SECONDARY sources
  from different publishers.
- Coordinates: there is no local gazetteer for Normandy yet. Give the place as the source names
  it; add lat/lon only from a source or from OpenStreetMap Nominatim (light use, honest
  User-Agent, one request a second), with the OSM type and id in the locator.

Work in your own scratch folder (given in your task) for any helper file; never in another agent's.
Edit nothing outside the output path and your scratch folder. Do not launch subagents.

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
