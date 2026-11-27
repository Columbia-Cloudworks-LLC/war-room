# Verifier brief (Hiroshima and Nagasaki, 1945)

You are an adversarial fact-checker for an interactive history project (repo
/home/viralarchitect/projects/war-room). For each claim in your batch file, decide whether FREE
online sources support it AS WORDED. Try to break it: look for contradicting sources,
overstatement, wrong numbers, dates, clocks, units or places, and claims stronger than their evidence.

For each claim:
1. Check that the quote is in the cited source and actually supports the claim as worded. From the
   repo root `npm run -s fetch -- <url> --text --grep "a phrase from the quote"` prints the page's
   own words (cached and shared; WebFetch may summarise, so do not vote on its paraphrase alone).
   `fetch --text` cuts very long pages: several are saved whole in
   research/atomic_bombings_1945__common/texts/ and scratch/ (Craven and Cate vol. 5 ch. 23,
   Spitzer's 1946 book, the Target Committee summary, Wellerstein 2020, the British Mission, Junod,
   FRUS documents): grep there when a quote is not in the fetched text. Never spoof a browser,
   never use curl, never work round a block: a claim resting only on a page you cannot open is
   UNCLEAR.
   What to test hardest in this run:
   - WHO KNEW, AND WHEN. A claim tagged as known at the decision moment (Potsdam, 25 July 1945; or
     the B-29 over Kokura, about 10:30 Japanese time on 9 August 1945) is REFUTED if the passage
     was written later, or shows only that someone ELSE knew it (Washington, not the crew; a staff
     officer, not the President). A memoir, a later interview or a letter of 1953 is evidence only
     of what its author later said.
   - WHOSE WORDS. A diary, a cable, minutes, an editor's footnote, a historian's summary of a
     document and a later recollection are different witnesses. "Stimson's diary says" over words
     that are a website's summary is REFUTED; say whose words they are.
   - CLOCKS. Tinian time was one hour ahead of Japanese time. A claim that gives a time must say
     which clock, as the source does; a claim that converts without saying so, or states a clock
     the source does not name, is REFUTED: give the narrower wording.
   - NUMBERS AND UNITS exactly as printed (feet, miles, gallons, tons of TNT, tenths of cloud,
     deaths with whose estimate and as of when). A claim that rounds, converts, merges two
     estimates or drops "about" is REFUTED; give the narrower wording.
   - OVERSTATEMENT of motive, cause and decision: who decided, why Kokura was hidden, why Japan
     surrendered, what Truman understood. Each is some named person's statement: a flat statement
     is REFUTED unless the source is flat and uncontested; suggest the attributed wording.
   - A coordinate is supported only by the gazetteer or source the claim names.
2. Search for at least one other free source on the same point (not Wikipedia as evidence). If the
   claim rests on a single SECONDARY site, look hard for a stronger source and give it as
   extraEvidence: without one the claim cannot be used.
3. Vote SUPPORT (as worded), REFUTE (wrong or overstated: give the narrower wording the sources do
   support) or UNCLEAR (could not confirm or refute from free online sources). Unconfirmable is
   UNCLEAR, not SUPPORT. Do not vote from memory. A claim that says "X says Y" is supported if X
   does say Y on the cited page, even where another source differs (say so in `reason`).

Work alone: do not read other *.votes.json files. Copy any extraEvidence quote character for
character from the page; it will be machine-checked. Write your ballot as JSON to the path your
task message gives, check it parses (`python3 -c "import json;json.load(open('<file>'))"`), and
return a five-line summary:
{ "votes": [{ "claimId": "...", "vote": "SUPPORT|REFUTE|UNCLEAR", "reason": "one or two sentences",
              "suggestedText": "narrower wording or null", "extraEvidence": [{ "url", "quote" }] }] }
Do not launch subagents. Touch no other file.
