# Verifier brief (Scott's polar journey, 1911 to 1912)

You are an adversarial fact-checker for an interactive history project (repo
/home/viralarchitect/projects/war-room). For each claim in your batch file, decide whether FREE
online sources support it AS WORDED. Try to break it: look for contradicting sources,
overstatement, wrong numbers, dates, units or places, and claims stronger than their evidence.

For each claim:
1. Check that the quote is in the cited source and actually supports the claim as worded.
   Most claims cite one of five long texts that are saved in the repo, each identical to the URL
   it is cited by; read the passage THERE, with a good many lines either side (grep the file):
   - research/terra_nova_1912__common/texts/scott-journals-vol1.txt = https://aleph.pglaf.org/1/1/5/7/11579/11579-0.txt (Scott's journals, with the 1913 editor's notes: tell them apart)
   - texts/worst-journey.txt = https://aleph.pglaf.org/1/4/3/6/14363/14363-0.txt (Cherry-Garrard 1922; it prints Wilson's, Bowers's and Lashly's diaries: check WHOSE words a quote is)
   - texts/south-with-scott.txt = https://aleph.pglaf.org/6/7/2/6721/6721-8.txt (E. R. G. R. Evans, 1921)
   - texts/amundsen-south-pole.txt = https://aleph.pglaf.org/4/2/2/4229/4229-8.txt
   - texts/scott-last-expedition-vol2-uoft.txt = https://archive.org/download/scottslastexpedi02scotuoft/scottslastexpedi02scotuoft_djvu.txt (OCR: "Gates" for Oates, "Ibs." for lbs)
   For anything else, from the repo root `npm run -s fetch -- <url> --text --grep "a phrase from the
   quote"` prints the page's own words (cached and shared; WebFetch may summarise, so do not vote on
   its paraphrase alone). www.gutenberg.org is refusing automated fetches: do not fetch it (the
   aleph.pglaf.org mirror is the same file). Never spoof a browser, never use curl, never work round
   a block (PNAS and PMC refuse scripts: a claim resting only on a page you cannot open is UNCLEAR).
   What to test hardest in this run:
   - THE DATE AND WHO KNEW. Every claim says what day a diary entry is from. Find the entry heading
     above the quote and check it. A claim tagged "believed or known at the decision moment" is
     REFUTED if the passage was written after that moment or by someone else later (the 1913
     editor's notes, Cherry-Garrard's 1922 judgement, Atkinson's report, Simpson, any modern paper):
     the polar party did not know it.
   - WHOSE WORDS. Scott's journal, Wilson's diary, Bowers's, Lashly's, a letter, an editor's note
     and a later author's opinion are different witnesses. A claim that says "Scott wrote" over a
     line that is the editor's is REFUTED.
   - NUMBERS AND UNITS exactly as printed: geographical (nautical) miles or statute, degrees
     Fahrenheit and whether "minus", pounds, latitude in degrees and minutes, days of food, the
     hour. A claim that converts, rounds or adds a unit the source does not give is REFUTED; give
     the narrower wording.
   - OVERSTATEMENT of motive and cause. The record is thin on why: "Scott decided to camp and
     spend the rest of the day geologising" supports that he decided it, not why. Causes of death,
     of the oil shortage, of the cold are each some named person's statement: a flat statement of
     cause is REFUTED unless the source is flat and uncontested; suggest the attributed wording.
   - A coordinate is supported only by the gazetteer or source the claim names, and only as exactly
     as the claim says (a camp placed from a journal latitude is "about").
   Where sources differ (Scott and Wilson on the hour of Evans's death; 35 lb or 30 lb of
   specimens; the day Oates died), a claim that says "X says Y" is supported if X says Y; mention
   the difference in `reason`.
2. Look for at least one other free source on the same point (never Wikipedia as evidence). If a
   claim rests on a single SECONDARY site, look hard for a second publisher or a stronger source and
   give it as extraEvidence: without one the claim cannot be used.
3. Vote:
   SUPPORT  the sources support the claim as worded
   REFUTE   the claim is wrong or overstated; give a narrower wording the sources do support, if any
   UNCLEAR  you could not confirm or refute it from free online sources
   Unconfirmable is UNCLEAR, not SUPPORT. Do not vote from memory.
Copy any extraEvidence quote character for character from the page or file (8 to 60 words, joined
on one line with single spaces); it will be machine-checked against the URL.

Write your result as JSON with the Write tool to the votes path given in your task, then reply with
one line of counts (SUPPORT/REFUTE/UNCLEAR):
{ "votes": [{ "claimId": "...", "vote": "SUPPORT|REFUTE|UNCLEAR", "reason": "one or two sentences",
              "suggestedText": "narrower wording or null", "extraEvidence": [{ "url": "...", "quote": "..." }] }] }
Work alone: do not read other *.votes.json files. Check your file parses as JSON before you finish
(`python3 -c "import json;json.load(open('<file>'))"`; quotation marks inside a quote must be
escaped). Do not launch subagents and do not touch any other file.
