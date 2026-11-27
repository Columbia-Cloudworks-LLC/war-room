# Scout brief: the atomic bombings of Hiroshima and Nagasaki, July to August 1945

You are researching one angle of a historical decision for an interactive documentary (War Room, repo
/home/viralarchitect/projects/war-room). Every fact you return must come from a FREE online source
that you have actually opened, with a verbatim quote. Your prompt gives your angle and output file;
your questions are your section of research/atomic_bombings_1945__common/scout-tasks.md. Two
briefings are built from one shared set of scout files: (A) President Truman at Potsdam, 24 to 25
July 1945, as the order to use the bomb goes out; (B) Major Sweeney in the B-29 Bockscar over
Kokura, about 10:45 Japanese time on 9 August 1945, primary target covered and fuel short. The scope
files (research/hiroshima_1945__american/scope.md, research/nagasaki_1945__american/scope.md) say
what each is after. What they call premises are leads to test, not evidence. After the order the
documentary tells what happened minute by minute in four places (the strike aircraft, the city,
Tokyo, Allied command), so exact clock times with their time zone, and who learned what when, are
what we most need.

## Where to look (in order of preference)
- Documents of the time (kind PRIMARY; attribute and date each: "Truman's diary for 25 July 1945
  says", "the Target Committee's minutes of 10 to 11 May say"):
  - The National Security Archive's briefing book "The Atomic Bomb and the End of World War II"
    (nsarchive.gwu.edu, EBB 162 and its later editions): Stimson's diary, the Interim Committee and
    Target Committee minutes, Groves's memoranda, the Handy order, MAGIC summaries, Truman's diary,
    Wallace's diary, Japanese documents in translation. The PDFs are scans: where a transcription
    exists elsewhere, cite the transcription so the quote can be machine-checked.
  - The Truman Library (trumanlibrary.gov): Truman's Potsdam diary and letters, the "Decision to
    Drop the Atomic Bomb" collection, the 18 June 1945 White House meeting minutes, the press
    statement of 6 August, oral histories.
  - Foreign Relations of the United States, Conference of Berlin (Potsdam) 1945, both volumes
    (history.state.gov: HTML, checks by machine); FRUS 1945 vol. VI.
  - The Manhattan Engineer District, "The Atomic Bombings of Hiroshima and Nagasaki" (1946), with
    Father Siemes's eyewitness account: Avalon Project (avalon.law.yale.edu) and Project Gutenberg
    mirror aleph.pglaf.org. The United States Strategic Bombing Survey, "The Effects of Atomic Bombs
    on Hiroshima and Nagasaki" (1946) and "Japan's Struggle to End the War": HyperWar
    (ibiblio.org/hyperwar), Truman Library, archive.org `_djvu.txt`.
  - The Manhattan District History (osti.gov/opennet), Book VIII; the 509th Composite Group's
    records; Parsons's log; the strike messages; Ashworth's and Farrell's reports; Groves's
    memoranda to Marshall. atomicarchive.com and ahf.nuclearmuseum.org transcribe many documents
    (kind INSTITUTIONAL or SECONDARY; say which document the page transcribes).
  - Participants' own later words (PRIMARY only as their own later testimony: "Ashworth said in
    19xx"): the Atomic Heritage Foundation's "Voices of the Manhattan Project"
    (ahf.nuclearmuseum.org/voices: Ashworth, Beahan, Sweeney, Tibbets, Van Kirk, Beser, Olivi and
    others), oral histories at the Truman Library, the Air Force Historical Research Agency, the
    Naval Institute where free.
- Official histories (OFFICIAL_HISTORY): Craven and Cate, The Army Air Forces in World War II,
  vol. 5, on HyperWar; Hewlett and Anderson, The New World (energy.gov / osti.gov PDF); Vincent
  Jones, Manhattan: The Army and the Atomic Bomb (CMH; history.army.mil refuses automated fetches,
  so look for another free copy); the Department of Energy's Manhattan Project history pages
  (osti.gov/opennet/manhattan-project-history: INSTITUTIONAL).
- Japanese side (give the Japanese where you quote Japanese, with your English gloss): the
  Hiroshima Peace Memorial Museum (hpmmuseum.jp), the Nagasaki Atomic Bomb Museum and the two
  cities' own pages and published records; the Radiation Effects Research Foundation (rerf.or.jp);
  the National Diet Library's "Birth of the Constitution" documents (ndl.go.jp); "Hiroshima and
  Nagasaki: The Physical, Medical, and Social Effects" only if in free full view; the Japanese
  monographs and the Statements of Japanese Officials on archive.org; NHK and Chugoku Shimbun's
  Hiroshima Peace Media Center (hiroshimapeacemedia.jp: INSTITUTIONAL/SECONDARY, well sourced).
- Open scholarship (ACADEMIC): free full-text papers only (PMC, J-STAGE, university repositories,
  the Air University's and Naval War College's own free publications). Alex Wellerstein's Restricted
  Data blog (blog.nuclearsecrecy.com) is a historian's blog: SECONDARY, attributed by name, and
  valuable for what the documents do NOT show.
- Places: OpenStreetMap for coordinates of mapped features (give the element id). Do not call
  Nominatim more than a few times.
- Read the "Access notes" section of .claude/skills/research-battle/references/sources.md before
  you start: it lists hosts that refuse automated fetches.

## Not allowed
Paywalled journals and books; archive.org items marked "Borrow"; Google Books previews; AI-generated
sites and sites that cite nothing; Wikipedia as a citation (read its references and cite the free
underlying text; Wikisource transcriptions of documents ARE allowed); uploaded scans of in-copyright
books (Rhodes, Frank, Hasegawa, Bernstein's books, Sweeney's War's End, Tibbets's memoirs, Hersey's
Hiroshima, Hachiya's diary, Nagai's Bells of Nagasaki unless a rights-holder offers it free). Never
suggest a book that must be bought. This story is retold everywhere with confident detail that no
document gives (what Truman "decided", exact words in the aircraft, round casualty figures, motives
about the Soviet Union): trust nothing you cannot trace to a named document, a named participant's
own account or a named scholar's free paper. Where a famous detail is NOT in the record, or the
participants contradict each other, say so: that is among the most useful things you can bring back.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60
  words each. A quote you did not see on the page is worse than no quote. For the exact words use,
  from the repo: `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around
  the phrase; cached and shared with the other agents, PDFs with a text layer included; add
  `-o file` to keep a whole text: save a long one once to
  research/atomic_bombings_1945__common/texts/ under a clear name and say so in your summary).
  WebFetch and WebSearch are for finding and skimming; WebFetch paraphrases, so never copy a quote
  from its summary. Do not use curl. Never work around a site that blocks automated fetches.
- ONE falsifiable statement per claim, one sentence (two at most). Word each claim no more strongly
  than its quote, and check the claim text against the quote first.
- Always attribute and date. Where accounts differ (Sweeney against Ashworth against Beahan; Truman's
  diary against his memoirs; American against Japanese counts), give each as its own claim. A later
  author's judgement is "Bernstein argues", "the Strategic Bombing Survey concluded in 1946".
- Numbers exactly as the source gives them, with its unit (feet, miles, gallons, kilotons as the
  source says). Never convert, round or reconcile inside a claim. Deaths and injuries: always whose
  estimate, as of what date, and for what period ("by the end of 1945").
- Clock times: give the time as the source prints it AND say which clock it is (Japanese time,
  Tinian time, which was one hour ahead of Japan, Washington Eastern War Time, Potsdam, ship's time,
  GMT). If the source does not say which clock, say that.
- `knownOn`: for every claim give the ISO date (with the hour, Japanese time, as
  "1945-08-09T10:30", for anything on 6 or 9 August) on which the American side knew or believed
  the fact: for a document, the date it was written or read; for something the Bockscar crew saw,
  when they saw it. Give null for what Americans learned only after 9 August 1945 at noon, or never
  at the time (what happened on the ground in the two cities, in Tokyo's councils, every later
  survey, count and analysis, every memoir's reflection). `timeframe` is AT_THE_TIME when knownOn
  is a date, HINDSIGHT when it is null. Also say in the claim WHO knew it (the President, Stimson,
  Groves in Washington, the crew): a fact Washington had is not thereby a fact the crew had.
  Beliefs that turned out wrong are valuable.
- For people who may serve as advisors, and for Truman and Sweeney: rank and appointment on the
  date, where they were at the moment, birth date and birthplace, where raised, each with a quote.
- Bring back what can be shown on a map and in a ledger: for each aircraft its start, the places it
  passed with times, and where it ended; for each message, who sent it, from where, where and when
  it was received and its wording; weather as reported (kind, cloud in tenths, time, place);
  lists (target lists, crew lists, the order's paragraphs, fuel figures, damage radii) item by item
  in the source's words.
- For positions give the place the source names; add lat/lon from OpenStreetMap only for a mapped
  feature, with the element id in the locator.
- What the bomb did to people is said in the plain words of the source. Do not soften and do not
  embroider. For a survivor's or official's testimony give who, where they were, and the date the
  account was given.
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 30 to 45 tight claims and 5 to 10 sources. Depth beats breadth.

## Output
Write JSON to research/atomic_bombings_1945__common/scouts/<your file> with the Write tool (check it
parses: `python3 -c "import json;json.load(open('<file>'))"`), then return a ten-line summary (not
the JSON): what you found, what overturns a premise, what you could not find.
{
  "sources": [{ "url", "title", "publisher", "kind": "PRIMARY|OFFICIAL_HISTORY|ACADEMIC|INSTITUTIONAL|SECONDARY" }],
  "claims": [{
    "topic": "SETTING|ADVISOR|BELIEF|PLOT|CHOICE|OUTCOME|GROUND_TRUTH|COUNTERFACTUAL",
    "timeframe": "AT_THE_TIME|HINDSIGHT",
    "knownOn": "1945-07-25" | "1945-08-09T10:30" | null,
    "text": "...",
    "evidence": [{ "url": "...", "quote": "...", "locator": "..." }],
    "coordinates": { "lat": 0, "lon": 0 } | null
  }],
  "notFound": ["questions or details you searched for but could not source online"]
}
Keep scratch files in research/atomic_bombings_1945__common/scratch/<your angle>/, nowhere else. Do
not launch subagents. Do not touch any other file in the repository.
