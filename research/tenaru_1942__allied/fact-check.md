# Fact-check: tenaru_1942__allied

Method: every statement in advisers, 5 node transcripts/titles/summaries, 7 map features, 4 reconstruction exhibits, 2 archival exhibits, beat notes, decision gate (3 choices, historicalOutcome, 5 ground-truth rows, 2 corrections, 3 unplotted) and editorialNote was matched to the quotes of usable claims, and re-read against the HyperWar pages (Hough, Zimmerman, Miller) fetched with plain curl. About 120 atomic statements checked: ~101 OK, 9 OVERSTATED, 3 UNCITED, 0 hindsight LEAK in the briefing part, 6 UNSUPPORTED (cut or narrowed). All fixes made in spec.py / staging.json / exhibits.json, then build.py, `npm run stage`, validate:corpus and typecheck all pass.

## Changes
| Where | Before | After | Reason |
|---|---|---|---|
| ops_courses s1 | Brush "met and destroyed" a party; documents "leave little doubt" | "killed most of it"; "it appears ... there is little doubt" | OVERSTATED: 3 of 34 escaped (Hough); source says "appeared little doubt" |
| intel_brush summary | "startlingly accurate maps" | "startlingly clear" | OVERSTATED: Brush says "so clear as to startle me" |
| ops_line s6 | stream "can be crossed only at its mouth" | "the only place where crossing seems feasible is its mouth, over the sand bar, ... at low tide in dry weather" | OVERSTATED vs c075 ("seemed feasible", low tide, dry weather); also contradicted by the later crossing upstream |
| ops_line summary | flank "barely begun" | "has made little progress" | OVERSTATED vs c052 |
| intel_directions s3 | Company L attacked "under artillery fire" | "after an artillery preparation" | Ambiguous: source is Marine preparation fire (11th Marines) |
| Cates advisor | post "eastern sector" had no claim | added c072 (1st Marines on the right flank) | UNCITED |
| doc_brush_papers, tab_line, doc_state | sourceIds lacked Zimmerman | added ibiblio_guadalcanal_campaign_zimmerman | UNCITED (c008, c067, c072, c019 quote Zimmerman) |
| photo_henderson_7_aug caption | "the day of the landing and before the airfield was brought into use" | caption cut to what the catalogue says (U.S. Navy aerial photo dated 7 August 1942) | UNSUPPORTED |
| strike_east outcome | quote 'would become serious' | exact words 'would become a serious manpower shortage'; "already marching west" replaced by "had landed at Taivu Point two nights before, attacked at 0310 next morning"; unknowable statement made explicit | misquote; timing of the march not dated in sources |
| shift_east outcome | 'could not be ruled out' in quotes | paraphrase without quotation marks | not the source's words (c130) |
| strike_east rationale | "with one company" | "with part of one company" | OVERSTATED (Hough/Zimmerman: part of Company A) |
| shift_east rationale | maps show right of the line "is empty" | "nothing yet lies on the right of 1/1" | OVERSTATED vs c067 |
| sit_tight outcome | "stopped by 2/1 ... the rest followed and were held"; concentration "east of the river" | "a canister-firing 37mm gun ... helped stop the rush"; "appeared to be concentrated in a small area" | UNSUPPORTED/OVERSTATED (c091, c133); some Japanese actually got into the lines |
| historicalOutcome | Vouza "tortured ... left for dead", "Sergeant Major"; Marine losses 34 or 35 killed, 75 wounded; attack "was broken" | Vouza reached Pollock in time to tell him of the enemy (c144); losses cut; "nearly 800 killed" kept | UNSUPPORTED: c022, c098, c109, c141 are HIGH and never VERIFIED; gate also cited only c048/c051, so now cites c050, c077, c144, c078, c093, c095 |
| groundTruth row 2 | "Some 1,500 men of the second echelons left Rabaul" (read as Ichiki's alone) | names both Ichiki Force and Yokosuka 5th SNLF, "had not landed" | OVERSTATED (c105) |
| editorialNote | "weighed on 19 and 20 August"; silent on adviser presence, reconstructed rationales, schematic zone, source conflict | dates dropped; added disclosures for all four | note must own up to reconstruction |

## Findings left as they are
- Miller (c068) says HQ was "not even certain" a force had landed; Zimmerman says "reasonably certain". The transcript follows Miller and the editorialNote now says so. ops_courses s1 ("little doubt ... preparing to recapture") sits uneasily beside s3, but both are sourced.
- c052 (3,200 yards planned, little progress by 18 Aug) vs c074 (Zimmerman: "lengthened to about 3,000 yards"): transcript uses Hough only.
- "These were not the men we have been fighting" (intel_brush s3) is the speaker's inference from the Army star vs naval insignia (c042), not a quoted fact.
- c046 "inescapable conclusion" is Miller's retrospective phrasing voiced by the staff.
- Positions of zone_east (radius 9 km) and unit_reserve are schematic; now disclosed.
- No fog leaks found in titles, summaries, labels, beat notes or exhibit text. The staff photograph is correctly marked afterTheFact; both images were opened and match their captions.
- Marine casualty figures and Vouza's torture could be restored only after 3-vote verification of c098/c141 and c022/c109 (not done here; no subagents).
- check:sources not re-run (earlier check.log: c025, c047, c099 quotes not found, none used by this briefing; c028, c047, c085, c086, c088, c148 are CUT).
