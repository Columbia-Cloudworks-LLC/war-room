# Replay brief (Hiroshima and Nagasaki, 1945)

You write the replay (what happened after the order, played on the map) for ONE briefing; your
task message names it. Repo root: /home/viralarchitect/projects/war-room. Read CLAUDE.md ("After
the order comes the replay", "A document may do the briefing, and a deportation is drawn as such",
"No softening"), then research/replay__common/author-brief.md in full, above all its last section
"A city bombed, told by the clock": that is your brief. The engine pieces it describes are new
and were built for this run; research/atomic_bombings_1945__common/engine-brief.md says what each
does, and engine-shots/city-test.py is a worked (invented) example of every one.

## The owner's rulings (26 November 2026)
- ONE TELLING THAT CUTS between four viewpoints by the clock: the strike aircraft, the city,
  Tokyo, Allied command. One scene is one place; a cut is a new scene with its `place`.
- NOBODY IS DRAWN. No PEOPLE forces in or near either city, no FALL events there, no LOSS on a
  city. What happened to people is told in the shots' plain sentences, in recorded words
  (`shot.words`) and in photographs (`shot.exhibit`).
- RECORDED WORDS ARE QUOTED, verbatim from a claim's quote, with who, where they were and when
  the account was given. ARCHIVE PHOTOGRAPHS OF THE INJURED AND THE DEAD ARE SHOWN (the owner
  chose this): the `afterTheFact` exhibits in research/<id>/exhibits.json are yours to place.
  Use each at the shot it bears on, captioned by its catalogue record's own date and place; do
  not pile them up; an exhibit dated weeks later is shown on a shot that speaks of those weeks.
- NO SOFTENING, AND NO VERDICT. The project's voice says what the bomb did in the plain words a
  source supports: killed, burned, crushed, died in the following weeks of radiation sickness.
  It does not say whether the bombing was right. Where historians disagree (what ended the war),
  the telling gives the events and puts the dispute in a `caveat`, attributed.

## How it is told
- A GENERATOR, NOT A HAND-WRITTEN FILE. Write research/<id>/make_replay.py, which writes
  research/<id>/replay.json (places as "@key", `claims` in place of `sourceIds`). Edit the
  generator, never the json. Then `npm run stage -- <id>` and `npm run shoot:replay -- <id>`
  (and `--live 0.9` to see the flash, `--live 3` for fires and rain), read the PNGs, fix, repeat.
- THE CLOCK. Every shot whose time a claim gives carries `clock` in the place's own time with
  its offset: Japan 540, Tinian and Guam 600, Okinawa 540, Washington on Eastern War Time -240,
  Potsdam as a claim gives it, a ship at sea only if a claim gives its clock (else no `clock`
  and a `when`). `zero` is the bomb's release with its label. WHERE SOURCES DIFFER ON A TIME
  (Hiroshima: release 08:15:17 against 09:15:15 Tinian time, burst 08:15 by the city against
  08:16:02 by one timeline's conversion; Nagasaki: release 10:58 by the official history and the
  strike message's time group, explosion 11:02 by the city and most accounts; the Kokura log's
  unlabelled clock) the shot takes the time of the source its claim names and the `caveat` gives
  the other with its source. Never average, never pick silently.
- CHARTS. The flight is played on WESTERN_PACIFIC; the city on HIROSHIMA_BAY (Hiroshima) or
  NORTHERN_KYUSHU (Kokura and Nagasaki: the sheet reaches both; Nagasaki at city scale wants a
  frame of 8 to 12 km); Tokyo on WESTERN_PACIFIC with a close frame, or `offChart` if nothing on
  that sheet would be shown; Potsdam, Washington and the Augusta are `offChart` with their papers
  (the telegram, the statement, the diary) as the shot's exhibit or a reconstruction NOTE in the
  document's own words. Today's coast and rivers are on every chart: say so once in a caveat.
  If research/<id>/exhibits-maps.json exists (the map agent's georeferenced 1945 city plan), it
  may lie under a city scene only through a `ground` note or as a shot's exhibit: ask nothing,
  use it as an exhibit if it reads at the size shown.
- THE BURST. One DETONATE at the point under the burst as a claim places it (Hiroshima: the
  museum's 34°23'29" N 132°27'27" E over the Shima Hospital; Nagasaki: the city's hypocentre at
  Matsuyama-machi, OpenStreetMap's hypocentre park), `heightM` from a claim (say whose: 580 or
  600 m for Hiroshima, 500 m by the city for Nagasaki; other figures in the caveat), and `rings`
  ONLY at distances a 1946 survey gives, each lettered in the survey's own words and unit
  converted once to kilometres with the original in the label ("roof tiles bubbled: 4,000 ft"):
  see the gap scout's claims c864 onward (Manhattan District ch. 9 and 10, the Strategic Bombing
  Survey). Three or four rings, no more. No computed overpressure or burn rings.
- DEVASTATION. No surveyed outline was found with usable terms unless the map agent has traced
  one (research/<id>/georeference/*-outline.json): if it has, a SURVEYED DEVASTATION work with
  `tracedFrom`; otherwise RECONSTRUCTED works from the surveys' figures (Hiroshima: 4.4 square
  miles burnt out, the mean and maximum fire radii; Nagasaki: the valley, with the surveys'
  words on what the ridges shielded), each `unbuilt` and brought on by WRECK at the time the
  source gives. BURN events for fires where and when sources say; BLACK_RAIN on the Hiroshima
  shots whose claims give it (the city booklet's 08:30 to 12:45 against the Red Cross account's
  five minutes: attributed in the caveat). The aircraft are AIRCRAFT forces (label "Enola Gay",
  "Bockscar", "The Great Artiste"), their turn after release given as `via`.
- LENGTH AND SHAPE. About 26 to 34 shots, 800 to 1,000 words, in 8 to 12 scenes. Suggested arc,
  to be bent to what the claims support:
  HIROSHIMA: Tinian, take-off and the flight (2 to 3 shots); the city that morning: the alert and
  all-clear, who was out of doors (2); the run and the release (2); the burst, the first seconds
  and minutes on the ground (4 to 5, with words and photographs); the aircraft turning away and
  the strike message (1 to 2); Tokyo: the line gone dead, the hours without an answer (2);
  the fire and the black rain, relief from Ujina (3); the Augusta and the statement, sixteen
  hours on (2, off the chart); Tokyo 7 to 9 August and the Soviet declaration (2); a closing
  scene that counts the dead as SEPARATE ATTRIBUTED ESTIMATES in the tally and says what came
  next (Nagasaki in three days; the surrender) (2).
  NAGASAKI: leaving Kokura (1); the run-in on radar, the hole in the cloud, the release and
  the burst over the Urakami valley (4); the valley: the works, the cathedral, the Medical
  College, the prison camp, with words and photographs (5 to 6); the old town behind the ridge
  (1); the aircraft, the shock waves, fuel and Okinawa (3); Tinian, where the mission had been
  feared lost (1); Tokyo, where the council was sitting, split three to three, and the night's
  Imperial Conference (3); relief trains (1); Washington, 10 August: the order that no more be
  dropped without the President's authority (1 to 2, off the chart); the surrender; the dead as
  separate attributed estimates (2).
- `otherwise` (three sentences) names the order in fact given and why; for Hiroshima it says that
  no record shows the President giving an order at all: the directive stood.
- `advice` verdicts where a report's own words were borne out or wrong (Hiroshima: the Target
  Committee's "focussing" hills are not in a report, so no verdict there; "a purely military
  one" is the user's own diary, not an adviser's; Nagasaki: Beahan's and Ashworth's words on
  cloud and fuel).
- CLAIMS. Use only usable claims (VERIFIED, or LOW with a found quote). Many of the claims the
  replay needs were never voted on because the briefing did not use them (the minute-by-minute
  ground and mission claims: scouts t05, t06, t07, t10, t13). Write the replay from what you
  need, then list every HIGH claim it rests on that is not yet VERIFIED in
  research/<id>/verify-needed-replay.json and write batch files with
  `python3 research/atomic_bombings_1945__common/mkverify.py <id> <ids...>` named so they do not
  collide with existing ones (move or rename as needed and say what you did). The stage script
  will refuse the replay until they are voted: that is expected; return the list. Add a claim
  you need with `python3 research/atomic_bombings_1945__common/addclaim.py` (read its header).
- Survivors' accounts with usable terms: the Ministry of Foreign Affairs of Japan's testimonies
  (Public Data License; gap scout t13's claims), Father Siemes's account in the Manhattan
  District report, Dr Junod's account (ICRC), the Strategic Bombing Survey's interviews. Not
  global-peace.go.jp (reproduction prohibited).
- Do not launch subagents. Do not commit. Do not use `git stash`, `git checkout` or
  `git restore`. Another agent is staging the same briefing's reports at the same time: it owns
  staging.json, spec.py and portraits.json; you own make_replay.py and replay.json; both of you
  run `npm run stage`, which merges everything each time, so a failure about the other's part is
  not yours to fix (say so in your report).
- Final report: scenes and shots by title with their clocks; every exhibit and every `words`
  used and where; the claims awaiting votes; what the screenshots show that is wrong and that
  you could not fix in data (paths).
