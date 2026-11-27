# Author brief (Hiroshima and Nagasaki, 1945)

Your brief is research/civil_war_49bc__common/author-brief.md, read in full and followed, with every
path under `civil_war_49bc__common` replaced by `atomic_bombings_1945__common` (the helpers are
copied here: show.py, addclaim.py, retag.py, cut.py, copyclaim.py, mkverify.py, build.py; this
build.py is the Wannsee copy and understands `document`, `records` and `notice`: read
research/wannsee_1942__interior/spec.py for how they are written) and with the differences below.
Where that brief speaks of Roman matters, the list here replaces it. Read CLAUDE.md first,
especially "A document may do the briefing" and "No softening", and both scope files.

## The owner's rulings (26 November 2026): do not reopen them
- Hiroshima: the user sits in President Truman's chair at Potsdam, 24 to 25 July 1945, as the
  order goes out. Stimson, Marshall and Byrnes report; Groves's report on the Trinity test and
  Bard's memorandum of 27 June are documents read aloud.
- Nagasaki: the user sits in Major Sweeney's seat in Bockscar over Kokura on 9 August 1945.
- After the order, one telling cuts between the strike aircraft, the city, Tokyo and Allied
  command by the clock (another agent writes the replay; you write the briefing and the gate).
- Nobody is drawn; recorded words are quoted; archive photographs of victims may be shown.
- No softening. In the project's own voice (notice, gate, debrief, editorial note) say what the
  bomb did in the plain words a source supports: killed, burned, crushed, died of radiation
  sickness. A document of the time is quoted in its own terms ("a war plant surrounded by workers'
  houses", "a purely military target", "psychological impression") in quotation marks or as "the
  minutes say", and the gate then says what the terms covered. Do not editorialise either way: no
  verdict on whether the bombing was justified is the project's to give. Where historians
  disagree (what ended the war; whether Truman understood the target), both readings are given in
  the gate, attributed by name, from free texts.

## Source kinds for this run
- PRIMARY: documents of the time whatever site hosts them (FRUS; Truman's diary as printed;
  Stimson's diary as printed in FRUS footnotes; the Target Committee and Interim Committee papers;
  the Handy order; Groves's memoranda; Ashworth's flight log and his message from Okinawa; Van
  Kirk's log; the Manhattan District's and the Strategic Bombing Survey's 1946 reports for what
  they themselves observed or measured; Father Siemes; Junod's account; Spitzer's 1946 book). A
  participant's LATER account (Sweeney 1997, Tibbets 1989, Olivi 1988, Truman's 1953 letter,
  memoirs quoted by FRUS) is PRIMARY only as what that person later said and is never AT_THE_TIME.
- OFFICIAL_HISTORY: Craven and Cate vol. 5; the Department of Energy's history. ACADEMIC: free
  full-text papers (Hasegawa 2007, Wellerstein 2020, MacEachin's CIA monograph). INSTITUTIONAL:
  the Truman Library, National Archives, National Security Archive headnotes, the Atomic Heritage
  Foundation, the two cities and their museums, RERF, the ICRC. SECONDARY: the rest, including
  Air & Space Forces Magazine (Correll), Wellerstein's blog, atomicarchive.com's own narrative
  pages, and the personal transcription of Stimson's diary at doug-long.com (a HIGH claim resting
  on that alone cannot be used: prefer the FRUS footnote printing).
- Two copies of one document are one witness. The Atomic Heritage Foundation's timeline and the
  National Park Service's page share one unnamed source: one witness.

## Timeframes: one scout set, two decision moments
Both dossiers were merged from the same scout files, so claim ids are the same in each. Each scout
claim carried `knownOn` (when the American side knew it) and `settimeframes.py` set AT_THE_TIME or
HINDSIGHT for YOUR moment (Hiroshima: the end of 25 July 1945; Nagasaki: 10:30 Japanese time on
9 August). That tag says only that SOME American knew it. Before the gate you may use a claim only
if the people in YOUR room knew it: for Truman, what the record shows reached him or the advisers
reporting to him; for the Bockscar crew, what they saw, were briefed on or had on board. A fact
Washington had is not a fact the crew had. Check each claim's text for who knew.
Claims you add yourself: `addclaim.py`, from c2001 for Hiroshima and c3001 for Nagasaki.

## What the scouts established (follow the dossier where it differs from the scope, the owner's
## pasted design or the popular story)
HIROSHIMA / POTSDAM
- NO RECORD SHOWS TRUMAN APPROVING THE ORDER. The order of 25 July (Handy to Spaatz) records the
  approval of Stimson and Marshall; it does not name Truman. Truman's diary of 25 July says "I
  have told the Sec. of War, Mr. Stimson, to use it so that military objectives and soldiers and
  sailors are the target and not women and children", that the target will be "a purely military
  one", and that it will be used "between now and August 10th". His 1953 letter says the final
  decision came on the voyage home. The handwritten "release when ready" note (about 31 July)
  released the public statement, not the bomb. The historical choice is therefore "let the order
  stand". THE OTHER TWO COURSES ARE POSED BY THE PROJECT from what advisers had argued earlier (a
  warning that named the weapon or a demonstration: Bard 27 June, the Franck Report, rejected by
  the Scientific Panel on 16 June and by the Interim Committee; holding the bomb while blockade,
  bombing and Soviet entry in mid August worked, with the invasion not due until 1 November): no
  document shows either put to Truman at Potsdam, and the editorial note and the gate say so
  plainly; their outcomes are "unknowable", with named historians' assessments where a free text
  gives one. The briefing's tier is TIER_3_CONTESTED.
- STIMSON left Babelsberg on 25 July: his report is as of 24 July (the timetable cable, "gave him
  his cue for his warning", Kyoto struck off and Truman's agreement, the dynasty sentence that
  Byrnes told him would be left out). MARSHALL: the 24 July briefing to the Combined Chiefs
  (shipping, about 500,000 troops on Kyushu), the 18 June minutes (1 November, 766,700 men, no
  casualty number for Kyushu beyond the Luzon comparison), 23 July "could not answer directly"
  whether the Russians were needed (that he thought not is Stimson's inference: say so). BYRNES:
  the declaration and the Emperor clause, the Togo to Sato cables, Stalin's "mid August". What
  Byrnes, Marshall or Leahy SAID to Truman about using the bomb on 24 or 25 July is not recorded:
  each reports only his own department's documented papers, and the note says their words are
  drawn from those papers. Leahy may be left out.
- THE TWO DOCUMENTS. Groves's memorandum of 18 July is read from the FRUS text (it reached
  Potsdam on 21 July; Stimson read it to Truman and Byrnes; "tremendously pepped up"). Bard's
  memorandum of 27 June was addressed to Stimson's office, not Truman; Bard left office on
  30 June; whether he saw Truman is disputed (attributed, gate or note). Each document advisor's
  nodes carry `records` (the man whose words the passage sets down).
- THE CABLES FROM TOKYO are quoted from FRUS, which prints the State Department's later
  translation of the Japanese file, NOT the wording of the MAGIC summaries Truman's party saw; say
  so. Truman's "telegram from Jap Emperor asking for peace" is his diary of 18 July.
- CASUALTY FIGURES. The planners' table (132,500 to 220,000) was deleted from the paper that
  went to the President; "a quarter of a million" to "a million" is Truman's 1953 letter with the
  million added by his staff. Before the gate: only what the 18 June minutes record. The rest is
  gate material, attributed.
- TARGETS. The Target Committee's summary of 10 to 11 May: the criteria, Hiroshima "AA", "adjacent
  hills which are likely to produce a focussing effect", "not a good incendiary target". (The 1946
  surveys found the city flat: gate.) Kyoto was struck off by Stimson and Truman agreed on
  24 July; Nagasaki was added on 24 July. Order of choice in the 23 July cable: Hiroshima, Kokura,
  Niigata. The chart plots the four cities of the order, Kyoto as struck off, Tinian, Kyushu and
  the invasion's date, the Soviet frontier only if a claim supports a plot.
- THE WEAPON: the gun-type bomb had never been tested as a whole; the implosion bomb was tested at
  Trinity; Groves's estimate "15,000 to 20,000 tons of TNT ... conservative".
- GATE AND DEBRIEF (hindsight, verified claims only): what happened on 6 August as the surveys and
  the city record it; the castle held the Chugoku Military District headquarters, not the Second
  General Army's; deaths as SEPARATE ATTRIBUTED ESTIMATES (Manhattan District 66,000 dead; the
  Survey 70,000 to 80,000; the city about 140,000 by the end of 1945), never one reconciled
  figure; schoolchildren on demolition work in the open; Tokyo's first knowledge of what the bomb
  was is put at Truman's statement 16 hours later; the Supreme Council first met on 9 August,
  after the Soviet declaration; the surrender; Hasegawa against Asada and Frank on what ended it.
NAGASAKI / BOCKSCAR
- THE CLOCK. Ashworth's log (as printed in the Army's official history and reproduced by the
  White Sands museum) gives take-off 03:47, rendezvous 09:00, left 09:50, Kokura 10:44, Nagasaki
  11:50, Yontan 13:51. Those fit Tinian time, one hour ahead of Japan, but no source labels the
  log's clock. The briefing gives times in JAPANESE time with the conversion declared in the
  editorial note, and words them "about". The moment is about 10:30 Japanese time, after the runs
  over Kokura.
- WHO DECIDED IS DISPUTED and stays disputed: Craven and Cate say the radar approach "ran counter
  to Sweeney's orders" and was made "on Ashworth's responsibility"; Correll has Sweeney proposing
  and Ashworth concurring; Ashworth and Olivi put it on Ashworth; Tibbets blamed both for the
  delay. The user is the aircraft commander: Ashworth reports as the weaponeer. The gate gives
  each account as its author's.
- OPTIONS. Recorded as on the table in some account: go to Nagasaki, the secondary (historical);
  what to do there if it too is covered: a radar drop against the visual-only order (what was
  done) is part of the historical outcome, not a separate choice unless the sources make it one.
  Carrying the bomb to Okinawa or dropping it in the sea: Ashworth's "the only alternative was to
  ditch the plane with the bomb" and Beser's "no sense dragging the bomb home or dropping it in
  the ocean" are the record. Another run at Kokura. Choose the three the record best supports and
  say in the note which were recorded as discussed and which are posed by the project. The Target
  Committee's rules of May 1945 (return to base if the aircraft is in good condition; radar only
  if essential; jettison in shallow water) are gate material: no record shows they reached the crew.
- FUEL: the trapped fuel is 600 gallons (Craven and Cate, Correll) or 640 (the Bulletin
  article): attributed. Fuel remaining over Kokura as the flight engineer gave it: only if a
  usable claim has it.
- KOKURA: cloud 3/10 in the log and message, 7/10 or 9/10 in Olivi's accounts; what hid the
  aiming point (smoke from the Yawata raid, haze, a smoke screen) was never determined: before the
  gate the crew say only what they saw ("smoke and haze"); the dispute is gate material. Flak and
  fighters: the strike message says "no fighter opposition and no flak"; later recollections say
  otherwise: before the gate, only as a usable claim words it, attributed.
- WHO SPEAKS. Only men aboard Bockscar, and only those with a sourced birth year (casting needs
  it): Ashworth (born 24 January 1912, Beverly, Massachusetts), Beahan (9 August 1918, Joplin,
  Missouri: 27 that day), Olivi (16 January 1922, Chicago); the gap scout may add Van Pelt,
  Kuharek, Buckley, Beser or Albury: run `show.py` for claims from t12. A man whose words over
  Kokura are not recorded reports only his station's recorded facts, and the note says so.
  Sweeney is the user. The crew had NOT been told of the Soviet declaration (Spitzer and Glines:
  told after landing): it is not in the briefing. No "typhoon" before the gate unless a claim of
  the time has it ("bad weather was predicted" is Craven and Cate's wording).
- GATE AND DEBRIEF: release about 11:02 Japanese time by the Manhattan District's account (other
  times attributed); the burst three quarters of a mile (Farrell) or 500 to 600 m (the city) from
  the aiming point, over the Urakami valley between the two Mitsubishi works; hills shielded the
  old town (the surveys' words); "several" shock waves; Okinawa with seven gallons (Correll) or
  under ten; deaths as SEPARATE ATTRIBUTED ESTIMATES (Japanese official figures in Craven and
  Cate 23,753 killed; the Survey over 35,000; the city 73,884 by the end of 1945); the prisoners
  of Fukuoka 14-B; Urakami Cathedral; Tokyo that day; Truman's order of 10 August that no more be
  dropped without his authority (Wallace's diary, Marshall's note).

## People and voices
- Hiroshima accents: Stimson `en-US` (New York), Marshall `en-US` (Uniontown, Pennsylvania),
  Byrnes `en-US-south` if the voice pool has one, else `en-US` (Charleston, South Carolina: say in
  the note that the voice does not attempt his speech). Roles: Stimson OPS (the weapon, the order,
  the targets), Marshall LOGISTICS (the invasion, the blockade, the forces), Byrnes INTEL (the
  cables, the declaration, the Russians); the documents take WEATHER only if no other slot is
  free: check how wannsee's spec assigns a document advisor's role and whether two documents can
  share the casting exception; if the four roles cannot hold three men and two documents, Groves's
  report takes a role and Bard's memorandum is read inside a node of the man who received such
  papers (Stimson), as a quoted paper, and the note says so. Ask nothing: decide, and report it.
- Nagasaki: all `en-US`. Roles: Ashworth OPS (the bomb and the orders), Beahan INTEL (what he can
  see of the target), the flight engineer or Olivi LOGISTICS (fuel), the navigator or radar
  operator WEATHER (cloud, the weather aircraft's reports, the radar picture), as birth data allows.
- Speech: US forces of 1945 use the Joint Army/Navy alphabet; "B-29" is written "B twenty-nine";
  times HH:MM; "kt" never (write "thousand tons of TNT"); "USS" before a ship's name is fine;
  `npm run validate:corpus` flags hazards.

## Charts
- Hiroshima briefing: `WESTERN_PACIFIC` (112 to 164 E, 12 to 42 N; about 5,000 km across at zoom 1;
  Japan's home islands want zoom 3 to 4, Kyushu zoom 8). Hand-set places are in
  src/components/skins/WWIIPlottingRoom/basemaps/westernPacific.ts. Potsdam is on no chart.
- Nagasaki briefing: `NORTHERN_KYUSHU` (129 to 132 E, 32.5 to 34.1 N; Kokura and Yawata want zoom
  8 to 12, Nagasaki zoom 15 to 20); the flight from Tinian is told, and shown by gestures to
  off-chart places only as the staging step decides.
- Coordinates: the dossier's coordinate claims (scout t11, each with an OpenStreetMap id), the
  basemap files' hand-set places, and `npm run -s gaz -- find NORTHERN_KYUSHU "<name>"`
  (also HIROSHIMA_BAY, and the `_WIDE` areas). Write research/atomic_bombings_1945__common/gazetteer.md
  entries for every place you plot (append; both authors share the file).
- All three charts show today's coast and rivers; the editorial note says so (reclaimed land at
  Hiroshima and Kokura, Kitakyushu's cities separate in 1945).

## Manifest and build
- Battles `hiroshima_1945` (title "Hiroshima: the order to use the bomb", date 1945-07-25,
  coordinates of Hiroshima) and `nagasaki_1945` (title "Nagasaki: Bockscar over Kokura", date
  1945-08-09T10:30, coordinates of Nagasaki), each one faction `american`. Tier TIER_3_CONTESTED
  for both. Japan is listed in research/opponents.json by the orchestrator, not by you.
- `notice`: each briefing carries one (three or four sentences): what the scenario is, whose chair,
  what the record is and is not, and that the telling after the order shows what the bomb did to
  the people of the city, with photographs of the injured and the dead.
- `build.py` writes `gender: MALE`, `eraSkinId: wwii-plotting-room`: right for this run.
- Phase one: write spec.py, build with `--draft`, and return the list of claims to verify
  (`verify-needed.json`) with any claim you had to add. Do NOT launch verifiers or other agents.
  Phase two (a later message): finish after the votes, validate, write report.md.
