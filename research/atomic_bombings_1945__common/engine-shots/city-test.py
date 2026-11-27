#!/usr/bin/env python3
"""ENGINE TEST ONLY: a throwaway briefing with an invented replay that exercises the skin's drawing of a
city bombed and told by the clock: an aircraft flying up the WESTERN_PACIFIC sheet, a cut to HIROSHIMA_BAY,
a burst with three rings, devastation coming on (one SURVEYED outline, one RECONSTRUCTED radius, taken on
from BATTERED to LEVELLED), twenty fires, black rain, a cut to an off-chart scene with a reconstruction
exhibit and one with words only, a cut to NORTHERN_KYUSHU, clocks in three zones, recorded words, and an
archival exhibit (an image already under public/exhibits/). Nothing here is sourced and nothing in it is a
telling of any event: places are "test city", the words are invented test words.

  python3 research/atomic_bombings_1945__common/engine-shots/city-test.py in    # writes public/corpus/city_test__x.json + manifest entry
  npm run shoot:replay -- city_test__x --out research/atomic_bombings_1945__common/engine-shots/shots
  python3 research/atomic_bombings_1945__common/engine-shots/city-test.py out   # removes both

Never commit the corpus with it in."""
import json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
M = os.path.join(ROOT, 'public/corpus/manifest.json')
F = os.path.join(ROOT, 'public/corpus/city_test__x.json')
BASE = 'guadalcanal_landing_1942'

m = json.load(open(M))
m = [b for b in m if b['battleId'] != 'city_test']
if sys.argv[1:] != ['in']:
    if os.path.exists(F): os.remove(F)
    json.dump(m, open(M, 'w'), indent=2, ensure_ascii=False)
    print('city test removed')
    sys.exit(0)

b = json.load(open(os.path.join(ROOT, f'public/corpus/{BASE}__allied.json')))
b['briefingId'] = 'city_test__x'
b['battleId'] = 'city_test'
S = [b['sources'][0]['sourceId']]
P = lambda lat, lon: {'lat': lat, 'lon': lon}
C = lambda **k: dict(sourceIds=S, **k)
shot = lambda text, events, **k: C(text=text, events=events, **k)
TZ_A = lambda local: {'local': local, 'offsetMin': 600, 'zone': 'test zone A time'}
TZ_B = lambda local: {'local': local, 'offsetMin': 540, 'zone': 'test zone B time'}
TZ_C = lambda local: {'local': local, 'offsetMin': -240, 'zone': 'test zone C time'}

# Two exhibits only the replay shows: a photograph already in the repository, and a pencilled note.
photo = next(x for x in b['exhibits'] if x['provenance'] == 'ARCHIVAL')
b['exhibits'].append({**photo, 'exhibitId': 'test_photo', 'title': 'ENGINE TEST photograph', 'afterTheFact': True})
b['exhibits'].append(C(exhibitId='test_note', kind='DOCUMENT', provenance='RECONSTRUCTION', title='ENGINE TEST message',
                       caption='An invented slip, for testing how a paper is laid on the desk.',
                       sketch={'form': 'NOTE', 'heading': 'Test message', 'lines': ['Line one of the test message.', 'Line two: results as observed (test).', 'Line three: end of test.']}))

CITY = P(34.395, 132.455)          # the test city, on the HIROSHIMA_BAY sheet
TOWN2 = P(33.86, 130.88)           # the test town, on the NORTHERN_KYUSHU sheet
START = P(15.0, 145.6)             # an island base, on the WESTERN_PACIFIC sheet
RING = lambda r: [P(CITY['lat'] + r * 0.009 * [1, .8, 0, -.7, -1, -.9, 0, .7][i], CITY['lon'] + r * 0.011 * [0, .7, 1, .8, 0, -.6, -1, -.8][i]) for i in range(8)]

forces = [
    C(forceId='a1', label='Test aircraft A', allegiance='FRIENDLY', kind='AIRCRAFT', strength=1, counted='aircraft', position=START),
    C(forceId='a2', label='Test aircraft B', allegiance='FRIENDLY', kind='AIRCRAFT', strength=2, counted='aircraft', position=P(15.1, 145.7)),
]
works = [
    C(workId='waste_surveyed', kind='DEVASTATION', basis='SURVEYED', tracedFrom='Test survey sheet (invented)', allegiance='NEUTRAL', label='Test area burnt out', path=RING(1.9), unbuilt=True),
    C(workId='waste_recon', kind='DEVASTATION', basis='RECONSTRUCTED', allegiance='NEUTRAL', label='Test area damaged', position=P(34.39, 132.47), radiusKm=3.4, unbuilt=True),
]
fires = [dict(kind='BURN', at=P(CITY['lat'] + ((i * 37) % 19 - 9) * 0.0016, CITY['lon'] + ((i * 53) % 21 - 10) * 0.0019), start=round(0.05 * (i % 10), 2)) for i in range(20)]
# A tight turn after the release, flown as points round an arc.
TURN = [P(34.40, 132.47), P(34.408, 132.485), P(34.404, 132.50), P(34.394, 132.502), P(34.386, 132.49)]

scenes = [
    dict(title='ENGINE TEST: the flight', place='Over the test ocean', theaterId='WESTERN_PACIFIC', when='test day, early', light='NIGHT', shots=[
        shot('Test shot one. Two test aircraft take off and fly north up the sheet.', [
            dict(kind='MOVE', force='a1', to=P(26.0, 139.5)),
            dict(kind='MOVE', force='a2', to=P(26.1, 139.7)),
        ], clock=TZ_A('1945-08-06T02:45'), frame=dict(center=P(22, 141), spanKm=2600)),
        shot('Test shot two. They fly on towards the coast at dawn.', [
            dict(kind='MOVE', force='a1', to=P(33.6, 133.1)),
            dict(kind='MOVE', force='a2', to=P(33.62, 133.2)),
        ], clock=TZ_A('1945-08-06T07:00'), words=dict(text='These are test words, said in the air, for the quotation.', by='Test crewman, 25, navigator', where='in test aircraft A', given='an account given in a test year')),
    ]),
    dict(title='ENGINE TEST: over the test city', place='Over the test city', theaterId='HIROSHIMA_BAY', when='test day, morning', light='DAY', frame=dict(center=CITY, spanKm=11), shots=[
        shot('Test shot three. The test aircraft come in over the city.', [
            dict(kind='MOVE', force='a1', to=P(34.40, 132.44)),
            dict(kind='MOVE', force='a2', to=P(34.37, 132.40)),
        ], clock=TZ_B('1945-08-06T08:14')),
        shot('Test shot four. A releases, and turns hard away.', [
            dict(kind='MOVE', force='a1', to=P(34.37, 132.47), via=TURN),
            dict(kind='MOVE', force='a2', to=P(34.33, 132.38)),
        ], clock=TZ_B('1945-08-06T08:15:17'), frame=dict(center=P(34.39, 132.47), spanKm=8)),
        shot('Test shot five. The test burst, with three rings.', [
            dict(kind='DETONATE', at=CITY, heightM=600, rings=[dict(radiusKm=1.6, label='test ring one'), dict(radiusKm=3.2, label='test ring two'), dict(radiusKm=5.0, label='test ring three')], start=0.1),
            dict(kind='MOVE', force='a1', to=P(34.30, 132.56)),
            dict(kind='MOVE', force='a2', to=P(34.29, 132.42)),
        ], clock=TZ_B('1945-08-06T08:16:02')),
        shot('Test shot six. Ground laid waste comes on, outward from the burst.', [
            dict(kind='WRECK', work='waste_surveyed', state='LEVELLED', start=0.05, end=0.8),
            dict(kind='WRECK', work='waste_recon', state='BATTERED', start=0.1, end=0.9),
        ], clock=TZ_B('1945-08-06T08:20'), exhibit='test_photo'),
        shot('Test shot seven. Twenty fires burn across the test city.', fires,
             clock=TZ_B('1945-08-06T10:00'), words=dict(text='These are invented test words, from a test witness on the ground.', by='Test witness, 20', where='1.2 km from the test point', given='a test account, given later')),
        shot('Test shot eight. Black rain falls; the damaged ground is taken on to burnt out.', [
            dict(kind='WRECK', work='waste_recon', state='LEVELLED', start=0.2, end=0.9),
        ], clock=TZ_B('1945-08-06T10:30'), conditions=['BLACK_RAIN']),
    ]),
    dict(title='ENGINE TEST: far away', place='A test ship at sea', offChart=True, when='test day, evening', shots=[
        shot('Test shot nine. A test message is read aboard a test ship.', [], clock=TZ_C('1945-08-06T11:45'), exhibit='test_note'),
        shot('Test shot ten. Somebody says something, on no chart.', [], clock=TZ_C('1945-08-06T12:10'), words=dict(text='These are test words read on a desk with no chart under them.', by='Test officer', where='aboard the test ship', given='a test diary, the same day')),
    ]),
    dict(title='ENGINE TEST: the second town', place='Test town two', theaterId='NORTHERN_KYUSHU', when='three test days later', light='DAY', conditions=['OVERCAST'], shots=[
        shot('Test shot eleven. Test aircraft B crosses the second sheet.', [
            dict(kind='MOVE', force='a2', to=TOWN2),
        ], clock=TZ_B('1945-08-09T10:44'), frame=dict(center=P(33.6, 131.3), spanKm=180)),
    ]),
]
b['replay'] = dict(
    title='ENGINE TEST (invented, not for the corpus)',
    otherwise=C(text='This is a test. The order given is a test order. Nothing in it is sourced.'),
    theaterId='HIROSHIMA_BAY',
    zero={**TZ_B('1945-08-06T08:15:17'), 'label': "the test release"},
    forces=forces, works=works, scenes=scenes,
    result=C(text='Engine test complete.'),
)
json.dump(b, open(F, 'w'), ensure_ascii=False)
e = json.loads(json.dumps(next(x for x in m if x['battleId'] == BASE)))
e.update(battleId='city_test', title='City test')
e['availableFactions'] = [dict(e['availableFactions'][0], factionId='x', briefingFile='city_test__x.json')]
e['sides'] = [dict(e['sides'][0], factionId='x')] + [s for s in e['sides'][1:] if 'factionId' not in s] + [{k: v for k, v in s.items() if k != 'factionId'} for s in e['sides'][1:] if 'factionId' in s]
m.append(e)
json.dump(m, open(M, 'w'), indent=2, ensure_ascii=False)
print('city test written to', F)
