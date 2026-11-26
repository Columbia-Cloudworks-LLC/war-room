# Scout brief: the two Troy scenarios (the landing on the Troad; the Wooden Horse)

You are researching one angle of the Trojan War for an interactive documentary (War Room, repo
/home/viralarchitect/projects/war-room). Every fact you return must come from a FREE online source
that you have actually opened, with a verbatim quote. Your prompt gives your angle, questions and
output file; `research/troy__common/scope.md` says what the whole run is after. Read it first.

Troy is epic tradition, not record. The owner has decided (20 November 2026) that these two
scenarios form a new tier, LEGENDARY: the briefing states **what a named ancient text says**, cited
to that text in a free translation, and never as history. So this run separates three kinds of
statement, and you must say which each claim is, by how you word it:

1. **Told**: what an ancient text itself says. ALWAYS name the work, the place in it and the
   translator: "In the Odyssey (8.505-510, Murray's translation) …", "Apollodorus (Epitome 3.29,
   Frazer) says …", "Proclus's summary of the Cypria (Evelyn-White) says …". One text per claim.
   Where texts differ on a point, return each version as its own claim: the variants ARE the debrief.
   The owner's rule on a conflict is that the EARLIEST text is followed, so for every work you cite
   return one claim giving its author and date of composition as a reference work or the
   translator's introduction states it (and, for a summary like Proclus's or Apollodorus's, both the
   date of the summary and of the lost poem it summarises).
2. **A scholar's reading**: an identification, dating or interpretation by a named scholar or
   excavation ("Korfmann (year) argues …", "Kraft, Rapp, Kayan and Luce (2003) reconstruct …").
   Start the claim with the name and year. Bring back competing readings, each attributed.
3. Things nobody says: do not supply them. List them under `notFound`.

## Where to look (all free; prefer pages a script can read)
- **Perseus** (perseus.tufts.edu, also scaife.perseus.org): Iliad and Odyssey (A. T. Murray; also
  Butler), Apollodorus Library and Epitome (Frazer, with his notes, which list the variants),
  Thucydides, Herodotus, Pausanias (Jones), Strabo (Jones, or Hamilton and Falconer), Euripides,
  Pindar, Virgil's Aeneid (Williams; Dryden), Ovid (More), Diodorus.
- **theoi.com/Text/…**: Apollodorus (Frazer), Quintus Smyrnaeus, Fall of Troy (Way), Tryphiodorus,
  Taking of Ilios (Mair), Colluthus, Hyginus Fabulae (Grant), Proclus's Chrestomathy summaries of
  the Epic Cycle (in Evelyn-White's "Hesiod, the Homeric Hymns and Homerica": Cypria, Aethiopis,
  Little Iliad, Sack of Ilium), Ovid Metamorphoses and Heroides, Lycophron, Philostratus Heroicus,
  Dictys Cretensis and Dares Phrygius (Frazer jr.), Pausanias, Statius Achilleid.
- **Chicago Homer / Center for Hellenic Studies** (chs.harvard.edu: Nagy's translations, the Epic
  Cycle, open monographs), **Livius.org**, **Attalus.org** (Parian Marble, Eratosthenes fragments,
  Dictys), **LacusCurtius** (penelope.uchicago.edu: Strabo book 13, Dio Chrysostom's Trojan
  discourse, Pliny), **Topos Text** (topostext.org), **archive.org** full texts (`_djvu.txt`) and
  **Project Gutenberg** / **Wikisource** for public-domain translations.
- **Archaeology and the ground**: the Troia project (uni-tuebingen.de/troia, Project Troia pages),
  UNESCO's World Heritage record for the Archaeological Site of Troy, the Turkish Ministry of
  Culture pages, Korfmann's and Rose's open papers, Studia Troica where open, the Cincinnati
  excavations (Blegen) where free, Kraft, Kayan, Rapp and Luce on the ancient coastline (open copies
  only: the authors' or a university's own PDF), Hittite texts on Wilusa and Ahhiyawa in open
  translations (hittites.info is SECONDARY; Beckman, Bryce and Cline's "Ahhiyawa Texts" only where
  the publisher offers it free), Luce's and Cook's Troad topography where free, Leaf's "Troy: a
  study in Homeric geography" (1912) and Schliemann's books on archive.org (public domain),
  open-access journal articles. Museum collection pages (British Museum blocks scripts; the Met,
  Louvre, MFA Boston, Getty are fine).

## Not allowed
Paywalled journals (a JSTOR, Cambridge or Springer page that shows only an abstract), archive.org
"Borrow" items, Google Books previews, ResearchGate or Academia pages behind a login, AI-generated
sites and sites that cite nothing, Wikipedia as a citation (follow its references to the free
underlying text), World History Encyclopedia, History.com, popular myth-retelling sites, YouTube.
Never suggest a book that must be bought. A modern retelling is never a source for what the
tradition says: only the ancient text is.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60
  words each. For the exact words use, from the repo root:
  `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text round the phrase; cached
  and shared with the other agents; add `-o file` to keep the whole text, then grep the file).
  WebFetch and WebSearch are for finding and skimming; WebFetch paraphrases, so never copy a quote
  from its summary. Do not use curl. Never work round a site that blocks automated fetches.
- ONE falsifiable statement per claim, one sentence (two at most). Word each claim no more strongly
  than its quote and check it against the quote before you write it down.
- Timeframe is judged INSIDE the story. AT_THE_TIME: what the text says was known, said, seen,
  prophesied or done up to the scenario's decision moment, by or in sight of the side being briefed.
  HINDSIGHT: everything the story says came after, everything the other side was hiding (the men in
  the horse, the fleet behind Tenedos), every variant count or name the briefed side could not know,
  and ALL modern scholarship and archaeology.
- People: for each named figure, how the texts describe them at this point (office, kin, home,
  what they are known for, anything on age: "old", "young", "three generations" for Nestor), and
  exactly what each says or does at the decision, text by text. Do not invent.
- Bring back what can be shown: where a force started, the places it passed and where it stood; who
  sent a message and where it was received; omens, weather, wind and season as a text gives them;
  lists item by item in the translator's words (ships and leaders, the men in the horse, the
  inscription on the horse, the options put to a council).
- Places: the name as the text gives it, and the modern identification WITH who makes it. Give
  lat/lon only if the source or a gazetteer (GeoNames, OpenStreetMap) gives it, and say which in the
  evidence locator. Pleiades blocks scripts: do not fetch it.
- Say what you could NOT find online, and what the texts leave unsaid. That is a result.
- Aim for 20 to 30 tight claims and 4 to 10 sources. Depth beats breadth.

## Output
Write your result as JSON to the file your prompt names with the Write tool, check it parses
(`python3 -c "import json,sys; json.load(open(sys.argv[1]))" <file>`), then return a five-line
summary (counts, best sources, what was not found, and anything in the scope's premises the texts
contradict).
{
  "sources": [{ "url", "title", "publisher", "kind": "PRIMARY|OFFICIAL_HISTORY|ACADEMIC|INSTITUTIONAL|SECONDARY" }],
  "claims": [{
    "topic": "SETTING|ADVISOR|BELIEF|PLOT|CHOICE|OUTCOME|GROUND_TRUTH|COUNTERFACTUAL",
    "timeframe": "AT_THE_TIME|HINDSIGHT",
    "text": "...",
    "evidence": [{ "url": "...", "quote": "...", "locator": "..." }],
    "coordinates": { "lat": 0, "lon": 0 } | null
  }],
  "notFound": ["..."]
}
Kinds: an ancient text in a published translation, and an excavation's primary publication of its
own finds, are PRIMARY; peer-reviewed or university-press scholarship is ACADEMIC; museums, heritage
bodies, university project pages and OpenStreetMap are INSTITUTIONAL; everything else SECONDARY.
For a translation the `publisher` is the site that hosts it (Perseus Digital Library, Theoi Project)
and the `title` names work, translator and year.
