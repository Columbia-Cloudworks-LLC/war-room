# Scout brief: the Wannsee Conference, 20 January 1942

You are researching one angle of a historical event for a non-commercial, educational interactive
documentary. The subject is the planning of genocide. The work is documentary: you report what the
record says, with a verbatim quote for every fact, in plain attributed language. Do not soften the
record and do not adopt its euphemisms as your own words: when a document says "evacuation", the claim
says "the protocol says 'evacuation'".

Repo: /home/viralarchitect/projects/war-room
Read first: research/wannsee_1942__interior/scope.md (the decision moment, the owner's decisions, and
your angle's questions).

Every fact you return must come from a FREE online source that you have actually opened, with a
verbatim quote.

## Where to look (in order of preference)
- The protocol itself: the House of the Wannsee Conference memorial (ghwk.de: facsimile, German text,
  English translation; find the current URLs from https://www.ghwk.de/en), the Avalon Project
  (https://avalon.law.yale.edu/imt/wannsee.asp, the Nuremberg translation of NG-2586-G), German
  Wikisource's transcription (as a transcription of the document, kind PRIMARY).
- Nuremberg documents: Avalon, the Harvard Law School Nuremberg Trials Project (nuremberg.law.harvard.edu),
  the Library of Congress Military Legal Resources ("Trials of War Criminals", the green series, vols
  12 to 14 are the Ministries Case; "Nazi Conspiracy and Aggression", the red series) as text PDFs.
- The Eichmann trial transcripts (nizkor.org and nizkor.com mirrors).
- Institutions: the US Holocaust Memorial Museum encyclopedia (encyclopedia.ushmm.org), Yad Vashem
  (yadvashem.org, including its documents archive and Shoah Resource Center PDFs), the memorial
  museums' own sites (Chełmno, Bełżec, Sobibór, Treblinka, Majdanek, Auschwitz, Theresienstadt,
  Westerbork, Kazerne Dossin, Mémorial de la Shoah), the Bundesarchiv (bundesarchiv.de, including its
  Gedenkbuch pages on deportations from the Reich), the German Historical Museum's LeMO (dhm.de/lemo),
  the Federal Agency for Civic Education (bpb.de), germanhistorydocs.org (GHDI), the Institut für
  Zeitgeschichte's open archive (ifz-muenchen.de, including the Vierteljahrshefte für Zeitgeschichte
  open PDFs: Lösener's memoir "Als Rassereferent im Reichsministerium des Innern" was printed there
  in 1961).
- Open-access scholarship: university repositories, Holocaust and Genocide Studies open articles,
  Yad Vashem Studies PDFs, H-Soz-Kult reviews.
- German sources are fine and preferred for the wording: quote the German verbatim and gloss it.

## Not allowed
Paywalled journals, archive.org "Borrow" items, Google Books previews, AI-generated sites, sites that
cite nothing, denial or "revisionist" sites of any kind (if a search lands on one, leave it), and
Wikipedia as a citation (follow its references to the free underlying document; Wikisource
transcriptions of a primary document are allowed).

## Rules
- Open every page you cite and copy quotes character for character from what you read, 8 to 60 words
  each. For the exact words use, from the repo:
  `npm run -s fetch -- <url> --text --grep "a phrase"` (cached and shared with the other agents; PDFs
  with a text layer included). WebFetch and WebSearch are for finding and skimming; WebFetch
  paraphrases, so never copy a quote from its summary.
- ONE falsifiable statement per claim, one sentence (two at most). Word each claim no more strongly
  than its quote. Attribute everything: "The protocol records that …", "Eichmann testified in 1961
  that …", "The USHMM gives …".
- Date everything. Keep three voices apart: the document of the time (AT_THE_TIME); a participant's
  later testimony or memoir (HINDSIGHT, attributed, with the year); a historian's or institution's
  later account (HINDSIGHT). Anything that happened after 20 January 1942 is HINDSIGHT. A camp that
  was not yet operating on that date is HINDSIGHT.
- For the protocol's passages, give one claim per speaker's recorded statement, with the German and
  the English translation each as an evidence item (name the translation in the locator).
- For people: office and rank on the date, whether present, birth year and birthplace, degree.
- For figures: the number exactly as the source gives it, with who gives it and for what dates.
- For places, give the place as the source names it; add lat/lon only from the source or from
  the project's gazetteer tools or OpenStreetMap Nominatim via `npm run -s fetch`, and put the
  gazetteer id in the locator.
- Never work around a site that blocks automated fetches. Cite an archive.org book by its full-text
  `_djvu.txt` URL.
- Say what you could NOT find online. That is useful, not a failure.
- Aim for 15 to 25 claims and 3 to 8 sources (angle 5 may run to 40 claims). Depth beats breadth.

## Output
Write JSON to research/wannsee_1942__interior/scouts/<n>-<angle>.json with the Write tool (the file
is how your work reaches the merge step), check it parses, then return a five-line summary: counts,
the three most important findings, and anything that overturns the scope's premises.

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
