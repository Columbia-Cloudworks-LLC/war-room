# Replay brief (Scott's polar journey, 1911 to 1912)

You write the replay (what happened after the order, played on the map) for ONE briefing; your
task message names it. Repo root: /home/viralarchitect/projects/war-room. Read CLAUDE.md ("After
the order comes the replay"), then research/replay__common/author-brief.md in full, above all its
last section "An expedition": that is your brief. The trench-warfare and landing sections do not
apply. This is the first replay with no enemy and no fighting: the adversary is the cold, the
wind, the surface, the distance, hunger and oil, and the replay must make them felt, day by day,
in the diarists' own numbers. Nobody fires; nothing is routed. Particulars for this run:

- A GENERATOR, NOT A HAND-WRITTEN FILE. Write research/<id>/make_replay.py, which writes
  research/<id>/replay.json (places as "@key", `claims` in place of `sourceIds`). Edit the
  generator, never the json. Then `npm run stage -- <id>` and `npm run shoot:replay -- <id>`
  (and `--live 2` for blizzard and drift), read the PNGs, fix, repeat.
- THE STORY RUNS FROM THE ORDER TO THE END: for every one of the three briefings the replay ends
  at the last camp in March 1912 and the finding of the tent on 12 November 1912. About 24 to 30
  shots and 750 to 950 words (longer than a battle's cap, by the owner's wish that the journey be
  told; a shot is one to three plain sentences). One shot is a day or a run of days; `when` on
  every shot ("11 February"); a scene is a stretch of ground (the plateau, the glacier, the
  Barrier, the last camp, November).
- THE DAY TABLE: research/terra_nova_1912__common/daily-log.md has every day from 1 January to
  29 March 1912 from Scott's journal (temperatures, wind, sky, surface in his words, distance,
  camp) with the line numbers of texts/scott-journals-vol1.txt. Use it to choose and to find the
  entries; every figure you put in `elements`, `gauges`, `tally` or the text still needs a
  dossier claim that gives that figure for that day in that unit. Many exist (the weather scout's
  per-day claims, the Barrier and Buckley scouts' entries); where one is missing add it with
  `python3 research/terra_nova_1912__common/addclaim.py` quoting the saved text exactly, and list
  it for verification.
  - `elements.temperature`: Scott's reading for the day (lunch or supper as you choose; `low` the
    lower of two), unit F. `wind`: `fromDeg` only when the diary names the quarter (S.S.W. =
    202.5), `force` only when it gives one (Scott sometimes writes "force 4"); "half a gale" and
    "blizzard" are conditions, not a Beaufort number. `surface`: his words map to FIRM ("good hard
    surface"), SOFT ("soft recently fallen snow"), SASTRUGI, CRYSTALS ("like pulling over desert
    sand", "sandy", "woolly crystals"), ICE, CREVASSED; say his words in the caveat.
  - `conditions` per shot: BLIZZARD only where the diary says blizzard or that they could not
    march; DRIFT where it says drift; FOG, OVERCAST, SNOWFALL likewise; an empty list for a clear
    day in a scene that has conditions.
  - `gauges`: only stores the diary counts ("food for seven days", "a full day's allowance of
    biscuit short", oil "barely" this or that many days) and the miles to the next depot when he
    gives them; `max` is the largest figure of that series, `low` where he calls it short. Never
    a computed calorie or a guessed ration.
  - The roster: the force of the polar party has `members` (the five by name as the briefing
    names them); FALL events with a member's name for what the diaries record on the day they
    record it (Evans: INJURED, FROSTBITTEN, then DIED; Oates: FROSTBITTEN, then DIED; Wilson:
    INJURED and SNOW_BLIND; Scott: INJURED; and so on, each from a claim), and the last three
    DIED at the last camp as the search party found them (the date of death is not known: say so
    in the caveat).
- THE TRACK. Sourced: the camps and depots the journals fix (research/terra_nova_1912__common/gazetteer.md:
  JOURNAL_FIX and MAPPED_FEATURE rows). Between them the line follows
  research/terra_nova_1912__common/route/track-chart-trace.json if it exists (the 1913 Track
  Chart's own line, georeferenced: say so in `ground.note` or the first caveat), else straight
  between fixes. A camp fixed only by Scott's running distance ("55 miles from One Ton") is placed
  along the line at that distance and its shot's caveat says it is placed, not fixed. Longitudes
  west of 180 are written past 180; the Pole takes the longitude of the leg that reaches it.
  CAMP at each camp you show; depots are DEPOT works (`basis: RECONSTRUCTED`), each with a claim
  for what the party found there.
- OTHER PARTIES, as forces, only where a claim places them on a date: the returning parties
  leaving (LEAVE toward a sourced place); Cherry-Garrard and Dimitri with the dog teams at One Ton
  from 3 or 4 to 10 March (DOG_TEAM: ENTER, CAMP, LEAVE), while the polar party was where it was;
  the search party of November 1912. For the pole-party briefing also the Norwegians, from
  Amundsen's own book (his dates and his tent at the Pole).
- HEDGING LIVES IN THE CAVEAT: whose journal a figure is from; where Scott and Wilson differ (the
  hour of Evans's death); "16 or 17 March"; 35 lb (Atkinson) or 30 lb (Cherry-Garrard) of
  specimens; that the cause of the oil shortage is the editor's and Cherry-Garrard's explanation
  and Scott wrote he could not account for it; that "abnormal" cold is Simpson's judgement and
  Cherry-Garrard thought March ordinary; that Evans's concussion is the editor's note; that the
  dog orders are disputed. Scurvy is not stated of the polar party.
- `advice`: an advisor's words VERBATIM from a node of this briefing, with a verdict, where the
  journey bears on what he said (at most four). An advisor who only relayed a reading is not
  "WRONG" for it.
- `otherwise`: exactly three sentences: two saying which order was in fact given, one saying why
  the telling follows it (the record is of that order; what the others would have brought is not
  known).
- `result`: one line. No verdict on Scott that a named source does not give.
- Usable claims: VERIFIED, or LOW and SOURCED; never CUT. Prefer what research/<id>/claims-used.json
  already has. For HIGH claims you need that are only SOURCED: write research/<id>/verify-needed.json
  and run `python3 research/terra_nova_1912__common/mkverify.py <id>` (first move any loose
  batch-*.md and *.votes.json in research/<id>/verify/ into verify/round1/), write the generator
  with `--draft` producing replay.draft.json, and STOP with a report listing what must be verified;
  the orchestrator runs the votes and writes back. Keep it to about 60 claims.
- Do not launch subagents. Do not edit src/, scripts/, spec.py, staging.json or the corpus file
  by hand. If the engine cannot show something the record gives (or shows it badly), say so in
  your report with the shot's path.

## The worked example, and what its author learned (read before writing a second replay of this journey)
research/terra_nova_buckley_1912__british/make_replay.py is the finished generator for the Buckley briefing
(30 shots from 8 February to 12 November 1912); its replay.json is staged and shot (.shots/replay/). Copy
its helpers and its telling of the days you share with it: the same days must be told from the same claims
with the same figures (the three dossiers share claim ids c001 to c685; its `rp_bk*` claims exist only in
the Buckley dossier: copy them with `python3 research/terra_nova_1912__common/copyclaim.py`). Its author's notes:
1. Delete the `place()` calls for camps outside your story: all of them run at import, and `walk()` and
   `between()` raise "walked off the line" if a place falls off the trace. Every `move(to, frm)` takes
   its `via` from the chart's line between two existing places.
2. The 1913 chart's return dates 19 to 31 occur twice (January and February). `mark()` searches only
   after the chart's "Feb. 1st" mark: for January camps pass `side='return'` and change that anchor, and
   for the outward journey use the outward marks (27 November to 17 January).
3. Use the chart's dated marks only up to 1 March. From 2 March place camps by Scott's running distances
   with `walk(depot, miles, north=False)` measured back from the next depot; use journal latitudes for
   the Middle Barrier and Southern Barrier depots and One Ton (79 degrees 29) through `on_line()`.
4. Conditions are drawn over the whole chart: in a shot that frames another party give no conditions
   the polar party did not have, and say the other party's weather in the text and caveat. Elements
   carry into the next shot, so give such a shot its own reading where a claim has one.
5. Gauges: one unit per label ("Food (days)", "Food (meals)", "Oil", "To the next depot"); they start
   empty in each scene, so restate what a claim still supports on a scene's first shot; clear a count
   the moment a claim no longer supports it (`clear(label)`).
6. Keep `when` moving forward from shot to shot.
7. Give the hurts recorded before the order as FALLs in the first shot, dated in its caveat.
8. The stage refuses HIGH claims that are only SOURCED: `--needs` lists them. Before mkverify, move loose
   batches and ballots in research/<id>/verify/ into a new roundN folder.
9. The last tent is at -79.661, 169.52 in all three briefings (11 miles back from One Ton along the line).
