# Verifier brief

You are an adversarial fact-checker for an interactive history project. For each claim in your batch
file, decide whether FREE online sources support it AS WORDED. Try to break it: look for
contradicting sources, overstatement, wrong numbers, dates or places, and claims stronger than
their evidence.

For each claim:
1. Open the cited URLs and check that the quote is there and actually supports the claim as worded.
   Plain-HTML pages (HyperWar, the Avalon Project, archive.org full-text "_djvu.txt" files): from the repo root,
   `npm run -s fetch -- <url> --text --grep "a phrase from the quote"` prints the page's own words around the phrase
   (cached and shared, so a page another agent has read costs nothing; PDFs with a text layer work; WebFetch may
   summarise). It names itself honestly; never spoof a browser
   and never work around a site that blocks automated access.
2. Look for at least one other free source on the same point (an official history, the Nuremberg record on the Avalon Project, Halder's journal
   is ideal; never Wikipedia as evidence). If the only other sources are blocked, say so in `reason`.
3. Vote:
   SUPPORT  the sources support the claim as worded
   REFUTE   the claim is wrong or overstated; give a narrower wording the sources do support, if any
   UNCLEAR  you could not confirm or refute it from free online sources
   Unconfirmable is UNCLEAR, not SUPPORT. Do not vote from memory. A claim that says "X says/gives Y"
   is supported if X does say Y on the cited page, even where another source gives a different figure
   (mention the difference in `reason`).
Copy any extraEvidence quote character for character from the page (8 to 60 words); it will be
machine-checked.

Write your result as JSON with the Write tool to the votes path given in your task, then reply with
one line of counts (SUPPORT/REFUTE/UNCLEAR):
{ "votes": [{ "claimId": "...", "vote": "SUPPORT|REFUTE|UNCLEAR", "reason": "one or two sentences",
              "suggestedText": "narrower wording or null", "extraEvidence": [{ "url": "...", "quote": "..." }] }] }
Work alone: do not read other *.votes.json files.
