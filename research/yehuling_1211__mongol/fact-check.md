# Fact-check: yehuling_1211__mongol

Checked: every transcript sentence (45), summaries, titles, 8 map features, the gate (3 choices, historicalOutcome, 6 ground-truth items, 6 map notes), editorialNote, 9 papers (every line), beats and gesture notes, portrait and flag, the seven archival images (opened), and the 21-shot replay (text, caveats, advice, otherwise, result). Roughly 190 statements: OK about 165; OVERSTATED 14; UNCITED 3; UNSUPPORTED 5; LEAK 0. Shared replay generator edited (same wording both sides), `build_replays.py` re-run and `npm run stage` run for BOTH ids.

## Changes
| Where | Before -> after | Why |
|---|---|---|
| ops_ridge s3-4, summary, beat note | "They call it 400,000. That is the number they give out." -> "It is called ... That is the name it goes by, not a count." | "they give out" put the figure in the Jin's mouth; c054 only says the army was "called" 400,000 |
| ops_ridge s5 | "thirty li south of Fuzhou" -> "the ridge on the road south of Fuzhou" | c436's 30 li is from Xinghe (1352); Fuzhou=Xinghe is the project's inference |
| ops_ridge s8 | "comes down to Xuanping" -> "into the county of Xuanping" | c265: down to Desheng kou in the county, 14 li north of the town |
| ops_hunegen s1, summary, beat | "you lay before Fuzhou, besieging it" -> "lay at Fuzhou" | spliced against intel_envoy / ops_march (Fu already taken, Shengwu); Rashid says only that he lay at the town |
| ops_chagan s4, summary | "He says the Jin general Dingxue holds Yehuling" -> stated by Muqali, then Chagan's report | wrong mouth: c052 has Dingxue in the biography's narration, only the horses/"not to be feared" is Chagan's report |
| march beat 4 | MOVE Chang->Huan->Fu -> POINT | claim lists the places, gives no order of march |
| gate: charge outcome | added c293 | "beat Jiujin badly" was not in c014's quote; c293 (VERIFIED) carries it |
| gate: go_round outcome | "No source records ..., Gaubil, following the Chinese histories" -> "None of the sources read ... Gaubil gives none"; "Two years later" -> "In 1213" | unsourced universal and unsourced gloss; year-relative wording |
| gate: draw_back outcome | cut "The Jin side's records tell only what its commanders chose" | unsourced |
| historicalOutcome, dateLabel | "puts it in the autumn of 1211" -> "under the year 1211, after the taking of Chang, Huan and Fu"; dateLabel "1211 ... eighth month (autumn), by the Jin shi" | c458/c294: Shengwu gives no month for the fight |
| groundTruth 1 | "Every figure is" -> "The figures found are"; Mengda beilu "after the fall of the Western Capital" added | universal; c174 says Zhao Hong puts it later and names Hushahu |
| groundTruth 4 | "Tu Ji took Jiujin, probably, for Hushahu" -> "a variant sound of the name Zhizhong of Hushahu"; "loss of Wuyueying" -> "Wushabao affair"; "first name" -> "originally named" | c372's 殆 hedges only the title "Zhaotao"; c122 says Wushabao; c205 本名 |
| correction zone_jin | added "(Bretschneider takes it for the field of 1211)" | the 1211 identification is his |
| Fuzhou feature | added c437 | position rested on no listed claim |
| Muqali rank | "Commander of ten thousand" -> "Myriarch" (known item b); post line still says left wing | c007 "myriarchs"; the name now prints "Myriarch Muqali" |
| editorialNote | rewritten, 450 words | added: Ming'an's Jin-disposition lines are the chronicle's narration (the old note said his report was only Jiujin's message, which they are not); Fuzhou besieged vs taken; Dingxue vs Jiujin/Wannu vs Gyu-gin/On-nu; "four to one"/"annihilated" not repeated; "c. 1211"; "Muqali and Ming'an have no portrait" |
| portrait identification | cut "old man ... about fifty" | no claim; Chinggis's birth year is contested (c391 1162 vs c392 1167) |
| Replay s1 shot 1 | "stood drawn up ... horse and foot together" -> "wanted horse and foot to advance together. ... held the line at Yehuling" | c146 is Jiujin's advice, not a battle order |
| Replay s1 shot 4 | "told the Khan" -> "said"; caveat "Neither ... mentions the charge" -> "as read here, do not tell it"; tally "no figure in any source" -> "in the sources read" | addressee not in claim; unsourced negatives |
| Replay s2 shot 1 | added c002 | pursuit toward Xuanping rests on the Hui river of Xuanping |
| Replay scene dates | "Autumn 1211" -> "1211" (both scenes) | as above |
| Replay result (both sides) | "broke the Jin army at Yehuling and destroyed Husha's army" -> "On the Shengwu qinzheng lu's telling, ... beat ... then broke Husha's army" | Jin shi tells it differently; "destroyed" stronger than 盡沒 |

## Known items
(a) Jin side "work-units": not in this briefing's files; left to the Jin checker. (b) Done (Myriarch).

## Not changed, for the record
- Huanzhou zone position rests on c043 only. c439/c440 (Silangcheng as new Huanzhou) would support it but are HIGH and only SOURCED: restorable by verification: c439, c440.
- "their horses' feet move lightly" is the project's gloss of 馬足輕動 (c052 says "light and restless"); the Chagan paper's caption says so.
- Choice labels name Muqali's riders (the historical option); left, as an order the Khan could give.
- Replay draws Husha's army as INFANTRY while its caveat says arms are not recorded (reconstruction).
- Shot flags: ops_ridge-11 and -12 lettering overlaps (plot vs slip/pencil) are skin placement issues; STILL frames are sentences with no motion. Not touched.
- Replay frames in .shots/replay were not re-shot after my edits; sheets were read for the exhibit pairings only.
- Nankow pass photo is left out of the corpus (no beat shows it); not mine to add.

validate:corpus, typecheck and check:sources pass after the changes.

depth.py after the edits: no new gaps; MISSING portraits for Muqali and Ming'an (not mine to create); LOOK AT: ops_ridge says "the wind is bitterly cold" (Zhou Boqi's 1352 description of the ridge, c457) with no weather picture; left as a description of the ground, not a weather report.
