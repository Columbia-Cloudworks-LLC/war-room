# Staging brief (Hiroshima and Nagasaki, 1945)

Your brief is research/civil_war_49bc__common/staging-brief.md, read in full and followed, with
every path under `civil_war_49bc__common` replaced by `atomic_bombings_1945__common` and with the
differences below. Where that brief speaks of Roman matters, the list here replaces it. Read
CLAUDE.md ("Staging is data", "A document may do the briefing", "No softening") and the
`stage-briefing` skill first.

- TWO BRIEFINGS: `hiroshima_1945__american` (President Truman at Potsdam, 25 July 1945; chart
  WESTERN_PACIFIC) and `nagasaki_1945__american` (Major Sweeney in Bockscar over Kokura, about
  10:30 Japanese time on 9 August 1945; chart NORTHERN_KYUSHU). Your task message names yours.
  Archival exhibits are in research/<id>/exhibits.json already with catalogue claims `x_...` in
  the dossier; portraits and the flag are in research/<id>/portraits.json (never edit it, except
  that for Hiroshima the `records` portraits are keyed provisionally `groves` and `bard`: re-key
  them to the node ids of the document advisor's two nodes, as research/wannsee_1942__interior/
  portraits.json shows).
- WHAT YOU STAGE AND WHAT YOU LEAVE. You stage the briefing's reports: one beat per sentence,
  before the order. The exhibits marked `afterTheFact: true` are for the telling after the order,
  which another agent writes as research/<id>/replay.json at the same time: do NOT use them in
  beats and do not delete them. Until that replay exists, `npm run stage` and `validate:corpus`
  will report those exhibits as never shown: that one complaint is expected; every other
  complaint is yours to clear. If a shared exhibit you need lives in the other briefing's
  exhibits.json, copy it and its claim with `python3 research/atomic_bombings_1945__common/copyclaim.py`
  (read its header); image files stay where they are.
- THE DATE RULE. Before the order show only what existed at the moment and that room could have
  had. Hiroshima: the 25 July directive, Truman's diary pages of 25 July (they are the user's own
  diary: show them only on a sentence that quotes what he wrote, captioned as his diary), the
  Trinity photographs of 13 and 16 July, the Potsdam photographs of 13 to 25 July, the April
  reconnaissance mosaic of Hiroshima. Nagasaki: Fat Man on Tinian on 5 August, and little else:
  that briefing leans on reconstructions. A photograph of the crew taken after the mission is
  after the fact.
- THE PAPERS ARE THE STRENGTH. A NOTE or TABLE for each thing an adviser reads from, one fact per
  line, in the document's own wording, the caption naming the document and its date: the
  directive's paragraphs; the timetable cable (1 to 3 August "some chance", 4 to 5 "good chance",
  "almost certain before August 10"); the order of choice of targets; Groves's memorandum
  paragraph by paragraph (the document advisor's own text); Bard's memorandum; the 18 June
  minutes' figures; Marshall's 24 July figures with the minutes' "it is estimated"; the cables
  from Tokyo (captioned as the State Department's translation of the Japanese file, not the
  intercept summary); the declaration's last paragraphs. For Nagasaki: the flight log's entries
  (captioned with the log's unlabelled clock and the conversion to Japanese time as the project's),
  the fuel figures each with its author, the cloud reports in tenths each with its author, the
  briefing's two targets, the weapon's particulars, a DIAGRAM of the runs over Kokura only if
  claims give their headings. A paper before the gate carries nothing dated after the moment and
  nothing only a later memoir gives unless the briefing's own sentence attributes it so.
- GESTURES. Hiroshima: SIGNALs for cables with both ends sourced (Washington and Potsdam are off
  the chart: a SIGNAL needs at least the receiving place on the chart, so most cables are papers,
  not gestures); MOVEs for the cruiser and the air shipments to Tinian only with sourced ends;
  POINT, CIRCLE and SPAN among the plotted cities, Kyushu and Tinian. Nagasaki: the aircraft's
  own track as a MOVE with `earlier` through its sourced places (Tinian and Yakushima are off the
  NORTHERN_KYUSHU sheet: give them as labelled points with their coordinates; the map draws an
  off-chart pointer), the runs over Kokura, the way to Nagasaki as BOUND, Okinawa as a labelled
  point off the sheet.
- WEATHER. Nagasaki: every sentence that speaks of cloud, smoke or haze gets a weather picture
  from that sentence's own claim (kind CLOUD or FOG for haze, intensity from the tenths, the
  place, the time; basis OBSERVED for what the crew saw, FORECAST for the weather aircraft's
  reports as relayed). Smoke is not a weather kind: where the sentence says smoke, the picture is
  the haze and cloud the same claim reports, and the caption says "smoke and haze" in the claim's
  words. Hiroshima: weather only if a sentence speaks of it.
- `places` for gestures: spec.py, research/atomic_bombings_1945__common/gazetteer.md, the hand-set
  `places` in src/components/skins/WWIIPlottingRoom/basemaps/westernPacific.ts and
  northernKyushu.ts, the dossier's coordinate claims (scout t11), and
  `npm run -s gaz -- find NORTHERN_KYUSHU "<name>"`.
- The corpus file is written by `python3 research/atomic_bombings_1945__common/build.py <id>`
  from research/<id>/spec.py; run `npm run stage -- <id>` after every build. The editorial note
  must also say: that the chart's coast and rivers are today's (and, for Nagasaki, that Kokura,
  Yawata and their neighbours were separate cities in 1945), what is archival and from where,
  which exhibits are held back for the telling after the order, and that the skin is one drawn
  for a plotting room and stands in here.
- Portraits: Stimson's is undated (an Army-history scan); the Bockscar men other than Sweeney and
  Ashworth are cropped from the crew photograph of 9 August 1945 by the caption's order. Check
  each crop on a screenshot.
- If the chart itself looks wrong (labels colliding, a coast that is plainly off, rivers missing,
  a frame that hides the action), say so in your report with the screenshot's path rather than
  patching the skin or the basemap.
- Do not launch subagents. Do not commit. Do not use `git stash`, `git checkout` or `git restore`.
  Touch only your briefing's research folder, its corpus file through the build and stage
  scripts, and shared files only as said above.
