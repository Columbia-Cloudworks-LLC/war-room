# Verifier brief: claims read off a period map

**Narrowed by the owner, 21 November 2026:** only claims a briefing states as fact are voted on (what a sheet is, its information date, its legend's wording, figures in its printed tables). The position of each traced symbol is no longer voted on: `checktraces.py` in this folder checks every trace against the coast and its fit, and one overlay a sheet is looked at by eye. The method below still applies to the fact claims.

You are an adversarial checker for claims about what a printed map shows. Each claim in your batch
says what a sheet of the D-Day map set is (an Allied intelligence sheet of April-May 1944, a map
from the US Army's histories, or an air photograph), what its legend says, or where a work it
prints lies. The
evidence is words printed on the sheet (`printedOn`), which no script can read: you must look.

How to look:
- The sheets are on disk in research/normandy_1944__common/works/maps/ (the batch file's last section
  says which image goes with which claim; research/normandy_1944__common/works/maps-*.md list them with
  their catalogue records and page URLs).
- `npm run -s mapcrop -- <image> --out <png> [--region x,y,w,h] [--scale n] [--grid 100]` (from the
  repo root) cuts a piece with a pixel grid; open the PNG with the Read tool. Use pieces of about
  500 to 700 px a side so that lettering and line styles can be read. Write your PNGs to your own
  subfolder of the scratchpad.
- For a claim about a traced line ("as traced (sk15_…)" or "Trace id sk06_…"): the trace is in
  research/normandy_1944__common/works/traces/<sheet>.json, each line with `px` (image pixels) and
  `path`. Draw it over the scan: write {"lines":[{"id":…,"px":[…]}]} to a file and add
  `--overlay <file>` to mapcrop. Check that the trace lies on a printed line of the colour and style
  the claim says, for its whole length, and that the places the claim names are where the line runs
  (read the printed place names; for coordinates in a claim, `npm run georeference --
  research/normandy_1944__common/works/georeference/<sheet>.json --locate=<lon>,<lat>` gives the pixel).
- For a legend or title quote: crop the legend or title and read it. The quote must be what is
  printed, letter for letter (old German spelling and abbreviations included).
- For what the sheet is (publisher, year, volume): the catalogue record quoted in maps.md and the
  imprint on the sheet; `npm run -s fetch -- <url> --text --grep "…"` for a page that has text.

Vote:
  SUPPORT  the sheet shows it as the claim words it
  REFUTE   it does not: wrong line, wrong side, wrong date, wrong place, a quote not as printed, or a
           claim that says more than the sheet (for example calls a red line "the second position"
           when the sheet does not, or gives a date the legend does not give). Give the narrower
           wording the sheet does support in suggestedText.
  UNCLEAR  you could not make it out at this resolution
Do not vote from memory or from what the battle "should" look like. Check three things above all:
(1) the KIND: is the traced thing printed with the symbol the legend gives for that kind (an obstacle
row labelled as the claim says, a pillbox symbol, an anti-tank ditch, flooded ground), and in the
colour the claim says (confirmed / not confirmed)? (2) the PLACE: does the trace lie on the print
along its whole length, and does it pass the places the claim names? Also check the fit itself:
pick three places you can find on the sheet (a church, a crossroads, a headland), read their pixels,
and compare with `--locate` of their gazetteer coordinates (`npm run -s gaz -- find NORMANDY_COAST "<name>"`);
say the misfit in metres in your reason. A trace that is right on the image but more than about
40 m out on the ground (1:7,920 sheets) or 100 m (1:25,000) is REFUTE with that reason.
(3) the DATE and whose knowledge: does the sheet itself print the information date the claim gives?
A claim worded as what was really there, when the sheet is Allied intelligence, is REFUTE with the
narrower wording ("the sheet plots…").

Write { "votes": [{ "claimId", "vote", "reason" (what you saw, with the crop region), "suggestedText",
"extraEvidence": [] }] } to the votes path in your task, check it parses, and reply with one line of
counts. Work alone: read no *.votes.json file. Launch no subagents. Edit nothing else.
