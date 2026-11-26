"""make_replay.py: writes research/winter_storm_1942__german/replay.json (run from the repo root:
python3 -I research/winter_storm_1942__german/make_replay.py, then npm run stage -- winter_storm_1942__german).
Edit this file, not replay.json."""
import json, os

BID = 'winter_storm_1942__german'
GAZ = 'research/winter_storm_1942__german/gazetteer.md'
APPROX = 'approximate: set beside the sourced places for the drawing, not itself sourced'
P = {}


def place(key, lat, lon, label, frm=APPROX):
    P[key] = {'lat': lat, 'lon': lon, 'label': label, 'from': frm}


place('verkhne_kumsky', 48.0900, 43.4386, 'Verkhne-Kumsky', GAZ)
place('vasilyevka', 48.1354, 43.8199, 'Vasilyevka', GAZ)
place('gromoslavka', 48.1970, 43.6203, 'Gromoslavka', GAZ)
place('kotelnikovo', 47.6332, 43.1411, 'Kotelnikovo', GAZ)
place('tatsinskaya', 48.1939, 41.2809, 'Tatsinskaya', GAZ)
place('morozovsk', 48.3524, 41.8288, 'Morozovsk', GAZ)
place('zalivsky', 47.9781, 43.4605, 'Zalivsky, on the Aksay', GAZ)
place('boguchar', 49.93245, 40.554475, 'Boguchar', 'npm run -s gaz -- find DON_VOLGA "Богучар" (node/392895245)')
place('pocket', 48.81, 44.19, 'Stalingrad pocket', GAZ + ' (approximate area: Stalingrad pocket)')
place('armour', 48.66, 43.92, 'Breakout armour', GAZ + ' (approximate area: breakout armour)')
place('ring', 48.575, 43.90, 'Soviet ring, southern face', 'approximate: outside the south-west face between Marinovka and Prudboy (gazetteer.md)')
place('ring_w', 48.60, 43.75, 'ring_w'); place('ring_e', 48.55, 44.05, 'ring_e')
place('lvii_1', 48.14, 43.70, 'South bank of the Myshkova', 'approximate: between Gromoslavka and Vasilyevka (gazetteer.md), south of the river')
place('lvii_1w', 48.165, 43.60, 'lvii_1w'); place('lvii_1e', 48.115, 43.80, 'lvii_1e')
place('g2', 48.19, 43.745, 'North bank of the Myshkova', 'approximate: between Gromoslavka and Vasilyevka (gazetteer.md), north of the river')
place('g2_w', 48.215, 43.63, 'g2_w'); place('g2_e', 48.165, 43.86, 'g2_e')
place('lvii_2', 48.00, 43.48, 'North of the Aksay', 'approximate: beside Zalivsky (gazetteer.md)')
place('lvii_2w', 48.015, 43.33, 'lvii_2w'); place('lvii_2e', 47.985, 43.63, 'lvii_2e')
place('g2_2', 48.05, 43.52, 'g2_2'); place('g2_2w', 48.065, 43.37, 'g2_2w'); place('g2_2e', 48.035, 43.67, 'g2_2e')
place('g2_3', 47.66, 43.17, 'g2_3')
place('ital', 49.86, 40.70, 'Italian Eighth Army', 'approximate: on the Don by Boguchar, where claim c170 has the breach')
place('ital_w', 49.93, 40.35, 'ital_w'); place('ital_e', 49.78, 41.15, 'ital_e')
place('ital_rout', 49.45, 40.45, 'ital_rout')
place('swf', 49.99, 40.74, 'Southwest Front', 'approximate: across the Don from Boguchar (claim c170)')
place('swf_1', 49.82, 40.72, 'swf_1')
place('swf_2', 49.45, 40.85, 'swf_2')
place('tc24_0', 49.90, 40.60, 'tc24_0')
place('tc24_1', 49.0, 41.0, 'tc24_1')
place('tc24_2', 48.235, 41.29, 'tc24_2')
place('drawn', 48.33, 41.97, 'drawn')
place('cam_1', 48.45, 43.95, 'cam_1'); place('cam_mysh', 48.15, 43.70, 'cam_mysh')
place('cam_don', 48.95, 41.5, 'cam_don'); place('cam_tats', 48.25, 41.55, 'cam_tats')
place('cam_west', 48.25, 42.75, 'cam_west'); place('cam_back', 47.92, 43.45, 'cam_back')


def at(k):
    assert k in P, k
    return '@' + k


def front(a, b):
    return [at(a), at(b)]


def ev(kind, **k):
    return dict(kind=kind, **k)


forces = [
    dict(forceId='sixth', label='Sixth Army', allegiance='FRIENDLY', kind='INFANTRY', strength=246000, counted='men on the ration strength',
         position=at('pocket'), featureId='zone_pocket', claims=['c181']),
    dict(forceId='armour', label='Breakout armour', allegiance='FRIENDLY', kind='ARMOUR', position=at('armour'), featureId='zone_armour', claims=['c061']),
    dict(forceId='lvii', label='57th Panzer Corps', allegiance='FRIENDLY', kind='ARMOUR', position=at('verkhne_kumsky'), featureId='zone_lvii', claims=['c234', 'c120']),
    dict(forceId='drawn', label='Armour drawn off', allegiance='FRIENDLY', kind='ARMOUR', claims=['c201', 'c204', 'c207']),
    dict(forceId='transports', label='Transport aircraft', allegiance='FRIENDLY', kind='AIRCRAFT', position=at('tatsinskaya'), featureId='site_tatsinskaya', claims=['c147', 'c148']),
    dict(forceId='ital', label='Italian Eighth Army', allegiance='FRIENDLY', kind='INFANTRY', position=at('ital'), front=front('ital_w', 'ital_e'), claims=['c168', 'c170']),
    dict(forceId='ring', label='Soviet ring', allegiance='ENEMY', kind='INFANTRY', position=at('ring'), front=front('ring_w', 'ring_e'), claims=['c027']),
    dict(forceId='g2', label='Second Guards Army', allegiance='ENEMY', kind='INFANTRY', position=at('g2'), front=front('g2_w', 'g2_e'), claims=['c174', 'c175']),
    dict(forceId='swf', label='Southwest Front', allegiance='ENEMY', kind='INFANTRY', position=at('swf'), claims=['c168']),
    dict(forceId='tc24', label='24th Tank Corps', allegiance='ENEMY', kind='ARMOUR', claims=['c170', 'c171']),
]

scenes = [
    dict(title='The order', when='19 December 1942, evening', light='DUSK', frame=dict(center=at('cam_1'), spanKm=120), shots=[
        dict(text='On the nineteenth of December Hoth\'s Fifty-Seventh Panzer Corps reached the Myshkova. Its spearhead stood 48 kilometres from the southern face of the ring.',
             caveat='48 kilometres is Manstein\'s figure; Ziemke has thirty-five miles. Doerr has the 17th Panzer Division on the south bank that afternoon.',
             claims=['c234', 'c027'],
             events=[ev('MOVE', force='lvii', to=at('lvii_1'), front=front('lvii_1w', 'lvii_1e')), ev('HOLD', force='g2'),
                     ev('NOTE', at=at('lvii_1'), text='48 km to the ring', start=0.7)]),
        dict(text='At 18:00 Manstein\'s order went to Sixth Army: make ready to break out toward Hoth, and on the signal Thunderclap give up the fortress. Paulus held every front and waited for the signal.',
             caveat='Manstein\'s account of his own order. Adam has Paulus say that evening that the only answer from Army Group was to wait, and begin Thunderclap only on a direct order.',
             claims=['c010', 'c013', 'c015', 'c312'],
             events=[ev('HOLD', force='sixth'), ev('HOLD', force='armour'), ev('HOLD', force='ring'),
                     ev('NOTE', at=at('pocket'), text='Thunderclap: only on a direct order')]),
        dict(text='Hitler refused. Sixth Army was to hold until a firm contact was made, and Army Group Don did not press its order.',
             caveat='Ziemke for Hitler\'s refusal; Doerr for the army group not insisting, after Paulus\'s answer of the twentieth.',
             claims=['c154', 'c215'],
             events=[ev('HOLD', force='sixth'), ev('HOLD', force='ring'), ev('HOLD', force='lvii')]),
    ]),
    dict(title='On the Myshkova', when='19 to 23 December 1942', light='DAY', frame=dict(center=at('cam_mysh'), spanKm=45), shots=[
        dict(text='That night a German tank brigade broke into Vasilyevka and seized its bridge over the Myshkova. By dawn it was fighting hard to hold it.',
             caveat='Doerr: the brigade was Hünersdorff\'s, of the 6th Panzer Division.',
             claims=['c235'],
             events=[ev('FIRE', force='lvii', target='g2', weapon='ARTILLERY', start=0, end=0.5),
                     ev('FIRE', force='g2', target='lvii', weapon='ARTILLERY', start=0.5, end=1),
                     ev('NOTE', at=at('vasilyevka'), text='Bridge seized, night of 19 December')]),
        dict(text='The Soviet Second Guards Army was arriving. Two of its divisions had been on the river since the eighteenth, and on the twentieth its main forces were deploying along the north bank.',
             caveat='Vasilevsky, who was there for the Stavka.',
             claims=['c174', 'c175'],
             events=[ev('HOLD', force='g2'), ev('NOTE', at=at('g2'), text='Second Guards Army, 18 to 20 December')],
             advice=dict(advisorRole='INTEL', nodeId='intel_eismann', said="Hoth's army had run into a strong enemy, superior in numbers, and could not advance", verdict='BORNE_OUT')),
        dict(text='On the twentieth the Seventeenth Panzer Division attacked Gromoslavka and failed. The Soviet divisions at Gromoslavka and Vasilyevka lost more than half their men, and held.',
             caveat='Doerr for the German attack, Vasilevsky for the Soviet losses: the 98th Rifle Division and the 3rd Guards Rifle Division.',
             claims=['c236', 'c176'],
             events=[ev('CLASH', forces=['lvii', 'g2'], start=0, end=0.7), ev('LOSS', force='g2', severity='HEAVY', start=0.3, end=0.8),
                     ev('HOLD', force='g2'), ev('NOTE', at=at('gromoslavka'), text='Attack failed, 20 December', start=0.6)]),
        dict(text='That evening Manstein asked whether Sixth Army could break out within twenty-four hours. Paulus answered that he had fuel for thirty kilometres, and must wait until Hoth came that near.',
             caveat='Doerr dates the exchange; Manstein leaves it undated. Next day Schmidt told Army Group the fuel would carry the army only twelve miles. Adam counts 40 to 50 tanks fit for battle, Manstein about 100.',
             claims=['c214', 'c156', 'c061', 'c183'], frame=dict(center=at('cam_1'), spanKm=120),
             events=[ev('HOLD', force='armour'), ev('HOLD', force='ring'), ev('HOLD', force='sixth'),
                     ev('NOTE', at=at('armour'), text='Fuel for 30 km')],
             tally=[dict(label='Fuel in the pocket', value='enough for 30 km', allegiance='FRIENDLY'), dict(label='Hoth from the ring', value='48 km', allegiance='FRIENDLY')]),
        dict(text='On the twenty-third Paulus asked Manstein for authority to begin preparations that could not be reversed. Manstein could not give it that day.',
             caveat='The teleprinter conference of 23 December, from Ziemke.',
             claims=['c031'], frame=dict(center=at('cam_1'), spanKm=120),
             events=[ev('HOLD', force='sixth'), ev('HOLD', force='armour'), ev('HOLD', force='lvii')]),
    ]),
    dict(title='The middle Don', when='16 to 24 December 1942', light='DAY', frame=dict(center=at('cam_don'), spanKm=300), shots=[
        dict(text='Far to the north-west, the Soviet Southwest Front had struck the Italian Eighth Army on the sixteenth. In four days it tore a hole a hundred miles wide, and drove south behind Army Group Don.',
             caveat='Ziemke. The Italian line is drawn only roughly, on the Don by Boguchar.',
             claims=['c168'],
             events=[ev('MOVE', force='swf', to=at('swf_1'), pace='CHARGE', start=0, end=0.35), ev('CLASH', forces=['swf', 'ital'], start=0.3, end=0.6),
                     ev('ROUT', force='ital', to=at('ital_rout'), start=0.5, end=1), ev('MOVE', force='swf', to=at('swf_2'), start=0.6, end=1),
                     ev('NOTE', at=at('ital'), text='A hundred-mile breach', start=0.6)]),
        dict(text='The Twenty-Fourth Tank Corps went into the breach near Boguchar at 18:30 on the seventeenth. It drove some 300 kilometres, for the airfield that fed the pocket.',
             caveat='Zhukov\'s account. Manstein puts Tatsinskaya 220 kilometres from the pocket.',
             claims=['c170', 'c147'],
             events=[ev('ENTER', force='tc24', to=at('tc24_1'), **{'from': at('tc24_0')}), ev('HOLD', force='transports'),
                     ev('NOTE', at=at('tatsinskaya'), text='Airlift base')]),
        dict(text='On the morning of the twenty-fourth it attacked Tatsinskaya. The airfield was lost, and a snowstorm cut what air supply was left.',
             caveat='Zhukov says the corps held the place five days; Manstein that it was retaken on the twenty-eighth. Ziemke gives 90 tons a day flown in from 1 to 23 December; Doerr puts the army\'s least need at 946.',
             claims=['c171', 'c148', 'c114', 'c243', 'c036', 'c218'], frame=dict(center=at('cam_tats'), spanKm=110),
             events=[ev('MOVE', force='tc24', to=at('tc24_2'), pace='CHARGE', start=0, end=0.5),
                     ev('FIRE', force='tc24', target='transports', weapon='ARTILLERY', start=0.5, end=0.9),
                     ev('LEAVE', force='transports', start=0.7, end=1),
                     ev('NOTE', at=at('tatsinskaya'), text='Lost, 24 December', start=0.7)],
             advice=dict(advisorRole='LOGISTICS', nodeId='log_air', said='I told him it cannot be done, especially in this weather', verdict='BORNE_OUT'),
             tally=[dict(label='Flown in, 1 to 23 December', value='90 tons a day', allegiance='FRIENDLY'), dict(label='Least daily need (Doerr)', value='946 tons', allegiance='FRIENDLY')]),
        dict(text='To hold Morozovsk and win back Tatsinskaya, Manstein had to take armour from the relief front.',
             caveat='The sources name different divisions: Doerr and the High Command\'s report of 25 December the 6th Panzer, from Hoth\'s corps; Ziemke the 11th Panzer, from Fourth Panzer Army.',
             claims=['c204', 'c201', 'c207'], frame=dict(center=at('cam_west'), spanKm=230),
             events=[ev('ENTER', force='drawn', to=at('drawn'), **{'from': at('lvii_1')}), ev('NOTE', at=at('morozovsk'), text='Morozovsk held')]),
    ]),
    dict(title='Driven back', when='24 to 29 December 1942', light='DAY', frame=dict(center=at('cam_back'), spanKm=100), shots=[
        dict(text='That same day Second Guards Army attacked, and threw the relief corps back to the Aksay. By the twenty-fifth its two divisions had nineteen tanks between them.',
             caveat='Ziemke; Manstein says the corps could no longer hold the Myshkova on the twenty-fifth.',
             claims=['c137', 'c163'],
             events=[ev('CLASH', forces=['g2', 'lvii'], start=0, end=0.4), ev('LOSS', force='lvii', severity='HEAVY', start=0.2, end=0.5),
                     ev('MOVE', force='lvii', to=at('lvii_2'), front=front('lvii_2w', 'lvii_2e'), pace='WITHDRAW', start=0.4, end=1),
                     ev('MOVE', force='g2', to=at('g2_2'), front=front('g2_2w', 'g2_2e'), start=0.5, end=1)],
             tally=[dict(label='Tanks, 57th Panzer Corps, 25 December', value='19', allegiance='FRIENDLY')]),
        dict(text='On the twenty-sixth Paulus reported that losses, cold and hunger had so weakened his army that it could not break out unless a corridor was opened first. It had lost 28,000 men in a month.',
             caveat='Ziemke: 28,000 between 22 November and 23 December.',
             claims=['c164', 'c182'], frame=dict(center=at('cam_1'), spanKm=120),
             events=[ev('HOLD', force='sixth'), ev('LOSS', force='sixth', severity='LIGHT'), ev('HOLD', force='ring')],
             advice=dict(advisorRole='INTEL', nodeId='intel_conference', said='in four or five days we might be capable of no attack at all', verdict='BORNE_OUT'),
             tally=[dict(label='Sixth Army\'s losses, 22 November to 23 December', value='28,000', allegiance='FRIENDLY')]),
        dict(text='On the morning of the twenty-ninth the Soviets took Kotelnikovo, where the relief had started. Winter Storm was over.',
             caveat='Ziemke and Bauer: Second Guards and Fifty-first Armies.',
             claims=['c166', 'c120'], frame=dict(center=at('cam_back'), spanKm=130),
             events=[ev('LEAVE', force='lvii', start=0, end=0.6), ev('MOVE', force='g2', to=at('g2_3'), start=0.2, end=1),
                     ev('NOTE', at=at('kotelnikovo'), text='Taken, 29 December', start=0.8)]),
        dict(text='Thunderclap was never signalled. Paulus refused a demand to surrender on the eighth of January, and the pocket fought on until the second of February.',
             caveat='Hitler answered Manstein\'s proposals of 24 December with questions. The last of the pocket ceased fighting on 2 February 1943.',
             claims=['c154', 'c215', 'c034', 'c258', 'rp_end'], frame=dict(center=at('cam_1'), spanKm=120),
             events=[ev('HOLD', force='sixth'), ev('HOLD', force='ring'), ev('NOTE', at=at('pocket'), text='No signal came')]),
    ]),
]

replay = dict(
    title='Winter Storm',
    otherwise=dict(text='History records a different order. On the nineteenth of December 1942 Paulus held every front and waited for the Führer\'s release, or for Hoth. He cited the Führer\'s order forbidding him to give up Stalingrad, and reckoned his fuel would carry an attack only thirty kilometres.',
                   claims=['c059', 'c062', 'c312']),
    forces=forces, scenes=scenes,
    result=dict(text='Hoth was stopped on the Myshkova and driven back; Kotelnikovo fell on 29 December 1942, and Sixth Army stayed in the pocket.', claims=['c137', 'c166', 'c215']),
)

corpus = json.load(open(f'public/corpus/{BID}.json'))
shots = [s for sc in scenes for s in sc['shots']]
for s in shots:
    a = s.get('advice')
    if a:
        assert a['said'] in corpus['nodes'][a['nodeId']]['transcript'], a['said']
used = {x.split('"')[0] for x in json.dumps(replay).split('"@')[1:]}
out = dict(briefingId=BID, places={k: v for k, v in P.items() if k in used}, replay=replay)
json.dump(out, open(os.path.join('research', BID, 'replay.json'), 'w'), indent=1, ensure_ascii=False)
print(len(scenes), 'scenes,', len(shots), 'shots,', sum(len(s['text'].split()) for s in shots), 'words; unused places:', sorted(set(P) - used))
