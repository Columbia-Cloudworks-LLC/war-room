"""Phase-2 corrections from the verifiers' reasons. Idempotent; re-reads the dossier (another agent appends to it)."""
import json
P = 'research/rorkes_drift_1879__zulu/dossier.json'
d = json.load(open(P)); cl = {c['claimId']: c for c in d['claims']}
q = {x['claimId']: x for x in json.load(open('research/rorkes_drift_1879__zulu/quote-check.json'))['claims']}
# 10: drop the evidence items the machine cannot find (a verifier's extra quotes)
DROP = {'c053': 'left the military kraal of Nodwengu on the afternoon of the 17th', 'c055': '(the narrator was in the Nokenke Regiment)', 'c056': 'On the morning of the 22nd of January there was no intention whatever'}
for i, start in DROP.items():
    cl[i]['evidence'] = [e for e in cl[i]['evidence'] if not (e['sourceId'] == 'archive_history_zulu_war_2' and e['quote'].startswith(start))]
T = {
 'c020': "The narrative taken down from Cetshwayo by Captain Poole through the interpreter Mr Longcast (Macmillan's Magazine, February 1880) says the armies had orders to drive back the columns and were not hampered with any particular instructions; the same narrative says that to have organised raids into Natal would have been easy for Cetshwayo, but it was not his programme. It quotes no order about crossing the river.",
 'c027': "The Zulu deserter says the army left the military kraal of Nodwengu on the afternoon of 17 January, and on the 21st occupied a valley under the spurs of the Ngutu hill, about four miles from Isandlwana (not named Ngwebeni in this source), with the Undi Corps and the Udhloko on the left.",
 'c034': "Laband names Sothondose's Drift (Fugitives' Drift) as the drift where the British survivors of Isandlwana tried to cross the Mzinyathi on the afternoon of 22 January.",
 'c052': "Laband says the Zulu believed they could win against whites carrying firearms if they could force them to give battle in the open field outside their defences.",
 'c267': "Mehlokazulu says the army did not mean to fight on 22 January because it was the new moon, and that the Zulus did not see Chelmsford's army leave the camp but heard the report of firearms and saw him returning.",
 'c281': "G. A. Chadwick's 1978 tour notes state that the force approaching Rorke's Drift was mainly the Undi Corps, some 3,000 strong, which had held the right flank at Isandlwana and taken almost no part in the fighting, and that it crossed the river about two miles downstream of Rorke's Drift and approached over Shiyane (Eshiyane) hill. They give no source.",
 'c283': "Norris-Newman, with Chelmsford's returning column on the morning of 23 January 1879, saw a returning Zulu impi and, 'judging from the numerous evidences of burning kraals bordering the Buffalo river itself', concluded that it was part of the army which had attacked the post at Rorke's Drift and was 'now on their way back to Ulundi, after raiding the Border'. He names no kraal, farm or owner, and the inference is his.",
 'c113': "A Military History Journal article of 1979 gives, as its own reconstruction and without footnotes, that the uThulwana and the uDloko (printed 'uDlobo') crossed the Buffalo at a bend by forming a chain of linked arms and moved toward Rorke's Drift on the Natal side, while the inDlu-yengwe crossed in the wake of the fugitives and turned north; the two groups met on a small knoll and advanced under Dabulamanzi.",
 'c294': "Bishop Colenso's Note 10 in Vijn's book (1880) reports, at second hand, what four native wagon-drivers who had escaped from Isandlwana stated about a week after the battle: just as they had crossed the Buffalo, a Zulu induna on horseback on the other side shouted to his men, who were about to cross into Natal, 'Has he said you were to cross? He is not invading! He is only defending the land of the Zulus! Come back!' The drivers name no induna; Colenso infers 'This Induna, it appears, was Vumandaba', says his men obeyed and did not cross, and contrasts him with 'his colleague, Dabulamanzi', who led the force which attacked Rorke's Drift.",
 'c302': "The narrative taken down from Cetshwayo by Captain Poole through the interpreter Mr Longcast, printed in Macmillan's Magazine in February 1880, says of the armies he sent out that they had orders to drive back the columns, were not hampered with any particular instructions, and were left to act independently as they thought best.",
}
for i, t in T.items(): cl[i]['text'] = t
for i in ['c260', 'c264', 'c297', 'c305']:
    cl[i]['text'] = cl[i]['text'].replace('after his surrender in 1879', 'after his capture in 1879').replace('after his surrender (August 1879)', 'after his capture in 1879').replace('after his surrender in August 1879', 'after his capture in 1879').replace('given after his surrender', 'given after his capture')
ev = dict(sourceId='archive_zululand_with_british', quote='after raiding the Border', locator='Norris-Newman 1880, p. 65 (the sentence runs over the page break from p. 64)')
if not any(e['quote'] == ev['quote'] for e in cl['c283']['evidence']): cl['c283']['evidence'].append(ev)
used = {e['sourceId'] for c in d['claims'] for e in c['evidence']}
d['sources'] = [s for s in d['sources'] if s['sourceId'] in used or s['sourceId'] != 'archive_history_zulu_war_2']
json.dump(d, open(P, 'w'), indent=1, ensure_ascii=False)
print('archive_history_zulu_war_2 still used:', 'archive_history_zulu_war_2' in used)
