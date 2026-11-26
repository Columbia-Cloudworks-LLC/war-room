"""replay_build.py: writes research/barbarossa_1941__german/replay.json (run from the repo root with python3 -I).
The replay is authored here; edit this file, re-run it, then `npm run stage -- barbarossa_1941__german`."""
import json, re

BM = 'the EASTERN_FRONT basemap (OpenStreetMap relation, see basemaps/easternFront.ts)'
NE = 'the EASTERN_FRONT printed places (Natural Earth, basemaps/places/EASTERN_FRONT.json)'
NOM = 'OpenStreetMap Nominatim, looked up once for this replay'
APX = 'computed from the sourced places beside it; approximate'
P = {}
def pl(key, lat, lon, label, frm): P[key] = dict(lat=lat, lon=lon, label=label, **{'from': frm})

pl('wolfsschanze', 54.0786, 21.4936, 'Wolfsschanze', "the briefing's plot site_wolfsschanze")
pl('moscow', 55.7505, 37.6175, 'Moscow', BM)
pl('leningrad', 59.9387, 30.3162, 'Leningrad', BM)
pl('kiev', 50.45, 30.5241, 'Kiev', BM)
pl('roslavl', 53.9484, 32.8607, 'Roslavl', BM)
pl('bryansk', 53.2424, 34.3668, 'Bryansk', BM)
pl('vyazma', 55.2104, 34.2995, 'Vyazma', BM)
pl('konotop', 51.24239, 33.20902, 'Konotop', NE)
pl('kremenchug', 49.08353, 33.42963, 'Kremenchug', NE)
pl('cherkassy', 49.43472, 32.0709, 'Cherkassy', NE + '; stands for the Dnieper upstream from Kremenchug (rp_budenny)')
pl('orel', 52.96996, 36.06998, 'Orel', NE)
pl('novgorod', 58.49998, 31.33002, 'Lake Ilmen', NE + ' (Novgorod, at the north end of the lake)')
pl('romny', 50.74207, 33.4877, 'Romny', NOM + ' (relation 2696092)')
pl('schluesselburg', 59.940431, 31.0336955, 'Schlüsselburg', NOM + ' (relation 1430462, Shlisselburg)')
pl('luga', 58.735699, 29.8475013, 'Luga', NOM + ' (relation 2705630)')
pl('velizh', 55.6045223, 31.1949976, 'Velizh', NOM + ' (relation 3415936)')
pl('glukhov', 51.67831, 33.9093, 'Glukhov', NOM + ' (way 197762293, Hlukhiv)')
pl('lokhvitsa', 50.3595, 33.2742, 'Lokhvitsa', 'c046 (coordinates in the dossier)')
pl('sixth', 50.5, 29.2, 'Sixth Army', "the briefing's plot zone_6a")
# computed
pl('agc', 54.8, 32.725, 'East of Smolensk', APX + ' (the line east of Smolensk, rp_recall)')
pl('agc_n', 55.55, 32.5, 'agc_n', APX)
pl('agc_s', 54.05, 32.95, 'agc_s', APX)
pl('pz2_0', 53.8, 32.45, 'pz2_0', APX + ' (by Roslavl, on Army Group Centre\'s southern flank)')
pl('pz2_1', 52.6, 32.9, 'pz2_1', APX + ' (on the line from Roslavl to Konotop)')
pl('a2_0', 52.75, 30.75, 'a2_0', APX + ' (north of Gomel)')
pl('a2_1', 51.9, 31.3, 'a2_1', APX)
pl('a2_2', 51.25, 31.9, 'a2_2', APX)
pl('fifth', 51.05, 29.9, 'Soviet Fifth Army', APX + ' (opposite Sixth Army, north-west of Kiev: c134)')
pl('fifth_e', 50.85, 31.4, 'fifth_e', APX + ' (east bank of the Dnieper: rp_fifth)')
pl('dnepr_n', 50.62, 30.52, 'dnepr_n', APX + ' (the Dnieper just above Kiev)')
pl('swf', 50.0274, 31.2954, 'Southwest Front', APX + ' (midway along the Dnieper line)')
pl('pocket', 50.3, 32.2, 'The pocket', APX + ' (east of Kiev, west of Lokhvitsa)')
pl('pocket_w', 50.45, 31.75, 'pocket_w', APX)
pl('pocket_e', 50.15, 32.65, 'pocket_e', APX)
pl('pz1_1', 49.7, 33.35, 'pz1_1', APX + ' (between Kremenchug and Lokhvitsa)')
pl('lokh_n', 50.5, 33.27, 'lokh_n', APX)
pl('lokh_s', 50.22, 33.28, 'lokh_s', APX)
pl('agn_0', 58.85, 29.85, 'agn_0', APX + ' (the Luga area)')
pl('agn_w0', 59.2, 28.4, 'agn_w0', APX + ' (the prong from the west)')
pl('agn_1', 59.35, 30.2, 'agn_1', APX)
pl('agn_w1', 59.5, 29.3, 'agn_w1', APX)
pl('agn_e1', 59.2, 31.1, 'agn_e1', APX)
pl('ring', 59.775, 30.39, 'ring', APX + ' (south of the city)')
pl('ring_w', 59.65, 29.75, 'ring_w', APX)
pl('ring_e', 59.9, 31.03, 'ring_e', APX + ' (by Schlüsselburg)')
pl('isthmus', 60.4, 30.0, 'Isthmus of Karelia', APX + ' (north of the city: rp_schluesselburg)')
pl('west', 55.175, 33.75, 'West of Vyazma', APX)
pl('west_n', 55.75, 33.6, 'west_n', APX)
pl('west_s', 54.6, 33.9, 'west_s', APX)
pl('pz3_1', 55.75, 32.9, 'pz3_1', APX)
pl('pz4_1', 54.35, 33.8, 'pz4_1', APX)
pl('vyazma_n', 55.33, 34.5, 'vyazma_n', APX)
pl('vyazma_s', 55.08, 34.5, 'vyazma_s', APX)
pl('mosc_nw', 56.2, 36.9, 'mosc_nw', APX + ' (short of Moscow; c155 names no place)')
pl('mosc_w', 55.7, 36.6, 'mosc_w', APX + ' (short of Moscow; c155 names no place)')
pl('mosc_s', 54.3, 37.1, 'mosc_s', APX + ' (short of Moscow; c155 names no place)')
pl('counter', 55.85, 37.25, 'counter', APX)
pl('cam_all', 54.6, 31.6, 'cam_all', APX)
pl('cam_kiev', 51.45, 32.0, 'cam_kiev', APX)
pl('cam_lokh', 50.35, 32.2, 'cam_lokh', APX)
pl('cam_len', 59.4, 30.3, 'cam_len', APX)
pl('cam_ring', 59.9, 30.5, 'cam_ring', APX)
pl('cam_centre', 54.3, 34.6, 'cam_centre', APX)

F, E, N = 'FRIENDLY', 'ENEMY', 'NEUTRAL'
def force(i, label, al, kind, claims, pos=None, front=None, feat=None, strength=None):
    f = dict(forceId=i, label=label, allegiance=al, kind=kind)
    if strength: f['strength'] = strength
    if pos: f['position'] = '@' + pos
    if front: f['front'] = ['@' + front[0], '@' + front[1]]
    if feat: f['featureId'] = feat
    f['claims'] = claims
    return f

forces = [
    force('agc', 'Army Group Centre', F, 'INFANTRY', ['c124', 'rp_recall'], 'agc', ('agc_n', 'agc_s'), 'site_smolensk'),
    force('pz2', 'Second Panzer Group (Guderian)', F, 'ARMOUR', ['c043', 'c045'], 'pz2_0'),
    force('a2', 'Second Army', F, 'INFANTRY', ['c045'], 'a2_0'),
    force('pz1', 'First Panzer Group (Kleist)', F, 'ARMOUR', ['rp_konotop'], 'kremenchug'),
    force('a6', 'Sixth Army', F, 'INFANTRY', ['c134'], 'sixth', None, 'zone_6a'),
    force('agn', 'Army Group North', F, 'INFANTRY', ['c136'], 'agn_0', ('agn_w0', 'novgorod')),
    force('pz4', 'Fourth Panzer Group', F, 'ARMOUR', ['rp_luga', 'rp_assembly', 'rp_recall']),
    force('pz3', 'Third Panzer Group', F, 'ARMOUR', ['rp_assembly', 'rp_recall']),
    force('swf', 'Southwest Front', E, 'INFANTRY', ['c044', 'rp_shorthist', 'rp_budenny'], 'swf', ('dnepr_n', 'cherkassy'), 'site_kiev', 677085),
    force('a5', 'Soviet Fifth Army', E, 'INFANTRY', ['c134', 'c140'], 'fifth'),
    force('bryansk', 'Bryansk Front', E, 'INFANTRY', ['c044'], 'bryansk', None, 'site_bryansk'),
    force('len', "Leningrad's defenders", E, 'INFANTRY', ['c106'], 'leningrad', None, 'site_leningrad'),
    force('west', 'West and Reserve Fronts', E, 'INFANTRY', ['c107', 'rp_pause'], 'west', ('west_n', 'west_s'), 'zone_vyazma'),
    force('counter', 'Soviet counter-offensive', E, 'INFANTRY', ['c155']),
]

def ev(kind, **k):
    o = dict(kind=kind)
    for a, b in k.items():
        if a in ('to', 'at', 'frm'): o['from' if a == 'frm' else a] = '@' + b
        elif a == 'front': o[a] = ['@' + b[0], '@' + b[1]]
        else: o[a] = b
    return o
def note(at, text, **k): return ev('NOTE', at=at, text=text, **k)
def hold(f): return ev('HOLD', force=f)
def frame(c, span): return dict(center='@' + c, spanKm=span)
def shot(text, claims, events, caveat=None, fr=None, advice=None, tally=None):
    s = dict(text=text)
    if caveat: s['caveat'] = caveat
    if fr: s['frame'] = fr
    s['claims'] = claims; s['events'] = events
    if advice: s['advice'] = advice
    if tally: s['tally'] = tally
    return s

scenes = [
 dict(title='The order', when='21 to 25 August 1941', light='DAY', frame=frame('cam_all', 1350), shots=[
  shot("On the twenty-first of August Hitler told the Army that its proposals did not conform with his intentions. The main aim before winter was not Moscow.",
       ['c183', 'c182'],
       [note('wolfsschanze', '21 August: the order'), hold('agc'), note('moscow', 'Not the main aim')],
       caveat="The directive as copied into Halder's journal."),
  shot("It was the Crimea and the Donets in the south, and Leningrad encircled in the north. First, Army Group Centre was to give whatever it took to destroy the Russian Fifth Army, which had stalled Sixth Army west of Kiev.",
       ['c182', 'c031', 'c140', 'c134'],
       [hold('a5'), hold('a6'), hold('swf'), note('leningrad', 'To be encircled')],
       caveat="The Fifth Army is drawn opposite Sixth Army's plot; the sources place it in the Pripyat Marshes, no nearer."),
  shot("Guderian went to Hitler on the twenty-third to get the order changed, and failed. On the twenty-fifth his panzer group and Second Army started south.",
       ['c202', 'c045'],
       [ev('MOVE', force='pz2', to='pz2_1'), ev('MOVE', force='a2', to='a2_1'), note('roslavl', '25 August: the armour turns south')],
       caveat="Ziemke and Bauer. Where the two formations started from is not given: they are drawn on Army Group Centre's southern flank, and their tracks are approximate."),
 ]),
 dict(title='The Kiev pocket', when='25 August to late September 1941', light='DAY', frame=frame('cam_kiev', 640), shots=[
  shot("Stalin had ordered Kiev and the line of the Dnieper held, and the Southwest Front stood there still.",
       ['c044', 'rp_shorthist'],
       [hold('swf'), ev('MOVE', force='a2', to='a2_2'), note('kiev', 'Stalin: hold Kiev')],
       caveat="Stalin's order was of 4 August and was repeated on the 19th. The front's strength is the Soviet Short History's figure for the start of the battle, as Ziemke and Bauer give it.",
       tally=[dict(label='Southwest Front at the start', value='677,085', allegiance=E)]),
  shot("Guderian ran almost straight for Romny, a hundred and twenty miles east of Kiev. On the tenth of September his point passed Konotop, and the mouth of the bulge was less than a hundred and fifty miles wide.",
       ['rp_konotop'],
       [ev('MOVE', force='pz2', to='konotop'), note('romny', 'Romny'), note('konotop', '10 September')],
       caveat="Ziemke and Bauer alone give the date and the distances."),
  shot("Then Kleist's First Panzer Group struck north out of its bridgehead at Kremenchug, on the Dnieper.",
       ['rp_konotop'],
       [ev('MOVE', force='pz1', to='pz1_1', pace='CHARGE'), note('kremenchug', 'The bridgehead')]),
  shot("Next day Marshal Budenny asked to pull the Southwest Front back from Kiev. Stalin refused, and sent Timoshenko to replace him.",
       ['rp_budenny'],
       [hold('swf'), note('swf', '11 September: no withdrawal'), ev('MOVE', force='pz2', to='romny')],
       caveat="Ziemke and Bauer, from Soviet memoirs; no second free source was found for the date."),
  shot("On the sixteenth the two spearheads met at Lokhvitsa, and the ring was shut.",
       ['c046'],
       [ev('MOVE', force='pz2', to='lokh_n', end=0.7), ev('MOVE', force='pz1', to='lokh_s', end=0.7), note('lokhvitsa', '16 September: the pincers meet', start=0.7)],
       fr=frame('cam_lokh', 360),
       caveat="Ziemke and Bauer spell it Lokhvista, 25 miles south of Romny."),
  shot("Inside it were several Russian armies, the Fifth among them, driven at last to the east bank of the Dnieper. In another week the pocket was wiped out.",
       ['rp_fifth', 'c146'],
       [ev('MOVE', force='a5', to='fifth_e', pace='WITHDRAW', end=0.4), ev('MOVE', force='swf', to='pocket', front=('pocket_w', 'pocket_e'), pace='WITHDRAW', end=0.5),
        ev('FIRE', force='pz2', target='swf', weapon='ARTILLERY', start=0.4), ev('FIRE', force='pz1', target='swf', weapon='ARTILLERY', start=0.4),
        ev('DESTROY', force='a5', how='DESTROYED', start=0.75)],
       fr=frame('cam_lokh', 360),
       caveat="The US Army's study has the armies \"facing annihilation east of Kiev\" in mid-September; the week is Ziemke and Bauer's. Murray counts four armies and 43 divisions in the Soviet admitted losses. The shape of the pocket is approximate."),
  shot("The Germans counted 665,000 prisoners. By the Soviet history, the Southwest Front began the battle with 677,085 men and ended it with 150,541.",
       ['c146', 'c215', 'rp_shorthist'],
       [ev('LOSS', force='swf', remaining=150541), note('pocket', '665,000 prisoners counted')],
       fr=frame('cam_lokh', 360),
       caveat="The 665,000 is the German count, given by Ziemke and Bauer, the US Army's study and Murray. Murray gives the losses the Soviets admitted as 452,720 men. The men left to the front were not all inside the ring.",
       tally=[dict(label='Prisoners, German count', value='665,000', allegiance=E),
              dict(label='Soviet admitted losses', value='452,720', allegiance=E),
              dict(label='Southwest Front at the end', value='150,541', allegiance=E)]),
 ]),
 dict(title='Leningrad', when='21 August to late September 1941', light='DAY', frame=frame('cam_len', 330), shots=[
  shot("In the north, Army Group North had been driving on Leningrad since the tenth of August: from Lake Ilmen, from the Luga and from the west. The order sent it a panzer corps and air support from the centre.",
       ['c136', 'c201'],
       [ev('MOVE', force='agn', to='agn_1', front=('agn_w1', 'agn_e1')), hold('len'), note('luga', 'Luga')],
       caveat="The three prongs are drawn as one line; its positions between the Luga and the city are approximate."),
  shot("It took Schlüsselburg, on the Neva at Lake Ladoga, and Leningrad was cut off by land from the rest of Russia. The Finns held the isthmus to the north.",
       ['rp_schluesselburg'],
       [ev('MOVE', force='agn', to='ring', front=('ring_w', 'ring_e'), end=0.7), note('schluesselburg', 'Schlüsselburg taken', start=0.6), note('isthmus', 'Finnish lines')],
       fr=frame('cam_ring', 230),
       caveat="Ziemke and Bauer say it was done by the last week of September and give no day. The German line round the city is approximate."),
  shot("Hitler forbade a direct attack on the city. He would not pay for house-to-house fighting: a ring round it was enough.",
       ['rp_ring'],
       [hold('agn'), hold('len'), note('leningrad', 'No assault: Hitler')],
       fr=frame('cam_ring', 230),
       caveat="The US Army's study, which calls the encirclement complete by mid-September and adds that Hitler refused to feed the city. Ziemke and Bauer say only that contact by land was cut, and that the siege line was never closed west of Lake Ladoga."),
  shot("Then its armour was called away to the centre, and Army Group North's offensive slowly ground to a halt.",
       ['rp_halt', 'rp_recall', 'rp_luga', 'rp_assembly'],
       [ev('ENTER', force='pz4', frm='luga', to='roslavl'), hold('agn')],
       fr=frame('cam_all', 1350),
       caveat="Fourth Panzer Group's headquarters went to Roslavl to lead the force gathering there. It is drawn leaving from Luga, where its point stood early in August; its track is approximate."),
 ]),
 dict(title='Back to the centre', when='6 to 30 September 1941', light='DAY', frame=frame('cam_all', 1350), shots=[
  shot("The order for that was already out. On the sixth of September Directive 35 gave the main effort back to Army Group Centre for the end of the month, with its armour returned.",
       ['c204'],
       [note('wolfsschanze', '6 September: Directive 35'), hold('agc'), ev('ENTER', force='pz3', to='velizh')],
       caveat="Third Panzer Group's headquarters was already near Velizh; it is first drawn here."),
  shot("Guderian had the farthest to come: four hundred miles before he was back in touch with Army Group Centre. The diversion had cost six weeks.",
       ['c141', 'rp_sixweeks', 'rp_jumpoff', 'c021'],
       [ev('MOVE', force='pz2', to='glukhov'), note('glukhov', '400 miles to rejoin')],
       caveat="Both figures are the judgment of the US Army's study of the campaign. Glukhov is where the plan had the group begin its next sweep. First Panzer Group is not followed further.",
       advice=dict(advisorRole='OPS', nodeId='ops_memo', said='Because of the Russian weather it would have to be carried out during September and October.', verdict='UNHEEDED')),
  shot("And the pause had given the Russians time to rebuild. Three fronts now barred the way to Moscow, with at least 1,250,000 men.",
       ['rp_pause', 'c171', 'c044'],
       [hold('west'), hold('bryansk'), note('moscow', 'Three fronts: 1,250,000 men')],
       caveat="Ziemke and Bauer's figure for the West, Reserve and Bryansk Fronts together. They give Army Group Centre 1,929,000 men, many of them auxiliaries.",
       advice=dict(advisorRole='OPS', nodeId='ops_state', said='The time factor favours the Russians', verdict='BORNE_OUT'),
       tally=[dict(label='Soviet fronts before Moscow', value='at least 1,250,000', allegiance=E)]),
 ]),
 dict(title='The autumn', when='30 September to 5 December 1941', light='DAY', frame=frame('cam_centre', 640), shots=[
  shot("On the thirtieth of September Guderian struck from Glukhov for Orel. Two days later the other two panzer groups went in from Roslavl and Velizh.",
       ['rp_jumpoff', 'c205', 'rp_assembly'],
       [ev('MOVE', force='pz2', to='orel', pace='CHARGE'), ev('MOVE', force='pz4', to='pz4_1', pace='CHARGE', start=0.5), ev('MOVE', force='pz3', to='pz3_1', pace='CHARGE', start=0.5), note('glukhov', '30 September')],
       caveat="The US Army's study; Ziemke and Bauer date the offensive from 2 October. Orel was the sweep's direction: the claim does not say when the town was reached."),
  shot("Within a week they had six Soviet armies encircled west of Vyazma. But the first snow fell on the night of the sixth of October.",
       ['c149', 'c206'],
       [ev('MOVE', force='pz3', to='vyazma_n', end=0.6), ev('MOVE', force='pz4', to='vyazma_s', end=0.6), ev('LOSS', force='west', severity='RUINOUS', start=0.6), note('vyazma', 'First snow: night of 6 October', start=0.6)],
       caveat="Ziemke and Bauer. Where the two groups met is drawn approximately, east of Vyazma."),
  shot("On the fifth of December the panzer forces stood still before Moscow, held by the cold. That day and the next the Soviet counter-offensive began, from an army the Germans had put at 160 divisions and which had 279.",
       ['c155', 'c209', 'c098'],
       [ev('MOVE', force='pz3', to='mosc_nw', end=0.5), ev('MOVE', force='pz4', to='mosc_w', end=0.5), ev('MOVE', force='pz2', to='mosc_s', end=0.5),
        ev('ENTER', force='counter', frm='moscow', to='counter', start=0.6), note('moscow', '5 and 6 December', start=0.6)],
       caveat="Ziemke and Bauer. The German estimate was made in November; the 279 divisions, with 93 brigades, are the Soviet figure for 1 December. The claim names no places: the panzer forces are drawn short of Moscow, approximately.",
       advice=dict(advisorRole='INTEL', nodeId='intel_enemy', said='Our estimates indicated that the Soviets did not have the strategic reserves to replace the armies destroyed on the frontier.', verdict='WRONG'),
       tally=[dict(label='Soviet divisions, 1 December', value='279 (German estimate: 160)', allegiance=E)]),
 ]),
]

replay = dict(
 title='The flanks first',
 otherwise=dict(text="History records a different order. On the twenty-first of August 1941 Hitler sent the armour to the flanks: Guderian's panzer group south into the Ukraine, and a panzer corps north to Army Group North before Leningrad. He held that the main aim before winter was not the capture of Moscow but the Crimea and the Donets in the south and the encirclement of Leningrad in the north.",
                claims=['c201', 'c045', 'c182']),
 forces=forces, scenes=scenes,
 result=dict(text="The Kiev pocket was destroyed and Leningrad cut off by land; the drive on Moscow opened six weeks late and stood still before the city on 5 December.",
             claims=['c146', 'rp_schluesselburg', 'rp_sixweeks', 'c155']),
)
used = set(re.findall(r'"@([a-z0-9_]+)"', json.dumps(replay)))
missing = used - set(P); assert not missing, missing
places = {k: v for k, v in P.items() if k in used}
open('research/barbarossa_1941__german/replay.json', 'w').write(json.dumps(dict(briefingId='barbarossa_1941__german', places=places, replay=replay), indent=1, ensure_ascii=False) + '\n')
shots = [s for sc in scenes for s in sc['shots']]
print(len(scenes), 'scenes', len(shots), 'shots', sum(len(s['text'].split()) for s in shots), 'words', len(forces), 'forces')
