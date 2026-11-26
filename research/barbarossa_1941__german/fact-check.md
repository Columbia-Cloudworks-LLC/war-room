# Fact-check: barbarossa_1941__german

Checked against dossier.json, the U.S. Army study (archive.org djvu text), Halder's journal vol. VII (text extraction of the CGSC PDF), Ziemke and Bauer, and the Deutsche Biographie page. About 190 statements across advisers, 5 nodes (titles, summaries, transcripts), 13 features, 11 exhibits, 48 beats, the gate (prompt, 3 choices, historicalOutcome, 6 ground-truth pairs, 2 corrections, 2 unplotted features) and the editorialNote. Approximate tally: OK 165, OVERSTATED 9, UNCITED 0, LEAK 0, UNSUPPORTED 6 (the 22 August Halder sentence, the "two things going wrong" gloss, the "far more strongly" claim, the 25-30% vehicle line, "Ukraine taken", "reached Hitler through Brauchitsch"), plus attribution errors listed below.

## Changes (before -> after, reason)

| Where | Before | After | Reason |
|---|---|---|---|
| ops_memo s6 | "We expect about forty-two Red Army divisions ... twenty more" | cut (kept in intel_enemy) | repeat of Kinzel's last sentence; transcript 233 -> 211 words |
| ops_state s3 | "Our front is overextended and there are no reserves." | cut; summary "armoured divisions down by half", c027 dropped | repeat of "last reserves have been committed" (c172, direct journal text); c027 is a LOW study paraphrase. 193 -> 184 |
| ops_flanks s6 | "...was attacking north-west of Gomel" (undated) | "The summary of the twenty-seventh of July had nine infantry and two armoured..." | the force is in the 27 July summary (c139); undated past tense read as current on 21 Aug |
| intel_enemy summary | "Foreign Armies East ... found no strategic reserve ... digging in before Moscow" | staff estimates "judged the Soviets short of strategic reserves"; 200 -> 360; "preparing a defence line from Bryansk to Rzhev" | OVERSTATED (c098 says estimates indicated lack of reserves needed to replace losses; c127 says apparently preparing a line); the study does not attribute the summaries to Foreign Armies East |
| log_supply s3 | "I reported then that it would take until 15 August..." | "On the twenty-ninth of July I told General Halder..." | c070: Wagner told Halder, 29 July; "then"/no addressee implied a report to Hitler |
| log_supply s4 | "Army Group Centre reported that only thirteen trains had arrived" | "only thirteen trains arrived for Army Group Centre"; anchor now "only thirteen trains arrived" | journal line is "Center: Only 13 trains have arrived" in a train-arrivals table, not a report by the army group (c174 wording was stronger) |
| log_supply s6 | Wagner: "The first reason for the inadequacy of rail transport is ..." | "The railway report of the second of August named ... as the first reason" | journal 2 Aug: the rolling-stock point is Gen. Gercke's railway report; CIA (c232) credits Halder; undated present tense in Wagner's mouth was misattributed |
| log_supply s7 | "functional transport vehicles dropped 25-30% in the first month" | cut; exhibit row and beat removed | Megargee's own summary figure, no date or reporter that Wagner could have given; weak attribution. 219 -> 210 |
| log_supply s10 | "Sixty-ton truck columns ... can bridge about 400 km" | "On the seventh of August we reckoned..." | c200 is a 7 Aug conference entry; undated claim looked like a standing assessment |
| features | site_bryansk "southern end of the Soviet defence line" | "on the line the Russians seemed to be preparing" | "southern end" not in c127 |
| gate: Moscow outcome | "...the two things this briefing shows were going wrong." | cut | editorial gloss not in c214 or any claim |
| gate: historicalOutcome | "Halder wrote on 22 August ... unendurable ... Brauchitsch refused." | cut | rests on c187/c188, both HIGH and not VERIFIED, and not cited by the gate. The journal text does contain both (I read it), so verifying c187/c188 would let it return |
| gate: ground truth 1 | "On 1 December the Soviet armies in the field had 279 divisions..." | "According to Soviet sources, the Soviet larger units numbered 279 divisions and 93 brigades" | c209 attributes the figure to Soviet sources, says "larger units" |
| gate: ground truth 3 | "The Russian Fifth Army had to be destroyed and the Ukraine taken before forces could be spared for Moscow." | "...destroyed first: only then, the order of 21 August held, could Army Group South resume its advance toward Rostov and Kharkov." claims += c140 | "Ukraine taken" went beyond c031 |
| gate: ground truth 5 | "On 20 August Wagner reported ... and truck columns were reckoned able to reach Moscow" | dates the truck figure to the 7 August conference | two dates were merged |
| zone_vyazma correction | "held ... far more strongly by the time the Germans came" | "Soviet forces were indeed here: within a week of 2 October ... six Soviet armies" | comparative not in c149 |
| exhibit doc_halder_journal | line "front is overextended, with no reserves"; beats re-indexed | removed | follows the cut sentence |
| exhibit doc_fae_counts | title "Foreign Armies East: Soviet divisions counted"; caption "not preserved online" | "Soviet divisions counted by the German staff"; "No record ... was found" | attribution to FHO unsupported; absolute claim |
| editorialNote | "Halder was at ... Mauerwald, not in Hitler's room"; "memorandum reached Hitler through Brauchitsch"; "No record ... survives online" | rewritten | no claim places Halder at Mauerwald on 21 Aug; the study says Halder sent the memorandum; owns the first-person lines (3 July, 11 August, 23 July, 7 August), Megargee's note on post-war editing, Wagner items noted from Gercke and the Organisation Section, intelligence summaries not attributed to Kinzel |

Word counts now: ops_memo 211, ops_flanks 244, ops_state 184, intel_enemy 211, log_supply 210 (were 233, 242, 193, 211, 211).

## Halder first-person lines checked against their claims
- "On the third of July I wrote ... won inside of fourteen days" (c094): Megargee quotes KTB 3 July, matches. 3 July is not in vol. VII, so not checked in the extraction.
- "On the eleventh of August I wrote ... underestimated the Russian colossus" (c169): journal 11 Aug, exact. Last reserves, time factor: same entry, exact.
- "On the twenty-third of July I reported to you ..." (c011): the study has Halder reporting figures at the 23 July conference at OKH headquarters that Hitler attended; "to you" fits.
- "I told General Jodl on the seventh ..." (c079): study and journal 7 Aug ("Talk with Gen. Jodl"); the "simultaneously/and" wording is the study's paraphrase of the journal.
- "You told General Jodl that the Donets Basin ..." (Hitler, c074): 27 July, Hitler replying to Jodl; fine.

## Checked and left as is
- Advisers: Halder 1884 (57), Wagner 1 April 1894 (47; I confirmed the NDB page, though check:sources reports c057's quote not found), Kinzel 1897 (43), ranks and posts.
- Hindsight: none found in transcripts, summaries, titles, features or beats. Directive of 21 Aug, Gomel, Leningrad, Kiev plots rest on at-the-time claims.
- Counterfactuals: Moscow outcome attributed (Murray, bpb 1960 article); hold outcome says plainly it is unassessed and unknowable.
- c023 ("ready to jump off at the beginning of September") is the memo's own unconditional line; the memo also made the assembly conditional on Gomel by 23 Aug and Velikiye Luki by 21 Aug (not stated in the transcript).
- Bock "phantasy": Ziemke and Bauer give it in a teletype the next morning, so "later" is right.

## Unresolved
- Winter clothing "has been ordered only for sixty divisions" (ops_state s11, c005): the study states it in its post-war lessons with no date for the order. Kept; stated as a fact at 21 August without a dated source.
- c187/c188 (Halder 22 August) need verification if the sentence is to return.
- 27 July summary: the study does not say who wrote it; c106's "probably 27 July" is consistent with the text ("this report" follows the 27 July summary).
- ops_flanks stays at 244 words: every remaining sentence is supported and none repeats another.
- check:sources cannot read the CGSC journal (empty without a browser), so journal quotes were checked against the text extraction instead.

Finished with build.py, npm run stage, validate:corpus (passes) and typecheck (clean).
