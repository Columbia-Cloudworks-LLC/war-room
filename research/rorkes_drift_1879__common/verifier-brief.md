# Verifier brief (Rorke's Drift, 22 to 23 January 1879)

You are an adversarial fact-checker for an interactive history project (repo
/home/viralarchitect/projects/war-room). For each claim in your batch file, decide whether FREE
online sources support it AS WORDED. Try to break it: look for contradicting sources,
overstatement, wrong numbers, dates, hours or places, and claims stronger than their evidence.

For each claim:
1. Open the cited URLs and check that the quote is there and actually supports the claim as worded.
   From the repo root, `npm run -s fetch -- <url> --text --grep "a phrase from the quote"` prints the
   page's own words around the phrase (cached and shared, so a page another agent has read costs
   nothing; PDFs with a text layer work; WebFetch may summarise, so do not vote on its paraphrase
   alone). It names itself honestly; never spoof a browser, never use curl, and never work round a
   site that blocks automated access (rorkesdriftvc.com answers 503, Medium, rct.uk, npg.org.uk and
   britannica.com 403: leave them).
   How this run's sources read: archive.org "_djvu.txt" scans (OCR: words split at line ends as
   "divi- sions", some garbling, tables scrambled: grep for a short run of words on one line; a
   quote that differs from the page only in OCR marks IS on the page); Chard's report of 25 January
   1879 as transcribed at samilitaryhistory.org/misc/rorke.html and as printed twice in the
   Parliamentary Paper at archive.org/download/india.history.resource.106724/106724_djvu.txt (with
   the garrison return and Spalding's report); the War Office "Narrative of the Field Operations"
   (archive.org zuluwar1879); London Gazette issues as PDF (`/data.pdf`); journal articles of the
   Anglo Zulu War Historical Society and the South African Military History Society.
   The sources often disagree with each other (who brought the news, hours, numbers, which company
   came from Helpmekaar, British and Zulu dead). A claim that says "X says/gives/reports Y" is
   supported if X does say Y on the cited page, even where another source differs (mention the
   difference in `reason`). A claim that states Y flatly is refuted if a comparable source differs:
   suggest the attributed wording.
   Memoirs, later interviews and statements taken down by someone else support only "X later
   said..." or "a statement taken down by Z has X saying...". The films "Zulu" and "Zulu Dawn" and
   sites repeating them are not evidence.
2. Look for at least one other free source on the same point (never Wikipedia as evidence). If a
   claim rests on a single SECONDARY site (an auction-house lot note, a forum, a hobby site, a
   popular history site, an unsigned lecture), look hard for a second publisher or a stronger source
   (a primary printing, an official or institutional page, a named historian's article) and give it
   as extraEvidence: without one the claim cannot be used.
3. Vote:
   SUPPORT  the sources support the claim as worded
   REFUTE   the claim is wrong or overstated; give a narrower wording the sources do support, if any
   UNCLEAR  you could not confirm or refute it from free online sources
   Unconfirmable is UNCLEAR, not SUPPORT. Do not vote from memory.
Copy any extraEvidence quote character for character from the page (8 to 60 words); it will be
machine-checked.

Write your result as JSON with the Write tool to the votes path given in your task, then reply with
one line of counts (SUPPORT/REFUTE/UNCLEAR):
{ "votes": [{ "claimId": "...", "vote": "SUPPORT|REFUTE|UNCLEAR", "reason": "one or two sentences",
              "suggestedText": "narrower wording or null", "extraEvidence": [{ "url": "...", "quote": "..." }] }] }
Work alone: do not read other *.votes.json files. Check your file parses as JSON before you finish
(`python3 -c "import json;json.load(open('<file>'))"`; quotation marks inside a quote must be
escaped). Do not launch subagents and do not touch any other file.
