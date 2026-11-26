# Fact-check: yehuling_1211__jin

Checked against dossier quotes (and, where a claim's quote was too thin, the Wikisource pages themselves: Shengwu qinzheng lu, Yuan shi 119 and 150, Jin shi 99, Rashid al-Din on vostlit) and the verifiers' reasons in verify/round1..3. About 150 statements: 39 transcript sentences, 4 summaries and titles, 11 features, the setting, advisor, gate (prompt, 3 choices with outcomes, historicalOutcome, 5 ground-truth items, corrections), editorialNote, 9 papers (about 45 lines), 4 archival exhibits, the flag, and the replay (21 shots, otherwise, result, advice, tallies).
Tally: OK about 125; OVERSTATED or UNSUPPORTED 16 (fixed); LEAK 0 found; UNCITED 0 (validator clean); two-tellings splices 3 (fixed in the briefing; 6 more in the replay, listed below).

## Changes made (spec.py, staging.json, exhibits.json, dossier.json; then build.py, stage, validate:corpus, typecheck, check:sources all pass)

| Where | Before -> after | Why |
|---|---|---|
| intel_grazing s6 | "From Fuzhou it is thirty li south to this ridge." -> "This ridge, the Yehuling, lies south of Fuzhou." (claims c437, c447) | Zhou Boqi's thirty li is from Xinghe (1352). That Xinghe stands on Fuzhou rests on c435, which is HIGH but only SOURCED (unverified). Beat 6 no longer shows the paper line; the route feature is cut back to Yehuling-Xuanping (c265 only). doc_zhou_boqi caption: "the distance is his, from Xinghe, not from Fuzhou". |
| intel_grazing s7 | dropped "and the wind cold" | A 1352 traveller's weather told as 1211's; the note says no weather is drawn. |
| intel_grazing s10, title, gate prompt, choice 1 label and rationale | the staff officer's report told flat ("Their horses are grazing", "are at grass", "is careless") -> "we hear", "Word that...", "he says", "as the staff officer urges", "The argument for it: ..." | Only a belief (c145, c466); no source says it was so (c069). |
| intel_grazing beat 0 | MOVE Changzhou -> Huanzhou -> Fuzhou became a POINT on the three | The text only lists the three prefectures (c458); a march order is not in it. |
| intel_works s2 and doc_frontier_works | "750,000 days of labour" / "(the biography: work-units)" -> "750,000 work-units" in both (the verified gloss of 工七十五萬) | Known item (a). |
| intel_works s8, summary, ground truth 4 | "...and by edict gave Husha the conduct of the army" -> "The court blamed Sizhong alone for it." | The Jin shi's Chengyu-in-command telling clashed with the Shengwu's Jiujin in command and Husha behind (splice). The paper, attributed to the Jin shi, keeps its line. |
| intel_horses s1 and paper | Han troops: "As a general rule", "sometimes let go / released" | c167 verifiers: the sentence is general, not north-west, and 或亦放免 is "sometimes". Paper: qu-jun glossed as Liao-era slaves freed and set to hold Taizhou (c167). |
| intel_horses s5 and paper | "each by his grade" -> "in differing numbers" (有差) | c131 says differing numbers only. |
| doc_horses_and_hunger line 0 | "the first named Teman 'in Fuzhou'" -> "one, Teman (忒滿), is noted as 'in Fuzhou'" | c188 verifier: 在撫州 follows the second Teman. |
| doc_county_and_court line 5 | "ninth month of 1210: a frontier officer ran to tell" -> "entry for the ninth month of 1210, telling of an earlier event" | c236: 先是, a flashback. |
| intel_road claims, doc_county_and_court claims and sourceIds | c157 and tongjian_xubian_20 removed | c157 is marked VERIFIED in the dossier but its votes were SUPPORT, REFUTE, REFUTE (twice); its text also calls a Yuan-author work "Ming-period". No line of the briefing needed it (c236 carries the jailing). The dossier record is wrong and should be re-voted or fixed by whoever owns it. |
| gate, fall_back outcome | added "(the Shengwu qinzheng lu has those prefectures already taken that autumn)" after Tushan Yi's request to move the people of Huan, Chang and Fu inland | Splice: in the Jin shi (99) the three are lost after his request; node 1 says they fell before Yehuling. Uses c458 and c506, no new claim. |
| gate, choice 2 label | "Wait, and advance horse and foot together" -> "Advance horse and foot together, with a large reinforcement" | "Wait" is in no source (c467, c146). |
| editorialNote | "drawn from a lost Mongol one" cut (also in 3 paper captions); added Rashid's two Khitai commanders against one staff officer, the Yuan shi figures being Mongol-side and no strength or loss number in any text used, sui reckoning, the en-CN voice as a convention, "c. 1211". 421 words (limit 450). Placeholder-skin sentence dropped for room. | "Lost Mongol chronicle" has no claim; the rest are the disclosures the brief asks for. |
| exhibits.json | seal caption: "photographed in a museum" and "of the kind a Jin command used" cut; Nankow caption: "the pavilions ... are of later centuries" -> "What stands on the rock in the picture is what stood in 1871" | No claim for either (c511, c512 say only what the file pages say). |
| dossier c014 | added the quote 遂與九斤戰，大敗之 | The claim text says "beat him badly"; the quote lacked it. |

Known item (b) belongs to the Mongol side. Not touched.

## Checked and left
- Quotes, numbers, dates, names, places in all four transcripts (li, years, months, offices, Rouyuan/Yanzi city, Huanzhou a li and a half south of the border, 14 li Desheng kou to Xuanping): match their quotes. Ming'an's first-person lines are the facts of c215/c504, with the editorial note saying no source has him say them.
- Gate: outcomes, historicalOutcome (300,000 and "called 400,000" attributed to the Yuan shi texts; Tu Ji and Wang Guowei kept apart; Jiujin never given a Jin shi identity), ground truth, corrections: sourced. Jiujin's order to Ming'an comes after the armies face each other in the outcome. Tushan Yi's request is placed after Huihebao (c506), not before.
- Staging: gestures follow their sentences; the 1735 map is laid only under the road-back reports and its caption says it does not reach Yehuling (hold-outs 9.3 km are in the Mongol file's georeference note). Seal is of the Hedong South Circuit and says so (a pairing on the Huanzhou-troops sentence; acceptable as captioned). Images opened: flag, seal, boundary wall, Nankow pass: no outcome shown; flag named modern and unofficial. No advisor or commander portrait exists (portraits.json has only the flag); the editorial note says so.
- The three sheets opened (intel_grazing 01 and 06, the gate) show papers fitting the tray and no pointer under it.

## Replay faults (side's own replay; generator NOT edited or run). The briefing's replay as staged is the generator's current output.
Shared by both sides unless marked; each fix is a wording or caveat change.
1. result: "The Jin army was broken at Yehuling and Husha's army destroyed at Huihebao" (c014, c294, c308). Shengwu has the fight at Huan'erzui, Rashid at Hünegen Daban; "at Yehuling" is stronger than any claim, and "destroyed" is stronger than 破 plus "picked troops all lost". Fix: "The Jin army was beaten, and Husha's army broken at Huihebao, where the Jin's picked troops were all lost."
2. Scene 0 shot 1 (c109, c011, c387): plain text puts Rashid's meal and cauldrons at Shengwu's "Huan'erzui" (Rashid says Kuan-jiu; the translator's note compares them). Fix: "...and stood in two bodies to wait for the Jin." Place stays in the caveat and scene title.
3. Scene 0 shot 3 (c055, c290): "Muqali told the Khan" - the Yuan shi gives no addressee. Fix: "Muqali said". The charge is a third telling (Yuan shi, 1212) set in the Shengwu sequence in plain text; the caveat discloses it, so only a note. The tally prints "Jin army: called 400,000; 300,000" under a FRIENDLY label: attributed, but these are Mongol-side figures; suggest label "Jin army, as the Yuan shi texts give it".
4. Scene 1 shot 0 (c006, c111, c265): "over the ridge and down the road towards Xuanping" is in no claim (Yuan shi: pursued to the Hui river 澮河; Rashid: until they struck Kiu-ke-pu). Fix: "The Mongols rode after the fugitives, and the dead lay for a hundred li."; the road stays in the caveat.
5. Scene 1 shot 1: event DESTROY on husha, same overstatement as 1. Fix: drop the DESTROY, keep the RUINOUS LOSS.
6. Scene 1 shot 2: NOTE "Ming'an set free" is pinned at Huihebao while the caveat says where he was questioned is not recorded (c013, c017). Fix: drop the NOTE.
7. Scene 2 shot 0 (c040, c324): "took Xuande, and then Dexing" joins the Secret History (Xuande) and the Yuan shi (Dexing, ninth month) in one order. Fix: "took Xuande and Dexing".
8. Scene 2 shots 1 to 4 (c514, c324, c134): the Secret History's Jebe finds the pass defended and turns; shot 4 then has him "go through the pass" on the Yuan shi's word that the garrison commander fled. The caveat says "instead", the plain text says "Then". Fix: drop "Then" and make shot 4 "Jebe went through the pass to Zhongdu, and the Jin capital was put under alert", or split the scene at that shot so the two tellings do not read as one run.
9. Scene 3 shot 0 (c123, c133): the Mongol host enters from Fuzhou, but the Jin shi annals say the Jin commanders withdrew from Fuzhou; drawn track only, caveat says drawn afresh. Note, no fix needed.
Checked and fine: otherwise is exactly three sentences, each supported by c146, c503, c012; both advice quotes are verbatim from intel_grazing (sentences 11 and 5) and the verdicts UNHEEDED and BORNE_OUT are fair; no clock times, weather or counted strength or loss in any text or caveat; scene 3 to 5 (Jin shi thread) are not mixed with the Shengwu thread except by the caveats; scene 5 shot 2 (c263) says the bones were Bretschneider's reading.

## Restorable by verification
c435 (Yuan shi: Xinghe is the Jin Fuzhou) would let "thirty li from Fuzhou" and the Fuzhou-Yehuling road return. c157 (Tongjian xubian on the jailed frontier officer's release) needs a corrected text and a fresh 3-vote. Nothing else was cut.

## Not done
- npm run shoot was not re-run: the sheets in .shots predate beat 0 and 6, the captions and the s6/s7 edits.
- Dossier claim texts for c012, c157, c167, c188 still carry wordings the verifiers narrowed; the briefing follows the narrower wording, the dossier text is unchanged.
- I did not open every sheet; the Chinese quotes of the 79 claims used were read in the dossier and checked by check:sources (all found), and the thin ones against the pages.
- depth.py: LOW beats (39 of 50 median), earlier-gestures, unplotted reveals, portraits (none exist); no weather picture; unchanged by this audit apart from one beat fewer exhibit lines.
