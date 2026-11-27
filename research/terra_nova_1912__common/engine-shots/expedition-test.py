#!/usr/bin/env python3
"""ENGINE TEST ONLY: adds an invented expedition replay to the throwaway polar briefing, to exercise the
skin's expedition drawing (parties, ponies, dogs, a motor, tracks, camps, depots, blizzard, drift, every
surface, the instruments, the roster, fates). Nothing here is sourced; the names are invented.

  python3 research/terra_nova_1912__common/engine-shots/polar-test.py in      # first: writes polar_test__x.json
  python3 research/terra_nova_1912__common/engine-shots/expedition-test.py   # then: adds this replay to it
  npm run shoot:replay -- polar_test__x --out research/terra_nova_1912__common/engine-shots/shots/replay

Never in the corpus: `polar-test.py out` removes the file and its manifest entry."""
import json, os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
F = os.path.join(ROOT, 'public/corpus/polar_test__x.json')
b = json.load(open(F))
S = [b['sources'][0]['sourceId']]
P = lambda lat, lon: {'lat': lat, 'lon': lon}
C = lambda **k: dict(sourceIds=S, **k)
shot = lambda text, events, **k: C(text=text, events=events, **k)

# A line of march up an invented glacier, about 84.3 S 169 E.
A = P(-83.62, 171.6)    # the Barrier, at the foot
B = P(-83.80, 171.0)    # the gateway
G = P(-83.88, 170.6)    # the camp in the gateway
D1 = P(-83.92, 170.4)   # the lower depot
M = P(-84.10, 169.9)    # lower glacier
N = P(-84.30, 169.0)    # mid glacier
O = P(-84.45, 168.3)
U = P(-84.62, 167.6)    # the upper depot
R = P(-84.50, 168.0)    # on the way back

members = ['Abel', 'Brand', 'Cole', 'Dunn', 'Eyre']
forces = [
    C(forceId='party', label='The polar party', allegiance='FRIENDLY', kind='SLEDGE_PARTY', strength=5, counted='men', members=members, position=P(-83.58, 171.75)),
    C(forceId='ponies', label='Pony string', allegiance='FRIENDLY', kind='PONIES', strength=5, counted='ponies', position=P(-83.555, 171.85)),
    C(forceId='dogs', label='Dog teams', allegiance='FRIENDLY', kind='DOG_TEAM', strength=22, counted='dogs', position=P(-83.565, 171.95)),
    C(forceId='motor', label='Motor sledge', allegiance='FRIENDLY', kind='MOTOR_SLEDGE', strength=1, counted='motors', position=P(-83.53, 171.95)),
]
works = [
    C(workId='hut', kind='HUT', basis='RECONSTRUCTED', allegiance='FRIENDLY', label='The hut (test)', position=P(-83.565, 172.05)),
    C(workId='cairn', kind='CAIRN', basis='RECONSTRUCTED', allegiance='NEUTRAL', label='Gateway cairn', position=P(-83.79, 171.15)),
    C(workId='depot1', kind='DEPOT', basis='RECONSTRUCTED', allegiance='FRIENDLY', label='Lower depot', position=D1, unbuilt=True),
    C(workId='depot2', kind='DEPOT', basis='RECONSTRUCTED', allegiance='FRIENDLY', label='Upper depot', position=P(-84.618, 167.66), unbuilt=True),
    C(workId='oldtent', kind='TENT', basis='RECONSTRUCTED', allegiance='NEUTRAL', label='A tent left standing', position=P(-83.86, 170.75)),
    C(workId='olddepot', kind='DEPOT', basis='RECONSTRUCTED', allegiance='NEUTRAL', label='Old depot (battered)', position=P(-83.70, 171.3), state='BATTERED'),
]
TEMP = lambda v, low=None: {'value': v, 'unit': 'F', **({'low': low} if low is not None else {})}
food = lambda v: {'label': 'Food', 'value': v, 'max': 30, 'unit': "days' food", 'low': 8}
oil = lambda v: {'label': 'Oil', 'value': v, 'max': 4, 'unit': 'gallons', 'low': 1}
miles = lambda v: {'label': 'To the depot', 'value': v, 'max': 70, 'unit': 'miles'}

scenes = [
    dict(title='ENGINE TEST: across the Barrier', when='1 to 4 December (test)', light='DAY', conditions=['SNOW_LYING'], shots=[
        shot('Test shot one. The motor, the ponies, the dogs and the party set out across the Barrier.', [
            dict(kind='MOVE', force='motor', to=P(-83.60, 171.7)),
            dict(kind='MOVE', force='ponies', to=P(-83.62, 171.62)),
            dict(kind='MOVE', force='dogs', to=P(-83.64, 171.62)),
            dict(kind='MOVE', force='party', to=P(-83.63, 171.55), pace='HAUL'),
        ], when='1 December', elements={'temperature': TEMP(-4, -12), 'wind': {'fromDeg': 200, 'force': 3}, 'surface': 'FIRM'}, gauges=[food(30), oil(4), miles(70)],
            frame=dict(center=P(-83.585, 171.75), spanKm=9)),
        shot('Test shot two. The motor coughs and stops and is left; the rest go on in drift.', [
            dict(kind='DESTROY', force='motor', how='ABANDONED', start=0.3, end=0.6),
            dict(kind='MOVE', force='ponies', to=P(-83.70, 171.33)),
            dict(kind='MOVE', force='dogs', to=P(-83.72, 171.35)),
            dict(kind='MOVE', force='party', to=P(-83.71, 171.28), pace='HAUL'),
        ], when='2 December', conditions=['SNOW_LYING', 'DRIFT'], elements={'temperature': TEMP(-8), 'wind': {'fromDeg': 180, 'force': 5}, 'surface': 'SOFT'}, gauges=[food(28), miles(55)],
            frame=dict(center=P(-83.66, 171.5), spanKm=14)),
        shot('Test shot three. A blizzard: every party pitches its tent and lies up.', [
            dict(kind='MOVE', force='ponies', to=P(-83.873, 170.64), end=0.6),
            dict(kind='MOVE', force='dogs', to=P(-83.871, 170.72), end=0.6),
            dict(kind='MOVE', force='party', to=G, pace='HAUL', end=0.6),
            dict(kind='CAMP', force='party', start=0.6),
            dict(kind='CAMP', force='ponies', start=0.65),
            dict(kind='CAMP', force='dogs', start=0.7),
        ], when='3 December', conditions=['BLIZZARD'], elements={'temperature': TEMP(27), 'wind': {'fromDeg': 160, 'force': 9}, 'surface': 'SOFT'}, gauges=[food(26)],
            frame=dict(center=P(-83.876, 170.66), spanKm=2.0)),
        shot('Test shot four. The ponies are shot, the depot is built, the dogs turn back.', [
            dict(kind='LOSS', force='ponies', remaining=2, end=0.4),
            dict(kind='DESTROY', force='ponies', how='PERISHED', start=0.4, end=0.7),
            dict(kind='DIG', work='depot1', start=0.3, end=0.8),
            dict(kind='MOVE', force='party', to=D1, pace='HAUL', start=0.1),
            dict(kind='LEAVE', force='dogs', to=P(-83.70, 171.5), start=0.75),
        ], when='4 December', conditions=['SNOW_LYING'], elements={'temperature': TEMP(18), 'wind': {'force': 2}, 'surface': 'SOFT'}, gauges=[food(25), miles(0)],
            frame=dict(center=P(-83.897, 170.55), spanKm=5.5)),
    ]),
    dict(title='ENGINE TEST: up the glacier', when='5 to 8 December (test)', light='DAY', conditions=['SNOW_LYING'], shots=[
        shot('Test shot five. The party hauls up among the crevasses, and one man is hurt.', [
            dict(kind='MOVE', force='party', to=M, pace='HAUL'),
            dict(kind='FALL', force='party', name='Cole', fate='INJURED', start=0.6),
        ], when='5 December', elements={'temperature': TEMP(20), 'surface': 'CREVASSED'}, frame=dict(center=M, spanKm=3)),
        shot('Test shot six. On blue ice they go on ski.', [
            dict(kind='MOVE', force='party', to=N, pace='SKI'),
        ], when='6 December', elements={'temperature': TEMP(12), 'wind': {'fromDeg': 330, 'force': 2}, 'surface': 'ICE'}, frame=dict(center=P(-84.2, 169.5), spanKm=40)),
        shot('Test shot seven. A following wind: the sail is set over the sastrugi.', [
            dict(kind='MOVE', force='party', to=O, pace='SAIL'),
        ], when='7 December', conditions=['SNOW_LYING', 'DRIFT'], elements={'temperature': TEMP(2), 'wind': {'fromDeg': 25, 'force': 5}, 'surface': 'SASTRUGI'}, frame=dict(center=P(-84.38, 168.65), spanKm=2.2)),
        shot('Test shot eight. They camp at the upper depot on crystals; one is snow-blind, one frostbitten.', [
            dict(kind='MOVE', force='party', to=U, pace='HAUL', end=0.5),
            dict(kind='CAMP', force='party', start=0.5),
            dict(kind='DIG', work='depot2', start=0.5),
            dict(kind='FALL', force='party', name='Dunn', fate='SNOW_BLIND', start=0.6),
            dict(kind='FALL', force='party', name='Abel', fate='FROSTBITTEN', start=0.8),
        ], when='8 December', elements={'temperature': TEMP(-20, -31), 'wind': {'fromDeg': 200, 'force': 4}, 'surface': 'CRYSTALS'}, gauges=[food(6), oil(1)],
            frame=dict(center=U, spanKm=1.2)),
    ]),
    dict(title='ENGINE TEST: the return', when='later (test)', light='DUSK', conditions=['SNOW_LYING'], shots=[
        shot('Test shot nine. Turning back in the cold, one of them dies on the march.', [
            dict(kind='MOVE', force='party', to=R, pace='HAUL'),
            dict(kind='FALL', force='party', name='Eyre', fate='DIED', start=0.7),
        ], when='12 December', elements={'temperature': TEMP(-40, -47), 'wind': {'fromDeg': 200, 'force': 6}, 'surface': 'CRYSTALS'}, gauges=[food(2), oil(0.5)],
            ),
        shot('Test shot ten. The four left camp as a blizzard comes on.', [
            dict(kind='CAMP', force='party'),
        ], when='13 December', conditions=['BLIZZARD'], elements={'temperature': TEMP(-30), 'wind': {'fromDeg': 225, 'force': 10}, 'surface': 'SOFT'}, gauges=[food(1)],
            frame=dict(center=R, spanKm=1.2)),
    ]),
]
b['replay'] = dict(
    title='ENGINE TEST (invented, not for the corpus)',
    otherwise=C(text='This is a test. It is only a test. Nothing in it is sourced.'),
    forces=forces, works=works, scenes=scenes,
    result=C(text='Engine test complete.'),
)
json.dump(b, open(F, 'w'), ensure_ascii=False)
print('expedition test replay added to', F)
