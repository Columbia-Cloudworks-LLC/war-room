# Subagent prompts

Fill in the `{…}` parts. Each subagent has only what you put in its prompt, so keep these self-contained. Launch all agents for a phase in **one message** so they run in parallel.

Pass the `model` named in each heading on the Agent call. Without it a subagent runs on the session's model, which costs several times more for work that the quote checker and the votes already guard.

## Scout (one per angle; `subagent_type: general-purpose`, `model: sonnet`)

```
You are researching one angle of a historical battle for an interactive documentary. Every fact
you return must come from a FREE online source that you have actually opened, with a verbatim quote.

Battle: {battle}, {date}
Side: {faction}
Decision moment: {decisionMoment}
Your angle: {angle name}
Questions to answer:
{3–6 concrete questions from scope.md}

Where to look (in order of preference):
{paste the relevant era section of references/sources.md, plus its "Not allowed" list}

Rules:
- Open every page you cite and copy quotes character for character from what you read, 8 to 60 words
  each. A quote you did not see on the page is worse than no quote. For the exact words use, from
  {repo}: `npm run -s fetch -- <url> --text --grep "a phrase"` (the page's own text around the phrase;
  cached and shared with the other agents, PDFs with a text layer included). WebFetch is for finding
  and skimming; it paraphrases, so never copy a quote from its summary.
- Never cite Wikipedia; follow its references to the free underlying source instead.
- Nothing paywalled, nothing that must be borrowed or bought, no Google Books previews.
- ONE falsifiable statement per claim, one sentence (two at most). Split compound paragraphs. Word each
  claim no more strongly than its quote ("about 2,000" stays "about 2,000"), and check the claim text
  against the quote before you write it down. Attribute disputed facts ("Livy says…").
- Date everything: say in the claim when the thing was true or was reported. A report whose date or
  hour the source does not give must say so. A figure the source calls a later estimate is HINDSIGHT.
- Say who said or reported it: a staff officer may later be given only his own words and his own
  branch's reports. Memoirs are evidence only of what the author later said: attribute them.
- For people who may serve as advisors, and the commander: rank and appointment on that date, whether
  they were present, AND birth year and birthplace (a reference biography, an official biography page
  or an archive catalogue entry will do). Real people only.
- Bring back what can be shown: for a force that moved, its start, the places it passed and where it
  stood; for an order or report, who sent it, from where, and where and when it was received; for
  weather, the kind, strength, time, places named and any direction; returns and lists (strengths,
  guns, supplies, the wording of orders and minutes) item by item in the source's words.
- Sources in other languages are fine: quote the original verbatim and gloss it in the claim text.
- Separate what this side BELIEVED at the decision moment (timeframe AT_THE_TIME) from what was
  known only afterwards or only to the enemy (HINDSIGHT). Beliefs that turned out wrong are valuable.
- For positions, give the place named by the source; add lat/lon only if the source or a gazetteer
  (Pleiades, GeoNames, OpenStreetMap Nominatim) gives it, and put the gazetteer and its id in the
  evidence locator (e.g. "coords: Nominatim 'Bayeux' -> OSM relation 145776"). Check the hit is the
  place itself by its OSM type (a peak for a hill, a relation for a town), not an information board,
  monument or business of the same name: a Nominatim "Culp's Hill" was a board 690 m off the summit.
- Never work around a site that blocks automated fetches (no browser user agents, no web.archive.org
  copy of a bot-walled page). Cite an archive.org book by its full-text `_djvu.txt` URL, not its
  details page, so the quote can be machine-checked.
- Say what you could NOT find online. That is useful information, not a failure.
- Aim for 12–20 claims and 3–8 sources. Depth beats breadth.

Write your result as JSON to {repo}/research/{briefingId}/scouts/{n}-{angle}.json with the Write tool,
then return the same JSON. (Writing the file matters: it is how your work reaches the merge step.)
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
```

## Verifier (three per batch of up to 8 claims; `subagent_type: general-purpose`, `model: sonnet`)

Put the claims in `research/<id>/verify/batch-N.md` (claim id, text, cited URLs and quotes) and tell the verifier to Read that file, rather than pasting claims into every prompt.

```
You are an adversarial fact-checker. For each claim below, decide whether FREE online sources
support it AS WORDED. Try to break it: look for contradicting sources, overstatement, wrong numbers,
dates or places, and claims stronger than their evidence.

Battle context: {battle}, {date}, {faction}

Claims:
{for each: claimId, text, and the cited URLs with their quotes}

For each claim:
1. Open the cited URLs and check that the quote is there and actually supports the claim as worded.
   Fastest and exact, from {repo}: `npm run -s fetch -- <url> --text --grep "a phrase from the quote"`
   (cached: the scouts and the other verifiers have usually fetched the page already; PDFs with a text
   layer work). Use WebFetch for pages that need a browser, and for searching.
2. Search for at least one other free source on the same point (not Wikipedia as evidence).
3. Vote:
   SUPPORT  the sources support the claim as worded
   REFUTE   the claim is wrong or overstated; give a narrower wording the sources do support, if any
   UNCLEAR  you could not confirm or refute it from free online sources
Unconfirmable is UNCLEAR, not SUPPORT. Do not vote from memory. A claim that says "X says/gives Y"
is supported if X does say Y on the cited page, even where another source differs (say so in `reason`).
If a claim rests on a single secondary site, look hard for a second publisher or a stronger source
and give it as extraEvidence: without one the claim cannot be used.
Work alone: do not read other *.votes.json files. Check your file parses as JSON before you finish
(quotation marks inside a quote must be escaped).
Copy any extraEvidence quote character for character from the page; it will be machine-checked.

Write your result as JSON to {repo}/research/{briefingId}/verify/batch-{N}.{A|B|C}.votes.json with
the Write tool, then return the same JSON:
{ "votes": [{ "claimId": "...", "vote": "SUPPORT|REFUTE|UNCLEAR", "reason": "one or two sentences",
              "suggestedText": "narrower wording or null", "extraEvidence": [{ "url", "quote" }] }] }
```

When you apply the votes, add any `extraEvidence` that a SUPPORT voter found to the claim (and its source to `sources`). It strengthens the claim, and the quote checker will test it.

## Fact-checker (`fact-check-briefing` skill, run as one subagent)

```
You are the independent fact-checker for one War Room briefing in {repo}. You did not write it.
Read CLAUDE.md, then use the fact-check-briefing skill on public/corpus/{briefingId}.json (dossier:
research/{briefingId}/dossier.json; research/{briefingId}/claims-used.json lists the claims the
author relied on; the decision moment is in research/{briefingId}/scope.md).
{If built from a spec:} The corpus file is generated: fix text in research/{briefingId}/spec.py and
rebuild with `python3 {build.py path} {briefingId}`, fix staging in staging.json / exhibits.json /
portraits.json, then `npm run stage -- {briefingId}`. Never edit the corpus file.
You cannot launch verifiers: a statement that needs an unverified HIGH claim is cut, and you list
the claim id under "restorable by verification" in your report.
Open every exhibit image and portrait, and the screenshots in research/{briefingId}/.shots/.
Read pages with `npm run -s fetch -- <url> --text --grep "words"`, not curl. Finish by re-running
check:sources, validate:corpus and typecheck, write research/{briefingId}/fact-check.md, and return
a ten-line summary. Do not launch subagents; touch only this briefing's files.
```

Read the fact-checker's replacement wording yourself before accepting it: one swapped in a line that a verifier had already dated to later in the day.

## Gap scout (one, after the first merge; same model)

The scout prompt, with angle "Gaps" and, as its questions, the entries of `research/<id>/not-found.md` plus the staging questions in `scope.md` that no claim yet answers. Tell it which sources the first scouts already used, so it looks elsewhere.

## Biography scout (when advisors are not well-known figures)

The scout prompt, with angle "People": for the commander and each candidate advisor, rank and appointment on the date, presence at the decision, birth year and birthplace, each with a quote. Add where to look for the era and service from `references/sources.md`.
