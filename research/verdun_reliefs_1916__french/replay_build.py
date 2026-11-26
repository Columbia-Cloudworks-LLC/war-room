"""Writes research/verdun_reliefs_1916__french/replay.json. Edit this file, not the JSON.

  python3 -I research/verdun_reliefs_1916__french/replay_build.py   (from the repo root)
  npm run stage -- verdun_reliefs_1916__french

Works pass, November 2026 (research/verdun_1916__common/works-brief.md; research/replay__common/
author-brief.md, "Trench warfare" and "Nobody stands about in the open"). Traced paths come from
works_paths.json (written by works_paths.py from the common traces): those works are SURVEYED and name
their sheet. What no sheet prints stays RECONSTRUCTED along sourced places. Forces' fronts are vertices
of the work they hold.
"""
import json

TR = json.load(open('research/verdun_reliefs_1916__french/works_paths.json', encoding='utf-8'))
def tp(i): return TR[i]['path']
def near(i, lat, lon): return min(tp(i), key=lambda q: (q['lat'] - lat) ** 2 + ((q['lon'] - lon) * 0.65) ** 2)
def mid(i): return tp(i)[len(tp(i)) // 2]
def ends(i): return [tp(i)[0], tp(i)[-1]]
S16 = dict(start='sk16_german_start_4apr', avo='sk16_french_01', front='sk16_french_34', sbeth='sk16_french_51', caur='sk16_french_72', second='sk16_french_66')
S11 = dict(fr='sk11_french_front_thiaumont_caillette_vaux', frv='sk11_french_front_fort_vaux', ger='sk11_german_start_16apr_douaumont_caillette', gerv='sk11_german_start_16apr_vaux_woevre')
GAZ = 'gazetteer.md'
places = {}
def pl(key, lat, lon, label, frm=GAZ):
    places[key] = dict(lat=lat, lon=lon, label=label, **{'from': frm})
    return '@' + key

# ---- sourced places (gazetteer.md) ----
pl('barleduc', 48.7713, 5.1624, 'Bar-le-Duc'); pl('naives', 48.7947, 5.2167, 'Naives'); pl('erize', 48.9018, 5.2371, 'Érize-la-Grande')
pl('chaumont', 48.9278, 5.2562, 'Chaumont-sur-Aire'); pl('heippes', 48.994, 5.2938, 'Heippes'); pl('souilly', 49.0277, 5.2858, 'Souilly')
pl('lemmes', 49.0665, 5.2856, 'Lemmes'); pl('regret', 49.1468, 5.3408, 'Regret'); pl('nixeville', 49.1098, 5.2754, 'Nixéville')
pl('blercourt', 49.1122, 5.2378, 'Blercourt'); pl('verdun', 49.1589, 5.3867, 'Verdun'); pl('sommeilles', 48.9029, 4.9522, 'Sommeilles')
pl('dugny', 49.1075, 5.3859, 'Dugny'); pl('rembercourt', 48.9102, 5.1777, 'Rembercourt'); pl('beauzee', 48.9688, 5.1943, 'Beauzée')
pl('hill304', 49.2252, 5.2077, 'Hill 304'); pl('morthomme', 49.2281, 5.2511, 'Mort-Homme'); pl('avocourt', 49.2068, 5.1424, 'Avocourt')
pl('s_beth', 49.2479, 5.2334, 'South of Béthincourt', 'gazetteer.md: 500 m south of the village node (Bidou, c303)')
pl('cumieres', 49.2321, 5.2805, 'Cumières'); pl('malancourt', 49.2417, 5.18, 'Malancourt'); pl('bethincourt', 49.2524, 5.2334, 'Béthincourt')
pl('corbeaux', 49.2421, 5.2810, 'Bois des Corbeaux'); pl('bois_bourrus', 49.1923, 5.2992, 'Bois Bourrus')
pl('germonville', 49.1767, 5.2825, 'Germonville'); pl('fromereville', 49.1589, 5.2875, 'Fromeréville'); pl('frana', 49.1208, 5.2647, 'Frana farm')
pl('jouy', 49.1342, 5.2222, 'Jouy-en-Argonne'); pl('montzeville', 49.1908, 5.2228, 'Montzéville'); pl('marre', 49.2105, 5.3021, 'Marre')
pl('bras', 49.2096, 5.3756, 'Bras'); pl('fort_marre', 49.1957, 5.3148, 'Fort de Marre')
pl('thiaumont', 49.2107, 5.4218, 'Thiaumont farm'); pl('thiaumont_work', 49.2067, 5.4197, 'Thiaumont work'); pl('caillette', 49.2112, 5.4446, 'Caillette wood')
pl('douaumont_fort', 49.2168, 5.4388, 'Fort Douaumont'); pl('douaumont_village', 49.2108, 5.4276, 'Douaumont village'); pl('vaux_village', 49.2111, 5.4728, 'Vaux')
pl('etang_vaux', 49.2070, 5.4573, 'Vaux pond'); pl('fort_vaux', 49.2005, 5.4702, 'Fort Vaux'); pl('fleury', 49.1945, 5.4331, 'Fleury')
pl('froideterre', 49.1976, 5.4039, 'Froideterre'); pl('souville', 49.1878, 5.4391, 'Fort Souville'); pl('st_michel', 49.1757, 5.4148, 'Fort Saint-Michel')
# ---- drawing points (said to be so) ----
D = 'drawing point'
pl('road_frame', 48.99, 5.27, 'The Bar-le-Duc road', 'camera only')
pl('rail_frame', 49.0, 5.18, 'The new line', 'camera only')
pl('left_frame', 49.228, 5.225, 'Left bank', 'camera only')
pl('mh_frame', 49.231, 5.268, 'Mort-Homme', 'camera only')
pl('relief_frame', 49.185, 5.265, 'Behind the Mort-Homme', 'camera only')
pl('front_frame', 49.215, 5.33, 'The front', 'camera only')
pl('vaux_frame', 49.206, 5.462, 'Vaux', 'camera only')
pl('crest_frame', 49.195, 5.442, 'Fleury', 'camera only')
pl('left_mid', 49.2305, 5.2280, 'Left-bank line', 'camera only')
pl('mh_s', 49.2266, 5.2511, 'Behind the crest', D + ': 170 m south of the Mort-Homme point (Jubert: just short of the main crest)')
pl('night_e', 49.2294, 5.2549, 'Towards the Caurettes height', 'works/traces: the west end of the red line Skizze 16 draws west of its lettering Caurettes-Höhe (sk16_french_68); Jubert gives the direction, not the end')
pl('mh_rear', 49.2215, 5.2511, 'Behind the Mort-Homme', D + ': 700 m south of the Mort-Homme point, for the ravine behind the hill that Jubert names without coordinates')
pl('saddle', 49.2298, 5.2487, 'The saddle', D + ': 250 m north-west of the Mort-Homme point, inside the shell-hole field; the Reichsarchiv says only "between the two summits"')
pl('g_304', 49.2290, 5.2010, 'Before Hill 304', D + ': between the German line and the French trench north of Hill 304')
pl('ger_n', 49.29, 5.24, 'To the north', D + ': only the direction the German fire came from')
pl('ger_ne', 49.26, 5.47, 'To the north-east', D + ': only the direction the German fire came from')
pl('fr_s', 49.19, 5.31, 'Marre ridge', D + ': only the direction the French fire came from')
pl('fr_se', 49.17, 5.42, 'Behind the right bank', D + ': only the direction the French fire came from')
pl('vaux_w', 49.2005, 5.4660, 'West of Fort Vaux', D + ': 300 m west of the fort')
pl('crest_mid', 49.2006, 5.4264, 'The crest', D + ': midway between the Thiaumont work and Fleury')
pl('last_mid', 49.1818, 5.4270, 'The last position', D + ': midway between Fort Saint-Michel and Fort Souville')
pl('souv_n', 49.1893, 5.4391, 'Before Fort Souville', D + ': 170 m north of the fort')
pl('ger_rear', 49.235, 5.445, 'German rear', D + ': north of Fort Douaumont; the sources give no place')

ROAD_UP = ['@naives', '@erize', '@chaumont', '@heippes', '@souilly', '@lemmes']
ROAD_DOWN = list(reversed(ROAD_UP))

def work(workId, kind, allegiance, claims, label=None, path=None, position=None, radiusKm=None, state=None, unbuilt=False, featureId=None, trace=None):
    w = dict(workId=workId, kind=kind, allegiance=allegiance, claims=claims)
    if trace: w.update(basis='SURVEYED', tracedFrom=TR[trace]['tracedFrom'], path=tp(trace))
    else: w['basis'] = 'RECONSTRUCTED'
    if label: w['label'] = label
    if state: w['state'] = state
    if path: w['path'] = path
    if position: w['position'] = position
    if radiusKm: w['radiusKm'] = radiusKm
    if unbuilt: w['unbuilt'] = True
    if featureId: w['featureId'] = featureId
    return w

SH16 = ['c435', 'c437']; SH11 = ['c443', 'c445']   # what each sheet is, and that its red lines are French only by the volume's convention
WORKS = [
    # Left bank, from Skizze 16 (a German compilation of 1936; red lines undated).
    work('w_ger_start', 'TRENCH', 'ENEMY', ['c438', 'c436', 'c435'], 'German line of 4 April', trace=S16['start']),
    work('w_fr_avo', 'TRENCH', 'FRIENDLY', ['c450'] + SH16, 'Avocourt to Hill 304', trace=S16['avo'], featureId='front_avocourt'),
    work('w_fr_front', 'TRENCH', 'FRIENDLY', ['c451'] + SH16, 'Hill 304 to the Mort-Homme', trace=S16['front'], featureId='front_leftbank'),
    work('w_fr_sbeth', 'TRENCH', 'FRIENDLY', ['c452'] + SH16, 'South of Béthincourt', trace=S16['sbeth']),
    work('w_fr_caur', 'TRENCH', 'FRIENDLY', ['c453'] + SH16, 'Les Caurettes to Cumières', trace=S16['caur']),
    work('w_second', 'TRENCH', 'FRIENDLY', ['c454', 'c388', 'c389'] + SH16, 'Second position', trace=S16['second']),
    work('w_craters', 'CRATERS', 'FRIENDLY', ['c372', 'c398'], 'Shell holes', position='@morthomme', radiusKm=0.6, featureId='works_craters_mh'),
    work('w_night', 'TRENCH', 'FRIENDLY', ['c394'], 'Trench dug in a night', path=['@mh_s', '@night_e'], unbuilt=True),
    work('w_post_montzeville', 'POST', 'FRIENDLY', ['c424'], 'Ambulances: Montzéville', position='@montzeville'),
    work('w_post_marre', 'POST', 'FRIENDLY', ['c424'], 'Ambulances: Marre', position='@marre'),
    work('w_post_bras', 'POST', 'FRIENDLY', ['c424'], 'Ambulances: Bras', position='@bras'),
    # Right bank, from Skizze 11 (the German starting position of 16 April and the French lines facing it).
    work('w_fr_right', 'TRENCH', 'FRIENDLY', ['c448'] + SH11, 'French front', trace=S11['fr']),
    work('w_fr_fortvaux', 'TRENCH', 'FRIENDLY', ['c449'] + SH11, 'To Fort Vaux', trace=S11['frv']),
    work('w_ger_right', 'TRENCH', 'ENEMY', ['c446', 'c444', 'c443'], 'German line of 16 April', trace=S11['ger']),
    work('w_ger_vaux', 'TRENCH', 'ENEMY', ['c447', 'c444', 'c443'], 'German line of 16 April', trace=S11['gerv']),
    work('w_douaumont', 'FORT', 'ENEMY', ['c351'], 'Fort Douaumont', position='@douaumont_fort', featureId='site_douaumont'),
    work('w_fort_vaux', 'FORT', 'FRIENDLY', ['rp_01'], 'Fort Vaux', position='@fort_vaux', featureId='works_fort_vaux'),
    # June: no sheet traced for these dates. The crest and the last position are not drawn as trenches: Pétain
    # names them only for 23 June and no source says when they were dug, so a trench there would stand from April.
    work('w_crest_holes', 'CRATERS', 'FRIENDLY', ['rp_04'], 'The crest, shelled', position='@crest_mid', radiusKm=0.6, unbuilt=True),
    work('w_souville', 'FORT', 'FRIENDLY', ['rp_04', 'rp_10'], 'Fort Souville', position='@souville'),
    work('w_froideterre', 'FORT', 'FRIENDLY', ['rp_07', 'c383'], 'Froideterre', position='@froideterre', featureId='works_froideterre'),
]

def force(forceId, label, allegiance, kind, claims, position=None, front=None, into=None, featureId=None):
    f = dict(forceId=forceId, label=label, allegiance=allegiance, kind=kind, claims=claims)
    if position: f['position'] = position
    if front: f['front'] = front
    if into: f['into'] = into
    if featureId: f['featureId'] = featureId
    return f

F34 = tp(S16['front']); F72 = tp(S16['caur']); F66 = tp(S16['second'])
G_L = [near(S16['start'], 49.2207, 5.1756), near(S16['start'], 49.2503, 5.2180)]     # Avocourt wood edge to west of Béthincourt
G_M = [near(S16['start'], 49.2547, 5.2348), near(S16['start'], 49.2400, 5.2400)]     # round Béthincourt to north-west of the Toter Mann
G_TM = near(S16['start'], 49.2381, 5.2404)
G_S = [near(S16['start'], 49.2357, 5.2603), near(S16['start'], 49.2357, 5.2760)]     # south edge of the Raben-Wald
FORCES = [
    force('fr_alby', "Alby's group", 'FRIENDLY', 'INFANTRY', ['c309', 'c312'], mid(S16['avo']), ends(S16['avo']), 'w_fr_avo'),
    force('fr_bal', "Balfourier's group", 'FRIENDLY', 'INFANTRY', ['c309', 'c312', 'c303'], F34[4], [F34[0], F34[9]], 'w_fr_front'),
    force('fr_sb', 'Line south of Béthincourt', 'FRIENDLY', 'INFANTRY', ['c303', 'c235'], mid(S16['sbeth']), ends(S16['sbeth']), 'w_fr_sbeth'),
    force('fr_mh', 'Mort-Homme to Cumières', 'FRIENDLY', 'INFANTRY', ['c356', 'c420'], F72[4], ends(S16['caur']), 'w_fr_caur'),
    force('garrison', '94th and 150th', 'FRIENDLY', 'INFANTRY', ['c398'], '@morthomme', None, 'w_craters'),
    force('j151', '151st Infantry', 'FRIENDLY', 'INFANTRY', ['c394', 'c395'], '@mh_s', None, 'w_craters'),
    force('r254', '254th, one battalion', 'FRIENDLY', 'INFANTRY', ['c397', 'c398']),
    force('r254b', '254th, 5th battalion', 'FRIENDLY', 'INFANTRY', ['c399']),
    force('ger_left', 'German divisions, left bank', 'ENEMY', 'INFANTRY', ['c319', 'c323'], near(S16['start'], 49.2427, 5.1957), G_L, 'w_ger_start'),
    force('ger_mh', 'Twenty-second Reserve Corps', 'ENEMY', 'INFANTRY', ['c380', 'c321'], near(S16['start'], 49.2460, 5.2390), G_M, 'w_ger_start'),
    force('ger_tm', '12th Reserve Division, parts', 'ENEMY', 'INFANTRY', ['c415']),
    force('ger_storm', 'Storm parties', 'ENEMY', 'INFANTRY', ['c417']),
    force('fr_right', 'Division in line', 'FRIENDLY', 'INFANTRY', ['c327', 'c368'], mid(S11['fr']), ends(S11['fr']), 'w_fr_right'),
    force('fresh', 'Fresh division', 'FRIENDLY', 'INFANTRY', ['c327']),
    force('ger_right', 'German divisions, right bank', 'ENEMY', 'INFANTRY', ['c324', 'c351', 'c198'], mid(S11['ger']), ends(S11['ger']), 'w_ger_right'),
    force('ger_assault', 'Assault troops', 'ENEMY', 'INFANTRY', ['rp_01']),
    force('vaux_garrison', "Raynal's garrison", 'FRIENDLY', 'INFANTRY', ['rp_01', 'rp_03'], '@fort_vaux', None, 'w_fort_vaux'),
    force('petain_hq', 'Pétain', 'FRIENDLY', 'PEOPLE', ['c147', 'c359'], '@souilly', featureId='site_souilly'),
    force('lorries_up', 'Lorries, loaded', 'FRIENDLY', 'TRANSPORT', ['c134', 'c135'], '@barleduc'),
    force('lorries_down', 'Lorries, returning', 'FRIENDLY', 'TRANSPORT', ['c134', 'c135'], '@regret'),
    force('ninth', 'Ninth Corps', 'FRIENDLY', 'INFANTRY', ['c223', 'c287']),
    force('meusien', 'The Meusien', 'FRIENDLY', 'TRANSPORT', ['c140', 'c429']),
    force('trains', 'Munitions trains', 'FRIENDLY', 'TRANSPORT', ['c369']),
    force('four_fresh', 'Four fresh divisions', 'FRIENDLY', 'INFANTRY', ['rp_07']),
]

def E(kind, **kw): return dict(kind=kind, **kw)
def shot(text, claims, events, caveat=None, frame=None, advice=None, tally=None):
    s = dict(text=text, claims=claims, events=events)
    if caveat: s['caveat'] = caveat
    if frame: s['frame'] = frame
    if advice: s['advice'] = advice
    if tally: s['tally'] = tally
    return s
def T(label, value, allegiance='FRIENDLY'): return dict(label=label, value=value, allegiance=allegiance)
def F(center, span): return dict(center=center, spanKm=span)

SCENES = [
  dict(title='The ninth of April', when='9 April 1916, three days before the reply', light='DAY', conditions=['MUD'], frame=F('@left_mid', 12), shots=[
    shot("Three days before the reply the French held a line of trenches from Avocourt to Cumières, with shell holes overlapping on the Mort-Homme. Two prisoners had named the ninth as the day.",
         ['c303', 'c304', 'c372', 'c391', 'c322', 'c341', 'c442'],
         [E('HOLD', force='fr_alby'), E('HOLD', force='fr_bal'), E('HOLD', force='fr_sb'), E('HOLD', force='fr_mh'), E('HOLD', force='garrison')],
         caveat="The trenches are traced from Skizze 16 of the German official history (1936), whose red lines are French only by the volume's colour convention and are not dated; which of them was held on 9 April the sheet does not say, and the stretches manned here are those nearest the places Bidou and Madelin name. The French line on the Mort-Homme itself is hidden on the sheet and is not drawn: its garrison is shown in the shell holes the Seventh Corps reported on 5 March. Jubert has two Poles who had fallen into French hands foretell the attack on the 8th; the Reichsarchiv calls them deserters. The swampy ground is the Crown Prince's, for April as a whole."),
    shot("In the morning forty-four heavy batteries and, at the Mort-Homme, seventeen trench mortars opened. One belt of fire crushed the line trenches east from Hill 304; another barred the ravine behind the Mort-Homme.",
         ['c392', 'c406', 'c407'],
         [E('BOMBARD', weight='HEAVY', front=[F34[0], F34[-1]], radiusKm=0.35, **{'from': '@ger_n'}),
          E('BOMBARD', weight='HEAVY', weapon='MORTARS', at='@morthomme', radiusKm=0.3, **{'from': '@ger_n'}, start=0.2, end=1),
          E('BOMBARD', weight='HEAVY', at='@mh_rear', radiusKm=0.4, **{'from': '@ger_n'}, start=0.1, end=1),
          E('WRECK', work='w_fr_front', state='BATTERED', start=0.5, end=1),
          E('HOLD', force='fr_bal'), E('HOLD', force='garrison')],
         caveat="The hour is not settled. Jubert, watching from the second position, says the bombardment began at seven; the Reichsarchiv's fire for effect began at nine in the morning or after (the minutes are lost in the scan) and its assault at one or after; the Michelin guide has the attack at noon. The two belts of fire are Jubert's, who says from Hill 304 to 285; the ravine he names has no coordinates and the fire is drawn 700 metres behind the hill. The batteries and mortars are the Reichsarchiv's, which says the contents of seventeen and a half ammunition trains were fired that day (the scan prints '17V?') and judges the fire ineffective at the Mort-Homme.",
         tally=[T('German heavy batteries, 9 April', '44', 'ENEMY')]),
    shot("Then the infantry came on. Machine guns met them before the uncut wire, and the French barrage proved very effective.",
         ['c239', 'c322', 'c380', 'c418', 'c323'],
         [E('MOVE', force='ger_left', to='@g_304', pace='CHARGE', start=0, end=0.5),
          E('FIRE', force='fr_bal', target='ger_left', weapon='MACHINE_GUNS', start=0.1, end=0.7),
          E('FIRE', force='fr_alby', target='ger_left', weapon='RIFLES', start=0.1, end=0.7),
          E('BOMBARD', weight='HEAVY', front=[G_L[0], G_S[1]], radiusKm=0.3, **{'from': '@fr_s'}, start=0.15, end=0.9),
          E('LOSS', force='ger_left', severity='HEAVY', start=0.4, end=0.6),
          E('MOVE', force='ger_left', to=near(S16['start'], 49.2427, 5.1957), front=G_L, into='w_ger_start', pace='WITHDRAW', start=0.6, end=1)],
         caveat="Madelin for the breadth of the assault, from Avocourt to Cumières, and that the line held; the Reichsarchiv for the garrisons unshaken, the machine guns not silenced, the wire not destroyed, strong continuous obstacles before the new French positions, and the French barrage very effective. Where the French batteries stood is not sourced: the fire is drawn coming from the south. The German line is the sheet's starting position of 4 April; by the 9th it stood farther forward round Haucourt.",
         tally=[T('German losses, 9 to 11 April', '2,600', 'ENEMY')]),
    shot("On the Mort-Homme the 8th Chasseurs were attacked on three sides, and held. By the tenth the Germans held one French trench in the saddle between the summits.",
         ['c356', 'c357', 'c415', 'c416', 'c414', 'c440', 'c436'],
         [E('ENTER', force='ger_tm', to=G_TM, into='w_ger_start', start=0, end=0.05),
          E('MOVE', force='ger_tm', to='@saddle', into='w_craters', pace='CHARGE', start=0.1, end=0.6),
          E('FIRE', force='garrison', target='ger_tm', weapon='RIFLES', start=0.1, end=0.7),
          E('LOSS', force='ger_tm', severity='HEAVY', start=0.3, end=0.6),
          E('MOVE', force='ger_mh', to=mid(S16['sbeth']), front=ends(S16['sbeth']), into='w_fr_sbeth', pace='CHARGE', start=0.2, end=0.8),
          E('FIRE', force='fr_sb', target='ger_mh', weapon='MACHINE_GUNS', start=0, end=0.35),
          E('MOVE', force='fr_sb', to=F34[14], front=[F34[10], F34[-1]], into='w_fr_front', pace='WITHDRAW', start=0.35, end=0.8),
          E('HOLD', force='fr_mh'),
          E('NOTE', at='@bethincourt', text='9 April: Béthincourt')],
         frame=F('@mh_frame', 6),
         caveat="Madelin for the Chasseurs and Captain de Surian's message; the Reichsarchiv for the saddle trench, held by parts of the 12th Reserve Division by the 10th while a blockhouse behind a strong obstacle still held out, and for more than 1,250 men lost at the Mort-Homme and east of it. The saddle is drawn among the shell holes: the sheet hides the trenches there. South of Béthincourt the Reichsarchiv's sketch draws the line reached on 9 to 11 April beyond the French trench, which is shown given up; French accounts say the line held, and Pétain had reported a straightening there on the 8th. The Reichsarchiv has Béthincourt taken on the 9th with about 550 prisoners; Madelin says it was abandoned. Which summit was whose is disputed: Madelin says the lost summit 295 was shelled by the French until it stayed unoccupied, the Michelin guide that the French held Hill 295.",
         tally=[T('German losses at the Mort-Homme, 9 April', 'over 1,250', 'ENEMY')]),
  ]),
  dict(title='The relief', when='10 to 11 April 1916, by night', light='NIGHT', conditions=['MUD'], frame=F('@mh_frame', 6), shots=[
    shot("At ten on the night of the tenth, storm parties with grenades and flamethrowers took two trenches north-west of Les Caurettes, while the guns sealed them off.",
         ['c417', 'c453', 'c341'],
         [E('ENTER', force='ger_storm', to=G_S[0], front=G_S, into='w_ger_start', start=0, end=0.05),
          E('BOMBARD', weight='HEAVY', front=[F72[0], F72[3]], radiusKm=0.25, **{'from': '@ger_n'}, start=0, end=0.7),
          E('MOVE', force='ger_storm', to=F72[1], front=[F72[0], F72[3]], into='w_fr_caur', pace='CHARGE', start=0.1, end=0.75),
          E('FIRE', force='ger_storm', target='fr_mh', weapon='FLAMETHROWERS', start=0.55, end=0.85),
          E('FIRE', force='ger_storm', target='fr_mh', weapon='GRENADES', start=0.5, end=0.9),
          E('LOSS', force='fr_mh', severity='HEAVY', start=0.7, end=0.9),
          E('MOVE', force='fr_mh', to=F72[6], front=[F72[4], F72[-1]], into='w_fr_caur', pace='WITHDRAW', start=0.8, end=1)],
         caveat="The Reichsarchiv (1936): the two front trenches north-west of Les Caurettes at ten in the evening, the trench just east of the Mort-Homme in grenade fighting early on the 11th; about 400 prisoners, three guns and five machine guns in all, for about 100 men lost. Its sketch draws one red line north of Les Caurettes, not two: that line is used. Madelin says Cumières stayed French, without giving the day of the second assault; the 10th is the 254th's journal's. The mud is the Reichsarchiv's wet weather of April on this bank (the trenches knee-deep in water and mud); no source gives the weather of these two nights, and Jubert's cloudburst is a night he does not date (see the way down).",
         advice=dict(advisorRole='OPS', nodeId='ops_leftbank', said='Your order of the tenth said they would doubtless attack again', verdict='BORNE_OUT'),
         tally=[T('Prisoners lost, 10 and 11 April', 'about 400')]),
    shot("That same evening a relief was on the road: the 254th Infantry left Jouy-en-Argonne at 17:00 and reached Germonville at 21:00.",
         ['c397'],
         [E('ENTER', force='r254', to='@germonville', via=['@frana', '@fromereville'], **{'from': '@jouy'})],
         frame=F('@relief_frame', 14),
         caveat="The regiment's war journal, as printed in 1930: by Frana farm and Fromeréville. The track between the places it names is drawn, not sourced."),
    shot("In the dark one battalion took over the Mort-Homme from what was left of the 94th and 150th, scattered over the ground. Another, its guides knowing the way badly, wandered in the Bois Bourrus until daybreak.",
         ['c398', 'c399'],
         [E('MOVE', force='r254', to='@morthomme', via=['@bois_bourrus'], into='w_craters', start=0, end=0.55),
          E('LOSS', force='garrison', severity='HEAVY', start=0, end=0.1),
          E('ENTER', force='r254b', to='@bois_bourrus', **{'from': '@germonville'}, start=0.1, end=0.5),
          E('MOVE', force='r254b', to='@mh_s', into='w_craters', start=0.7, end=1),
          E('NOTE', at='@bois_bourrus', text='Lost until daybreak')],
         frame=F('@relief_frame', 14),
         caveat="The 254th's journal: the Vayssière battalion and a machine-gun company replaced units 'décimées et éparses sur le terrain'; the 5th battalion reached the Mort-Homme at noon, without losses, 'par miracle'. Jubert, a few days earlier, went up past the Bois Bourrus through more than two kilometres of communication trench, which no sheet prints. Where the relieved units went is not recorded, and they are left where they stood."),
    shot("Behind the crest ran a continuous trench, the work of a single night. At four on the morning of the eleventh the 151st was relieved, one company down to the strength of a section.",
         ['c394', 'c395'],
         [E('DIG', work='w_night', start=0, end=0.6),
          E('MOVE', force='j151', to='@mh_s', front=['@mh_s', '@night_e'], into='w_night', start=0.3, end=0.6),
          E('LOSS', force='j151', severity='HEAVY', start=0.7, end=0.9)],
         frame=F('@mh_s', 2.5),
         caveat="The trench is Jubert's, of the 151st, but he writes of it in May: 'la tranchée continue, travail formidable d'une nuit', twenty metres short of the main crest, as his unit had found it 'on the 11th', with no month. That this was 11 April is a reading, a likely one; he does not say which night it was dug or by whom, so no one is shown digging it; his regiment is drawn in it. It runs towards the Caurettes height as far as the sheet's next red line; that end is drawn, not sourced."),
  ]),
  dict(title='The way down', when='Mid-April 1916, the day not given', light='NIGHT', conditions=['RAIN', 'MUD'], frame=F('@relief_frame', 16), shots=[
    shot("Three of the 151st's officers went down by night, ten hours on foot, to Blercourt and the lorries. A cloud burst over them and they stood ankle-deep in liquid mud.",
         ['c401', 'rp_16', 'c134'],
         [E('MOVE', force='j151', to='@blercourt', via=['@bois_bourrus', '@germonville', '@fromereville'], pace='WITHDRAW', start=0, end=0.8),
          E('HOLD', force='r254')],
         frame=F('@relief_frame', 16),
         caveat="Jubert names Captain Gelly, Nicot and himself, and gives no day; the regiment had gone at 04:00 on the 11th and he stayed on some days, so this is after the night of the relief, not part of it. He names Blercourt, the lorries at four o'clock and Sandrupt at three the next morning. The marker stands for the regiment's way down, drawn through the places the 254th came up by; the rain and the mud are his, for that night."),
  ]),
  dict(title='The reply', when='12 April 1916', light='DAY', frame=F('@road_frame', 75), shots=[
    shot("On the twelfth of April Pétain answered Chantilly. It is necessary to send new units, he wrote, picked from those which have not yet seen service on the Verdun front.",
         ['c220'],
         [E('NOTE', at='@souilly', text='12 April: send new units'), E('HOLD', force='petain_hq')],
         caveat="The reply as Pétain prints it in his book of 1930 (English translation); he gives no hour."),
    shot("Joffre yielded. He ordered the Ninth Corps to Bar-le-Duc, the very corps he had wished to keep, and asked only for a tired corps in exchange.",
         ['c223', 'c218'],
         [E('ENTER', force='ninth', to='@barleduc', start=0, end=0.4)],
         caveat="Pétain's own account; he does not date Joffre's answer or name the tired corps. The Reichsarchiv (1936) reads the French documents as showing Joffre granting reinforcements only hesitantly.",
         advice=dict(advisorRole='OPS', nodeId='ops_telegram', said='You must do all you can, it says, to spare them from calling on the last perfectly fresh corps they have, the Ninth.', verdict='UNHEEDED')),
    shot("Lorries carried fresh troops up the road and the relieved back. The millwheel went on turning, and the Somme was left about thirty French divisions, a third fewer than planned.",
         ['c134', 'c127', 'c224', 'c225'],
         [E('MOVE', force='ninth', to='@nixeville', via=ROAD_UP),
          E('MOVE', force='lorries_up', to='@regret', via=ROAD_UP),
          E('MOVE', force='lorries_down', to='@barleduc', via=ROAD_DOWN)],
         caveat="Heuzé (1918) describes the working of the road for the battle as a whole, not for this corps. The millwheel is Pétain's phrase; the thirty divisions are his figure for the Somme force as it stood in April.",
         tally=[T('French divisions for the Somme', 'about 30')]),
    shot("Beside the road ran the Meusien, its wagons fitted to carry the wounded back; thirty-five trains a day supplied the sector that April. Motor ambulances, always singly, went out for the wounded as far as Esnes, soon pulled back to Montzéville, and to Marre and Bras.",
         ['c427', 'c429', 'c424', 'c140'],
         [E('ENTER', force='meusien', to='@verdun', via=['@rembercourt', '@beauzee', '@souilly'], **{'from': '@barleduc'}),
          E('MOVE', force='lorries_up', to='@barleduc', via=ROAD_DOWN),
          E('MOVE', force='lorries_down', to='@regret', via=ROAD_UP),
          E('NOTE', at='@montzeville', text='Ambulance pick-up points')],
         caveat="The trains and the wounded rest on the Musée du génie alone (22 trains a day at the start of the year, 31 in March, 35 in April: it does not say in so many words that all were the Meusien's; the wounded in fitted goods wagons and special trains of 250, to Bar-le-Duc and Revigny); Pétain's figures and those of a medical-history article differ. Heuzé (1918) for the ambulance points, which he does not date: Esnes, soon withdrawn to Montzéville, Hill 272, Marre, Bras and the Belleville quarry. The railway is drawn through the places Madelin and the museum name.",
         tally=[T('Trains a day supplying the sector, April', '35')]),
  ]),
  dict(title='Two ways to hold a line', when='14 April to 1 May 1916', light='DAY', conditions=['MUD'], frame=F('@front_frame', 30), shots=[
    shot("On the fourteenth the battalion of the 254th came down to the second position, after four days. By the first of May the Ninth Corps was among the Second Army's seven, and forty divisions had passed through Verdun.",
         ['c400', 'c287', 'c191', 'c341', 'c454', 'c388'],
         [E('MOVE', force='r254', to=F66[5], front=[F66[3], F66[7]], into='w_second', pace='WITHDRAW', start=0, end=0.5),
          E('LEAVE', force='fr_bal', to='@montzeville', start=0.2, end=0.6),
          E('MOVE', force='ninth', to=F34[4], front=[F34[0], F34[9]], into='w_fr_front', start=0.2, end=0.9),
          E('HOLD', force='fr_alby')],
         caveat="The 254th's journal: its 6th battalion, in line from the night of 10 April, was relieved on the 14th by the 287th and went to the second position. That position is drawn on the red line the Reichsarchiv's Skizze 16 (1936) prints north-west of Chattancourt, which fits Jubert's line of trenches running east towards Chattancourt; that they are the same is this project's reading. Pétain's balance sheet of 1 May lists the corps from west to east, the Ninth between the Seventh and the Thirty-second; he does not give its ground, so the stretch it takes over here is drawn, not sourced. The mud is the Crown Prince's, for April as a whole.",
         tally=[T('French divisions through Verdun', '40 by 1 May')]),
    shot("The Germans saw the French before Fort Vaux change their divisions after only a few days. They left their own in the line and filled the gaps with men.",
         ['c327', 'c203', 'c197', 'c198', 'c448', 'c446'],
         [E('LEAVE', force='fr_right', to='@verdun', start=0.3, end=1),
          E('ENTER', force='fresh', to=mid(S11['fr']), front=ends(S11['fr']), into='w_fr_right', **{'from': '@verdun'}, start=0, end=0.7),
          E('HOLD', force='ger_right')],
         frame=F('@vaux_frame', 9),
         caveat="The Reichsarchiv (1936), in its account of the first half of April, and the Crown Prince; Pétain for the German method. The Reichsarchiv adds that the Seventh Reserve and Fifteenth Corps, of the first attack, were never relieved at all. Both lines are traced from its Skizze 11: the German starting position of 16 April and the red French front facing it, French only by the volume's colour convention."),
    shot("At midnight on the first of May Pétain handed the Second Army to Nivelle and took the Centre Group of Armies, with orders to keep Verdun at twenty-four divisions.",
         ['c208', 'c359', 'c360', 'c269'],
         [E('MOVE', force='petain_hq', to='@barleduc', via=['@heippes', '@chaumont', '@erize', '@naives']),
          E('MOVE', force='lorries_up', to='@regret', via=ROAD_UP),
          E('MOVE', force='lorries_down', to='@barleduc', via=ROAD_DOWN),
          E('NOTE', at='@souilly', text='Nivelle: Second Army')],
         frame=F('@road_frame', 75),
         caveat="Both from Pétain, who adds that Castelnau telephoned the news on 19 April and that he was even to try to reduce the number. The Reichsarchiv (1936) says the tensions over the reliefs led to the appointment; Pétain draws no such link.",
         tally=[T('Ceiling for the Verdun army', '24 divisions')]),
  ]),
  dict(title='Fort Vaux', when='1 to 7 June 1916', light='DAY', frame=F('@vaux_frame', 6), shots=[
    shot("By late May fifty French divisions had been through the battle. In June three German corps were thrown at Fort Vaux; assault troops got onto its roof and closed round it on three sides.",
         ['c300', 'rp_01', 'c447'],
         [E('ENTER', force='ger_assault', to=near(S11['gerv'], 49.2045, 5.4680), into='w_ger_vaux', start=0, end=0.05),
          E('MOVE', force='ger_assault', to='@fort_vaux', into='w_fort_vaux', pace='CHARGE', start=0.2, end=0.9),
          E('FIRE', force='vaux_garrison', target='ger_assault', weapon='MACHINE_GUNS', start=0.3, end=1),
          E('HOLD', force='vaux_garrison')],
         caveat="The fifty is the figure stated at the Montreuil conference of 26 May (Edmonds). The three corps are Pétain's; he says the superstructure, here called the roof. The trenches are still those the Reichsarchiv's sketch draws for 16 April: no sheet was traced for June.",
         tally=[T('French divisions through Verdun', '50 by late May')]),
    shot("On the fourth a pigeon brought out the last message. Counter-attacks could not break the ring of fire, and at six on the morning of the seventh the garrison surrendered.",
         ['rp_02', 'rp_03'],
         [E('BOMBARD', weight='HEAVY', at='@vaux_w', radiusKm=0.3, **{'from': '@ger_ne'}, start=0, end=0.7),
          E('CLASH', forces=['ger_assault', 'vaux_garrison'], start=0, end=0.7),
          E('FIRE', force='fresh', target='ger_assault', weapon='RIFLES', start=0.1, end=0.6),
          E('LOSS', force='fresh', severity='HEAVY', start=0.3, end=0.6),
          E('DESTROY', force='vaux_garrison', how='SURRENDERED', start=0.75, end=1),
          E('NOTE', at='@fort_vaux', text='4 June: the last pigeon')],
         caveat="Pétain prints Major Raynal's message, which ends 'This is our last pigeon!', and tells of the counter-attacks and the ring of fire; the hour and the 574 prisoners are the Reichsarchiv's (1936). The relief attempts are shown as fire from the French line: no source here places them.",
         tally=[T('Prisoners taken in Fort Vaux', '574')]),
  ]),
  dict(title='The crest at Fleury, and the Somme', when='21 June to 15 July 1916', light='DAY', frame=F('@crest_frame', 8), shots=[
    shot("On the twenty-first of June the new railway from Sommeilles to Dugny opened to munitions trains. It carried three times the freight of the road.",
         ['c369', 'c364', 'c145', 'c349'],
         [E('ENTER', force='trains', to='@dugny', **{'from': '@sommeilles'}),
          E('MOVE', force='fresh', to='@crest_mid', front=['@thiaumont_work', '@fleury'], pace='WITHDRAW', start=0, end=0.3),
          E('NOTE', at='@dugny', text='21 June: the new line opens')],
         frame=F('@rail_frame', 60),
         caveat="Madelin and Heuzé give 21 June, the Musée du génie 20 June; the comparison of freight is the museum's. By then the French on the right bank stood on the crest from Thiaumont to Fleury: how the line came back there after Fort Vaux fell is not told here.",
         advice=dict(advisorRole='LOGISTICS', nodeId='log_road', said='From the first hour you said you needed a real railway', verdict='BORNE_OUT')),
    shot("On the night before the attack a gas shoot was fired, and the gas flowed down the ravines the French reserves came up by. The Germans attacked on the twenty-third and soon took the whole crest from Fleury to Thiaumont.",
         ['rp_14', 'rp_04'],
         [E('BOMBARD', weight='HEAVY', weapon='GAS_SHELLS', front=['@thiaumont_work', '@fleury'], radiusKm=0.5, **{'from': '@ger_ne'}, start=0, end=0.5),
          E('BOMBARD', weight='HEAVY', front=['@thiaumont_work', '@fleury'], radiusKm=0.3, **{'from': '@ger_ne'}, start=0.2, end=0.6),
          E('WRECK', work='w_crest_holes', state='LEVELLED', start=0.3, end=0.6),
          E('MOVE', force='ger_right', to='@crest_mid', into='w_crest_holes', pace='CHARGE', start=0.5, end=1),
          E('LOSS', force='fresh', severity='HEAVY', start=0.5, end=0.7),
          E('MOVE', force='fresh', to='@last_mid', front=['@st_michel', '@souville'], pace='WITHDRAW', start=0.55, end=1)],
         caveat="The gas is the Reichsarchiv's (1936): Green Cross shell from ten to five, the gas flowing off towards Verdun by the ravines that run to the Thiaumont work and Fleury, the reserves there said to have lost heavily. The attack and the two days of heavy guns before it are Pétain's, from west of the village of Douaumont to a point south-east of Fort Vaux; that the crest was left as shell holes is drawn from those two days of fire, not from a description of the ground."),
    shot("The last position, between Fort Saint-Michel and Fort Souville, was pressed at close quarters. That evening Pétain telephoned Castelnau: You must hurry the English attack.",
         ['rp_04', 'rp_05', 'rp_06'],
         [E('FIRE', force='ger_right', target='fresh', weapon='RIFLES'),
          E('HOLD', force='fresh'),
          E('NOTE', at='@st_michel', text='The last position')],
         caveat="Pétain's own account of the day and of the call; he judges the Second Army's divisions too exhausted to be sure of holding, and told Castelnau the job could not be done with 'second class divisions'. The men are drawn between the two forts he names; he gives no trace, and no source here says when that position was dug, so no trench is drawn for it. The Reichsarchiv (1936) says his alarm call had no effect on the Somme timetable."),
    shot("He was given four fresh divisions at once, and from the twenty-fourth Nivelle struck back on Froideterre and round Thiaumont.",
         ['rp_07'],
         [E('ENTER', force='four_fresh', to='@froideterre', via=['@st_michel'], into='w_froideterre', **{'from': '@verdun'}, start=0, end=0.8),
          E('FIRE', force='four_fresh', target='ger_right', weapon='RIFLES', start=0.8, end=1),
          E('HOLD', force='ger_right')],
         caveat="Pétain's account; he says the strong points there passed from one side to the other in turn. Where the four divisions went in is not given: they are drawn coming up from Verdun to Froideterre.",
         tally=[T('Fresh divisions sent on 23 June', '4')]),
    shot("In the night to the eleventh of July sixty-three thousand gas shells fell behind Fort Souville. That afternoon Falkenhayn ordered the strict defensive; a German group that reached the fort next day was driven back.",
         ['rp_15', 'rp_10', 'rp_11'],
         [E('BOMBARD', weight='HEAVY', weapon='GAS_SHELLS', at='@last_mid', radiusKm=0.7, **{'from': '@ger_ne'}, start=0, end=0.4),
          E('MOVE', force='ger_right', to='@souv_n', pace='CHARGE', start=0.3, end=0.6),
          E('FIRE', force='fresh', target='ger_right', weapon='MACHINE_GUNS', start=0.35, end=0.75),
          E('LOSS', force='ger_right', severity='HEAVY', start=0.6, end=0.75),
          E('MOVE', force='ger_right', to='@crest_mid', into='w_crest_holes', pace='WITHDRAW', start=0.75, end=1),
          E('NOTE', at='@souville', text='11 July: strict defensive')],
         caveat="The Reichsarchiv (1936): Green Cross shell from midnight to nine on the French guns and reserve positions beyond the line Fort Belleville, Fort Souville and the crossroads south of Fort Tavannes; the attack at five; one group as far as the fort next day, then giving way; a corps staff, two divisions, nine light field-howitzer batteries and 38 heavy batteries to go to the Somme. Pétain says a temporary foothold in the fort, and counter-attacks by Mangin and Paulinier; his English edition misprints the date as June 11th.",
         tally=[T('Gas shells, night to 11 July', '63,000', 'ENEMY')]),
    shot("By mid-July France had sent seventy divisions into the battle against forty-six German; the Crown Prince admitted his own way was much the more expensive. Of forty French divisions first planned for the Somme, Joffre said fourteen would begin the attack.",
         ['rp_12', 'rp_13', 'c202', 'c296', 'rp_08', 'rp_09'],
         [E('MOVE', force='lorries_up', to='@barleduc', via=ROAD_DOWN),
          E('MOVE', force='lorries_down', to='@regret', via=ROAD_UP),
          E('NOTE', at='@verdun', text='1 July: the Allies attack on the Somme')],
         frame=F('@road_frame', 75),
         caveat="Pétain's balance sheet of 15 July, and his reading of the Crown Prince, who writes that his divisions came out at the end of their strength. The Reichsarchiv counts 47 German divisions to the end of August against 70 French, 13 of them put in twice and ten three times. Forty is Pierrefeu's figure and fourteen Joffre's, from his report to the government of 26 June, for the opening attack, which began on 1 July; by 26 June Joffre had given Pétain sixty-five divisions.",
         advice=dict(advisorRole='OPS', nodeId='ops_reliefs', said='The principle, arranged with General Headquarters, is quick and frequent reliefs, never leaving a unit long in action.', verdict='BORNE_OUT'),
         tally=[T('French divisions through Verdun', '70 by mid-July'), T('German divisions at Verdun', '46 by mid-July', 'ENEMY')]),
  ]),
]

REPLAY = dict(
    title='The millwheel',
    otherwise=dict(text="History records a different order. On the twelfth of April 1916 Pétain asked Chantilly for new units, picked from those that had not yet served at Verdun. He held that troops sent in a second time, their ranks refilled with recruits of the class of 1916, were used up fast under the bombardment.", claims=['c220', 'c221', 'c222']),
    forces=FORCES, works=WORKS, scenes=SCENES,
    result=dict(text="Verdun held: by mid-July seventy French divisions had been through the battle, against forty-six German.", claims=['rp_12', 'rp_11']),
)

if __name__ == '__main__':
    out = dict(briefingId='verdun_reliefs_1916__french', places=places, replay=REPLAY)
    json.dump(out, open('research/verdun_reliefs_1916__french/replay.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    shots = [s for sc in SCENES for s in sc['shots']]
    print(len(SCENES), 'scenes,', len(shots), 'shots,', sum(len(s['text'].split()) for s in shots), 'spoken words,', len(FORCES), 'forces,', len(WORKS), 'works')
    for s in shots:
        n = len(s['text'].split())
        if n > 40: print('  long:', n, s['text'][:60])
