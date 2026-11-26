"""Writes research/verdun_west_bank_1916__german/replay.json (run from the repo root:
python3 -I research/verdun_west_bank_1916__german/replay_build.py), then `npm run stage -- verdun_west_bank_1916__german`.
Edit this file, not replay.json. Places marked "computed" are offsets from gazetteer points, set so that
lines face as the sources say and forces do not stack; the skin labels formations and tracks as approximate.

Works pass (November 2026): `works` are the trenches, strongpoints, dugouts, batteries and forts the fighting went over.
Those a Reichsarchiv sketch prints are SURVEYED: their paths come from the traces (works_traces.py: copied, thinned, never
moved) and each rests on the sheet's own claims (c407 to c434). The few no sheet prints are RECONSTRUCTED at the place
their claim names. Every force that holds ground is `into` a work with its front ends on that work's path (S() takes a
stretch of a work's path)."""
import json, os, importlib.util
_s = importlib.util.spec_from_file_location('works_traces', 'research/verdun_west_bank_1916__german/works_traces.py')
wt = importlib.util.module_from_spec(_s); _s.loader.exec_module(wt)

GZ = 'research/verdun_west_bank_1916__german/gazetteer.md'
GAZ = 'npm run -s gaz -- find VERDUN'
places = {}


def P(key, lat, lon, label, frm):
    places[key] = {'lat': lat, 'lon': lon, 'label': label, 'from': frm}


# Named places
SK = 'the village block on Skizze 15 (the tracer\'s pixel through the sheet\'s fit); the rebuilt village stands some 600 m away'
P('forges', 49.2578, 5.2852, 'Forges', SK)
P('bethincourt', 49.2478, 5.2270, 'Béthincourt', SK)
P('regneville', 49.2528, 5.3254, 'Regnéville', GZ)
P('samogneux', 49.2544, 5.3378, 'Samogneux', GZ)
P('cumieres', 49.2321, 5.2805, 'Cumières', GZ)
P('chattancourt', 49.2177, 5.2694, 'Chattancourt', GZ)
P('toter_mann', 49.2281, 5.2511, 'Toter Mann (Mort-Homme)', GZ)
P('h304', 49.2252, 5.2077, 'Höhe 304', GZ)
P('avocourt', 49.2068, 5.1424, 'Avocourt', GZ)
P('malancourt', 49.2417, 5.1800, 'Malancourt', GZ)
P('montfaucon', 49.2731, 5.1412, 'Montfaucon', GZ)
P('marre', 49.1950, 5.3080, 'Marre ridge', GZ + ' (Marre ridge forts and batteries, computed between Fort de Marre and Fort de Bois Bourrus)')
P('bourrus', 49.1923, 5.2992, 'Fort de Bois Bourrus', GZ)
P('montzeville', 49.1908, 5.2228, 'Montzéville', GZ)
P('esnes', 49.2084, 5.2128, 'Esnes', GZ)
P('talou', 49.2340, 5.3539, 'Côte de Talou', GZ)
P('forges_wood', 49.2756, 5.2784, 'Forges wood', GAZ + ' "Bois de Forges" (node 3757018134)')
P('cuisy', 49.2675, 5.1792, 'Cuisy', GZ)
P('haucourt', 49.2386, 5.1830, 'Haucourt', GAZ + ' "Haucourt" (Rue d\'Haucourt bridge, way 733035413)')

C = 'computed; approximate'
SHEET = 'placed from the lines Skizze 15 draws round it; ' + C
P('rabenwald', 49.2405, 5.2610, 'Rabenwald (Bois des Corbeaux)', SHEET)
P('woods', 49.2395, 5.2760, 'Cumières wood', SHEET)
P('sad_w', 49.2284, 5.2468, '', 'the saddle of the Toter Mann, between the line Skizze 15 draws for 14 March and the southern summit; ' + C)
P('sad_e', 49.2300, 5.2548, '', 'the saddle of the Toter Mann, between the line Skizze 15 draws for 14 March and the southern summit; ' + C)
P('blockhouse', 49.2286, 5.2500, 'Blockhouse', 'in the saddle, beside the trench there; ' + C)
P('slope', 49.2205, 5.1780, 'Bare slope', 'east of the east edge of the Avocourt wood as Skizze 15 draws it; ' + C)
P('guns_0', 49.2850, 5.2600, 'German heavy batteries', 'behind the 12th Reserve Division\'s line; ' + C)
P('guns_w', 49.2860, 5.2450, '', C)
P('guns_e', 49.2840, 5.2750, '', C)
P('fwd_batteries', 49.2520, 5.2960, 'Forward batteries', 'north of Höhe 265 as Skizze 15 prints it; ' + C)
P('g77_1', 49.2540, 5.3225, '', C)
P('g11r_3', 49.2330, 5.2020, '', C)
# Camera
P('cam_all', 49.2380, 5.2400, '', C)
P('cam_forges', 49.2590, 5.2800, '', C)
P('cam_h265', 49.2480, 5.2980, '', C)
P('cam_woods', 49.2400, 5.2700, '', C)
P('cam_tm', 49.2320, 5.2520, '', C)
P('cam_east', 49.2150, 5.3000, '', C)
P('cam_avo', 49.2225, 5.1640, '', C)
P('cam_west', 49.2330, 5.1760, '', C)
P('cam_april', 49.2380, 5.2150, '', C)
P('cam_heights', 49.2215, 5.2215, '', C)
P('cam_marre', 49.2080, 5.2920, '', C)
P('cam_flank', 49.2050, 5.3100, '', C)
P('cam_avo_se', 49.2189, 5.1722, '', C)

F, E = 'FRIENDLY', 'ENEMY'
R = 'RECONSTRUCTED'
n_auto = [0]


def reg(pt, label='', frm=''):
    """Register a coordinate as a place and return its '@key'."""
    n_auto[0] += 1
    key = f'p{n_auto[0]}'
    P(key, pt['lat'], pt['lon'], label, frm)
    return '@' + key


def ev(kind, **kw):
    d = {'kind': kind}
    d.update({('end' if k == 'end_' else 'from' if k == 'from_' else k): v for k, v in kw.items()})
    return d


PATHS = {}
works = []
S15, S16 = wt.traced_from('sk15'), wt.traced_from('sk16')
SHEET15 = ['c407', 'c410']   # what Skizze 15 is; its red lines are French by the volume's colour convention
SHEET16 = ['c428', 'c430']


def traced(work_id, kind, allegiance, pts, sheet, label, claims, trace, **kw):
    """A SURVEYED line: `pts` as traced (thinned by works_traces, never moved)."""
    PATHS[work_id] = pts
    w = {'workId': work_id, 'kind': kind, 'basis': 'SURVEYED', 'tracedFrom': sheet, 'allegiance': allegiance,
         'path': [reg(q, '', f'traced: {trace}') for q in pts], 'claims': claims}
    if label:
        w['label'] = label
    w.update(kw)
    works.append(w)


def point(work_id, kind, allegiance, place, label, claims, sheet=None, **kw):
    w = {'workId': work_id, 'kind': kind, 'basis': 'SURVEYED' if sheet else R, 'allegiance': allegiance, 'label': label, 'position': place, 'claims': claims}
    if sheet:
        w['tracedFrom'] = sheet
    w.update(kw)
    works.append(w)


def S(work_id, a, b):
    """The stretch of a traced work between fractions a and b of its length: the two ends, as places on the work."""
    pts = PATHS[work_id]
    return [reg(wt.along(pts, a), '', f'on {work_id}'), reg(wt.along(pts, b), '', f'on {work_id}')]


def mid(pair):
    a, b = (places[x[1:]] for x in pair)
    return reg({'lat': round((a['lat'] + b['lat']) / 2, 5), 'lon': round((a['lon'] + b['lon']) / 2, 5)}, '', 'middle of the stretch held')


# German
traced('w_german', 'TRENCH', F, wt.german_first_line(), S15, 'German first line', ['c214', 'c411', 'c412', 'c407', 'c408', 'c409', 'c347'], 'sk15_german_start_20mar + sk15_german_start_6mar', featureId='trench_vires')
point('w_g_batt', 'BATTERY', F, '@guns_0', 'Heavy batteries', ['c216', 'c347'])
r14 = [q for q in wt.path('sk15_german_reached_14mar', step=60) if 5.2585 <= q['lon'] <= 5.2680]
traced('w_raben_edge', 'TRENCH', F, r14, S15, 'Dug in at the wood\'s edge', ['c374', 'c415', 'c409'], 'sk15_german_reached_14mar, the stretch by the Rabenwald', unbuilt=True)
point('w_fwd_batt', 'BATTERY', F, '@fwd_batteries', 'Forward batteries', ['rp_norelief'], unbuilt=True)
# French first position and the Côte de l'Oie
traced('w_fp_west', 'TRENCH', E, wt.path('sk15_french_first_position_malancourt_bethincourt'), S15, 'French first position', ['c417', 'c361', 'c362'] + SHEET15, 'sk15_french_first_position_malancourt_bethincourt')
traced('w_fp_forges', 'TRENCH', E, wt.path('sk15_french_first_position_forges'), S15, 'French first position, Forges', ['c418'] + SHEET15, 'sk15_french_first_position_forges')
traced('w_oie', 'TRENCH', E, wt.path('sk15_french_cote_de_l_oie'), S15, 'Côte de l\'Oie', ['c419'] + SHEET15, 'sk15_french_cote_de_l_oie')
point('w_h265', 'STRONGPOINT', E, reg(wt.first('sk15_french_63'), 'Höhe 265', 'traced: first point of sk15_french_63, at the spot height 265'), 'Höhe 265', ['c371', 'c419'] + SHEET15, S15)
# Avocourt (Malancourt) wood: the three French lines, front to rear, and the Spinne
A = ['c420', 'c379'] + SHEET15
traced('w_avo1', 'TRENCH', E, wt.path('sk15_french_05', step=100), S15, 'French first line, Avocourt wood', A, 'sk15_french_05')
traced('w_avo2', 'TRENCH', E, wt.path('sk15_french_04', step=100), S15, '', A, 'sk15_french_04')
traced('w_avo3', 'TRENCH', E, wt.path('sk15_french_06', step=100), S15, '', A, 'sk15_french_06')
traced('w_avo3b', 'TRENCH', E, wt.path('sk15_french_07', step=100), S15, '', A, 'sk15_french_07')
traced('w_spinne_line', 'TRENCH', E, wt.path('sk15_french_01', step=100), S15, '', ['c420', 'c423'] + SHEET15, 'sk15_french_01')
point('w_spinne', 'STRONGPOINT', E, reg(wt.pos('sk15_french_work_spinne'), 'Spinne', 'traced: sk15_french_work_spinne'), 'Spinne', ['c423'] + SHEET15, S15)
# Malancourt and Haucourt
M = ['c420'] + SHEET15
traced('w_malw', 'TRENCH', E, wt.path('sk15_french_08', step=100), S15, '', M, 'sk15_french_08')
traced('w_maln', 'TRENCH', E, wt.path('sk15_french_18', step=100), S15, 'Trenches north of Malancourt', ['c389'] + M, 'sk15_french_18')
traced('w_maln2', 'TRENCH', E, wt.path('sk15_french_16', step=100), S15, '', ['c389'] + M, 'sk15_french_16')
point('w_haucourt', 'DUGOUTS', E, '@haucourt', 'Haucourt: concrete dugouts', ['c392'])
point('w_hauc_east', 'STRONGPOINT', E, reg(wt.pos('sk15_french_work_28'), '', 'traced: sk15_french_work_28'), 'Strongpoint east of Haucourt', ['c396', 'c421'] + SHEET15, S15)
point('w_wasserstelle', 'STRONGPOINT', E, reg(wt.pos('sk15_french_work_29'), 'Wasserstelle', 'traced: sk15_french_work_29'), 'Wasserstelle', ['c422', 'c395'] + SHEET15, S15)
point('w_baerentatze', 'STRONGPOINT', E, reg(wt.pos('sk16_french_work_baerentatze'), 'Bärentatze', 'traced: sk16_french_work_baerentatze'), 'Bärentatze', ['c433', 'c399', 'c431'] + SHEET16, S16)
point('w_wiesenburg', 'STRONGPOINT', E, reg(wt.pos('sk16_french_work_wiesenburg'), 'Wiesenburg', 'traced: sk16_french_work_wiesenburg'), 'Wiesenburg', ['c434', 'c399', 'c431'] + SHEET16, S16)
# South of the brook, the Toter Mann and Höhe 304
N = ['c421'] + SHEET15
traced('w_second', 'TRENCH', E, wt.path('sk15_french_40'), S15, '', N, 'sk15_french_40')
traced('w_tm_slope', 'TRENCH', E, wt.path('sk15_french_53', step=100), S15, 'Trenches, north slope', ['c373'] + N, 'sk15_french_53')
traced('w_tm_nw', 'TRENCH', E, wt.path('sk15_french_48', step=100), S15, '', ['c373'] + N, 'sk15_french_48')
traced('w_nordkuppe', 'TRENCH', E, wt.path('sk15_french_51', step=100), S15, 'North summit', ['c375', 'c376'] + N, 'sk15_french_51', unbuilt=True)
traced('w_tm54', 'TRENCH', E, wt.path('sk15_french_54', step=100), S15, '', ['c376'] + N, 'sk15_french_54')
works.append({'workId': 'w_saddle', 'kind': 'TRENCH', 'basis': R, 'allegiance': E, 'label': 'Trench in the saddle', 'path': ['@sad_w', '@sad_e'], 'claims': ['c401']})
point('w_blockhouse', 'STRONGPOINT', E, '@blockhouse', 'Blockhouse', ['c401'])
D = ['c432'] + SHEET16
traced('w_tm47', 'TRENCH', E, wt.path('sk16_french_47'), S16, 'French line, April', D, 'sk16_french_47')
traced('w_304', 'TRENCH', E, wt.path('sk16_french_24', step=100), S16, 'Höhe 304', D, 'sk16_french_24')
traced('w_304s', 'TRENCH', E, wt.path('sk16_french_33', step=100), S16, '', D, 'sk16_french_33')
traced('w_rear', 'TRENCH', E, wt.path('sk16_french_66'), S16, '', D, 'sk16_french_66')
# The woods
point('w_raben_dug', 'DUGOUTS', E, '@rabenwald', 'Rabenwald dugouts', ['c374'])
point('w_woods', 'CRATERS', E, '@woods', 'Shot-up woods', ['c373', 'rp_7march'], radiusKm=0.5, unbuilt=True)
# The Marre ridge
point('w_marre_batt', 'BATTERY', E, '@marre', 'Batteries behind the ridge', ['c216', 'rp_close'], featureId='zone_marre')
point('w_fort_marre', 'FORT', E, reg(wt.pos('sk15_fort_marre'), 'Fort de Marre', 'traced: sk15_fort_marre'), 'Fort de Marre', ['c337', 'c426'], S15, featureId='fort_marre')
point('w_fort_bourrus', 'FORT', E, reg(wt.pos('sk15_fort_bourrus'), 'Fort de Bois Bourrus', 'traced: sk15_fort_bourrus'), 'Fort de Bois Bourrus', ['c337', 'c427'], S15, featureId='fort_bourrus')
point('w_fort_vach', 'FORT', E, reg(wt.pos('sk15_fort_vacherauville'), 'Fort de Vacherauville', 'traced: sk15_fort_vacherauville'), 'Fort de Vacherauville', ['c337', 'c425'], S15, featureId='fort_vacherauville')

# Stretches forces hold: fractions of the traced work, west (or its first point) to east
G11B = S('w_german', 0.10, 0.18)      # in the Malancourt-Avocourt wood, opposite the French lines there
G11R = S('w_german', 0.22, 0.46)      # west and north of Malancourt, south of Cuisy
G12 = S('w_german', 0.66, 0.86)       # north of Béthincourt
G22 = S('w_german', 0.88, 0.995)      # north of Forges
F304 = S('w_fp_west', 0.03, 0.55)
F304B = S('w_fp_west', 0.2, 0.55)
FOUT = S('w_fp_forges', 0.02, 0.98)
FMH0 = S('w_tm_slope', 0.05, 0.95)
FAVO = S('w_avo1', 0.03, 0.97)
G12_FP = S('w_fp_west', 0.62, 0.98)
G22_FP = S('w_fp_forges', 0.05, 0.95)
BAV2 = S('w_avo2', 0.03, 0.97)
SPINNE = S('w_spinne_line', 0.05, 0.95)
SE = S('w_avo3', 0.03, 0.9)
MALW = S('w_malw', 0.05, 0.95)
MALN = S('w_maln', 0.05, 0.95)
NK = S('w_nordkuppe', 0.05, 0.95)
TM54 = S('w_tm54', 0.05, 0.95)
FMH47 = S('w_tm47', 0.02, 0.4)
G43_47 = S('w_tm47', 0.02, 0.35)
F304_TOP = S('w_304', 0.05, 0.95)
F304_S = S('w_304s', 0.05, 0.95)
REAR = S('w_rear', 0.1, 0.7)
EDGE = S('w_raben_edge', 0.03, 0.97)
SAD = ['@sad_w', '@sad_e']

forces = [
    {'forceId': 'g_guns', 'label': 'German heavy batteries', 'allegiance': F, 'kind': 'ARTILLERY', 'strength': 67, 'counted': 'batteries',
     'position': '@guns_0', 'front': ['@guns_w', '@guns_e'], 'claims': ['rp_batteries', 'c216']},
    {'forceId': 'g12', 'label': '12th Reserve Division', 'allegiance': F, 'kind': 'INFANTRY',
     'position': mid(G12), 'front': G12, 'into': 'w_german', 'claims': ['rp_batteries', 'rp_forges', 'c216']},
    {'forceId': 'g11r', 'label': '11th Reserve Division', 'allegiance': F, 'kind': 'INFANTRY',
     'position': mid(G11R), 'front': G11R, 'into': 'w_german', 'claims': ['rp_avocourt', 'c214']},
    {'forceId': 'g22', 'label': '22nd Reserve Division', 'allegiance': F, 'kind': 'INFANTRY', 'claims': ['c231', 'c130']},
    {'forceId': 'g77', 'label': '77th Brigade', 'allegiance': F, 'kind': 'INFANTRY', 'claims': ['c130', 'rp_forges', 'c369']},
    {'forceId': 'g11b', 'label': '11th Bavarian Division', 'allegiance': F, 'kind': 'INFANTRY', 'claims': ['c231', 'c378']},
    {'forceId': 'g192', 'label': '192nd Brigade, two battalions', 'allegiance': F, 'kind': 'INFANTRY', 'claims': ['c396']},
    {'forceId': 'g4', 'label': '4th Infantry Division', 'allegiance': F, 'kind': 'INFANTRY', 'claims': ['rp_304']},
    {'forceId': 'g43', 'label': '43rd and 44th Reserve Divisions', 'allegiance': F, 'kind': 'INFANTRY', 'claims': ['c149']},
    {'forceId': 'f_out', 'label': 'French outposts', 'allegiance': E, 'kind': 'INFANTRY',
     'position': mid(FOUT), 'front': FOUT, 'into': 'w_fp_forges', 'claims': ['c361', 'c213']},
    {'forceId': 'f_304', 'label': 'French, west of Béthincourt', 'allegiance': E, 'kind': 'INFANTRY',
     'position': mid(F304), 'front': F304, 'into': 'w_fp_west', 'claims': ['c213', 'c362']},
    {'forceId': 'f_mh', 'label': 'French, Mort-Homme', 'allegiance': E, 'kind': 'INFANTRY',
     'position': mid(FMH0), 'front': FMH0, 'into': 'w_tm_slope', 'claims': ['c406', 'c213', 'c373']},
    {'forceId': 'f_avo', 'label': 'French, Avocourt wood', 'allegiance': E, 'kind': 'INFANTRY',
     'position': mid(FAVO), 'front': FAVO, 'into': 'w_avo1', 'claims': ['c213', 'c379']},
    {'forceId': 'f_ca', 'label': 'French counter-attack', 'allegiance': E, 'kind': 'INFANTRY', 'claims': ['rp_petain_8march', 'rp_8march']},
    {'forceId': 'f_guns', 'label': 'French guns, Marre ridge', 'allegiance': E, 'kind': 'ARTILLERY',
     'position': '@marre', 'featureId': 'zone_marre', 'claims': ['c274', 'rp_close']},
]

def wpos(work_id):
    return next(w for w in works if w['workId'] == work_id)['position']


H265, SPINNE_P, WIES, HAUC_E = wpos('w_h265'), wpos('w_spinne'), wpos('w_wiesenburg'), wpos('w_hauc_east')
RED = ' The French works are drawn from the red lines of the Reichsarchiv\'s sketch of 1936, which have no legend entry and no date and are French by the volume\'s colour convention.'

scenes = [
    {'title': 'The order', 'when': '29 February to 5 March 1916', 'light': 'DAY', 'frame': {'center': '@cam_all', 'spanKm': 15}, 'shots': [
        {'text': 'French guns west of the Meuse were raking the German attack on the east bank. On the twenty-ninth of February Falkenhayn agreed to attack the west bank, to fight the French artillery behind the Marre ridge.',
         'caveat': 'The order as the Reichsarchiv (1936) quotes it; the harm done by the flanking fire is the Reichsarchiv\'s own later review.',
         'claims': ['c211', 'c346', 'c274'],
         'events': [ev('FIRE', force='f_guns', at='@talou', weapon='ARTILLERY'), ev('NOTE', at='@talou', text='East-bank attack, taken in flank'),
                    ev('NOTE', at='@marre', text='French guns behind the ridge')],
         'frame': {'center': '@cam_flank', 'spanKm': 13},
         'advice': {'advisorRole': 'OPS', 'nodeId': 'ops_westbank', 'said': 'that evening we put it down to the flanking fire from the west bank', 'verdict': 'BORNE_OUT'}},
        {'text': 'All winter the Sixth Reserve Corps had built shell-proof dugouts into its front line. Now two fresh divisions came up, and the Bavarians took over a trench in the Avocourt wood with no field of fire at all.',
         'caveat': 'Reichsarchiv. The German line is traced from its sketch of 1936, which dates it 6 March east of Béthincourt and 20 March west of it; no attack was made from it before then. With the divisions came 21 heavy batteries; the Reichsarchiv counts 67 heavy and heaviest batteries ready on 6 March. Where each stood is not recorded, and they are drawn behind the left-hand division, where the Reichsarchiv puts most of the corps\'s heavy guns on 21 February. The routes the two divisions are drawn on are not recorded. The Bavarians went into the line in the night to 4 March.',
         'claims': ['c347', 'c231', 'c378', 'rp_batteries', 'c216', 'c411', 'c412'],
         'events': [ev('ENTER', force='g22', to=mid(G22), from_='@forges_wood', front=G22, into='w_german'),
                    ev('ENTER', force='g11b', to=mid(G11B), from_='@montfaucon', front=G11B, into='w_german'), ev('HOLD', force='g_guns'), ev('HOLD', force='g12'), ev('HOLD', force='g11r')],
         'tally': [{'label': 'German heavy batteries, 6 March', 'value': '67', 'allegiance': F}]},
        {'text': 'Pétain had expected the blow since the twenty-seventh. He left outposts along the Forges brook and meant to hold the line behind, by the Mort-Homme and Hill 304.',
         'caveat': 'The Reichsarchiv judged in 1936 that the attack came "too late", and that an attack on both banks at once could have much reduced the dangers on the east bank. The outposts and the line to be held are Pétain\'s own account, with Bidou\'s of 1916; the French divisions were the 67th and the 29th, with half the 19th and the 26th behind. Which trench each French unit held is not recorded: they are put in the works the sketch draws at the places the sources name.' + RED,
         'claims': ['c312', 'c310', 'c213', 'c360', 'c361', 'c406', 'c362', 'c410'],
         'events': [ev('HOLD', force='f_out'), ev('HOLD', force='f_304'), ev('HOLD', force='f_mh'), ev('HOLD', force='f_avo'),
                    ev('NOTE', at='@forges', text='Outposts only'), ev('NOTE', at='@toter_mann', text='The line to be held')],
         'advice': {'advisorRole': 'LOGISTICS', 'nodeId': 'log_guns', 'said': 'I proposed again, in vain, to attack there at the same time', 'verdict': 'UNHEEDED'}},
    ]},
    {'title': 'Across the Forges brook', 'when': '6 March', 'light': 'DAY', 'conditions': ['SNOWFALL'], 'frame': {'center': '@cam_forges', 'spanKm': 6}, 'shots': [
        {'text': 'The sixth of March broke hazy, with snow falling. At 08:00 the guns opened, and trench mortars dug in for the purpose were to shoot Forges village to pieces.',
         'caveat': 'Reichsarchiv: some heavy and medium Minenwerfer were dug in against Forges. A gas attack intended on this front was given up because of the weather, and no gas is shown. The Crown Prince remembers heavy, driving snow-storms.',
         'claims': ['c280', 'c366', 'c368', 'c246'],
         'events': [ev('BOMBARD', force='g_guns', front=[G12_FP[0], FOUT[1]], radiusKm=0.3, weight='HEAVY', weapon='ARTILLERY'),
                    ev('BOMBARD', from_=G22[0], at='@forges', radiusKm=0.2, weight='HEAVY', weapon='MORTARS', start=0.4, end_=1),
                    ev('HOLD', force='f_out')]},
        {'text': 'At 11:50 the Twelfth and Twenty-Second Reserve Divisions went over the top. They overran the French trenches and broke a bitter defence of Forges, supported by an armoured train that came up to the closest range.',
         'caveat': 'The hour is the one Goßler\'s order set, as the Reichsarchiv prints it; its narrative says a few minutes before noon, and Pétain has the infantry advancing at ten o\'clock. Where the armoured train stood is not recorded and it is not drawn. Men of the 77th Brigade began to cross the canal and the Meuse; the day brought ten guns and more than 1,000 prisoners.',
         'claims': ['c366', 'c280', 'c370', 'rp_forges', 'c130', 'c161', 'c369', 'c413'],
         'events': [ev('MOVE', force='g12', to=mid(G12_FP), front=G12_FP, into='w_fp_west', pace='CHARGE', start=0, end_=0.55),
                    ev('MOVE', force='g22', to=mid(G22_FP), front=G22_FP, into='w_fp_forges', pace='CHARGE', start=0, end_=0.6),
                    ev('FIRE', force='f_out', target='g22', weapon='RIFLES', start=0.1, end_=0.5),
                    ev('CLASH', forces=['g22', 'f_out'], start=0.5, end_=0.75), ev('LOSS', force='f_out', severity='HEAVY', start=0.5, end_=0.8),
                    ev('MOVE', force='f_out', to=H265, into='w_h265', pace='WITHDRAW', start=0.75, end_=1),
                    ev('ENTER', force='g77', to='@g77_1', from_='@samogneux', start=0.3, end_=0.9),
                    ev('NOTE', at='@forges', text='Resistance broken at Forges', start=0.7)],
         'tally': [{'label': 'French prisoners', 'value': 'more than 1,000', 'allegiance': E}]},
        {'text': 'Höhe 265 had been built into a strongpoint. A false report of its capture lifted the German guns, and the garrison beat the attack down; shelled again late in the afternoon, it was stormed soon after 18:00.',
         'caveat': 'Reichsarchiv: stormed by parts of the 22nd Reserve Division and the 77th Brigade once many batteries had been concentrated on it, from 17:40 on the printed page. The height stands where the sketch prints the spot height 265 on the French line along the Côte de l\'Oie. Where the French garrison went after the storm is not recorded; it is drawn leaving towards Cumières.',
         'claims': ['c371', 'c419'],
         'frame': {'center': '@cam_h265', 'spanKm': 4.5},
         'events': [ev('FIRE', force='f_out', target='g22', weapon='RIFLES', start=0, end_=0.45), ev('LOSS', force='g22', severity='LIGHT', start=0.15, end_=0.45),
                    ev('BOMBARD', force='g_guns', at=H265, radiusKm=0.3, weight='HEAVY', weapon='ARTILLERY', start=0.45, end_=0.75),
                    ev('MOVE', force='g22', to=H265, into='w_h265', pace='CHARGE', start=0.72, end_=0.95),
                    ev('MOVE', force='g77', to=H265, into='w_h265', pace='CHARGE', start=0.72, end_=0.95),
                    ev('LOSS', force='f_out', severity='RUINOUS', start=0.8, end_=0.95), ev('LEAVE', force='f_out', to='@cumieres', start=0.95, end_=1),
                    ev('NOTE', at=H265, text='Stormed soon after 18:00', start=0.9)]},
    ]},
    {'title': 'The woods', 'when': '7 to 10 March', 'light': 'DAY', 'frame': {'center': '@cam_woods', 'spanKm': 5}, 'shots': [
        {'text': 'Next day Regnéville fell and the Twenty-Second fought through the Cumières wood. A storm on the trenches of the Toter Mann was ordered and never made: in the shot-up woods the order came hours late.',
         'caveat': 'Reichsarchiv: the troops had become mixed and the signal lines were largely destroyed. Its "Little Cumières wood" is the wood between the Rabenwald and the Meuse; of the Rabenwald only the eastern part could be taken. Two days had brought 3,300 prisoners. The woods are placed from the lines the sketch draws round them.',
         'claims': ['c282', 'rp_7march', 'c373', 'c283', 'c414'],
         'events': [ev('WRECK', work='w_woods', state='BATTERED', start=0, end_=0.4),
                    ev('MOVE', force='g22', to='@woods', into='w_woods', pace='CHARGE', start=0.1, end_=0.7),
                    ev('HOLD', force='f_mh'),
                    ev('NOTE', at='@regneville', text='Fell 7 March'), ev('NOTE', at=mid(FMH0), text='Storm ordered: order hours late', start=0.6)],
         'tally': [{'label': 'French prisoners', 'value': '3,300', 'allegiance': E}]},
        {'text': 'On the eighth, drumfire fell on the woods\' southern edge and the French came on from the Toter Mann. They got into the Rabenwald, and the corps called off its own assault.',
         'caveat': 'Whose guns laid the drumfire, and from where, is not stated; it is drawn from the south. Pétain says the counter-attack advanced his men into the wood. The Reichsarchiv says the attack was in the main beaten off, and that the corps learned only that evening that the western part of the wood had never been taken.',
         'claims': ['rp_8march', 'rp_petain_8march'],
         'events': [ev('BOMBARD', from_='@chattancourt', front=[EDGE[0], '@woods'], radiusKm=0.3, weight='DRUMFIRE', weapon='ARTILLERY', start=0, end_=0.5),
                    ev('ENTER', force='f_ca', to='@rabenwald', from_='@toter_mann', into='w_raben_dug', pace='CHARGE', start=0.3, end_=0.75),
                    ev('FIRE', force='g22', target='f_ca', weapon='RIFLES', start=0.5, end_=1), ev('LOSS', force='g22', severity='LIGHT', start=0.3, end_=0.7)]},
        {'text': 'It took until noon on the tenth to clear the wood of men fighting from dugouts and strongpoints. The division dug in at its edge; it had lost more than four thousand men.',
         'caveat': 'Reichsarchiv: the 22nd Reserve Division, helped by parts of the 12th, against four battalions by later prisoners\' statements; over 800 more prisoners and a long 24 cm gun were taken. Nearly 6,400 were lost by the three attacking divisions and the regiment of the 77th Brigade since the first days of March. The trench is drawn on the sketch\'s line of 14 March by the wood: its line for 10 March is too faint to trace.',
         'claims': ['c374', 'rp_10march', 'c145', 'c415'],
         'events': [ev('MOVE', force='g22', to='@rabenwald', pace='CHARGE', start=0, end_=0.3),
                    ev('CLASH', forces=['g22', 'f_ca'], start=0.3, end_=0.55), ev('LOSS', force='g22', severity='HEAVY', start=0.2, end_=0.55),
                    ev('LOSS', force='f_ca', severity='HEAVY', start=0.35, end_=0.6), ev('LEAVE', force='f_ca', to='@chattancourt', start=0.6, end_=0.8),
                    ev('DIG', work='w_raben_edge', force='g22', start=0.6, end_=1),
                    ev('MOVE', force='g22', to=mid(EDGE), front=EDGE, into='w_raben_edge', start=0.65, end_=0.85),
                    ev('NOTE', at='@rabenwald', text='Cleared, 10 March', start=0.6)],
         'tally': [{'label': '22nd Reserve Division, lost', 'value': 'more than 4,000', 'allegiance': F}]},
    ]},
    {'title': 'The Toter Mann', 'when': '12 to 14 March', 'light': 'DAY', 'frame': {'center': '@cam_tm', 'spanKm': 4.5}, 'shots': [
        {'text': 'By the twelfth new positions had risen on the north summit of the Toter Mann, and new batteries stood from Montzéville to the Bourrus wood.',
         'caveat': 'What the Germans made out by 12 March, by the Reichsarchiv: new positions since the 8th on the north summit and on the Caurettes height, and a new artillery deployment from the Hessen-Forst by Montzéville to the Bois Bourrus. Which of the sketch\'s undated French lines on the hill were the new ones is not recorded; the line it draws at the lettering "Toter Mann" is shown as dug then.',
         'claims': ['c375', 'c421'],
         'frame': {'center': '@cam_marre', 'spanKm': 11},
         'events': [ev('DIG', work='w_nordkuppe', force='f_mh', start=0, end_=0.6),
                    ev('MOVE', force='f_mh', to=mid(NK), front=NK, into='w_nordkuppe', start=0.5, end_=0.9),
                    ev('NOTE', at='@montzeville', text='New French batteries'), ev('NOTE', at='@bourrus', text='New French batteries')]},
        {'text': 'On the fourteenth, in good visibility, fifteen heavy batteries opened on the north summit at about noon. At 16:00 the infantry went in; by 17:00 they held every trench before the summit and the summit itself.',
         'caveat': 'Reichsarchiv: the 12th Reserve Division with parts of the 22nd; 1,050 prisoners. The southern summit had been given up from the start, though the German communiqué announced the advance onto the heights of the Toter Mann; the Reichsarchiv notes that the French map then in use gave wrong heights for the hill. The Germans end in the French trench the sketch\'s line of 14 March runs along; the trench in the saddle beyond is placed by this project.',
         'claims': ['c376', 'rp_14march', 'c291', 'c146', 'c292', 'c365', 'c415'],
         'events': [ev('BOMBARD', force='g_guns', at=mid(NK), radiusKm=0.35, weight='HEAVY', weapon='ARTILLERY', start=0, end_=0.55),
                    ev('MOVE', force='g12', to=mid(TM54), front=TM54, into='w_tm54', via=[mid(FMH0)], pace='CHARGE', start=0.5, end_=0.9),
                    ev('FIRE', force='f_mh', target='g12', weapon='RIFLES', start=0.5, end_=0.7),
                    ev('LOSS', force='f_mh', severity='HEAVY', start=0.65, end_=0.85),
                    ev('MOVE', force='f_mh', to=mid(SAD), front=SAD, into='w_saddle', pace='WITHDRAW', start=0.7, end_=0.9),
                    ev('NOTE', at='@toter_mann', text='South summit: still French', start=0.85)],
         'tally': [{'label': 'French prisoners, 14 March', 'value': '1,050', 'allegiance': E}]},
        {'text': 'The east bank felt no relief. Batteries pushed forward against the French guns in the Bourrus wood came under concentrated fire at once; March cost the corps about twenty thousand men.',
         'caveat': 'Reichsarchiv; the March figure is the Sixth Reserve Corps\' loss, set against nearly 10,000 prisoners. The batteries went into position north of Höhe 265.',
         'claims': ['rp_norelief', 'c295'],
         'frame': {'center': '@cam_east', 'spanKm': 13},
         'events': [ev('DIG', work='w_fwd_batt', start=0, end_=0.3),
                    ev('BOMBARD', from_='@bourrus', at='@fwd_batteries', radiusKm=0.3, weight='HEAVY', weapon='ARTILLERY', start=0.3, end_=1)],
         'tally': [{'label': 'VI Reserve Corps, lost in March', 'value': 'about 20,000', 'allegiance': F},
                   {'label': 'French prisoners', 'value': 'nearly 10,000', 'allegiance': E}]},
    ]},
    {'title': 'The Avocourt wood', 'when': '20 March', 'light': 'DAY', 'frame': {'center': '@cam_avo', 'spanKm': 4}, 'shots': [
        {'text': 'On the twentieth the Bavarians attacked in the Avocourt wood. The lines lay so close that only trench mortars could make the foremost French trenches ready for assault; from 09:00 they and the guns fired, and the mortars threw about thirteen thousand bombs.',
         'caveat': 'Reichsarchiv: 54 Minenwerfer, which fired 1,200 heavy, 2,500 medium and about 10,000 light bombs on the first French position, beside 62 heavy and heaviest batteries; the fire rose to its utmost from 15:00. Its sketch draws three French lines through the wood, one behind another.' + RED,
         'claims': ['c380', 'c381', 'c382', 'c383', 'c379', 'c420', 'c410'],
         'events': [ev('BOMBARD', from_=mid(G11B), front=FAVO, radiusKm=0.15, weight='HEAVY', weapon='MORTARS'),
                    ev('BOMBARD', force='g_guns', front=BAV2, radiusKm=0.35, weight='HEAVY', weapon='ARTILLERY'),
                    ev('HOLD', force='f_avo'), ev('HOLD', force='g11b')]},
        {'text': 'At 16:00 mines went up on the right and the Bavarians stormed. They took the wood and nearly three thousand prisoners, though Frenchmen fought on in concrete dugouts among felled trees and tangled wire.',
         'caveat': 'Reichsarchiv; a Landwehr regiment attacked with the Bavarians. Two flamethrower companies had been attached to the division, but the Reichsarchiv does not say they were used that day; only the Michelin guide speaks of liquid fire, and none is shown. Pétain calls the loss of the strong points at Avocourt and in the Wood of Malancourt the first German success of any account on the left bank. Where the surviving French went is not recorded: they are put in the line the sketch draws by the work it letters "Spinne".',
         'claims': ['c382', 'rp_avocourt', 'c384', 'rp_x_avocourt_petain', 'c380', 'c385', 'c416', 'c423'],
         'events': [ev('NOTE', at=G11B[0], text='Mines blown, 16:00'),
                    ev('MOVE', force='g11b', to=mid(BAV2), front=BAV2, into='w_avo2', pace='CHARGE', start=0.1, end_=0.7),
                    ev('FIRE', force='f_avo', target='g11b', weapon='RIFLES', start=0.1, end_=0.45),
                    ev('CLASH', forces=['g11b', 'f_avo'], start=0.4, end_=0.6), ev('LOSS', force='f_avo', severity='RUINOUS', start=0.45, end_=0.7),
                    ev('WRECK', work='w_avo1', state='BATTERED', start=0.2, end_=0.5),
                    ev('MOVE', force='f_avo', to=mid(SPINNE), front=SPINNE, into='w_spinne_line', pace='WITHDRAW', start=0.65, end_=1),
                    ev('NOTE', at=mid(BAV2), text='Taken, 20 March', start=0.75)],
         'tally': [{'label': 'French prisoners, Avocourt wood', 'value': 'nearly 3,000', 'allegiance': E}]},
    ]},
    {'title': 'The bare slope', 'when': '22 March', 'light': 'DAY', 'conditions': ['RAIN', 'MUD'], 'frame': {'center': '@cam_west', 'spanKm': 7}, 'shots': [
        {'text': 'Two days later, in pouring rain, the Eleventh Reserve Division met uncut wire and raging machine guns. The Bavarians, breaking out of the wood, were smashed by artillery on a bare slope too stony to dig in.',
         'caveat': 'Reichsarchiv: the 11th Reserve Division attacked at noon on soaked ground and after hours took only the foremost line on its right and Höhe 275.4 on its left; the Bavarians broke out eastwards shortly after 17:00, towards the saddle at point 279. Which printed trench was "the foremost line" is this project\'s reading (the French line the sketch draws nearest the German one west of Malancourt), and the slope is placed approximately: the sketch\'s line for 22 March is too faint to rest on.',
         'claims': ['c386', 'c387', 'rp_avocourt', 'c420'],
         'events': [ev('MOVE', force='g11r', to=mid(MALW), front=MALW, into='w_malw', pace='CHARGE', start=0, end_=0.45),
                    ev('FIRE', force='f_304', target='g11r', weapon='MACHINE_GUNS', start=0, end_=0.45),
                    ev('MOVE', force='g11b', to='@slope', pace='CHARGE', start=0.45, end_=0.75),
                    ev('BOMBARD', from_='@montzeville', at='@slope', radiusKm=0.3, weight='HEAVY', weapon='ARTILLERY', start=0.6, end_=1),
                    ev('LOSS', force='g11b', severity='HEAVY', start=0.7, end_=1)]},
    ]},
    {'title': 'The brook and the ninth of April', 'when': '24 March to 10 April', 'light': 'DAY', 'frame': {'center': '@cam_west', 'spanKm': 7}, 'shots': [
        {'text': 'Shelling cost the Bavarians in the wood almost a thousand men in four days. On the twenty-ninth, after four hours of drumfire, the French took back its south-east corner; soon the wood hardly existed.',
         'caveat': 'Reichsarchiv: 24 to 27 March, the division with four attached battalions; the French attack of the 29th came at about 06:00 and cost the Germans almost 700 more. By the start of April everything in the wood was overlooked and nothing could be brought up by day. The French are put back into the rearmost of the three lines the sketch draws in the wood\'s south-east. Where the guns that shelled the wood stood is not recorded; the shelling and the drumfire are drawn from Esnes and Avocourt.',
         'claims': ['c388', 'c390', 'c391', 'c420'],
         'frame': {'center': '@cam_avo_se', 'spanKm': 4},
         'events': [ev('MOVE', force='g11b', to=mid(BAV2), front=BAV2, into='w_avo2', pace='WITHDRAW', start=0, end_=0.15),
                    ev('BOMBARD', from_='@esnes', front=BAV2, radiusKm=0.4, weight='HEAVY', weapon='ARTILLERY', start=0.1, end_=0.45),
                    ev('LOSS', force='g11b', severity='HEAVY', start=0.2, end_=0.45),
                    ev('BOMBARD', from_='@avocourt', front=SE, radiusKm=0.25, weight='DRUMFIRE', weapon='ARTILLERY', start=0.45, end_=0.75),
                    ev('MOVE', force='f_avo', to=mid(SE), front=SE, into='w_avo3', pace='CHARGE', start=0.72, end_=1),
                    ev('LOSS', force='g11b', severity='LIGHT', start=0.8, end_=1)],
         'tally': [{'label': 'Division and attached battalions, lost to shelling 24 to 27 March', 'value': 'almost 1,000', 'allegiance': F}, {'label': 'German loss, 29 March', 'value': 'almost 700', 'allegiance': F}]},
        {'text': 'North of Malancourt the trenches fell on the twenty-eighth; then the Forges brook flooded, and before Haucourt wounded men drowned. On the fifth of April the village fell to hand grenades and flamethrowers, behind the fire of seventeen heavy batteries.',
         'caveat': 'Reichsarchiv: on 28 March the 11th Reserve Division took the trenches north of Malancourt and parts of the village with 500 prisoners; the attack on Haucourt set for 31 March was put off for the flood, riflemen standing almost chest-deep in water; on 5 April (the scanned text misprints the day) two battalions of the 192nd Infantry Brigade took Haucourt, "effectively supported by flamethrowers", and a battalion of the 11th Reserve Division the strongpoint east of it, with 550 prisoners and nine machine guns in all.',
         'claims': ['c389', 'rp_x_haucourt', 'c396', 'c392', 'c421'],
         'events': [ev('MOVE', force='f_304', to=mid(F304B), front=F304B, into='w_fp_west', pace='WITHDRAW', start=0, end_=0.25),
                    ev('MOVE', force='g11r', to=mid(MALN), front=MALN, into='w_maln', pace='CHARGE', start=0.05, end_=0.3),
                    ev('NOTE', at='@haucourt', text='Flood: attack put off, 31 March', start=0.3, end_=0.55),
                    ev('BOMBARD', force='g_guns', at='@haucourt', radiusKm=0.25, weight='HEAVY', weapon='ARTILLERY', start=0.5, end_=0.75),
                    ev('BOMBARD', force='g_guns', at=HAUC_E, radiusKm=0.15, weight='HEAVY', weapon='ARTILLERY', start=0.5, end_=0.75),
                    ev('ENTER', force='g192', to='@haucourt', from_=mid(MALN), into='w_haucourt', pace='CHARGE', start=0.6, end_=0.9),
                    ev('FIRE', force='g192', at='@haucourt', weapon='GRENADES', start=0.85, end_=1),
                    ev('FIRE', force='g192', at='@haucourt', weapon='FLAMETHROWERS', start=0.85, end_=1),
                    ev('NOTE', at=mid(MALN), text='Trenches taken, 28 March', start=0.25)],
         'tally': [{'label': 'French prisoners, Haucourt and its strongpoint', 'value': '550', 'allegiance': E}]},
        {'text': 'On the ninth of April the Germans attacked from Avocourt to Cumières. On the Toter Mann the bombardment left the wire standing and the machine guns alive, and a blockhouse in the saddle between the summits held out.',
         'caveat': 'The breadth of the attack is Madelin\'s. The Reichsarchiv: 44 heavy batteries were assigned to the preparation and, at the Toter Mann, 17 Minenwerfer, whose fire was dissipated because the Germans could see into the French positions from few places; two deserters had warned the French; parts of the 12th Reserve Division held the foremost trench in the saddle, and the attackers lost over 1,250 men. The saddle trench and the blockhouse are placed by this project: the April sketch hides the French line there under its hatching.',
         'claims': ['rp_x_9april_madelin', 'rp_9april', 'c398', 'c400', 'c401', 'c432'],
         'frame': {'center': '@cam_tm', 'spanKm': 4},
         'events': [ev('BOMBARD', force='g_guns', at='@toter_mann', radiusKm=0.45, weight='HEAVY', weapon='ARTILLERY', start=0, end_=0.4),
                    ev('BOMBARD', from_=mid(NK), at='@blockhouse', radiusKm=0.2, weight='HEAVY', weapon='MORTARS', start=0, end_=0.4),
                    ev('FIRE', force='f_mh', target='g12', weapon='MACHINE_GUNS', start=0.4, end_=0.7),
                    ev('MOVE', force='g12', to=mid(SAD), front=SAD, into='w_saddle', pace='CHARGE', start=0.45, end_=0.8),
                    ev('MOVE', force='f_mh', to=mid(FMH47), front=FMH47, into='w_tm47', pace='WITHDRAW', start=0.7, end_=0.9),
                    ev('LOSS', force='g12', severity='HEAVY', start=0.5, end_=1),
                    ev('NOTE', at='@blockhouse', text='Blockhouse holds out', start=0.75)],
         'tally': [{'label': 'German loss, Toter Mann, 9 April', 'value': 'over 1,250', 'allegiance': F}]},
        {'text': 'Béthincourt fell, but the great attack gained little and cost 2,600 men in three days. "April 9th is a glorious day for our armies," Pétain told his troops next morning.',
         'caveat': 'Reichsarchiv: Béthincourt was taken on the troops\' own initiative and the strongpoint the Germans called Wiesenburg fell that afternoon, the Bärentatze on the 10th; "the overall result of the great attack remained slight". The French had ordered the ground north of the Forges brook given up in the night to 1 April. Pétain\'s Order of the Day of 10 April, in the English of the 1930 translation of his book. The French line on Höhe 304 is from the April sketch.',
         'claims': ['rp_9april', 'rp_petain_order', 'c399', 'c395', 'c431', 'c434', 'c432'],
         'frame': {'center': '@cam_april', 'spanKm': 9},
         'events': [ev('MOVE', force='f_304', to=mid(F304_TOP), front=F304_TOP, into='w_304', pace='WITHDRAW', start=0, end_=0.5),
                    ev('NOTE', at='@bethincourt', text='Taken, 9 April'), ev('NOTE', at=WIES, text='Wiesenburg fell', start=0.3), ev('HOLD', force='f_mh'),
                    ev('NOTE', at='@toter_mann', text='The line held', start=0.5)],
         'tally': [{'label': 'German loss, 9 to 11 April', 'value': '2,600', 'allegiance': F}]},
    ]},
    {'title': 'The heights', 'when': '22 April to 20 May', 'light': 'DAY', 'frame': {'center': '@cam_heights', 'spanKm': 7}, 'shots': [
        {'text': 'April went in rain. Men stood knee-deep in water and mud in their trenches, and a general attack on the twenty-second collapsed.',
         'caveat': 'Reichsarchiv.',
         'claims': ['rp_april'],
         'events': [ev('MOVE', force='g11r', to='@g11r_3', pace='CHARGE', start=0, end_=0.45),
                    ev('FIRE', force='f_304', target='g11r', weapon='MACHINE_GUNS', start=0.1, end_=0.7),
                    ev('LOSS', force='g11r', severity='LIGHT', start=0.4, end_=0.7),
                    ev('MOVE', force='g11r', to=mid(MALN), front=MALN, into='w_maln', pace='WITHDRAW', start=0.6, end_=1), ev('HOLD', force='g12')]},
        {'text': 'In May a fresh division went in against Höhe 304, and on the evening of the seventh it stood on the summit. On the twentieth two reserve divisions stormed the crest of the Toter Mann.',
         'caveat': 'Reichsarchiv: the 4th Infantry Division; Attack Group West lost over 8,500 men from 1 to 10 May. Falkenhayn dates the main part of the hill to 7 May; the British official history says nineteen days from 3 May just reached the summit. The Toter Mann is the Crown Prince\'s own account: the 43rd and 44th Reserve Divisions, with over 1,300 prisoners; he watched from the Forges wood. No map of May was traced: the trenches on both heights are those the Reichsarchiv\'s sketch draws for April, and the lines the French fall back to are the next it draws behind them.',
         'claims': ['rp_304', 'c142', 'c148', 'c149', 'c432'],
         'events': [ev('ENTER', force='g4', to=mid(F304_TOP), from_='@bethincourt', via=[wpos('w_baerentatze')], pace='CHARGE', start=0, end_=0.35),
                    ev('CLASH', forces=['g4', 'f_304'], start=0.3, end_=0.4), ev('LOSS', force='g4', severity='HEAVY', start=0.2, end_=0.4),
                    ev('MOVE', force='f_304', to=mid(F304_S), front=F304_S, into='w_304s', pace='WITHDRAW', start=0.36, end_=0.5),
                    ev('MOVE', force='g4', to=mid(F304_TOP), front=F304_TOP, into='w_304', start=0.42, end_=0.5),
                    ev('NOTE', at='@h304', text='Summit reached, 7 May', start=0.4),
                    ev('ENTER', force='g43', to=mid(G43_47), from_='@bethincourt', via=[mid(NK)], pace='CHARGE', start=0.5, end_=0.82),
                    ev('CLASH', forces=['g43', 'f_mh'], start=0.8, end_=0.9), ev('LOSS', force='f_mh', severity='HEAVY', start=0.8, end_=0.92),
                    ev('MOVE', force='f_mh', to=mid(REAR), front=REAR, into='w_rear', pace='WITHDRAW', start=0.88, end_=1),
                    ev('MOVE', force='g43', to=mid(G43_47), front=G43_47, into='w_tm47', start=0.92, end_=1),
                    ev('NOTE', at='@toter_mann', text='Crest stormed, 20 May', start=0.9)],
         'tally': [{'label': 'German loss, 1 to 10 May', 'value': 'over 8,500', 'allegiance': F}]},
        {'text': 'Both heights were taken, and the purpose was not. Four months had gained about four kilometres and cost some 69,000 men; the French batteries still stood behind the Marre ridge, five kilometres beyond the German line.',
         'caveat': 'The Reichsarchiv\'s conclusion and reckoning for the west bank, which runs on to early July: 13 divisions put in one after another, against about 18,000 prisoners and some 30 guns; this replay stops at the storming of the Toter Mann on 20 May. The Crown Prince and Falkenhayn both write that the gains did not let the artillery be brought far enough forward.',
         'claims': ['rp_close', 'rp_cost', 'c132', 'c141'],
         'frame': {'center': '@cam_marre', 'spanKm': 13},
         'events': [ev('FIRE', force='f_guns', at='@talou', weapon='ARTILLERY'), ev('NOTE', at='@marre', text='About 5 km beyond the German line'), ev('HOLD', force='g43'), ev('HOLD', force='g4')],
         'advice': {'advisorRole': 'LOGISTICS', 'nodeId': 'log_guns', 'said': 'The artillery behind the Côte de Marre can be fought only by pushing infantry forward on the west bank.', 'verdict': 'BORNE_OUT'},
         'tally': [{'label': 'German divisions put in', 'value': '13', 'allegiance': F},
                   {'label': 'German loss, west bank, four months', 'value': 'some 69,000', 'allegiance': F},
                   {'label': 'French prisoners', 'value': 'about 18,000', 'allegiance': E}]},
    ]},
]

for k, v in places.items():
    if not v['label']:
        v['label'] = k

replay = {
    'title': 'The west bank of the Meuse',
    'otherwise': {'text': 'History records a different order. On the twenty-ninth of February 1916 Falkenhayn agreed to the attack on the west bank of the Meuse, to be ready by the fourth or fifth of March. He meant it to fight the French artillery behind the Marre ridge, and so to relieve his attack on the east bank.',
                  'claims': ['c346', 'c275', 'c274']},
    'forces': forces,
    'works': works,
    'scenes': scenes,
    'result': {'text': 'Höhe 304 and the Toter Mann were taken by the end of May; the French guns behind the Marre ridge, the purpose of the attack, were never reached.',
               'claims': ['c142', 'c149', 'rp_close']},
}

used = set()


def walk(x):
    if isinstance(x, str) and x.startswith('@'):
        used.add(x[1:])
    elif isinstance(x, dict):
        for v in x.values():
            walk(v)
    elif isinstance(x, list):
        for v in x:
            walk(v)


walk(replay)
missing = used - set(places)
assert not missing, missing
out = {'briefingId': 'verdun_west_bank_1916__german', 'places': {k: v for k, v in places.items() if k in used}, 'replay': replay}
path = os.path.join('research', 'verdun_west_bank_1916__german', 'replay.json')
with open(path, 'w', encoding='utf8') as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
    f.write('\n')
n = sum(len(s['shots']) for s in scenes)
w = sum(len(sh['text'].split()) for s in scenes for sh in s['shots'])
print(f'{path}: {len(scenes)} scenes, {n} shots, {w} words, {len(forces)} forces, {len(works)} works, {len(out["places"])} places')
