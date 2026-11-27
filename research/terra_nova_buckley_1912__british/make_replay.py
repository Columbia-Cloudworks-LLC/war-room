#!/usr/bin/env python3
"""Writes the replay of terra_nova_buckley_1912__british: Scott's order under Mount Buckley on 8 February 1912
(camp, geologise, carry the rocks) played out to the last camp and the finding of the tent on 12 November 1912.

  python3 research/terra_nova_buckley_1912__british/make_replay.py --draft   # writes replay.draft.json only
  python3 research/terra_nova_buckley_1912__british/make_replay.py           # writes replay.json (then npm run stage)
  python3 research/terra_nova_buckley_1912__british/make_replay.py --needs   # lists cited claims not yet usable

Edit this file, never replay.json. Places are written "@key" and resolved by the stage script.

THE TRACK. Where the journal prints a latitude (the Upper Glacier Depot, the Southern and Middle Barrier
depots, One Ton) the place is put at that latitude on the line. Other camps to 9 March are the 1913 Track
Chart's dated return marks (research/terra_nova_1912__common/route/track-chart-trace.json, fitted to about
5 km); depots the journal does not fix are the chart's depot rings. From 2 March (the chart's March marks
match neither the journal's dates nor its camp numbers) and after 9 March (where its dates end) camps are
placed by Scott's own running distances to the next depot, measured back along the line from that depot.
A camp with neither (10 to 12 February) is placed along the line between its neighbours, and its shot says
so. Between places a MOVE follows the chart's line through `via`. If the trace file is absent, the line is
straight between the journal's and the gazetteer's fixes, and chart marks fall back to their latitude on it.
"""
import json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
BID = 'terra_nova_buckley_1912__british'
TRACE = os.path.join(ROOT, 'research/terra_nova_1912__common/route/track-chart-trace.json')

# ---------------------------------------------------------------------------------------------------------
# The line of march (lat, lon), from the Pole northward. Longitudes east, 0 to 360 (all here are 155 to 172).
# ---------------------------------------------------------------------------------------------------------
ONE_TON_LAT = -(79 + 29 / 60)          # c480: "Lat. 79° 29'. Depot."
FIXES = [  # used when the trace is absent: journal fixes and gazetteer points, south to north
    (-85.1167, 163.0667),  # Upper Glacier Depot, "Lat. 85° 7'. Long. 163° 4'."
    (-84.975, 164.05),     # camp under Mount Buckley (gazetteer, derived)
    (-84.30, 169.70),      # Mid Glacier Depot (gazetteer, derived)
    (-83.58, 171.00),      # Lower Glacier Depot (gazetteer, derived)
    (-82.7833, 170.89),    # Southern Barrier Depot, Camp 27 82° 47'
    (-81.5833, 170.82),    # Middle Barrier Depot, Camp 22 81° 35'
    (-80.5833, 169.67),    # Mount Hooper, Camp 17 80° 35' (derived)
    (ONE_TON_LAT, 169.67),
]
# Latitudes of the chart's marks, for the fallback only (read off the same trace when it was made).
FALLBACK_MARKS = {('13', 0): -84.4085, ('15', 0): -83.9748, ('16', 0): -83.7423, ('Evans', 0): -83.5664,
                  ('18', 0): -83.4963, ('19', 0): -83.358, ('20', 0): -83.303, ('21', 0): -83.1415,
                  ('22', 0): -83.026, ('23', 0): -82.8639, ('24', 1): -82.6229, ('25', 0): -82.4566,
                  ('26', 0): -82.2806, ('27', 0): -82.0763, ('28', 0): -81.7942, ('29', 0): -81.6604,
                  ('Mar. 9th', 0): -80.4993}
FALLBACK_RINGS = {'17 Mid Glacier Depot': -84.30, '10 Lower Glacier Depot': -83.58, '15 Mt Hooper': -80.5833}

HAVE_TRACE = os.path.exists(TRACE)
if HAVE_TRACE:
    T = json.load(open(TRACE))
    LINE = [(lat, lon) for lon, lat in T['return'] if lat <= -79.0]
    if LINE[-1][0] < ONE_TON_LAT:   # the chart's return line stops at its Tent: carry it on to One Ton
        out = [(lat, lon) for lon, lat in T['outward']]
        lon = interp_lon = None
        for (a, b) in zip(out, out[1:]):
            if min(a[0], b[0]) <= ONE_TON_LAT <= max(a[0], b[0]):
                f = (ONE_TON_LAT - a[0]) / (b[0] - a[0]); lon = a[1] + f * (b[1] - a[1]); break
        LINE.append((ONE_TON_LAT, round(lon, 4)))
else:
    T = None
    LINE = list(FIXES)

R_NM = 3440.065
def nm(a, b):
    p1, p2 = math.radians(a[0]), math.radians(b[0]); dl = math.radians(b[1] - a[1])
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * R_NM * math.asin(math.sqrt(h))

def lon_at(lat):
    """Longitude of the line where it crosses a latitude (the line runs north almost everywhere here)."""
    for a, b in zip(LINE, LINE[1:]):
        if min(a[0], b[0]) <= lat <= max(a[0], b[0]) and a[0] != b[0]:
            f = (lat - a[0]) / (b[0] - a[0]); return a[1] + f * (b[1] - a[1])
    raise ValueError(f'latitude {lat} is off the line')

def on_line(lat):
    return (round(lat, 4), round(lon_at(lat), 4))

def mark(label, n=0, side='return'):
    """A mark the 1913 chart prints, by its label: the n-th of that label on that side, and on the return the
    n-th after the chart's "Feb. 1st" (its return dates run 18 January to 9 March, so 19 to 31 occur twice)."""
    if not HAVE_TRACE:
        lat = FALLBACK_MARKS.get((label, n)) or FALLBACK_RINGS[label]
        return on_line(lat)
    ms = [m for m in T['marks'] if m['side'] == side]
    if side == 'return':
        ms = ms[next(i for i, m in enumerate(ms) if m['label'] == 'Feb. 1st'):]
    m = [m for m in ms if m['label'] == label][n]
    return (round(m['lat'], 4), round(m['lon'], 4))

def walk(start, miles, north):
    """The point `miles` geographical miles along the line from `start`, northward or southward."""
    pts = [p for p in LINE if (p[0] > start[0] if north else p[0] < start[0])]
    if not north: pts = pts[::-1]
    cur, left = start, miles
    for p in pts:
        d = nm(cur, p)
        if d >= left:
            f = left / d; return (round(cur[0] + f * (p[0] - cur[0]), 4), round(cur[1] + f * (p[1] - cur[1]), 4))
        left -= d; cur = p
    raise ValueError('walked off the line')

def between(a, b, f):
    """A point a share f of the way from a to b, measured along the line."""
    return walk(a, f * along(a, b), north=b[0] > a[0])

def along(a, b):
    if b[0] > a[0]: pts = [p for p in LINE if a[0] < p[0] < b[0]]
    else: pts = [p for p in LINE if b[0] < p[0] < a[0]][::-1]
    chain = [a] + pts + [b]
    return sum(nm(x, y) for x, y in zip(chain, chain[1:]))

def via(a, b):
    """The chart's line between two places, as `via` points (a little clear of each end)."""
    lo, hi = sorted((a[0], b[0]))
    pts = [p for p in LINE if lo + 0.004 < p[0] < hi - 0.004]
    if b[0] < a[0]: pts = pts[::-1]
    return [{'lat': p[0], 'lon': p[1]} for p in pts]

# ---------------------------------------------------------------------------------------------------------
# Places
# ---------------------------------------------------------------------------------------------------------
P = {}
FROM = {}
def place(key, pt, label, frm):
    P[key] = pt; FROM[key] = (label, frm)

TC = '1913 Track Chart, dated return mark' if HAVE_TRACE else 'fallback: the chart mark\'s latitude on the straight line between fixes'
place('upper_depot', (-85.1167, 163.0667), 'Upper Glacier Depot', 'JOURNAL_FIX: "Lat. 85° 7\'. Long. 163° 4\'." (c494)')
place('buckley_camp', (-84.975, 164.05), 'Camp R. 22, under Mount Buckley', 'gazetteer.md (briefing): DERIVED, on the moraine below the peak')
place('mt_buckley', (-84.96559, 163.94146), 'Mount Buckley', 'SCAR NZL 112892 (gazetteer.md)')
place('moraine', (-84.972, 163.98), 'Moraine under Mount Buckley', 'briefing plot zone_moraine (gazetteer.md)')
place('r23', walk(P['buckley_camp'], 13, True), 'Camp R. 23', 'placed 13 geographical miles along the line from R. 22 ("About 13 miles", c132)')
place('mid_depot', mark('17 Mid Glacier Depot', side='out'), 'Mid Glacier Depot (Cloudmaker)', '1913 Track Chart depot ring')
place('r27', mark('13'), 'Camp R. 27, beside the Cloudmaker', TC + ' "13", beside the Mid Glacier Depot')
place('r24', between(P['r23'], P['r27'], 0.30), 'Camp R. 24', 'PLACED: no mileage in the journal, no chart mark (between R. 23 and R. 27)')
place('r25', between(P['r23'], P['r27'], 0.62), 'Camp R. 25', 'PLACED: as R. 24')
place('r26', between(P['r23'], P['r27'], 0.90), 'Camp R. 26', 'PLACED: as R. 24')
place('r28', walk(P['r27'], 6.5, True), 'Camp of 14 February', 'placed 6 1/2 miles along the line from R. 27 (rp_bk03)')
place('r29', mark('15'), 'Camp R. 29', TC + ' "15"')
place('r30', mark('16'), 'Camp of 16 February', TC + ' "16"')
place('evans', mark('Evans'), 'Where Evans died', '1913 Track Chart: a cross lettered "Evans"')
place('lower_depot', mark('10 Lower Glacier Depot', side='out'), 'Lower Glacier Depot', '1913 Track Chart depot ring')
place('shambles', mark('18'), 'Shambles Camp (R. 32)', TC + ' "18"')
for k, lab, n in [('r33', '19', 0), ('r34', '20', 0), ('r35', '21', 0), ('r36', '22', 0), ('r37', '23', 0), ('r38', '24', 1),
                  ('r39', '25', 0), ('r40', '26', 0), ('r41', '27', 0), ('r42', '28', 0), ('r43', '29', 0)]:
    place(k, mark(lab, n), f'Camp R. {k[1:]}', TC + f' "{lab}"')
place('s_barrier_depot', on_line(-(82 + 47 / 60)), 'Southern Barrier Depot', 'JOURNAL_FIX latitude of Camp 27, 82° 47\', on the line')
place('m_barrier_depot', on_line(-(81 + 35 / 60)), 'Middle Barrier Depot', 'JOURNAL_FIX latitude of Camp 22, 81° 35\', on the line')
place('hooper_depot', mark('15 Mt Hooper', side='out'), 'Mount Hooper Depot', '1913 Track Chart depot ring')
place('r45', walk(P['m_barrier_depot'], 10, True), 'Camp of 2 March', 'placed: "close on 10 miles" from the Middle Barrier Depot (c454)')
place('r47', walk(P['hooper_depot'], 42, False), 'Camp of 4 March', 'placed: "about 42 miles from the next depot" (c455)')
place('r50', walk(P['hooper_depot'], 16, False), 'Camp of 7 March', 'placed: "16 from our depot" (c210)')
place('one_ton', on_line(ONE_TON_LAT), 'One Ton Depot', 'JOURNAL_FIX: "Lat. 79° 29\'. Depot." (c480), on the line')
place('r52', walk(P['hooper_depot'], 1, True), 'Camp R. 52 (blizzard camp)', 'placed: half an hour\'s march beyond the depot (c457)')
place('r53', walk(P['one_ton'], 55, False), 'Camp R. 53', 'placed: "about 55 miles from One Ton Camp" (c459)')
place('r54', walk(P['one_ton'], 47, False), 'Camp R. 54', 'placed: "47 miles from the depot" (c221)')
place('r55', walk(P['one_ton'], 47 - 5.25, False), 'Camp of 13 March', 'placed: 5 1/4 miles beyond R. 54 (c460)')
place('pony14', walk(P['one_ton'], 26, False), 'No. 14 pony camp', 'placed: the old pony walls 26 miles from One Ton where Oates\'s bag was found (c267)')
place('r59', walk(P['one_ton'], 21, False), 'Lunch, 18 March', 'placed: "21 miles from the depot" (c231)')
place('last_camp', walk(P['one_ton'], 11, False), 'The Last Camp (R. 60)', 'placed: "within 11 miles of depot" (c463); the tent "eleven miles due south of One Ton" (c164)')
place('one_ton_dogs', (round(P['one_ton'][0] + 0.004, 4), round(P['one_ton'][1] + 0.03, 4)), 'Dog camp at One Ton', 'beside the depot (c575)')
place('mid_10mar', between(P['hooper_depot'], P['one_ton'], 0.5), 'Between Mount Hooper and One Ton', 'framing point only, halfway along the line')
place('hut_point', (-77.8463, 166.6387), 'Hut Point', 'SCAR NZL 113599 (common gazetteer.md)')
place('search_mules', (round(P['last_camp'][0] + 0.012, 4), round(P['last_camp'][1] - 0.08, 4)), 'Search party at the tent', 'beside the tent (c164)')
place('search_dogs', (round(P['last_camp'][0] + 0.014, 4), round(P['last_camp'][1] + 0.08, 4)), 'Dog teams at the tent', 'beside the tent (c164)')

def at(k): return '@' + k

# ---------------------------------------------------------------------------------------------------------
# Forces and works
# ---------------------------------------------------------------------------------------------------------
PARTY = 'party'
MEMBERS = ['Scott', 'Wilson', 'Bowers', 'Oates', 'Evans']
forces = [
    dict(forceId=PARTY, label="Scott's party", allegiance='FRIENDLY', kind='SLEDGE_PARTY', strength=5, counted='men',
         members=MEMBERS, position=at('buckley_camp'), featureId='camp_buckley', claims=['c101', 'c554', 'c225', 'c152']),
    dict(forceId='dogs', label='Cherry-Garrard and Dimitri', allegiance='FRIENDLY', kind='DOG_TEAM', counted='teams',
         claims=['c575']),
    dict(forceId='mules', label="Wright's mule party", allegiance='FRIENDLY', kind='PONIES', strength=7, counted='mules',
         claims=['rp_bk06']),
    dict(forceId='search_dogs', label="Atkinson's dog teams", allegiance='FRIENDLY', kind='DOG_TEAM', strength=2, counted='teams',
         claims=['rp_bk06']),
]
W = lambda wid, kind, label, pos, claims, **k: dict(workId=wid, kind=kind, label=label, allegiance='FRIENDLY', basis='RECONSTRUCTED',
                                                     position=at(pos), claims=claims, **k)
works = [
    W('upper_depot', 'DEPOT', 'Upper Glacier Depot', 'upper_depot', ['c494', 'c695'], featureId='depot_upper'),
    W('mid_depot', 'DEPOT', 'Mid Glacier Depot', 'mid_depot', ['c143', 'c696'], featureId='depot_mid'),
    W('lower_depot', 'DEPOT', 'Lower Glacier Depot', 'lower_depot', ['c491', 'c514'], featureId='depot_lower'),
    W('s_barrier_depot', 'DEPOT', 'Southern Barrier Depot', 's_barrier_depot', ['c448']),
    W('m_barrier_depot', 'DEPOT', 'Middle Barrier Depot', 'm_barrier_depot', ['c453']),
    W('hooper_depot', 'DEPOT', 'Mount Hooper Depot', 'hooper_depot', ['c456']),
    W('one_ton', 'DEPOT', 'One Ton Depot', 'one_ton', ['c480', 'c255']),
    W('cairn', 'CAIRN', 'Cairn over the tent, 12 November 1912', 'last_camp', ['c529'], unbuilt=True),
]

# ---------------------------------------------------------------------------------------------------------
# Shots
# ---------------------------------------------------------------------------------------------------------
TEMP = lambda v, low=None: {'value': v, 'unit': 'F', **({'low': low} if low is not None else {})}
def food(v): return {'label': 'Food (days)', 'value': v, 'max': 10, 'unit': "days' food", 'low': 3}
def meals(v): return {'label': 'Food (meals)', 'value': v, 'max': 4, 'unit': 'meals', 'low': 1}
def clear(label): return {'label': label, 'clear': True}
def oil(v): return {'label': 'Oil', 'value': v, 'max': 4, 'unit': "days' fuel", 'low': 2}
def miles(v): return {'label': 'To the next depot', 'value': v, 'max': 71, 'unit': 'miles'}
def move(to, frm, **k):
    e = dict(kind='MOVE', force=k.pop('force', PARTY), to=at(to), **k)
    v = via(P[frm], P[to])
    if v: e['via'] = v
    return e
def camp(start=None, end=None, force=PARTY):
    e = dict(kind='CAMP', force=force)
    if start is not None: e['start'] = start
    if end is not None: e['end'] = end
    return e
def fall(name, fate, start=None):
    e = dict(kind='FALL', force=PARTY, name=name, fate=fate)
    if start is not None: e['start'] = start
    return e
def note(where, text, start=None):
    e = dict(kind='NOTE', at=at(where), text=text)
    if start is not None: e['start'] = start
    return e
def frame(center, span): return {'center': at(center), 'spanKm': span}
def shot(when, text, events, claims, **k): return dict(when=when, text=text, events=events, claims=claims, **k)

TRACKNOTE = ('Camps to 1 March are placed from the 1913 Track Chart\'s dated marks (its line traced and fitted to about 5 km), '
             'except where the journal prints a latitude; the track between them is the chart\'s line.') if HAVE_TRACE else \
            'The track is drawn straight between the journal\'s fixes; camps are placed by Scott\'s distances.'

scenes = []
# Gauges start empty in each scene: restate on a scene's first shot only what a claim still holds then.

# 1. The moraine -----------------------------------------------------------------------------------------
scenes.append(dict(title='The moraine', when='8 to 9 February 1912', frame=frame('buckley_camp', 30), shots=[
    shot('8 February',
         'Out of the wind under Mount Buckley, Scott camped and gave the rest of the day to the rocks. '
         'Wilson picked plant impressions out of the coal: leaves in layers, and stems showing their cells.',
         [fall('Wilson', 'INJURED', 0.04), fall('Scott', 'INJURED', 0.08), fall('Evans', 'FROSTBITTEN', 0.12), fall('Oates', 'FROSTBITTEN', 0.16),
          camp(0.2), note('moraine', 'Beacon sandstone, coal seams', 0.4)],
         ['c120', 'c121', 'c122', 'c705', 'c113', 'c097', 'c101', 'c688', 'c690', 'c105', 'c549', 'c181'],
         caveat=('Scott\'s readings: -11° at the start, -5° at lunch, zero at supper; the slopes they came down were crevassed. '
                 'Scott took the plants to come from the coal seams of the cliffs; Arber later reported that every plant specimen came from moraine material, not from rock in place. '
                 'The roster shows what the diaries had recorded before the order: Wilson\'s strained tendon (30 January), Scott\'s fall on his '
                 'shoulder (2 February), Evans\'s fingers (31 January and 5 February) and Oates\'s blackening toes (4 February). ' + TRACKNOTE),
         elements={'temperature': TEMP(-5, -11), 'surface': 'CREVASSED'}, conditions=[]),
    shot('9 February',
         'Next day Wilson unhitched for half an hour over the rocks at the end of Mount Buckley. '
         'They went on about thirteen miles, all feeling very slack.',
         [move('r23', 'buckley_camp', pace='HAUL', end=0.85), camp(0.85)],
         ['c131', 'c132', 'c134'],
         caveat='Scott: lunch +10°, supper +12.5°, "about 13 miles" with the sledge-meter unshipped; the slackness was "partly rise of temperature, partly reaction, no doubt". Camp R. 23 is placed thirteen miles on along the chart\'s line.',
         elements={'temperature': TEMP(12.5, 10)}, frame=frame('r23', 45)),
]))

# 2. The glacier -----------------------------------------------------------------------------------------
scenes.append(dict(title='The glacier', when='10 to 18 February 1912', frame=frame('r26', 120), shots=[
    shot('10 February',
         'On the tenth snow drove into their faces on a northerly wind until they could not steer, and they camped. '
         'Two full days\' food were left, and the depot lay somewhere within two marches.',
         [move('r24', 'r23', end=0.8), camp(0.8)],
         ['rp_bk01', 'c137'],
         caveat='Lunch +12°, supper +10° (Scott). The journal gives no mileage for 10 to 12 February and the chart no mark: those three camps are placed along the chart\'s line between R. 23 and the depot.',
         elements={'temperature': TEMP(12, 10), 'wind': {'fromDeg': 0}}, conditions=['SNOWFALL'], gauges=[food(2)]),
    shot('11 February',
         'The eleventh was the worst day of the trip: they set out under sail, and after lunch were in the worst ice mess Scott had ever been in, twelve hours on the march in all. '
         'That night they made their three remaining pemmican meals into four.',
         [move('r25', 'r24', pace='SAIL', end=0.85), camp(0.85)],
         ['c140', 'c141', 'c443'],
         caveat=('They started with a light S.W. wind, sail set, pulling on ski, in "horrible light"; half an hour after lunch they were in the ice mess, '
                 'and won through at 10 P.M. Scott called the day "greatly owing to our own fault": once they were in pressure, "Then came the fatal decision to steer east." Lunch -6.5°, supper -3.5°.'),
         elements={'temperature': TEMP(-3.5, -6.5), 'wind': {'fromDeg': 225}, 'surface': 'CREVASSED'}, conditions=[],
         gauges=[meals(3)]),
    shot('12 February',
         'In the afternoon they struck uphill into a maze of crevasses. '
         'At nine they camped in the worst place of all, with one meal left in the bag and the depot not found.',
         [move('r26', 'r25', end=0.85), camp(0.85)],
         ['rp_bk02', 'c142', 'c696', 'c697'],
         elements={'surface': 'CREVASSED'}, gauges=[meals(1)],
         advice={'advisorRole': 'WEATHER', 'nodeId': 'bowers_stores', 'said': 'we knew we might have difficulty in picking it up again', 'verdict': 'BORNE_OUT'}),
    shot('13 February',
         'Snow fell in the night, and they lay in their bags until nine, then marched in fog and found the depot flag, and three and a half days\' food. '
         'Bowers and Wilson were both snow-blind.',
         [move('r27', 'r26', start=0.3, end=0.7), camp(0.7), fall('Bowers', 'SNOW_BLIND', 0.8), fall('Wilson', 'SNOW_BLIND', 0.88)],
         ['c143', 'c444'],
         caveat='Scott: Camp R. 27, beside the Cloudmaker, -10°. The depot is drawn at the 1913 chart\'s ring.',
         elements={'temperature': TEMP(-10)}, conditions=['SNOWFALL', 'FOG'], gauges=[food(3.5), clear('Food (meals)')], frame=frame('r27', 25)),
    shot('14 to 15 February',
         'Down the glacier the sail went up over sandy drifts, and Evans showed a huge blister on his foot. '
         'By the fifteenth they were short of food again, and thought the next depot about twenty miles off.',
         [move('r28', 'r27', pace='SAIL', end=0.4), camp(0.4, 0.5), fall('Evans', 'INJURED', 0.25), move('r29', 'r28', start=0.5, end=0.92), camp(0.92)],
         ['rp_bk03', 'c148', 'c149', 'rp_bk04'],
         caveat='14 February: lunch 0°, supper -1°, "sandy snowdrifts similar to those on summit", 6 1/2 miles. 15 February: lunch -10°, supper -4°, 13.5 miles, overcast in the afternoon.',
         elements={'temperature': TEMP(-4, -10), 'surface': 'CRYSTALS'}, conditions=['OVERCAST'], gauges=[miles(20)]),
    shot('16 February',
         'On the sixteenth Evans collapsed, sick and giddy, and could not walk even beside the sledge, so they camped. '
         'Snow hid the land.',
         [move('r30', 'r29', end=0.6), fall('Evans', 'SICK', 0.55), camp(0.6)],
         ['c151', 'rp_bk05'],
         caveat='Wilson\'s diary: after 3 1/4 hours\' march. Scott heads the day 12.5 miles, lunch -6.1°, supper -7°, and "enveloped in a snow sheet" after lunch.',
         elements={'temperature': TEMP(-6.1, -7)}, conditions=['SNOWFALL']),
    shot('17 February',
         'On the seventeenth soft new snow clogged the ski and runners. '
         'When they went back for Evans he was practically unconscious, and he died in the tent that night.',
         [move('evans', 'r30', end=0.45), camp(0.45), fall('Evans', 'DIED', 0.8)],
         ['c445', 'c152', 'c153', 'c104', 'c549'],
         caveat=('Scott gives the hour as 12.30 A.M.; Wilson\'s diary says about 10 P.M. The editor\'s note (1913) calls his dullness of 4 February '
                 'the result of concussion. The place is the cross the 1913 chart letters "Evans".'),
         elements={'surface': 'SOFT'}, conditions=['OVERCAST'], frame=frame('evans', 30),
         advice={'advisorRole': 'INTEL', 'nodeId': 'wilson_men', 'said': 'He is going steadily downhill', 'verdict': 'BORNE_OUT'}),
    shot('18 February',
         'After the horrible night they went down to the Lower Glacier Depot, slept five hours, and came on to Shambles Camp.',
         [move('lower_depot', 'evans', end=0.35), camp(0.35, 0.55), move('shambles', 'lower_depot', start=0.55, end=0.9), camp(0.9)],
         ['c514'],
         caveat='Scott, at R. 32: -5.5°. The depot is drawn at the 1913 chart\'s ring.',
         elements={'temperature': TEMP(-5.5)}, conditions=[], frame=frame('lower_depot', 30)),
]))

# 3. The Barrier -----------------------------------------------------------------------------------------
scenes.append(dict(title='The Barrier', when='19 February to 9 March 1912', frame=frame('r43', 330), shots=[
    shot('19 February',
         'On the Barrier the snow lay soft and loose: like pulling over desert sand, Scott wrote, not the least glide in the world. '
         'They struggled out 4.6 miles.',
         [move('r33', 'shambles', pace='HAUL', end=0.85), camp(0.85)],
         ['c446'],
         elements={'temperature': TEMP(-16, -17), 'surface': 'CRYSTALS'}, conditions=[], frame=frame('r33', 40)),
    shot('20 to 23 February',
         'Eight and a half miles were won with great difficulty: "we can\'t go on like this". '
         'Then a south-east wind raised a surface drift and they lost the track, until Bowers found an old cairn.',
         [move('r34', 'r33', end=0.22), camp(0.22, 0.25), move('r35', 'r34', start=0.25, end=0.47), camp(0.47, 0.5),
          move('r36', 'r35', start=0.5, end=0.72), camp(0.72, 0.75), move('r37', 'r36', start=0.75, end=0.97), camp(0.97)],
         ['c187', 'c189', 'c190'],
         caveat='Scott: 8 1/2 miles on the 21st; on the 23rd, 8.2 miles in 7 hours, camping 2 1/2 miles from the depot.',
         elements={'wind': {'fromDeg': 135}}, conditions=['DRIFT'], gauges=[miles(2.5)], frame=frame('r36', 90)),
    shot('24 February',
         'At the Southern Barrier Depot the stores were in order, except for a shortage of oil. '
         'They went on with ten days\' food, Wilson snow-blind.',
         [move('s_barrier_depot', 'r37', end=0.35), camp(0.35, 0.45), fall('Wilson', 'SNOW_BLIND', 0.5),
          move('r38', 's_barrier_depot', start=0.45, end=0.9), camp(0.9)],
         ['c448', 'c580'],
         caveat=('Scott\'s entry says only "the depot"; the name is the book\'s. He records the oil short at each depot without giving a cause; Cherry-Garrard wrote afterwards that some of the oil had evaporated. '
                 'Scott: "shall have to be very saving with fuel".'),
         gauges=[food(10)], frame=frame('s_barrier_depot', 40)),
    shot('25 to 28 February',
         'Nine hours\' marching gave eleven and a half miles, but fuel was woefully short. '
         'On the twenty-seventh it was thirty-three below at rising: thirty-one miles to go, three days\' fuel at a pinch, six days\' food.',
         [move('r40', 'r38', end=0.45), camp(0.45, 0.5), move('r42', 'r40', start=0.5, end=0.95), camp(0.95)],
         ['c195', 'c449', 'c197'],
         caveat='27 February: -33° on rising after a minimum of -37°, and -32° at camp R. 41, absolutely calm. They talked of meeting the dogs.',
         elements={'temperature': TEMP(-33, -37)}, conditions=[], gauges=[food(6), oil(3), miles(31)], frame=frame('r41', 90)),
    shot('29 February to 1 March',
         'A north-west wind, force four, at thirty below. On the first of March they reached the Middle Barrier Depot.',
         [move('r43', 'r42', end=0.45), camp(0.45, 0.5), move('m_barrier_depot', 'r43', start=0.5, end=0.92), camp(0.92)],
         ['c451', 'c453', 'c517'],
         caveat='29 February: minimum -37.5°, and -30° with the north-west wind when they got up; from that day\'s camp the depot was "exactly 13 miles".',
         elements={'temperature': TEMP(-30, -37.5), 'wind': {'fromDeg': 315, 'force': 4}}, gauges=[miles(13)], frame=frame('r43', 50)),
    shot('2 March',
         'There the oil was short again: it could scarcely carry them the seventy-one miles to Mount Hooper. '
         'And Oates showed his feet, the toes very bad indeed.',
         [fall('Oates', 'FROSTBITTEN', 0.3), move('r45', 'm_barrier_depot', start=0.4, end=0.9), camp(0.9)],
         ['c453', 'c203', 'c454'],
         caveat='The camp is placed "close on 10 miles" on from the depot.',
         gauges=[miles(71)], frame=frame('m_barrier_depot', 40),
         advice={'advisorRole': 'INTEL', 'nodeId': 'wilson_men', 'said': 'Captain Oates is feeling the cold and fatigue more than most of us', 'verdict': 'BORNE_OUT'}),
    shot('3 to 4 March',
         'Woolly crystals and sandy frostrime coated the snow, and the runners would not glide. '
         'They had a week\'s food but only three or four days\' fuel.',
         [move('r47', 'r45', pace='HAUL', end=0.9), camp(0.9)],
         ['c454', 'c455'],
         caveat='3 March: 4 1/2 miles in 4 1/4 hours; 4 March: 3 1/2 miles in 4 1/2 hours, "the temperature is on the -20°", about 42 miles from the next depot (the camp is placed by that distance).',
         elements={'temperature': TEMP(-20), 'surface': 'CRYSTALS'}, gauges=[food(7), oil(3), miles(42)], frame=frame('r47', 60)),
    shot('4 March',
         'Meanwhile, on the fourth, Cherry-Garrard and Dimitri reached One Ton Depot with the dog teams. '
         'A blizzard came on there, and on four of the six days they waited, Cherry-Garrard wrote, the weather made travelling south impossible, or hopeless for seeing another party.',
         [dict(kind='ENTER', force='dogs', **{'from': at('hut_point')}, to=at('one_ton_dogs'), end=0.4), camp(0.42, force='dogs')],
         ['c575', 'c251', 'c255', 'c618'],
         caveat=('Cherry-Garrard says they arrived on the night of 3 March, into a strongish wind at -24°, Atkinson\'s report the morning of the 4th. The blizzard was at One Ton: '
                 'Scott\'s journal does not record one with the polar party in those days. Scott\'s injunction, as Atkinson gave it, '
                 'was that the dogs were not to be risked; Scott\'s original dog orders, which Turney (2017) quotes from Wilson\'s sketchbook, asked for the party to be met about 1 March in 82° or 82° 30\', carrying "1 XS ration".'),
         elements={'temperature': TEMP(-24)}, conditions=[], frame=frame('one_ton', 40)),
    shot('5 to 9 March',
         'Oates could no longer pull, and sat on the sledge while the others searched for the track. '
         'On the ninth they reached Mount Hooper: cold comfort, a shortage all round, and no sign of the dogs.',
         [fall('Oates', 'INJURED', 0.2), move('r50', 'r47', end=0.55), camp(0.55, 0.6), move('hooper_depot', 'r50', start=0.6, end=0.92), camp(0.92)],
         ['c209', 'c210', 'c456'],
         caveat='On 7 March Scott put them 16 miles from the depot and wrote "We hope against hope that the dogs have been to Mt. Hooper".',
         conditions=[], gauges=[miles(0)], frame=frame('r50', 70)),
]))

# 4. The last marches ------------------------------------------------------------------------------------
scenes.append(dict(title='The last marches', when='10 to 29 March 1912', frame=frame('r53', 140), shots=[
    shot('10 March',
         'On the tenth a west-north-west wind rose as they broke camp, and after half an hour they had to camp again. '
         'That morning Oates asked Wilson if he had a chance, and Wilson had to say he did not know. At One Ton, the dogs turned for home.',
         [move('r52', 'hooper_depot', end=0.25), camp(0.25), dict(kind='LEAVE', force='dogs', to=at('hut_point'), start=0.6)],
         ['c457', 'c213', 'c255'],
         caveat=('Atkinson\'s report: on 10 March the dog party depoted two weeks\' provisions for the polar party at One Ton and started back, '
                 'under Scott\'s orders that the dogs were not to be risked. R. 52 is placed half an hour\'s march beyond the depot.'),
         elements={'wind': {'fromDeg': 292.5}}, conditions=['BLIZZARD'], frame=frame('mid_10mar', 150)),
    shot('11 March',
         'On the eleventh Scott all but ordered Wilson to hand over the means of ending their troubles: thirty opium tabloids each. '
         'With seven days\' food and about fifty-five miles to One Ton, Scott reckoned them thirteen miles short.',
         [move('r53', 'r52', pace='HAUL', end=0.85), camp(0.85)],
         ['c218', 'c459'],
         caveat='From here camps are placed by Scott\'s running distances to One Ton (79° 29\' S), measured back along the line.',
         conditions=[], gauges=[food(7), miles(55)], frame=frame('r53', 50)),
    shot('12 to 14 March',
         'Oates\'s hands were now as useless as his feet. '
         'A northerly wind at thirty-seven below held them in camp until two; on the fourteenth it was forty-three below at midday.',
         [fall('Oates', 'FROSTBITTEN', 0.15), move('r54', 'r53', end=0.45), camp(0.45, 0.6), move('r55', 'r54', start=0.6, end=0.92), camp(0.92)],
         ['c221', 'c460', 'c223'],
         caveat='12 March: "We shall be 47 miles from the depot." 13 March: 5 1/4 miles after two. 14 March: "the wind strong". The wind shown is the 13th\'s northerly.',
         elements={'temperature': TEMP(-37, -43), 'wind': {'fromDeg': 0}}, conditions=[], gauges=[miles(47)], frame=frame('r54', 40)),
    shot('15 or 16 March',
         'Oates slept hoping not to wake. '
         'In the morning, in a blizzard, he said, "I am just going outside and may be some time", and he was not seen again.',
         [move('pony14', 'r55', end=0.35), camp(0.35), fall('Oates', 'DIED', 0.75)],
         ['c225', 'c461', 'c267', 'c565'],
         caveat=('Scott headed the entry that tells it "March 16 or 17" and wrote that he had lost track of dates; it puts Oates\'s going out on the morning of "yesterday", so the 15th or 16th by that heading, a day they had to lay up for the blizzard. '
                 'The camp, No. 14 pony camp, is placed 26 miles from One Ton, at the old pony walls where the search party found Oates\'s sleeping-bag. Atkinson searched for his body and found none: snow had covered it.'),
         conditions=['BLIZZARD'], frame=frame('pony14', 25)),
    shot('16 or 17 March',
         'At that camp they left the theodolite, a camera and Oates\'s sleeping-bags. '
         'The diaries and the geological specimens, carried at Wilson\'s special request, stayed on the sledge.',
         [note('pony14', 'Theodolite, camera, Oates\'s bags left')],
         ['c159'], conditions=['BLIZZARD'], frame=frame('pony14', 15)),
    shot('18 to 19 March',
         'Scott\'s right foot went, nearly all the toes. '
         'On the nineteenth they were fifteen and a half miles from the depot, with two days\' food and barely a day\'s fuel. They camped that night within eleven miles.',
         [fall('Scott', 'FROSTBITTEN', 0.15), move('r59', 'pony14', end=0.5), camp(0.5, 0.55), move('last_camp', 'r59', start=0.55, end=0.92), camp(0.92)],
         ['c231', 'c462', 'c463', 'c164', 'c549'],
         caveat=('On the 18th Scott gives the wind N.W., force 4, -35° the day before, when they had to stop marching; on the 19th, wind "from N. to N.W." and -40°. '
                 'The entry the book heads "March 11" is the 21st, as Cherry-Garrard prints it. The Last Camp (R. 60) is placed eleven miles from One Ton along the line; the 1913 chart draws its tent only six minutes of latitude south of One Ton.'),
         elements={'temperature': TEMP(-40), 'wind': {'fromDeg': 337.5}}, conditions=[], gauges=[food(2), oil(1), miles(11)], frame=frame('r59', 40)),
    shot('20 to 29 March',
         'From the twenty-first a gale blew from the west-south-west and south-west, and Wilson and Bowers could not start for the depot. '
         'The fuel was gone, and Scott\'s last entry is dated the twenty-ninth.',
         [camp()],
         ['c463', 'c235', 'c464', 'c473'],
         caveat=('On the 20th, Scott wrote, they had fuel for two cups of tea apiece and bare food for two days; on the 22nd and 23rd, no fuel and "only one or two of food left". '
                 'Wind "W.S.W. and S.W.". Simpson argued that the cold was abnormal for the Barrier; Cherry-Garrard came to believe it was normal.'),
         elements={'wind': {'fromDeg': 236}}, conditions=['BLIZZARD'], gauges=[oil(0), clear('Food (days)'), miles(11)], frame=frame('last_camp', 12)),
]))

# 5. November --------------------------------------------------------------------------------------------
scenes.append(dict(title='November', when='30 October to 12 November 1912', frame=frame('last_camp', 12), shots=[
    shot('30 October to 11 November',
         'In the spring a search party came south: seven mules and eight men, and two dog teams. '
         'Eleven miles due south of One Ton they found the tent, partly snowed up and looking like a cairn.',
         [dict(kind='ENTER', force='mules', **{'from': at('hut_point')}, via=[at('one_ton')], to=at('search_mules')),
          dict(kind='ENTER', force='search_dogs', **{'from': at('hut_point')}, via=[at('one_ton')], to=at('search_dogs'), start=0.1)],
         ['rp_bk06', 'c164', 'c554'],
         caveat='Atkinson: the mules left Hut Point on the evening of 30 October, the dogs on 1 November; the tent was found on the night of 11 to 12 November.',
         frame=frame('one_ton', 260)),
    shot('12 November',
         'Inside were the bodies of Scott, Wilson and Bowers. '
         'The search party left them where they lay, covered by the tent, and built a cairn over them.',
         [fall('Scott', 'DIED', 0.1), fall('Wilson', 'DIED', 0.15), fall('Bowers', 'DIED', 0.2), dict(kind='DIG', work='cairn', start=0.5)],
         ['c554', 'c529', 'c464'],
         caveat='Nobody knows the day they died: Scott\'s last entry is dated 29 March.',
         frame=frame('last_camp', 7)),
    shot('12 November',
         'On the sledge were the rocks from the Beardmore moraines, thirty-five pounds of them. '
         'At Wilson\'s request the party had kept them to the end.',
         [note('last_camp', '35 lb of specimens on the sledge')],
         ['c162', 'c163', 'c557', 'c166'],
         caveat=('Atkinson\'s report gives 35 lb, and says they knew the specimens were so much weight added to what they had to pull; '
                 'Cherry-Garrard gives "thirty pounds", and argued that the friction of the snow on the runners mattered, not the dead weight.'),
         tally=[{'label': 'Specimens on the sledge', 'value': '35 lb', 'allegiance': 'FRIENDLY'}], frame=frame('last_camp', 7)),
    shot('1914',
         'In 1914 Seward named a new variety of Glossopteris from the Buckley rocks for Wilson. '
         'Their occurrence three hundred miles from the Pole was, he wrote, a fact of the greatest interest.',
         [note('mt_buckley', 'Glossopteris indica var. Wilsoni')],
         ['c633', 'c177', 'c179', 'c181'],
         caveat=('Chaloner and Kenrick (2015): the party was apparently unaware of the leaves\' identity or significance. Arber reported that the plant '
                 'specimens came from the moraine, not from the rock in place.'),
         frame=frame('buckley_camp', 30),
         advice={'advisorRole': 'INTEL', 'nodeId': 'wilson_rocks', 'said': 'it would be better to get leaves', 'verdict': 'BORNE_OUT'}),
]))

ground_line = [at('buckley_camp')] + via(P['buckley_camp'], P['last_camp']) + [at('last_camp')]
replay = dict(
    title='The rocks of Mount Buckley',
    otherwise=dict(text=('The order Scott gave under Mount Buckley was to camp and spend the rest of the day geologising. '
                         'The rocks gathered there went on with the sledge, to the last camp. '
                         'This telling follows that order because the record is of it; what the others would have brought is not known.'),
                   claims=['c120', 'c162']),
    forces=forces, works=works,
    ground=dict(note=('The return line is the 1913 Track Chart of Main Southern Journey\'s own, traced and georeferenced to about 5 km; '
                      'camps and depots are placed as each shot\'s references say.') if HAVE_TRACE else
                     'The return line is drawn straight between the journal\'s fixes.',
                claims=['c549'],
                marks=[dict(shape='LINE', points=ground_line, label='Return track, 1913 Track Chart', allegiance='NEUTRAL')]),
    scenes=scenes,
    result=dict(text='Scott, Wilson and Bowers died eleven miles short of One Ton Depot, with the Buckley rocks on their sledge.',
                claims=['c164', 'c554', 'c162']),
)

def cited(o, acc):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == 'claims': acc.update(v)
            else: cited(v, acc)
    elif isinstance(o, list):
        for v in o: cited(v, acc)
    return acc

out = dict(briefingId=BID,
           places={k: {'lat': v[0], 'lon': v[1], 'label': FROM[k][0], 'from': FROM[k][1]} for k, v in P.items()},
           replay=replay)

if __name__ == '__main__':
    args = sys.argv[1:]
    shots = [s for sc in scenes for s in sc['shots']]
    words = sum(len(re.findall(r"[A-Za-z0-9'.-]+", s['text'])) for s in shots)
    claims = cited(replay, set())
    dossier = json.load(open(os.path.join(HERE, 'dossier.json')))
    by = {c['claimId']: c for c in dossier['claims']}
    missing = sorted(c for c in claims if c not in by)
    needs = sorted(c for c in claims if c in by and by[c]['status'] == 'SOURCED' and by[c]['risk'] == 'HIGH')
    cut = sorted(c for c in claims if c in by and by[c]['status'] == 'CUT')
    if '--needs' in args:
        print(json.dumps(needs)); sys.exit()
    name = 'replay.draft.json' if '--draft' in args else 'replay.json'
    json.dump(out, open(os.path.join(HERE, name), 'w'), indent=1, ensure_ascii=False)
    print(f'{name}: {len(scenes)} scenes, {len(shots)} shots, {words} words, {len(claims)} claims '
          f'({len(needs)} HIGH still SOURCED), trace {"used" if HAVE_TRACE else "absent: straight legs"}')
    if missing: print('NOT IN DOSSIER:', missing)
    if cut: print('CUT:', cut)
