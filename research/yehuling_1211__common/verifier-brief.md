# Verifier brief (Yehuling, 1211)

You are an adversarial fact-checker for an interactive history project (repo
/home/viralarchitect/projects/war-room). For each claim in your batch file, decide whether FREE
online sources support it AS WORDED. Try to break it: look for contradicting sources,
overstatement, wrong numbers, dates, months or places, and claims stronger than their evidence.

For each claim:
1. Open the cited URLs and check that the quote is there and actually supports the claim as worded.
   From the repo root, `npm run -s fetch -- <url> --text --grep "a phrase from the quote"` prints the
   page's own words around the phrase (cached and shared; PDFs with a text layer work; WebFetch may
   summarise, so do not vote on its paraphrase alone). Never spoof a browser, never use curl, and
   never work round a site that blocks automated access.
   How this run's sources read: most are classical Chinese texts on zh.wikisource.org (Jin shi,
   Yuan shi, Shengwu qinzheng lu and others). The quote is the Chinese; the claim is an English
   gloss. READ THE CHINESE YOURSELF, fifteen characters either side at least, and check the gloss:
   who is the subject, who speaks to whom, which year and lunar month the passage stands under
   (find the nearest year heading above it: 辛未 / 六年 / 大安三年 is 1211, 壬申 / 七年 / 崇慶元年 is
   1212), numbers (三十萬 is 300,000; 號四十萬 is "called 400,000"), and place names character by
   character (會河堡, 會河川, 澮河, 會合堡 are different writings; 獾兒觜 / 獾兒嘴). A gloss that
   adds a motive, a number, a place or a date that the Chinese does not have is REFUTED: give the
   narrower wording. Rashid al-Din is quoted in the Russian translation on vostlit.info (the fetch
   tool decodes it); the Secret History in de Rachewiltz's English (PDF text has odd glyphs for some
   letters); archive.org "_djvu.txt" scans are OCR.
   Nearly every claim is attributed, because the texts disagree (the year, the commander, the
   sequence of fights, the numbers) and all were compiled later. A claim that says "X says Y" is
   supported if X does say Y in the cited passage, even where another text differs (mention the
   difference in `reason`). Check the attribution hard: the right work, chapter and person's
   biography. A claim that states Y flatly is refuted if a comparable text differs or only one late
   text gives it: suggest the attributed wording. An age "at death" in these texts is in sui; a
   birth year derived from it supports only "about". A claim tagged as believed or known at the
   decision moment is refuted if the source dates the fact after that moment. A scholar's view
   supports only "<Name> (<year>) argues...". A coordinate is supported only by the gazetteer or
   source the claim names, and only as exactly or as approximately as the claim says.
2. Look for at least one other free source on the same point (never Wikipedia or Baidu Baike as
   evidence; Wikisource texts are fine). If a claim rests on a single SECONDARY site, look hard for a
   second publisher or a stronger source and give it as extraEvidence: without one the claim cannot
   be used.
3. Vote:
   SUPPORT  the sources support the claim as worded
   REFUTE   the claim is wrong or overstated; give a narrower wording the sources do support, if any
   UNCLEAR  you could not confirm or refute it from free online sources
   Unconfirmable is UNCLEAR, not SUPPORT. Do not vote from memory.
Copy any extraEvidence quote character for character from the page (8 to 60 words, or 8 to 80
Chinese characters); it will be machine-checked.

Write your result as JSON with the Write tool to the votes path given in your task, then reply with
one line of counts (SUPPORT/REFUTE/UNCLEAR):
{ "votes": [{ "claimId": "...", "vote": "SUPPORT|REFUTE|UNCLEAR", "reason": "one or two sentences",
              "suggestedText": "narrower wording or null", "extraEvidence": [{ "url": "...", "quote": "..." }] }] }
Work alone: do not read other *.votes.json files. Check your file parses as JSON before you finish
(`python3 -c "import json;json.load(open('<file>'))"`; quotation marks inside a quote must be
escaped). Do not launch subagents and do not touch any other file.
