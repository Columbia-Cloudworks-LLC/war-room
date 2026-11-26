# Scout brief: Rorke's Drift, 22 to 23 January 1879

You are researching one angle of a historical battle for an interactive documentary (War Room, repo
/home/viralarchitect/projects/war-room). Every fact you return must come from a FREE online source
that you have actually opened, with a verbatim quote. Your prompt gives your side, angle, questions
and output file. The two scope files say what the whole run is after:
research/rorkes_drift_1879__british/scope.md and research/rorkes_drift_1879__zulu/scope.md.

## Where to look (in order of preference)
- Chard's official report of 25 January 1879 (London Gazette, thegazette.co.uk; also printed in the
  Parliamentary Papers and in "Narrative of the Field Operations Connected with the Zulu War of 1879",
  War Office Intelligence Branch 1881, on archive.org) and his longer account written for the Queen
  in 1880 (transcriptions online). Reports and accounts of Bromhead, Surgeon Reynolds (Army Medical
  Department report), Rev. George Smith, Hook, Hitch, Waters, Lugg, Harry Lugg, Dunne, Bourne.
- British Parliamentary Papers on South Africa 1879 (C. 2222, C. 2242, C. 2252, C. 2260 and after) on
  archive.org; Chelmsford's despatches; the court of enquiry on Isandlwana.
- Period books in full view on archive.org (cite the full-text `_djvu.txt` URL): the Narrative of
  Field Operations (OFFICIAL_HISTORY); Paton, Glennie and Penn Symons, "Historical Records of the
  24th Regiment"; Frances Colenso and Durnford, "History of the Zulu War and Its Origin" (1880);
  Bertram Mitford, "Through the Zulu Country" (1883, he met Dabulamanzi and other Zulu participants);
  Cornelius Vijn, "Cetshwayo's Dutchman" (1880); Cetshwayo's own account ("Cetywayo's Story of the
  Zulu Nation and the War", Macmillan's Magazine, February 1880); Fynney, "The Zulu Army" (1878, the
  regiments, their ages and shields); Norris-Newman, "In Zululand with the British" (1880);
  Ashe and Wyatt-Edgell; Moodie; Mackinnon and Shadbolt, "The South African Campaign, 1879".
- Zulu testimony: statements of Mehlokazulu and other prisoners (Natal newspapers, Parliamentary
  Papers), the James Stuart Archive where free online, "A Zulu Boy's Recollections of the Zulu War".
- Open scholarship: the South African Military History Journal (samilitaryhistory.org), the Anglo
  Zulu War Historical Society Journal (anglozuluwar.com, free PDFs), Natalia (natalia.org.za), open
  theses and repository articles (John Laband, Ian Knight, Adrian Greaves where free in full).
- Institutions: National Army Museum (nam.ac.uk), Royal Engineers Museum, the Royal Welsh museum
  (Brecon), KwaZulu-Natal Museum, Amafa / heritage bodies, South African History Online
  (sahistory.org.za), Dictionary of National Biography on Wikisource (a transcription of a printed
  reference work: citable), Dictionary of South African Biography where free.
- Sites that transcribe primaries and cite them: rorkesdriftvc.com, britishbattles.com (SECONDARY).

## Not allowed
Paywalled journals and newspapers; archive.org items marked "Borrow"; Google Books previews;
AI-generated sites and sites that cite nothing; Wikipedia as a citation (read its references and
cite the free underlying document). Never suggest a book that must be bought. The films "Zulu" and
"Zulu Dawn" are not sources, and much popular writing repeats them: be suspicious of anything you
cannot trace to an 1879 to 1883 document or a named historian.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60 words
  each. A quote you did not see on the page is worse than no quote. For the exact words use, from
  the repo: `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around the
  phrase; cached and shared with the other agents, PDFs with a text layer included; add `-o file`
  to keep the whole text). WebFetch and WebSearch are for finding and skimming; WebFetch
  paraphrases, so never copy a quote from its summary. Do not use curl.
- ONE falsifiable statement per claim, one sentence (two at most). Split compound paragraphs. Word
  each claim no more strongly than its quote ("about 4,000" stays "about 4,000"), and check the claim
  text against the quote before you write it down. Attribute disputed facts ("Chard reports...").
- Date everything: say in the claim when the thing was true or was reported. A report whose date or
  hour the source does not give must say so. A figure the source calls a later estimate is HINDSIGHT.
- Say who said or reported it. Memoirs and later interviews are evidence only of what the author
  later said: attribute them ("Hook, writing in 1905, says...").
- For people who may serve as advisors, and the commander: rank and appointment on that date, whether
  they were present, AND birth year and birthplace. Real people only.
- Bring back what can be shown: for a force that moved, its start, the places it passed and where it
  stood; for an order or report, who sent it, from where, and where and when it was received; for
  weather, the kind, strength, time, places named and any direction; returns and lists (strengths,
  stores, the wording of orders) item by item in the source's words.
- Separate what the side BELIEVED at its decision moment (timeframe AT_THE_TIME) from what was known
  only afterwards or only to the enemy (HINDSIGHT). Beliefs that turned out wrong are valuable.
- For positions, give the place named by the source; add lat/lon only if the source or a gazetteer
  (GeoNames, OpenStreetMap) gives it, and put the gazetteer and its id in the evidence locator.
  Check the hit is the place itself by its OSM type, not a monument, lodge or business of the name.
- Never work around a site that blocks automated fetches (no browser user agents, no
  web.archive.org copy of a bot-walled page).
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 15 to 25 tight claims and 3 to 8 sources. Depth beats breadth.

## Output
Write your result as JSON to the file your prompt names with the Write tool, check it parses
(`python3 -c "import json,sys; json.load(open(sys.argv[1]))" <file>`), then return a five-line
summary (counts, best sources, what was not found). Writing the file is how your work reaches the
merge step.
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
