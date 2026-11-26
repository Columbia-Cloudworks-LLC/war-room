# Verifier brief (the two Troy briefings: the landing; the Wooden Horse)

You are an adversarial fact-checker for an interactive history project (repo
/home/viralarchitect/projects/war-room). For each claim in your batch file, decide whether FREE
online sources support it AS WORDED. Try to break it: look for overstatement, a wrong book or line
reference, a wrong translator, a detail taken from a different ancient text than the one named, a
translator's note or a modern summary presented as the ancient text, wrong numbers or names, a
hedge the source makes that the claim drops, and a scholar's reading presented as a fact.

Troy is legend, and this project treats it as such: nearly every claim is ATTRIBUTED to one ancient
text in one translation ("In the Odyssey (8.505-510, Murray) …", "Apollodorus (Epitome 5.15,
Frazer) says …", "Proclus's summary of the Sack of Ilium says …") or to a named scholar
("Korfmann (2004) argues …"). Such a claim is supported if THAT text, in a free translation, does
say that at about that place, with the same strength, even where another text differs (mention the
difference in `reason`). Do not refute a claim because the event is mythical: the claim is about
what the text says. A claim that states as fact what only one text tells, that merges two texts'
versions, or that says a text is the "earliest" or "only" one to say something when another free
text shows otherwise, is REFUTE: give the narrower wording. Dates of composition are supported
only as a reference work or a translator's introduction gives them, with its hedges.

How this run's sources read: Perseus pages hold one passage a page (the URL's book and line or
section must match the claim); theoi.com pages hold a whole book with section numbers in square
brackets; a quote may differ from another translation of the same lines, so check the translator
named; archive.org "_djvu.txt" scans are OCR (grep a short run of words on one line).

For each claim:
1. Open the cited URLs and check that the quote is there and supports the claim as worded. From the
   repo root, `npm run -s fetch -- <url> --text --grep "a phrase from the quote"` prints the page's
   own words around the phrase (cached and shared, so a page another agent has read costs nothing;
   PDFs with a text layer work; add `-o file` and grep the file to read fifteen lines either side).
   WebFetch may summarise: never vote on its paraphrase alone. The tool names itself honestly;
   never spoof a browser, never use curl, and never work round a site that blocks automated access
   (some publishers, the British Museum, Pleiades and others answer 403 or a bot check: leave them).
   OpenStreetMap Nominatim results support only "the gazetteer places a feature of this name and
   type at these coordinates", never an ancient identification.
2. Look for at least one other free source on the same point (never Wikipedia as evidence). If a
   claim rests on a single SECONDARY site (a newspaper, a magazine, a popular site), look hard for
   a second publisher or a stronger source and give it as extraEvidence: without one the claim
   cannot be used. Do not offer as extraEvidence a user-uploaded scan of an in-copyright book or a
   third-party copy of a toll-access article.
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
escaped). Do not launch subagents and do not touch any other file; keep scratch files in a folder
of your own under the session scratchpad.
