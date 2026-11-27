# Author brief (Scott's polar journey, 1911 to 1912)

Your brief is research/civil_war_49bc__common/author-brief.md, read in full and followed, with every
path under `civil_war_49bc__common` replaced by `terra_nova_1912__common` (the helpers are copied
here: show.py, addclaim.py, retag.py, cut.py, copyclaim.py, mkverify.py, build.py) and with the
differences below. Where that brief speaks of Roman matters, the list here replaces it.

This is an expedition, not a battle. There is no enemy on the chart: the adversary is cold, wind,
surface, distance, hunger and fuel, and the briefing must make the user feel them through what the
tent knew: thermometer readings, miles made and miles to go, days of food in hand, each man's body.
`allegiance: ENEMY` is used for nothing British. The Norwegian party (decision A: unseen, believed
somewhere to the east; later: their tent and tracks as found) is the only ENEMY plot, at the
confidence the tent held it; NEUTRAL for depots, cairns and features of the ground.

## Source kinds for this run
- PRIMARY: the expedition's own record, whatever site hosts the text: Scott's journals (Scott's
  Last Expedition vol. 1, 1913), the diaries of Wilson, Bowers and Lashly as printed in
  Cherry-Garrard's The Worst Journey in the World (1922) and in vol. 1, the reports in Scott's Last
  Expedition vol. 2 (Atkinson and others), E. R. G. R. Evans's South with Scott (1921, a
  participant writing nine years later), Amundsen's The South Pole (1912), Simpson's Meteorology.
  Inside those books three voices must be kept apart and attributed: the diarist on the day; the
  1913 editor's notes (Leonard Huxley); the author's later judgement (Cherry-Garrard in 1922,
  Evans in 1921). Only the first is ever AT_THE_TIME.
- ACADEMIC: named scholars in free full text (Fogt and others 2017; Turney 2017; Chaloner and
  Kenrick 2015; Seward 1914; the Solomon and Stearns 1999 abstract). INSTITUTIONAL: SPRI, the
  Dictionary of Welsh Biography, the Antarctic Heritage Trust, service museums, OpenStreetMap, the
  SCAR gazetteer. SECONDARY: the rest.
- Publisher is the site hosting the text ("Project Gutenberg (text of Scott's Last Expedition,
  1913)", "Internet Archive (scan of ...)"). Two copies of one diary are one witness.

## Timeframes: one scout set, three decision dates
All three dossiers were merged from the same nine scout files, so claim ids are the same in each
(c001... up to the last scout claim). Each scout claim carried `knownOn`, the date the polar party
knew the fact, and `settimeframes.py` has already set AT_THE_TIME / HINDSIGHT for YOUR decision
date. Check the tag of every claim you use before the gate against the date in its text: a diary
entry later than your moment is hindsight for you even though the party came to know it. Claims
you add yourself get ids after the shared range and exist only in your dossier.

## What the scouts established (follow the dossier where it differs from the scope or the popular story)
- FIVE MEN, PLANNED FOR FOUR. Scott's journal of 3 January says only that he "decided to
  reorganise"; on 5 January he writes that cooking for five takes about half an hour longer, "an
  item I had not considered". The costs (food packed in units of four, a four-man tent, four pairs
  of ski for five) are Cherry-Garrard's 1922 list. Bowers came from Lieutenant Evans's sledge; he
  had depoted his ski on 31 December.
- NO HURT IS ON RECORD ON 3 JANUARY. Edgar Evans's cut hand first appears in Scott's journal on
  7 January; Oates's feet on 20 January. Nothing says Scott knew either on the 3rd. Lieutenant
  Evans's scurvy belongs to his return journey and was kept from the record by his companions.
- THE MOTORS did not "freeze": a big end broke and another cracked (4 and 6 November 1911); the
  third went through the sea ice on 8 January 1911. ALL THE PONIES were shot by 9 December 1911 at
  Shambles Camp, so Oates has had no ponies to manage on any of these dates.
- MOUNT BUCKLEY, 8 FEBRUARY. Scott's journal: lunch at 2 o'clock under Mount Buckley, then "I
  decided to camp and spend the rest of the day geologising". Wilson's diary (printed to 17
  February) records what he found; on 9 February he geologised for about half an hour more. NO
  SOURCE RECORDS THAT MARCHING ON, RESTING THE SICK OR LEAVING THE ROCKS WAS WEIGHED OR REGRETTED;
  "at Wilson's special request" is Scott's phrase of 16 or 17 March about keeping the specimens.
  The weight is Atkinson's 35 lb (Cherry-Garrard has 30 lb): found in November 1912, so HINDSIGHT
  for every briefing. On 7 February a full day's biscuit was found short at the Upper Glacier
  Depot. Evans's state from 4 February on is Scott's and Wilson's observation; that it was
  concussion is the editor's note.
- THE BARRIER, 11 MARCH. Scott's own record: Oates "practically asked for advice"; "nothing could
  be said but to urge him to march as long as he could"; Scott "practically ordered" Wilson to
  hand over "the means of ending our troubles", 30 opium tabloids apiece and a tube of morphine;
  the arithmetic "6 x 7 = 42", 55 miles to One Ton, seven days' food, 13 miles short. Oates asked
  to be left in his bag only about 15 March (hindsight for the briefing). Nothing records waiting
  for relief as weighed; on 10 March Scott wrote that the dogs "have evidently failed".
- THE OIL. Scott records the shortage at the depots of 24 February, 2 March and 10 March and says
  in the Message to the Public that he "cannot account" for it. The leather-washer explanation is
  the editor's and Cherry-Garrard's, after the event: gate only, attributed.
- SCURVY is in no diary of the five. It is not stated of the polar party anywhere in the briefing
  except, in the gate or the note, as a later dispute attributed to whoever raises it.
- THE COLD. Scott's readings are his; that they were "abnormal" is Simpson's judgement, how rare
  is Fogt's and Solomon's: gate only. Cherry-Garrard thought March's temperatures ordinary: say so.
- THE DOGS. What Scott ordered about meeting the party is disputed between Atkinson's and
  Cherry-Garrard's accounts and Turney's reading of Wilson's sketchbook: attributed, gate only,
  both sides given.
- Dates: from 20 February Scott's weekday names run a day behind his dates; dates are used as
  printed. The entry for Oates's death is headed "16 or 17 March". The Message to the Public is
  undated.
- The options the record does not show as weighed are posed by this project. The editorial note
  says so plainly for each, and their outcomes are "unknowable" unless a named author assesses them.

## People
- Ages, birthplaces and appointments are in the dossier (scout 4). Where two reference works differ
  by days (Edgar Evans: 7 or 9 March 1876), the age is the same: use it and cite both.
- Accents: Scott `en-GB` (Devonport); Wilson `en-GB` (Cheltenham); Oates `en-GB` (London, Eton);
  Edgar Evans `en-GB-wales` if the voice pool has one, else `en-GB` (Rhossili, Gower: say in the
  note that the voice does not attempt his speech); Bowers `en-GB` (born at Greenock, raised in
  England: `en-GB`, said in the note); Lieutenant Evans `en-GB`; Lashly `en-GB`; Crean `en-IE`.
- Roles (the app has four): Wilson INTEL (the doctor and the geologist: what is known of the men's
  bodies and of the rocks); Oates OPS (the march: pace, feet, what the men can do; before
  9 December 1911 the ponies were his); Edgar Evans LOGISTICS (the sledge, tent, ski and gear were
  his charge) in decisions A and B; Bowers WEATHER (he kept the meteorological log and navigated;
  he was also the stores officer, and in decision C, with Evans dead, he is LOGISTICS and the
  weather is read from Scott's own journal by whoever the record allows).
- Words. Wilson's diary survives to 17 February and Bowers's to 29 January (as printed);
  Oates and Edgar Evans left no diary of these days that is free online. A man whose words are not
  recorded reports only what Scott's or Wilson's journal records about his charge, in plain service
  language, and the note says so. EDGAR EVANS ON 8 FEBRUARY is recorded by Scott as failing and
  by 4 February "dull and incapable": he does not give a crisp staff report. His node is short,
  about the sledge and gear in his charge, and what is wrong with him is told by Wilson, the
  doctor, from what Wilson and Scott wrote. Do not write him a speech about his own courage.
- Scott is the user. His own later words belong after the gate.

## Chart
- THEATER `ROSS_BARRIER_TO_POLE`: a polar sheet (the skin's first), the 170 E meridian straight up,
  Ross Island at the top, the Pole near the bottom, the Bay of Whales at the right. About 1,400 km
  across at zoom 1. The whole Beardmore Glacier (about 200 km) wants zoom 5 to 7; the head of the
  glacier round Mount Buckley (30 km) zoom 40 to 50; the Barrier from One Ton to Mount Hooper
  (120 km) zoom 8 to 12; the plateau from 87°32' S to the Pole (280 km) zoom 4. `maxZoom` is 400.
  Longitudes: write every one as degrees east from 0 to 360 if it is west of 180 (the Bay of Whales
  is 196.5, not -163.5), so nothing ever crosses the 180th meridian; the Pole is lat -90 with the
  longitude of the place the plot or track comes from.
- Coordinates come from research/terra_nova_1912__common/gazetteer.md (scout 7 and the
  orchestrator) and `npm run -s gaz -- find ROSS_BARRIER_TO_POLE "<name>"`. A depot or camp the
  journals fix only by latitude is placed on the line of march at that latitude and is marked
  approximate (a SITE with `confidence: PROBABLE`, or a ZONE); the note says how such places were
  put on the chart. Depots and cairns are `WORKS` features with `work.kind` DEPOT or CAIRN, basis
  RECONSTRUCTED; the route already covered is a ROUTE; the miles still to go are another.
- The chart's ice, rock, crevasses and relief are today's; the Barrier's edge is not where it stood
  in 1911, and relief is drawn only north of 85° S. The note says so.
- Distances in the transcripts are in the journal's own miles (Scott's are geographical miles:
  say "geographical miles" once in each node that gives a distance, then "miles"); temperatures in
  degrees Fahrenheit as spoken then ("twenty below", "minus twenty"), latitudes as "eighty-four
  degrees fifty-nine south" only where a man would say it.
- WEATHER and ground: write the weather sentences so each can be staged from a claim (kind,
  strength, when, where, direction).

## Manifest and build
- Three battles in the manifest, in order of date: `terra_nova_pole_party_1912`,
  `terra_nova_buckley_1912`, `terra_nova_barrier_1912`, each with one faction `british`. Titles
  without a date: the orchestrator gives them in the task message. Tier: TIER_1_DOCUMENTED if the
  manifest's tier list has one for a decision recorded day by day by the man who took it, else the
  tier the orchestrator names.
- `build.py` writes `gender: MALE`, `eraSkinId: wwii-plotting-room` for everyone: right for this run
  (the skin is a placeholder drawn for a later era and for war; the note says so).
- Speech: `npm run validate:corpus` flags hazards. "P.O. Evans" is written "Petty Officer Evans";
  "Lieut." in full; "lbs" as "pounds"; "°" never; "R. 23" camp numbers are not spoken.
