"""Writes research/nagasaki_1945__american/replay.json: from Bockscar's turn away from Kokura to the dead counted
at the end of 1945, told as ONE telling that cuts by the clock between the aircraft, the city, Tokyo, Tinian and
Washington (research/atomic_bombings_1945__common/replay-brief.md; author brief "A city bombed, told by the clock").

  python3 -I research/nagasaki_1945__american/make_replay.py && npm run stage -- nagasaki_1945__american

Nobody is drawn in or near the city: no PEOPLE forces, no FALL events, no LOSS there. What the bomb did to people
is told in the sentences, in recorded words (verbatim from a claim's quote) and in the archive photographs of
exhibits.json, each on the shot it bears on. The burnt area is the Strategic Bombing Survey's map of 30 June 1946,
traced by the map agent (georeference/ussbs-nagasaki-atomic-bomb-damage-1946-outline.json, layer
structuralDamageByFire); the Manhattan District's "average radius of about 1 mile" is the one RECONSTRUCTED work.
Rings only at distances the Manhattan District report gives for Nagasaki, in its words and units.
Edit this file, never replay.json.
"""
import json, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
BID = 'nagasaki_1945__american'

# key: (lat, lon, label, where the coordinates are from)
P = {
    'kokura': (33.8845, 130.8743, 'Kokura', 'c785: OSM way 153209407, Kokura Castle'),
    'artiste_k': (33.905, 130.905, 'The Great Artiste', 'beside Bockscar off Kokura; the project\'s placing'),
    'approach': (32.95, 130.02, 'Approach', 'a point on the line Kokura to Nagasaki; the track is not recorded'),
    'approach2': (32.965, 130.04, 'Approach', 'beside the first; the project\'s placing'),
    'runin': (32.80, 129.90, 'Run-in', 'north-east of the city on the line from Kokura; the run-in track is not recorded'),
    'runin2': (32.81, 129.915, 'Run-in', 'beside the first; the project\'s placing'),
    'hypo': (32.7733, 129.8632, 'Hypocentre', 'c787: OSM way 497057024, Atomic Bomb Hypocenter Park'),
    'over': (32.776, 129.866, 'Release', 'over the valley; where the bomb was let go is not recorded'),
    'over2': (32.785, 129.875, 'Release', 'beside the first; the project\'s placing'),
    'cathedral': (32.7762, 129.8684, 'Urakami Cathedral', 'c788: OSM way 280652259 (rebuilt on its site)'),
    'medcol': (32.7733, 129.8686, 'Medical College', 'c791: OSM way 90567268, its successor'),
    'prison': (32.7760, 129.8632, 'Urakami prison', 'c3014: 300 m north of the hypocentre (c787)'),
    'shiroyama': (32.7733, 129.8579, 'Shiroyama', 'c912: the school about 500 m west of the hypocentre (c787)'),
    'oldcity': (32.7499, 129.8674, 'Main residential section', 'c790: OSM way 561130215, Nagasaki Prefectural Office (modern site), standing for the section south of the ridge (c761); the project\'s placing'),
    'omura': (32.9107, 129.9624, 'Omura station', 'c795: OSM node 8644434174'),
    'c1': (32.79, 129.92, 'Circle', 'one quick circle of the city (c3015); its course is not recorded'),
    'c2': (32.745, 129.905, 'Circle', 'as above'),
    'c3': (32.735, 129.835, 'Circle', 'as above'),
    'c4': (32.79, 129.83, 'Circle', 'as above'),
    'away': (32.55, 129.62, 'Towards Okinawa', 'the sheet\'s south-west edge on the course for Okinawa'),
    'away2': (32.56, 129.64, 'Towards Okinawa', 'beside the first'),
    'okinawa': (26.5, 127.95, 'Okinawa', 'westernPacific.ts: the Natural Earth island, by eye (Yontan is not placed by any source read)'),
    'okinawa2': (26.52, 127.99, 'Okinawa', 'beside the first'),
    'tinian': (15.0699, 145.6389, 'Tinian (North Field)', 'c799: OSM way 165351798'),
    'tokyo': (35.6838, 139.7507, 'Tokyo', 'c800: OSM way 534754971, the Imperial Palace (the basemap\'s Tokyo)'),
}

# The Survey's burnt area, as traced (non-hole rings of more than 0.05 km2).
OUT = json.load(open(os.path.join(HERE, 'georeference', 'ussbs-nagasaki-atomic-bomb-damage-1946-outline.json')))
RINGS = [r['points'] for L in OUT['layers'] if L['name'] == 'structuralDamageByFire' for r in L['rings'] if not r['hole']]
def area(p):
    a = sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))
    return abs(a) / 2 * 111.32 * 110.9 * math.cos(math.radians(32.77))
RINGS = sorted([r for r in RINGS if area(r) > 0.045], key=area, reverse=True)
def thin(p, n):
    step = max(1, len(p) // n)
    return [{'lat': round(q[1], 6), 'lon': round(q[0], 6)} for q in p[::step]]
def inside(lon, lat, p):
    c = False
    for i in range(len(p)):
        x1, y1 = p[i]; x2, y2 = p[i - 1]
        if (y1 > lat) != (y2 > lat) and lon < (x2 - x1) * (lat - y1) / (y2 - y1) + x1: c = not c
    return c
MAIN = RINGS[0]
FIRE_AT = []  # fires: spaced points inside the Survey's burnt area (where in it each burned is not recorded)
for la in [32.757 + 0.0035 * i for i in range(9)]:
    for lo in [129.855 + 0.0035 * j for j in range(6)]:
        if inside(lo, la, MAIN) and math.hypot((la - 32.7733) * 111, (lo - 129.8632) * 93.6) > 0.35:
            FIRE_AT.append({'lat': round(la, 4), 'lon': round(lo, 4)})
FIRE_AT = FIRE_AT[::max(1, len(FIRE_AT) // 14)][:14]

JT = lambda local: {'local': local, 'offsetMin': 540, 'zone': 'Japanese time'}
TT = lambda local: {'local': local, 'offsetMin': 600, 'zone': 'Tinian time'}
FT = (2.0, 'ft')
def ring(feet=None, miles=None, label=''):
    km = feet * 0.0003048 if feet else miles * 1.609344
    return {'radiusKm': round(km, 3), 'label': label}

def shot(text, claims, events=(), caveat=None, **kw):
    s = dict(text=text, claims=sorted(set(claims)), events=list(events), **kw)
    if caveat: s['caveat'] = caveat
    return s
def note(at, text, **kw): return dict(kind='NOTE', at='@' + at, text=text, **kw)
def burn(at, **kw): return dict(kind='BURN', at=at if isinstance(at, dict) else '@' + at, **kw)
def move(f, to, **kw): return dict(kind='MOVE', force=f, to='@' + to, **kw)
def tally(label, value): return dict(label=label, value=value, allegiance='NEUTRAL')

CITY = dict(center={'lat': 32.766, 'lon': 129.866}, spanKm=9)
CHART_NOTE = ('The coast, rivers and relief on the chart are today\'s: land has been reclaimed round the harbour since 1945. '
              'The tracks of the aircraft between sourced places are not recorded and are drawn approximately.')

forces = [
    dict(forceId='bockscar', label='Bockscar', allegiance='FRIENDLY', kind='AIRCRAFT', strength=1, counted='aircraft',
         position='@kokura', claims=['c523']),
    dict(forceId='artiste', label='The Great Artiste', allegiance='FRIENDLY', kind='AIRCRAFT', strength=1, counted='aircraft',
         position='@artiste_k', claims=['c522', 'c636']),
]
works = [dict(workId='burnt', kind='DEVASTATION', basis='SURVEYED',
              tracedFrom="U.S. Strategic Bombing Survey, 'Atomic Bomb Damage, Nagasaki', 30 June 1946",
              allegiance='NEUTRAL', label='Damage by fire (Survey map, 1946)', path=thin(MAIN, 90), unbuilt=True,
              claims=['x_m06', 'x_m07'])]
for i, r in enumerate(RINGS[1:]):
    works.append(dict(workId=f'burnt_{i + 1}', kind='DEVASTATION', basis='SURVEYED',
                      tracedFrom="U.S. Strategic Bombing Survey, 'Atomic Bomb Damage, Nagasaki', 30 June 1946",
                      allegiance='NEUTRAL', path=thin(r, 24), unbuilt=True, claims=['x_m06', 'x_m07']))
works.append(dict(workId='severe', kind='DEVASTATION', basis='RECONSTRUCTED', allegiance='NEUTRAL',
                  label='Most severely damaged: average radius about 1 mile', position='@hypo', radiusKm=1.609,
                  unbuilt=True, claims=['c879']))

RINGS_MED = [
    ring(miles=0.5, label='nearly everything destroyed, heavy structures too: 1/2 mile'),
    ring(feet=6500, label='roof tiles bubbled by the flash: 6,500 ft'),
    ring(miles=1.5, label='all Japanese homes destroyed: 1 1/2 miles'),
    ring(feet=10000, label='dry material set alight by the flash: 10,000 ft'),
]
FIRE_WRECKS = [dict(kind='WRECK', work=w['workId'], state='LEVELLED', start=0.05, end=0.95) for w in works if w['workId'].startswith('burnt')]

scenes = [
    dict(title='Turning for Nagasaki', place='Over Kokura', when='9 August 1945, about 10:30', light='DAY',
         theaterId='NORTHERN_KYUSHU', frame=dict(center={'lat': 33.33, 'lon': 130.42}, spanKm=170), shots=[
        shot('At 10:32 Bockscar gave up on Kokura and turned for Nagasaki, about ninety-five miles to the south-west.',
             ['c736', 'c715', 'c717', 'c3011'],
             [move('bockscar', 'approach'), move('artiste', 'approach2')], clock=JT('1945-08-09T10:32'),
             caveat='The Atomic Heritage Foundation timeline gives 11:32 on the Tinian clock, which it says ran an hour ahead of Nagasaki. The distance is 95 miles in the timeline and 97 in Correll. ' + CHART_NOTE),
    ]),
    dict(title='The city that morning', place='Nagasaki', when='9 August 1945, morning', light='DAY',
         theaterId='NORTHERN_KYUSHU', frame=CITY, shots=[
        shot('In Nagasaki the sirens had sounded at 07:50 that morning. At 08:30 the all-clear was given.',
             ['c738', 'c683'], [note('hypo', 'Matsuyama-machi', end=1)], clock=JT('1945-08-09T08:30'), exhibit='map_ams_nagasaki_1945',
             caveat='Times as the Manhattan Engineer District report gives them; the prefecture\'s report, as the Strategic Bombing Survey quotes it, has a general alert at 07:48 and a raid alert at 07:50, cancelled at 08:30. The plan beside the telling is from the Army Map Service\'s city plans of 1945 and 1946; it shows the city before the bomb.'),
        shot('North of the harbour ran the Urakami valley: Mitsubishi works and schools east of the river, the crowded houses of Shiroyama to the west. Some fifteen thousand Catholics lived there.',
             ['c687', 'c3012'], [note('shiroyama', 'Shiroyama'), note('cathedral', 'Urakami Cathedral')],
             caveat='Nagasaki City\'s peace site. The places are modern map features standing for the 1945 names.'),
    ]),
    dict(title='The run', place='Over Nagasaki', when='9 August 1945, about 10:50', light='DAY', conditions=['OVERCAST'],
         theaterId='NORTHERN_KYUSHU', frame=dict(center={'lat': 32.79, 'lon': 129.89}, spanKm=22), shots=[
        shot('At 10:50 the two bombers began their approach. Eight-tenths of the sky below was cloud, and the run-in was made almost entirely by radar.',
             ['c716', 'c659', 'c715'], [move('bockscar', 'runin'), move('artiste', 'runin2')], clock=JT('1945-08-09T10:50'),
             advice=dict(advisorRole='INTEL', nodeId='intel_nagasaki', said='Increasing cloudiness was forecast there, and for that reason the primary was chosen first.', verdict='BORNE_OUT'),
             caveat='Correll gives 11:50 on the Tinian clock and 10:50 in the city. Eight-tenths and ninety per cent by radar are the Army Air Forces\' official history (Craven and Cate); Wellerstein says the approach was entirely by radar until the cloud parted.'),
        shot('Then the cloud parted. Beahan caught a glimpse of the city\'s stadium, took the aircraft, and let the bomb go over the industrial valley.',
             ['c661', 'c3009', 'c569', 'c662', 'c738'], [move('bockscar', 'over'), move('artiste', 'over2')],
             words=dict(text='I see it! I see it! I got it!', by='Kermit Beahan, bombardier', where='aboard Bockscar', given='as Bradbury and Blakeslee give his words, 2015'),
             caveat='10:58 Nagasaki time is the official history\'s release; the strike message gave bombs away as probably 01:58 Greenwich time, the same minute. The Manhattan Engineer District report puts the release itself at 11:02, so the sources disagree by four minutes on the release; no clock is shown for this shot. Correll\'s telling of the last seconds differs from Bradbury and Blakeslee\'s; Nagasaki City says the gap showed the industrial zone from the Mitsubishi sports field to the Steel Works.'),
    ]),
    dict(title='The Urakami valley', place='Nagasaki', when='9 August 1945, 11:02', light='DAY',
         theaterId='NORTHERN_KYUSHU', frame=CITY, shots=[
        shot('At 11:02 the bomb burst about five hundred metres above Matsuyama-machi, almost midway between the two Mitsubishi works. It was some five or six hundred metres north of the point the gap in the cloud had given.',
             ['c909', 'c754', 'c667', 'c610', 'c865', 'c869', 'c871', 'c879', 'c3009'],
             [dict(kind='DETONATE', at='@hypo', heightM=500, rings=RINGS_MED, start=0.05),
              dict(kind='WRECK', work='severe', state='BATTERED', start=0.15, end=0.7)],
             clock=JT('1945-08-09T11:02'),
             caveat='The time and the height are Nagasaki City\'s; the Department of Energy also gives 11:02, with a height of 1,650 feet, and Correll a height of 1,890 feet. The yield was later estimated at 21 thousand tons of TNT. The rings are distances the Manhattan Engineer District report (1946) gives for Nagasaki, in its words, measured from the point under the burst. The dashed circle is the same report\'s "area most severely damaged", with an average radius of about one mile; it is drawn as a circle only because the report gives no outline. The cloud drawn over the city is a reconstruction.'),
        shot('Within a kilometre of that point people and animals died almost at once, of the blast and the heat. Every Japanese house within a mile and a half was destroyed.',
             ['c693', 'c865', 'c3019'], [],
             words=dict(text='At exactly the same time, a burst of light so bright that it seemed to pierce our eyes flashed at the tunnel entrance, 100 meters away. Then a tremendous blast wind came blowing in like a great typhoon.',
                        by='Yasumi Yoshitomi, 16', where='in a tunnel, 100 metres from its entrance', given='the transcript of a lecture to elementary students, published by the Ministry of Foreign Affairs of Japan'),
             caveat='The first sentence is the Nagasaki prefecture\'s report as the Strategic Bombing Survey quotes it, the second the Manhattan Engineer District report.'),
        shot('Urakami Cathedral, five hundred metres away, collapsed and burned. At the Medical College, six hundred of its eight hundred and fifty students were killed.',
             ['c3012', 'c690', 'c3017'], [burn('cathedral', start=0.1), note('medcol', 'Medical College')],
             words=dict(text='Oddly, I didn\'t hear the explosion or see the atomic cloud, even though we were fairly close to the hypocenter. In retrospect, I think that I must have instinctively dropped to the ground at the moment of the incredible blast.',
                        by='Ayako Okumura, 8', where='at Shiroyama-machi, 800 metres from the hypocentre', given='testimony published by the Ministry of Foreign Affairs of Japan'),
             exhibit='photo_nagasaki_victim_ca1945',
             caveat='Nagasaki City for the cathedral; the Strategic Bombing Survey for the students. The photograph is catalogued only as "ca. 1945"; where in the city it was taken is not recorded.'),
        shot('The Urakami prison, three hundred metres north, was destroyed: one hundred and thirty-nine inmates, guards and their families were killed. In a prisoner-of-war camp nearly two kilometres away, seven Allied prisoners were killed.',
             ['c3014', 'c691', 'c692', 'c3018'], [note('prison', 'Urakami prison')],
             words=dict(text='All I saw was a flash and I felt my body get warm and then I saw everything flying around.',
                        by='A Nagasaki survivor, unnamed', where='distance not recorded', given='as printed by the Strategic Bombing Survey'),
             caveat='Kosuge (2007) for the prison, which held eighty-one inmates. The camp was Fukuoka 14-B, about 1.7 km from the hypocentre by Kosuge and 1,850 m by the Mansell roster; the POW Research Network counts seven of its prisoners killed by the bomb; Kosuge says prisoners from the camp were among those who fled to the hills. Where the camp stood is not placed on the chart.'),
        shot('When two B-29s had been seen at 10:53 no new alarm was given. The raid signal came at 11:09, after the bomb, and only about four hundred people were in the tunnel shelters.',
             ['c683', 'c684', 'c693', 'c916', 'c917'],
             [burn(p, start=round(0.05 + 0.06 * i, 2)) for i, p in enumerate(FIRE_AT)], clock=JT('1945-08-09T11:09'),
             words=dict(text='They had been burned so badly that it was impossible to distinguish one person from another, and their shredded clothing left them almost naked.',
                        by='Sakue Shimohira, 10', where='in an air-raid shelter at Aburagi, 800 metres from the hypocentre', given='testimony published by the Ministry of Foreign Affairs of Japan'),
             caveat='The prefecture\'s report, as the Strategic Bombing Survey quotes it: the tunnel shelters had room for about thirty per cent of the population. The prefecture\'s report says fires broke out everywhere between one and two kilometres out; the fires are drawn inside the area the Survey\'s map gives as damaged by fire, but where each burned is not recorded.'),
        shot('South of the valley a spur of hills stood between the bomb and the main residential districts. Because hills shielded parts of Nagasaki, more than half its houses escaped serious damage.',
             ['c695', 'c761'], [note('oldcity', 'main residential section')],
             frame=dict(center={'lat': 32.762, 'lon': 129.868}, spanKm=10.5),
             caveat='The Strategic Bombing Survey; Correll describes the ridge screening the main residential section from the Urakami valley, a mile and a half to the north.'),
    ]),
    dict(title='Away from the cloud', place='Over Nagasaki', when='9 August 1945, after 11:02', light='DAY',
         theaterId='NORTHERN_KYUSHU', frame=dict(center={'lat': 32.72, 'lon': 129.80}, spanKm=34), shots=[
        shot('As they turned away the men inside Bockscar were thrown down by shock waves; the official history counts five.',
             ['c3020'], [move('bockscar', 'c1'), move('artiste', 'c2')],
             exhibit='photo_nagasaki_cloud_levy_9aug',
             caveat='Bradbury and Blakeslee say several shock waves; Craven and Cate say five separate shocks. The turn away is not drawn.'),
        shot('Short of fuel, Sweeney made one quick circle of the city and headed straight for Okinawa.',
             ['c3015'], [move('bockscar', 'away', via=['@c2', '@c3', '@c4']), move('artiste', 'away2', via=['@c3', '@c4'])],
             exhibit='photo_nagasaki_cloud_tl_58_561',
             caveat='Ashworth\'s narrative of 1946, in the Manhattan Engineer District report. The circle\'s course is not recorded.'),
        shot('The strike message reported Nagasaki bombed by eye through seven-tenths cloud, with no fighters and no flak.',
             ['c569', 'c621', 'c3013', 'c659'], [],
             words=dict(text='Visible effects about equal to Hiroshima. Trouble in airplane following delivery requires us to proceed to Okinawa. Fuel only to get to Okinawa.',
                        by="Bockscar's strike message to Tinian", given='sent after the drop, as Lane Earns prints it'),
             exhibit='photo_hiroshima_cloud_6aug',
             caveat='The wording of the message differs between the White Sands museum page and Lane Earns; the official history says it was apparently not received. "By eye" is the message\'s; the official history says the run-in was ninety per cent by radar. The photograph is of Hiroshima, three days before, the comparison the message makes.'),
    ]),
    dict(title='The council', place='Tokyo', when='9 August 1945, morning', light='DAY',
         theaterId='WESTERN_PACIFIC', frame=dict(center='@tokyo', spanKm=160), shots=[
        shot('In Tokyo the six members of the Supreme War Council had sat since ten that morning. Early that morning news had come that the Soviet Union had declared war.',
             ['c491', 'c488'], [note('tokyo', 'Supreme War Council')], clock=JT('1945-08-09T10:00'),
             caveat='The Strategic Bombing Survey: the meeting was called for 10:00, and the news of the Soviet declaration arrived very early that morning.'),
        shot('The news of Nagasaki reached them in the middle of a heated debate. It made no difference: they stayed split, three to three.',
             ['c494', 'c492', 'c491'], [note('tokyo', 'three to three')],
             words=dict(text='There is no record in other materials that treated the effect [of the Nagasaki bomb] seriously.',
                        by='The official history of Imperial General Headquarters', given='as Hasegawa quotes it; the words in brackets are his'),
             caveat='Hasegawa. The Strategic Bombing Survey names the split: Suzuki, Yonai and Togo for accepting the Potsdam Declaration with the Emperor\'s position understood to be unchanged; Anami, Umezu and Toyoda for three further conditions.'),
    ]),
    dict(title='Seven gallons', place='Okinawa', when='9 August 1945, early afternoon', light='DAY',
         theaterId='WESTERN_PACIFIC', frame=dict(center={'lat': 29.6, 'lon': 128.9}, spanKm=760), shots=[
        shot('Bockscar flew some three hundred and fifty miles to Yontan Field on Okinawa. Fifteen minutes out it called a Mayday, got no answer, and fired every flare it had.',
             ['c3015', 'c678'], [move('bockscar', 'okinawa'), move('artiste', 'okinawa2')],
             caveat='Correll gives 350 miles beyond Nagasaki, Bradbury and Blakeslee 457 miles. The Mayday and the flares are Correll\'s; Bradbury and Blakeslee have all the tanks reading empty five minutes out.'),
        shot('It landed early that afternoon. The engineer later measured the fuel left: seven gallons. On the ground the crew heard that Russia had entered the war.',
             ['c570', 'c679', 'c616', 'c715'], [note('okinawa', 'Yontan Field')], clock=JT('1945-08-09T12:51'),
             exhibit='photo_nagasaki_mission_crew_11aug',
             advice=dict(advisorRole='LOGISTICS', nodeId='log_fuel', said='He says we can make only one more pass, because we are playing too close with our gas.', verdict='BORNE_OUT'),
             caveat='The clock is the project\'s conversion of Ashworth\'s log, 13:51, taken as Tinian time like its other entries; the official history gives 1400 without naming its clock. Seven gallons is Correll\'s figure, from the flight engineer; the Los Alamos study says "an excess of seven gallons". The photograph was taken two days later.'),
    ]),
    dict(title='The afternoon', place='Nagasaki', when='9 August 1945, afternoon', light='DAY',
         theaterId='NORTHERN_KYUSHU', frame=CITY, shots=[
        shot('At 13:50 the first relief train reached a point less than one and a half kilometres from the burst. Four runs before midnight carried about three thousand five hundred wounded.',
             ['c703', 'c705'], [burn(p) for p in FIRE_AT[::2]], clock=JT('1945-08-09T13:50'),
             exhibit='photo_nagasaki_survivors_road_aug1945',
             caveat='Kosuge (2007), who gives 1.4 km; Nagasaki City says the trains went into the still-burning neighbourhoods near the hypocentre. Where on the line the train stopped is not placed. The photograph is catalogued as August 1945, without a day or a place.'),
        shot('At the Medical College hospital Dr Takashi Nagai had been treating the wounded within fifteen minutes. From about 14:00, as the fires grew, he ended the rescue work there.',
             ['c706', 'c696', 'x_m06'], [burn('medcol')] + [burn(p) for p in FIRE_AT[1::2]] + FIRE_WRECKS, clock=JT('1945-08-09T14:00'),
             exhibit='map_ussbs_nagasaki_atomic_bomb_damage_1946',
             caveat='Kosuge (2007). The burnt ground is traced from the Strategic Bombing Survey\'s map of 30 June 1946, the areas the tracer read off its legend as structural damage by fire, alone or with blast (a reading of the printed sheet not yet checked by verifiers); the sheet was fitted by its zero point and printed rings, to about sixty metres, and some of its lightly hatched fringe was missed. Damage by blast alone, beyond the burnt area, is not outlined. It is drawn coming on through the afternoon, which no source times. The Survey says no fire storm occurred and a shift in the wind helped control the fires; the Department of Energy says firebreaks cut in the months before kept them from spreading south.'),
    ]),
    dict(title='Omura', place='Omura', when='9 August 1945, evening', light='NIGHT',
         theaterId='NORTHERN_KYUSHU', frame=dict(center={'lat': 32.845, 'lon': 129.915}, spanKm=30), shots=[
        shot('At about 20:00, at Omura station, the first wounded from the first relief train were moved onto military trucks. That evening a naval hospital team entered the city.',
             ['c704', 'c705'], [note('omura', 'first relief train'), burn('cathedral')], clock=JT('1945-08-09T20:00'),
             caveat='Kosuge (2007) for Omura; Nagasaki City for the naval hospital team, and for the volunteer guard and fire brigades from the neighbouring towns who came in during the night.'),
    ]),
    dict(title='Tinian', place='Tinian', when='9 August 1945', light='NIGHT',
         theaterId='WESTERN_PACIFIC', frame=dict(center={'lat': 21.0, 'lon': 136.6}, spanKm=2500), shots=[
        shot('On Tinian that morning a garbled call from the missing photographic plane had been heard as "Sweeney aborted". The air-sea rescue was called off, and General Farrell went outside and was sick.',
             ['c3010', 'c546'], [note('tinian', 'North Field')], exhibit='photo_tinian_airfields_1945',
             caveat='Later accounts: Sweeney, quoted by Correll, says the call was received on Tinian as "Sweeney aborted"; Bradbury and Blakeslee give it as "Is Bockscar down?", with the first word dropped on Tinian. Bockscar\'s crew did not know it had been sent.'),
        shot('Bockscar landed back on Tinian late that night. LeMay decided that an inquiry into the mission would serve no good purpose.',
             ['c3016'], [move('bockscar', 'tinian'), move('artiste', 'tinian')], when='9 August, late at night',
             exhibit='photo_bockscar_crew_9aug',
             caveat='Correll gives 23:30 and Bradbury and Blakeslee 22:45, after leaving Okinawa at about 17:00 or 17:30; neither names the clock. Correll says Sweeney got a cool reception from Tibbets and a cooler one from LeMay; the Bulletin says only that Bockscar was not greeted with fanfare and praise.'),
    ]),
    dict(title='The Emperor decides', place='Tokyo', when='9 to 10 August 1945, night', light='NIGHT',
         theaterId='WESTERN_PACIFIC', frame=dict(center='@tokyo', spanKm=160), shots=[
        shot('At 23:30 the Emperor heard his ministers in conference. The cabinet had sat until 20:00 without agreeing.',
             ['c496', 'c493'], [note('tokyo', 'Imperial conference')], clock=JT('1945-08-09T23:30'),
             caveat='The Strategic Bombing Survey. In the cabinet nine ministers had voted for unconditional acceptance, three for conditional acceptance and three for positions between.'),
        shot('At about 03:00 Prime Minister Suzuki asked the Emperor to decide. He agreed with the foreign minister: accept, provided the Emperor\'s position was unchanged.',
             ['c497', 'c492'], [note('tokyo', 'accept')], clock=JT('1945-08-10T03:00'),
             words=dict(text='to continue the war means nothing but the destruction of the whole nation.', by='The Emperor, as Sakomizu paraphrased him', given='postwar testimony, printed by the Strategic Bombing Survey'),
             caveat='The Survey marks the Emperor\'s words as Sakomizu\'s paraphrase, not a transcript.'),
        shot('At about 07:00 the acceptance went to the United States through the Swiss, provided the Potsdam terms did not alter the Emperor\'s prerogatives.',
             ['c499'], [note('tokyo', 'offer sent')], clock=JT('1945-08-10T07:00'), caveat='The Strategic Bombing Survey.'),
    ]),
    dict(title='The President\'s authority', place='Washington', when='10 August 1945', offChart=True, shots=[
        shot('In Washington General Groves reported the next bomb ready after the seventeenth or eighteenth of August. General Marshall wrote on his memorandum that it needed the President\'s authority.',
             ['c477', 'c478', 'c712', 'x_doc_groves_another_bomb_10aug'], [],
             words=dict(text='It is not to be released over Japan without express authority from the President.', by='General George C. Marshall', where='in his hand on Groves\'s memorandum', given='dated 10 August 1945, as the Marshall Foundation transcribes it'),
             exhibit='doc_groves_another_bomb_10aug',
             caveat='The National Security Archive says Truman did not assert presidential power over the use of nuclear weapons until 10 August, after Nagasaki.'),
        shot('That day Truman told his cabinet that he had given orders to stop atomic bombing.',
             ['c480', 'c481'], [],
             words=dict(text='the thought of wiping out another 100,000 people was too horrible. He didn’t like the idea of killing, as he said, ‘all those kids.’',
                        by='Henry Wallace, of what Truman told the cabinet', given='his diary for 10 August 1945, as Wellerstein quotes it'),
             caveat='Wallace\'s diary, quoted by Alex Wellerstein; the National Security Archive\'s note on it says Truman ordered a halt to atomic bombings.'),
    ]),
    dict(title='Surrender', place='Tokyo', when='14 and 15 August 1945', light='DAY',
         theaterId='WESTERN_PACIFIC', frame=dict(center='@tokyo', spanKm=160), shots=[
        shot('On the fourteenth the Emperor accepted the Allied reply. On the fifteenth his rescript of surrender was broadcast.',
             ['c503', 'c505', 'x_photo_guam_pows_hear_emperor_15aug', 'c507', 'c509', 'c510', 'c513'], [note('tokyo', 'surrender')],
             words=dict(text='Moreover, the enemy has begun to employ a new and most cruel bomb, the power of which to damage is indeed incalculable, taking the toll of many innocent lives.',
                        by='Emperor Hirohito\'s rescript of surrender', given='dated 14 August 1945, broadcast on 15 August; the official English translation'),
             exhibit='photo_guam_pows_hear_emperor_15aug',
             caveat='What ended the war is disputed. The Strategic Bombing Survey (1946) concluded that the bombs changed no votes of the Supreme War Direction Council but did foreshorten the war, and thought Japan would have surrendered before 1 November 1945 without them; Admiral Toyoda said after the war that Soviet entry did more than the bombs to hasten surrender; Hasegawa argues the Soviet invasion weighed more, while Asada and Frank argue the bombing did. The photograph is of Japanese prisoners of war on Guam that day.'),
    ]),
    dict(title='Tokyo Bay', place='Tokyo Bay', when='2 September 1945', light='DAY',
         theaterId='WESTERN_PACIFIC', frame=dict(center='@tokyo', spanKm=160), shots=[
        shot('On the second of September the battleship Missouri came into Tokyo Bay for the surrender ceremony.',
             ['x_photo_missouri_tokyo_bay_2sep'], [], exhibit='photo_missouri_tokyo_bay_2sep'),
        shot('Aboard her the Instrument of Surrender was signed.',
             ['x_doc_instrument_of_surrender_2sep', 'x_photo_macarthur_signs_2sep'], [], exhibit='doc_instrument_of_surrender_2sep'),
        shot('General MacArthur signed as Supreme Allied Commander.',
             ['x_photo_macarthur_signs_2sep'], [], exhibit='photo_macarthur_signs_2sep'),
    ]),
    dict(title='The dead', place='Nagasaki', when='August to December 1945', light='DAY',
         theaterId='NORTHERN_KYUSHU', frame=CITY, shots=[
        shot('In the weeks after, those near the burst who had escaped burns fell ill within two or three days. Most of the radiation cases farther out showed severe symptoms only one to four weeks after.',
             ['c416', 'c417'], [note('hypo', 'hypocentre')], exhibit='photo_nagasaki_religious_figures_24sep',
             caveat='The Strategic Bombing Survey, from Japanese reports, writing of both cities; it says radiation effects became unmistakable about a week after the bombing, and that the Allies had no observers in the cities for several weeks.'),
        shot('Nobody knows how many died at Nagasaki. Counts and estimates of the dead run from twenty-three thousand to more than seventy thousand.',
             ['c698', 'c699', 'c700', 'c701'], [], exhibit='photo_nagasaki_medical_college_nov1945',
             tally=[tally('Killed: official Japanese figures', '23,753'), tally('Dead: Strategic Bombing Survey, 1946', 'over 35,000'),
                    tally('Dead by January 1946: Department of Energy', 'probably approaching 70,000'), tally('Killed to end of 1945: Nagasaki City, 1950', '73,884')],
             caveat='The official Japanese figures (in the Army Air Forces\' history) counted only verified cases: 23,753 killed, 1,927 missing. The Strategic Bombing Survey thought over 35,000 dead the most plausible estimate and said the exact count would never be known. The Department of Energy gives 40,000 dead at first and deaths probably approaching 70,000 by January 1946. Nagasaki City\'s committee counted 73,884 killed and 74,909 injured up to the end of December 1945, with about 240,000 people in the city that day.'),
    ]),
]

replay = dict(
    title='Nagasaki',
    otherwise=dict(text='The order given over Kokura was to turn for Nagasaki, the secondary target, and make one run there. Bockscar left Kokura at about 10:32 and dropped its bomb on Nagasaki. Kokura\'s aiming point had not been seen in three runs, the order was for a visual drop, and the fuel allowed one more pass at most.',
                   claims=['c736', 'c3005', 'c547', 'c3003']),
    theaterId='NORTHERN_KYUSHU',
    zero={**JT('1945-08-09T11:02'), 'label': 'the burst'},
    forces=forces, works=works, scenes=scenes,
    result=dict(text='Nagasaki was bombed at 11:02 on 9 August 1945; by the end of the year tens of thousands were dead, and on 15 August Japan\'s surrender was broadcast.',
                claims=['c909', 'c700', 'c698', 'c505']),
)
places = {k: dict(lat=v[0], lon=v[1], label=v[2], **{'from': v[3]}) for k, v in P.items()}
json.dump(dict(briefingId=BID, places=places, replay=replay), open(os.path.join(HERE, 'replay.json'), 'w'), indent=1, ensure_ascii=False)
n = sum(len(s['shots']) for s in scenes)
w = sum(len(sh['text'].split()) + len(sh.get('words', {}).get('text', '').split()) for s in scenes for sh in s['shots'])
print(f'replay.json: {len(scenes)} scenes, {n} shots, {w} spoken words, {len(works)} works, {len(FIRE_AT)} fire points')
