# Scout brief: Caesar, Pompey and the opening of the civil war, January 49 BC

You are researching one angle of a historical decision for an interactive documentary (War Room, repo
/home/viralarchitect/projects/war-room). Every fact you return must come from a FREE online source
that you have actually opened, with a verbatim quote. Your prompt gives your side, angle and output
file; your questions are your section of research/civil_war_49bc__common/scout-tasks.md. The two
scope files say what the whole run is after: research/rubicon_49bc__caesarian/scope.md and
research/rome_abandoned_49bc__pompeian/scope.md.

## Where to look (in order of preference)
- The ancient texts in published translations (kind PRIMARY; say which author and passage in the
  locator, and attribute: "Plutarch says", "Caesar writes"):
  - LacusCurtius (penelope.uchicago.edu/Thayer): Loeb translations of Caesar's Civil Wars (Peskett),
    Plutarch's Lives (Caesar, Pompey, Antony, Cato the Younger, Cicero), Suetonius (Divus Julius),
    Appian's Civil Wars book 2, Cassius Dio books 40 and 41, Velleius Paterculus book 2, Florus,
    Strabo, Pliny. Its pages carry invisible soft hyphens: quote short runs of whole words.
  - Cicero's letters in Shuckburgh's translation: Perseus (perseus.tufts.edu; it rate-limits, go
    gently), Wikisource and archive.org full text (`_djvu.txt`). The letters of January to March 49
    (To Atticus 7.10 to 9.x, To his friends 16.11, 16.12, 14.14, 14.18, 8.x from Caelius) are
    contemporary evidence, and To Atticus 8.11A to D and 8.12A to D are Pompey's own letters.
  - Hirtius, Gallic War book 8 (48 to 55); Livy's Periochae 109 and Orosius 6.15 (livius.org,
    attalus.org); Lucan's Pharsalia book 1 only as a poet's version, attributed.
  - attalus.org, ToposText (topostext.org, texts with place coordinates), Wikisource transcriptions
    of printed translations, Project Gutenberg, sacred-texts. The Latin Library and Perseus for the
    Latin or Greek where the wording matters (quote the original and gloss it).
- Reference works free online: Smith's Dictionary of Greek and Roman Biography and Mythology and his
  Dictionary of Greek and Roman Geography (Perseus, archive.org); the 1911 Encyclopaedia Britannica
  on Wikisource; the Digital Prosopography of the Roman Republic (romanrepublic.ac.uk: offices and
  years for every magistrate); Livius.org (SECONDARY, cites its sources).
- Older scholarship in full view on archive.org (cite the `_djvu.txt` URL; class ACADEMIC):
  T. Rice Holmes, The Roman Republic and the Founder of the Empire vol. 3 (1923); Mommsen's History
  of Rome book 5; W. E. Heitland, The Roman Republic vol. 3; George Long, The Decline of the Roman
  Republic vol. 5; Warde Fowler's Julius Caesar; Tyrrell and Purser's Correspondence of Cicero;
  Napoleon III and Stoffel on Caesar; Froude. Open-access modern work: Histos, university
  repositories, open journals and theses (check it is the full text and free).
- Places: ToposText and OpenStreetMap for coordinates. Pleiades blocks scripts: give its id as a note
  only. Do not call Nominatim more than a few times; prefer coordinates printed on ToposText pages.

## Not allowed
Paywalled journals (JSTOR without open access, Cambridge or Oxford articles behind a wall);
archive.org items marked "Borrow"; Google Books previews; AI-generated sites and sites that cite
nothing; Wikipedia as a citation (read its references and cite the free underlying text); uploaded
scans of in-copyright books. Never suggest a book that must be bought. Popular retellings of the
Rubicon are full of invention (dates, speeches, numbers): trust nothing you cannot trace to an
ancient passage or a named scholar.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60 words
  each. A quote you did not see on the page is worse than no quote. For the exact words use, from
  the repo: `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around the
  phrase; cached and shared with the other agents, PDFs with a text layer included; add `-o file`
  to keep the whole text). WebFetch and WebSearch are for finding and skimming; WebFetch
  paraphrases, so never copy a quote from its summary. Do not use curl.
- ONE falsifiable statement per claim, one sentence (two at most). Split compound paragraphs. Word
  each claim no more strongly than its quote ("about 5,000" stays "about 5,000"), and check the
  claim text against the quote before you write it down.
- Always attribute: every ancient statement is "X says" or "X writes" (Caesar wrote as a party to
  the quarrel; Plutarch, Suetonius, Appian and Dio wrote 150 to 250 years later). Where the sources
  differ, give each as its own claim. A modern scholar's view is "Holmes (1923) argues".
- Date everything: say in the claim what day or period the fact holds for, and say so when the
  source gives no date. Roman-calendar dates are as the sources give them.
- For people who may serve as advisors, and the two commanders: office on the date, whether present,
  birth year and birthplace, each with a quote. Real people only.
- Bring back what can be shown: for a force that moved, its start, the places it passed and where it
  stood; for a letter, order or piece of news, who sent it, from where, and where and when it was
  received; for weather and season, the kind, time and places named; lists (forces, terms of a
  decree, offers, commands handed out) item by item in the source's words.
- Separate what the side BELIEVED at its decision moment (timeframe AT_THE_TIME) from what was known
  only afterwards or only to the other side (HINDSIGHT). Beliefs that turned out wrong are valuable.
- For positions give the place the source names; add lat/lon only from ToposText or OpenStreetMap,
  with the id in the evidence locator, and check the hit is the town itself.
- Never work around a site that blocks automated fetches (no browser user agents, no
  web.archive.org copy of a bot-walled page).
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 18 to 28 tight claims and 4 to 9 sources. Depth beats breadth.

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
