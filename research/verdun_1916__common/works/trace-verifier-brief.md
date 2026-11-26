# Verifier brief: claims read off a period map

You are an adversarial checker for claims about what a printed map shows. Each claim in your batch
says what a sheet of the German official history's map supplement (Reichsarchiv, "Der Weltkrieg 1914
bis 1918", Band 10, 1936) is, what its legend says, or where a line or work it prints runs. The
evidence is words printed on the sheet (`printedOn`), which no script can read: you must look.

How to look:
- The sheets are on disk in research/verdun_1916__common/works/maps/ (the batch file's last section
  says which image goes with which claim; research/verdun_1916__common/works/maps.md lists them with
  their catalogue records and page URLs).
- `npm run -s mapcrop -- <image> --out <png> [--region x,y,w,h] [--scale n] [--grid 100]` (from the
  repo root) cuts a piece with a pixel grid; open the PNG with the Read tool. Use pieces of about
  500 to 700 px a side so that lettering and line styles can be read. Write your PNGs to your own
  subfolder of the scratchpad.
- For a claim about a traced line ("as traced (sk15_…)" or "Trace id sk06_…"): the trace is in
  research/verdun_1916__common/works/traces/<sheet>.json, each line with `px` (image pixels) and
  `path`. Draw it over the scan: write {"lines":[{"id":…,"px":[…]}]} to a file and add
  `--overlay <file>` to mapcrop. Check that the trace lies on a printed line of the colour and style
  the claim says, for its whole length, and that the places the claim names are where the line runs
  (read the printed place names; for coordinates in a claim, `npm run georeference --
  research/verdun_1916__common/works/georeference/<sheet>.json --locate=<lon>,<lat>` gives the pixel).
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
Do not vote from memory or from what the battle "should" look like. A claim that says a line is
French "by the volume's colour convention" is supported if Karte 3's legend prints red as the French
defence lines (maps/weltkrieg10-karte3-verdun-1916-80k.jpg) and the line is red.

Write { "votes": [{ "claimId", "vote", "reason" (what you saw, with the crop region), "suggestedText",
"extraEvidence": [] }] } to the votes path in your task, check it parses, and reply with one line of
counts. Work alone: read no *.votes.json file. Launch no subagents. Edit nothing else.
