"""Phase-1 tidy of the Zulu dossier (author's review). Idempotent: run from the repo root.

  python3 research/rorkes_drift_1879__zulu/tidy.py

- source kinds and publishers per the author brief
- c194 cut (its quote could not be checked: Gutenberg unreachable; c018 states the same from the archive.org scan)
- ADVISOR birth/appointment claims from Laband's dictionary set LOW
- claims only the British knew on 22 January retagged HINDSIGHT for this side
- claims added by the author from sources ALREADY in the dossier (Laband's dictionary entries the scouts did not
  open; fuller quotes of passages already claimed). Each is marked "addedBy": "author" and goes to verification.
"""
import json
P = 'research/rorkes_drift_1879__zulu/dossier.json'
d = json.load(open(P))
src = {s['sourceId']: s for s in d['sources']}
cl = {c['claimId']: c for c in d['claims']}

KIND = {
    'archive_history_zulu_war': ('ACADEMIC', 'Chapman and Hall, London, 1880 (Internet Archive scan)'),
    'archive_history_zulu_war_2': ('ACADEMIC', 'Chapman and Hall, London, 1880 (Internet Archive, Google scan)'),
    'gutenberg_history_zulu_war': ('ACADEMIC', 'Chapman and Hall, London, 1880 (Project Gutenberg transcription)'),
    'archive_narrative_field_operations': ('OFFICIAL_HISTORY', 'War Office, Intelligence Branch, 1881 (Internet Archive scan)'),
    'archive_macmillans_magazine_vol': ('PRIMARY', "Macmillan's Magazine, February 1880 (Internet Archive scan)"),
    'archive_cetshwayos_dutchman_cornelius': ('PRIMARY', 'Longmans, Green, London, 1880 (Internet Archive scan)'),
    'archive_through_zulu_country': ('PRIMARY', 'Kegan Paul, Trench, London, 1883 (Internet Archive scan)'),
    'archive_through_zulu_country_2': ('PRIMARY', 'Kegan Paul, Trench, London, 1883 (Internet Archive scan)'),
    'sahistory_historical_dictionary_zulu': ('ACADEMIC', 'Scarecrow Press, 2009 (PDF hosted by South African History Online)'),
    'archive_story_zulu_campaign': ('ACADEMIC', 'Sampson Low, London, 1880 (Internet Archive, Google scan)'),
    'archive_paton_glennie_penn': ('ACADEMIC', 'Simpkin, Marshall, London, 1892 (Internet Archive, Google scan)'),
    'archive_zululand_with_british': ('ACADEMIC', 'W. H. Allen, London, 1880 (Internet Archive, Google scan)'),
    'archive_cetywayo_his_white': ('ACADEMIC', 'Trubner, London, 1888 (Internet Archive scan)'),
    'archive_ruin_zululand_vol': ('ACADEMIC', 'William Ridgway, London, 1884 (Internet Archive scan)'),
    'en_dictionary_national_biography': ('INSTITUTIONAL', 'Smith, Elder, 1901 (Wikisource transcription)'),
    'anglozuluwar_battle_rorkes_drift': ('SECONDARY', 'Anglo Zulu War Historical Society (unsigned web page)'),
    'samilitaryhistory_battle_isandhlwana_def': ('ACADEMIC', 'South African Military History Society (G. A. Chadwick)'),
    'sahistory_zulus_i_knight': ('ACADEMIC', 'Osprey Publishing (PDF hosted by South African History Online)'),
}
for k, (kind, pub) in KIND.items():
    src[k]['kind'] = kind; src[k]['publisher'] = pub

if cl['c194']['status'] != 'CUT':
    cl['c194']['status'] = 'CUT'
    cl['c194']['cutReason'] = 'Quote could not be machine-checked (Project Gutenberg returned HTTP 503); c018 states the same from the archive.org scan.'

for i in ['c011', 'c016', 'c017']:
    cl[i]['risk'] = 'LOW'

# Known only to the British on 22 January (or to nobody on the Zulu side at the river): hindsight for this briefing.
BRITISH_ONLY = ['c043', 'c066', 'c082', 'c083', 'c084', 'c085', 'c093', 'c094', 'c097', 'c098', 'c099', 'c100', 'c101', 'c104', 'c105',
                'c115', 'c133', 'c149', 'c173', 'c175', 'c181', 'c198', 'c206', 'c207', 'c208', 'c209', 'c210', 'c212', 'c213',
                'c219', 'c222', 'c225', 'c229', 'c232', 'c234', 'c238', 'c240', 'c257', 'c258',
                # a historian's or later writer's summary, or a statement about a later operation, not a fact in the room
                'c051', 'c057', 'c064', 'c070', 'c071', 'c266', 'c273', 'c277', 'c259', 'c058', 'c068']
for i in BRITISH_ONLY:
    cl[i]['timeframe'] = 'HINDSIGHT'

LAB = 'sahistory_historical_dictionary_zulu'; COL = 'archive_history_zulu_war'; VIJN = 'archive_cetshwayos_dutchman_cornelius'
NN = 'archive_zululand_with_british'; J29 = 'anglozuluwar_guided_rather_by'; MAC = 'archive_macmillans_magazine_vol'; NARR = 'archive_narrative_field_operations'
def ev(s, q, loc): return dict(sourceId=s, quote=q, locator=loc)
NEW = [
 dict(topic='ADVISOR', timeframe='AT_THE_TIME', risk='LOW',
      text="Laband's Historical Dictionary of the Zulu Wars gives Mavumengwana kaNdlela's dates as about 1830 to about 1893, so he was about 49 in January 1879; it gives no birthplace, and calls him inKosi of a lesser section of the Ntuli people.",
      evidence=[ev(LAB, 'MAVUMENGWANA kaNDLELA (c. 1830–c. 1893).', 'entry MAVUMENGWANA kaNDLELA'),
                ev(LAB, 'a lesser section of the Ntuli people', 'same entry')]),
 dict(topic='ADVISOR', timeframe='AT_THE_TIME', risk='LOW',
      text="Laband says Mavumengwana kaNdlela was enrolled in the uThulwana, was a prominent member of the royal council and principal inDuna of the uThulwana, and that Cetshwayo appointed him joint commander of the army in the Isandlwana campaign.",
      evidence=[ev(LAB, 'was enrolled in the uThulwana iButho', 'entry MAVUMENGWANA kaNDLELA'),
                ev(LAB, '(royal council), and principal inDuna of the uThulwana.', 'same entry'),
                ev(LAB, 'commander of the army in the Isandlwana campaign', 'same entry')]),
 dict(topic='ADVISOR', timeframe='AT_THE_TIME', risk='HIGH',
      text="Laband says that in the crisis before the war Mavumengwana was a leading member of the peace party in the royal council (iBandla).",
      evidence=[ev(LAB, 'he was a leading member of the peace', 'entry MAVUMENGWANA kaNDLELA'), ev(LAB, 'party in the iBandla', 'same entry')]),
 dict(topic='ADVISOR', timeframe='HINDSIGHT', risk='HIGH',
      text="Laband says that after Isandlwana Mavumengwana returned to his chiefdom and, with Dabulamanzi, took command of the forces blockading Fort Eshowe; the entry does not mention Rorke's Drift.",
      evidence=[ev(LAB, 'Mavumengwana returned to his chiefdom and together with', 'entry MAVUMENGWANA kaNDLELA'),
                ev(LAB, 'blockading the British in Fort Eshowe', 'same entry')]),
 dict(topic='PLOT', timeframe='AT_THE_TIME', risk='HIGH',
      text="The Zulu deserter whose statement Drummond took (The Times, 22 March 1879, as Colenso prints it) says that with the Undi Corps and the Udhloko, when they formed a circle and stayed where they were, were the two commanding officers, Mavumingwana and Tyingwayo, and several of the king's brothers, who with these two corps bore away to the north-west and kept to the northern side of Isandlwana, where the whites could not see them from the nature of the ground.",
      evidence=[ev(COL, 'two commanding officers, Mavumingwana and Tyingwayo, and several', 'Drummond statement, p. 409'),
                ev(COL, "of the king's brothers, who with these two corps bore away to the", 'same'),
                ev(COL, 'could not see them', 'same')]),
 dict(topic='SETTING', timeframe='AT_THE_TIME', risk='HIGH',
      text="The same deserter says that on 19 January the army divided into two columns marching within sight of each other, the left (the Nokenke, Umcityu and Nodwengu) under Tyingwayo and the other commanded by Mavumingwana.",
      evidence=[ev(COL, 'Nodwengu Regiments, under the command of Tyingwayo, the other', 'Drummond statement, p. 408'),
                ev(COL, 'commanded by Mavumingwana.', 'same')]),
 dict(topic='ADVISOR', timeframe='AT_THE_TIME', risk='LOW',
      text="Laband says Vumandaba kaNtati was enrolled in the uMkhulutshane, became a trusted iNceku (personal attendant) of King Mpande, was confirmed as iNceku by Cetshwayo in 1873, and was prominent in the Zulu delegation that heard the British ultimatum on 11 December 1878.",
      evidence=[ev(LAB, 'he became a trusted iNceku (personal attendant) of the king.', 'entry VUMANDABA kaNTATI'),
                ev(LAB, 'was prominent in the Zulu delegation that heard the British', 'same entry'),
                ev(LAB, 'ultimatum on 11 December 1878.', 'same entry')]),
 dict(topic='CHOICE', timeframe='AT_THE_TIME', risk='HIGH',
      text="Bishop Colenso's note in Vijn's book (1880) rests on four African wagon-drivers who had escaped from Isandlwana, whose statement was made about a week after the battle: just as they had crossed the Buffalo, a Zulu induna on horseback on the other side shouted to his men, who were about to cross into Natal, 'Has he said you were to cross? He is not invading! He is only defending the land of the Zulus! Come back!' Colenso adds 'This Induna, it appears, was Vumandaba', and that his men obeyed and did not cross.",
      evidence=[ev(VIJN, 'who had escaped from the slaughter, stated that, just as they had crossed the Buffalo, a Zulu Induna on horseback on the other side', "Note 10, Bishop of Natal's Notes, p. 97"),
                ev(VIJN, 'He is only defending the land of the', 'same note'),
                ev(VIJN, 'This Induna, it appears, was', 'same note'),
                ev(VIJN, 'Vumandaba, and his men obeyed and did not cross, whereas his colleague, Dabulamanzi, led the force which attacked Rorke\'s Drift.', 'same note')]),
 dict(topic='ADVISOR', timeframe='AT_THE_TIME', risk='HIGH',
      text="Laband says Dabulamanzi was with the uncommitted Zulu reserve at Isandlwana and held no official command.",
      evidence=[ev(LAB, 'Zulu reserve at Isandlwana, and although he held no official', 'entry DABULAMANZI kaMPANDE')]),
 dict(topic='SETTING', timeframe='AT_THE_TIME', risk='HIGH',
      text="Knight (AZWHS Journal 29) says the Zulu main response was directed against the British centre column, which had crossed the border at Rorke's Drift and had attacked and destroyed Sihayo's homestead on 12 January.",
      evidence=[ev(J29, 'it was decided to direct the main response against the centre column, which had crossed the', 'Knight, AZWHS J29, on the Zulu plan'),
                ev(J29, 'which had attacked and destroyed Sihayo’s homestead on', 'same paragraph')]),
 dict(topic='PLOT', timeframe='AT_THE_TIME', risk='HIGH',
      text="Mehlokazulu kaSihayo (iNgobamakhosi; statement after his surrender in 1879, as Norris-Newman prints it) says that when the camp at Isandlwana had been taken the men of the Undi came up fresh and pursued the fugitives right over the Fugitives' Drift into Natal. He was not with the reserve.",
      evidence=[ev(NN, 'been taken, these men came up fresh and pursued the', 'Norris-Newman 1880, p. 84'),
                ev(NN, 'Drift into Natal. There was a long line', 'same')]),
 dict(topic='SETTING', timeframe='AT_THE_TIME', risk='HIGH',
      text="Mehlokazulu says the men who had fought at Isandlwana were as tired as the Englishmen.",
      evidence=[ev(NN, 'These were men with rings. We who had fought at Isandwhlana were as tired as the', 'Norris-Newman 1880, p. 84')]),
 dict(topic='SETTING', timeframe='AT_THE_TIME', risk='HIGH',
      text="Laband says the river at Sothondose's Drift was swollen when the survivors of Isandlwana tried to cross it on the afternoon of 22 January 1879, and that the British have called it Fugitives' Drift ever since.",
      evidence=[ev(LAB, 'tried to cross the swollen river on the afternoon of 22', "entry SOTHONDOSE'S DRIFT")]),
 dict(topic='COUNTERFACTUAL', timeframe='HINDSIGHT', risk='HIGH',
      text="Laband gives the objectives of the reserve as it crossed the Mzinyathi as to ravage the plain between the river and the Helpmekaar Heights to the south, snatch the depot full of tempting supplies, and generally prove their prowess. It is the historian's summary; he quotes no Zulu statement for it.",
      evidence=[ev(LAB, 'Their objectives were to ravage the plain between the river', "entry RORKE'S DRIFT, BATTLE OF"),
                ev(LAB, 'and the Helpmekaar Heights to the south, snatch the depot full of', 'same entry')]),
 dict(topic='SETTING', timeframe='AT_THE_TIME', risk='HIGH',
      text="Laband says James Rorke had established his trading store at the drift across the Mzinyathi, and that it became a Swedish mission station in January 1878.",
      evidence=[ev(LAB, 'trading store at the drift across the Mzinyathi River before it became', "entry RORKE'S DRIFT, BATTLE OF"),
                ev(LAB, 'a Swedish mission station in January 1878.', 'same entry')]),
 dict(topic='BELIEF', timeframe='AT_THE_TIME', risk='HIGH',
      text="Cetshwayo's own account, taken down in captivity by Captain Poole and printed in Macmillan's Magazine in February 1880, says of the armies he sent out that they had orders to drive back the columns, were not hampered with any particular instructions, and were left to act independently as they thought best.",
      evidence=[ev(MAC, 'They had orders to drive back the columns, and were not hampered with any particular instructions, but were left to act independently as they thought best.', 'p. 290')]),
 dict(topic='SETTING', timeframe='AT_THE_TIME', risk='HIGH',
      text="The War Office Narrative says Sirayo's (Sihayo's) kraal lay further up the Bashee (Batshe) valley and was burnt by the British on 12 January 1879.",
      evidence=[ev(NARR, "Sirayo's kraal, which lay further up the Bashee valley, was burnt later in the day", 'Narrative, action of 12 January')]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="Mehlokazulu's statement, as Norris-Newman prints it, says the attack at Rorke's Drift was led by Dabulamanzi and a second man whose name the scan reads 'Yumangwana'; no source in the dossier says who is meant.",
      evidence=[ev(NN, 'was led by Dabulamanzi and Yumangwana. Dabulamanzi is not a good general', 'Norris-Newman 1880, p. 86')]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="Mehlokazulu's judgement of Dabulamanzi, given after his surrender in 1879, was that he 'is not a good general; he is too hasty'.",
      evidence=[ev(NN, 'was led by Dabulamanzi and Yumangwana. Dabulamanzi is not a good general', 'Norris-Newman 1880, p. 86')]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="Mehlokazulu, speaking of the operations round Khambula in March 1879, says the plan was determined on by Cetshwayo, whose orders were not to attack the entrenchments but to pass them by; he adds that the army acted contrary to instructions at Isandlwana and was successful, and then again at Khambula. He does not say these words of Rorke's Drift.",
      evidence=[ev(NN, 'whose orders were not to', 'Norris-Newman 1880, p. 86'),
                ev(NN, 'attack the entrenchments, but pass them by.', 'same'),
                ev(NN, 'at Isandwhlana, and were successful', 'same')]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="The Zulu deserter whose statement Drummond took says the Undi and Udhloko regiments made the best of their way to Rorke's Drift to plunder the post there, in which they failed, and lost very heavily, after fighting all the afternoon and night.",
      evidence=[ev(COL, "made the best of their way to Rorke's Drift to plunder the post", 'Drummond statement, pp. 409-410'),
                ev(COL, 'in which they failed, and lost very heavily, after fighting all', 'same')]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="Mehlokazulu, examined at Pietermaritzburg, said he heard that about 300 Zulus were killed at Rorke's Drift (as quoted in a note to Vijn's book).",
      evidence=[ev(VIJN, "I heard that about 300 Zulus were killed at Rorke's", "Bishop of Natal's footnote to Vijn's journal")]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="Laband's dictionary says probably about 600 Zulu died at Rorke's Drift, as well as 17 members of the British garrison.",
      evidence=[ev(LAB, 'Probably about 600 Zulu died, as well as 17 members of the British garrison.', "entry RORKE'S DRIFT, BATTLE OF")]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="Chard's report says he considered the enemy who attacked the post to have numbered about 3,000, and that the garrison killed about 350.",
      evidence=[ev('samilitaryhistory_re_report_defence', 'I consider the enemy who attacked us to have numbered about 3,000 (three thousand). We killed about 350 (three hundred and fifty).', "Chard's report")]),
 dict(topic='SETTING', timeframe='AT_THE_TIME', risk='HIGH',
      text="The Zulu deserter whose statement Drummond took has the king, addressing the army before it left Nodwengu on 17 January, tell it to march slowly so as not to tire itself.",
      evidence=[ev(COL, 'and you will march slowly, so as not to', 'Drummond statement, p. 408')]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="In Bishop Colenso's note the four wagon-drivers say of the induna's words at the river: 'We were saved by that alone; for, if they had come across, we should just have been killed, being utterly exhausted.'",
      evidence=[ev(VIJN, 'were saved by that alone', "Note 10, Bishop of Natal's Notes, p. 97")]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="The Zulu deserter whose statement Drummond took says that towards sunset on 22 January the whole force moved back to the encampment of the previous night, hastened by having seen another English force approaching from the south, and that next morning the greater part of the men dispersed to their homes with their plunder.",
      evidence=[ev(COL, 'hastened by having seen another', 'Drummond statement, p. 410'),
                ev(COL, 'English force approaching from the south. Next morning the greater', 'same'),
                ev(COL, 'part of the men dispersed to their homes with their plunder', 'same')]),
 dict(topic='PLOT', timeframe='AT_THE_TIME', risk='HIGH',
      text="The Zulu deserter whose statement Drummond took says that when the camp was at last carried the regiments became mixed up: a portion pursued the fugitives down to the Buffalo River and the remainder plundered the camp.",
      evidence=[ev(COL, 'When we at last carried the camp, our regiments became mixed up', 'Drummond statement, p. 409'),
                ev(COL, 'a portion pursued the fugitives down to the Buffalo River, and the', 'same'),
                ev(COL, 'remainder plundered the camp', 'same')]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="The War Office Narrative says about 400 bodies were found round the post at Rorke's Drift.",
      evidence=[ev(NARR, "at Rorke's Drift about 400 bodies were found round the post.", 'Narrative')]),
 dict(topic='OUTCOME', timeframe='HINDSIGHT', risk='HIGH',
      text="Laband's dictionary says eight British officers and 131 men were left to defend the post at Rorke's Drift, 35 of whom were sick in the mission house that had been converted into a hospital.",
      evidence=[ev(LAB, 'Left to defend the post were eight British officers and 131 men, 35 of whom were sick in the mission house that had been converted into a hospital.', "entry RORKE'S DRIFT, BATTLE OF")]),
]
have = {c['text'] for c in d['claims']}
n = max(int(c['claimId'][1:]) for c in d['claims'])
for c in NEW:
    if c['text'] in have: continue
    n += 1
    d['claims'].append(dict(claimId=f'c{n:03d}', topic=c['topic'], timeframe=c['timeframe'], text=c['text'], evidence=c['evidence'], risk=c['risk'], status='SOURCED', addedBy='author'))
    print(f'c{n:03d}', c['text'][:90])
json.dump(d, open(P, 'w'), indent=1, ensure_ascii=False)
