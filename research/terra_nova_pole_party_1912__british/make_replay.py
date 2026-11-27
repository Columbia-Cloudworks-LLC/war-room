#!/usr/bin/env python3
"""Writes the replay of terra_nova_pole_party_1912__british: Scott's order at Camp 55 on the evening of 2 January 1912
(five on to the Pole, Lieutenant Evans, Lashly and Crean back) played out to the Pole, back down the plateau and the
glacier, across the Barrier to the last camp, and the finding of the tent on 12 November 1912.

  python3 research/terra_nova_pole_party_1912__british/make_replay.py --draft   # writes replay.draft.json only
  python3 research/terra_nova_pole_party_1912__british/make_replay.py           # writes replay.json (then npm run stage)
  python3 research/terra_nova_pole_party_1912__british/make_replay.py --needs   # lists cited claims not yet usable

Edit this file, never replay.json. Places are written "@key" and resolved by the stage script.

From 8 February the days are the Buckley replay's (research/terra_nova_buckley_1912__british/make_replay.py), told
more briefly from the same claims with the same figures, and its camps are placed the same way.

THE TRACK. Three lines from the 1913 Track Chart of Main Southern Journey
(research/terra_nova_1912__common/route/track-chart-trace.json, fitted to about 5 km): OUT, the chart's outward line
(Hut Point to the Pole), RET, its return line (the Pole to its Tent, carried on to One Ton), both cut short of the Pole
itself, where the chart's longitudes mean nothing. Camps the journal fixes (Camp 55, Camp 58, the depots of 10 and 15
January, the Upper Glacier and Three Degree depots) stand at the journal's figures; Camp 56 at the journal's 87 deg 32'
on OUT; other January camps at the chart's dated marks (outward marks for the way out, return marks before its
"Feb. 1st" for the way back); camp 68 is placed 7.4 miles short of the lunch sight of 17 January. The Pole Camp and the
Pole take the longitude of camp 68, so the last stretch runs straight in. The Norwegians' line is the meridian of the
Bay of Whales, 195.67 (164.33 W written past 180), from the Pole to Framheim: no leg crosses 180.
"""
import json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
BID = 'terra_nova_pole_party_1912__british'
TRACE = os.path.join(ROOT, 'research/terra_nova_1912__common/route/track-chart-trace.json')
T = json.load(open(TRACE))

ONE_TON_LAT = -(79 + 29 / 60)          # c480: "Lat. 79° 29'. Depot."
NEAR_POLE = -89.85                      # the chart's line is cut here: nearer the Pole its longitudes are noise
OUT = [(lat, lon) for lon, lat in T['outward'] if lat > NEAR_POLE]          # north to south
RET = [(lat, lon) for lon, lat in T['return'] if lat > NEAR_POLE]           # south to north
if RET[-1][0] < ONE_TON_LAT:   # the chart's return line stops at its Tent: carry it on to One Ton (as the Buckley replay)
    for a, b in zip(OUT, OUT[1:]):
        if min(a[0], b[0]) <= ONE_TON_LAT <= max(a[0], b[0]):
            f = (ONE_TON_LAT - a[0]) / (b[0] - a[0]); RET.append((ONE_TON_LAT, round(a[1] + f * (b[1] - a[1]), 4))); break

R_NM = 3440.065
def nm(a, b):
    p1, p2 = math.radians(a[0]), math.radians(b[0]); dl = math.radians(b[1] - a[1])
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * R_NM * math.asin(math.sqrt(h))

def lon_at(lat, line):
    """Longitude of a line where it crosses a latitude (both lines run north-south almost everywhere)."""
    for a, b in zip(line, line[1:]):
        if min(a[0], b[0]) <= lat <= max(a[0], b[0]) and a[0] != b[0]:
            f = (lat - a[0]) / (b[0] - a[0]); return a[1] + f * (b[1] - a[1])
    raise ValueError(f'latitude {lat} is off the line')

def on_line(lat, line=RET):
    return (round(lat, 4), round(lon_at(lat, line), 4))

def mark(label, n=0, side='retF'):
    """A mark the 1913 chart prints, by its label: 'out' the outward side; 'outJ' its January marks (from "Jan. 1st 1912":
    the outward dates 2 to 15 occur twice, on the Barrier in November and on the plateau); 'retJ' the return side before its "Feb. 1st"
    (January); 'retF' from "Feb. 1st" on (its return dates 19 to 31 occur twice)."""
    ms = [m for m in T['marks'] if m['side'] == ('out' if side in ('out', 'outJ') else 'return')]
    if side == 'outJ':
        ms = ms[next(i for i, m in enumerate(ms) if m['label'] == 'Jan. 1st 1912'):]
    elif side != 'out':
        k = next(i for i, m in enumerate(ms) if m['label'] == 'Feb. 1st')
        ms = ms[k:] if side == 'retF' else ms[:k]
    m = [m for m in ms if m['label'] == label][n]
    return (round(m['lat'], 4), round(m['lon'], 4))

def walk(start, miles, north, line=RET):
    """The point `miles` geographical miles along a line from `start`, northward or southward."""
    pts = [p for p in line if (p[0] > start[0] if north else p[0] < start[0])]
    pts.sort(key=lambda p: p[0], reverse=not north)
    cur, left = start, miles
    for p in pts:
        d = nm(cur, p)
        if d >= left:
            f = left / d; return (round(cur[0] + f * (p[0] - cur[0]), 4), round(cur[1] + f * (p[1] - cur[1]), 4))
        left -= d; cur = p
    raise ValueError('walked off the line')

def along(a, b, line=RET):
    if b[0] > a[0]: pts = [p for p in line if a[0] < p[0] < b[0]]
    else: pts = [p for p in line if b[0] < p[0] < a[0]][::-1]
    chain = [a] + pts + [b]
    return sum(nm(x, y) for x, y in zip(chain, chain[1:]))

def between(a, b, f, line=RET):
    """A point a share f of the way from a to b, measured along the line."""
    return walk(a, f * along(a, b, line), north=b[0] > a[0], line=line)

def via(a, b, line=RET):
    """The chart's line between two places, as `via` points (a little clear of each end)."""
    lo, hi = sorted((a[0], b[0]))
    pts = sorted([p for p in line if lo + 0.004 < p[0] < hi - 0.004], key=lambda p: p[0], reverse=b[0] < a[0])
    return [{'lat': p[0], 'lon': p[1]} for p in pts]

# ---------------------------------------------------------------------------------------------------------
# Places
# ---------------------------------------------------------------------------------------------------------
P, FROM, LINE_OF = {}, {}, {}
def place(key, pt, label, frm):
    P[key] = pt; FROM[key] = (label, frm)

TC = '1913 Track Chart, dated mark'
# The plateau, outward
place('camp55', (-87.3356, 160.6814), 'Camp 55', 'JOURNAL_FIX: "Obs. 87° 20\' 8\'\' S.; 160° 40\' 53\'\' E." (c801)')
place('ret55', (-87.3326, 160.75), 'Camp 55, second tent', 'beside Camp 55 (c004: the second team had its own tent)')
place('camp56', on_line(-(87 + 32 / 60), OUT), 'Camp 56, 87° 32\'', 'JOURNAL_FIX latitude "Lat. 87° 32\'" (c653) on the chart\'s outward line')
place('ret56', (P['camp56'][0] + 0.003, round(P['camp56'][1] + 0.08, 4)), 'Camp 56, second tent', 'beside Camp 56')
place('camp57', mark('4', side='outJ'), 'Camp 57', TC + ' "4" (outward)')
place('camp58', (-(87 + 57 / 60), 159.2167), 'Camp 58', 'JOURNAL_FIX: "Obs. 87° 57\', 159° 13\'." (c856)')
place('camp59', mark('6', side='outJ'), 'Camp 59', TC + ' "6" (outward)')
place('camp60', mark('7', side='outJ'), 'Camp 60', TC + ' "7" (outward)')
place('camp61', on_line(-(88 + 25 / 60), OUT), 'Camp 61, "RECORD"', 'JOURNAL latitude 88° 25\' (c857) on the chart\'s outward line')
place('depot62', (-(88 + 29 / 60), 159.55), 'Half Degree Depot (Camp 62)', 'JOURNAL_FIX: "Last depot 88° 29\' S.; 159° 33\' E." (c497)')
place('camp62', mark('10', side='outJ'), 'Camp 62', TC + ' "10" (outward)')
place('south_depot', (-(89 + 26 / 60 + 57 / 3600), 160.9458), 'Southern Depot (Camp 67, lunch)', 'JOURNAL_FIX: "Lunch obs.: Lat. 89° 26\' 57\'\'; ... Long. 160° 56\' 45\'\' E." (c499)')
place('camp67', mark('15', side='outJ'), 'Camp 67', TC + ' "15" (outward)')
place('camp68', on_line(-(89 + 53 / 60 + 37 / 3600) + 7.4 / 60, OUT), 'Camp 68',
      'PLACED: 7.4 miles short of the lunch sight 89° 53\' 37\'\' of 17 January (c434, c501), on the outward line')
place('black_flag', on_line(-(89 + 42 / 60) - 0.02, OUT), 'The Norwegians\' black flag', 'PLACED: between the noon sight 89° 42\' (c500) and camp 68, on the outward line')
place('pole_camp', (-89.99, P['camp68'][1]), 'The Pole Camp (Camp 69)', '"1/2 to 3/4 of a mile from the Pole" (c502), on camp 68\'s longitude')
place('pole', (-90.0, P['camp68'][1]), 'The South Pole', 'the Pole, on camp 68\'s longitude')
place('polheim', (-89.975, 60.0), 'Polheim, the Norwegian tent', 'Amundsen\'s rough position, 89° 58.5\' S, 60° E (c506)')
place('at_polheim', (-89.9752, 61.5), 'Beside the Norwegian tent', 'beside Polheim')
# The plateau, homeward (January)
place('r2', mark('19', side='retJ'), 'Camp R. 2', TC + ' "19" (return)')
for k, lab in [('r3', '20'), ('r4', '21'), ('r5', '22'), ('r6', '23'), ('r7', '24'), ('r8', '25'), ('r9', '26'), ('r10', '27'),
               ('r11', '28'), ('r12', '29'), ('r13', '30')]:
    place(k, mark(lab, side='retJ'), f'Camp R. {k[1:]}', TC + f' "{lab}" (return)')
place('three_degree', (-86.9297, 165.0967), 'Three Degree Depot', 'JOURNAL_FIX: "Obs.: 86° 55\' 47\'\' S.; 165° 5\' 48\'\' E." (c813)')
place('r14', mark('31', 1, side='retJ'), 'Camp R. 14', TC + ' "31" (the second of the two printed)')
for k, lab in [('r15', 'Feb. 1st'), ('r16', '2'), ('r17', '3'), ('r18', '4'), ('r19', '5'), ('r20', '6')]:
    place(k, mark(lab), f'Camp R. {k[1:]}', TC + f' "{lab}" (return)')
place('upper_depot', (-85.1167, 163.0667), 'Upper Glacier Depot', 'JOURNAL_FIX: "Lat. 85° 7\'. Long. 163° 4\'." (c494)')
# From 8 February: the Buckley replay's places, placed the same way
place('buckley_camp', (-84.975, 164.05), 'Camp R. 22, under Mount Buckley', 'gazetteer.md (Buckley briefing): DERIVED, on the moraine below the peak')
place('moraine', (-84.972, 163.98), 'Moraine under Mount Buckley', 'Buckley briefing plot zone_moraine')
place('r23', walk(P['buckley_camp'], 13, True), 'Camp R. 23', 'placed 13 geographical miles along the line from R. 22 ("About 13 miles", c132)')
place('mid_depot', mark('17 Mid Glacier Depot', side='out'), 'Mid Glacier Depot (Cloudmaker)', '1913 Track Chart depot ring')
place('r27', mark('13'), 'Camp R. 27, beside the Cloudmaker', TC + ' "13", beside the Mid Glacier Depot')
place('r24', between(P['r23'], P['r27'], 0.30), 'Camp R. 24', 'PLACED: no mileage in the journal, no chart mark (between R. 23 and R. 27)')
place('r25', between(P['r23'], P['r27'], 0.62), 'Camp R. 25', 'PLACED: as R. 24')
place('r26', between(P['r23'], P['r27'], 0.90), 'Camp R. 26', 'PLACED: as R. 24')
place('r28', walk(P['r27'], 6.5, True), 'Camp of 14 February', 'placed 6 1/2 miles along the line from R. 27 (rp_bk03 in the Buckley dossier)')
place('r29', mark('15'), 'Camp R. 29', TC + ' "15"')
place('r30', mark('16'), 'Camp of 16 February', TC + ' "16"')
place('evans', mark('Evans'), 'Where Evans died', '1913 Track Chart: a cross lettered "Evans"')
place('lower_depot', mark('10 Lower Glacier Depot', side='out'), 'Lower Glacier Depot', '1913 Track Chart depot ring')
place('shambles', mark('18'), 'Shambles Camp (R. 32)', TC + ' "18"')
for k, lab, n in [('r33', '19', 0), ('r34', '20', 0), ('r35', '21', 0), ('r36', '22', 0), ('r37', '23', 0), ('r38', '24', 1),
                  ('r40', '26', 0), ('r41', '27', 0), ('r42', '28', 0), ('r43', '29', 0)]:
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
# The three sent back: 34 miles from Hut Point along the chart's outward line, where Lashly stayed with Lieutenant Evans
place('evans_tent', walk(P['hut_point'], 34, False, OUT), 'Lashly and Lieutenant Evans, February 1912',
      'PLACED: 34 miles from Hut Point (c588) along the 1913 chart\'s outward line')
# The Norwegians, on the meridian of the Bay of Whales written past 180
place('nor_pole', (-90.0, 195.67), 'The Pole (on the Norwegians\' meridian)', 'the Pole, on the longitude of the Bay of Whales, 195.67 (164.33 W)')
place('nor_north', (-89.75, 195.67), 'North of the Pole, on the Norwegians\' meridian', 'direction only: they left the Pole for the Bay of Whales (c627)')
place('framheim', (-78.5, 195.67), 'Framheim, Bay of Whales', 'SCAR NZL 114712, -78.5, -164.33333 written 195.67 (c842 names Framheim at the Bay of Whales)')
place('nor_frame', (-84.6, 182.0), 'Between the Pole and the Bay of Whales', 'framing point only')
place('ret_frame', (-78.75, 169.6), 'Between One Ton and Hut Point', 'framing point only')
place('framheim_note', (-78.62, 195.67), 'Framheim (lettering)', 'just inland of the Bay of Whales point, for the lettering only')
place('jan4', between(P['camp56'], P['camp57'], 0.5, OUT), 'Between Camps 56 and 57', 'framing point only')
place('plateau_out', on_line(-88.75, OUT), 'The plateau, outward', 'framing point only, on the outward line')
place('plateau_back', on_line(-87.4), 'The plateau, homeward', 'framing point only, on the return line')

def at(k): return '@' + k

# ---------------------------------------------------------------------------------------------------------
# Forces and works
# ---------------------------------------------------------------------------------------------------------
PARTY, RETP, NOR = 'party', 'returning', 'norwegians'
MEMBERS = ['Scott', 'Oates', 'Bowers', 'Petty Officer Evans', 'Wilson']      # as Wilson's diary lists them (c027)
forces = [
    dict(forceId=PARTY, label="Scott's party", allegiance='FRIENDLY', kind='SLEDGE_PARTY', strength=5, counted='men',
         members=MEMBERS, position=at('camp55'), featureId='camp_55', claims=['c027', 'c021']),
    dict(forceId=RETP, label='Lieutenant Evans, Lashly and Crean', allegiance='FRIENDLY', kind='SLEDGE_PARTY', strength=3, counted='men',
         members=['Lieutenant Evans', 'Lashly', 'Crean'], position=at('ret55'), claims=['c021', 'c065']),
    dict(forceId=NOR, label="Amundsen's party", allegiance='ENEMY', kind='DOG_TEAM', claims=['c060', 'c623']),
    dict(forceId='dogs', label='Cherry-Garrard and Dimitri', allegiance='FRIENDLY', kind='DOG_TEAM', counted='teams', claims=['c575']),
    dict(forceId='mules', label="Wright's mule party", allegiance='FRIENDLY', kind='PONIES', strength=7, counted='mules', claims=['c862']),
    dict(forceId='search_dogs', label="Atkinson's dog teams", allegiance='FRIENDLY', kind='DOG_TEAM', strength=2, counted='teams', claims=['c862']),
]
W = lambda wid, kind, label, pos, claims, **k: dict(workId=wid, kind=kind, label=label, allegiance=k.pop('allegiance', 'FRIENDLY'),
                                                     basis='RECONSTRUCTED', position=at(pos), claims=claims, **k)
works = [
    W('three_degree', 'DEPOT', 'Three Degree Depot', 'three_degree', ['c495', 'c710'], featureId='depot_three'),
    W('depot62', 'DEPOT', 'Half Degree Depot', 'depot62', ['c497', 'c508'], unbuilt=True),
    W('south_depot', 'DEPOT', 'Southern Depot', 'south_depot', ['c499', 'c093'], unbuilt=True),
    W('polheim', 'TENT', 'Polheim, the Norwegian tent', 'polheim', ['c506', 'c091', 'c061'], allegiance='ENEMY'),
    W('pole_cairn', 'CAIRN', 'Cairn and Union Jack, 18 January 1912', 'pole_camp', ['c339'], unbuilt=True),
    W('upper_depot', 'DEPOT', 'Upper Glacier Depot', 'upper_depot', ['c494', 'c109'], featureId='depot_upper'),
    W('mid_depot', 'DEPOT', 'Mid Glacier Depot', 'mid_depot', ['c143', 'c696'], featureId='depot_mid'),
    W('lower_depot', 'DEPOT', 'Lower Glacier Depot', 'lower_depot', ['c491', 'c514'], featureId='depot_lower'),
    W('s_barrier_depot', 'DEPOT', 'Southern Barrier Depot', 's_barrier_depot', ['c448'], featureId='depot_southern'),
    W('m_barrier_depot', 'DEPOT', 'Middle Barrier Depot', 'm_barrier_depot', ['c453'], featureId='depot_middle'),
    W('hooper_depot', 'DEPOT', 'Mount Hooper Depot', 'hooper_depot', ['c456'], featureId='depot_hooper'),
    W('one_ton', 'DEPOT', 'One Ton Depot', 'one_ton', ['c480', 'c255'], featureId='depot_one_ton'),
    W('cairn', 'CAIRN', 'Cairn over the tent, 12 November 1912', 'last_camp', ['c529'], unbuilt=True),
]

# ---------------------------------------------------------------------------------------------------------
# Shots
# ---------------------------------------------------------------------------------------------------------
TEMP = lambda v, low=None: {'value': v, 'unit': 'F', **({'low': low} if low is not None else {})}
def food(v, mx=10): return {'label': 'Food (days)', 'value': v, 'max': mx, 'unit': "days' food", 'low': 3}
def units(v): return {'label': 'Food (units)', 'value': v, 'max': 5.5, 'unit': "units (a week's food for four men)"}
def meals(v): return {'label': 'Food (meals)', 'value': v, 'max': 4, 'unit': 'meals', 'low': 1}
def clear(label): return {'label': label, 'clear': True}
def oil(v): return {'label': 'Oil', 'value': v, 'max': 4, 'unit': "days' fuel", 'low': 2}
def miles(v, mx=71): return {'label': 'To the next depot', 'value': v, 'max': mx, 'unit': 'miles'}
def to_pole(v): return {'label': 'To the Pole', 'value': v, 'max': 27, 'unit': 'miles'}

def move(to, frm, line=RET, straight=False, **k):
    e = dict(kind='MOVE', force=k.pop('force', PARTY), to=at(to), **k)
    v = [] if straight else via(P[frm], P[to], line)
    if v: e['via'] = v
    return e
def out(to, frm, **k): return move(to, frm, line=OUT, **k)
def legs(stops, line, s, e, pace=None, force=PARTY, camps=True):
    """MOVE from stop to stop between shot fractions s and e, camping at each stop."""
    evs, n = [], len(stops) - 1
    for i in range(n):
        a, b = s + (e - s) * i / n, s + (e - s) * (i + 1) / n
        gap = min(0.02, (b - a) / 4)
        m = move(stops[i + 1], stops[i], line=line, force=force, start=round(a, 3), end=round(b - gap, 3))
        if pace: m['pace'] = pace
        evs.append(m)
        if camps: evs.append(camp(round(b - gap, 3), round(b, 3) if i < n - 1 else None, force=force))
    return evs
def camp(start=None, end=None, force=PARTY):
    e = dict(kind='CAMP', force=force)
    if start is not None: e['start'] = start
    if end is not None: e['end'] = end
    return e
def fall(name, fate, start=None, force=PARTY):
    e = dict(kind='FALL', force=force, name=name, fate=fate)
    if start is not None: e['start'] = start
    return e
def note(where, text, start=None):
    e = dict(kind='NOTE', at=at(where), text=text)
    if start is not None: e['start'] = start
    return e
def dig(work, start=None):
    e = dict(kind='DIG', work=work)
    if start is not None: e['start'] = start
    return e
def frame(center, span): return {'center': at(center), 'spanKm': span}
_FIT = [0]
def fit(*keys, pad=1.35, least=20):
    """A frame that holds every place named: centred on their middle, wide enough for the farthest."""
    pts = [P[k] for k in keys]
    c = (round(sum(p[0] for p in pts) / len(pts), 4), round(sum(p[1] for p in pts) / len(pts), 4))
    r = max(nm(c, p) for p in pts) * 1.852
    _FIT[0] += 1; key = f'frame_{_FIT[0]}'
    place(key, c, 'Framing point', 'framing point only: the middle of the places this shot shows')
    return frame(key, round(max(least, 2 * r * pad)))
def shot(when, text, events, claims, **k): return dict(when=when, text=text, events=events, claims=claims, **k)

PE = 'Petty Officer Evans'
TRACKNOTE = ('Camps stand at the journal\'s fixes where it prints one, else at the 1913 Track Chart\'s dated marks; the track '
             'between them is the chart\'s line, traced and fitted to about 5 km.')
scenes = []

# 1. The parting ------------------------------------------------------------------------------------------
scenes.append(dict(title='The parting', when='3 to 4 January 1912', frame=frame('camp56', 50), shots=[
    shot('3 January',
         'When Scott gave his order, five Norwegians had already stood at the Pole, on 14 December 1911, and on the seventeenth they had turned for home with their dogs.',
         [dict(kind='ENTER', force=NOR, to=at('nor_pole'), start=0, end=0.1), dict(kind='LEAVE', force=NOR, to=at('nor_north'), start=0.45)],
         ['c060', 'c627', 'c623'],
         caveat=('Amundsen, The South Pole: his southern party, five men, four sledges and fifty-two dogs, had left Framheim on 20 October. '
                 'Where they were on 3 January no source used here says: they are drawn leaving the Pole toward the north, the direction only, and their way home is not drawn. '
                 'Their tent, Polheim, stands at Amundsen\'s rough position for it, 89° 58.5\' S, 60° E.'),
         frame=frame('pole', 12)),
    shot('3 January',
         'At Camp 55 Scott told off Lieutenant Evans, Lashly and Crean to go back: Bowers was to come into his own tent, and five would go on. That day the foot-haulers were slow, and both teams camped at eighty-seven degrees thirty-two.',
         [out('camp56', 'camp55', pace='SKI', end=0.85), out('ret56', 'ret55', force=RETP, pace='HAUL', end=0.9),
          camp(0.86), camp(0.91, force=RETP)],
         ['c021', 'c027', 'c024', 'c427', 'c022', 'c653', 'c068', 'c069', 'c070', 'c071'],
         caveat=('Wilson\'s diary: Scott told them "last night". Scott\'s readings: -17°, minimum -18.5°; he counted 5 1/2 units of food, '
                 '"practically over a month\'s allowance for five people". Cherry-Garrard (1922) judged that, with the doubtful exception of '
                 'one man crocking, Scott had nothing to gain and a good deal to lose by an extra man: 5 1/2 weeks\' food for four men, which five '
                 'would eat in about four; a four-man tent; four pairs of ski among five. Camp 56 is placed at the journal\'s 87° 32\' on the '
                 '1913 Track Chart\'s outward line. ' + TRACKNOTE),
         elements={'temperature': TEMP(-17, -18.5)}, conditions=[], gauges=[units(5.5)],
         advice={'advisorRole': 'INTEL', 'nodeId': 'wilson_men', 'said': 'today was a plod for the foot people', 'verdict': 'BORNE_OUT'}),
    shot('4 January',
         'On the fourth the three followed until Scott was sure the five could get along, then said farewell and turned back. Bowers had no ski, and pulled on foot.',
         [dict(kind='LEAVE', force=RETP, to=at('three_degree'), start=0.12, end=0.55), out('camp57', 'camp56', pace='SKI', start=0.1, end=0.92), camp(0.92)],
         ['c032', 'c653', 'c038', 'c040', 'c428', 'c033', 'c065'],
         caveat=('Scott: "Teddy Evans is terribly disappointed but has taken it very well and behaved like a man. Poor old Crean wept and even Lashly was affected." '
                 'Scott sent back a last note, headed 87° 32\': "A last note from a hopeful position." The five made 12 1/2 miles by 7 P.M., "very heavy work"; Scott heads the day -17°, lunch -16.5°. '
                 'The three are shown leaving toward the Three Degree Depot, the way they had come; Cherry-Garrard\'s table has them at Hut Point on 22 February.'),
         elements={'temperature': TEMP(-16.5, -17)}, frame=frame('jan4', 70),
         advice={'advisorRole': 'LOGISTICS', 'nodeId': 'evans_gear', 'said': 'the second team has gone on foot since it depoted its ski', 'verdict': 'BORNE_OUT'}),
]))

# 2. To the Pole ------------------------------------------------------------------------------------------
scenes.append(dict(title='To the Pole', when='5 to 18 January 1912', frame=frame('plateau_out', 330), shots=[
    shot('5 to 6 January',
         'Cooking for five took perhaps half an hour longer in the day, an item Scott had not considered. Then the sastrugi rose, bearded with crystals that stopped the sledge gliding even downhill.',
         [out('camp58', 'camp57', pace='SKI', end=0.45), camp(0.45, 0.5), out('camp59', 'camp58', pace='HAUL', start=0.5, end=0.93), camp(0.93)],
         ['c041', 'c856', 'c429', 'c430'],
         caveat=('5 January: -14.8°, minimum -23.5, "a dreadfully trying day", a light wind from the N.N.W. and ice crystals falling, 12 1/2 miles, '
                 '"the hardest we have yet done on the plateau". 6 January: no wind that morning, 10 1/2 miles for the day. Camp 58 stands at the journal\'s observation, 87° 57\', 159° 13\'.'),
         elements={'temperature': TEMP(-14.8, -23.5), 'surface': 'SASTRUGI'}, conditions=[], frame=frame('camp58', 60)),
    shot('7 January',
         "On the seventh, after a morning on loose sandy snow, the afternoon gave them five miles in over four hours: the shortest march yet on the summit. That night Scott noted a nasty cut on Petty Officer Evans's hand.",
         [out('camp60', 'camp59', pace='SKI', end=0.8), camp(0.8), fall(PE, 'INJURED', 0.88)],
         ['c431', 'c042'],
         caveat='Scott: "the wretched coating of loose sandy snow"; in the afternoon the southerly wind returned, "force 2 to 3". He hoped the cut would not give trouble.',
         elements={'wind': {'fromDeg': 180, 'force': 2}, 'surface': 'CRYSTALS'}, frame=frame('camp60', 50)),
    shot('8 January',
         'On the eighth they lay in camp through their first summit blizzard, snow falling as well as drifting.',
         [camp()],
         ['c432'],
         caveat='Scott: noon -19.8°, minimum for the night -25°.',
         elements={'temperature': TEMP(-19.8, -25)}, conditions=['BLIZZARD'], frame=frame('camp60', 30)),
    shot('9 January',
         'Next afternoon they marched six and a half miles, which Scott reckoned should place them beyond the record of Shackleton\'s walk. "All is new ahead," he wrote.',
         [out('camp61', 'camp60', pace='SKI', start=0.25, end=0.85), camp(0.85), note('camp61', 'Beyond Shackleton, by reckoning', 0.88)],
         ['c857', 'c433'],
         caveat='Scott heads the entry "Camp 61. RECORD. Lat. 88° 25\'": the latitude is where he reckoned the march "should place" them, not an observation. -4°, minimum -7.2°; the wind had shifted from south to E.S.E. and was still drifting at breakfast.',
         elements={'temperature': TEMP(-4, -7.2), 'wind': {'fromDeg': 112.5}}, conditions=['DRIFT'], frame=frame('camp61', 40)),
    shot('10 to 15 January',
         "On the tenth they left a week's food in a cairn and went on with eighteen days'. On the fifteenth, at twenty-five below, they left their last depot, only twenty-seven miles from the Pole.",
         [out('depot62', 'camp61', end=0.1), dig('depot62', 0.11), out('camp62', 'depot62', start=0.13, end=0.2), camp(0.2, 0.22),
          out('south_depot', 'camp62', start=0.22, end=0.8), dig('south_depot', 0.81), out('camp67', 'south_depot', start=0.83, end=0.93), camp(0.93)],
         ['c497', 'c404', 'c498', 'c499', 'c858'],
         caveat=('The journal\'s "last depot" of the 10th (88° 29\' S, 159° 33\' E) is the one the 1913 chart rings as the "1 1/2 Degree Depot" and Scott later '
                 'calls the Half Degree Depot; the depot of the 15th, left at the lunch camp (89° 26\' 57\'\'), he calls the Southern Depot. '
                 'That night he wrote that the only appalling possibility was "the sight of the Norwegian flag forestalling ours". -25°, minimum -27°.'),
         elements={'temperature': TEMP(-25, -27)}, conditions=[], gauges=[food(9, 18), to_pole(27)], frame=frame('plateau_out', 200)),
    shot('16 January',
         'On the sixteenth Bowers saw a black speck ahead: a black flag on a sledge bearer, and the tracks of sledges, ski and many dogs. The Norwegians had forestalled them.',
         [out('black_flag', 'camp67', end=0.5), note('black_flag', 'Norwegian black flag', 0.5), out('camp68', 'black_flag', start=0.6, end=0.9), camp(0.9)],
         ['c500', 'c338', 'c859'],
         caveat=('Scott: "The worst has happened, or nearly the worst." Camp 68, -23.5°. The noon sight was 89° 42\'; the flag is placed a little beyond it, '
                 'and camp 68 7.4 miles short of the next day\'s lunch sight.'),
         elements={'temperature': TEMP(-23.5)}, gauges=[clear('Food (days)'), clear('To the Pole')], frame=fit('camp67', 'camp68'),
         advice={'advisorRole': 'INTEL', 'nodeId': 'wilson_norwegians', 'said': 'if he gets to the Pole it must be before us, for he is bound to travel fast with dogs', 'verdict': 'BORNE_OUT'}),
    shot('17 January',
         'Next day, against a head wind at twenty-two below, they reached the Pole. '
         '"Great God! this is an awful place," Scott wrote, "and terrible enough for us to have laboured to it without the reward of priority."',
         [move('pole_camp', 'camp68', straight=True, pace='HAUL', end=0.85), camp(0.85)],
         ['c434', 'c501', 'c502', 'c860'],
         caveat='Scott: a head wind "4 to 5", -22° at the start, -21° at night; 7.4 miles to a lunch sight of 89° 53\' 37\'\', then 6 1/2 miles due south. Sights next day put the Pole Camp 1/2 to 3/4 of a mile from the Pole.',
         elements={'temperature': TEMP(-22), 'wind': {'force': 4}}, frame=fit('camp68', 'pole_camp')),
    shot('18 January',
         "On the eighteenth they found the Norwegians' tent, with a record of five names dated 16 December 1911. At the Pole Camp they built a cairn and put up their Union Jack.",
         [move('at_polheim', 'pole_camp', straight=True, end=0.35), camp(0.35, 0.45), move('pole_camp', 'at_polheim', straight=True, start=0.45, end=0.75),
          dig('pole_cairn', 0.8)],
         ['c503', 'c061', 'c091', 'c339'],
         caveat=('Scott reckoned the tent 2 miles from his camp and about 1 1/2 miles from the Pole; it is drawn at Amundsen\'s own rough position for it. '
                 'The record, in Scott\'s entry of 18 January, names Roald Amundsen, Olav Olavson Bjaaland, Hilmer Hanssen, Sverre H. Hassel and Oscar Wisting. '
                 'The tent was "a small compact affair supported by a single bamboo", and a note from Amundsen asked Scott to forward a letter to King Haakon. '
                 'They carried the Union Jack about 3/4 of a mile north and left it on a stick.'),
         tally=[{'label': 'Norwegians at the Pole', 'value': '14 December 1911', 'allegiance': 'ENEMY'},
                {'label': "Scott's party at the Pole", 'value': '17 January 1912', 'allegiance': 'FRIENDLY'}],
         frame=frame('pole', 8)),
]))

# 3. Back across the plateau ------------------------------------------------------------------------------
scenes.append(dict(title='Back across the plateau', when='19 to 25 January 1912', frame=frame('plateau_back', 420), shots=[
    shot('19 to 20 January',
         "Homeward, they used the Norwegians' flag staff for their sail. At the Southern Depot on the twentieth they had seven days' food and fifty-five miles to go, and Oates was feeling the cold more than most.",
         [move('r2', 'pole_camp', straight=True, pace='SAIL', end=0.45), camp(0.45, 0.5), move('south_depot', 'r2', line=OUT, start=0.5, end=0.75),
          move('r3', 'south_depot', start=0.77, end=0.94), camp(0.94)],
         ['c669', 'c093', 'c049'],
         caveat='Camps on the way back stand at the 1913 Track Chart\'s dated return marks; the depots at the journal\'s fixes.',
         gauges=[food(7), miles(55, 55)], frame=fit('pole_camp', 'south_depot', 'r3')),
    shot('21 to 25 January',
         "Blizzards stopped them on the twenty-first and the twenty-fourth. Evans's fingers were blistered and his nose frostbitten, and Scott did not like how easily Oates and Evans got frostbitten. On the twenty-fifth they found the Half Degree Depot.",
         legs(['r3', 'r4', 'r5', 'r6', 'r7'], RET, 0.0, 0.7) + [fall(PE, 'FROSTBITTEN', 0.5), fall('Oates', 'FROSTBITTEN', 0.62),
          move('depot62', 'r7', start=0.72, end=0.84), move('r8', 'depot62', start=0.86, end=0.95), camp(0.95)],
         ['c435', 'c436', 'c051', 'c095', 'c508', 'c096'],
         caveat='21 January: "Temp, blizzard, -18° to -11°"; 5 1/2 miles after the wind dropped. 24 January: lunch -8°, 7 miles, stopped at 12.30. They left the depot with 9 1/2 days\' provisions.',
         elements={'temperature': TEMP(-11, -18)}, conditions=['BLIZZARD'], gauges=[food(9.5), miles(0, 55)], frame=fit('r3', 'r7', 'depot62', 'r8')),
]))

# 3b. Off the plateau (opens on the Norwegians, so no polar reading is carried onto them) -------------------
scenes.append(dict(title='Off the plateau', when='25 January to 7 February 1912', frame=frame('r17', 300), shots=[
    shot('25 January',
         "That day Amundsen's party was back at Framheim, their hut on the Bay of Whales, with two sledges and eleven dogs. Five days later they sailed.",
         [note('framheim_note', 'Norwegians back, 25 January; sailed 30 January', 0.15)],
         ['c629', 'c842', 'c863'],
         caveat=('Amundsen: they reached Framheim at 4 a.m. on 25 January 1912, and averaged 22 1/2 miles a day homeward. Their way home is not drawn. '
                 'Framheim is lettered at today\'s Bay of Whales, which has moved since 1911. Amundsen: "We left the Bay of Whales on January 30."'),
         tally=[{'label': 'Norwegians back at Framheim', 'value': '25 January 1912', 'allegiance': 'ENEMY'}],
         conditions=[], frame=frame('framheim', 200)),
    shot('26 to 31 January',
         'With the wind behind them they made nineteen and a half miles on the twenty-ninth, and nineteen next day. But Wilson strained a tendon and Evans lost two finger-nails. On the thirty-first they reached the Three Degree Depot.',
         legs(['r8', 'r9', 'r10', 'r11', 'r12', 'r13'], RET, 0.0, 0.72) + [fall('Wilson', 'INJURED', 0.74), fall(PE, 'INJURED', 0.78),
          move('three_degree', 'r13', start=0.8, end=0.9), move('r14', 'three_degree', start=0.91, end=0.97), camp(0.97)],
         ['c861', 'c097', 'c098', 'c710'],
         caveat='29 January: lunch -23°, supper -25°, "Wind helping greatly, considerable drift"; the wind and sastrugi S.S.E. and S.E. Evans\'s hands, Scott wrote on the 30th, were "really bad".',
         elements={'temperature': TEMP(-23, -25), 'wind': {'fromDeg': 157.5}}, conditions=['DRIFT'], frame=fit('r8', 'r13', 'three_degree', 'r14')),
    shot('1 to 7 February',
         "Scott fell heavily on his shoulder: three of the five were now hurt. On the fourth he and Evans fell into crevasses, and Evans grew dull and incapable. At the Upper Glacier Depot the biscuit was a full day's allowance short.",
         legs(['r14', 'r15', 'r16', 'r17', 'r18', 'r19', 'r20'], RET, 0.0, 0.85) + [fall('Scott', 'INJURED', 0.2), fall(PE, 'INJURED', 0.5), fall('Oates', 'FROSTBITTEN', 0.55),
          move('upper_depot', 'r20', start=0.86, end=0.94), camp(0.94)],
         ['c100', 'c101', 'c102', 'c103', 'c104', 'c105', 'c109', 'c111', 'c437'],
         caveat=('4 February: lunch -22°, supper -23°. The editor\'s note (1913) calls Evans\'s dullness the result of concussion. Wilson that day: Oates\'s toes blackening. '
                 'At the depot a note from Lieutenant Evans said the second return party had passed through safely on 14 January.'),
         elements={'temperature': TEMP(-22, -23), 'surface': 'CREVASSED'}, conditions=[], gauges=[food(8)], frame=fit('r14', 'r17', 'upper_depot')),
]))

# 4. The glacier (as the Buckley replay, more briefly) ----------------------------------------------------
scenes.append(dict(title='The glacier', when='8 to 17 February 1912', frame=frame('r26', 120), shots=[
    shot('8 February',
         'Under Mount Buckley Scott camped and gave the rest of the day to the rocks, and Wilson picked plant impressions out of the coal.',
         [move('buckley_camp', 'upper_depot', pace='HAUL', end=0.4), camp(0.4), note('moraine', 'Beacon sandstone, coal seams', 0.55)],
         ['c120', 'c121', 'c122', 'c113', 'c705'],
         caveat='Scott: -11° at the start, -5° at lunch, zero at supper, 9.2 miles; the slopes they came down were crevassed.',
         elements={'temperature': TEMP(-5, -11), 'surface': 'CREVASSED'}, conditions=[], frame=fit('upper_depot', 'buckley_camp', 'moraine')),
    shot('9 to 13 February',
         'Down the glacier they came into the worst ice mess Scott had ever been in, and on the twelfth camped with one meal left. Next day they found the depot in fog; Bowers and Wilson were snow-blind.',
         legs(['buckley_camp', 'r23', 'r24', 'r25', 'r26'], RET, 0.0, 0.7) + [move('r27', 'r26', start=0.74, end=0.86), camp(0.86),
          fall('Bowers', 'SNOW_BLIND', 0.9), fall('Wilson', 'SNOW_BLIND', 0.94)],
         ['c132', 'c443', 'c141', 'c142', 'c143', 'c444'],
         caveat=('11 February: twelve hours on the march, lunch -6.5°, supper -3.5°; that night they made their last three meals into four. 13 February: Camp R. 27 beside the Cloudmaker, -10°. '
                 'The journal gives no mileage for 10 to 12 February: those camps are placed along the chart\'s line. The depot is drawn at the chart\'s ring.'),
         elements={'temperature': TEMP(-10), 'surface': 'CREVASSED'}, conditions=['FOG'], gauges=[food(3.5)], frame=fit('buckley_camp', 'r25', 'r27')),
    shot('14 to 17 February',
         'Evans showed a huge blister, and on the sixteenth he collapsed, sick and giddy. On the seventeenth he fell far behind, and died in the tent that night.',
         legs(['r27', 'r28', 'r29', 'r30'], RET, 0.0, 0.55) + [fall(PE, 'INJURED', 0.12), fall(PE, 'SICK', 0.5),
          move('evans', 'r30', start=0.57, end=0.72), camp(0.72), fall(PE, 'DIED', 0.88)],
         ['c148', 'c151', 'c445', 'c152', 'c153', 'c104', 'c549'],
         caveat=('Scott gives the hour of death as 12.30 A.M.; Wilson\'s diary says about 10 P.M. The editor\'s note (1913) puts his dullness down to concussion. '
                 'The place is the cross the 1913 chart letters "Evans".'),
         elements={'surface': 'SOFT'}, conditions=['OVERCAST'], frame=fit('r27', 'r29', 'evans')),
]))

# 5. The Barrier ------------------------------------------------------------------------------------------
scenes.append(dict(title='Onto the Barrier', when='18 to 21 February 1912', frame=frame('r33', 90), shots=[
    shot('18 to 21 February',
         'They slept five hours at the Lower Glacier Depot and came on to Shambles Camp. On the Barrier the snow was like desert sand: "we can\'t go on like this".',
         [move('lower_depot', 'evans', end=0.2), camp(0.2, 0.28), move('shambles', 'lower_depot', start=0.28, end=0.4), camp(0.4, 0.44)]
         + legs(['shambles', 'r33', 'r34', 'r35'], RET, 0.44, 0.95, pace='HAUL'),
         ['c514', 'c446', 'c187'],
         caveat='19 February: lunch -16°, night -17°, "like pulling over desert sand, not the least glide in the world". The depot is drawn at the chart\'s ring.',
         elements={'temperature': TEMP(-16, -17), 'surface': 'CRYSTALS'}, conditions=[], frame=frame('r33', 90)),
]))

# 5b. The three sent back (a scene of its own, so no polar reading is carried onto them) -------------------
scenes.append(dict(title='The three sent back', when='22 February 1912', frame=frame('ret_frame', 450), shots=[
    shot('22 February',
         'The three sent back had come home. Lieutenant Evans was down with scurvy, by his own account; Lashly stayed to nurse him, thirty-four miles out, while Crean walked alone to Hut Point in eighteen hours. On the twenty-second the dog teams brought Evans in.',
         [dict(kind='ENTER', force=RETP, **{'from': at('three_degree')}, via=via(P['three_degree'], P['evans_tent'], OUT), to=at('evans_tent'), end=0.55),
          fall('Lieutenant Evans', 'SICK', 0.3, force=RETP), camp(0.56, 0.7, force=RETP), note('evans_tent', 'Crean walked on, 34 miles', 0.6),
          move('hut_point', 'evans_tent', line=OUT, force=RETP, start=0.72, end=0.98)],
         ['c066', 'c588', 'c590', 'c065', 'c111'],
         caveat=('Evans, South with Scott (1921): a blizzard had held them three days before the head of the glacier. His note at the Upper Glacier Depot '
                 'says they passed it on 14 January. The tent where Lashly stayed is placed 34 miles from Hut Point along the 1913 chart\'s outward line, '
                 'and their way home is drawn along that line: it is not their track.'),
         conditions=[], frame=frame('ret_frame', 450)),
]))

# 5c. The Barrier ---------------------------------------------------------------------------------------
scenes.append(dict(title='The Barrier', when='22 February to 9 March 1912', frame=frame('r43', 330), shots=[
    shot('22 February to 1 March',
         "A south-east drift hid the track until Bowers found an old cairn. At the Southern Barrier Depot the oil was short, and by the twenty-seventh, at thirty-three below, they had three days' fuel at a pinch.",
         legs(['r35', 'r36', 'r37', 's_barrier_depot'], RET, 0.0, 0.3) + [fall('Wilson', 'SNOW_BLIND', 0.32)]
         + legs(['s_barrier_depot', 'r38', 'r40', 'r41', 'r42', 'r43', 'm_barrier_depot'], RET, 0.33, 0.96),
         ['c189', 'c190', 'c448', 'c580', 'c449', 'c197', 'c451', 'c453'],
         caveat=('Scott records the oil short at each depot without giving a cause; Cherry-Garrard wrote afterwards that some of it had evaporated. '
                 '24 February: ten days\' food, Wilson snow-blind. 27 February: -33° at rising after a minimum of -37°; 31 miles to go and six days\' food. '
                 '29 February: a north-west wind, force 4, at -30°.'),
         elements={'temperature': TEMP(-33, -37), 'wind': {'fromDeg': 135}}, conditions=['DRIFT'],
         gauges=[food(6), oil(3), miles(31)], frame=frame('r41', 330)),
    shot('1 to 3 March',
         'At the Middle Barrier Depot the oil could scarcely carry them the seventy-one miles to Mount Hooper, and Oates showed his feet, the toes very bad. Woolly crystals held the runners.',
         [fall('Oates', 'FROSTBITTEN', 0.2)] + legs(['m_barrier_depot', 'r45'], RET, 0.3, 0.9, pace='HAUL'),
         ['c453', 'c517', 'c203', 'c454'],
         caveat='2 March: "close on 10 miles"; 3 March: 4 1/2 miles in 4 1/4 hours, the runners held by "a thin layer of woolly crystals".',
         elements={'surface': 'CRYSTALS'}, conditions=[], gauges=[miles(71)], frame=frame('r45', 90)),
    shot('3 to 4 March',
         'At One Ton, Cherry-Garrard and Dimitri came in with the dog teams, and a blizzard came on there.',
         [dict(kind='ENTER', force='dogs', **{'from': at('hut_point')}, to=at('one_ton_dogs'), end=0.4), camp(0.42, force='dogs')],
         ['c575', 'c251', 'c255', 'c618', 'c571'],
         caveat=('Cherry-Garrard says they arrived on the night of 3 March into a strongish wind at -24°, Atkinson\'s report the morning of the 4th; Cherry-Garrard says that on four of the six days they waited the weather made travelling south either impossible or such that the chance of seeing another party was nil. '
                 'The blizzard was at One Ton: Scott\'s journal does not record one with the polar party. '
                 'Atkinson writes that Scott had given strict injunctions that the dogs should not be risked in any way, and that they were meant merely to hasten the party\'s return, by no means as a relief; Turney (2017) quotes orders in Wilson\'s sketchbook to try to meet the party about 1 March in 82° or 82° 30\'.'),
         elements={'temperature': TEMP(-24)}, conditions=[], gauges=[clear('Food (days)'), clear('Oil'), clear('To the next depot')], frame=frame('one_ton', 40)),
    shot('4 to 9 March',
         'They had a week\'s food and only three or four days\' fuel, and from the sixth Oates could no longer pull. At Mount Hooper on the ninth there was a shortage all round, and no sign of the dogs.',
         [fall('Oates', 'INJURED', 0.25)] + legs(['r45', 'r47', 'r50', 'hooper_depot'], RET, 0.0, 0.92),
         ['c455', 'c209', 'c210', 'c456'],
         caveat=('4 March: 3 1/2 miles in 4 1/2 hours on sandy frostrime, "the temperature is on the -20°", about 42 miles from the next depot (the camp is placed by that distance). '
                 'On 7 March Scott put them 16 miles from the depot and wrote "We hope against hope that the dogs have been to Mt. Hooper".'),
         elements={'temperature': TEMP(-20), 'surface': 'CRYSTALS'}, conditions=[], gauges=[food(7), oil(3), miles(0)], frame=fit('r45', 'r47', 'hooper_depot')),
]))

# 6. The last marches -------------------------------------------------------------------------------------
scenes.append(dict(title='The last marches', when='10 to 29 March 1912', frame=frame('r53', 140), shots=[
    shot('10 March',
         'On the tenth a west-north-west wind rose as they broke camp, and after half an hour they had to camp again. That morning Oates asked Wilson if he had a chance; Wilson had to say he did not know. At One Ton the dogs turned for home.',
         [move('r52', 'hooper_depot', end=0.25), camp(0.25), dict(kind='LEAVE', force='dogs', to=at('hut_point'), start=0.6)],
         ['c457', 'c213', 'c255'],
         caveat='Atkinson\'s report: on 10 March the dog party depoted two weeks\' provisions for the polar party at One Ton and started back, under Scott\'s orders that the dogs were not to be risked.',
         elements={'wind': {'fromDeg': 292.5}}, conditions=['BLIZZARD'], frame=frame('mid_10mar', 150)),
    shot('11 to 14 March',
         "On the eleventh Scott practically ordered Wilson to hand over the means of ending their troubles: thirty opium tabloids each. They had seven days' food and about fifty-five miles to One Ton, and next day Oates's hands as well as his feet were pretty well useless.",
         legs(['r52', 'r53', 'r54', 'r55'], RET, 0.0, 0.92, pace='HAUL') + [fall('Oates', 'FROSTBITTEN', 0.4)],
         ['c218', 'c459', 'c221', 'c460', 'c223'],
         caveat='From here camps are placed by Scott\'s running distances to One Ton (79° 29\' S), measured back along the line. 13 March: a northerly wind at -37° held them in camp until two.',
         elements={'temperature': TEMP(-37, -43), 'wind': {'fromDeg': 0}}, conditions=[], gauges=[food(7), miles(55, 55)], frame=fit('r52', 'r55')),
    shot('15 or 16 March',
         'Oates slept hoping not to wake. '
         'In the morning, in a blizzard, he said, "I am just going outside and may be some time", and he was not seen again.',
         [move('pony14', 'r55', end=0.35), camp(0.35), fall('Oates', 'DIED', 0.75)],
         ['c225', 'c461', 'c267'],
         caveat=('Scott headed the entry that tells it "March 16 or 17" and wrote that he had lost track of dates; it puts Oates\'s going out on the morning of "yesterday", '
                 'so the 15th or 16th by that heading, a day they had to lay up for the blizzard. On the day he wrote, it was -40° at midday. The camp, No. 14 pony camp, is placed 26 miles from One Ton, '
                 'at the old pony walls where the search party found Oates\'s sleeping-bag; his body was never found.'),
         conditions=['BLIZZARD'], gauges=[clear('Food (days)'), clear('To the next depot')], frame=fit('r55', 'pony14')),
    shot('18 to 19 March',
         'Scott\'s right foot went, nearly all the toes. '
         'On the nineteenth they had two days\' food and barely a day\'s fuel, and camped that night within eleven miles of the depot.',
         [fall('Scott', 'FROSTBITTEN', 0.15), move('r59', 'pony14', end=0.5), camp(0.5, 0.55), move('last_camp', 'r59', start=0.55, end=0.92), camp(0.92)],
         ['c231', 'c462', 'c463', 'c164'],
         caveat=('18 March: wind N.W., force 4, at -35° the day before; 19 March: wind "from N. to N.W.", -40°, 15 1/2 miles from the depot. The entry the book heads "March 11" is the 21st, '
                 'as Cherry-Garrard prints it. The Last Camp is placed eleven miles from One Ton along the line; the 1913 chart draws its tent only six minutes of latitude south of One Ton.'),
         elements={'temperature': TEMP(-40), 'wind': {'fromDeg': 337.5}}, conditions=[], gauges=[food(2), oil(1), miles(11)], frame=fit('pony14', 'last_camp')),
    shot('20 to 29 March',
         'From the twenty-first a gale blew from the west-south-west and south-west, and Wilson and Bowers could not start for the depot. '
         'The fuel was gone, and Scott\'s last entry is dated the twenty-ninth.',
         [camp()],
         ['c463', 'c235', 'c464', 'c473'],
         caveat=('On the 20th, Scott wrote, they had fuel for two cups of tea apiece and bare food for two days; on the 22nd and 23rd, no fuel and "only one or two of food left": he does not say one or two of what. '
                 'Simpson argued that the cold was abnormal for the Barrier; Cherry-Garrard came to believe it was normal.'),
         elements={'wind': {'fromDeg': 236}}, conditions=['BLIZZARD'], gauges=[oil(0), clear('Food (days)'), miles(11)], frame=frame('last_camp', 12)),
]))

# 7. November ---------------------------------------------------------------------------------------------
scenes.append(dict(title='November', when='30 October to 12 November 1912', frame=frame('last_camp', 12), shots=[
    shot('30 October to 11 November',
         'In the spring a search party came south with mules and dogs. Eleven miles south of One Ton they found the tent, partly snowed up and looking like a cairn.',
         [dict(kind='ENTER', force='mules', **{'from': at('hut_point')}, via=[at('one_ton')], to=at('search_mules')),
          dict(kind='ENTER', force='search_dogs', **{'from': at('hut_point')}, via=[at('one_ton')], to=at('search_dogs'), start=0.1)],
         ['c862', 'c164', 'c554'],
         caveat='Atkinson: the mules left Hut Point on the evening of 30 October, the dogs on 1 November; the tent was found on the night of 11 to 12 November.',
         frame=frame('one_ton', 260)),
    shot('12 November',
         'Inside were the bodies of Scott, Wilson and Bowers, and on the sledge thirty-five pounds of rocks from the Beardmore moraines. '
         'The search party left them where they lay, covered by the tent, and built a cairn over them.',
         [fall('Scott', 'DIED', 0.1), fall('Wilson', 'DIED', 0.15), fall('Bowers', 'DIED', 0.2), dig('cairn', 0.5)],
         ['c554', 'c529', 'c464', 'c162', 'c557'],
         caveat='Nobody knows the day they died: Scott\'s last entry is dated 29 March. Atkinson\'s report gives 35 lb of specimens, kept, he says, at Wilson\'s request; Cherry-Garrard, "thirty pounds".',
         tally=[{'label': 'Specimens on the sledge', 'value': '35 lb', 'allegiance': 'FRIENDLY'}], frame=frame('last_camp', 7)),
]))

track_out = [at('camp55')] + via(P['camp55'], P['camp68'], OUT) + [at('camp68'), at('pole_camp')]
track_back = [at('pole_camp'), at('r2')] + via(P['r2'], P['last_camp']) + [at('last_camp')]
replay = dict(
    title='Five to the Pole',
    otherwise=dict(text=('The order Scott gave at Camp 55 was to take five on to the Pole, his own four and Bowers, and to send Lieutenant Evans, Lashly and Crean back. '
                         'Bowers came into Scott\'s tent, and the five went on alone from eighty-seven degrees thirty-two. '
                         'This telling follows that order because the record is of it; what the others would have brought is not known.'),
                   claims=['c021', 'c027', 'c653']),
    forces=forces, works=works,
    ground=dict(note=('The outward and return lines are the 1913 Track Chart of Main Southern Journey\'s own, traced and georeferenced to about 5 km, '
                      'cut short of the Pole, where the chart\'s longitudes mean nothing; camps and depots are placed as each shot\'s references say.'),
                claims=['c549'],
                marks=[dict(shape='LINE', points=track_out, label='Outward track, 1913 Track Chart', allegiance='NEUTRAL'),
                       dict(shape='LINE', points=track_back, label='Return track, 1913 Track Chart', allegiance='NEUTRAL')]),
    scenes=scenes,
    result=dict(text='The five reached the Pole on 17 January 1912, after the Norwegians, and none of them came back; the three sent back on 4 January all reached Hut Point.',
                claims=['c434', 'c060', 'c152', 'c225', 'c554', 'c065']),
)

def cited(o, acc):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == 'claims': acc.update(v)
            else: cited(v, acc)
    elif isinstance(o, list):
        for v in o: cited(v, acc)
    return acc

out_json = dict(briefingId=BID,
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
    json.dump(out_json, open(os.path.join(HERE, name), 'w'), indent=1, ensure_ascii=False)
    print(f'{name}: {len(scenes)} scenes, {len(shots)} shots, {words} words, {len(claims)} claims ({len(needs)} HIGH still SOURCED)')
    if missing: print('NOT IN DOSSIER:', missing)
    if cut: print('CUT:', cut)
