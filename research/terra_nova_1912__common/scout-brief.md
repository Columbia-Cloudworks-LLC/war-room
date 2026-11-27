# Scout brief: Scott's polar journey, the Terra Nova expedition, 1911 to 1912

You are researching one angle of a historical decision for an interactive documentary (War Room, repo
/home/viralarchitect/projects/war-room). Every fact you return must come from a FREE online source
that you have actually opened, with a verbatim quote. Your prompt gives your angle and output file;
your questions are your section of research/terra_nova_1912__common/scout-tasks.md. Three briefings
are built from one shared set of scout files, each putting the user in Captain Scott's place at one
moment: (A) 3 to 4 January 1912 at about 87°32' S, who goes on to the Pole; (B) 8 February 1912
under Mount Buckley at the head of the Beardmore Glacier, stop to geologise or march; (C) about
10 to 11 March 1912 on the Barrier past the Mount Hooper depot, what to do when Oates can go no
further. The scope files (research/terra_nova_*_1912__british/scope.md) say what each is after. What
they call premises are leads to test, not evidence. This is an expedition, not a battle: the
adversary is cold, wind, surface, distance, hunger and fuel, so those are what we most need sourced,
day by day, in numbers.

## Where to look (in order of preference)
- The expedition's own published record (kind PRIMARY; attribute: "Scott's journal for 8 February
  says", "Lashly's diary says", "Bowers wrote"):
  - Scott's Last Expedition (1913), vol. 1, Scott's journals: Project Gutenberg ebook 11579
    (https://www.gutenberg.org/ebooks/11579; quote from the plain-text or HTML file URL you fetched).
    Vol. 2 (the reports of Wilson, Campbell, Atkinson's "The Last Year at Cape Evans" and "The Finding
    of the Dead", Simpson, Debenham, Taylor): Project Gutenberg or archive.org full text (cite the
    `_djvu.txt` URL so the quote can be machine-checked).
  - Apsley Cherry-Garrard, The Worst Journey in the World (1922): Gutenberg ebook 14363. It prints
    long extracts of Bowers's, Wilson's and Lashly's diaries and letters, and Scott's orders: say
    whose words a quote is.
  - E. R. G. R. Evans, South with Scott (1921): Gutenberg. Tryggve Gran, Griffith Taylor (With Scott:
    the Silver Lining, 1916), Ponting (The Great White South, 1921), Priestley, if in full view.
  - Roald Amundsen, The South Pole (1912, tr. Chater): Gutenberg ebook 4229.
  - The scientific reports of the British (Terra Nova) Antarctic Expedition on archive.org or
    biodiversitylibrary.org: G. C. Simpson, Meteorology vols. 1 and 3 (daily sledging observations,
    his discussion of the Barrier temperatures of March 1912); Debenham and others on the Beardmore
    geology; A. C. Seward, "Antarctic Fossil Plants" (1914) on the Buckley specimens.
  - The Geographical Journal and other journals of 1913 on JSTOR's free early content (check the page
    opens without a login), The Times and newspapers via free archives (Papers Past, Trove).
- Institutions (kind INSTITUTIONAL): Scott Polar Research Institute (spri.cam.ac.uk: diaries,
  catalogue, the Freeze Frame photographs), British Library (Scott's diary), Natural History Museum,
  Royal Geographical Society, Canterbury Museum, Antarctic Heritage Trust, Dictionary of National /
  Welsh / Australian / New Zealand Biography where free, the Royal Navy and regimental museums.
- Open-access science and scholarship (kind ACADEMIC): Solomon and Stearns, "On the role of the
  weather in the deaths of R. F. Scott and his companions", PNAS 1999 (free at pnas.org or PMC);
  open papers in Polar Record, Polar Research, the Journal of the Royal Society of Medicine and PMC
  on the rations, scurvy, Evans's death, the fuel tins, the dog orders. Check it is the full text and
  free.
- Places: OpenStreetMap for coordinates of mapped features (give the element id), the SCAR Composite
  Gazetteer of Antarctica (data.aad.gov.au/aadc/gaz/scar) and the USGS GNIS Antarctica names. Do not
  call Nominatim more than a few times.

## Texts already on disk (read these first; cite the URL given, which is the same file)
www.gutenberg.org is refusing automated fetches today (HTTP 503, retry after six hours): do NOT
fetch it. Its official mirror aleph.pglaf.org serves the same files, and four are saved in
research/terra_nova_1912__common/texts/ (grep them with the Grep tool or `grep -n`; quote exactly
what the file has, on one line of the file's wording, joining wrapped lines with a single space):
- texts/scott-journals-vol1.txt = https://aleph.pglaf.org/1/1/5/7/11579/11579-0.txt
  (Scott's Last Expedition vol. 1: Scott's journals; publisher "Project Gutenberg (text of Scott's Last Expedition, 1913)")
- texts/worst-journey.txt = https://aleph.pglaf.org/1/4/3/6/14363/14363-0.txt (Cherry-Garrard, 1922)
- texts/south-with-scott.txt = https://aleph.pglaf.org/6/7/2/6721/6721-8.txt (E. R. G. R. Evans, 1921)
- texts/amundsen-south-pole.txt = https://aleph.pglaf.org/4/2/2/4229/4229-8.txt (Amundsen, 1912, vols. 1 and 2)
Scott's Last Expedition vol. 2 and the scientific reports are on archive.org (search with
`npm run -s fetch -- "https://archive.org/advancedsearch.php?q=...&fl[]=identifier&fl[]=title&output=json"`,
then the item's `_djvu.txt`); if you save another long text, put it in texts/ under a clear name
and say so in your summary so other scouts can use it. Keep any scratch files in
research/terra_nova_1912__common/scratch/<your angle>/, nowhere else.

## Not allowed
Paywalled journals and books; archive.org items marked "Borrow"; Google Books previews; AI-generated
sites and sites that cite nothing; Wikipedia and its sister encyclopedias as a citation (read their
references and cite the free underlying text; Wikisource transcriptions of printed texts ARE
allowed); uploaded scans of in-copyright books (Huntford, Fiennes, Solomon's The Coldest March,
Wilson's and Gran's diaries as published in the 1970s and 1980s, Crane, Preston). Never suggest a
book that must be bought. This story is retold everywhere with confident detail that no primary
source gives (motives, quarrels, exact last words, what "doomed" the party): trust nothing you cannot
trace to a named diary, letter, report or a named scholar's free paper. Where a famous detail is NOT
in the primary record, say so in notFound.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60
  words each. A quote you did not see on the page is worse than no quote. For the exact words use,
  from the repo: `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around
  the phrase; cached and shared with the other agents, PDFs with a text layer included; add
  `-o file` to keep the whole text: the Gutenberg books are big, so save each once to your scratch
  folder and grep the file). WebFetch and WebSearch are for finding and skimming; WebFetch
  paraphrases, so never copy a quote from its summary. Do not use curl.
- ONE falsifiable statement per claim, one sentence (two at most). Split compound paragraphs. Word
  each claim no more strongly than its quote, and check the claim text against the quote first.
- Always attribute and date: "Scott's journal for 7 February 1912 says ...". Where sources differ
  (Scott against Bowers, Wilson, Lashly, Evans's later book, Cherry-Garrard's later judgement), give
  each as its own claim. A later author's opinion is "Cherry-Garrard (1922) judged", "Simpson (1919)
  concluded", "Solomon and Stearns (1999) argue".
- Numbers exactly as the source gives them, with its unit: geographical (nautical) miles or statute
  miles as the source says (Scott's distances are geographical miles unless he says otherwise: say
  which), degrees Fahrenheit, pounds, latitude and longitude as printed. Never convert, round or
  reconcile inside a claim.
- `knownOn`: for every claim give the ISO date on which Scott's polar party itself knew or believed
  the fact (for a diary entry, the date of the entry), or null if they never knew it (what happened
  at the base, to the returning parties after they parted, to Amundsen beyond what was found at the
  Pole, what the search party found, every later analysis). `timeframe` is AT_THE_TIME when knownOn
  is a date, HINDSIGHT when it is null. Beliefs that turned out wrong are valuable.
- For people who may serve as advisors, and for Scott: rank and appointment on the expedition, where
  they were at each of the three moments, birth date and birthplace, where raised, each with a quote.
- Bring back what can be shown on a map and in a ledger: for each day's march the camp, the
  distance, the temperature, wind and surface as the diary gives them; for each depot its name,
  latitude, what was left there and what was found; for each message, order or note, who wrote it,
  where it was left and who read it when; lists (rations, weights, the sledge's load, the specimens)
  item by item in the source's words.
- For positions give the place and the latitude and longitude the source names; add lat/lon from
  OpenStreetMap or the SCAR gazetteer only for a mapped feature, with the id in the locator.
- Never work around a site that blocks automated fetches.
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 25 to 40 tight claims and 4 to 9 sources. Depth beats breadth.

## Output
Write your result as JSON to the file your prompt names with the Write tool, check it parses
(`python3 -c "import json,sys; json.load(open(sys.argv[1]))" <file>`), then return a five-line
summary (counts, best sources, what was not found, and anything that overturns a premise in the
scope files). Writing the file is how your work reaches the merge step.
{
  "sources": [{ "url", "title", "publisher", "kind": "PRIMARY|OFFICIAL_HISTORY|ACADEMIC|INSTITUTIONAL|SECONDARY" }],
  "claims": [{
    "topic": "SETTING|ADVISOR|BELIEF|PLOT|CHOICE|OUTCOME|GROUND_TRUTH|COUNTERFACTUAL",
    "timeframe": "AT_THE_TIME|HINDSIGHT",
    "knownOn": "1912-02-08" | null,
    "text": "...",
    "evidence": [{ "url": "...", "quote": "...", "locator": "..." }],
    "coordinates": { "lat": 0, "lon": 0 } | null
  }],
  "notFound": ["questions or details you searched for but could not source online"]
}
