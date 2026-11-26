"""build_replays.py: writes the three replays that end at the Ilu river mouth, 21 August 1942.

    python3 -I research/tenaru_1942__allied/build_replays.py        (from the repo root)

Writes research/<id>/replay.json for tenaru_1942__allied, tenaru_1942__japanese and
guadalcanal_landing_1942__japanese, then `npm run stage -- <id>` merges each. One choreography
(places, forces, events), told three times: allegiances flip with the side, and each briefing has
its own scope, narration, `otherwise`, advice and claims.

Claims are named by their id in the Allied Tenaru dossier (where the new `rp_` claims were verified).
For the two Japanese dossiers a claim with the same text that is already usable there is used under
its own id; otherwise the claim is copied in, with its evidence and verification, as `rp_aNNN`
(`rp_` claims keep their id). `J:` and `L:` prefix a claim that exists only in that dossier.

The Solomons theater of the landing briefing has a Natural Earth coast with vertices kilometres
apart and no river: there the river-mouth places are slid north or south by the difference between
the two charts' coasts at that longitude, so that everything keeps its place relative to the shore,
and the creek is drawn as a ground mark.
"""
import json, re, sys

A, B, C = 'tenaru_1942__allied', 'tenaru_1942__japanese', 'guadalcanal_landing_1942__japanese'
ROOT = 'research/'

# ---------------------------------------------------------------- claims
def load(b): return json.load(open(f'{ROOT}{b}/dossier.json'))
def save(b, d): open(f'{ROOT}{b}/dossier.json', 'w').write(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
DOS = {b: load(b) for b in (A, B, C)}
norm = lambda u: re.sub(r'/+$', '', re.sub(r'^https?://(www\.)?', '', u.strip()))
def usable(c): return c['status'] == 'VERIFIED' or (c['risk'] == 'LOW' and c['status'] != 'CUT')
ABY = {c['claimId']: c for c in DOS[A]['claims']}
CHANGED = set()

def cid(b, key):
    """The id, in briefing b's dossier, of the claim named `key`."""
    if key.startswith('J:') or key.startswith('L:'):
        assert (key[0] == 'J') == (b == B) and b != A, (b, key)
        c = next(x for x in DOS[b]['claims'] if x['claimId'] == key[2:])
        assert usable(c), (b, key)
        return key[2:]
    src = ABY[key]
    assert usable(src), ('not usable in the Allied dossier', key)
    if b == A: return key
    d = DOS[b]
    hit = next((x for x in d['claims'] if x['text'] == src['text'] and usable(x)), None)
    if hit: return hit['claimId']
    new_id = key if key.startswith('rp_') else 'rp_a' + key[1:]
    aurl = {s['sourceId']: s for s in DOS[A]['sources']}
    burl = {norm(s['url']): s['sourceId'] for s in d['sources']}
    ev = []
    for e in src['evidence']:
        s = aurl[e['sourceId']]
        if norm(s['url']) not in burl:
            sid = s['sourceId']
            while any(x['sourceId'] == sid for x in d['sources']): sid += '_rp'
            d['sources'].append(dict(s, sourceId=sid)); burl[norm(s['url'])] = sid
        ev.append(dict(e, sourceId=burl[norm(s['url'])]))
    d['claims'].append(dict(src, claimId=new_id, evidence=ev))
    CHANGED.add(b)
    return new_id

# ---------------------------------------------------------------- places
def real_coast(lon):
    if lon < 160.06779: return -9.42076 + 0.2727 * (160.06779 - lon)
    if lon < 160.0789: return -9.42076 - 0.573 * (lon - 160.06779)
    return -9.42713 - 0.322 * (lon - 160.0789)
def coarse_coast(lon): return -9.414 - 0.2985 * (lon - 160.043)

GAZ = 'research/guadalcanal_1942__common/gazetteer.md'
CHART = "the chart's Alligator Creek (OpenStreetMap way 51397886) and coast"
# key: (lat, lon, label, from, local)   local = a river-mouth place, slid onto the coarse coast in the landing briefing
PL = {
 'mouth':      (-9.42055, 160.06726, 'Mouth of the Ilu', f'{CHART}: the creek\'s last vertex', 1),
 'spit_w':     (-9.42068, 160.06690, 'Sandspit, west end', f'{CHART}; the bar itself is not charted', 1),
 'spit_mid':   (-9.42076, 160.06735, 'Sandspit', f'{CHART}; the bar itself is not charted', 1),
 'spit_e':     (-9.42085, 160.06778, 'Sandspit, east end', f'{CHART}; the bar itself is not charted', 1),
 'spit_in':    (-9.42090, 160.06672, 'West bank at the sandspit', CHART, 1),
 'gun':        (-9.42058, 160.06664, '37 mm gun (place approximate)', 'Miller: emplaced to cover the sand bar; put at the bar\'s west end', 1),
 'sp_pos':     (-9.42105, 160.06645, 'West bank at the river mouth', CHART, 1),
 'sp_a':       (-9.42078, 160.06655, 'West bank at the river mouth', CHART, 1),
 'sp_b':       (-9.42135, 160.06630, 'West bank at the river mouth', CHART, 1),
 'rv_pos':     (-9.42270, 160.06690, 'West bank of the Ilu', f'{CHART}; c072: right flank several hundred yards upstream', 1),
 'rv_a':       (-9.42155, 160.06625, 'West bank of the Ilu', CHART, 1),
 'rv_b':       (-9.42390, 160.06760, 'West bank of the Ilu (several hundred yards upstream)', CHART, 1),
 'bch_pos':    (-9.42015, 160.06520, 'Beach west of the river mouth', CHART, 1),
 'bch_a':      (-9.42048, 160.06630, 'Beach west of the river mouth', CHART, 1),
 'bch_b':      (-9.41985, 160.06400, 'Beach west of the river mouth', CHART, 1),
 'g_res':      (-9.42190, 160.06530, 'George Company in reserve (place approximate)', 'Zimmerman: behind and slightly to the right of the point of attack', 1),
 'cp':         (-9.42260, 160.06500, 'Pollock\'s command post (place approximate)', 'not placed by the sources; behind the river line', 1),
 'lp':         (-9.42300, 160.07080, 'Listening posts, east bank (place approximate)', 'c077: on the east bank of the Ilu', 1),
 'approach':   (-9.42560, 160.07560, 'East of the river mouth', 'on the coast between the Ilu and the Block Four', 1),
 'east_in':    (-9.42900, 160.08500, 'Coast east of the Block Four', 'on the coast towards the Tenaru', 1),
 'point':      (-9.42320, 160.06990, 'The point, east bank of the Ilu', f'{CHART}: the ground between the creek and the beach', 1),
 'pt_guns':    (-9.42230, 160.06900, 'The point', CHART, 1),
 'first0':     (-9.42128, 160.06800, 'The point, at the sandspit', CHART, 1),
 'first_back': (-9.42150, 160.06830, 'The point, at the sandspit', CHART, 1),
 'east_beach': (-9.42160, 160.06900, 'Beach east of the river mouth', CHART, 1),
 'surf_out':   (-9.41960, 160.06720, 'Beyond the breakers', 'offshore of the river mouth', 1),
 'surf_in':    (-9.42006, 160.06550, 'Water\'s edge west of the river mouth', CHART, 1),
 'pt_n':       (-9.42170, 160.06830, 'The point', CHART, 1),
 'pt_view':    (-9.42230, 160.06830, 'The river mouth', 'for the camera only', 1),
 'mouth_view': (-9.42110, 160.06740, 'The river mouth', 'for the camera only', 1),
 'env_view':   (-9.43100, 160.07000, 'The lower Ilu', 'for the camera only', 1),
 'reserve':    (-9.42750, 160.06250, '1/1 in reserve', 'the briefing\'s plot of the division reserve (c072: right rear of 2/1)', 1),
 'arty':       (-9.43350, 160.05450, '75 mm howitzers (place approximate)', 'c073: grouped well inland south of the airfield', 1),
 'henderson':  (-9.42810, 160.05470, 'Henderson Field', f'{GAZ}', 1),
 'tank_from':  (-9.42150, 160.06250, 'West of the river mouth', 'behind the beach line', 1),
 'up_w':       (-9.43800, 160.06400, 'West bank, upstream', CHART, 1),
 'cross':      (-9.44500, 160.06620, 'Dry upper stream bed (place approximate)', 'c082: 3,000 yards inland, measured up the creek from its mouth', 1),
 'cross_c':    (-9.44560, 160.06800, 'Dry upper stream bed (place approximate)', 'c082', 1),
 'cross_d':    (-9.44400, 160.06700, 'Dry upper stream bed (place approximate)', 'c082', 1),
 'creek_top':  (-9.44098, 160.06594, 'Upper Ilu', f'{CHART}: where the charted stream ends', 1),
 'd_post':     (-9.43250, 160.07150, 'East bank, upstream (place approximate)', 'rp_cross: covering the way south; Zimmerman has D on the right bank of the creek', 1),
 'ab_mid':     (-9.43300, 160.07500, 'East of the Ilu', 'between the crossing and the point', 1),
 'ab1':        (-9.42720, 160.07180, 'South of the point', 'rp_blockfour: the companies moved north', 1),
 'ab1_a':      (-9.42700, 160.06980, 'South of the point', 'rp_blockfour', 1),
 'ab1_b':      (-9.42740, 160.07380, 'South of the point', 'rp_blockfour', 1),
 'ab2':        (-9.42520, 160.07120, 'South edge of the point', 'rp_blockfour: confined by the river, the beach and the envelopment', 1),
 'ab2_a':      (-9.42490, 160.06930, 'South edge of the point', 'rp_blockfour', 1),
 'ab2_b':      (-9.42550, 160.07300, 'South edge of the point', 'rp_blockfour', 1),
 'ab3':        (-9.42420, 160.07050, 'The point', 'rp_end', 1),
 'ab3_a':      (-9.42400, 160.06910, 'The point', 'rp_end', 1),
 'ab3_b':      (-9.42440, 160.07190, 'The point', 'rp_end', 1),
 'c_mid':      (-9.43450, 160.07900, 'East of the Ilu', 'between the crossing and the Block Four', 1),
 'bf':         (-9.42700, 160.07870, 'Mouth of the Block Four River (place approximate)', 'Marine history Map 17 and Miller Map 4: about 1,600 yards along the beach from the Ilu, measured between the charted mouths of the Ilu and the Tenaru', 1),
 'bf_s':       (-9.42850, 160.07850, 'South of the Block Four mouth', 'as the Block Four mouth', 1),
 'c2':         (-9.42560, 160.07520, 'Beach east of the point', 'rp_blockfour, rp_breakout: Charlie Company along the coast', 1),
 'c2_a':       (-9.42520, 160.07560, 'Beach east of the point', 'rp_blockfour', 1),
 'c2_b':       (-9.42640, 160.07500, 'Beach east of the point', 'rp_blockfour', 1),
 'c3':         (-9.42470, 160.07330, 'Beach east of the point', 'rp_end', 1),
 'c3_a':       (-9.42440, 160.07370, 'Beach east of the point', 'rp_end', 1),
 'c3_b':       (-9.42530, 160.07330, 'Beach east of the point', 'rp_end', 1),
 'brk0':       (-9.42370, 160.07130, 'The point, east side', CHART, 1),
 'brk1':       (-9.42480, 160.07420, 'Beach east of the point', 'rp_breakout: to the east, along the beach', 1),
 'jungle':     (-9.43700, 160.08300, 'Inland, to the south-east', 'rp_end: a few escaped into the jungle', 1),
 # the wider island
 'koli':       (-9.4089, 160.1781, 'Koli Point', GAZ, 0),
 'koli_w':     (-9.4105, 160.1700, 'Coastal track west of Koli Point', 'c064: along the coastal track toward Koli Point', 0),
 'koli_e':     (-9.4092, 160.1840, 'Near Koli Point', 'c041: near Koli Point', 0),
 'lunga_dir':  (-9.4160, 160.0900, 'Coastal track towards the Lunga', 'c064', 0),
 'tetere':     (-9.4206, 160.2150, 'Tetere', f'{GAZ} (Tetere Bay)', 0),
 'taivu':      (-9.4000, 160.3500, 'Taivu Point', GAZ, 0),
 'taivu_sea':  (-9.3700, 160.3500, 'Off Taivu Point', GAZ, 0),
 'taivu_w':    (-9.4020, 160.3300, 'West of Taivu Point', 'towards Taivu Point, for the track only', 0),
 'isl_view':   (-9.4100, 160.2100, 'Lunga to Taivu', 'for the camera only', 0),
 'koli_view':  (-9.4120, 160.1750, 'Koli Point', 'for the camera only', 0),
 'truk':       (7.4169, 151.7819, 'Truk', GAZ, 0),
 'rabaul':     (-4.2003, 152.1631, 'Rabaul', GAZ, 0),
 'sea_n':      (-7.6000, 160.4500, 'North of Indispensable Strait', 'for the track only: the route is not recorded', 0),
 'indisp':     (-8.9847, 160.5414, 'Indispensable Strait', GAZ, 0),
 'sea_view':   (-1.2000, 156.3000, 'Truk to Guadalcanal', 'for the camera only', 0),
 'dd_off':     (-8.7000, 160.5000, 'Indispensable Strait', GAZ, 0),
}

CREEK = [(-9.42055,160.06726),(-9.42075,160.0666),(-9.42135,160.06657),(-9.42209,160.06675),(-9.42333,160.06759),(-9.42429,160.06888),(-9.42535,160.06937),(-9.42719,160.0692),(-9.42912,160.06831),(-9.43072,160.06915),(-9.43243,160.06926),(-9.43502,160.0699),(-9.43657,160.07),(-9.4378,160.07079),(-9.43883,160.06933),(-9.4392,160.06799),(-9.44098,160.06594)]
POINT_AREA = [(-9.42095,160.06790),(-9.42250,160.07060),(-9.42440,160.07380),(-9.42440,160.06930),(-9.42340,160.06800),(-9.42215,160.06715),(-9.42135,160.06690)]

def places_for(b):
    out = {}
    def put(k, lat, lon, label, frm, local):
        if b == C and local:
            lat = lat + coarse_coast(lon) - real_coast(lon)
            frm += '; slid along its meridian onto this chart\'s coarse coast'
        if b == C and k in ('taivu', 'taivu_w'): lat, frm = lat - 0.0135, frm + '; moved 1.5 km south onto this chart\'s coarse coast'
        if b == C and k.startswith('koli'): lat, frm = lat - 0.0085, frm + '; moved 0.9 km south onto this chart\'s coarse coast'
        if b == C and k == 'tetere': lat = lat - 0.0040
        out[k] = {'lat': round(lat, 5), 'lon': round(lon, 5), 'label': label, 'from': frm}
    for k, (lat, lon, label, frm, local) in PL.items(): put(k, lat, lon, label, frm, local)
    for i, (lat, lon) in enumerate(CREEK): put(f'ck{i}', lat, lon, 'Ilu river (Alligator Creek)', 'OpenStreetMap way 51397886, as the Guadalcanal chart draws it', 1)
    for i, (lat, lon) in enumerate(POINT_AREA): put(f'pa{i}', lat, lon, 'The point', f'{CHART}: between the creek and the beach', 1)
    return out

# ---------------------------------------------------------------- forces
US, JP = 'US', 'JP'
def al(b, side): return 'FRIENDLY' if (side == US) == (b == A) else 'ENEMY'

def force(b, fid, label, side, kind, claims, strength=None, counted=None, position=None, front=None, feature=None):
    f = {'forceId': fid, 'label': label, 'allegiance': al(b, side), 'kind': kind}
    if strength is not None: f['strength'] = strength
    if counted: f['counted'] = counted
    if position: f['position'] = '@' + position
    if front: f['front'] = ['@' + front[0], '@' + front[1]]
    if feature: f['featureId'] = feature
    f['claims'] = [cid(b, c) for c in claims]
    return f

def forces_for(b):
    on = b != C     # in the landing briefing nobody is at the river when the replay opens
    P = lambda p: p if on else None
    F = [
     force(b, 'm_spit', '2/1 at the sandspit', US, 'INFANTRY', ['c072', 'c078'], position=P('sp_pos'), front=('sp_a', 'sp_b') if on else None),
     force(b, 'm_gun', '37 mm gun', US, 'ARTILLERY', ['c091'], position=P('gun')),
     force(b, 'm_river', '2/1 river line', US, 'INFANTRY', ['c072'], position=P('rv_pos'), front=('rv_a', 'rv_b') if on else None,
           feature={A: 'front_ilu', B: 'front_river'}.get(b)),
     force(b, 'm_beach', '2/1 beach positions', US, 'INFANTRY', ['c072', 'rp_second'], position=P('bch_pos'), front=('bch_a', 'bch_b') if on else None),
     force(b, 'm_g', 'George Company', US, 'INFANTRY', ['rp_lodgment'], position=P('g_res')),
     force(b, 'm_arty', '75 mm howitzers, 3/11', US, 'ARTILLERY', ['c073', 'rp_arty'], position=P('arty')),
     force(b, 'm_ab', '1/1: Able and Baker', US, 'INFANTRY', ['c072', 'rp_blockfour'], position=P('reserve'), feature='unit_reserve' if b == A else None),
     force(b, 'm_c', 'Charlie Company', US, 'INFANTRY', ['rp_blockfour']),
     force(b, 'm_d', 'Dog Company (weapons)', US, 'INFANTRY', ['rp_cross']),
     force(b, 'm_tanks', 'Light tanks', US, 'ARMOUR', ['c094', 'rp_end'], strength=5, counted='tanks'),
     force(b, 'm_f4f', 'Wildcats, VMF-223', US, 'AIRCRAFT', ['rp_breakout', 'c084']),
     force(b, 'j_main', "Ichiki's main body", JP, 'INFANTRY', ['c078', 'c057'], position='approach' if b == B else None, feature='unit_ichiki' if b == B else None),
     force(b, 'j_first', 'First column', JP, 'INFANTRY', ['c089'], strength=200),
     force(b, 'j_second', 'Second company', JP, 'INFANTRY', ['rp_second']),
     force(b, 'j_guns', '70 mm guns and mortars', JP, 'ARTILLERY', ['rp_second', 'rp_arms'], strength=3, counted='guns'),
     force(b, 'j_break', 'Breakout to the east', JP, 'INFANTRY', ['rp_breakout']),
    ]
    if b != C: F.append(force(b, 'm_lp', 'Listening posts', US, 'INFANTRY', ['c077'], position='lp'))
    if b != A: F.append(force(b, 'j_surv', 'Survivors', JP, 'INFANTRY', ['rp_survivors']))
    if b == C:
        F += [force(b, 'j_dd', 'Six destroyers', JP, 'WARSHIP', ['L:c016'], strength=6, counted='ships', position='truk'),
              force(b, 'j_recon', 'Reconnaissance party', JP, 'INFANTRY', ['c080', 'rp_brush'], strength=34),
              force(b, 'm_brush', "Brush's patrol", US, 'INFANTRY', ['c041', 'c064'])]
    return F

# ---------------------------------------------------------------- events
def at(p): return '@' + p
def ev(kind, **k):
    e = {'kind': kind}
    for key, v in k.items():
        if v is None: continue
        if key in ('to', 'frm', 'at'): v = at(v)
        if key == 'via': v = [at(x) for x in v]
        if key == 'front': v = [at(v[0]), at(v[1])]
        if key == 's': key = 'start'
        if key == 'e': key = 'end'
        if key == 'frm': key = 'from'
        e[key] = v
    return e
def frame(p, span): return {'center': at(p), 'spanKm': span}

def shot(b, text, claims, events, caveat=None, fr=None, advice=None, tally=None):
    s = {'text': text}
    if caveat: s['caveat'] = caveat
    s['claims'] = [cid(b, c) for c in claims]
    if fr: s['frame'] = fr
    s['events'] = events
    if advice: s['advice'] = dict(zip(('advisorRole', 'nodeId', 'said', 'verdict'), advice))
    if tally: s['tally'] = [{'label': l, 'value': v, 'allegiance': al(b, side)} for l, v, side in tally]
    return s

# The fight at the river mouth, as events. Shared by all three tellings.
def E_rush():
    return [ev('ENTER', force='j_first', to='first0', frm='point', s=0, e=0.15),
            ev('MOVE', force='j_first', to='spit_mid', via=['spit_e'], pace='CHARGE', s=0.15, e=0.7),
            ev('FIRE', force='m_spit', target='j_first', weapon='MACHINE_GUNS', s=0.3, e=1),
            ev('FIRE', force='m_gun', target='j_first', weapon='ARTILLERY', s=0.35, e=1),
            ev('LOSS', force='j_first', severity='HEAVY', s=0.5, e=1)]
def E_lodgment(s0=0.0):
    k = lambda x: round(s0 + x * (1 - s0), 2)
    return [ev('MOVE', force='j_first', to='spit_in', pace='CHARGE', s=k(0), e=k(0.3)),
            ev('CLASH', forces=['j_first', 'm_spit'], s=k(0.3), e=k(0.6)),
            ev('MOVE', force='m_g', to='sp_pos', pace='CHARGE', s=k(0.25), e=k(0.6)),
            ev('CLASH', forces=['m_g', 'j_first'], s=k(0.6), e=k(0.85)),
            ev('LOSS', force='j_first', severity='RUINOUS', s=k(0.6), e=k(0.85)),
            ev('ROUT', force='j_first', to='first_back', s=k(0.85), e=1)]
def E_barrage(e1=1.0):
    return [ev('ENTER', force='j_guns', to='pt_guns', s=0, e=0.1), ev('FIRE', force='j_guns', target='m_spit', weapon='ARTILLERY', s=0.1, e=e1), ev('HOLD', force='m_spit', s=0.1, e=e1)]
def E_surf(s0=0.0):
    k = lambda x: round(s0 + x * (1 - s0), 2)
    return [ev('ENTER', force='j_second', to='surf_out', frm='east_beach', s=k(0), e=k(0.4)),
            ev('MOVE', force='j_second', to='surf_in', pace='CHARGE', s=k(0.4), e=k(0.75)),
            ev('FIRE', force='m_beach', target='j_second', weapon='MACHINE_GUNS', s=k(0.45), e=1),
            ev('FIRE', force='m_gun', target='j_second', weapon='ARTILLERY', s=k(0.5), e=1),
            ev('LOSS', force='j_second', severity='RUINOUS', s=k(0.6), e=k(0.9)),
            ev('DESTROY', force='j_second', how='DISPERSED', s=k(0.9), e=1)]
def E_arty():
    return [ev('FIRE', force='m_arty', at='point', weapon='ARTILLERY'), ev('FIRE', force='m_river', target='j_main', weapon='MACHINE_GUNS', s=0.4, e=1),
            ev('LOSS', force='j_main', severity='HEAVY')]
def E_march():
    return [ev('MOVE', force='m_ab', to='cross', via=['up_w']), ev('ENTER', force='m_c', to='cross_c', frm='reserve'), ev('ENTER', force='m_d', to='cross_d', frm='reserve'),
            ev('FIRE', force='m_arty', at='point', weapon='ARTILLERY', s=0.2, e=0.6)]
def E_north():
    return [ev('MOVE', force='m_ab', to='ab_mid'), ev('MOVE', force='m_c', to='c_mid'), ev('MOVE', force='m_d', to='d_post'),
            ev('NOTE', at='cross', text='Dry stream bed: crossed before 07:00')]
def E_blockfour(e1=1.0):
    return [ev('MOVE', force='m_c', to='bf_s', s=0, e=round(0.6 * e1, 2)), ev('FIRE', force='m_c', at='bf', weapon='RIFLES', s=round(0.6 * e1, 2), e=e1),
            ev('NOTE', at='bf', text='Japanese platoon at the village'),
            ev('MOVE', force='m_ab', to='ab1', front=('ab1_a', 'ab1_b'), s=0, e=e1)]
def E_shut(s0=0.0):
    return [ev('MOVE', force='m_c', to='c2', front=('c2_a', 'c2_b'), s=s0, e=1), ev('MOVE', force='m_ab', to='ab2', front=('ab2_a', 'ab2_b'), s=s0, e=1),
            ev('FIRE', force='m_ab', target='j_main', weapon='RIFLES', s=round(s0 + 0.6 * (1 - s0), 2), e=1), ev('HOLD', force='j_main', s=round(s0 + 0.6 * (1 - s0), 2), e=1)]
def E_breakout():
    return [ev('ENTER', force='j_break', to='brk1', frm='brk0', s=0, e=0.35), ev('CLASH', forces=['j_break', 'm_c'], s=0.35, e=0.6),
            ev('ENTER', force='m_f4f', to='brk1', frm='henderson', s=0.3, e=0.6), ev('FIRE', force='m_f4f', target='j_break', weapon='MACHINE_GUNS', s=0.6, e=0.85),
            ev('LOSS', force='j_break', severity='RUINOUS', s=0.6, e=0.85), ev('DESTROY', force='j_break', how='DESTROYED', s=0.85, e=0.95),
            ev('LEAVE', force='m_f4f', to='henderson', s=0.85, e=1)]
def E_tanks(e1=1.0):
    return [ev('ENTER', force='m_tanks', to='spit_w', frm='tank_from', s=0, e=round(0.3 * e1, 2)),
            ev('MOVE', force='m_tanks', to='pt_n', via=['spit_mid', 'spit_e'], s=round(0.3 * e1, 2), e=round(0.8 * e1, 2)),
            ev('FIRE', force='m_tanks', target='j_main', weapon='MACHINE_GUNS', s=round(0.5 * e1, 2), e=e1), ev('LOSS', force='j_main', severity='HEAVY', s=round(0.6 * e1, 2), e=e1)]
def E_close():
    return [ev('LOSS', force='m_tanks', severity='LIGHT', s=0, e=0.3),
            ev('MOVE', force='m_ab', to='ab3', front=('ab3_a', 'ab3_b'), s=0.2, e=0.7), ev('MOVE', force='m_c', to='c3', front=('c3_a', 'c3_b'), s=0.2, e=0.7),
            ev('CLASH', forces=['m_ab', 'j_main'], s=0.7, e=1), ev('LOSS', force='j_main', severity='RUINOUS', s=0.7, e=1)]
def E_over():
    return [ev('DESTROY', force='j_main', how='DESTROYED', s=0.2, e=0.6), ev('DESTROY', force='j_first', how='DESTROYED', s=0.2, e=0.6), ev('DESTROY', force='j_guns', how='CAPTURED', s=0.4, e=0.8)]

HOUR = "The Marine history, Zimmerman and Miller give 03:10; Shaw gives 01:30, and Pollock thought every phase of the night came somewhat earlier than the division's report has it."
TANKS = "The Marine history: two tanks disabled, one by a mine, the crews rescued. Zimmerman says one tank was lost; Miller, two lightly damaged. Five is Shaw's count; the Marine history says a platoon."
DEAD = "Nearly 800 killed and 15 prisoners is the Marine history's count. Miller: casualties almost 800, 130 survivors, one man surrendered and fourteen taken. Japanese Monograph No. 45: little more than 100 survivors, who withdrew towards Taivu Point."
ICHIKI = "The Marine history and Miller say Ichiki killed himself, and Shaw that he burned the regimental colours and shot himself. Japanese Monograph No. 45 says only that the commander was killed in the afternoon's counterattack."
LOSSES = "34 killed is the Marine history's and Zimmerman's figure; Miller gives 35."
GROUND_NOTE = ("Drawn from the histories' words, not from a plan: the sandspit across the river mouth that Ichiki's column rushed, the point of land on the east bank narrowing to it, "
               "and the dry upper bed where the reserve battalion crossed, put at Zimmerman's 3,000 yards inland. The river is today's channel as charted, and the coast is today's. "
               "The mouth of the Block Four River is placed from the maps in the Marine and Army histories. Every outline is a reconstruction.")

def ground_for(b):
    marks = [{'shape': 'LINE', 'points': [at('spit_w'), at('spit_mid'), at('spit_e')], 'label': 'Sandspit'},
             {'shape': 'AREA', 'points': [at(f'pa{i}') for i in range(len(POINT_AREA))], 'label': 'The point'},
             {'shape': 'LINE', 'points': [at('creek_top'), at('cross')], 'label': 'Upper stream bed, dry'},
             {'shape': 'POINT', 'points': [at('bf')], 'label': 'Village, mouth of the Block Four'}]
    note = GROUND_NOTE
    if b == C:
        marks = [m for m in marks if m['shape'] != 'POINT']   # at the sea-wide frames its lettering would sit on the island
        marks.insert(0, {'shape': 'LINE', 'points': [at(f'ck{i}') for i in range(len(CREEK))], 'label': 'Ilu river (Alligator Creek)'})
        note += " This chart's coast is a coarse one with no river on it: the river is drawn here from OpenStreetMap, and everything at the river mouth is slid onto the chart's shore, keeping its place relative to the beach."
    return {'note': note, 'claims': [cid(b, c) for c in ('c078', 'c075', 'c082', 'rp_blockfour', 'rp_hold')], 'marks': marks}

# ---------------------------------------------------------------- the three tellings
def allied():
    b = A
    S = lambda *a, **k: shot(b, *a, **k)
    scenes = [
     {'title': 'Sitting tight', 'when': '20 August, night', 'light': 'NIGHT', 'frame': frame('pt_view', 1.3), 'shots': [
       S("Vandegrift kept his reserve in hand, and the work on the line went on. That night the listening posts east of the river fired on men moving in the jungle and fell back across the river mouth.",
         ['c011', 'c077'],
         [ev('ENTER', force='j_main', to='approach', frm='east_in', s=0, e=0.5), ev('FIRE', force='m_lp', target='j_main', weapon='RIFLES', s=0.45, e=0.65),
          ev('MOVE', force='m_lp', to='spit_in', via=['spit_e', 'spit_mid'], pace='WITHDRAW', s=0.65, e=0.95), ev('LEAVE', force='m_lp', to='sp_pos', s=0.95, e=1),
          ev('HOLD', force='m_river', s=0.5, e=1)]),
       S("They reported a strong force building up across the river. The scout Vouza reached Colonel Pollock at the river mouth in time to tell him the same.",
         ['c077', 'c144', 'c078', 'c057'],
         [ev('MOVE', force='j_main', to='point'), ev('NOTE', at='cp', text="Vouza's warning"), ev('HOLD', force='m_spit')],
         caveat="Zimmerman has Vouza arrive, badly wounded, about when the listening posts came in. Ichiki's first echelon is 900 or 1,000 men in the Marine history, about 1,000 in Miller.",
         advice=('INTEL', 'intel_brush', 'the advance party of a much larger force', 'BORNE_OUT'),
         tally=[("Ichiki's first echelon", '900 to 1,000', JP)]),
     ]},
     {'title': 'The sandspit', 'when': '21 August, 03:10', 'light': 'NIGHT', 'frame': frame('mouth_view', 0.6), 'shots': [
       S("At 03:10 a column of some two hundred Japanese rushed the sandspit at the river mouth. Rifles, machine guns and a gun firing canister cut most of them down.",
         ['c089', 'c091', 'rp_hour'], E_rush(), caveat=HOUR),
       S("The line there had no wire. A few got across and took some emplacements, until George Company came up from reserve and cleared the bank.",
         ['rp_lodgment', 'c017'], E_lodgment(), advice=('OPS', 'ops_line', 'Wire is short', 'BORNE_OUT')),
       S("Then the mortars and 70 millimetre guns of Ichiki's main body opened from the point.", ['rp_second', 'c078'], E_barrage()),
       S("When the fire lifted, a second company that had waded out beyond the breakers came in through the surf, at the beach positions west of the mouth. Machine guns and canister broke it up.",
         ['rp_second'], E_surf()),
       S("About 04:00 the howitzers of the Third Battalion, Eleventh Marines, put a concentration on the point, and another at 05:15. From the west bank, where the river bends, the Marines fired into the Japanese from the flank.",
         ['rp_arty', 'rp_hold', 'c073'], E_arty(), fr=frame('pt_view', 1.0),
         caveat="Zimmerman's hours; Miller has the first concentration at 04:03 and more at 05:15, 07:22, 07:42 and 08:51.",
         advice=('OPS', 'ops_line', 'The artillery is grouped inland, south of the airfield, where it can reach any threatened sector', 'BORNE_OUT')),
     ]},
     {'title': 'The envelopment', 'when': '21 August, daybreak to 14:00', 'light': 'DAY', 'frame': frame('env_view', 3.3), 'shots': [
       S("At daybreak Pollock reported that he could hold. Vandegrift told him to hold the river mouth, and sent the reserve battalion upstream to come in behind Ichiki.",
         ['rp_hold', 'c133', 'c093'], E_march()),
       S("Before 07:00 Cresswell's battalion crossed the dry upper bed of the stream and turned north. Dog Company's weapons were posted to cover the way south.",
         ['rp_cross', 'c082'], E_north() + [ev('NOTE', at='d_post', text="Dog Company's weapons cover the way south")], caveat="Zimmerman puts the crossing 3,000 yards inland. Cresswell told him the tanks meant to go with the battalion could not cross the stream bed."),
       S("At the river mouth the engineers laid mines across the sandspit and strung wire, under rifle fire.", ['rp_engineers'],
         [ev('NOTE', at='spit_mid', text='Mines and wire, laid this morning'), ev('FIRE', force='j_main', target='m_spit', weapon='RIFLES'), ev('HOLD', force='m_spit')], fr=frame('mouth_view', 0.6)),
       S("On the right, Charlie Company met a Japanese platoon at the village by the mouth of the Block Four River and moved to cut it off. Able and Baker came north with little against them.",
         ['rp_blockfour'], E_blockfour(), caveat="The Marine history's account. Zimmerman has Able and Charlie make for the beach and Baker follow the river in reserve."),
       S("By 14:00 the Japanese were shut into the point: the river on one side, the beach on the other, and Cresswell's companies across their left and rear.",
         ['rp_blockfour', 'c093'], E_shut(), fr=frame('pt_view', 1.5)),
       S("Some tried the surf. A group that burst out to the east ran into Charlie Company, and Wildcats that had landed on Henderson Field the day before strafed those who tried again.",
         ['rp_breakout', 'c084'], E_breakout(), fr=frame('pt_view', 1.5)),
     ]},
     {'title': 'The tanks', 'when': '21 August, 15:00 to 17:00', 'light': 'DAY', 'frame': frame('pt_view', 1.1), 'shots': [
       S("To end it before nightfall Vandegrift ordered a tank attack across the sandspit. At 15:00 five light tanks drove into the point, firing canister and machine guns.",
         ['c094', 'rp_end'], E_tanks(), caveat=TANKS),
       S("Two tanks were disabled, one by a mine, and the others brought their crews off. The riflemen closed in.", ['c094', 'rp_end'], E_close(), caveat=TANKS),
       S("By 17:00 it was over. Nearly eight hundred Japanese were dead and fifteen were prisoners; only a few escaped into the jungle.",
         ['rp_end', 'c095', 'rp_survivors', 'rp_arms'], E_over(), caveat=DEAD,
         tally=[('Japanese killed', 'nearly 800', JP), ('Prisoners', '15', JP)]),
       S("Ichiki was dead. The fight cost the Marines 34 killed and 75 wounded.", ['c137', 'c139', 'c099', 'rp_marine_losses'],
         [ev('FALL', name='Colonel Ichiki', fate='KILLED', at='point')], caveat=ICHIKI + ' ' + LOSSES,
         tally=[('Marines killed', '34', US), ('Marines wounded', '75', US)]),
       S("The battalion Vandegrift would not send east on the twentieth was the one that closed the trap on the twenty-first.", ['c126', 'c093', 'c133'], []),
     ]},
    ]
    return {
      'title': 'The river mouth, 21 August',
      'otherwise': {'text': "That is not the order history records. Vandegrift kept his one reserve battalion inside the perimeter, went on with the defences, and limited action in the east to patrols and outposts. "
                            "To send the battalion east was to assume that the main Japanese force had landed there and that one battalion could deal with it, and if the bulk struck from another direction or from the sea, the perimeter would be short of those men.",
                    'claims': [cid(b, c) for c in ('c009', 'c011', 'c126', 'c127')]},
      'forces': forces_for(b), 'ground': ground_for(b), 'scenes': scenes,
      'result': {'text': "Ichiki's first echelon was destroyed at the mouth of the Ilu on 21 August: nearly 800 Japanese killed, for 34 Marines.", 'claims': [cid(b, c) for c in ('c095', 'rp_marine_losses')]},
    }

def japanese():
    b = B
    S = lambda *a, **k: shot(b, *a, **k)
    scenes = [
     {'title': 'The approach', 'when': '20 August, night', 'light': 'NIGHT', 'frame': frame('pt_view', 1.3), 'shots': [
       S("Ichiki did not wait for his second echelon. He brought his men up to the point of land on the east bank of the river, where it narrows to the sandspit.",
         ['c079', 'J:c157', 'c078'], [ev('MOVE', force='j_main', to='point'), ev('HOLD', force='m_river')],
         caveat="That he did not wait is Miller's statement; the point of land is the Marine histories'.",
         advice=('LOGISTICS', 'log_echelons', 'until the twenty-second, what you have with you is all there is of your detachment on the island', 'UNHEEDED'),
         tally=[("Ichiki's first echelon", '900 to 1,000', JP)]),
       S("American listening posts on the east bank fired on his men and fell back across the river mouth. The Americans were not withdrawing to Tulagi: they were dug in along the river, and warned.",
         ['c077', 'c136', 'c113'],
         [ev('FIRE', force='m_lp', target='j_main', weapon='RIFLES', s=0, e=0.4), ev('MOVE', force='m_lp', to='spit_in', via=['spit_e', 'spit_mid'], pace='WITHDRAW', s=0.4, e=0.9),
          ev('LEAVE', force='m_lp', to='sp_pos', s=0.9, e=1), ev('HOLD', force='m_spit', s=0.5, e=1)],
         advice=('OPS', 'ops_estimate', 'There are reports, too, that the enemy is withdrawing to Tulagi', 'WRONG')),
     ]},
     {'title': 'The sandspit', 'when': '21 August, 03:10', 'light': 'NIGHT', 'frame': frame('mouth_view', 0.6), 'shots': [
       S("At 03:10 the first column, some two hundred men, rushed the sandspit. Rifles, machine guns and a gun firing canister met them, and most were stopped on the bar.",
         ['c089', 'c091', 'rp_hour'], E_rush(), caveat=HOUR),
       S("The American line had no wire, and a few got across and took some emplacements. The battalion's reserve company counterattacked, and they were killed or driven back over the river.",
         ['rp_lodgment'], E_lodgment()),
       S("Now the main body opened with its mortars and 70 millimetre guns. A second company waded out beyond the breakers, to come in through the surf west of the river mouth.",
         ['rp_second'], E_barrage() + [ev('ENTER', force='j_second', to='surf_out', frm='east_beach', s=0.4, e=1)]),
       S("It charged when the fire lifted. Machine guns along the beach and canister broke the attack up.", ['rp_second'],
         [e for e in E_surf() if e['kind'] != 'ENTER']),
       S("About 04:00 American howitzers began to fall on the point, and again at 05:15. The far bank juts out beside it, and from there the Marines fired into Ichiki's men from the flank.",
         ['rp_arty', 'rp_hold'], E_arty(), fr=frame('pt_view', 1.0), caveat="Zimmerman's hours; Miller has the first concentration at 04:03 and more at 05:15, 07:22, 07:42 and 08:51."),
     ]},
     {'title': 'Shut in', 'when': '21 August, daybreak to 14:00', 'light': 'DAY', 'frame': frame('env_view', 3.3), 'shots': [
       S("The staff at Rabaul had put the Americans at perhaps two thousand men. There were about ten thousand Marines on the island, and Ichiki had pitted one battalion against five.",
         ['J:c083', 'c103', 'c117'], E_march(), caveat="Five battalions is Zimmerman's reckoning of the infantry holding Lunga Point.",
         advice=('OPS', 'ops_estimate', 'The staff at Rabaul put the enemy at perhaps two thousand men', 'WRONG'),
         tally=[('Marines on Guadalcanal', 'about 10,000', US)]),
       S("The American reserve battalion crossed the dry upper bed of the stream before 07:00 and turned north, behind him. It was the battalion his maps had shown out of its positions.",
         ['rp_cross', 'c082', 'J:c049', 'c072'], E_north(), caveat="Zimmerman puts the crossing 3,000 yards inland."),
       S("Its right-hand company struck a Japanese platoon at the mouth of the next stream to the east. By 14:00 the detachment was shut into the point: the river, the beach, and the Americans across its left and rear.",
         ['rp_blockfour', 'c093'], E_blockfour(0.5) + E_shut(0.5)),
       S("Some tried to get away through the surf. A group that broke out to the east met the company on the beach, and fighters that had reached the airfield only the day before strafed it.",
         ['rp_breakout', 'c084'], E_breakout(), fr=frame('pt_view', 1.5)),
     ]},
     {'title': 'The end on the point', 'when': '21 August, 15:00 to 17:00', 'light': 'DAY', 'frame': frame('pt_view', 1.1), 'shots': [
       S("At 15:00 tanks came over the sandspit into what was now the rear, firing canister and machine guns. Two were disabled; the rest came on.",
         ['c094', 'rp_end'], E_tanks(0.6) + [ev('LOSS', force='m_tanks', severity='LIGHT', s=0.6, e=0.8),
           ev('MOVE', force='m_ab', to='ab3', front=('ab3_a', 'ab3_b'), s=0.5, e=0.9), ev('MOVE', force='m_c', to='c3', front=('c3_a', 'c3_b'), s=0.5, e=0.9),
           ev('LOSS', force='j_main', severity='RUINOUS', s=0.8, e=1)], caveat=TANKS),
       S("By 17:00 it was finished. Nearly eight hundred of Ichiki's men were dead and fifteen were prisoners.", ['rp_end', 'c095', 'rp_arms'], E_over(), caveat=DEAD,
         tally=[('Japanese killed', 'nearly 800', JP), ('Prisoners', '15', JP), ('Marines killed', '34', US)]),
       S("Ichiki was dead. Little more than a hundred survivors made their way back towards Taivu Point.", ['c139', 'c137', 'c099', 'rp_survivors', 'rp_marine_losses'],
         [ev('FALL', name='Colonel Ichiki', fate='KILLED', at='point', s=0, e=0.4), ev('ENTER', force='j_surv', to='jungle', frm='ab_mid', s=0.3, e=0.7), ev('LEAVE', force='j_surv', to='east_in', s=0.7, e=1)],
         fr=frame('env_view', 3.3), caveat=ICHIKI + " The survivors are Japanese Monograph No. 45's count; Miller says 130. " + LOSSES),
       S("The second echelon, planned to land on the twenty-second, did not land: contact with the advance unit was lost, and the landing was put off.", ['c125', 'c105'],
         [ev('NOTE', at='taivu', text='Second echelon: landing postponed')], fr=frame('isl_view', 46)),
     ]},
    ]
    return {
      'title': 'The river mouth, 21 August',
      'otherwise': {'text': "That is not the order history records. Ichiki attacked at once, at the river mouth, without waiting for his second echelon to land. "
                            "His orders were to quickly recapture and maintain the airfield, and his unit was encouraged by reports that the enemy was withdrawing to Tulagi.",
                    'claims': [cid(b, c) for c in ('c079', 'c078', 'c114', 'c113')]},
      'forces': forces_for(b), 'ground': ground_for(b), 'scenes': scenes,
      'result': {'text': "Ichiki's first echelon was destroyed at the river mouth on 21 August: nearly 800 killed, and its commander dead.", 'claims': [cid(b, c) for c in ('c095', 'c139')]},
    }

def landing():
    b = C
    S = lambda *a, **k: shot(b, *a, **k)
    on_field = [ev('ENTER', force='m_spit', to='sp_pos', front=('sp_a', 'sp_b'), s=0, e=0.05), ev('ENTER', force='m_gun', to='gun', s=0, e=0.05),
                ev('ENTER', force='m_river', to='rv_pos', front=('rv_a', 'rv_b'), s=0, e=0.05), ev('ENTER', force='m_beach', to='bch_pos', front=('bch_a', 'bch_b'), s=0, e=0.05),
                ev('ENTER', force='m_g', to='g_res', s=0, e=0.05), ev('ENTER', force='m_arty', to='arty', s=0, e=0.05), ev('ENTER', force='m_ab', to='reserve', s=0, e=0.05)]
    scenes = [
     {'title': 'Six destroyers', 'when': '13 to 18 August', 'light': 'DAY', 'frame': frame('sea_view', 2500), 'shots': [
       S("Hyakutake did not wait for the Kawaguchi brigade, which he had no ships to carry. The Ichiki detachment had reached Truk on the twelfth, and he ordered its advance unit to Guadalcanal at once.",
         ['L:c011', 'L:c006', 'L:c016'], [ev('NOTE', at='rabaul', text='Seventeenth Army: Ichiki goes first'), ev('HOLD', force='j_dd')],
         advice=('INTEL', 'intel_enemy', 'If this landing is only the spearhead of a large counter-offensive, then victory or defeat hangs in the balance', 'UNHEEDED')),
       S("On the evening of the fifteenth Admiral Tanaka, loading at Truk, was told to take nine hundred officers and men to Guadalcanal at once. He called the order utterly unreasonable.",
         ['rp_tanaka_order'], [ev('NOTE', at='truk', text="Tanaka: 'utterly unreasonable'"), ev('HOLD', force='j_dd')],
         caveat="Tanaka's own later account, quoted in the Marine history."),
       S("One infantry battalion and an engineer company, with Ichiki himself, went south in six destroyers.", ['L:c016', 'c057'],
         [ev('MOVE', force='j_dd', to='dd_off', via=['sea_n'])],
         caveat="Japanese Monograph No. 45 has them leave Truk for Guadalcanal; Miller says they sailed by way of Rabaul. No source used gives the route, and the track is drawn straight.",
         tally=[("Ichiki's advance unit", '900 to 1,000', JP)]),
     ]},
     {'title': 'Taivu Point', 'when': '18 August, night', 'light': 'NIGHT', 'frame': frame('isl_view', 46), 'shots': [
       S("Late on the night of the eighteenth the destroyers put Ichiki ashore at Taivu Point, twenty-two air miles east of the Lunga.", ['c060', 'c113'],
         [ev('MOVE', force='j_dd', to='taivu_sea', s=0, e=0.5), ev('ENTER', force='j_main', to='taivu', frm='taivu_sea', s=0.5, e=1)]),
       S("He did not wait for the rest of his detachment. Encouraged by reports that the Americans were withdrawing to Tulagi, the advance unit marched west at once.", ['c113'],
         [ev('LEAVE', force='j_dd', to='indisp', s=0, e=0.6), ev('MOVE', force='j_main', to='taivu_w', s=0.2, e=1)], caveat="Japanese Monograph No. 45."),
     ]},
     {'title': 'Koli Point', 'when': '19 August, about noon', 'light': 'DAY', 'frame': frame('koli_view', 7), 'shots': [
       S("Ichiki sent a party ahead to explore the ground between his landing place and the American positions. About noon on the nineteenth a Marine patrol surprised it near Koli Point, between the road and the beach.",
         ['c080', 'c041', 'c064', 'rp_brush'],
         [ev('ENTER', force='j_recon', to='koli_e', frm='tetere', s=0, e=0.6), ev('ENTER', force='m_brush', to='koli_w', frm='lunga_dir', s=0, e=0.6), ev('FIRE', force='m_brush', target='j_recon', weapon='RIFLES', s=0.6, e=1)]),
       S("In fifty-five minutes thirty-one of the thirty-four were dead, and the Marines had their maps and papers. The landing was discovered, and Ichiki decided to attack at once.",
         ['rp_brush', 'c041', 'c106', 'c079'],
         [ev('MOVE', force='m_brush', to='koli', pace='CHARGE', s=0, e=0.3), ev('CLASH', forces=['m_brush', 'j_recon'], s=0.3, e=0.6), ev('LOSS', force='j_recon', remaining=3, s=0.3, e=0.6),
          ev('DESTROY', force='j_recon', how='DESTROYED', s=0.6, e=0.7), ev('LEAVE', force='m_brush', to='lunga_dir', s=0.7, e=1)],
         caveat="Zimmerman: three escaped into the jungle, and the patrol lost three killed and three wounded. That Ichiki attacked at once because he had been discovered is Miller's reading ('apparently').",
         tally=[('Reconnaissance party', '31 of 34 killed', JP)]),
       S("By the night of the twentieth his men were on the east bank of the Ilu, on the point of land at its mouth.", ['c078', 'c077'],
         [ev('MOVE', force='j_main', to='point', via=['tetere', 'koli', 'east_in'])] + on_field, fr=frame('isl_view', 46)),
     ]},
     {'title': 'The river mouth', 'when': '21 August, 03:10', 'light': 'NIGHT', 'frame': frame('mouth_view', 0.9), 'shots': [
       S("At 03:10 some two hundred men rushed the sandspit at the river mouth. Machine guns and a gun firing canister cut most of them down, and the few who got across were killed or driven back.",
         ['c089', 'c091', 'rp_lodgment', 'rp_hour'], [dict(e, start=round(e['start'] * 0.5, 2), end=round(e['end'] * 0.5, 2)) for e in E_rush()] + E_lodgment(0.5), caveat=HOUR),
       S("Ichiki's mortars and guns opened, and a second company waded out beyond the breakers to come in through the surf. Machine guns and canister broke it up.",
         ['rp_second'], E_barrage(0.5) + E_surf(0.3)),
       S("Rabaul had judged the Americans a reconnaissance in force of perhaps two thousand men. There were ten thousand nine hundred on Guadalcanal, and their howitzers were now falling on the point.",
         ['L:c032', 'L:c095', 'rp_arty'], E_arty(), fr=frame('pt_view', 1.4), caveat="The howitzers fired from about 04:00 (Zimmerman; Miller says 04:03).",
         advice=('INTEL', 'intel_enemy', 'this is a reconnaissance in force, of perhaps two thousand men', 'WRONG'),
         tally=[('Americans on Guadalcanal', '10,900', US)]),
     ]},
     {'title': 'Daylight', 'when': '21 August, 07:00 to 17:00', 'light': 'DAY', 'frame': frame('env_view', 3.6), 'shots': [
       S("At daylight the Americans' reserve battalion went upstream, crossed the dry bed of the river before 07:00 and came north behind him.",
         ['rp_cross', 'c082', 'c093'],
         [ev('MOVE', force='m_ab', to='ab_mid', via=['up_w', 'cross']), ev('ENTER', force='m_c', to='c_mid', frm='cross', s=0.5, e=1), ev('ENTER', force='m_d', to='d_post', frm='cross', s=0.5, e=1),
          ev('NOTE', at='cross', text='Dry stream bed: crossed before 07:00')]),
       S("By 14:00 the detachment was shut into the point, between the river, the beach and the Americans. Those who broke out to the east were met on the beach and strafed by fighters that had landed only the day before.",
         ['rp_blockfour', 'c093', 'rp_breakout', 'L:c104'],
         [ev('MOVE', force='m_c', to='c2', front=('c2_a', 'c2_b'), via=['bf_s'], s=0, e=0.45), ev('MOVE', force='m_ab', to='ab2', front=('ab2_a', 'ab2_b'), s=0, e=0.45)]
         + [dict(e, start=round(0.45 + e['start'] * 0.55, 2), end=round(0.45 + e['end'] * 0.55, 2)) for e in E_breakout()]),
       S("At 15:00 tanks crossed the sandspit into the rear of the position, firing canister and machine guns. By 17:00 it was over.", ['c094', 'rp_end'],
         E_tanks(0.6) + [ev('MOVE', force='m_ab', to='ab3', front=('ab3_a', 'ab3_b'), s=0.5, e=0.9), ev('MOVE', force='m_c', to='c3', front=('c3_a', 'c3_b'), s=0.5, e=0.9),
                         ev('LOSS', force='j_main', severity='RUINOUS', s=0.75, e=1)], fr=frame('pt_view', 1.4), caveat=TANKS),
       S("Nearly eight hundred of Ichiki's men were dead, and Ichiki with them. Little more than a hundred survivors fell back towards Taivu Point.",
         ['c095', 'L:c133', 'c139', 'c137', 'rp_survivors', 'rp_marine_losses', 'rp_arms'],
         [e for e in E_over()] + [ev('FALL', name='Colonel Ichiki', fate='KILLED', at='point', s=0.1, e=0.5), ev('ENTER', force='j_surv', to='jungle', frm='ab_mid', s=0.5, e=0.8), ev('LEAVE', force='j_surv', to='east_in', s=0.8, e=1)],
         caveat=DEAD + ' ' + ICHIKI + ' The Marines lost 34 killed and 75 wounded (Miller: 35 killed).',
         tally=[('Japanese killed', 'nearly 800', JP), ('Survivors', 'little more than 100', JP), ('Marines killed', '34', US)]),
       S("The modest force, sent quickly, had overwhelmed no one. It never seriously threatened the airfield.", ['L:c157', 'L:c033'],
         [ev('NOTE', at='henderson', text='The airfield: never seriously threatened')], fr=frame('isl_view', 46), caveat="Miller's judgment.",
         advice=('INTEL', 'intel_enemy', 'a modest force sent quickly can overwhelm them', 'WRONG')),
     ]},
    ]
    return {
      'title': 'Ichiki goes first',
      'otherwise': {'text': "That is not the order history records. Hyakutake sent the advance unit of the Ichiki detachment at once: one infantry battalion and an engineer company, in six destroyers from Truk. "
                            "He had meant to send the Kawaguchi brigade first, but a shortage of ships prevented it, and his staff believed that only a small American force had landed.",
                    'claims': [cid(b, c) for c in ('L:c016', 'L:c011', 'L:c034')]},
      'forces': forces_for(b), 'ground': ground_for(b), 'scenes': scenes,
      'result': {'text': "Ichiki's advance unit landed at Taivu Point on 18 August and was destroyed at the mouth of the Ilu on the 21st, with nearly 800 dead.", 'claims': [cid(b, c) for c in ('c060', 'c095', 'L:c133')]},
    }

# Forces a telling does without (16 at most): its fire and fighting pass to the force named, or go.
DROP = {A: {'m_d': None}, B: {'m_d': None, 'j_guns': 'j_main'}, C: {'m_d': None, 'm_g': 'm_spit', 'j_guns': 'j_main', 'm_river': 'm_spit'}}
def thin(rep, drop):
    rep['forces'] = [f for f in rep['forces'] if f['forceId'] not in drop]
    for sc in rep['scenes']:
        for sh in sc['shots']:
            out = []
            for e in sh['events']:
                e = dict(e)
                if e.get('force') in drop:
                    r = drop[e['force']]
                    if r is None or e['kind'] not in ('FIRE', 'HOLD'): continue
                    e['force'] = r
                if e.get('target') in drop:
                    if drop[e['target']] is None: continue
                    e['target'] = drop[e['target']]
                if 'forces' in e:
                    fs = []
                    for f in e['forces']:
                        f = drop.get(f, f) if f in drop else f
                        if f and f not in fs: fs.append(f)
                    if len(fs) < 2: continue
                    e['forces'] = fs
                out.append(e)
            sh['events'] = out
    return rep

for b, tell in ((A, allied), (B, japanese), (C, landing)):
    rep = thin(tell(), DROP[b])
    used = set(re.findall(r'"@([a-z0-9_]+)"', json.dumps(rep)))
    allp = places_for(b)
    out = {'briefingId': b, 'places': {k: allp[k] for k in allp if k in used}, 'replay': rep}
    miss = used - set(allp)
    assert not miss, miss
    open(f'{ROOT}{b}/replay.json', 'w').write(json.dumps(out, indent=1, ensure_ascii=False) + '\n')
    shots = [s for sc in rep['scenes'] for s in sc['shots']]
    print(b, len(rep['scenes']), 'scenes', len(shots), 'shots', sum(len(s['text'].split()) for s in shots), 'words', len(rep['forces']), 'forces')
for b in CHANGED: save(b, DOS[b]); print('claims copied into', b)
