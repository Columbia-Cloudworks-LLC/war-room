"""make_replay.py: writes research/poland_1939__german/replay.json (run from the repo root with
`python3 -I research/poland_1939__german/make_replay.py`, then `npm run stage -- poland_1939__german`).
Edit this file, not replay.json."""
import json, re

BASEMAP = 'theater basemap (src/components/skins/WWIIPlottingRoom/basemaps/centralEurope.ts)'
GEN = 'generated places of the theater (basemaps/places/CENTRAL_EUROPE.json)'
WD = 'Wikidata coordinate location (P625) of '
APPROX = 'computed from the sourced places beside it; approximate'
P = {}


def place(key, lat, lon, label, frm=APPROX):
    P[key] = dict(lat=lat, lon=lon, label=label, **{'from': frm})


# Sourced places
place('london', 51.5074, -0.1278, 'London', BASEMAP)
place('paris', 48.8535, 2.3484, 'Paris', BASEMAP)
place('warsaw', 52.232, 21.0067, 'Warsaw', BASEMAP)
place('krakow', 50.0619, 19.9369, 'Kraków', BASEMAP)
place('lodz', 51.7687, 19.457, 'Łódź', BASEMAP)
place('brest', 52.0938, 23.6852, 'Brest-Litovsk', BASEMAP)
place('breslau', 51.109, 17.0327, 'Breslau', BASEMAP)
place('saarbruecken', 49.2344, 6.9964, 'Saarbrücken', BASEMAP)
place('westerplatte', 54.4093, 18.67, 'Westerplatte', 'claim c109 (coordinates)')
place('allenstein', 53.77258, 20.48556, 'Allenstein', GEN)
place('jastrow', 53.4205, 16.815, 'Jastrow', 'briefing plot unit_4a')
place('oppeln', 50.6788, 17.9299, 'Oppeln', 'briefing plot unit_10a')
place('neutitschein', 49.5949, 18.0103, 'Neutitschein', 'briefing plot unit_14a')
place('eighth_0', 51.1263, 16.9782, 'Breslau', 'briefing plot unit_8a')
place('kutno', 52.2333, 19.3667, 'Kutno', WD + 'Kutno (Q202160)')
place('radom', 51.4167, 21.15, 'Radom', WD + 'Radom (Q104740)')
place('modlin', 52.4383, 20.6819, 'Modlin', WD + 'Modlin Fortress (Q47796)')
place('hel', 54.6167, 18.7833, 'Hel', WD + 'Hel (Q848973)')
place('kock', 51.6413, 22.448, 'Kock', WD + 'Kock (Q991819)')
place('nowe', 53.6494, 18.7256, 'Neuenburg (Nowe)', WD + 'Nowe (Q164023)')

# Cameras and approximate standing places
place('c_poland', 52.2, 19.6, 'c_poland')
place('c_west', 50.3, 4.2, 'c_west')
place('c_saar', 49.3, 6.9, 'c_saar')
place('c_north', 53.6, 18.6, 'c_north')
place('c_centre', 51.9, 20.2, 'c_centre')
place('c_bzura', 52.2, 19.8, 'c_bzura')
place('c_east', 51.7, 23.4, 'c_east')
place('c_coast', 53.6, 19.6, 'c_coast')
place('sh_berth', 54.4042, 18.6635, 'Schleswig-Holstein',
      'computed: in the harbour channel a few hundred yards from Westerplatte (claim c109); approximate')
place('sh_hel', 54.555, 18.9, 'sh_hel', 'computed: in Danzig Bay off Hel; approximate')
place('a3_0', 53.6, 20.45, 'a3_0', 'computed: inside East Prussia, north of Mława; approximate')
place('a3_1', 53.25, 20.4, 'a3_1')
place('a3_2', 52.75, 20.95, 'a3_2')
place('a3_3', 52.42, 21.12, 'a3_3')
place('a4_1', 53.5, 17.7, 'a4_1')
place('a4_2', 53.5, 18.35, 'a4_2')
place('xix_1', 53.66, 18.55, 'xix_1')
place('xix_3', 52.12, 22.9, 'xix_3')
place('xix_4', 52.3, 21.9, 'xix_4')
place('pom_0', 53.55, 18.1, 'Pomorze Army', 'computed: in the Corridor between Bromberg and Graudenz; approximate')
place('poz_0', 52.38, 17.15, 'Poznań Army', 'computed: beside Posen (claim c104); approximate')
place('krk_0', 50.12, 19.75, 'Kraków Army', 'computed: beside Kraków (claim c105); approximate')
place('a8_1', 51.4, 18.3, 'a8_1')
place('a8_2', 51.95, 19.5, 'a8_2')
place('a8_2w', 51.88, 19.25, 'a8_2w')
place('a8_2e', 52.02, 19.78, 'a8_2e')
place('a8_3', 52.08, 19.55, 'a8_3')
place('a8_3w', 52.1, 19.2, 'a8_3w')
place('a8_3e', 52.06, 19.9, 'a8_3e')
place('a8_4', 52.14, 20.8, 'a8_4')
place('a10_1', 50.85, 19.0, 'a10_1')
place('a10_2', 51.3, 20.3, 'a10_2')
place('a10_3', 51.42, 20.9, 'a10_3')
place('a10_4', 52.06, 21.1, 'a10_4')
place('a10_5', 51.63, 22.25, 'a10_5')
place('a14_1', 49.85, 19.2, 'a14_1')
place('a14_2', 49.95, 19.85, 'a14_2')
place('xvi_0', 51.45, 20.1, 'xvi_0')
place('xvi_1', 52.17, 20.86, 'xvi_1')
place('xvi_2', 52.14, 20.55, 'xvi_2')
place('xvi_3', 52.24, 20.2, 'xvi_3')
place('poz_1', 52.2, 19.42, 'poz_1')
place('poz_2', 52.07, 19.5, 'poz_2')
place('poz_2w', 52.03, 19.28, 'poz_2w')
place('poz_2e', 52.11, 19.74, 'poz_2e')
place('pocket', 52.3, 19.72, 'Kutno pocket', 'computed: between the Vistula and the Bzura, east of Kutno; approximate')
place('agc_0', 49.575, 7.2, 'Army Group C', 'computed: on the frontier behind Saarbrücken (briefing plot zone_agc); approximate')
place('agc_s', 49.05, 8.1, 'agc_s')
place('agc_n', 50.1, 6.3, 'agc_n')
place('fr_0', 49.2, 6.5, 'French and British', 'computed: on the French side of the frontier facing the West Wall; approximate')
place('fr_n', 49.6, 5.9, 'fr_n')
place('fr_s', 48.8, 7.4, 'fr_s')
place('red_from', 52.3, 27.6, 'red_from', 'computed: beyond the eastern frontier; approximate')
place('red_1', 51.7, 25.7, 'Red Army')
place('red_1n', 53.6, 25.6, 'red_1n')
place('red_1s', 49.7, 25.8, 'red_1s')
place('red_2', 52.1, 24.0, 'red_2')
place('red_2n', 53.3, 23.7, 'red_2n')
place('red_2s', 50.2, 24.3, 'red_2s')
place('line', 51.55, 21.85, 'Vistula', 'computed: on the Vistula between Warsaw and the San; approximate')


def at(k):
    assert k in P, k
    return '@' + k


def ev(kind, **kw):
    for k in ('to', 'from_', 'at'):
        if k in kw:
            kw[k] = at(kw[k])
    if 'from_' in kw:
        kw['from'] = kw.pop('from_')
    if 'front' in kw:
        kw['front'] = [at(x) for x in kw['front']]
    if 'via' in kw:
        kw['via'] = [at(x) for x in kw['via']]
    return dict(kind=kind, **kw)


def frame(k, span):
    return dict(center=at(k), spanKm=span)


def tally(label, value, allegiance):
    return dict(label=label, value=value, allegiance=allegiance)


F, E, N = 'FRIENDLY', 'ENEMY', 'NEUTRAL'

forces = [
    dict(forceId='sh', label='Schleswig-Holstein', allegiance=F, kind='WARSHIP', position=at('sh_berth'), claims=['c109']),
    dict(forceId='luft', label='Luftwaffe', allegiance=F, kind='AIRCRAFT', claims=['rp_open', 'c115']),
    dict(forceId='a3', label='Third Army', allegiance=F, kind='INFANTRY', position=at('a3_0'), featureId='zone_3a', claims=['c094', 'rp_axes']),
    dict(forceId='a4', label='Fourth Army', allegiance=F, kind='INFANTRY', position=at('jastrow'), featureId='unit_4a', claims=['c093', 'c094', 'rp_axes']),
    dict(forceId='xix', label='XIX Corps (Guderian)', allegiance=F, kind='ARMOUR', claims=['rp_xix']),
    dict(forceId='a8', label='Eighth Army', allegiance=F, kind='INFANTRY', position=at('eighth_0'), featureId='unit_8a', claims=['c099', 'rp_axes']),
    dict(forceId='a10', label='Tenth Army', allegiance=F, kind='INFANTRY', position=at('oppeln'), featureId='unit_10a', claims=['c099', 'rp_axes']),
    dict(forceId='xvi', label='XVI Corps (4th Panzer)', allegiance=F, kind='ARMOUR', claims=['rp_warsaw8']),
    dict(forceId='a14', label='Fourteenth Army', allegiance=F, kind='INFANTRY', position=at('neutitschein'), featureId='unit_14a', claims=['c099', 'rp_axes']),
    dict(forceId='agc', label='Army Group C', allegiance=F, kind='INFANTRY', strength=23, counted='divisions', position=at('agc_0'),
         front=[at('agc_s'), at('agc_n')], featureId='zone_agc', claims=['c205']),
    dict(forceId='french', label='French and British', allegiance=E, kind='INFANTRY', strength=110, counted='divisions', position=at('fr_0'),
         front=[at('fr_n'), at('fr_s')], claims=['c205']),
    dict(forceId='p_pom', label='Pomorze Army', allegiance=E, kind='INFANTRY', position=at('pom_0'), claims=['rp_corridor']),
    dict(forceId='p_poz', label='Poznań Army', allegiance=E, kind='INFANTRY', position=at('poz_0'), claims=['c104']),
    dict(forceId='p_krk', label='Kraków Army', allegiance=E, kind='INFANTRY', position=at('krk_0'), claims=['c105']),
    dict(forceId='p_waw', label='Warsaw garrison', allegiance=E, kind='INFANTRY', strength=140000, position=at('warsaw'), claims=['c107', 'c124']),
    dict(forceId='red', label='Red Army', allegiance=N, kind='INFANTRY', claims=['c125']),
]

scenes = [
    dict(title='04:45', when='1 September 1939, before sunrise', light='DUSK', frame=frame('westerplatte', 9), shots=[
        dict(text='The order stood. At 04:40 on the first of September the Luftwaffe opened the war, bombing Polish air bases from Graudenz to Kraków.',
             caveat="The hour is Kennedy's (U.S. Army study, 1956); Directive No. 1 had fixed the attack for 04:45. The Luftwaffe is drawn as one force: it struck widely separated bases at once, Warsaw, Graudenz, Toruń, Łódź, Częstochowa, Radom, Katowice and Kraków among them.",
             claims=['rp_open', 'c115', 'c002'], frame=frame('c_poland', 780),
             events=[ev('ENTER', force='luft', from_='breslau', to='lodz', start=0, end=0.45),
                     ev('FIRE', force='luft', at='warsaw', weapon='BOMBS', start=0.4, end=0.7),
                     ev('FIRE', force='luft', at='krakow', weapon='BOMBS', start=0.6, end=0.9),
                     ev('NOTE', at='warsaw', text='04:40: air bases bombed', start=0.4),
                     ev('LEAVE', force='luft', to='breslau', start=0.9, end=1)]),
        dict(text='Minutes later the battleship Schleswig-Holstein opened fire on the Polish fortress of Westerplatte, in Danzig harbour, from a few hundred yards.',
             caveat="Kennedy. Where the ship lay in the harbour channel is approximate.",
             claims=['c109', 'rp_open'],
             events=[ev('FIRE', force='sh', at='westerplatte', weapon='NAVAL_GUNS')]),
        dict(text='A landing party followed the shells, and the Poles drove it straight back. Westerplatte held.',
             caveat="Kennedy: the fortress was still in Polish hands, under constant attack, on 3 September. He does not say when it fell.",
             claims=['rp_open', 'c109'],
             events=[ev('FIRE', force='sh', at='westerplatte', weapon='NAVAL_GUNS', start=0, end=0.4),
                     ev('NOTE', at='westerplatte', text='Landing driven off', start=0.4)]),
    ]),
    dict(title='Across the frontier', when='1 to 3 September', light='DAY', frame=frame('c_poland', 780), shots=[
        dict(text='In the north Third Army drove south out of East Prussia toward Warsaw, and Fourth Army struck east from Pomerania across the Corridor.',
             caveat="Kennedy. The strength is his figure for Army Group North's ground forces. Tracks are approximate.",
             claims=['rp_axes', 'c094', 'rp_strength'],
             events=[ev('MOVE', force='a3', to='a3_1'), ev('MOVE', force='a4', to='a4_1'), ev('HOLD', force='p_pom')],
             tally=[tally('Army Group North', '630,000 men', F)]),
        dict(text='In the south Eighth Army made for Łódź and Fourteenth Army, out of Silesia and Slovakia, for Kraków. Between them Tenth Army, with the heaviest armour of all, struck for Warsaw.',
             caveat="Kennedy: Tenth Army had the strongest concentration of armour in either army group.",
             claims=['rp_axes', 'c099', 'rp_strength'],
             events=[ev('MOVE', force='a8', to='a8_1'), ev('MOVE', force='a10', to='a10_1'), ev('MOVE', force='a14', to='a14_1'),
                     ev('HOLD', force='p_krk')],
             tally=[tally('Army Group South', '886,000 men', F)]),
        dict(text='Poland was not ready. General mobilisation had been ordered only on the thirtieth, and many reservists were still on their way to their units.',
             caveat="Kennedy. The mobilisation had been postponed on the night of 29 August at London's plea (the U.S. ambassador's report of 30 August).",
             claims=['c086', 'c127'],
             events=[ev('HOLD', force='p_poz'), ev('HOLD', force='p_waw'),
                     ev('NOTE', at='warsaw', text='Mobilisation ordered 30 Aug')]),
        dict(text='By the third of September the two northern armies had joined hands across the Corridor. The Polish force that held it was destroyed, and fifteen thousand of its men were prisoners.',
             caveat="Kennedy: the Corridor was cut at base and centre; its northern end still held. He names Neuenburg (Nowe) as where Fourth Army met Third. XIX Corps crossed the Corridor; its track is approximate.",
             claims=['rp_corridor', 'rp_xix'], frame=frame('c_north', 300),
             events=[ev('ENTER', force='xix', from_='jastrow', to='xix_1', start=0, end=0.55),
                     ev('MOVE', force='a4', to='a4_2', start=0, end=0.5),
                     ev('CLASH', forces=['a4', 'p_pom'], start=0.5, end=0.8),
                     ev('DESTROY', force='p_pom', how='DESTROYED', start=0.8, end=1),
                     ev('NOTE', at='nowe', text='Corridor cut, 3 Sept', start=0.6)],
             tally=[tally('Prisoners in the Corridor', '15,000', E)]),
    ]),
    dict(title='A European war', when='3 to 21 September', light='DAY', frame=frame('c_west', 640), shots=[
        dict(text="That same day Britain's ultimatum ran out at 11:00, and France was at war from 17:00. This was no longer the limited war Hitler had intended.",
             caveat="The British hour is British Summer Time. The last sentence is the judgment of the British Foreign Office's historians.",
             claims=['c116', 'c117', 'c119', 'c120', 'c074'],
             events=[ev('NOTE', at='london', text='At war: 3 Sept, 11:00'), ev('NOTE', at='paris', text='At war: 3 Sept, 17:00', start=0.4),
                     ev('HOLD', force='agc')],
             advice=dict(advisorRole='INTEL', nodeId='intel_london',
                         said='Mr Chamberlain wrote to leave no misunderstanding that Britain would employ all her forces', verdict='UNHEEDED')),
        dict(text='Twenty-three German divisions held the West against about a hundred and ten French and British. Keitel said afterwards that a French attack would have met only a screen.',
             caveat="Jodl's count and Keitel's testimony, both at Nuremberg in 1946. The count is for the whole Western front; the two lines are drawn only where the frontier faces the Saar, and their places are approximate.",
             claims=['c205', 'c203'], frame=frame('c_saar', 230),
             events=[ev('HOLD', force='agc'), ev('HOLD', force='french'),
                     ev('NOTE', at='agc_0', text='West Wall')],
             tally=[tally('German divisions in the West', '23', F), tally('French and British divisions', 'about 110', E)]),
        dict(text="No attack came while Poland fought. The Army's planners had judged the Allies rightly: they declared war, and they stayed where they were.",
             caveat="Jodl: the Allied divisions 'were held completely inactive'. Kennedy for what the planners expected.",
             claims=['c205', 'c019', 'c069'], frame=frame('c_saar', 230),
             events=[ev('HOLD', force='french'), ev('HOLD', force='agc'),
                     ev('NOTE', at='fr_0', text='Held inactive')],
             advice=dict(advisorRole='OPS', nodeId='ops_west', said='They expect the Allies to be hesitant to attack', verdict='BORNE_OUT')),
    ]),
    dict(title='Warsaw and the Bzura', when='5 to 17 September', light='DAY', frame=frame('c_centre', 360), shots=[
        dict(text='Tenth Army was over the Pilica by the fifth, and the plain lay open to the capital. On the eighth the Fourth Panzer Division reached the suburbs of Warsaw.',
             caveat="Kennedy. The division belonged to XVI Corps. The Polish withdrawals are drawn from his account; their tracks are approximate.",
             claims=['rp_pilica', 'rp_warsaw8', 'rp_radom', 'rp_bzura'],
             events=[ev('MOVE', force='a10', to='a10_2', start=0, end=0.5),
                     ev('MOVE', force='a8', to='a8_2', front=['a8_2w', 'a8_2e'], start=0, end=0.7),
                     ev('MOVE', force='a3', to='a3_2', start=0, end=0.8),
                     ev('MOVE', force='a14', to='a14_2', start=0, end=0.6),
                     ev('MOVE', force='p_krk', to='radom', pace='WITHDRAW', start=0, end=0.6),
                     ev('MOVE', force='p_poz', to='poz_1', pace='WITHDRAW', start=0, end=0.8),
                     ev('ENTER', force='xvi', from_='xvi_0', to='xvi_1', start=0.4, end=1),
                     ev('NOTE', at='warsaw', text='4th Panzer Division, 8 Sept', start=0.8)]),
        dict(text='Army Group South reported the city taken. It was not: one division had reached Warsaw, and it was forced to withdraw.',
             caveat="Kennedy, from Army Group North's journal, which had noted that 'The drama is approaching its finale.'",
             claims=['rp_warsaw8'], frame=frame('warsaw', 110),
             events=[ev('CLASH', forces=['xvi', 'p_waw'], start=0, end=0.5),
                     ev('MOVE', force='xvi', to='xvi_2', pace='WITHDRAW', start=0.5, end=1)]),
        dict(text='Behind the armour, Tenth Army closed on the Polish divisions gathered at Radom. By the eleventh it had destroyed them and taken sixty thousand prisoners.',
             caveat="Kennedy. The force at Radom was remnants of the Kraków Army with divisions of the general reserve; it is drawn as the Kraków Army.",
             claims=['rp_radom'], frame=frame('radom', 170),
             events=[ev('MOVE', force='a10', to='a10_3', start=0, end=0.4),
                     ev('CLASH', forces=['a10', 'p_krk'], start=0.4, end=0.8),
                     ev('DESTROY', force='p_krk', how='CAPTURED', start=0.8, end=1)],
             tally=[tally('Prisoners at Radom', '60,000', E)]),
        dict(text="West of Warsaw the Poznań Army was still in the field. At noon on the tenth it struck from the north into Eighth Army's Thirtieth Division, strung out along an open flank for more than twenty miles.",
             caveat="Kennedy's date and hour, from the German division's own report, which put the attackers at two or three infantry divisions and two cavalry brigades. Where the lines stood is approximate.",
             claims=['rp_bzura'], frame=frame('c_bzura', 170),
             events=[ev('MOVE', force='p_poz', to='poz_2', front=['poz_2e', 'poz_2w'], pace='CHARGE', start=0, end=0.5),
                     ev('CLASH', forces=['p_poz', 'a8'], start=0.5, end=1),
                     ev('LOSS', force='a8', severity='HEAVY', start=0.6, end=1)]),
        dict(text='The division gave ground, but the Poles were driven west of the Bzura, away from Warsaw. Six German corps closed a ring round twelve Polish divisions between the Vistula and the Bzura.',
             caveat="Kennedy. XVI Corps, lent to Eighth Army, closed the eastern side; the other corps are not drawn one by one.",
             claims=['rp_bzura', 'rp_ring'], frame=frame('c_bzura', 170),
             events=[ev('MOVE', force='p_poz', to='pocket', pace='WITHDRAW', start=0, end=0.6),
                     ev('MOVE', force='a8', to='a8_3', front=['a8_3w', 'a8_3e'], start=0.1, end=0.8),
                     ev('MOVE', force='xvi', to='xvi_3', start=0.1, end=0.8),
                     ev('NOTE', at='pocket', text='12 divisions encircled', start=0.7)]),
        dict(text='On the seventeenth the bombers attacking Warsaw were turned on the pocket. The defence collapsed and forty thousand men surrendered; those who broke out toward Modlin were destroyed.',
             caveat="Kennedy. Tenth Army took twelve thousand more prisoners from the units that escaped east of the Bzura. He gives no total for the battle.",
             claims=['rp_kutno'], frame=frame('c_bzura', 170),
             events=[ev('ENTER', force='luft', from_='lodz', to='pocket', start=0, end=0.35),
                     ev('FIRE', force='luft', target='p_poz', weapon='BOMBS', start=0.3, end=0.7),
                     ev('LOSS', force='p_poz', severity='RUINOUS', start=0.4, end=0.75),
                     ev('DESTROY', force='p_poz', how='SURRENDERED', start=0.75, end=1),
                     ev('LEAVE', force='luft', to='warsaw', start=0.75, end=1),
                     ev('NOTE', at='kutno', text='Collapsed, 17 Sept', start=0.75)],
             tally=[tally('Prisoners on the Bzura', '40,000, then 12,000 more', E)]),
    ]),
    dict(title='From the east', when='17 to 22 September', light='DAY', frame=frame('c_east', 560), shots=[
        dict(text="That same day the Red Army crossed Poland's eastern frontier. Ribbentrop had been right about Moscow: the Russians did not come in on Poland's side.",
             caveat="Kennedy. The Red Army is drawn as one line; where it stood day by day is approximate.",
             claims=['c125', 'c081', 'c080'],
             events=[ev('ENTER', force='red', from_='red_from', to='red_1', front=['red_1s', 'red_1n']),
                     ev('NOTE', at='red_1', text='Red Army, 17 Sept', start=0.5)],
             advice=dict(advisorRole='INTEL', nodeId='intel_london',
                         said="The pact with Moscow means the Russians will not intervene on Poland's side", verdict='BORNE_OUT')),
        dict(text="Guderian's armoured corps had come two hundred miles from East Prussia in ten days and stormed the citadel of Brest-Litovsk. On the twenty-second it handed the town to the Red Army, with a parade.",
             caveat="Kennedy, who writes Brzesc. The citadel fell on 17 September. The corps's track is approximate.",
             claims=['rp_xix', 'rp_handover'],
             events=[ev('MOVE', force='xix', to='brest', via=['allenstein'], start=0, end=0.45),
                     ev('NOTE', at='brest', text='Citadel taken 17 Sept; handed over 22 Sept', start=0.45),
                     ev('MOVE', force='red', to='red_2', front=['red_2s', 'red_2n'], start=0.45, end=0.85),
                     ev('MOVE', force='xix', to='xix_3', pace='WITHDRAW', start=0.8, end=1)]),
        dict(text='Hitler ordered his armies back behind the line agreed with Moscow: the Narew, the Vistula and the San.',
             caveat="Kennedy: the order reached the army groups on 20 September.",
             claims=['rp_withdraw', 'c114', 'c080'],
             events=[ev('MOVE', force='xix', to='xix_4', pace='WITHDRAW'),
                     ev('HOLD', force='red'),
                     ev('NOTE', at='line', text='Demarcation: Narew, Vistula, San')]),
    ]),
    dict(title='The end', when='18 September to 6 October', light='DAY', frame=frame('warsaw', 120), shots=[
        dict(text='Warsaw fought on. From the eighteenth two German armies shelled the city, and on the twentieth dive-bombers struck its waterworks.',
             caveat="Kennedy: Third and Tenth Armies. Where their guns stood is approximate.",
             claims=['rp_siege'],
             events=[ev('MOVE', force='a3', to='a3_3', start=0, end=0.35), ev('MOVE', force='a10', to='a10_4', start=0, end=0.35),
                     ev('FIRE', force='a3', target='p_waw', weapon='ARTILLERY', start=0.35, end=1),
                     ev('FIRE', force='a10', target='p_waw', weapon='ARTILLERY', start=0.35, end=1),
                     ev('ENTER', force='luft', from_='lodz', to='warsaw', start=0.5, end=0.75),
                     ev('FIRE', force='luft', at='warsaw', weapon='BOMBS', start=0.7, end=1),
                     ev('HOLD', force='p_waw')]),
        dict(text='On the twenty-sixth Eighth Army assaulted from the south. At 14:00 on the twenty-seventh the firing stopped, and 140,000 Polish soldiers laid down their arms.',
             caveat="Kennedy. The figure includes the garrison of Praga, east of the Vistula.",
             claims=['rp_siege', 'c124'],
             events=[ev('LEAVE', force='luft', to='lodz', start=0, end=0.2),
                     ev('MOVE', force='a8', to='a8_4', pace='CHARGE', start=0, end=0.4),
                     ev('CLASH', forces=['a8', 'p_waw'], start=0.4, end=0.75),
                     ev('DESTROY', force='p_waw', how='SURRENDERED', start=0.75, end=1),
                     ev('NOTE', at='warsaw', text='Surrendered 27 Sept, 14:00', start=0.75)],
             tally=[tally('Laid down arms at Warsaw', '140,000', E)]),
        dict(text='Modlin gave in two days later, with twenty-four thousand men. Hel, shelled by the Schleswig-Holstein, held out until the first of October.',
             caveat="Kennedy, who writes Hela: the surrender was accepted at 17:00, and 5,000 prisoners were taken there. The Schlesien joined the bombardment on 24 September. Where the ship lay is approximate.",
             claims=['rp_modlin', 'rp_hel'], frame=frame('c_coast', 330),
             events=[ev('NOTE', at='modlin', text='Modlin: 24,000 surrender, 29 Sept'),
                     ev('MOVE', force='sh', to='sh_hel', start=0, end=0.45),
                     ev('FIRE', force='sh', at='hel', weapon='NAVAL_GUNS', start=0.45, end=0.85),
                     ev('NOTE', at='hel', text='Surrendered 1 Oct, 17:00', start=0.8)],
             tally=[tally('Surrendered at Modlin', '24,000', E), tally('Prisoners at Hel', '5,000', E)]),
        dict(text="The last organised stand was at Kock, from the fourth to the sixth of October. Tenth Army's tanks and motorised infantry ended it, and seventeen thousand more men surrendered.",
             caveat="Kennedy. The Kock force is not drawn; the marker is Tenth Army's units, on an approximate track.",
             claims=['rp_kock'], frame=frame('kock', 190),
             events=[ev('MOVE', force='a10', to='a10_5', start=0, end=0.5),
                     ev('FIRE', force='a10', at='kock', weapon='ARTILLERY', start=0.5, end=0.85),
                     ev('NOTE', at='kock', text='Last stand: surrendered 6 Oct', start=0.8)],
             tally=[tally('Surrendered at Kock', '17,000', E)]),
        dict(text='The campaign had lasted thirty-six days and cost the German Army 8,082 dead. The quick victory the generals expected was real. The limited war was not.',
             caveat="Kennedy's figures for the Army alone: 27,278 wounded and 5,029 missing besides. The 694,000 prisoners are the German claim.",
             claims=['c121', 'rp_prisoners', 'c069', 'c120'], frame=frame('c_poland', 780),
             events=[ev('NOTE', at='kock', text='Campaign over, 6 Oct')],
             tally=[tally('German Army killed', '8,082', F), tally('German Army wounded', '27,278', F), tally('German Army missing', '5,029', F),
                    tally('Polish prisoners (German claim)', '694,000', E)],
             advice=dict(advisorRole='OPS', nodeId='ops_plan', said='they expect a quick victory in Poland', verdict='BORNE_OUT')),
    ]),
]

replay = dict(
    title='Thirty-six days',
    otherwise=dict(
        text='History records a different order. On the thirty-first of August 1939 Hitler let the order stand, and the attack on Poland went in on the first of September. He expected France and England not to act, having told Ciano he was absolutely convinced the Western democracies would recoil from a general war.',
        claims=['c166', 'c115', 'c168', 'c145']),
    forces=forces,
    scenes=scenes,
    result=dict(text="Poland's last organised force surrendered at Kock on 6 October 1939. Germany had its quick victory, and with it a war against Britain and France.",
                claims=['rp_kock', 'c116', 'c119']),
)

out = dict(briefingId='poland_1939__german', places=P, replay=replay)
open('research/poland_1939__german/replay.json', 'w').write(json.dumps(out, indent=1, ensure_ascii=False) + '\n')
shots = [s for sc in scenes for s in sc['shots']]
words = sum(len(re.findall(r"[\w':,]+", s['text'])) for s in shots)
print(len(scenes), 'scenes', len(shots), 'shots', words, 'words')
for s in shots:
    n = len(re.findall(r'[.!?](?:\s|$)', s['text']))
    if n > 2:
        print('  3 sentences:', s['text'][-60:])
