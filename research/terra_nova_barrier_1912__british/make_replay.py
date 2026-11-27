#!/usr/bin/env python3
"""Writes the replay of terra_nova_barrier_1912__british: Scott's order on the morning of 11 March 1912, on the Barrier
north of the Mount Hooper depot (urge Oates to march as long as he can, go on together, and have Wilson hand each man
the means of ending his troubles), played out to the last camp and the finding of the tent on 12 November 1912.

  python3 research/terra_nova_barrier_1912__british/make_replay.py --draft   # writes replay.draft.json only
  python3 research/terra_nova_barrier_1912__british/make_replay.py           # writes replay.json (then npm run stage)
  python3 research/terra_nova_barrier_1912__british/make_replay.py --needs   # lists cited claims not yet usable

Edit this file, never replay.json. Places are written "@key" and resolved by the stage script.

The days from 11 March on are the last two acts of the Buckley replay
(research/terra_nova_buckley_1912__british/make_replay.py), told here day by day from the same claims and figures,
with the help that was on the Barrier (the dogs at One Ton, Atkinson and Keohane) as scenes of their own.

THE TRACK, as in the Buckley generator. The line is the 1913 Track Chart's return line
(research/terra_nova_1912__common/route/track-chart-trace.json), carried on to One Ton at the journal's 79° 29'. The
Mount Hooper depot is the chart's depot ring; R. 52 is half an hour's march beyond it. From R. 53 every camp is placed
by Scott's running distance to One Ton, measured back along the line; camps with no distance are placed between their
neighbours and their shots say so. Hut Point is the SCAR position; Corner Camp is the chart's depot ring.
"""
import json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
BID = 'terra_nova_barrier_1912__british'
TRACE = os.path.join(ROOT, 'research/terra_nova_1912__common/route/track-chart-trace.json')

# ---------------------------------------------------------------------------------------------------------
# The line of march (lat, lon), from the south northward. Longitudes east, 0 to 360.
# ---------------------------------------------------------------------------------------------------------
ONE_TON_LAT = -(79 + 29 / 60)          # c480: "Lat. 79° 29'. Depot."
FIXES = [  # used when the trace is absent
    (-81.5833, 170.82),    # Middle Barrier Depot, Camp 22 81° 35'
    (-80.5833, 169.67),    # Mount Hooper, Camp 17 80° 35' (derived)
    (ONE_TON_LAT, 169.67),
]
FALLBACK_RINGS = {'15 Mt Hooper': -80.5833, 'Nov. 1st Corner Camp': -78.0333}

HAVE_TRACE = os.path.exists(TRACE)
if HAVE_TRACE:
    T = json.load(open(TRACE))
    LINE = [(lat, lon) for lon, lat in T['return'] if lat <= -79.0]
    if LINE[-1][0] < ONE_TON_LAT:   # the chart's return line stops at its Tent: carry it on to One Ton
        out = [(lat, lon) for lon, lat in T['outward']]
        lon = None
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
    for a, b in zip(LINE, LINE[1:]):
        if min(a[0], b[0]) <= lat <= max(a[0], b[0]) and a[0] != b[0]:
            f = (lat - a[0]) / (b[0] - a[0]); return a[1] + f * (b[1] - a[1])
    raise ValueError(f'latitude {lat} is off the line')

def on_line(lat):
    return (round(lat, 4), round(lon_at(lat), 4))

def ring(label):
    """A depot ring the 1913 chart prints on the outward line."""
    if not HAVE_TRACE:
        lat = FALLBACK_RINGS[label]
        return (lat, 169.0) if 'Corner' in label else on_line(lat)
    m = [m for m in T['marks'] if m['side'] == 'out' and m['label'] == label][0]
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

def along(a, b):
    if b[0] > a[0]: pts = [p for p in LINE if a[0] < p[0] < b[0]]
    else: pts = [p for p in LINE if b[0] < p[0] < a[0]][::-1]
    chain = [a] + pts + [b]
    return sum(nm(x, y) for x, y in zip(chain, chain[1:]))

def between(a, b, f):
    """A point a share f of the way from a to b, measured along the line."""
    return walk(a, f * along(a, b), north=b[0] > a[0])

def via(a, b):
    """The chart's line between two places, as `via` points (a little clear of each end)."""
    lo, hi = sorted((a[0], b[0]))
    pts = [p for p in LINE if lo + 0.004 < p[0] < hi - 0.004]
    if b[0] < a[0]: pts = pts[::-1]
    return [{'lat': p[0], 'lon': p[1]} for p in pts]

def offset(pt, dlat, dlon): return (round(pt[0] + dlat, 4), round(pt[1] + dlon, 4))

# ---------------------------------------------------------------------------------------------------------
# Places
# ---------------------------------------------------------------------------------------------------------
P = {}
FROM = {}
def place(key, pt, label, frm):
    P[key] = pt; FROM[key] = (label, frm)

place('hooper_depot', ring('15 Mt Hooper'), 'Mount Hooper Depot', '1913 Track Chart depot ring (as in the Buckley replay)')
place('one_ton', on_line(ONE_TON_LAT), 'One Ton Depot', 'JOURNAL_FIX: "Lat. 79° 29\'. Depot." (c480), on the line')
place('r52', walk(P['hooper_depot'], 1, True), 'Camp R. 52 (blizzard camp)', 'placed: half an hour\'s march beyond the depot (c457)')
place('lunch11', walk(P['r52'], 3.1, True), 'Lunch, 11 March', 'placed: "3.1 miles for the forenoon" (c458) along the line from R. 52')
place('r53', walk(P['one_ton'], 55, False), 'Camp R. 53', 'placed: "about 55 miles from One Ton Camp" (c219)')
place('r54', walk(P['one_ton'], 47, False), 'Camp R. 54', 'placed: "47 miles from the depot" (c221)')
place('r55', walk(P['one_ton'], 47 - 5.25, False), 'Camp of 13 March', 'placed: 5 1/4 miles beyond R. 54 (c460)')
place('pony14', walk(P['one_ton'], 26, False), 'No. 14 pony camp', 'placed: the old pony walls 26 miles from One Ton where Oates\'s bag was found (c267); "two pony marches from One Ton" (c229)')
place('r56', between(P['r55'], P['pony14'], 0.5), 'Camp of 14 March', 'PLACED: no mileage in the journal; halfway between the camp of 13 March and No. 14 pony camp')
place('r59', walk(P['one_ton'], 21, False), 'Lunch, 18 March', 'placed: "21 miles from the depot" (c231)')
place('lunch19', walk(P['one_ton'], 15.5, False), 'Lunch, 19 March', 'placed: "15 1/2 miles from the depot" (c233)')
place('last_camp', walk(P['one_ton'], 11, False), 'The Last Camp (R. 60)', 'placed: "within 11 miles of depot" (c234); the tent "eleven miles due south of One Ton" (c164)')
place('one_ton_dogs', offset(P['one_ton'], 0.004, 0.03), 'Dog camp at One Ton', 'beside the depot (c575)')
place('mid_10mar', between(P['hooper_depot'], P['one_ton'], 0.5), 'Between Mount Hooper and One Ton', 'framing point only, halfway along the line')
place('hut_point', (-77.8463, 166.6387), 'Hut Point', 'SCAR NZL 113599 (common gazetteer.md)')
place('corner_camp', ring('Nov. 1st Corner Camp'), 'Corner Camp', '1913 Track Chart depot ring (SCAR NZL 113051 gives -78.0333, 169.0 to one degree)')
place('mid_north', (round((P['hut_point'][0] + P['one_ton'][0]) / 2, 4), round((P['hut_point'][1] + P['one_ton'][1]) / 2, 4)),
      'Between Hut Point and One Ton', 'framing point only')
place('mid_atk', (round((P['hut_point'][0] + P['last_camp'][0]) / 2, 4), round((P['hut_point'][1] + P['last_camp'][1]) / 2, 4)),
      'Between Hut Point and the last camp', 'framing point only')
place('search_mules', offset(P['last_camp'], 0.012, -0.08), 'Search party at the tent', 'beside the tent (c164)')
place('search_dogs', offset(P['last_camp'], 0.014, 0.08), 'Dog teams at the tent', 'beside the tent (c164)')
place('pony_walls_mules', offset(P['pony14'], 0.01, -0.08), 'Search party at the old pony walls', 'beside the pony walls (c267)')
place('pony_walls_dogs', offset(P['pony14'], 0.012, 0.08), 'Dog teams at the old pony walls', 'beside the pony walls (c267)')

def at(k): return '@' + k

# ---------------------------------------------------------------------------------------------------------
# Forces and works
# ---------------------------------------------------------------------------------------------------------
PARTY = 'party'
MEMBERS = ['Scott', 'Wilson', 'Bowers', 'Oates']   # Edgar Evans died on 17 February (c153), before the order
forces = [
    dict(forceId=PARTY, label="Scott's party", allegiance='FRIENDLY', kind='SLEDGE_PARTY', strength=4, counted='men',
         members=MEMBERS, position=at('r52'), featureId='camp_blizzard', claims=['c153', 'c217', 'c554']),
    dict(forceId='dogs', label='Cherry-Garrard and Dimitri', allegiance='FRIENDLY', kind='DOG_TEAM', counted='teams',
         position=at('one_ton_dogs'), claims=['c575', 'c255']),
    dict(forceId='atk', label='Atkinson and Keohane', allegiance='FRIENDLY', kind='SLEDGE_PARTY', strength=2, counted='men',
         members=['Atkinson', 'Keohane'], claims=['c585']),
    dict(forceId='mules', label="Wright's mule party", allegiance='FRIENDLY', kind='PONIES', strength=7, counted='mules',
         claims=['c931']),
    dict(forceId='search_dogs', label="Atkinson's dog teams", allegiance='FRIENDLY', kind='DOG_TEAM', strength=2, counted='teams',
         claims=['c931']),
]
W = lambda wid, kind, label, pos, claims, **k: dict(workId=wid, kind=kind, label=label, allegiance='FRIENDLY', basis='RECONSTRUCTED',
                                                     position=at(pos), claims=claims, **k)
works = [
    W('hooper_depot', 'DEPOT', 'Mount Hooper Depot', 'hooper_depot', ['c456'], featureId='depot_hooper'),
    W('one_ton', 'DEPOT', 'One Ton Depot', 'one_ton', ['c480', 'c255'], featureId='depot_one_ton'),
    W('corner_depot', 'DEPOT', 'Atkinson\'s depot near Corner Camp, 30 March', 'corner_camp', ['c586'], unbuilt=True),
    W('cairn', 'CAIRN', 'Cairn over the tent, 12 November 1912', 'last_camp', ['c529'], unbuilt=True),
]

# ---------------------------------------------------------------------------------------------------------
# Shots
# ---------------------------------------------------------------------------------------------------------
TEMP = lambda v, low=None: {'value': v, 'unit': 'F', **({'low': low} if low is not None else {})}
def food(v): return {'label': 'Food (days)', 'value': v, 'max': 7, 'unit': "days' food", 'low': 3}
def meals(v): return {'label': 'Food (meals)', 'value': v, 'max': 4, 'unit': 'meals', 'low': 1}
def clear(label): return {'label': label, 'clear': True}
def oil(v): return {'label': 'Oil', 'value': v, 'max': 4, 'unit': "days' fuel", 'low': 2}
def miles(v): return {'label': 'To the next depot', 'value': v, 'max': 55, 'unit': 'miles'}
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

TRACKNOTE = ('Camps are placed by Scott\'s running distances to One Ton (79° 29\' S), measured back along the 1913 Track Chart\'s '
             'line (traced and fitted to about 5 km); the track between them is a reconstruction.') if HAVE_TRACE else \
            'The track is drawn straight between the journal\'s fixes; camps are placed by Scott\'s distances.'
WSW_SW = 236.25   # "W.S.W. and S.W." (c237): midway between 247.5 and 225

scenes = []
# Gauges start empty in each scene: restate on a scene's first shot only what a claim still holds then.

# 1. One Ton, the day before -----------------------------------------------------------------------------
scenes.append(dict(title='The day before', when='10 March 1912', frame=frame('mid_10mar', 160), shots=[
    shot('10 March',
         'The day before the order, the dogs were at One Ton Depot. '
         'That morning Cherry-Garrard and Dimitri left two weeks\' provisions there for the polar party, and started back for Hut Point.',
         [camp(0.0), camp(0.0, 0.3, force='dogs'), dict(kind='LEAVE', force='dogs', to=at('hut_point'), start=0.35)],
         ['c255', 'c251', 'c575', 'c618', 'c571', 'c457'],
         caveat=('Atkinson\'s report has the dogs reach One Ton on the morning of 4 March; Cherry-Garrard, on the night of the 3rd. '
                 'Cherry-Garrard says that on four of his six days there the weather made travelling south impossible, or the chance of seeing '
                 'another party nil, and that he decided to remain at the depot. Atkinson writes that Scott had given strict injunctions that the '
                 'dogs should not be risked in any way, and that the dogs were meant merely to hasten the party\'s return, by no means as a relief; '
                 'Turney (2017) quotes orders in Wilson\'s sketchbook to try to meet the party about 1 March in 82° or 82° 30\'. '
                 'That day the polar party, beyond Mount Hooper, broke camp into a W.N.W. wind '
                 'and had to camp again in it: that is where the order was given.'),
         conditions=[]),
]))

# 2. Seven days' food -------------------------------------------------------------------------------------
scenes.append(dict(title='Seven days\' food', when='11 to 14 March 1912', frame=frame('r53', 50), shots=[
    shot('11 March',
         'After breakfast they discussed Oates\'s case; he practically asked for advice, and nothing could be said but to urge him to march as long as he could. '
         'Scott practically ordered Wilson to hand over the means of ending their troubles: thirty opium tabloids apiece, and a tube of morphine left to Wilson.',
         [fall('Oates', 'FROSTBITTEN', 0.04), camp(0.1), note('r52', '30 opium tabloids apiece', 0.5)],
         ['c217', 'c218', 'c914', 'c203', 'c209', 'c153'],
         caveat=('Scott: "Wilson had no choice between doing so and our ransacking the medicine case." The roster shows what the diaries had recorded '
                 'before the order: Oates\'s toes very bad on 2 March, "evidently bitten by the late temperatures", as Scott judged; on 6 March he was unable to pull. Edgar Evans had died on the night of 17 February, '
                 'so the party is four. ' + TRACKNOTE),
         conditions=['OVERCAST'], frame=frame('r52', 25)),
    shot('11 March',
         'Under a sky so overcast that they lost the tracks, they dragged 3.1 miles by lunch. '
         'Scott did the sum: seven days\' food, and about fifty-five miles from One Ton that night; six times seven is forty-two, thirteen miles short, even if things got no worse.',
         [move('lunch11', 'r52', pace='HAUL', end=0.4), camp(0.4, 0.5), move('r53', 'lunch11', pace='HAUL', start=0.5, end=0.9), camp(0.9)],
         ['c458', 'c219', 'c221'],
         caveat=('Scott: "terribly heavy dragging", and "6 miles is about the limit of our endurance now, if we get no help from wind or surfaces". '
                 'The next day\'s entry gives 6.9 miles for the day. The lunch halt is placed 3.1 miles on from R. 52, and R. 53 fifty-five miles from One Ton.'),
         conditions=['OVERCAST'], gauges=[food(7), miles(55)]),
    shot('12 March',
         'They had made 6.9 miles, under the average they needed, and Oates was not pulling much: now his hands as well as his feet were pretty well useless. '
         'That night, Scott reckoned, they would be forty-seven miles from the depot: "I doubt if we can possibly do it."',
         [fall('Oates', 'INJURED', 0.15), move('r54', 'r53', pace='HAUL', end=0.88), camp(0.88)],
         ['c221'],
         caveat=('Scott does not say what had disabled Oates\'s hands. He gives no reading for the 12th but "the cold intense"; '
                 'R. 54 is placed forty-seven miles from One Ton.'),
         conditions=[], gauges=[clear('Food (days)'), miles(47)], frame=frame('r54', 40),
         advice={'advisorRole': 'INTEL', 'nodeId': 'wilson_oates', 'said': 'On the seventh one of his feet was very bad, and yesterday it was worse.', 'verdict': 'BORNE_OUT'}),
    shot('13 March',
         'They woke to a strong northerly wind at thirty-seven below, and stayed in camp until two. '
         'Then they did five and a quarter miles.',
         [camp(0.0, 0.55), move('r55', 'r54', pace='HAUL', start=0.55, end=0.92), camp(0.92)],
         ['c460'],
         caveat='Scott\'s entry of the 14th tells the 13th: "temp. -37°", R. 54 until 2, then 5 1/4 miles.',
         elements={'temperature': TEMP(-37), 'wind': {'fromDeg': 0}}, conditions=[], gauges=[clear('To the next depot')], frame=frame('r55', 40)),
    shot('14 March',
         'In the morning they set the sail to a southerly breeze, until the wind went round to the west and blew through their wind clothes and into their mitts. '
         'By midday it was forty-three below: "Must fight it out to the last biscuit, but can\'t reduce rations."',
         [move('r56', 'r55', pace='SAIL', end=0.9), camp(0.9)],
         ['c670', 'c223'],
         caveat=('Scott gives the shift as "W. by S. or W.S.W.", and at midday "the wind strong". He gives no mileage for the day: '
                 'the camp is placed halfway between the camp of the 13th and No. 14 pony camp.'),
         elements={'temperature': TEMP(-43), 'wind': {'fromDeg': 247.5}}, conditions=[], frame=frame('r56', 40)),
]))

# 3. Oates ------------------------------------------------------------------------------------------------
scenes.append(dict(title='Oates', when='14 to 17 March 1912', frame=frame('pony14', 30), shots=[
    shot('14 or 15 March',
         'At lunch Oates said he could not go on, and proposed that they leave him in his sleeping-bag. '
         'That they could not do, and they induced him to come on for the afternoon march.',
         [camp(0.0, 0.4), move('pony14', 'r56', pace='HAUL', start=0.4, end=0.9), camp(0.9)],
         ['c224'],
         caveat=('Scott\'s entry headed "March 16 or 17" dates the lunch "the day before yesterday". The camp of that night is drawn at No. 14 pony camp, '
                 'where his next entry was written; whether they moved in between is not recorded.')),
    shot('15 or 16 March',
         'Oates slept through the night hoping not to wake; but he woke in the morning, and it was blowing a blizzard. '
         'He said, "I am just going outside and may be some time." He went out into the blizzard, and they did not see him again.',
         [camp(0.0), fall('Oates', 'DIED', 0.75)],
         ['c225', 'c461', 'c664', 'c267'],
         caveat=('Scott headed the entry that tells it "March 16 or 17" and wrote that he had lost track of dates; it puts Oates\'s going out on the morning '
                 'of "yesterday", the day after the lunch at which he asked to be left, so the 15th or 16th by that heading. That day, it says, they had to lay up for the blizzard. Where Oates died is not known: the search party\'s note put it about 18 miles '
                 'south of the last tent, and his sleeping-bag was found on the old pony walls 26 miles from One Ton. The cross is drawn at the camp.'),
         conditions=['BLIZZARD'], frame=frame('pony14', 20)),
    shot('16 or 17 March',
         '"We knew that poor Oates was walking to his death," Scott wrote, "but though we tried to dissuade him, we knew it was the act of a brave man and an English gentleman."',
         [camp(0.0)],
         ['c932'],
         conditions=[], frame=frame('pony14', 15)),
    shot('16 or 17 March',
         'At that camp they left the theodolite, a camera and Oates\'s sleeping-bags. '
         'The diaries, and the geological specimens carried at Wilson\'s special request, stayed with them on the sledge.',
         [note('pony14', 'Theodolite, camera, Oates\'s bags left')],
         ['c229', 'c461'], caveat='Scott gives -40° at midday on the day he wrote this entry.',
         elements={'temperature': TEMP(-40)}, conditions=[], frame=frame('pony14', 15)),
    shot('16 March',
         'Far to the north, on the sixteenth, Cherry-Garrard and Dimitri came in to Hut Point with the dogs. '
         'They had seen no sign of the polar party.',
         [note('hut_point', 'Dogs back, 16 March: no sign of the polar party', 0.2)],
         ['c257'],
         caveat=('Atkinson judged Cherry-Garrard "quite right in everything that he did". The dogs left One Ton on 10 March; their journey north is not drawn. '
                 'The weather shown is not the polar party\'s: Scott records no conditions for this day by its date.'),
         conditions=[], frame=frame('mid_north', 260)),
]))

# 4. Eleven miles -----------------------------------------------------------------------------------------
scenes.append(dict(title='The last marches', when='17 to 19 March 1912', frame=frame('r59', 45), shots=[
    shot('17 and 18 March',
         'The day before, wind and drift from ahead, north-west, force four, at thirty-five below, had stopped them marching. '
         'At lunch on the eighteenth they were twenty-one miles from the depot, and Scott\'s right foot had gone, nearly all the toes.',
         [camp(0.0, 0.4), move('r59', 'pony14', pace='HAUL', start=0.4, end=0.85), camp(0.85), fall('Scott', 'FROSTBITTEN', 0.9)],
         ['c231'],
         caveat=('Scott: "two days ago I was proud possessor of best feet." The lunch halt is placed twenty-one miles from One Ton; '
                 'where they stopped the day before is not recorded.'),
         elements={'temperature': TEMP(-35), 'wind': {'fromDeg': 315, 'force': 4}}, conditions=['DRIFT'], gauges=[miles(21)],
         advice={'advisorRole': 'INTEL', 'nodeId': 'wilson_party', 'said': 'None of us is improving', 'verdict': 'BORNE_OUT'}),
    shot('19 March',
         'On the nineteenth they were fifteen and a half miles from the depot, with two days\' food but barely a day\'s fuel, at forty below. '
         'That night they camped within eleven miles of it.',
         [move('lunch19', 'r59', pace='HAUL', end=0.45), camp(0.45, 0.55), move('last_camp', 'lunch19', pace='HAUL', start=0.55, end=0.92), camp(0.92)],
         ['c233', 'c234'],
         caveat=('Scott: the wind "from N. to N.W." The entry the book heads "March 11" is the 21st, as Cherry-Garrard prints it, and dates the camp '
                 '"Monday night". The Last Camp (R. 60) is placed eleven miles from One Ton along the line; the 1913 chart draws its tent only six '
                 'minutes of latitude south of One Ton.'),
         elements={'temperature': TEMP(-40), 'wind': {'fromDeg': 337.5}}, conditions=[], gauges=[food(2), oil(1), miles(11)], frame=frame('lunch19', 40),
         advice={'advisorRole': 'LOGISTICS', 'nodeId': 'bowers_stores', 'said': 'That day our fuel was dreadfully low.', 'verdict': 'BORNE_OUT'}),
]))

# 5. The last camp ----------------------------------------------------------------------------------------
scenes.append(dict(title='The last camp', when='20 to 23 March 1912', frame=frame('last_camp', 12), shots=[
    shot('20 to 21 March',
         'On the twentieth they had fuel for two cups of tea apiece and bare food for two days. '
         'A severe blizzard held them in the tent, and Wilson and Bowers were to go to the depot for fuel: a forlorn hope.',
         [camp(0.0)],
         ['c237', 'c234'],
         caveat='From the 21st, Scott wrote on the 29th, a continuous gale blew from W.S.W. and S.W.',
         elements={'wind': {'fromDeg': WSW_SW}}, conditions=['BLIZZARD'], gauges=[food(2), miles(11)]),
    shot('22 and 23 March',
         'The blizzard was as bad as ever, and Wilson and Bowers could not start. '
         'There was no fuel, and Scott wrote of "only one or two of food left".',
         [camp(0.0)],
         ['c235'],
         elements={'wind': {'fromDeg': WSW_SW}}, conditions=['BLIZZARD'], gauges=[oil(0), clear('Food (days)'), miles(11)],
         caveat='Scott does not say one or two of what: days or meals.'),
    shot('22 and 23 March',
         'They had decided it should be natural: they would march for the depot, with or without their effects, and die in their tracks. '
         'To Barrie, Scott wrote that they had meant to finish themselves when things proved like this, but had decided to die naturally in the track.',
         [camp(0.0)],
         ['c235', 'c236', 'c218'],
         caveat=('The letter to Barrie is undated; its postscript speaks of four days of storm in the tent. '
                 'On 11 March Scott had had Wilson hand over the means of ending their troubles: thirty opium tabloids apiece, and a tube of morphine left to Wilson.'),
         conditions=['BLIZZARD']),
    shot('22 and 23 March',
         'In his Message to the Public Scott wrote that they had come within eleven miles of One Ton with fuel for one last meal and food for two days, '
         'and for four days had been unable to leave the tent. In a letter he wrote: "We could have come through had we neglected the sick."',
         [camp(0.0)],
         ['c646', 'c228'],
         caveat='The Message and the letter are undated; the Message speaks of four days in the tent, "the gale howling about us".',
         conditions=['BLIZZARD']),
]))

# 6. Atkinson and Keohane ---------------------------------------------------------------------------------
scenes.append(dict(title='Atkinson and Keohane', when='26 to 30 March 1912', frame=frame('mid_atk', 230), shots=[
    shot('26 to 29 March',
         'At Hut Point Cherry-Garrard had collapsed, so Atkinson went south alone with Keohane. '
         'They started on the twenty-sixth, with eighteen days\' food for themselves and most of a week\'s ration for the polar party.',
         [dict(kind='ENTER', force='atk', **{'from': at('hut_point')}, to=at('corner_camp'), end=0.95)],
         ['c584', 'c585'],
         caveat=('Atkinson: Cherry-Garrard collapsed on the third day after his return, with an over-strained heart. '
                 'Their track and pace are a reconstruction; Atkinson gives the start, and Corner Camp as the place he turned back. '
                 'The weather shown is not the polar party\'s, which lay in the gale throughout.'),
         conditions=[], frame=frame('mid_north', 150)),
    shot('29 March',
         'At the last camp the gale blew on, and outside the door of the tent it remained a scene of whirling drift. '
         'Scott\'s last entry is dated the twenty-ninth of March: "It seems a pity, but I do not think I can write more."',
         [camp(0.0)],
         ['c238', 'c237'],
         caveat=('Every day since the 21st, he wrote, they had been ready to start for the depot, 11 miles away. Below the entry he wrote: '
                 '"For God\'s sake look after our people."'),
         elements={'wind': {'fromDeg': WSW_SW}}, conditions=['BLIZZARD'], frame=frame('last_camp', 10)),
    shot('30 March',
         'At Corner Camp, on the thirtieth, Atkinson decided to turn back. '
         'They depoted most of a week\'s provisions there in case the party reached it; by then he was morally certain it had perished.',
         [dict(kind='DIG', work='corner_depot', start=0.15, end=0.4), dict(kind='LEAVE', force='atk', to=at('hut_point'), start=0.5)],
         ['c586', 'c258'],
         caveat='Atkinson: the depot was "to enable them to communicate with Hut Point in case they should reach this point".',
         conditions=[], frame=frame('corner_camp', 60)),
]))

# 7. November ---------------------------------------------------------------------------------------------
scenes.append(dict(title='November', when='30 October to 15 November 1912', frame=frame('last_camp', 12), shots=[
    shot('30 October to 11 November',
         'In the spring a search party came south: seven mules and eight men, and two dog teams. '
         'Eleven miles due south of One Ton they found the tent, partly snowed up and looking like a cairn.',
         [dict(kind='ENTER', force='mules', **{'from': at('hut_point')}, via=[at('one_ton')], to=at('search_mules')),
          dict(kind='ENTER', force='search_dogs', **{'from': at('hut_point')}, via=[at('one_ton')], to=at('search_dogs'), start=0.1)],
         ['c931', 'c164', 'c554'],
         caveat='Atkinson: the mules left Hut Point on the evening of 30 October, the dogs on 1 November; the tent was found on the night of 11 to 12 November.',
         frame=frame('one_ton', 260)),
    shot('12 November',
         'Inside were the bodies of Scott, Wilson and Bowers. '
         'The search party left them where they lay, covered by the tent, and built a cairn over them.',
         [fall('Scott', 'DIED', 0.1), fall('Wilson', 'DIED', 0.15), fall('Bowers', 'DIED', 0.2), dict(kind='DIG', work='cairn', start=0.5)],
         ['c554', 'c529', 'c237'],
         caveat='Nobody knows the day they died: Scott\'s last entry is dated 29 March.',
         frame=frame('last_camp', 7)),
    shot('12 November',
         'They took the records and the diaries, and a meteorological log kept up to the thirteenth of March. '
         'The note left at the cairn remembered Oates, who walked to his death in a blizzard to save his comrades, about eighteen miles south.',
         [note('last_camp', 'Note: Oates, about 18 miles south')],
         ['c558', 'c664'],
         frame=frame('last_camp', 7)),
    shot('14 November',
         'Two days later, on the old pony walls twenty-six miles from One Ton, they found Oates\'s sleeping-bag, with the theodolite inside. '
         'They searched thirteen miles further south, and did not find his body.',
         [move('pony_walls_mules', 'search_mules', force='mules', end=0.6), move('pony_walls_dogs', 'search_dogs', force='search_dogs', start=0.05, end=0.6),
          note('pony14', 'Oates\'s sleeping-bag, the theodolite inside', 0.65)],
         ['c267', 'c565'],
         caveat=('The pony walls and the bag are Cherry-Garrard\'s diary of 14 November. Atkinson writes that he marched the whole expedition twenty miles '
                 'south to look for the body, and the next day thirteen more; "the kindly snow had covered his body".'),
         frame=frame('pony14', 40)),
    shot('15 November',
         'On the fifteenth they built a cairn for him, and left a record: '
         '"Hereabouts died a very gallant gentleman, Captain L. E. G. Oates of the Inniskilling Dragoons."',
         [note('pony14', 'Cairn and record for Oates')],
         ['c268'],
         caveat=('Cherry-Garrard\'s diary of 15 November gives the record; it goes on that he "walked willingly to his death in a blizzard to try and save his comrades". '
                 'The diary does not fix where the cairn stood: the note is lettered at the pony walls.'),
         frame=frame('pony14', 30)),
]))

ground_line = [at('r52')] + via(P['r52'], P['last_camp']) + [at('last_camp')]
replay = dict(
    title='Eleven miles from One Ton',
    otherwise=dict(text=('The order Scott gave on the morning of 11 March was to urge Oates to march as long as he could, and to go on together. '
                         'He also had Wilson hand each man the means of ending his troubles. '
                         'This telling follows that order because the record is of it; what the others would have brought is not known.'),
                   claims=['c217', 'c218']),
    forces=forces, works=works,
    ground=dict(note=('The return line is the 1913 Track Chart of Main Southern Journey\'s own, traced and georeferenced to about 5 km; '
                      'camps and depots are placed as each shot\'s references say.') if HAVE_TRACE else
                     'The return line is drawn straight between the journal\'s fixes.',
                claims=['c549'],
                marks=[dict(shape='LINE', points=ground_line, label='Return track, 1913 Track Chart', allegiance='NEUTRAL')]),
    scenes=scenes,
    result=dict(text='Oates walked out into a blizzard in the middle of March; Scott, Wilson and Bowers died in their tent eleven miles short of One Ton Depot.',
                claims=['c225', 'c164', 'c554']),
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
