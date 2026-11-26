# Scout brief: three early battles (Megiddo, Lagash and Umma, the Tollense valley)

You are researching one angle of one very early battle for an interactive documentary (War Room, repo
/home/viralarchitect/projects/war-room). Every fact you return must come from a FREE online source
that you have actually opened, with a verbatim quote. Your prompt gives your battle, angle, questions
and output file; the battle's `scope.md` (path in your prompt) says what the whole run is after.

These are the oldest battles in the project and the record is thin. The owner has decided they may be
reconstructed, provided every reconstruction is marked. So this run separates THREE kinds of
statement, and you must say which each claim is, by how you word it:

1. **Attested**: what an ancient text or an excavated find itself says or is ("The Annals say…",
   "The Enmetena cone says…", "A humerus with an embedded flint arrowhead was found at Weltzin 20").
2. **A scholar's reading**: an interpretation or reconstruction by a named scholar or excavation team
   ("Nelson (1913) identifies Aruna with…", "Jantzen and Terberger interpret the finds as…",
   "Cooper reads the passage as…"). Start the claim with the name and year. These are wanted: for
   these battles the readings ARE the debrief. Bring back competing readings too, each attributed.
3. Things nobody says. Do not supply these yourself: list them under `notFound`. The authors will
   decide what the project may infer and will mark it.

## Where to look
**Megiddo (Thutmose III, Year 23):** Breasted, *Ancient Records of Egypt* vol. II (1906), §§ 391–443
(the Annals), the Gebel Barkal and Armant stelae and the Karnak festival-hall texts: archive.org full
text (cite the `_djvu.txt` URL; try items `ancientrecordsof02brea`, `BreastedJ.H.AncientRecordsEgyptAll5Vols1906`).
Harold H. Nelson, *The Battle of Megiddo* (Chicago dissertation, 1913) on archive.org: the classic
study of the three roads on the ground. Petrie's *History of Egypt* vol. II; Maspero; Breasted's
*History of Egypt* (all public domain). Open scholarship: the Megiddo Expedition (megiddoexpedition.org,
Tel Aviv University), ISAC / Oriental Institute free PDFs (isac.uchicago.edu, including the Megiddo
volumes and "Megiddo I"), open-access articles (Tel Aviv, Ägypten und Levante, JSSEA, ENiM, Journal
of Ancient Egyptian Interconnections where free, academia-hosted PDFs only if open to all without
login), UCLA Encyclopedia of Egyptology (escholarship.org, free), Digital Egypt for Universities
(ucl.ac.uk), Theban Mapping Project and Osirisnet (tomb of Tjaneni TT74, Intef TT155, Amenemheb
TT85), the Met and British Museum collection pages, Israel Antiquities Authority and Israel Nature
and Parks Authority (Megiddo, Nahal Iron), BiblePlaces is SECONDARY.
**Lagash and Umma (Eannatum, c. 2450 BC):** the inscriptions themselves in translation: ETCSRI
(oracc.museum.upenn.edu/etcsri: Eanatum 1 = Stele of the Vultures, RIME 1.9.3.1; Enmetena 1 = the
cone, RIME 1.9.5.1), CDLI (cdli.mpiwg-berlin.mpg.de, cdli.earth and its wiki), the Louvre collection
pages (collections.louvre.fr: Stèle des Vautours AO 16109 etc., cone AO 3004), the British Museum
(Girsu Project), ISAC free PDFs (Kramer, *The Sumerians*, 1963, is free at isac.uchicago.edu;
Jacobsen; Adams, *Heartland of Cities* and *Land Behind Baghdad*; Nissen), the Penn Museum Expedition
magazine and the al-Hiba publication project (penn.museum), open-access journals (Cuneiform Digital
Library Journal/Bulletin, Iraq where open, Journal of Cuneiform Studies where open, Zeitschrift für
Assyriologie open articles, Sumer), King's *History of Sumer and Akkad* (1910) and Barton's *Royal
Inscriptions of Sumer and Akkad* (1929) on archive.org, Thureau-Dangin's and Heuzey's publications
of the stele (French, public domain: quote the French and gloss it).
**Tollense valley (c. 1250 BC):** the excavators' own open publications: Jantzen, Brinker, Orschiedt,
Heinemeier, Piek, Hauenstein, Krüger, Lidke, Lübke, Lampe, Lorenz, Schult and Terberger, "A Bronze
Age battlefield? Weapons and trauma in the Tollense Valley, north-eastern Germany", *Antiquity* 85
(2011); Uhlig et al., "Lost in combat? A scrap metal find from the Bronze Age battlefield site at
Tollense", *Antiquity* 93 (2019); Inselmann et al., "Warriors from the south? Arrowheads from the
Tollense Valley and Central Europe", *Antiquity* 98 (2024); Price et al., "Multi-isotope proveniencing
of human remains from a Bronze Age battlefield in the Tollense Valley" (Archaeological and
Anthropological Sciences 2017/2019); Burger et al., "Low prevalence of lactase persistence in Bronze
Age Europe" (Current Biology 2020); Brinker, Flohr et al. on perimortem trauma; Lidke, Terberger and
Jantzen, "Das bronzezeitliche Schlachtfeld im Tollensetal" (open German articles and the
"Tollensetal-Projekt" pages of the Landesamt für Kultur und Denkmalpflege Mecklenburg-Vorpommern and
the Universities of Greifswald and Göttingen), Jantzen et al. on the causeway ("An early Bronze Age
causeway in the Tollense Valley"), the Lower Saxony State Office (NLD) pages, open theses. Andrew
Curry, "Slaughter at the bridge", *Science* (24 March 2016, free on science.org) is SECONDARY but
quotes the excavators at length. Cambridge Core open-access pages check by machine; a publisher page
that shows only an abstract is not a free source for what lies behind it. German is fine: quote it
verbatim and gloss it in the claim.

## Not allowed
Paywalled journals (JSTOR without open access, a Cambridge or Springer page that shows only the
abstract); archive.org items marked "Borrow"; Google Books previews; ResearchGate or Academia pages
that need a login; AI-generated sites and sites that cite nothing; Wikipedia as a citation (read its
references and cite the free underlying document); World History Encyclopedia, History.com, popular
"history facts" sites and YouTube. Never suggest a book that must be bought.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60 words
  each. A quote you did not see on the page is worse than no quote. For the exact words use, from
  the repo: `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around the
  phrase; cached and shared with the other agents, PDFs with a text layer included; add `-o file`
  to keep the whole text, then grep the file). WebFetch and WebSearch are for finding and skimming;
  WebFetch paraphrases, so never copy a quote from its summary. Do not use curl.
- ONE falsifiable statement per claim, one sentence (two at most). Split compound paragraphs. Word
  each claim no more strongly than its quote, and check the claim text against the quote before you
  write it down. Attribute everything: which text, which translator, which scholar, which year.
- Translations differ. Name the translator in the claim when you quote an ancient text ("in
  Breasted's translation"), and where two free translations differ on a point that matters, give
  both as separate claims.
- Dates: give the date as the source gives it (regnal year, month and day; a radiocarbon range; "c.
  2450 BC") and say whose chronology a BC year is. Absolute dates this old are all scholarly
  estimates.
- Separate what the side could have known at its decision moment (timeframe AT_THE_TIME: what the
  ancient text says was reported, believed, said or seen then; for Tollense, what a person standing
  in the valley could see: the river, the causeway, the ground, weapons carried) from what is known
  only afterwards or only to us (HINDSIGHT: the outcome, counts of dead, laboratory results, modern
  interpretation). A victor's inscription written after the event is still the only evidence for
  what was said before it: tag such content AT_THE_TIME and say in the claim that the text was
  composed afterwards by the victor.
- People: for anyone named (a king, a scribe, a herald, an enemy ruler), the name as the source
  spells it, title, family, and whatever is said of age or length of reign. For the kinds of people
  who would have reported to the commander (officers, scouts, scribes, priests, dream interpreters,
  heralds), what the sources say such people did. Do not invent individuals.
- Bring back what can be shown: for a force that moved, its start, the places it passed and where it
  stood; for a message, who sent it and where it was received; for weather, season and ground, what
  the source says; lists (booty, strengths, weapons found, bones counted, the wording of an oath or
  a council speech) item by item in the source's words.
- For positions, give the place named by the source and the modern identification WITH who makes it
  ("Tell el-Mutesellim", "Tello", "Weltzin 20"); add lat/lon only if the source or a gazetteer
  (GeoNames, OpenStreetMap) gives it, and put the gazetteer and its id in the evidence locator.
  Pleiades blocks scripts: do not fetch it.
- Never work around a site that blocks automated fetches (no browser user agents, no
  web.archive.org copy of a bot-walled page).
- Say what you could NOT find online, and what the sources say cannot be known. That is useful
  information, not a failure.
- Aim for 18 to 28 tight claims and 3 to 8 sources. Depth beats breadth.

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
Kinds: an ancient text in a published translation, and an excavation's primary publication of its
own finds, are PRIMARY; peer-reviewed or university-press scholarship is ACADEMIC; museums, state
heritage offices and expedition websites are INSTITUTIONAL; everything else SECONDARY.
