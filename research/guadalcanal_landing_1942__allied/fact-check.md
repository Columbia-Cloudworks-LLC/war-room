# Fact-check: guadalcanal_landing_1942__allied

Checked every advisor, node (title, summary, transcript, crosshair label), map feature, exhibit line/row/caption, beat gesture note, the gate (prompt, three choices, historicalOutcome, five ground-truth pairs, groundTruthMap) and the editorialNote against the usable dossier claims, and re-read the HyperWar pages (Hough ch. VI-2, VI-1, VI-4; Miller ch. IV) for context. Roughly 105 atomic statements: about 74 OK, 14 OVERSTATED, 0 UNCITED, 4 LEAK (hindsight in the fog), 11 UNSUPPORTED.

Edits were made in spec.py, staging.json and exhibits.json, then build.py, `npm run stage`, validate:corpus, typecheck. check:sources reports every usable claim trusted.

## Changes

| Where | Before | After | Reason |
|---|---|---|---|
| ops_ships s2 | "...aboard McCawley last night" | "last night" dropped | Only c001 (HIGH, unverified) gives the night of 8 August; no usable claim |
| ops_ships s5 | "The danger the staff rate most immediate..." | "You judge the most immediate danger to be..." | c014 attributes the judgement to Vandegrift, not the staff (OVERSTATED) |
| ops_ships summary | "the carriers are gone" | "being withdrawn" | c003 says withdrawal agreed, not completed |
| log_supplies s4 | "before a single power shovel... has come ashore" | "before the power shovels... have been unloaded" | c009/c050 do not say none at all (OVERSTATED) |
| log_supplies s5 | radars/guns "still aboard" | "have not been brought ashore" | c010 says not brought ashore |
| log_supplies s6 | "only eighteen spools of barbed wire on hand" | "eighteen spools... and a little salvaged from the coconut plantations" | c054 adds salvaged wire (OVERSTATED) |
| log_supplies s8 | "a great deal... piled on the landing beach, east of here" | sentence CUT (beat, anchor, and the "Supplies on the beach" crosshair label also changed) | LEAK/UNSUPPORTED: only c148 (HINDSIGHT, Hough's "Hindsight now makes it clear") speaks of congestion; no AT_THE_TIME claim |
| log_supplies / intel_enemy summaries | "no heavy earth-moving plant, no radars..." / "Far fewer Japanese" | "not unloaded / not brought ashore" / "A smaller force" | c030 says "obviously smaller", not "far fewer" |
| ops_airfield s4 | "without our own heavy equipment... went away in the ships" | "battalion's equipment is inadequate, because the ships withdrew before the power shovels... were unloaded" | c050 wording |
| ops_airfield s6-7 | "It has no radar behind it..." and "Until aircraft can use this field, our air and surface defenses are inadequate." | "The Third Defense Battalion's radars were not brought ashore before the ships left." Last sentence CUT | The source line ("defenses... were to be inadequate for many weeks") is Miller's hindsight, and "until aircraft can use this field" is not in any claim; "no radar behind it" overreaches c053 |
| ops_ground s3 | "...before they can be reinforced" | cut | UNSUPPORTED |
| ops_ground s4 | "only part of the reinforced division is here... supply" | "only about ten thousand men in the Lunga area" | Phrase came from c144, a HINDSIGHT judgement; c038/c045 give the 10,000 |
| ops_ground s7 | "the supplies on the beach must be moved, and the airfield finished" | "the airfield has to be finished" | Supply-moving is unsupported at the time |
| site_tulagi label | "6,075 Marines" | "6,075 men" | c045 says personnel, not Marines |
| beach_line rationale | "get the supplies off the beach" | cut; reworded to c062/c032 | UNSUPPORTED (no claim that supplies were moved) |
| strongpoints rationale | "cannot hold every yard... cover the inland side" | restates c143 only | Invented advantages |
| attack_west rationale | "Destroy him... before he is reinforced" | restates c030/c032/c018 | UNSUPPORTED |
| beach_line outcome | "the real danger... was the supply"; "No counter-landing came against the beach line"; "small force"; "could take aircraft" | Hough's quote attributed in his own words; Ichiki echelon of about 1,000 at Taivu Point, force at the Ilu destroyed 21 Aug; "might be used by 36 fighters and 9 scout bombers, though no ground crews were then present" | Counterfactual overstatement and an absence claim no claim supports; c106 wording; c071 added |
| historicalOutcome | "led a patrol out after dark... lost with it"; "finished"; "first ships to return" | "decided to lead a patrol himself and was listed missing in action on 12 August"; "work on the airfield went on"; "first ships to reach Guadalcanal after the landing"; gate now cites c062, c050, c103, c183, c109, c108 | c183 gives neither "after dark" nor "lost with it" |
| groundTruth 1 | "No landing came against the beach line... real risk was air attack" | Taivu/Ilu facts (c134, c137, c071) plus Hough's conditional, labelled hindsight | Same |
| groundTruth 5 | believed: "The division did not know how the enemy rated it" | believed: "A Japanese counter-landing was a distinct possibility" (c017) against c171 | The old "belief" was an unsourced negative |
| correction front_beach | "The line was held, but no landing came against it." | Taivu landing and Ilu destruction (c062, c134, c071, c137) | Unsupported |
| doc_ships_leaving line 1 | Turner "...With air support sketchy, no way to know" (read as Turner's words) | "McCawley conference: Turner... must withdraw the transports. Air support sketchy; no way to know..." | Mixed c041 and c044 |
| tab_supplies | "Wire on hand: 18 spools" | "Barbed wire: 18 spools, and a little salvaged from the plantations" | c054 |
| doc_airstrip | "largely intact"; "went away in the ships"; "Until aircraft can use the field..." line | "fled without destroying their installations, including the nearly completed runway"; "not unloaded before the ships withdrew"; last line cut | Follows transcript and claims |
| doc_three_ways | "Only part of the division is in the perimeter... supply precarious"; caption said all three options were from the histories | "About 10,000 troops available in the Lunga area"; caption says the third option is posed here and unrecorded | c144 is hindsight; the third option is not in any source as weighed |
| staging beats | focus on Tulagi for the Turner sentence; POINT at Lunga Point for the transports; supplies-on-beach gesture; "move the supplies" gesture | removed or reduced to a point at the airfield; log_supplies and ops_airfield lose their last beat | The sentence does not name those places; sentences cut |
| photo caption | "later than this morning" | "this afternoon" | The setting is the afternoon |
| editorialNote | silent on these | adds: Miller 2,600 ft vs Shaw 2,000 ft runway; the third option is not recorded as weighed; Goettge's rank follows the Marine histories | Required by the brief (item 5) |

## Checked and left alone
- Advisors: ranks (Shaw, Hough command list), ages 47/46/44 compute correctly from the birth dates (Thomas 29 Oct 1894, Goettge 30 Dec 1895, Pate 11 Feb 1898).
- All numbers and clock times: 10,000 / 6,075; 60 days, 10 units, 37 days, 4 units; 5,275 and 8,400; 9,600 yards; 2,600 ft and 196 ft; 7 August order (the order was issued at 2200 on 7 August); photograph catalogue record and licence (the image shows the walls-less Pagoda and Savo; afterTheFact true).
- Debrief figures (30 days, two meals a day on 12 August, 17 days, 15 and 20 August, 2,230, Ichiki, 22 air miles) match their quotes. Counterfactual outcomes are attributed to Hough or Zimmerman, or say outright that the outcome is unknowable.

## Not resolved
- **Grassy Knoll marker.** `site_grassy_knoll` is plotted at Mount Austen's true position. No usable claim gives coordinates, and c037 (the true position, six miles southwest) is HINDSIGHT. It is confidence SUSPECTED, and Hough does equate Mount Austen with the "Grassy Knoll". The staff did know it was far inland, so I left it, but it is borderline.
- **Hasty positions already established.** Miller says "by the afternoon of 9 August hasty positions had been established" and Hough has the Lunga line ordered on 7 August, so the "decision" at the gate is partly after the fact. The editorialNote says no staff conference is recorded; I did not add Miller's remark (no usable claim).
- **Zone_enemy_west position.** Plotted between the Matanikau and Kokumbona. Miller gives that as the August belief, so it is consistent with c018, but the same area is the c068 hindsight finding, so the verdict AS_PLOTTED is trivially true.
- **"The threat is from outside."** Interpretive framing of c017/c032; kept.
- **Photo title** uses the name "Henderson Field" (given 10 August); it is the archive's title and the photo is marked afterTheFact.
- check:sources: c010 and c068 first-listed quotes do not match the page exactly (punctuation and page-break artifacts; the sentence is on the page), but each has other quotes that match.
