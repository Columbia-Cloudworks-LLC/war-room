# Fact-check: terra_nova_pole_party_1912__british (26 November 2026)

Independent audit against research/terra_nova_pole_party_1912__british/dossier.json and the saved texts in
research/terra_nova_1912__common/texts/. Decision moment: Scott's tent at Camp 55 (87° 20' 8'' S by his observation)
on the evening of 2 January 1912. Everything of 3 January or later is hindsight, and so is anything only the other
tent, the base or the Norwegians knew. (scope.md still says 3 January at 87° 32'; the briefing, the dossier and the
manifest all use the evening of 2 January, which is right: Scott's 3 January entry says "Last night I decided to
reorganise", and Wilson's diary of the 3rd says Scott told them "last night".)

## Checked
- All 6 nodes (60 sentences) against the quotes of their claims and against the journal itself
  (scott-journals-vol1.txt lines 12232-12242, 13487-13600, 14013-14700, 15086-15560) and the diaries Cherry-Garrard
  prints (worst-journey.txt 15590-15760, 19975-20000).
- Titles, summaries, crosshair labels, the 15 features (labels, positions, confidence, allegiance), the 4 advisors
  (rank, post, ages 39 / 31 / 35 / 28 against the birth dates in c282, c288, c297, c305), the gate (prompt, three
  choices with rationales and outcomes, historicalOutcome, 6 ground-truth pairs, 7 corrections, 3 unplotted reveals)
  and the editorial note.
- All 11 reconstructed papers line by line against the claims named in make_staging.py (units of four, the two
  teams, the transport's ends, the plateau marches, the plan and weights, the depots, sky and wind, the sledges, tent
  and ski, the journal on Amundsen, 1 and 2 January): every quoted phrase is in its claim's quote; the units and
  dates are the journal's. 7 archival photographs and 2 Shackleton maps: titles, captions, dates and licences against
  the catalogue quotes (all of 1911 or 1909; nothing of 3 January 1912 or later before the gate: no Pole photograph,
  no Norwegian tent, no 1913 chart). 2 weather pictures (kind, place, day, heading). All 60 beats.
- Portraits and flag against their catalogue claims.
- The replay, 32 shots in 10 scenes: text, caveat, `when`, events, `elements`, `conditions`, `gauges`, roster FALLs,
  advice (both `said` strings are verbatim substrings of their nodes), `otherwise` (three sentences), `result`.
  From 8 February compared day by day with the Buckley replay and from 10 March with the Barrier replay
  (figures, places, Oates's dating).
- 50 figures opened in the journal text, all right in number, unit, sign and day unless listed under Changes:
  21 Dec Camp 43 85° 7', 163° 4', about 8000 ft, -2°; 26 Dec average of 13'; 27 Dec 13 1/3, camped 6.45; 30 Dec 11,
  -10°, 6.30 and 7.15; 31 Dec -10°, about 9126, exactly 7 by 1.30, 86° 56', obs. 86° 55' 47'' / 165° 5' 48'',
  about 100 lbs., 10 P.M., five of us; 1 Jan -14°, 5 1/2 and 11.3 by 7.30, 170 miles; 2 Jan -17°, -11°, about 9980,
  87° 20' 8'', 160° 40' 53'', before 8 till 1, 2.35 to 6.30, 13 miles; 3 Jan -17°, minimum -18.5°, 5 1/2 units,
  a trifle over 12, Lat. 87° 32'; 4 Jan -17°, lunch -16.5°, 6.2 by 1.15, 12 1/2 by 7 P.M.; 5 Jan -14.8°, -23.5,
  87° 57' / 159° 13', 7.4, 12 1/2; 6 Jan 10 1/2; 7 Jan 5 miles in over four hours, force 2 to 3; 8 Jan noon -19.8°,
  -25°; 9 Jan 6 1/2, 88° 25' (reckoned), -4°, -7.2°; 10 Jan 88° 29' / 159° 33', one week left, eighteen days, 10.8;
  15 Jan nine days, 27 miles, -25°, -27°; 16 Jan -23.5°, 89° 42'; 17 Jan -22°, -21°, head wind 4 to 5, 7.4,
  89° 53' 37'', 6 1/2; 18 Jan tent 2 miles from camp, about 1 1/2 from the Pole, 1/2 to 3/4 of a mile, 3/4 mile north;
  20 Jan 9.3 in 5 h 20 m, 4 days picked up, 7 days and 55 miles; 30 Jan 19 miles, tendon, two finger-nails;
  2 Feb 9 miles by lunch; 7 Feb a full day's allowance short; 3 Nov 1911 Hut Point; 4 Nov "Some 4 miles out", half a
  mile beyond; 21 Nov 80° 32'; 24 Nov eight marches; 28 Nov four bags of 30 lbs.; 1 Dec 82° 47'; 2 Dec 83°;
  26 Nov 81° 35'; 5 Dec +27° and +31°; 17 Feb 1911 79° 29', 7 weeks' bags for 1 unit, 8 1/2 gallons oil;
  22 Feb 1911 60 miles; 4 Dec 100 miles or so; 10 Sep 1911 three units of four; 20 Dec 12 units and eight men.
  Lashly 30 Dec (ski depoted), 1 Jan (180 miles), 2 Jan (over 10,000 feet, 196° F) and Bowers 22, 27, 28 Dec checked
  in worst-journey.txt.

Statements: about 340 atomic statements. OK about 300; OVERSTATED 19; LEAK 0 found in transcripts (the fog holds:
no unfitness before the gate, Bowers in the other tent, the Norwegians SUSPECTED at the Bay of Whales as of
February 1911); WRONG MOUTH 2 (Bowers's diary words in Wilson's mouth; a 1922 author's detail in Edgar Evans's);
WRONG DAY 2 (the last motor "broke down on the sixth"; Oates's going out "16 or 17 March"); UNSUPPORTED 6 (cut or
narrowed); UNCITED 2 (c008 on choice five; c517 on the Middle Barrier correction and replay shot, added).

## Changes
| Where | Before | After | Why |
|---|---|---|---|
| spec: Wilson's post | "a doctor of St George's Hospital" | "a doctor trained at St George's Hospital" | c282: he studied medicine there |
| spec: wilson_men s6 | "have hauled on foot since the last one broke down on the sixth of November" | "...since the last one broke down: you found it on the sixth of November" | The 5 November entry already sees "the deserted motor" as dots to the south and quotes Evans's note of the 2nd; the 6th is when Scott reached it (c359) |
| spec: wilson_men s7 + anchor | "Bowers asked me whether our sledge ran easily: theirs, in his words, was nothing but a desperate drag" | "Bowers asked me whether our sledge ran easily, and I told him it did" | "a desperate drag" is Bowers's diary (c833), not something Wilson heard; anchor now 'whether our sledge ran easily' (still to evans_gear). The paper keeps the line, marked (B) |
| spec: oates_march summary | "Motors abandoned on 4 and 6 November"; "back from the top of the glacier"; "eleven to thirteen miles a day" | "found abandoned"; "from 85 degrees 15"; "seven to thirteen and a third" | c358/c359 date the finding; c837 gives 85° 15'; the 31st was 7 miles |
| spec: oates_march s5 | "shot one by one as the forage ran short" | "shot one by one" | cause is glue: only Victor's entry gives the forage as a reason (c371) |
| spec: oates_march s8 | "from the top of the glacier" | "from eighty-five degrees fifteen" | c837 |
| spec: bowers_log s5 + anchor, summary | "the food never gets enough heat"; "Overcast for the first time" | "does not get enough heat"; "Slightly overcast" | Lashly: "we don't get enough heat in our food"; Scott: "slightly overcast" |
| spec: evans_gear s5 + summary; c838 dropped from the node | "stripped the twelve-foot sledges ... on new runners brought for the purpose" | "the sledges were stripped, and Crean and I built them up again as ten-foot sledges" | The twelve-foot sledges and new runners are Cherry-Garrard's 1922 account (he had turned back on 22 December); Evans's report may state only what the diaries of the day record. The gear paper keeps the line, marked (C, 1922) |
| spec: choice five claims | without c008 | adds c008 | "food for four men by the week" is c008 |
| spec: choice four outcome | "Lieutenant Evans had symptoms of scurvy"; "Crean walked 34 miles ... for help"; "five men ate ... in about four" | "by his own account"; "for help" cut; "would eat" | c066 is Evans's own book; c069 is a reckoning, not an event |
| spec: choice four_bowers outcome | "on 20 January Oates feeling the cold"; "he wished that Scott had taken only a four-man party, and Lashly" | "Scott thought Oates was feeling"; Cherry-Garrard's words quoted | c049 is "I think"; c074's wording is ambiguous, so quoted |
| spec: historicalOutcome | the record "naming Amundsen's party"; "Oates walked out ... on 16 or 17 March"; "Lieutenant Evans carried in ... with scurvy" | the record "naming five men" (Scott's entry of 18 January); Oates went out on the morning the entry headed 16 or 17 March calls "yesterday" (c225 added to the gate); "ill with what he himself called scurvy"; Crean on foot | the brief's dating, as the Buckley and Barrier replays now have it; Evans's scurvy is his own account |
| spec: groundTruth 1 | oil short "at the Southern Barrier, Middle Barrier and Mount Hooper depots" | oil at the first two; at Mount Hooper "Shortage on our allowance all round" | c408 does not name oil |
| spec: groundTruth 2 | "on 20 January Oates was feeling" | "Scott thought Oates was feeling" | c049 |
| spec: groundTruth 3 | believed "since the last motor broke down on 6 November"; actual unattributed blizzard and scurvy | "broke down; Scott found it on 6 November"; "By Lieutenant Evans's own account (1921)" | as above |
| spec: groundTruth 4 | | "(Amundsen)"; "On 18 January" | attribution and the day of the record |
| spec: Middle Barrier correction | "oil short, scarce enough for the 71 miles" | Scott's words quoted; c517 added for the 1 March arrival | quote; the arrival date had no claim listed |
| spec: One Ton correction | "The dog party left food here for five men for over a month" | "When the dog party left on 10 March 1912, One Ton held man provisions for a party of five for over a month (Atkinson)" | c581: the dogs left two weeks' supply; the month is the depot's total |
| spec: feature depot_mid label | "Mid Glacier Depot" | "Depot of 18 December" | The name is the 1913 book's (c512, hindsight) and Scott's of February 1912; c696 (Cherry-Garrard, present) names no depot. The note now says the book calls it the Mid Glacier Depot |
| spec: editorialNote | "Lieutenant Evans's South with Scott puts it at Camp 55"; "Wilson's says nothing of the men"; "left no free words of this night"; "(Scott's flyleaf gives Evans 37, Oates 32)"; "Bowers ... grew up in England"; Shackleton's maps "the best the party had of this ground"; 486 words | Camp 55 from Scott's own entries; "the extracts of Wilson's that Cherry-Garrard prints say nothing of the men's condition"; the reports "state only what Scott's journal and Bowers's and Lashly's diaries record"; "No unfitness the journal records later is told before the order"; "left no free record written that night"; flyleaf cut; "grew up in England" cut; "whether Scott carried either is not recorded"; 436 words | c020 (South with Scott on Camp 55) and c007/c088 (the flyleaf) are HIGH and unverified; "grew up in England" has no claim; nothing says Scott carried the 1909 maps (the Buckley note already says so); length |
| staging: wilson_men s6 | MOVE Hut Point to the motors "motor party on foot from here", then MOVE to Mount Hooper "met in 80° 32'" (21 November) | POINT at the motors, "last motor found: on foot from here", the sixth of November | the sentence names neither Hut Point nor the meeting at 80° 32'; also cleared the overlap flag. Re-shot and looked at |
| staging: table_men title | "The second team, as the journals record it" | "The two teams, as the journals record them" | its 10 December row is Scott's own team |
| portraits | Wilson dated "November 1911"; flag sourced to Wikipedia | "c. 1911"; Wikipedia removed from the flag's sourceIds and from p_flag_uk's evidence and text | catalogue says c. 1911; Wikipedia is not citable (same fixes as the Barrier check) |
| replay shot 2 | "brought Bowers into his own tent" | "Bowers was to come into his own tent" | c021: "Bowers is to come into our tent" |
| replay shot 5 | "loose sandy snow gave them five miles in over four hours" | the morning on loose sandy snow; the afternoon's five miles | the sandy snow is the morning, the 5 miles the afternoon (c431) |
| replay shot 11 caveat | "The five signed the Norwegians' record were ..." | "The record, in Scott's entry of 18 January, names ..." | c061: the record names five men; "signed" is not in it |
| replay shot 17 | "from seams of coal Wilson picked plant impressions" | "Wilson picked plant impressions out of the coal" | as the Buckley replay (c122) |
| replay shot 20 | "They passed the Lower Glacier Depot" | "slept five hours at the Lower Glacier Depot and came on to Shambles Camp" | c514 |
| replay shot 21 | "Lieutenant Evans had scurvy"; caveat "Scurvy is not stated of the polar party." | "was down with scurvy, by his own account"; the caveat sentence cut | c066 is Evans's book; the cut sentence is an unsourced negative (the Barrier check cut the same) |
| replay shot 23 | when "2 to 3 March" | "1 to 3 March", c517 added | they reached the depot on the 1st |
| replay shot 24 caveat | "on four of the six days ... impossible"; "orders found in Wilson's sketchbook asked them ..."; "What Scott meant the dogs to do is disputed." | Cherry-Garrard's words ("either impossible or such that the chance of seeing another party was nil"); Atkinson's injunction and "merely to hasten ... by no means as a relief" (c571 added); "Turney (2017) quotes orders in Wilson's sketchbook"; the "disputed" sentence cut | the Barrier check's fixes, same claims |
| replay shot 25 | "With a week's food and only three or four days' fuel, Oates could no longer pull" | "They had a week's food and ... fuel, and from the sixth Oates could no longer pull" | glue; c455 is the 4th, c209 the 6th |
| replay shot 26 | "a gale stopped them" | the W.N.W. wind rose as they broke camp and after half an hour they camped | c457; as both sibling replays |
| replay shot 27 | "Scott had Wilson hand out thirty opium tabloids"; "fifty-five miles"; "hands were now as useless as his feet" | "practically ordered Wilson to hand over the means"; "about fifty-five miles"; "next day ... pretty well useless" | c218, c459, c221 (12 March) |
| replay shot 28 | when "16 or 17 March"; -40° shown that day; gauges left from 11 March (7 days' food, 55 of 55 miles) | when "15 or 16 March", caveat on the "yesterday" dating; -40° kept in the caveat as the day Scott wrote, the thermometer element removed; food and miles gauges cleared | c225, c461; as the Buckley and Barrier replays; the stale gauges showed in the screenshot |
| replay shot 30 | caveat "one or two meals"; gauge "Food (meals) 2 of 4" | Scott's "only one or two of food left", "he does not say one or two of what"; meals gauge removed | c235's quote has no "meals" (the Barrier check's fix) |
| replay shot 31 | "drifted up like a cairn" | "partly snowed up and looking like a cairn" | c554 |
| replay shot 32 caveat | "kept at Wilson's request" | "kept, he says, at Wilson's request" | Atkinson's statement (c162) |
| replay result | "the three sent back from Camp 56" | "on 4 January" | they parted on the march of the 4th |

## Restorable by verification
- c020 (Evans, South with Scott: "on the next evening at Camp 55 Scott decided ..."): would let the note cite a second
  witness for Camp 55.
- c007 / c088 (Scott's flyleaf: "Self 43, Wilson 39, Evans (P.O.) 37, Oates 32, Bowers 28"): restores the note's
  disclosure that the flyleaf gives Evans 37 and Oates 32 against the reference works' 35 and 31.

## Agreement with the sibling replays
- Same day, same figures from 8 February on (Buckley) and 10 March on (Barrier): 8 Feb -11/-5/0 and 9.2; 11 Feb
  -6.5/-3.5, twelve hours, three meals into four; 13 Feb -10°, 3 1/2 days; 19 Feb -16/-17; 22 to 23 Feb SE drift and
  the cairn; 24 Feb ten days; 27 Feb -33/-37, 31 miles, 3 days' fuel, 6 days' food; 29 Feb NW 4, -30°; 2 Mar 71
  miles; 4 Mar -20°, a week's food, 3 to 4 days' fuel, 42 miles; 7 Mar 16 miles; 10 Mar W.N.W., half an hour;
  11 Mar 30 tabloids, 7 days, about 55; 13 Mar -37°; 14 Mar -43°; 18 Mar N.W. 4, -35° the day before; 19 Mar 15 1/2,
  2 days' food, a day's fuel, -40°; 21 Mar within 11; the last camp 11 miles from One Ton. Oates's going out is now
  dated 15 or 16 March in all three.
- Not fixed (other briefings; for the caller): the Buckley replay still has the "Food (meals)" gauge and "one or two
  meals" (22 and 23 March), "so drifted up that it looked like a cairn" (12 November), and "on four of the six days
  they waited the weather made travelling south impossible or useless" (4 March), which the Barrier check corrected;
  and the Buckley gate's historicalOutcome still says Oates "walked out into a blizzard on 16 or 17 March".

## Not done, and not checkable
- No new claims added. `check:sources` passed (782 live claims, every usable claim's quote found or verified; loc.gov
  403, spri.cam.ac.uk unreachable, the SCAR gazetteer empty without a browser, as before).
- The replay was not re-shot (`npm run shoot:replay`); only wilson_men sentences 5 and 6 were re-shot. The other
  photographs and the portraits were not reopened image by image; their catalogue claims were checked.
- The Shackleton maps' hold-out figures (0.5 to 1.2 km, 1.0 to 5.2 km) were taken from the earlier fits, not re-measured.
- scope.md (3 January, 87° 32') is out of date against the briefing; it was left as written.

## Skin rendering (not fixed: src/)
- The introduction says "4 staff officers are waiting to report": Wilson, Oates, Evans and Bowers were not staff officers.
- The chart legend lists "The Norwegian party, located / probable / unconfirmed" and "Notional (cover plan)": military
  wording, and there is no cover plan here (also seen in the Barrier check).
- The commander card prints the rank twice ("CAPTAIN / ROBERT FALCON SCOTT / Captain").
- The replay roster lists Lieutenant Evans, Lashly and Crean from the first shot to the end, with no sign that they
  are on their own journey north after 4 January; the replay legend says "Camp, struck" for the last tent, which was
  never struck.
- Gauges carry from one shot to the next unless the data clears them: before this audit, Oates's going out showed
  "7 of 10 days' food" and "55 of 55 miles" from 11 March.
- Three pencil labels overlap depot plots on oates_march sentences 5, 7 and 8 (long MOVEs from Hut Point); the
  ponies' MOVE starts at Hut Point though its sentence says "from the twenty-fourth of November".

depth.py after the audit: MISSING nothing; LOW against the corpus: anchors per node (2.3). Editorial note 436 words.
