"""make_replay.py: writes research/uranus_1942__soviet/replay.json (run from the repo root:
python3 -I research/uranus_1942__soviet/make_replay.py, then npm run stage -- uranus_1942__soviet).
Edit this file, not replay.json."""
import json, os

BID = 'uranus_1942__soviet'
GAZ = 'research/uranus_1942__soviet/gazetteer.md'
APPROX = 'approximate: set beside the sourced places for the drawing, not itself sourced'
P = {}


def place(key, lat, lon, label, frm=APPROX):
    P[key] = {'lat': lat, 'lon': lon, 'label': label, 'from': frm}


place('seraf', 49.58353, 42.732782, 'Serafimovich', GAZ)
place('kletskaya', 49.311558, 43.059322, 'Kletskaya', GAZ)
place('kalach', 48.681876, 43.538, 'Kalach', GAZ)
place('tsatsa', 48.196014, 44.677059, 'Lake Tsatsa', GAZ)
place('abganerovo', 48.13612, 44.11137, 'Abganerovo', GAZ)
place('stalingrad', 48.708191, 44.515335, 'Stalingrad', GAZ)
place('red_october', 48.763022, 44.56007, 'Red October works', GAZ)
place('sovetsky', 48.63, 43.66, 'Sovetsky (approximate)',
      'approximate: the khutor of 1942 has no OpenStreetMap object (gazetteer.md); set east of the Don beyond Kalach after Ziemke and Bauer, who have 4th Tank Corps cross the Don and cover another ten miles (claim rp_kalach)')
place('chir', 48.899574, 42.1716, 'The Chir', 'npm run -s gaz -- find DON_VOLGA "Чир" (Chirskiy, node/356772542), for the river line')
# Lines and camera points
place('ta5', 49.455, 42.68, 'Serafimovich bridgehead', 'approximate: on the right bank south-west of Serafimovich (gazetteer.md, zone_seraf)')
place('ta5_w', 49.47, 42.45, 'ta5_w'); place('ta5_e', 49.44, 42.92, 'ta5_e')
place('a21', 49.30, 43.09, 'Kletskaya bridgehead', 'approximate: beside Kletskaya (gazetteer.md, unit_21a)')
place('a21_w', 49.33, 42.98, 'a21_w'); place('a21_e', 49.27, 43.20, 'a21_e')
place('a65', 49.275, 43.39, '65th Army', 'approximate: east of Kletskaya, the start of the briefing\'s route_65')
place('a65_w', 49.25, 43.28, 'a65_w'); place('a65_e', 49.30, 43.50, 'a65_e')
place('a65_1', 49.20, 43.47, 'a65_1'); place('a65_1w', 49.17, 43.36, 'a65_1w'); place('a65_1e', 49.23, 43.58, 'a65_1e')
place('rom3', 49.35, 42.80, 'Romanian Third Army', 'approximate: facing both bridgeheads (gazetteer.md, zone_rom3)')
place('rom3_w', 49.42, 42.40, 'rom3_w'); place('rom3_e', 49.22, 43.22, 'rom3_e')
place('ta5_1', 49.39, 42.69, 'ta5_1'); place('ta5_1w', 49.42, 42.47, 'ta5_1w'); place('ta5_1e', 49.36, 42.92, 'ta5_1e')
place('a21_1', 49.26, 43.07, 'a21_1'); place('a21_1w', 49.29, 42.96, 'a21_1w'); place('a21_1e', 49.23, 43.18, 'a21_1e')
place('ta5_2', 49.30, 42.66, 'ta5_2'); place('ta5_2w', 49.33, 42.45, 'ta5_2w'); place('ta5_2e', 49.27, 42.88, 'ta5_2e')
place('a21_2', 49.19, 43.05, 'a21_2'); place('a21_2w', 49.22, 42.94, 'a21_2w'); place('a21_2e', 49.16, 43.16, 'a21_2e')
place('rom3_rout', 49.10, 42.35, 'rom3_rout')
place('tc26_1', 49.24, 42.66, 'tc26_1', 'approximate: twenty kilometres beyond the Romanian line (claim c178)')
place('tc4_1', 49.11, 43.10, 'tc4_1', 'approximate: twenty kilometres beyond the Romanian line (claim c178)')
place('pz48', 49.10, 42.60, '48th Panzer Corps', 'approximate: behind Romanian Third Army, where claim c140 has the corps headquarters moved in')
place('tc26_2', 49.14, 42.63, 'tc26_2')
place('tc26_3', 48.95, 43.15, 'tc26_3'); place('tc4_3', 48.92, 43.40, 'tc4_3')
place('tc4_meet', 48.655, 43.63, 'tc4_meet')
place('south', 48.20, 44.70, 'The lakes', 'approximate: east of the lake chain, beside Lake Tsatsa (gazetteer.md, zone_lakes)')
place('south_n', 48.40, 44.66, 'south_n'); place('south_s', 48.02, 44.74, 'south_s')
place('south_1', 48.20, 44.61, 'south_1'); place('south_1n', 48.40, 44.58, 'south_1n'); place('south_1s', 48.02, 44.64, 'south_1s')
place('south_2', 48.21, 44.48, 'south_2'); place('south_2n', 48.40, 44.45, 'south_2n'); place('south_2s', 48.03, 44.52, 'south_2s')
place('rom6', 48.20, 44.575, 'Romanian Sixth Corps', 'approximate: along the lake chain south of Beketovka (claim rp_south)')
place('rom6_n', 48.40, 44.55, 'rom6_n'); place('rom6_s', 48.02, 44.60, 'rom6_s')
place('rom6_rout', 48.05, 44.20, 'rom6_rout')
place('germans', 48.73, 44.40, 'Sixth and Fourth Panzer Armies', 'approximate: west of the city centre (gazetteer.md, zone_germans), offset from 62nd Army on the bank')
place('cam_all', 48.90, 43.65, 'cam_all'); place('cam_north', 49.28, 42.85, 'cam_north')
place('cam_south', 48.28, 44.45, 'cam_south'); place('cam_kalach', 48.78, 43.45, 'cam_kalach')
place('cam_meet', 48.55, 43.85, 'cam_meet'); place('cam_ring', 48.72, 44.10, 'cam_ring')
place('pocket', 48.78, 44.15, 'The pocket', 'approximate: between Kalach and the Volga, where the ring of claim c177 closed')


def at(k):
    assert k in P, k
    return '@' + k


def front(a, b):
    return [at(a), at(b)]


forces = [
    dict(forceId='ta5', label='5th Tank Army', allegiance='FRIENDLY', kind='INFANTRY', position=at('ta5'), front=front('ta5_w', 'ta5_e'), featureId='zone_seraf', claims=['rp_guns', 'rp_0850']),
    dict(forceId='a21', label='21st Army', allegiance='FRIENDLY', kind='INFANTRY', position=at('a21'), front=front('a21_w', 'a21_e'), featureId='unit_21a', claims=['rp_guns', 'rp_4tc']),
    dict(forceId='a65', label='65th Army, Don Front', allegiance='FRIENDLY', kind='INFANTRY', position=at('a65'), front=front('a65_w', 'a65_e'), claims=['c177']),
    dict(forceId='tc26', label='1st and 26th Tank Corps', allegiance='FRIENDLY', kind='ARMOUR', claims=['c178', 'rp_kalach']),
    dict(forceId='tc4', label='4th Tank Corps', allegiance='FRIENDLY', kind='ARMOUR', claims=['rp_4tc', 'c182']),
    dict(forceId='south', label='57th and 51st Armies', allegiance='FRIENDLY', kind='INFANTRY', position=at('south'), front=front('south_n', 'south_s'), featureId='zone_lakes', claims=['rp_south']),
    dict(forceId='mech4', label='4th Mechanised Corps', allegiance='FRIENDLY', kind='ARMOUR', claims=['c230', 'c182']),
    dict(forceId='a62', label='62nd Army', allegiance='FRIENDLY', kind='INFANTRY', position=at('red_october'), featureId='zone_62a', claims=['c088']),
    dict(forceId='rom3', label='Romanian Third Army', allegiance='ENEMY', kind='INFANTRY', position=at('rom3'), front=front('rom3_w', 'rom3_e'), featureId='zone_rom3', claims=['rp_guns', 'rp_collapse']),
    dict(forceId='pz48', label='48th Panzer Corps', allegiance='ENEMY', kind='ARMOUR', position=at('pz48'), claims=['c140', 'c203', 'rp_48pz']),
    dict(forceId='rom6', label='Romanian Sixth Corps', allegiance='ENEMY', kind='INFANTRY', position=at('rom6'), front=front('rom6_n', 'rom6_s'), claims=['rp_south', 'rp_hoth']),
    dict(forceId='germans', label='Sixth and Fourth Panzer Armies', allegiance='ENEMY', kind='INFANTRY', position=at('germans'), featureId='zone_germans', claims=['c185']),
]


def ev(kind, **k):
    return dict(kind=kind, **k)


scenes = [
    dict(title='The plan approved', when='13 to 18 November 1942', light='DAY', frame=dict(center=at('cam_all'), spanKm=230), shots=[
        dict(text='On the thirteenth of November Stalin approved the plan and its dates. Three fronts would strike the flanks on either side of Stalingrad, and their tanks would meet near Kalach.',
             caveat='Zhukov and Vasilevsky both describe the approval; neither names everyone present.',
             claims=['c028', 'c029', 'c002'],
             events=[ev('HOLD', force='ta5'), ev('HOLD', force='a21'), ev('HOLD', force='south'),
                     ev('NOTE', at=at('kalach'), text='Where the pincers were to meet')]),
        dict(text='The Southwestern Front and the Sixty-Fifth Army would go on the nineteenth, the Stalingrad Front a day later. Until then the city had to hold on what it had.',
             caveat='Stalin\'s cable of 15 November left the day to Zhukov, who set these dates with Vasilevsky.',
             claims=['c032', 'c193'],
             events=[ev('NOTE', at=at('seraf'), text='19 November'), ev('NOTE', at=at('tsatsa'), text='20 November'), ev('HOLD', force='a62'), ev('HOLD', force='a65')]),
        dict(text='Ice was running on the Volga, and Chuikov\'s army was given no new units and no tanks. By the nineteenth its front was nowhere more than a kilometre deep.',
             caveat='Chuikov\'s own account in both memoirs; he calls the refusal understandable.',
             claims=['c317', 'c193', 'c088'], frame=dict(center=at('stalingrad'), spanKm=45),
             events=[ev('FIRE', force='germans', target='a62', weapon='ARTILLERY'), ev('HOLD', force='a62'),
                     ev('NOTE', at=at('red_october'), text='62nd Army: a kilometre deep')]),
    ]),
    dict(title='The Don bridgeheads', when='19 November 1942', light='DAY', frame=dict(center=at('cam_north'), spanKm=110), shots=[
        dict(text='At 07:30 on the nineteenth, 3,500 guns and mortars opened on the Romanian Third Army. Fog and falling snow kept the aircraft on the ground.',
             caveat='Ziemke and Bauer give the alert at 07:20 and the order to fire ten minutes later. Pryamitsyn counts only 106 sorties by the assault aircraft that day.',
             claims=['rp_guns', 'c138', 'c265'],
             events=[ev('FIRE', force='ta5', target='rom3', weapon='ARTILLERY'), ev('FIRE', force='a21', target='rom3', weapon='ARTILLERY'), ev('HOLD', force='rom3')],
             tally=[dict(label='Soviet guns and mortars', value='3,500', allegiance='FRIENDLY')]),
        dict(text='At 08:50 the infantry went in from the Serafimovich and Kletskaya bridgeheads. The Romanian line practically collapsed under the first assault.',
             caveat='Ziemke and Bauer, from German records. Their figure for the Romanians in the three armies of the area is 245,000.',
             claims=['rp_0850', 'rp_collapse'],
             events=[ev('MOVE', force='ta5', to=at('ta5_1'), front=front('ta5_1w', 'ta5_1e'), pace='CHARGE', start=0, end=0.5),
                     ev('MOVE', force='a21', to=at('a21_1'), front=front('a21_1w', 'a21_1e'), pace='CHARGE', start=0, end=0.5),
                     ev('MOVE', force='a65', to=at('a65_1'), front=front('a65_1w', 'a65_1e'), start=0, end=0.8),
                     ev('CLASH', forces=['ta5', 'a21', 'rom3'], start=0.45, end=0.8),
                     ev('ROUT', force='rom3', to=at('rom3_rout'), start=0.7, end=1)],
             advice=dict(advisorRole='LOGISTICS', nodeId='log_ready', said="From prisoners we know the Romanians' general fighting standard is not high", verdict='BORNE_OUT')),
        dict(text='Early in the afternoon the tank corps drove through the gap. The Romanians had no anti-tank gun heavier than 47 millimetres, and by nightfall the tanks were some twenty kilometres on.',
             caveat='Ziemke and Bauer put 5th Tank Army\'s corps through between 13:00 and 14:00 and 4th Tank Corps an hour later; Samsonov has 4th Tank Corps committed at 12:00. Twenty kilometres is Vasilevsky\'s figure; Samsonov gives 1st Tank Corps eighteen.',
             claims=['rp_collapse', 'rp_4tc', 'c178'],
             events=[ev('ENTER', force='tc26', to=at('tc26_1'), **{'from': at('ta5_1')}),
                     ev('ENTER', force='tc4', to=at('tc4_1'), **{'from': at('a21_1')}),
                     ev('MOVE', force='ta5', to=at('ta5_2'), front=front('ta5_2w', 'ta5_2e')),
                     ev('MOVE', force='a21', to=at('a21_2'), front=front('a21_2w', 'a21_2e'))]),
        dict(text='Behind the Romanians stood the Forty-Eighth Panzer Corps, a strong reserve only on paper: its Twenty-Second Panzer Division had forty-six tanks. It could not join its two divisions, and barely escaped across the Chir.',
             caveat='Ziemke. Thirty-eight of the forty-six tanks were in working order. The corps got across the Chir some days later; where it stood on the nineteenth is drawn only roughly.',
             claims=['c140', 'c203', 'rp_48pz'],
             events=[ev('MOVE', force='tc26', to=at('tc26_2'), pace='CHARGE', start=0, end=0.4),
                     ev('CLASH', forces=['tc26', 'pz48'], start=0.4, end=0.7),
                     ev('LOSS', force='pz48', severity='HEAVY', start=0.5, end=0.75),
                     ev('MOVE', force='pz48', to=at('chir'), pace='WITHDRAW', start=0.7, end=1)],
             advice=dict(advisorRole='OPS', nodeId='ops_enemy', said='No significant reserves have lately been seen coming up to the Stalingrad axis from the rear', verdict='BORNE_OUT'),
             tally=[dict(label='Tanks, 22nd Panzer Division', value='46, 38 of them working', allegiance='ENEMY')]),
        dict(text='At 22:00 that night Army Group B ordered every attack in Stalingrad halted, and divisions taken out of the city to meet the break.',
             caveat='Ziemke and Bauer: three panzer divisions and an infantry division.',
             claims=['rp_halt'], frame=dict(center=at('cam_all'), spanKm=230),
             events=[ev('NOTE', at=at('stalingrad'), text='All attacks halted, 22:00'), ev('HOLD', force='germans'), ev('HOLD', force='a62'),
                     ev('MOVE', force='tc26', to=at('tc26_3')), ev('MOVE', force='tc4', to=at('tc4_3'))]),
    ]),
    dict(title='The lakes', when='20 and 21 November 1942', light='DAY', frame=dict(center=at('cam_south'), spanKm=110), shots=[
        dict(text='Next morning fog held the Stalingrad Front back for some hours. Then the Fifty-Seventh and Fifty-First Armies broke the Romanian Sixth Corps along the chain of lakes south of the city.',
             caveat='Ziemke and Bauer say several hours; Yeremenko and Samsonov put the delay at two.',
             claims=['rp_south'],
             events=[ev('FIRE', force='south', target='rom6', weapon='ARTILLERY', start=0, end=0.45),
                     ev('MOVE', force='south', to=at('south_1'), front=front('south_1n', 'south_1s'), pace='CHARGE', start=0.4, end=0.8),
                     ev('CLASH', forces=['south', 'rom6'], start=0.75, end=1)]),
        dict(text='The Romanian corps fell apart faster than anyone could stop it. Hoth, commanding Fourth Panzer Army, said the work of weeks had been "ruined in a day".',
             caveat='Fourth Panzer Army\'s own record, through Ziemke and Bauer.',
             claims=['rp_hoth'],
             events=[ev('ROUT', force='rom6', to=at('rom6_rout'), start=0, end=0.6),
                     ev('MOVE', force='south', to=at('south_2'), front=front('south_2n', 'south_2s'), start=0.3, end=1)]),
        dict(text='Volsky\'s Fourth Mechanised Corps went through the gap. By the morning of the twenty-first it was nearing Abganerovo station.',
             caveat='Volsky\'s own account of May 1943. Three days before, Vasilevsky writes, Volsky had written to Moscow that the attack was doomed to failure.',
             claims=['c230', 'c034'],
             events=[ev('ENTER', force='mech4', to=at('abganerovo'), **{'from': at('south_2')}),
                     ev('NOTE', at=at('abganerovo'), text='Morning, 21 November', start=0.7)]),
    ]),
    dict(title='The bridge at Kalach', when='22 November 1942, before dawn', light='NIGHT', frame=dict(center=at('cam_kalach'), spanKm=90), shots=[
        dict(text='From the north the tank corps ran on for the Don. Before dawn on the twenty-second a battalion of the Twenty-Sixth Tank Corps seized the bridge at Kalach in a raid, and held it.',
             caveat='Ziemke and Bauer. The track of the corps from the Romanian line to Kalach is drawn only roughly.',
             claims=['rp_kalach'],
             events=[ev('MOVE', force='tc26', to=at('kalach'), pace='CHARGE', start=0, end=0.75),
                     ev('NOTE', at=at('kalach'), text='Don bridge seized, 22 November', start=0.7)]),
    ]),
    dict(title='Sovetsky', when='22 and 23 November 1942', light='DAY', frame=dict(center=at('cam_meet'), spanKm=110), shots=[
        dict(text='That same day Volsky, coming up from the south, took Sovetsky, and by 19:20 the station at Krivomuzginskaya.',
             caveat='Volsky\'s account. The khutor of 1942 cannot be tied to a place on today\'s map; it is drawn approximately, east of the Don beyond Kalach.',
             claims=['c230'],
             events=[ev('MOVE', force='mech4', to=at('sovetsky'), pace='CHARGE'),
                     ev('NOTE', at=at('sovetsky'), text='Sovetsky taken, 22 November', start=0.8)]),
        dict(text='At 16:00 on the twenty-third the Fourth Tank Corps, across the Don, met Volsky\'s corps at Sovetsky. The ring was closed, on the fifth day.',
             caveat='16:00 is Chuikov\'s hour and Volsky\'s; Ziemke and Bauer say late on the twenty-third. It was the fifth day of the Southwestern Front\'s attack and the fourth of the Stalingrad Front\'s.',
             claims=['c182', 'c230', 'rp_kalach', 'c177'],
             events=[ev('MOVE', force='tc4', to=at('tc4_meet'), via=[at('kalach')], start=0, end=0.7),
                     ev('NOTE', at=at('sovetsky'), text='Ring closed, 23 November, 16:00', start=0.7)],
             advice=dict(advisorRole='OPS', nodeId='ops_plan', said='are to meet in the Kalach area by the end of the third day or on the fourth', verdict='BORNE_OUT')),
    ]),
    dict(title='The ring', when='23 November 1942 to 2 February 1943', light='DAY', frame=dict(center=at('cam_ring'), spanKm=130), shots=[
        dict(text='Inside were Sixth Army and part of Fourth Panzer Army: twenty-two divisions. Soviet intelligence had reckoned on 85,000 to 90,000 men. There were about 330,000.',
             caveat='330,000 in 22 divisions is Chuikov\'s figure, and Samsonov\'s; Vasilevsky says more than 300,000. Rokossovsky remembers an estimate of 80,000 to 85,000, perhaps only for the part facing his front.',
             claims=['c185', 'c186', 'c187', 'c259'],
             events=[ev('MOVE', force='germans', to=at('pocket')), ev('HOLD', force='a62'), ev('NOTE', at=at('pocket'), text='22 divisions shut in')],
             tally=[dict(label='Expected in the ring', value='85,000 to 90,000', allegiance='ENEMY'), dict(label='Shut in', value='about 330,000', allegiance='ENEMY')]),
        dict(text='So the pocket could not be destroyed from the march, as had been planned. Vasilevsky called the estimate a serious error.',
             claims=['c188'],
             events=[ev('HOLD', force='germans'), ev('HOLD', force='tc4'), ev('HOLD', force='mech4')]),
        dict(text='It held until the second of February 1943, when the last of it ceased fighting. Ninety-one thousand men went into captivity.',
             caveat='The operation to destroy the pocket ran from 10 January. The fighting ended on 31 January in the southern and central pockets and on 2 February in the northern. 91,000 prisoners is the Soviet figure, from Samsonov.',
             claims=['c207', 'rp_end', 'rp_prisoners'],
             events=[ev('DESTROY', force='germans', how='SURRENDERED'), ev('NOTE', at=at('pocket'), text='2 February 1943')],
             tally=[dict(label='Prisoners, 2 February', value='91,000', allegiance='ENEMY')]),
    ]),
]

replay = dict(
    title='Operation Uranus',
    otherwise=dict(text='History records a different order. On the thirteenth of November 1942 Stalin approved the plan and its dates, and the city was left to hold on what it had. Zhukov and Vasilevsky had reported shock groups on the axes of the blows with a superiority that let them count on success.',
                   claims=['c028', 'c029', 'c193', 'c334']),
    forces=forces, scenes=scenes,
    result=dict(text='The ring closed at Sovetsky on 23 November 1942 round some 330,000 men; the pocket held until 2 February 1943.', claims=['c182', 'c185', 'c207']),
)

corpus = json.load(open(f'public/corpus/{BID}.json'))
shots = [s for sc in scenes for s in sc['shots']]
for s in shots:
    a = s.get('advice')
    if a:
        assert a['said'] in corpus['nodes'][a['nodeId']]['transcript'], a['said']
used = set(json.dumps(replay).split('"@')[1:] and [x.split('"')[0] for x in json.dumps(replay).split('"@')[1:]])
places = {k: v for k, v in P.items() if k in used}
out = dict(briefingId=BID, places=places, replay=replay)
json.dump(out, open(os.path.join('research', BID, 'replay.json'), 'w'), indent=1, ensure_ascii=False)
print(len(scenes), 'scenes,', len(shots), 'shots,', sum(len(s['text'].split()) for s in shots), 'words; unused places:', sorted(set(P) - used))
