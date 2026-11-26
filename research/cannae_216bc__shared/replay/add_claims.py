#!/usr/bin/env python3
"""Adds the replay's claims (rp_*) to both Cannae dossiers. Idempotent: an existing id is left alone.
Run from the repo root: python3 research/cannae_216bc__shared/replay/add_claims.py"""
import json, copy

P, L = 'polybius_3', 'livy_22_york'
def c(cid, text, ev):
    return {"claimId": cid, "topic": "OUTCOME", "timeframe": "HINDSIGHT", "text": text,
            "evidence": [{"sourceId": s, "quote": q, "locator": loc} for s, q, loc in ev],
            "risk": "HIGH", "status": "SOURCED"}

CLAIMS = [
 c('rp_light', "Polybius says Terentius placed his light-armed troops in front of the whole force, that the advanced guards were the first to come into action, and that while only the light infantry were engaged neither side had the advantage. Livy also says the battle began with the light infantry.", [
   (P, "the advanced guards were the first to come into action, and at first when only the light infantry were engaged neither side had the advantage", "Polybius 3.115.1"),
   (P, "distance he placed his light-armed troops", "Polybius 3.113.4"),
   (L, "the auxiliaries ran forward, and the battle began with the light infantry", "Livy 22.47")]),
 c('rp_cav_river', "Polybius says the Carthaginian horse finally got the upper hand over the Roman cavalry, killed most of them in the melee and began to drive the rest along the river, cutting them down, and that it was then that the heavy infantry of each side took the place of the light-armed troops and met. Livy says the Roman cavalry was repulsed and fled.", [
   (P, "The Carthaginians finally got the upper hand, killed most of the enemy in the mellay, all the Romans fighting with desperate bravery, and began to drive the rest along the river, cutting them down mercilessly", "Polybius 3.115.4"),
   (P, "it was now that the heavy infantry on each side took the place of the light-armed troops and met", "Polybius 3.115.4"),
   (L, "fierce but short, and the Roman cavalry was repulsed and fled", "Livy 22.47")]),
 c('rp_ranks', "Polybius says the Spaniards and Celts kept their ranks and struggled bravely with the Romans for a time before they gave way. Livy says that as long as the Gauls and Spaniards kept their ranks unbroken the two sides were equally matched.", [
   (P, "and Celts kept their ranks and struggled bravely with the Romans, but soon, borne down by the weight of the legions, they gave way and fell back", "Polybius 3.115.5"),
   (L, "as long as the Gauls and Spaniards kept their ranks unbroken, both sides were equally matched in strength and courage", "Livy 22.47")]),
 c('rp_wheel', "Polybius says that when the Romans had the Africans on both flanks, the Africans on the right wing faced to the left and charged the enemy's flank, and those on the left faced to the right and did the same; the Romans then no longer kept their compact formation but turned singly or in companies to deal with the enemy falling on their flanks.", [
   (P, "beginning from the right charged upon the enemy's flank, while those on the left faced to the right and dressing by the left, did the same, the situation itself indicating to them how to act", "Polybius 3.115.9-10"),
   (P, "they now no longer kept their compact formation but turned singly or in companies to deal with the enemy who was falling on their flanks", "Polybius 3.115.12")]),
 c('rp_paullus', "Polybius says Aemilius, after the cavalry action on the right wing, was still safe and sound and rode along to the centre of the whole line, where he threw himself personally into the combat, and that Hannibal had been in that part of the field since the battle began. Livy says Paulus was seriously wounded at the commencement of the action by a bullet from a sling.", [
   (P, "cavalry action, was still safe and sound", "Polybius 3.116.1"),
   (P, "he rode along to the centre of the whole line, where he not only threw himself personally into the combat and exchanged blows with the enemy but kept cheering on and exhorting his men", "Polybius 3.116.2-3"),
   (P, "Hannibal, who had been in this part of the field since the commencement of the battle, did likewise", "Polybius 3.116.4"),
   (L, "seriously wounded at the commencement of the action by", "Livy 22.49"),
   (L, "a bullet from a sling", "Livy 22.49")]),
 c('rp_numid', "Polybius says the Numidians on the right wing, attacking the cavalry opposite them on the Roman left, neither gained any great advantage nor suffered any serious loss, but kept the enemy's cavalry out of action by drawing them off and attacking them from all sides at once.", [
   (P, "neither gained any great advantage nor suffered any serious loss owing to their peculiar mode of fighting, but they kept the enemy's cavalry out of action by drawing them off and attacking them from all sides at once", "Polybius 3.116.5")]),
 c('rp_pursuit', "Polybius says Hasdrubal left the Numidians to deal with the fleeing Roman allied cavalry and led his own squadrons to where the infantry were engaged, to support the Africans; the Numidians, following up the flying cavalry, killed most of them and unseated others.", [
   (P, "he left them to deal with the Roman cavalry and led his squadrons on to where the infantry were engaged with the object of supporting the Africans", "Polybius 3.116.7"),
   (P, "the Numidians following up the flying cavalry killed most of them and unseated others", "Polybius 3.116.12")]),
 c('rp_front', "Polybius says the surrounded Romans held out as long as they could turn and present a front on every side to the enemy.", [
   (P, "The Romans as long as they could turn and present a front on every side to the enemy, held out, but as the outer ranks continued to fall, and the rest were gradually huddled in and surrounded, they finally all were killed where they stood", "Polybius 3.116.10-11")]),
 c('rp_camp', "Polybius says Hannibal had left a force to guard his camp; when the battle opened the Romans left in their camp assaulted it as ordered; Hannibal, by then victorious in every part of the field, came to its assistance, routed the Romans and shut them up in their camp, killed two thousand of them and afterwards made all the rest prisoners. He counts about ten thousand infantry captured fighting but not in the actual battle.", [
   (P, "Hannibal had left an adequate force to guard his camp, and when the battle opened, the Romans, as they had been ordered, delivered an assault on this force.", "Polybius 3.117.9"),
   (P, "Hannibal, who was now victorious in every part of the field, came to their assistance, and routing the Romans shut them up in their camp", "Polybius 3.117.10-11"),
   (P, "He killed two thousand of them and afterwards made all the rest prisoners", "Polybius 3.117.11"),
   (P, "Of the infantry about ten thousand were captured fighting but not in the actual battle", "Polybius 3.117.3")]),
 c('rp_livy_flight', "Livy says that in the flight 7,000 men escaped to the smaller Roman camp, 10,000 to the larger and about 2,000 to the village of Cannae, and that those in the village were at once surrounded by Carthalo and his cavalry.", [
   (L, "7000 men escaped to the smaller camp, 10,000 to", "Livy 22.49"),
   (L, "the larger, and about 2000 to the village of Cannae. These latter were at", "Livy 22.49"),
   (L, "once surrounded by Carthalo and his cavalry, as the village was quite", "Livy 22.49")]),
 c('rp_livy_surrender', "Livy says that on the day after the battle, when most of the day had been spent collecting the spoils, Hannibal attacked the smaller Roman camp, which surrendered; that 4,000 infantry and 200 cavalry escaped from the larger camp to Canusium; and that those left in the larger camp surrendered it on the same terms.", [
   (L, "next day, as soon as it grew light, they set about gathering the spoils on", "Livy 22.51"),
   (L, "the spoils, Hannibal led his men to the attack on the smaller camp and", "Livy 22.52"),
   (L, "strength and courage, to the number of 4000 infantry and 200 cavalry, made", "Livy 22.52"),
   (L, "those who had been afraid to venture surrendered the camp on the same", "Livy 22.52")]),
]

for side in ('carthaginian', 'roman'):
    path = f'research/cannae_216bc__{side}/dossier.json'
    d = json.load(open(path))
    have = {x['claimId'] for x in d['claims']}
    # Claims verified in the Carthaginian dossier that the Roman replay also rests on.
    if side == 'roman':
        src = json.load(open('research/cannae_216bc__carthaginian/dossier.json'))
        for cid in ('k09',):
            if cid not in have:
                x = copy.deepcopy(next(y for y in src['claims'] if y['claimId'] == cid))
                x['timeframe'] = 'HINDSIGHT'
                d['claims'].append(x); have.add(cid)
                for e in x['evidence']:
                    if not any(s['sourceId'] == e['sourceId'] for s in d['sources']):
                        d['sources'].append(next(s for s in src['sources'] if s['sourceId'] == e['sourceId']))
    for x in CLAIMS:
        if x['claimId'] not in have:
            d['claims'].append(copy.deepcopy(x))
    json.dump(d, open(path, 'w'), indent=2, ensure_ascii=False); open(path, 'a').write('\n')
    print(side, len(d['claims']))
