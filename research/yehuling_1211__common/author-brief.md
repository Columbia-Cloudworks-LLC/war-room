# Author brief (Yehuling, 1211)

Your brief is research/civil_war_49bc__common/author-brief.md, read in full and followed, with every
path under `civil_war_49bc__common` replaced by `yehuling_1211__common` (the helpers are copied
there: show.py, addclaim.py, retag.py, cut.py, copyclaim.py, mkverify.py, build.py) and with the
differences below. Where that brief speaks of Roman matters, the list here replaces it.

## Source kinds for this run
- PRIMARY: the Chinese histories and period texts, whatever site hosts them (publisher "Wikisource"):
  Jin shi (compiled 1344), Yuan shi (1370), Shengwu qinzheng lu (Yuan, from a lost Mongol chronicle),
  the Secret History (de Rachewiltz's translation), Rashid al-Din (the Russian translation of 1952 on
  vostlit.info), Zhao Hong's Mengda beilu (1221), the Heida shilüe (1237), Li Xinchuan (Song,
  contemporary but far away), the Da Jin guo zhi (attributed, authorship doubtful: say "attributed"),
  Changchun's journey (1221), Zhou Boqi (1352). None is an eyewitness record of the battle; every
  statement from any of them is attributed ("the Jin shi says", "the Shengwu qinzheng lu has").
  Two copies of one text are one witness.
- ACADEMIC: named scholars in free full text: Tu Ji's Mengwu'er shiji (1934), Wang Guowei's notes on
  the Shengwu qinzheng lu (1926), Bi Yuan's Xu Zizhi tongjian (1801, a compilation: attribute as
  such), d'Ohsson, Gaubil, de Mailla, Howorth, Bretschneider, Douglas, open-access modern articles.
- INSTITUTIONAL: museum and protected-site records, UNESCO, OpenStreetMap. SECONDARY: the rest.

## What the scouts established (follow the dossier where it differs from the scope)
- THE DATE IS DISPUTED INSIDE THE SOURCES. The Yuan shi annals give three fights: Yehuling (second
  month of 1211, against Dingxue), Huihechuan of Xuanping (eighth month of 1211), Huan'erzui (first
  month of 1212, Heshilie Jiujin, 300,000). The Muqali and Ming'an biographies date the charge and the
  defection to 1212. The Shengwu qinzheng lu and Rashid tell one campaign under 1211. The Jin shi has
  the retreat from Fuzhou to Xuanping in the eighth month and the rout at Huihebao in the ninth month
  of 1211. Tu Ji calls the 1212 date an error. The briefing follows ONE telling per node and never
  splices; the setting's date is worded as attributed ("the eighth lunar month of 1211, as the Jin shi
  and the Shengwu qinzheng lu have it"), the editorial note sets out the dispute, and the gate gives
  the variants. The manifest date is the orchestrator's to set: leave it as the task message gives it.
- NO SOURCE RECORDS THE MONGOLS WEIGHING ALTERNATIVES, and none says what Ming'an told the Khan. The
  Mongol gate's historical choice (the charge Muqali urged) is recorded; the other two are posed by
  this project, and the editorial note says plainly that they are not recorded as considered and their
  outcomes are unknowable unless a named scholar assesses them. Ming'an may report only what a source
  puts in his mouth or what his documented service (a Jin officer who "had once been sent north",
  a native of Huanzhou) would have had before it; the note says so.
- THE JIN DECISION is recorded in two texts (Shengwu qinzheng lu; Rashid): Khitan officers urge
  Jiujin to strike with cavalry while the Mongols, having just broken Fuzhou, have their horses at
  grass; he answers that it is dangerous and horse and foot should go together; he then sends Ming'an.
  The player sits in Jiujin's seat. Who Jiujin was is disputed (Tu Ji: Hushahu; Wang Guowei doubts
  it; the Jin shi's own commanders are Duji Sizhong, dismissed, and Wanyan Chengyu / Husha): the note
  says so, and the briefing never states an identification as fact. The third option (fall back on the
  walled towns and passes) rests on Tushan Yi's recorded advice and the court's refusal, attributed.
- NUMBERS: no Jin or Song text gives the Jin army's size; 300,000 (Yuan shi annals), "called 400,000"
  (Muqali's biography), 500,000 (Zhao Hong) are Mongol-side or Song-side and are always attributed.
  No source gives the Mongol strength in 1211 or any loss figure: say none is recorded. "Outnumbered
  four to one" and "annihilated" are not in the sources: the note lists them among the departures
  from the popular story.
- The Secret History's "rotten logs" and Jebe's feigned flight belong to Juyong (Čabčiyal), not
  Yehuling. The frontier wall-building figure is dated 1200 in the Jin shi annals.
- AGES. Recorded ages at death (sui, so a year either way): Chinggis 66 in 1227; Muqali 54 in 1223;
  Subutai 73 in 1248; Ming'an 53 in 1216; Ögödei 56 in 1241. Nobody else has one. Where the dossier
  gives a dated office from which an age can be honestly inferred (as at Cannae), you may infer one,
  list the claim, and say in the note that it is inferred and from what; where even that fails the
  person does not speak. A man the sources do not place at the headquarters on the day may report
  only as someone whose documented memorial or message is before the commander, and the note says so.
- ACCENTS: Mongol-side advisors `en-MN`; Jin-side advisors (Jurchen, Khitan or Han in Jin service,
  Ming'an on either side included) `en-CN`. Both are staging conventions: the note says the voices
  are English with a conventional accent and claim nothing about the languages spoken.
- FLAG: neither state flew a national flag; the cards use modern unofficial Wikimedia Commons designs
  chosen by the owner, named as such (the portrait agent supplies them; the note says so).
- THEATER `NORTH_CHINA_FRONTIER` (112.2 to 118.0 E, 39.6 to 42.4 N; about 480 km across at zoom 1;
  Fuzhou to Xuanping is about 50 km, so a node on the ridge needs zoom 8 to 10). Coordinates come from
  research/yehuling_1211__common/gazetteer.md (the orchestrator writes it from the places scouts);
  a place it marks approximate or disputed is a ZONE with an honest radius or is spoken of and not
  plotted. The chart has relief and (if the extract has arrived) modern rivers; no roads.
- WRITING FOR THE EAR: Chinese and Mongol names in plain pinyin or the commonest English form, without
  tone marks, one spelling throughout, listed in research/<id>/gazetteer.md ("Yehuling", "Huan'erzui",
  "Huihebao", "Fuzhou", "Xuanping", "Xuande", "Juyong pass", "Zhongdu", "Muqali", "Jebe", "Ming'an",
  "Jiujin", "Chengyu"). Lunar months are spoken as "the eighth month". No li converted to kilometres
  unless a claim does it. Offices in English, with the Chinese term once in the editorial note. Run
  `npm run validate:corpus` for speech hazards.
- `build.py` writes `gender: MALE` and `wwii-plotting-room` for everyone: right for this run.
- The two briefings are ONE battle in the manifest (`yehuling_1211`, two factions: `mongol`, `jin`).
  The first author to reach phase 2 adds the battle; the second adds its faction to the same entry.
  Tier: TIER_3_CONTESTED (the sources disagree on the year, the commander and the sequence).
