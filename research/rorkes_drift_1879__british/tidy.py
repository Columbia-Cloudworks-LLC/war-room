"""Phase-1 tidy of the British Rorke's Drift dossier (author's pass). Idempotent: run from the repo root.

  python3 research/rorkes_drift_1879__british/tidy.py

Source kinds follow research/rorkes_drift_1879__common/author-brief.md. Claim ids are stable; new
claims (splits and narrowings of existing ones, and passages of Smith's account read in the
Historical Records of the 24th, a source already in the dossier) are appended once, matched by text.
"""
import json
P = 'research/rorkes_drift_1879__british/dossier.json'
d = json.load(open(P))
S = {s['sourceId']: s for s in d['sources']}
C = {c['claimId']: c for c in d['claims']}

# 1. Source kinds and publishers
KIND = {
    'archive_historical_records_24th': 'ACADEMIC',          # nineteenth-century regimental history (project convention)
    'archive_colenso_durnford_history': 'ACADEMIC',         # partisan: always attributed
    'gutenberg_history_zulu_war': 'ACADEMIC',               # the same book
    'archive_zululand_with_british': 'ACADEMIC',            # Norris-Newman
    'en_dictionary_national_biography': 'INSTITUTIONAL',    # DNB on Wikisource
    'wtj_smith_dorrien_memories': 'PRIMARY',                # his later testimony
    'anglozuluwar_battle_rorkes_drift': 'SECONDARY',        # unsigned society web page
}
PUB = {
    'archive_historical_records_24th': 'Paton, Glennie and Penn Symons, Historical Records of the 24th Regiment, 1892 (archive.org full text)',
    'archive_colenso_durnford_history': 'Colenso and Durnford, 1880 (archive.org full text)',
    'gutenberg_history_zulu_war': 'Colenso and Durnford, 1880 (Project Gutenberg text)',
    'archive_through_zulu_country': 'Bertram Mitford, 1883 (archive.org full text)',
    'archive_zululand_with_british': 'Charles Norris-Newman, 1880 (archive.org full text)',
    'en_dictionary_national_biography': 'Dictionary of National Biography, 1901 supplement (Wikisource transcription)',
    'wtj_smith_dorrien_memories': 'Horace Smith-Dorrien, 1925 (wtj.com transcription)',
    'archive_holiday_south_africa': "A Holiday in South Africa, 1882, reprinting the Natal Mercury's narrative (archive.org full text)",
}
for k, v in KIND.items(): S[k]['kind'] = v
for k, v in PUB.items(): S[k]['publisher'] = v

# 2. The quote checker found no quote for c178 (Gutenberg unreachable); c140 states the same from the archive.org copy.
if C['c178']['status'] != 'CUT':
    C['c178']['status'] = 'CUT'
    C['c178']['cutReason'] = 'Quote not found by the checker (Project Gutenberg unreachable); duplicate of c140, which rests on the archive.org copy.'

# 3. ADVISOR claims (birth, rank, appointment) whose quotes the checker found: LOW, and facts of the day itself.
for i in ['c006', 'c007', 'c196', 'c197', 'c198', 'c199', 'c204', 'c207', 'c272', 'c273']:
    C[i]['risk'] = 'LOW'; C[i]['timeframe'] = 'AT_THE_TIME'

# 4. Tagged AT_THE_TIME by the shared scouts, but after the moment (about 15:15 to 15:30) or a later judgement.
for i in ['c021', 'c026', 'c027', 'c044', 'c052', 'c083', 'c099', 'c159', 'c182', 'c252', 'c269', 'c133', 'c041']:
    C[i]['timeframe'] = 'HINDSIGHT'
# Dalton's argument and the consultation are statements about the moment itself: risky, so HIGH.
for i in ['c155', 'c015']: C[i]['risk'] = 'HIGH'

# 5. New claims: splits, narrowings, and Smith's account as the Historical Records print it.
def ev(cid, k): return dict(C[cid]['evidence'][k])
HR = 'archive_historical_records_24th'
LOC = "Smith's account dated Rorke's Drift, 3 February 1879, p. 251 (OCR text; each printed line opens with a quotation mark)"
NEW = [
    dict(topic='BELIEF', timeframe='AT_THE_TIME',
         text="The Rev. George Smith's account (dated Rorke's Drift, 3 February 1879, extracted in the Historical Records of the 24th) says that about 3 o'clock p.m. or shortly after, several mounted men arrived from the camp at Isandhlwana and reported the disaster, and that Lieutenant Bromhead at once struck his camp and sent down to Lieutenant Chard at the ponts to come up and direct the preparations for defence.",
         evidence=[dict(sourceId=HR, locator=LOC, quote="About 3 o'clock p.m., or shortly after, several mounted men arrived from the camp at Isandhlwana, and reported the terrible disaster which had occurred."),
                   dict(sourceId=HR, locator=LOC, quote="at once struck his camp, and sent down to Lieutenant Chard, R.E., who was engaged with some half-a-dozen men at the ponts on the river, to come up and direct the preparations for defence")]),
    dict(topic='SETTING', timeframe='AT_THE_TIME',
         text="Smith's account (3 February 1879) says the two wagons were at once made part of the defensive wall connecting the right-hand front corner of the storehouse with the left-hand back corner of the hospital, about forty paces long, with sacks of mealies forming the remainder and also used as barricades underneath and upon the wagons.",
         evidence=[dict(sourceId=HR, locator=LOC, quote="So the two waggons were at once utilised and made to form part of the defensive wall connecting the right hand front corner of the storehouse with the left hand back corner of the hospital, about forty paces long ; sacks of mealies forming the remainder and being also used as barricades underneath and upon the waggons."),
                   ev('c259', 0)]),
    dict(topic='SETTING', timeframe='AT_THE_TIME',
         text="Smith's account (3 February 1879) says that while the barricades were being built the water-cart was hastily filled and brought within the enclosure.",
         evidence=[dict(sourceId=HR, locator=LOC + "; the OCR reads 'brert' for 'been'", quote="The water-cart in the meantime had brert hastily filled and brought within the enclosure."),
                   ev('c259', 1)]),
    dict(topic='BELIEF', timeframe='AT_THE_TIME',
         text="Surgeon Reynolds, in his account as quoted in a Christie's lot note, says Isandhlwana Mountain, five miles away, shut the scene of action from the view of those who had climbed the hill above the post.",
         evidence=[ev('c047', 0)]),
    dict(topic='CHOICE', timeframe='AT_THE_TIME',
         text="The National Army Museum says Dalton argued that their small force, travelling in open country and burdened with hospital patients, would easily be caught by the fast-moving Zulus, and that it was then agreed to stay and fight. This is the museum's statement of what was argued at the post; Chard's report of 25 January does not record it.",
         evidence=[ev('c155', 0), ev('c249', 0)]),
    dict(topic='CHOICE', timeframe='HINDSIGHT',
         text="The Military History Journal (1979) says that after consultation with Dalton it was decided that any evacuation would be overtaken by the Zulus and that an attempt to hold the ponts would be futile.",
         evidence=[ev('c041', 1)]),
    dict(topic='SETTING', timeframe='AT_THE_TIME',
         text="A detachment of the Natal Native Contingent with its officer was within the post on the afternoon of 22 January until it left soon after 4 p.m. (the Narrative); Chard's report calls it Captain Stephenson's detachment.",
         evidence=[ev('c080', 1), ev('c262', 0)]),
    dict(topic='GROUND_TRUTH', timeframe='HINDSIGHT',
         text="The official Narrative (1881) says about 400 Zulu bodies were found round the post at Rorke's Drift.",
         evidence=[ev('c127', 0)]),
    dict(topic='GROUND_TRUTH', timeframe='HINDSIGHT',
         text="John Laband writes that probably about 600 Zulu died at Rorke's Drift, as well as 17 members of the British garrison.",
         evidence=[ev('c127', 2)]),
]
have = {c['text'] for c in d['claims']}
n = max(int(c['claimId'][1:]) for c in d['claims'])
for c in NEW:
    if c['text'] in have: continue
    n += 1
    d['claims'].append(dict(claimId=f'c{n:03d}', topic=c['topic'], timeframe=c['timeframe'], text=c['text'], evidence=c['evidence'], risk='HIGH', status='SOURCED'))
    print('added', f'c{n:03d}', c['text'][:70])
json.dump(d, open(P, 'w'), indent=1, ensure_ascii=False)
