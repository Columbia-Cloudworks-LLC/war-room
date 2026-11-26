#!/usr/bin/env python3
"""Writes research/cannae_216bc__carthaginian/replay.json and research/cannae_216bc__roman/replay.json.

One choreography, told twice. The battle is laid out in a frame fixed to the briefings' own plots
(Kromayer and Veith's lines, claims p06 and p07): `s` is kilometres along the Roman line from its
river end, `d` kilometres south of it, towards Hannibal's line. Only the camps, Cannae and Venusia
are places a source or gazetteer fixes; everything given by (s, d) is a formation or a track.

Run from the repo root:  python3 research/cannae_216bc__shared/replay/build_replays.py
then `npm run stage -- <briefingId>` for each.
"""
import json

# The Roman line as both briefings plot it: river end of the Roman cavalry to the far end of the allied cavalry.
O = (41.31253, 16.17743)
E_END = (41.29809, 16.22699)
KM_LAT, KM_LON = 111.2, 83.6
_e, _n = (E_END[1] - O[1]) * KM_LON, (E_END[0] - O[0]) * KM_LAT
_len = (_e * _e + _n * _n) ** 0.5
U = (_e / _len, _n / _len)          # along the Roman line, river end to far wing
N = (U[1], -U[0])                   # square to it, towards the Carthaginians (south)

FIELD = "formation or track only, laid out from the lines the briefing plots after Kromayer and Veith's map (claims p06, p07)"


def build(side):
    roman = side == 'roman'
    bid = f'cannae_216bc__{side}'
    R = 'FRIENDLY' if roman else 'ENEMY'
    C = 'ENEMY' if roman else 'FRIENDLY'
    places = {}

    def fixed(key, lat, lon, label, frm):
        places[key] = {"lat": lat, "lon": lon, "label": label, "from": frm}
        return '@' + key

    def P(key, s, d, label, frm=FIELD):
        east, north = s * U[0] + d * N[0], s * U[1] + d * N[1]
        places[key] = {"lat": round(O[0] + north / KM_LAT, 5), "lon": round(O[1] + east / KM_LON, 5), "label": label, "from": frm}
        return '@' + key

    def line(key, s0, s1, d0, d1, label):
        """A front: returns (centre, [end, end])."""
        return P(key, (s0 + s1) / 2, (d0 + d1) / 2, label), [P(key + '_a', s0, d0, label), P(key + '_b', s1, d1, label)]

    feat = "the briefing's plotted feature (Kromayer and Veith's map, claim p05)"
    camp_large = fixed('camp_large', 41.33355, 16.16506, 'Larger Roman camp', feat)
    camp_small = fixed('camp_small', 41.31736, 16.19224, 'Smaller Roman camp', feat)
    camp_hann = fixed('camp_hannibal', 41.31394, 16.13466, "Hannibal's camp", feat)
    cannae = fixed('cannae', 41.296607, 16.1512848, 'Cannae', 'gazetteer.md (claim s38)')
    venusia = fixed('venusia', 40.961323, 15.814863, 'Venusia', 'gazetteer.md (claim s40)')
    ford1 = fixed('ford1', 41.32431, 16.17917, 'The crossing', "the briefing's plotted route (Kromayer and Veith's map, claim p06)")
    river = fixed('river_canne', 41.306339, 16.1457771, 'The Aufidus', 'gazetteer.md (the Ofanto nearest Canne; the modern channel)')
    far = fixed('far_view', 41.13, 16.0, 'Between Cannae and Venusia', 'camera only')
    camps_view = fixed('camps_view', 41.3205, 16.163, 'The camps', 'camera only')

    def off(key, base, dlat, dlon, label):
        b = places[base[1:]]
        return fixed(key, round(b['lat'] + dlat, 5), round(b['lon'] + dlon, 5), label, f'beside {b["label"]}: {FIELD.split(",")[0]}')

    # --- the two lines -------------------------------------------------------------------------
    RL = {  # forceId: (s0, s1)
        'rcav': (0.0, 1.15), 'rfr': (1.2, 1.85), 'rfc': (1.9, 2.55), 'rfl': (2.6, 3.25), 'acav': (3.3, 4.44)}
    CL = {'hcav': (-0.1, 1.05), 'afl': (1.1, 1.5), 'cl': (1.5, 2.2), 'cr': (2.2, 2.9), 'afr': (2.9, 3.3), 'num': (3.35, 4.4)}
    LABEL = {
        'rcav': 'Roman horse (Paullus)', 'rfr': 'Roman foot, right', 'rfc': 'Roman foot, centre (Servilius)', 'rfl': 'Roman foot, left',
        'acav': 'Allied horse (Varro)', 'rguard': 'Camp guard', 'hcav': 'Spanish and Celtic horse (Hasdrubal)', 'afl': 'Africans',
        'cl': 'Spaniards and Celts', 'cr': 'Spaniards and Celts', 'afr': 'Africans', 'num': 'Numidian horse',
        'hguard': "Hannibal's camp guard", 'fug': 'Fugitives'}
    r_line = {k: line(k + '0', a, b, 0, 0, LABEL[k] + ', in line') for k, (a, b) in RL.items()}
    c_line = {k: line(k + '0', a, b, 1.35, 1.35, LABEL[k] + ', in line') for k, (a, b) in CL.items()}
    mid = P('mid', 2.2, 0.7, 'Between the lines')
    pocket = P('pocket', 2.2, 1.3, 'The centre')

    def force(fid, alleg, kind, claims, position=None, front=None, strength=None, feature=None):
        f = {"forceId": fid, "label": LABEL[fid], "allegiance": alleg, "kind": kind}
        if strength: f["strength"] = strength
        if position: f["position"] = position
        if front: f["front"] = front
        if feature: f["featureId"] = feature
        f["claims"] = claims
        return f

    # Where each body waits before it marches. Carthaginians: round their camp, in both tellings.
    c_start = {
        'hcav': off('hcav_camp', camp_hann, -0.0030, 0.0040, 'Spanish and Celtic horse, in camp'),
        'afl': off('afl_camp', camp_hann, -0.0005, 0.0050, 'Africans, in camp'),
        'cl': off('cl_camp', camp_hann, 0.0020, 0.0030, 'Spaniards and Celts, in camp'),
        'cr': off('cr_camp', camp_hann, 0.0030, -0.0005, 'Spaniards and Celts, in camp'),
        'afr': off('afr_camp', camp_hann, 0.0010, -0.0040, 'Africans, in camp'),
        'num': off('num_camp', camp_hann, -0.0030, -0.0020, 'Numidian horse, in camp'),
    }
    r_start = {
        'rcav': off('rcav_camp', camp_large, -0.0035, 0.0030, 'Roman horse, in camp'),
        'rfr': off('rfr_camp', camp_large, -0.0010, 0.0050, 'Roman foot, in camp'),
        'rfc': off('rfc_camp', camp_large, 0.0025, 0.0040, 'Roman foot, in camp'),
        'acav': off('acav_camp', camp_large, 0.0035, -0.0010, 'Allied horse, in camp'),
        'rfl': camp_small,
    }
    rguard_at = off('rguard_camp', camp_large, -0.0005, -0.0035, 'Camp guard')

    forces = []
    rc = {'rcav': ['s13', 's14'], 'rfr': ['s13', 's08'], 'rfc': ['s13', 's14', 's08'], 'rfl': ['s13', 's08'], 'acav': ['s13', 's14']}
    rfeat = {'rcav': 'front_roman_cav', 'rfr': 'front_roman_inf', 'acav': 'front_allied_cav'}
    for k in RL:
        kind = 'CAVALRY' if k in ('rcav', 'acav') else 'INFANTRY'
        if roman: forces.append(force(k, R, kind, rc[k], position=r_start[k], feature=rfeat.get(k)))
        else: forces.append(force(k, R, kind, rc[k], position=r_line[k][0], front=r_line[k][1], feature=rfeat.get(k)))
    forces.append(force('rguard', R, 'INFANTRY', ['s30'], position=rguard_at, strength=10000))
    cc = {'hcav': ['s16', 's18'], 'afl': ['s16', 's19'], 'cl': ['s16', 's17', 's18'], 'cr': ['s16', 's17'], 'afr': ['s16', 's19'], 'num': ['s16']}
    cfeat = {} if roman else {'hcav': 'front_punic_cav', 'cl': 'front_punic_inf', 'num': 'front_numidians'}
    for k in CL:
        forces.append(force(k, C, 'CAVALRY' if k in ('hcav', 'num') else 'INFANTRY', cc[k], position=c_start[k], feature=cfeat.get(k)))
    forces.append(force('hguard', C, 'INFANTRY', ['rp_camp'], position=camp_hann))
    forces.append(force('fug', R, 'INFANTRY', ['rp_livy_flight'], strength=7000))

    # --- event helpers -------------------------------------------------------------------------
    def span(e, t):
        if t: e["start"], e["end"] = t
        return e

    def move(f, to, front=None, pace=None, via=None, t=None):
        e = {"kind": "MOVE", "force": f, "to": to}
        if via: e["via"] = via
        if front: e["front"] = front
        if pace: e["pace"] = pace
        return span(e, t)

    def mline(f, key, s0, s1, d0, d1, label, pace=None, via=None, t=None):
        c, fr = line(key, s0, s1, d0, d1, label)
        return move(f, c, fr, pace, via, t)

    def clash(fs, t=None): return span({"kind": "CLASH", "forces": fs}, t)
    def loss(f, sev, t=None): return span({"kind": "LOSS", "force": f, "severity": sev}, t)
    def fire(f, target=None, at=None, t=None):
        e = {"kind": "FIRE", "force": f, "weapon": "SPEARS"}
        if target: e["target"] = target
        if at: e["at"] = at
        return span(e, t)
    def note(at, text, start=None):
        e = {"kind": "NOTE", "at": at, "text": text}
        if start is not None: e["start"] = start
        return e
    def tally(label, value, who): return {"label": label, "value": value, "allegiance": who}

    def shot(text, claims, events, caveat=None, advice=None, tallies=None, frame=None):
        s = {"text": text}
        if caveat: s["caveat"] = caveat
        s["claims"] = claims
        if frame: s["frame"] = frame
        s["events"] = events
        if tallies: s["tally"] = tallies
        if advice: s["advice"] = advice
        return s

    T = TEXT[side]
    SITE = ("Where the battle was fought is disputed: on the right bank of the Aufidus below Cannae (Kromayer, whose map the plots follow), "
            "or on the left bank. The lines are placed by the briefing's own plots; formations and tracks are approximate.")
    roman_tally = [tally('Roman foot, in all', 'about 80,000 (Polybius)', R), tally('Roman horse', 'rather more than 6,000 (Polybius)', R),
                   tally('Left in the Roman camp', '10,000 foot (Polybius)', R)]
    punic_tally = [tally("Hannibal's foot", 'not much over 40,000 (Polybius); 40,000 (Livy)', C), tally("Hannibal's horse", 'about 10,000 (Polybius, Livy)', C)]
    FACING = "The facing is Polybius's (Romans south, Carthaginians north); the Roberts translation of Livy prints it the other way round."
    NUMBERS = "The figures are Polybius's. Livy says his authorities vary so much on the Roman numbers that he will hardly assert anything as certain."

    # Carthaginian deployment: over the river in two places, into one straight line, then the crescent.
    via_a, via_b = [river], [P('ford2', -0.9, 0.2, 'A second crossing', 'track only: Polybius says Hannibal crossed in two places and does not say where (claim k09)')]
    def punic_cross(t=None):
        return [move(k, c_line[k][0], c_line[k][1], via=(via_a if k in ('hcav', 'afl', 'cl') else via_b), t=t) for k in CL]
    crescent = [mline('cl', 'cl1', 1.5, 2.2, 1.25, 0.8, 'Spaniards and Celts, the crescent'), mline('cr', 'cr1', 2.2, 2.9, 0.8, 1.25, 'Spaniards and Celts, the crescent')]

    scenes = []
    if roman:
        s1 = [
            shot(T['cross'], ['s12', 'p08', 's07', 'p01', 'p02'],
                 [move(k, P(k + '_over', (a + b) / 2, -0.25, LABEL[k] + ', over the river'), via=[ford1]) for k, (a, b) in RL.items() if k != 'rfl']
                 + [move('rfl', P('rfl_over', 2.92, -0.25, LABEL['rfl'] + ', from the smaller camp'))],
                 caveat=SITE + " Polybius has Varro cross just after sunrise on his day of command; Livy adds that he gave the signal without consulting Paullus. Which part of the line the men of the smaller camp formed is not recorded: they are drawn on the left.",
                 advice={"advisorRole": "OPS", "nodeId": "ops_ground", "said": "I am against attacking him here.", "verdict": "UNHEEDED"}),
            shot(T['roman_line'], ['s13', 's14', 's30', 's04', 's15'],
                 [move(k, r_line[k][0], r_line[k][1]) for k in RL] + [note(camp_large, 'Ten thousand left in camp', 0.6)],
                 caveat=FACING + " " + NUMBERS + " Polybius puts both consuls of the year before in the centre; Livy has Servilius alone there and Atilius sent back to Rome.",
                 tallies=roman_tally),
            shot(T['punic_line'], ['k09', 's16', 's18', 's19', 's05'], punic_cross(),
                 caveat="Polybius names Hanno on Hannibal's right, Livy Maharbal. Where the two crossings were is not recorded.", tallies=punic_tally),
            shot(T['crescent'], ['s17'], crescent, caveat="The crescent and its purpose are Polybius's. It is drawn here as two straight halves meeting at a point."),
        ]
    else:
        s1 = [
            shot(T['cross'], ['k09', 'k06', 'p01', 'p02'],
                 [move(k, P(k + '_over', (CL[k][0] + CL[k][1]) / 2, 1.9, LABEL[k] + ', over the river'), via=(via_a if k in ('hcav', 'afl', 'cl') else via_b)) for k in CL],
                 caveat=SITE + " Where the two crossings were is not recorded."),
            shot(T['punic_line'], ['s16', 's18', 's19', 's05', 's15'], [move(k, c_line[k][0], c_line[k][1]) for k in CL],
                 caveat=FACING + " Polybius names Hanno on the right, Livy Maharbal. " + NUMBERS, tallies=punic_tally),
            shot(T['crescent'], ['s17'], crescent, caveat="The crescent and its purpose are Polybius's. It is drawn here as two straight halves meeting at a point."),
            shot(T['roman_line'], ['s13', 's14', 's04', 's30'],
                 [note(r_line['rcav'][0], 'Paullus'), note(r_line['acav'][0], 'Varro'), note(r_line['rfc'][0], 'Maniples massed deep'), note(camp_large, 'Ten thousand left in camp', 0.5)],
                 caveat=NUMBERS + " The ten thousand left in the Roman camp are known from Polybius, in hindsight.", tallies=roman_tally),
        ]
    scenes.append({"title": "The crossing" if roman else "Over the river", "when": "2 August 216 BC, just after sunrise", "light": "DAY",
                   "frame": {"center": P('view1', 0.7, 0.3, 'The plain below Cannae', 'camera only'), "spanKm": 8}, "shots": s1})

    # --- scene 2: light troops, and the horse by the river ---------------------------------------
    riverbank = P('rcav_flight', 0.35, -0.9, 'Along the river', "track only: Polybius says the Roman horse were driven along the river (claim rp_cav_river); which way is not recorded")
    scenes.append({"title": "The horse by the river", "when": "2 August, the battle opens", "light": "DAY", "shots": [
        shot(T['light'], ['rp_light'], [fire('rfc', at=mid), fire('cl', at=mid), fire('cr', at=mid), fire('rfr', at=mid), fire('rfl', at=mid)],
             caveat="Polybius and Livy both open with the light-armed troops. They are not drawn as bodies of their own: the missiles fly from the lines behind them.",
             frame={"center": P('view2', 2.2, 0.7, 'The field', 'camera only'), "spanKm": 5}),
        shot(T['cav_meet'], ['s24'],
             [mline('hcav', 'hcav1', 0.0, 1.1, 0.09, 0.09, 'Spanish and Celtic horse, the charge', pace='CHARGE', t=(0, 0.5)), clash(['hcav', 'rcav'], (0.5, 1))],
             caveat="Polybius says the men dismounted and fought man to man; Livy that the river on one side and the foot on the other left no room to manoeuvre, and that riders dragged each other from their horses.",
             frame={"center": P('view3', 0.6, 0.0, 'The river wing', 'camera only'), "spanKm": 2.6}),
        shot(T['cav_break'], ['rp_cav_river'],
             [clash(['hcav', 'rcav'], (0, 0.45)), loss('rcav', 'RUINOUS', (0.1, 0.55)), loss('hcav', 'LIGHT', (0.1, 0.5)),
              span({"kind": "ROUT", "force": "rcav", "to": riverbank}, (0.45, 1)), move('hcav', P('hcav2', 0.45, -0.45, 'Spanish and Celtic horse, in pursuit'), pace='CHARGE', t=(0.55, 1))],
             caveat="Polybius: most were killed in the melee and the rest driven along the river. Livy says only that the Roman horse were repulsed and fled. The direction of the flight is not recorded.",
             frame={"center": '@view3', "spanKm": 2.6}),
    ]})

    # --- scene 3: the centre -------------------------------------------------------------------
    WIND = " Livy adds that a wind, the Vulturnus, blew dust into the Romans' faces; Polybius does not mention it, and Kromayer judges the notice apocryphal."
    adv_reserve = None if roman else {"advisorRole": "OPS", "nodeId": "ops_line", "said": "The Spaniards and Celts are to begin the action, and the Africans are to be the reserve.", "verdict": "BORNE_OUT"}
    scenes.append({"title": "The crescent gives" if not roman else "The centre drives in", "when": "2 August, as the lines close", "light": "DAY",
                   "frame": {"center": P('view4', 2.2, 1.0, 'The centre of the field', 'camera only'), "spanKm": 3.4}, "shots": [
        shot(T['foot_meet'], ['rp_cav_river', 'rp_ranks', 's21'],
             [mline(k, k + '1', a, b, 0.72, 0.72, LABEL[k] + ', advancing', t=(0, 0.6)) for k, (a, b) in RL.items() if k.startswith('rf')] + [clash(['rfc', 'cl', 'cr'], (0.6, 1))],
             caveat=WIND.strip()),
        shot(T['give_way'], ['s25', 'rp_ranks'],
             [clash(['rfc', 'cl', 'cr'], (0, 0.4)), loss('cl', 'HEAVY', (0.1, 0.6)), loss('cr', 'HEAVY', (0.1, 0.6)),
              mline('cl', 'cl2', 1.5, 2.2, 1.42, 1.75, 'Spaniards and Celts, giving ground', pace='WITHDRAW', t=(0.35, 1)),
              mline('cr', 'cr2', 2.2, 2.9, 1.75, 1.42, 'Spaniards and Celts, giving ground', pace='WITHDRAW', t=(0.35, 1)),
              mline('rfc', 'rfc2', 1.9, 2.55, 1.1, 1.1, 'Roman foot, pressing on', t=(0.45, 1))],
             caveat="Polybius: borne down by the weight of the legions, they gave way and fell back, breaking up the crescent. Livy has them fall back until the line was hollow, and then run."),
        shot(T['crowd_in'], ['s25'],
             [mline('rfr', 'rfr3', 1.62, 1.98, 1.3, 1.55, 'Roman foot, crowding to the centre'), mline('rfc', 'rfc3', 2.0, 2.4, 1.62, 1.62, 'Roman foot, deep in the centre'),
              mline('rfl', 'rfl3', 2.42, 2.78, 1.55, 1.3, 'Roman foot, crowding to the centre'), clash(['rfc', 'cl', 'cr'], (0.6, 1)),
              note(c_line['afl'][0], 'Africans on the flank', 0.6), note(c_line['afr'][0], 'Africans on the flank', 0.6)],
             caveat="Polybius: the maniples had crowded up from the wings to the centre, and went so far that they had the Africans on both flanks, as Hannibal had designed.",
             advice=adv_reserve),
        shot(T['paullus_centre'], ['rp_paullus', 's18'], [clash(['rfc', 'cl', 'cr']), note(pocket, 'Paullus', 0.2), note(P('hannibal_at', 2.2, 1.95, 'Hannibal, with the centre'), 'Hannibal', 0.4)],
             caveat="Polybius says Paullus came out of the cavalry fight safe and sound; Livy says a sling bullet had wounded him badly at the start. The marks show only that both men were in the centre."),
    ]})

    # --- scene 4: the trap ---------------------------------------------------------------------
    adv_tricks = {"advisorRole": "INTEL", "nodeId": "intel_enemy", "said": "But he is a man of tricks.", "verdict": "BORNE_OUT"} if roman else None
    if roman: adv_cav = {"advisorRole": "OPS", "nodeId": "ops_ground", "said": "The ground round us is flat and treeless, and the enemy is our superior in cavalry.", "verdict": "BORNE_OUT"}
    else: adv_cav = {"advisorRole": "OPS", "nodeId": "ops_ground", "said": "a battle on ground made for the movements of cavalry, the arm in which we have never yet been beaten", "verdict": "BORNE_OUT"}
    acav_flight = P('acav_flight', 5.4, 0.0, 'The allied horse in flight', 'track only: no source gives the direction of the flight')
    scenes.append({"title": "The trap", "when": "2 August, the height of the battle", "light": "DAY",
                   "frame": {"center": P('view5', 2.3, 1.0, 'The field', 'camera only'), "spanKm": 3.6}, "shots": [
        shot(T['wheel'], ['rp_wheel', 's19'],
             [mline('afl', 'afl1', 1.55, 1.55, 0.95, 1.42, 'Africans, wheeled inward', pace='CHARGE', t=(0, 0.6)),
              mline('afr', 'afr1', 2.85, 2.85, 0.95, 1.42, 'Africans, wheeled inward', pace='CHARGE', t=(0, 0.6)),
              clash(['afl', 'rfr'], (0.6, 1)), clash(['afr', 'rfl'], (0.6, 1))],
             caveat="Polybius's account of the wheel: the right-hand Africans faced left, the left-hand faced right, 'the situation itself indicating to them how to act'. Livy has the two wings extend and close round the Roman rear."),
        shot(T['caught'], ['rp_wheel', 's25'],
             [mline('rfr', 'rfr4', 1.66, 1.66, 1.0, 1.45, 'Roman foot, turned to the flank', t=(0, 0.5)), mline('rfl', 'rfl4', 2.74, 2.74, 1.0, 1.45, 'Roman foot, turned to the flank', t=(0, 0.5)),
              clash(['afl', 'rfr']), clash(['afr', 'rfl']), clash(['rfc', 'cl', 'cr']), loss('rfr', 'HEAVY'), loss('rfl', 'HEAVY')],
             advice=adv_tricks),
        shot(T['numidians'], ['rp_numid'],
             [mline('num', 'num1', 3.4, 4.4, 0.45, 0.45, 'Numidian horse, skirmishing', t=(0, 0.45)), fire('num', target='acav', t=(0.4, 1)),
              mline('acav', 'acav1', 3.3, 4.44, 0.15, 0.15, 'Allied horse, drawn off', t=(0.5, 1))],
             frame={"center": P('view6', 3.9, 0.2, 'The far wing', 'camera only'), "spanKm": 2.8}),
        shot(T['hasdrubal_across'], ['s26'],
             [span({"kind": "DESTROY", "force": "rcav", "how": "DESTROYED"}, (0, 0.2)),
              mline('hcav', 'hcav3', 3.4, 4.4, -0.3, -0.3, 'Spanish and Celtic horse, behind the far wing', pace='CHARGE',
                    via=[P('hcav_v1', 1.0, -0.55, 'Behind the Roman line'), P('hcav_v2', 3.0, -0.6, 'Behind the Roman line')], t=(0, 0.75)),
              span({"kind": "ROUT", "force": "acav", "to": acav_flight}, (0.6, 1))],
             caveat="Polybius: Hasdrubal had cut up very nearly all the Roman horse by the river before he crossed, and the allied horse fled when they saw his charge coming. His track behind the Roman line, and the way the allied horse ran, are not recorded.",
             frame={"center": P('view7', 2.3, 0.2, 'The field', 'camera only'), "spanKm": 4.6}),
        shot(T['rear'], ['s26', 'rp_pursuit', 's31'],
             [move('num', P('num2', 5.0, 0.15, 'Numidian horse, in pursuit'), pace='CHARGE', t=(0, 0.6)),
              mline('hcav', 'hcav4', 1.8, 2.6, 0.98, 0.98, 'Spanish and Celtic horse, on the Roman rear', pace='CHARGE', t=(0, 0.6)),
              clash(['hcav', 'rfr', 'rfl'], (0.6, 1)), loss('acav', 'HEAVY', (0.3, 0.9))],
             caveat="Polybius, who judges that Hannibal's numerous cavalry contributed most to the victory. Livy adds a stratagem Polybius does not have: some 500 Numidians who pretended to desert and then fell on the Roman rear.",
             advice=adv_cav, frame={"center": '@view7', "spanKm": 4.6}),
    ]})

    # --- scene 5: the ring ---------------------------------------------------------------------
    adv_two = {"advisorRole": "INTEL", "nodeId": "intel_enemy", "said": "They confront him at more than two to one, and it would be strange to be beaten now.", "verdict": "WRONG"} if roman else None
    falls = [{"kind": "FALL", "name": "Lucius Aemilius Paullus, consul", "fate": "KILLED", "at": pocket},
             {"kind": "FALL", "name": "Gnaeus Servilius Geminus", "fate": "KILLED", "force": "rfc"}]
    if roman: falls.append({"kind": "FALL", "name": "Lucius Furius Bibulcus, quaestor", "fate": "KILLED", "force": "rfr"})
    dead = [tally('Roman dead', 'about 70,000 (Polybius); 45,500 foot and 2,700 horse (Livy); 50,000 (Plutarch)', R),
            tally("Hannibal's dead", 'about 4,000 Celts, 1,500 Spaniards and Africans, 200 horse (Polybius); as many as 8,000 (Livy)', C)]
    scenes.append({"title": "The ring", "when": "2 August, the end of the fight", "light": "DAY",
                   "frame": {"center": P('view8', 2.2, 1.35, 'The ring', 'camera only'), "spanKm": 2.4}, "shots": [
        shot(T['ring'], ['s27', 'rp_front'],
             [mline('cl', 'cl3', 1.72, 2.2, 1.72, 1.8, 'Spaniards and Celts, closing', t=(0, 0.5)), mline('cr', 'cr3', 2.2, 2.68, 1.8, 1.72, 'Spaniards and Celts, closing', t=(0, 0.5)),
              mline('afl', 'afl2', 1.62, 1.62, 1.0, 1.5, 'Africans, closing', t=(0, 0.5)), mline('afr', 'afr2', 2.78, 2.78, 1.0, 1.5, 'Africans, closing', t=(0, 0.5)),
              mline('hcav', 'hcav5', 1.8, 2.6, 1.02, 1.02, 'Spanish and Celtic horse, closing', t=(0, 0.5)),
              mline('rfr', 'rfr5', 1.75, 1.75, 1.12, 1.5, 'Roman foot, hemmed in', t=(0, 0.5)), mline('rfl', 'rfl5', 2.65, 2.65, 1.12, 1.5, 'Roman foot, hemmed in', t=(0, 0.5)),
              mline('rfc', 'rfc5', 1.9, 2.5, 1.6, 1.6, 'Roman foot, hemmed in', t=(0, 0.5)),
              clash(['rfr', 'afl', 'hcav']), clash(['rfl', 'afr']), clash(['rfc', 'cl', 'cr']),
              loss('rfr', 'RUINOUS'), loss('rfl', 'RUINOUS'), loss('rfc', 'RUINOUS')]),
        shot(T['paullus_falls'], ['s27', 's42', 's14'] + (['r03'] if roman else []), falls + [clash(['rfc', 'cl', 'cr']), clash(['rfr', 'afl', 'hcav']), clash(['rfl', 'afr'])],
             caveat="Polybius: Paullus fell in the thick of the fight after several dreadful wounds, and both consuls of the year before, Marcus Atilius and Gnaeus Servilius, died there. Livy lists Servilius, the quaestors and Minucius among the dead"
                    + (", but says Atilius had been sent back to Rome" if roman else "") + ", and has Paullus killed by a shower of missiles from men who did not know him."),
        shot(T['killed'], ['s27', 's28', 's29'],
             [span({"kind": "DESTROY", "force": k, "how": "DESTROYED"}, (0.2, 1)) for k in ('rfr', 'rfc', 'rfl')] + [loss('cl', 'LIGHT', (0, 0.5)), loss('cr', 'LIGHT', (0, 0.5))],
             caveat="The ancient counts disagree and none can be checked. Polybius gives about seventy thousand Roman dead; Livy 45,500 foot and 2,700 horse; Plutarch fifty thousand. For Hannibal's dead Polybius gives about 5,700 in three parts, most of them Celts; Livy reports it said that as many as 8,000 were gathered for burial.",
             tallies=dead, advice=adv_two),
        shot(T['varro'], ['rp_pursuit', 's28', 's40'],
             [loss('acav', 'RUINOUS', (0, 0.4)), span({"kind": "LEAVE", "force": "acav", "to": venusia}, (0.2, 1)), note(venusia, 'Varro escapes', 0.7)],
             caveat="Seventy horsemen reached Venusia with Varro in Polybius, about fifty in Livy. Polybius adds that about three hundred of the allied horse reached other cities.",
             tallies=[tally('With Varro to Venusia', '70 horsemen (Polybius); about 50 (Livy)', R)],
             frame={"center": far, "spanKm": 62}),
    ]})

    # --- scene 6: the camps --------------------------------------------------------------------
    before_camp = off('before_camp', camp_hann, 0.0035, 0.0075, "Before Hannibal's camp")
    relief = off('relief', camp_hann, 0.0020, 0.0120, "Hannibal's relief")
    scenes.append({"title": "The camps", "when": "2 August and the day after", "light": "DAY",
                   "frame": {"center": camps_view, "spanKm": 6.5}, "shots": [
        shot(T['camp_attack'], ['s30', 'rp_camp'],
             [move('rguard', before_camp, pace='CHARGE', t=(0, 0.6)), clash(['rguard', 'hguard'], (0.6, 1)), loss('hguard', 'LIGHT', (0.6, 1))],
             caveat="Polybius alone tells of this attack; he says it began when the battle opened. Paullus had left the ten thousand for the purpose."),
        shot(T['camp_relief'], ['rp_camp'],
             [move('cl', relief, pace='CHARGE', via=[river], t=(0, 0.55)), clash(['rguard', 'hguard', 'cl'], (0.5, 0.7)), loss('rguard', 'LIGHT', (0.5, 0.8)),
              span({"kind": "ROUT", "force": "rguard", "to": rguard_at}, (0.65, 1))],
             caveat="Polybius does not say which troops Hannibal brought: a body of the centre, where he commanded, is drawn. Two thousand killed is his figure.",
             tallies=[tally('Killed at the camp', '2,000 (Polybius)', R)]),
        shot(T['fugitives'], ['rp_livy_flight'],
             [{"kind": "ENTER", "force": "fug", "from": mid, "to": off('fug_camp', camp_small, -0.0012, 0.0010, 'Fugitives in the smaller camp')}, note(cannae, 'Fugitives surrounded', 0.5)],
             caveat="This is Livy: 7,000 men escaped to the smaller camp, 10,000 to the larger and about 2,000 to the village of Cannae, where Carthalo's cavalry surrounded them. Polybius has no such flight to the camps: his prisoners are the ten thousand of the camp guard, and he says only about three thousand foot escaped the field.",
             tallies=[tally('Fled to the camps and Cannae', '7,000, 10,000 and about 2,000 (Livy)', R)]),
        shot(T['surrender'], ['rp_livy_surrender', 'rp_camp', 's28'],
             [move('afr', off('before_small', camp_small, -0.0050, 0.0020, 'Before the smaller camp'), t=(0, 0.5)),
              span({"kind": "DESTROY", "force": "fug", "how": "SURRENDERED"}, (0.45, 0.8)), span({"kind": "DESTROY", "force": "rguard", "how": "CAPTURED"}, (0.6, 1)),
              note(camp_small, 'Surrendered', 0.6), note(camp_large, 'Surrendered', 0.8)],
             caveat="The surrender on the next day, the smaller camp first, is Livy's; he adds that 4,000 foot and 200 horse got away from the larger camp to Canusium before it gave in. Polybius says only that Hannibal shut the Romans up in their camp and afterwards made them prisoners, about ten thousand in all. Plutarch gives no fewer than ten thousand taken in the two camps. Which troops went against the smaller camp is not recorded.",
             tallies=[tally('Taken in the camps', 'about 10,000 (Polybius, Plutarch)', R), tally('Escaped to Canusium', '4,000 foot and 200 horse (Livy)', R)]),
    ]})

    replay = {"title": "The second of August", "otherwise": OTHERWISE[side], "forces": forces, "scenes": scenes, "result": RESULT[side]}
    out = {"briefingId": bid, "places": places, "replay": replay}
    path = f'research/{bid}/replay.json'
    json.dump(out, open(path, 'w'), indent=2, ensure_ascii=False)
    open(path, 'a').write('\n')
    n = sum(len(sc['shots']) for sc in scenes)
    words = sum(len(sh['text'].split()) for sc in scenes for sh in sc['shots'])
    print(f'{path}: {len(scenes)} scenes, {n} shots, {len(forces)} forces, {len(places)} places, {words} words')


OTHERWISE = {
    'carthaginian': {
        "text": "History records a different order. On 2 August 216 BC Hannibal accepted battle, pushed the centre of his Spaniards and Celts forward in a crescent, and held the Africans back. He meant to begin the action with the Spaniards and Celts and keep the Africans as his reserve, on ground where he was greatly superior in cavalry.",
        "claims": ["s17", "k09", "k05", "s36"]},
    'roman': {
        "text": "History records a different order. Just after sunrise on 2 August 216 BC, his day to command, Varro led the army out of both camps, crossed the Aufidus and drew it up for battle on the plain. The Senate had decided to give the enemy battle, and the Numidian raid on the water-carriers the day before had spurred him on and left the soldiers eager to fight and impatient of delay.",
        "claims": ["s12", "s02", "s11", "s36", "s06"]},
}
RESULT = {
    'carthaginian': {"text": "Hannibal surrounded and destroyed the Roman army at Cannae; Paullus was killed, the camps were taken, and Varro escaped to Venusia.", "claims": ["s27", "s28", "rp_camp"]},
    'roman': {"text": "The Roman army was surrounded and destroyed at Cannae; Paullus was killed, the camps were taken, and Varro escaped to Venusia.", "claims": ["s27", "s28", "rp_camp"]},
}

TEXT = {
    'roman': {
        'cross': "Just after sunrise Varro led the army out of both camps. The men of the larger camp crossed the Aufidus, and those of the smaller camp came down to join them.",
        'roman_line': "They formed one line facing south: the Roman horse on the right by the river under Paullus, the allied horse on the left under Varro, and the foot between them, the maniples closer and far deeper than was the custom. Ten thousand foot stayed behind in the camp.",
        'punic_line': "Hannibal sent his slingers and pikemen over the river, then crossed in two places with the rest. Hasdrubal's Spanish and Celtic horse faced the Roman cavalry by the river, the Numidians took the far wing, and between them stood the Spaniards and Celts, with Africans in Roman arms on either side.",
        'crescent': "Then Hannibal led the middle of the Spaniards and Celts forward, the rest falling away on either hand, until his centre bulged towards the Romans like a crescent. The Africans stayed where they were.",
        'light': "The light-armed men began it, out in front of the two armies, and neither side won any advantage.",
        'cav_meet': "Then the Spanish and Celtic horse came on against the Roman cavalry by the river. There was no room to wheel, and the men dismounted and fought on foot, man to man.",
        'cav_break': "The Roman horse fought hard and lost. Most were killed where they stood, and the rest were driven along the river and cut down.",
        'foot_meet': "Now the heavy foot of both armies met. For a time the Spaniards and Celts kept their ranks and fought the legions bravely.",
        'give_way': "Then the weight of the legions bore them down. The crescent broke, and the Spaniards and Celts gave way and fell back.",
        'crowd_in': "The maniples pressed after them, crowding in from the wings towards the centre, where the line was giving. They went so far that the Africans now stood on both their flanks.",
        'paullus_centre': "Paullus had fought in the cavalry action by the river. Now he rode to the centre of the line and threw himself into the fight there, cheering on his men; and Hannibal was in the centre too.",
        'wheel': "Now the Africans turned inward. Those on one side faced left, those on the other faced right, and both charged the Roman flanks.",
        'caught': "The legions were caught between them, as Hannibal had designed. They lost their close order and turned, singly or by companies, to face the men falling on their flanks.",
        'numidians': "On the far wing the Numidians had neither won nor lost. But they kept Varro's allied horse out of the battle, drawing them off and attacking them from every side at once.",
        'hasdrubal_across': "Hasdrubal had cut up very nearly all the Roman horse by the river. Now he came across to help the Numidians, and the allied horse saw his charge coming, broke and fled.",
        'rear': "Hasdrubal left the Numidians to hunt them and turned on the legions from behind. He charged the Roman rear again and again, at many points at once.",
        'ring': "The Romans were surrounded. While they could they turned and showed a front on every side, but the outer ranks kept falling, and the rest were huddled closer and closer together.",
        'paullus_falls': "Paullus fell there in the thick of the fight, after many wounds. Servilius, who had led the centre, was killed, and so was the quaestor Furius Bibulcus.",
        'killed': "In the end they were killed where they stood. Tens of thousands of Romans died on that plain; of Hannibal's dead, most were Celts.",
        'varro': "The Numidians rode down the allied horse, killing most and unseating others. Varro got away to Venusia with a few dozen horsemen.",
        'camp_attack': "The ten thousand left in the camp had done as they were ordered. When the battle opened they attacked Hannibal's camp, and the force he had left to guard it was hard pressed.",
        'camp_relief': "Then Hannibal, victorious in every part of the field, came to its help. He routed the Romans, killed two thousand of them, and shut the rest up in their own camp.",
        'fugitives': "Men who had got out of the slaughter fled to the two Roman camps. Others ran to the village of Cannae, and Hannibal's cavalry surrounded them there.",
        'surrender': "The next day Hannibal turned on the camps. The smaller one gave itself up, then the larger, and the men in them were his prisoners.",
    },
    'carthaginian': {
        'cross': "Hannibal accepted the battle. His slingers and pikemen were already over the river in front; now he led the rest of the army out of camp and crossed the Aufidus in two places.",
        'punic_line': "He drew up facing north. On the left by the river stood Hasdrubal with the Spanish and Celtic horse, and on the right the Numidians; between them the Spaniards and Celts held the centre, with half the Africans, in captured Roman arms, on either side.",
        'crescent': "Then he took the middle companies of the Spaniards and Celts and led them forward, the rest falling away on either hand, until the centre bulged towards the enemy like a crescent. The Africans he kept back as his reserve.",
        'roman_line': "Facing them stood the Roman army: the Roman horse by the river under Paullus, the allied horse on the far wing under Varro, and between them the foot, the maniples closer and far deeper than was their custom. Ten thousand of their foot had been left behind in the Roman camp.",
        'light': "The light-armed men began it, out in front of the two armies, and neither side won any advantage.",
        'cav_meet': "Then Hasdrubal's Spanish and Celtic horse rode at the Roman cavalry by the river. There was no room to wheel, and the men dismounted and fought on foot, man to man.",
        'cav_break': "The Romans fought with desperate bravery, and Hasdrubal's men got the upper hand. They killed most of them in the melee and drove the rest along the river, cutting them down.",
        'foot_meet': "Now the heavy foot of both armies met. For a time the Spaniards and Celts kept their ranks and fought the legions bravely.",
        'give_way': "Then the weight of the legions bore them down. The crescent broke, and the Spaniards and Celts gave way and fell back.",
        'crowd_in': "The Romans came on after them, crowding in from their wings towards the centre, where the line was giving. They came so far that the Africans stood on both their flanks.",
        'paullus_centre': "Hannibal had been in the centre since the battle began, in the fight himself and cheering on his men. Paullus, who had come out of the cavalry action by the river, rode to the centre and did the same.",
        'wheel': "Now the Africans turned inward. Those on the right faced left, those on the left faced right, and both charged the Roman flanks.",
        'caught': "It was as Hannibal had designed. The Romans, caught between the two bodies of Africans, lost their close order and turned, singly or by companies, to face the men falling on their flanks.",
        'numidians': "On the right wing the Numidians had neither won nor lost. But they kept Varro's allied horse out of the battle, drawing them off and attacking them from every side at once.",
        'hasdrubal_across': "Hasdrubal had cut up very nearly all the Roman horse by the river. Now he came across from the left to help the Numidians, and the allied horse saw his charge coming, broke and fled.",
        'rear': "Hasdrubal left the Numidians to hunt them and led his squadrons against the legions from behind. He charged the Roman rear again and again, at many points at once.",
        'ring': "The Romans were surrounded. While they could they turned and showed a front on every side, but their outer ranks kept falling, and the rest were huddled closer and closer together.",
        'paullus_falls': "The consul Paullus fell there in the thick of the fight, after many wounds. Servilius, consul the year before, was killed with the legions.",
        'killed': "In the end the Romans were killed where they stood, in their tens of thousands. Hannibal's own dead were a few thousand, most of them Celts.",
        'varro': "The Numidians rode down the allied horse, killing most and unseating others. Varro got away to Venusia with a few dozen horsemen.",
        'camp_attack': "One danger remained. When the battle opened, the ten thousand Romans left in their camp had attacked Hannibal's camp, and the force he had left to guard it was hard pressed.",
        'camp_relief': "Hannibal, victorious in every part of the field, came to its help. He routed the Romans, killed two thousand of them, and shut the rest up in their own camp.",
        'fugitives': "Romans who had got out of the slaughter fled to their two camps. Others ran to the village of Cannae, and the cavalry surrounded them there.",
        'surrender': "The next day Hannibal turned on the camps. The smaller one gave itself up, then the larger, and the men in them were his prisoners.",
    },
}

if __name__ == '__main__':
    for side in ('carthaginian', 'roman'):
        build(side)
