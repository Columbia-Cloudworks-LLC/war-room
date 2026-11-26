# Scout brief: the Battle of Yehuling, 1211 (Mongols against the Jurchen Jin)

You are researching one angle of a historical decision for an interactive documentary (War Room, repo
/home/viralarchitect/projects/war-room). Every fact you return must come from a FREE online source
that you have actually opened, with a verbatim quote. Your prompt gives your side, angle and output
file; your questions are your section of research/yehuling_1211__common/scout-tasks.md. The two
scope files say what the whole run is after: research/yehuling_1211__mongol/scope.md and
research/yehuling_1211__jin/scope.md. What they call premises are leads to test, not evidence.

## Where to look (in order of preference)
- The Chinese histories in the original, on zh.wikisource.org (clean text; a Wikisource page of a
  published text is citable, kind PRIMARY, publisher "Wikisource (text of <work>)") or ctext.org.
  Quote the Chinese characters exactly as the page has them (traditional or simplified, whichever the
  page uses; one run of text without the page's punctuation changed) and give your own plain
  English gloss in the claim text, attributed: "The Jin shi (biography of Chengyu) says ...".
  - 金史 (Jin shi): 卷13 衛紹王本紀; 卷93 (獨吉思忠, 承裕 biographies); 卷132 (紇石烈執中/胡沙虎);
    卷99 (徒單鎰); 卷24 地理志 for the prefectures; 卷44 兵志.
  - 元史 (Yuan shi): 卷1 太祖本紀; 卷119 木華黎; 卷150 石抹明安; 卷120 察罕, 札八兒火者;
    卷118 阿剌兀思剔吉忽里; 卷121 速不台; 卷149 (耶律留哥, 郭寶玉, 劉伯林).
  - 聖武親征錄 (Shengwu qinzheng lu); 元朝秘史 (Secret History, sections 247 to 253);
    蒙韃備錄, 黑韃事略; 大金國志; 建炎以來朝野雜記 乙集 卷19 (韃靼款塞); 續資治通鑑;
    新元史 and 蒙兀兒史記 (late compilations: attribute them and say they are 20th-century).
- Translations and older scholarship free online:
  - The Secret History of the Mongols, Igor de Rachewiltz's translation (open access, Western
    Washington University: cedar.wwu.edu/cedarbooks/4), and Cleaves or Kahn if in full view.
  - Rashid al-Din's Compendium of Chronicles: the Russian translation (Сборник летописей, 1952) at
    vostlit.info; quote the Russian and gloss it. Juvaini (Boyle) if in full view on archive.org.
  - On archive.org (cite the full-text `_djvu.txt` URL so the quote can be machine-checked; class
    ACADEMIC): Howorth, History of the Mongols part 1 (1876); d'Ohsson, Histoire des Mongols vol. 1;
    Bretschneider, Mediaeval Researches; Douglas, Life of Jenghiz Khan (1877, from the Chinese);
    Gaubil, Histoire de Gentchiscan; de Mailla, Histoire générale de la Chine vol. 9; Curtin; Harold
    Lamb is a novelist, not a source. H. Desmond Martin (1943, 1950) only if a full free copy exists.
  - Open-access modern work: university repositories, open journals and theses (check it is the full
    text and free), Chinese archaeology reports and local-history articles on the Jin frontier wall
    (金界壕), Wushabao (烏沙堡), Yehuling (野狐嶺), Huan'erzui (獾兒嘴), Huihebao (澮河堡 / 會河堡).
- Places: OpenStreetMap for coordinates of modern towns and passes (give the element id). Do not call
  Nominatim more than a few times.

## Not allowed
Paywalled journals and books (JSTOR without open access, Cambridge and Brill behind a wall, the
Cambridge History of China); archive.org items marked "Borrow"; Google Books previews; AI-generated
sites and sites that cite nothing; Baidu Baike, Wikipedia and its sister encyclopedias as a citation
(read their references and cite the free underlying text; Wikisource texts ARE allowed); uploaded
scans of in-copyright books. Never suggest a book that must be bought. Popular retellings of this
battle are full of unsourced numbers, speeches and tactics: trust nothing you cannot trace to a
named text or a named scholar.

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60
  words each (for Chinese, 8 to 80 characters). A quote you did not see on the page is worse than no
  quote. For the exact words use, from the repo:
  `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around the phrase;
  cached and shared with the other agents; add `-o file` to keep the whole text). WebFetch and
  WebSearch are for finding and skimming; WebFetch paraphrases, so never copy a quote from its
  summary. Do not use curl.
- ONE falsifiable statement per claim, one sentence (two at most). Split compound paragraphs. Word
  each claim no more strongly than its quote, and check the claim text against the quote first.
- Always attribute: "The Yuan shi annals say", "The Jin shi biography of Chengyu says", "The Shengwu
  qinzheng lu says", "Rashid al-Din says", "Howorth (1876) writes". Where the sources differ (names,
  places, numbers, who commanded), give each as its own claim. Say in the claim when the source was
  compiled if it is late (Yuan shi 1370, Jin shi 1344).
- Date everything as the source dates it (reign year and lunar month, e.g. "eighth month of 1211"),
  and say so when the source gives no date. Give a Julian equivalent only from a source.
- Numbers: quote them exactly and attribute them; never round or reconcile.
- For people who may serve as advisors, and the commanders: office on the date, whether present,
  birth year (or age at a dated death) and birthplace or people, each with a quote. Real people only.
- Bring back what can be shown: for a force that moved, its start, the places it passed and where it
  stood; for an envoy, order or report, who sent it, from where, and where and when it was received;
  for weather and season, the kind, time and places named; lists item by item in the source's words.
- Separate what the side BELIEVED at its decision moment (timeframe AT_THE_TIME) from what was known
  only afterwards or only to the other side (HINDSIGHT). Beliefs that turned out wrong are valuable.
  For a shared scout, say in the claim text what date the fact holds for.
- For positions give the place the source names (characters and pinyin); add lat/lon only from
  OpenStreetMap or a named scholarly identification, with the id or citation in the locator.
- Never work around a site that blocks automated fetches.
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 18 to 28 tight claims and 4 to 9 sources. Depth beats breadth.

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
    "text": "...",
    "evidence": [{ "url": "...", "quote": "...", "locator": "..." }],
    "coordinates": { "lat": 0, "lon": 0 } | null
  }],
  "notFound": ["questions or details you searched for but could not source online"]
}
