"""Writes research/verdun_right_bank_1916__french/replay.json. Edit this, not the JSON.

  python3 research/verdun_right_bank_1916__french/make_replay.py   (from the repo root)
  npm run stage -- verdun_right_bank_1916__french

Places already used before the works pass are in replay_places.json; the ones added for the field
works are below. Trenches are traced from the Reichsarchiv's sketches (worktraces.py): one work per printed line,
its path copied from research/verdun_1916__common/works/traces/, never moved.
"""
import json, math, os, runpy
WT = runpy.run_path('research/verdun_right_bank_1916__french/worktraces.py')
HERE = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(HERE, 'replay_places.json'), encoding='utf8'))
GAZ = 'npm run -s gaz -- find VERDUN'
def place(key, lat, lon, label, src): P[key] = dict(lat=lat, lon=lon, label=label); P[key]['from'] = src
place('brabant', 49.272274, 5.311548, 'Brabant', f'{GAZ} Brabant-sur-Meuse (node/1300728827)')
place('haumont', 49.278249, 5.352506, 'Haumont', f'{GAZ} Haumont (node/6192635024)')
place('b_haumont', 49.281466, 5.372637, "Bois d'Haumont", f'{GAZ} Haumont (node/6192635029, the wood)')
place('caures', 49.271002, 5.394268, 'Bois des Caures', f'{GAZ} Caures (node/3757008557)')
place('herbebois', 49.265376, 5.450514, 'Herbebois', f'{GAZ} Herbebois (node/6183738893)')
place('cote_344', 49.252325, 5.369149, 'Côte 344', f'{GAZ} 344 (node/7193537993)')
place('mormont', 49.249517, 5.38169, 'Ferme de Mormont', f'{GAZ} Mormont (node/6192402980)')
place('wavrille', 49.266208, 5.422504, 'La Wavrille', f'{GAZ} Wavrille (node/14306072596, the one north-east of Beaumont)')
place('poivre', 49.231287, 5.395806, 'Côte du Poivre', 'gazetteer.md')
place('laufee', 49.189108, 5.479682, 'La Laufée', f'{GAZ} Laufée (way/417173508)')
place('thiaumont', 49.206736, 5.419656, 'Thiaumont', f'{GAZ} Thiaumont (way/502750078, the ouvrage)')
place('tavannes', 49.181411, 5.463087, 'Fort de Tavannes', f'{GAZ} Tavannes (way/369686040)')
place('village', 49.218512, 5.432454, 'Douaumont village', f'{GAZ} Douaumont (node/915457762, the destroyed village)')
place('flabas', 49.294148, 5.400176, 'Flabas', f'{GAZ} Flabas (node/1464038142)')
place('ville', 49.293976, 5.42731, 'Ville', 'gazetteer.md')
place('azannes', 49.291584, 5.466924, 'Azannes', 'gazetteer.md')
place('consenvoye', 49.287529, 5.286165, 'Consenvoye', f'{GAZ} Consenvoye (node/263745912)')
place('first_view', 49.262, 5.39, 'The first and second positions', 'camera only')
place('plateau_view', 49.217, 5.425, 'The heights north of Verdun', 'camera only: set east of the plateau so the forts clear the legend')
place('fire_view', 49.262, 5.425, 'The first position', 'camera only')
place('second_view', 49.242, 5.395, 'The second and intermediate lines', 'camera only')
place('talou_view', 49.231, 5.345, 'The Côte du Talou and the left-bank batteries', 'camera only')
place('concentration', 49.301, 5.443, 'Damvillers, Ville, Azannes, Gremilly', "computed mean of the four gazetteer points (gazetteer.md), as the briefing's zone_concentration: the region c204 names for the concentration")

def along(a, b, km_from_a, key, label):
    """A point on the straight stretch of a work from a towards b, so that a front's end lies on the work."""
    A, B = P[a], P[b]
    dx = (B['lon'] - A['lon']) * 111.32 * math.cos(math.radians(A['lat'])); dy = (B['lat'] - A['lat']) * 110.57
    f = km_from_a / math.hypot(dx, dy)
    place(key, round(A['lat'] + f * (B['lat'] - A['lat']), 6), round(A['lon'] + f * (B['lon'] - A['lon']), 6), label,
          f"on the drawn work, {km_from_a} km from {A['label']} towards {B['label']}: a front's end, not a sourced point")
    return '@' + key
# --- traced works: fronts end ON the printed line (its own vertices) ---
WORKS = []; PATHS = {}
def SW(wid, trace, label, claims, allegiance='FRIENDLY', state=None, unbuilt=False, featureId=None):
    w, path = WT['work'](trace, 'TRENCH', state)
    d = dict(workId=wid, **w, allegiance=allegiance, label=label, path=path, claims=claims)
    if unbuilt: d['unbuilt'] = True
    if featureId: d['featureId'] = featureId
    WORKS.append(d); PATHS[wid] = (path, label)
    return d
def vertex(wid, i, key):
    path, label = PATHS[wid]; q = path[i]
    place(key, q['lat'], q['lon'], label, f'a vertex of the traced line "{label}" ({WORKS[[w["workId"] for w in WORKS].index(wid)]["tracedFrom"]})')
    return '@' + key
def ends(wid): return [vertex(wid, 0, wid + '_a'), vertex(wid, -1, wid + '_b')]
def mid(wid): return vertex(wid, len(PATHS[wid][0]) // 2, wid + '_m')
def stretch(wid, near, length_km, key):
    """Two vertices of the line about length_km apart, centred on the vertex nearest a place."""
    path, _ = PATHS[wid]; c = min(range(len(path)), key=lambda i: WT['km'](path[i], P[near]))
    i = j = c
    def run(a, b): return sum(WT['km'](path[k], path[k + 1]) for k in range(a, b))
    while (i > 0 or j < len(path) - 1) and run(i, j) < length_km:
        if i > 0: i -= 1
        if j < len(path) - 1 and run(i, j) < length_km: j += 1
    return [vertex(wid, i, key + '_a'), vertex(wid, j, key + '_b')], vertex(wid, c, key + '_m')
SK01 = ['c421', 'c423', 'c424']; SK04 = ['c431', 'c433', 'c434']; SK06 = ['c440', 'c442', 'c443']; SK07 = ['c453', 'c455', 'c443']; SK08 = ['c464', 'c465', 'c466']
SW('w_de_start', 'sk01_german_start_21feb', 'German front trench, 21 February', ['c425', 'c364'] + SK01, allegiance='ENEMY')
SW('w_f_brabant', 'sk01_french_brabant_5', 'First position: Brabant', ['c426', 'c417'] + SK01, featureId='works_first')
SW('w_f_haumont', 'sk01_french_haumont_wood_1', "First position: Bois d'Haumont", ['c427', 'c417', 'c341'], featureId='works_first_haumont')
SW('w_f_caures_a', 'sk01_french_caures_north_a', 'Bois des Caures: line a', ['c428', 'c417', 'c337'], featureId='works_first_caures')
SW('w_f_caures_b', 'sk01_french_caures_north_b', 'Bois des Caures: line b', ['c428', 'c417'])
SW('w_f_caures_c', 'sk01_french_caures_c', 'Bois des Caures: line c', ['c428', 'c417'], featureId='works_first_caures_s')
SW('w_f_ville', 'sk01_french_ville_herbebois_main', 'First position: Bois de Ville', ['c429', 'c417'], featureId='works_first_ville')
SW('w_f_herbebois', 'sk01_french_herbebois_north', 'First position: Herbebois', ['c429', 'c417', 'c354'], featureId='works_first_herbebois')
SW('w_f_ornes', 'sk01_french_ornes_2', 'First position: Ornes', ['c430', 'c417'], featureId='works_first_ornes')
SW('w_s_samogneux', 'sk04_french_samogneux_2', 'Second position: Samogneux', ['c435', 'c418', 'c420'] + SK04, state='UNFINISHED', featureId='works_second')
SW('w_s_344', 'sk04_french_cote_344_5', 'Second position: Côte 344', ['c436', 'c418', 'c420'], state='UNFINISHED', featureId='works_second_344')
SW('w_s_mormont', 'sk04_french_mormont_2', 'Second position: Mormont farm', ['c437', 'c418', 'c420'], state='UNFINISHED', featureId='works_second_mormont')
SW('w_s_beaumont', 'sk04_french_south_of_beaumont_1', 'Second position: south of Beaumont', ['c438', 'c418', 'c420'], state='UNFINISHED', featureId='works_second_beaumont')
SW('w_s_fosses', 'sk04_french_fosses_wood_2', 'Second position: Fosses wood', ['c439', 'c418', 'c420'], state='UNFINISHED', featureId='works_second_fosses')
SW('w_i_talou', 'sk06_french_talou_2', 'Côte du Talou', ['c444', 'c350'] + SK06, state='UNFINISHED', featureId='works_inter_talou')
SW('w_i_poivre', 'sk06_french_poivre_main', 'Côte du Poivre', ['c445', 'c350', 'c320'], state='UNFINISHED', featureId='works_intermediate')
SW('w_i_378', 'sk06_french_louvemont_378', 'Louvemont to hill 378', ['c448', 'c350', 'c409'], state='UNFINISHED', featureId='works_inter_378')
SW('w_louvemont', 'sk06_french_louvemont_north', 'Louvemont', ['c447', 'c360', 'rp_louvemont'])
SW('w_347', 'sk06_french_347_line', 'Point 347', ['c449', 'c410'], unbuilt=True)
SW('w_hassoule', 'sk06_french_hassoule_dashed', 'Hassoule', ['c450', 'c410'], unbuilt=True)
SW('w_t_douaumont', 'sk06_french_douaumont_village', 'North of Douaumont village', ['c451', 'c419', 'c353'], state='BATTERED', featureId='works_third')
SW('w_t_bras', 'sk06_french_bras_north', 'North of Bras', ['c446', 'c419', 'c353'], state='BATTERED', featureId='works_third_bras')
SW('w_westost', 'sk07_french_west_ost_1', 'Ravine north of Bras', ['c456'] + SK07)
SW('w_village', 'sk07_french_douaumont_village_n', 'Douaumont village', ['c457', 'rp_xx_village'])
SW('w_froideterre', 'sk07_french_froideterre_line', 'Froide Terre to Douaumont village', ['c458', 'c413'])
SW('w_bras_1', 'sk07_french_bras_road_1', 'Bras road', ['c459', 'c246'], unbuilt=True)
SW('w_bras_2', 'sk07_french_bras_road_2', 'Bras road', ['c460', 'c246', 'c290'], unbuilt=True)
SW('w_bras_3', 'sk07_french_bras_road_3', 'Bras road', ['c461', 'c246'], unbuilt=True)
SW('w_bras_4', 'sk07_french_bras_road_4', 'Bras road', ['c462', 'c246'], unbuilt=True)
SW('w_vaux_south', 'sk07_french_vaux_south', 'South of Vaux village', ['c463', 'rp_units_in_line'])
SW('w_foot', 'sk08_french_line', 'Foot of the heights (undated line)', ['c467', 'c419'] + SK08)
HARD, HARD_SRC = WT['position']('sk06_work_zw_hardaumont'); place('zw_hardaumont', HARD['lat'], HARD['lon'], 'Z.W. Hardaumont', 'position of the work as ' + HARD_SRC + ' draws it (sk06_work_zw_hardaumont)')
F_362 = ends('w_f_haumont'); F_DRI = ends('w_f_caures_a'); F_164 = ends('w_f_herbebois')
G_VII, G_VII_M = stretch('w_de_start', 'b_haumont', 2.5, 'g_vii'); G_XVIII, G_XVIII_M = stretch('w_de_start', 'caures', 2.5, 'g_xviii'); G_III, G_III_M = stretch('w_de_start', 'herbebois', 2.5, 'g_iii')
S_SAM = ends('w_s_samogneux'); S_BEAU = ends('w_s_beaumont'); S_FOS = ends('w_s_fosses')
I_POI = ends('w_i_poivre'); LOUV = ends('w_louvemont'); WO = ends('w_westost'); VIL = ends('w_village'); B2 = ends('w_bras_2')
FOOT, FOOT_M = stretch('w_foot', 'eix', 2.5, 'foot_line')
_FB = ['w_f_brabant', 'w_f_haumont', 'w_f_caures_a', 'w_f_caures_c', 'w_f_ville', 'w_f_herbebois', 'w_f_ornes']
FIRST_FRONTS = [[vertex(w, 0, w + '_a'), vertex(w, -1, w + '_b')] for w in _FB] + [[vertex(a, -1, a + '_b'), vertex(b, 0, b + '_a')] for a, b in zip(_FB, _FB[1:])]

def ev(kind, **k): return dict(kind=kind, **k)
def shot(text, claims, events, caveat=None, frame=None, advice=None, tally=None):
    s = dict(text=text)
    if caveat: s['caveat'] = caveat
    s['claims'] = claims
    if frame: s['frame'] = frame
    s['events'] = events
    if advice: s['advice'] = advice
    if tally: s['tally'] = tally
    return s
def T(label, value, side): return dict(label=label, value=value, allegiance=side)
FORT = dict(center='@fort', spanKm=6)
R = 'RECONSTRUCTED'

works = WORKS + [
  dict(workId='w_haumont', kind='STRONGPOINT', basis=R, allegiance='FRIENDLY', label='Haumont: concrete redoubt', featureId='sp_haumont', position='@haumont', claims=['c343', 'c380']),
  dict(workId='w_boyau', kind='COMMUNICATION', basis=R, allegiance='FRIENDLY', label='Boyau de Samogneux', featureId='boyau_samogneux', path=['@samogneux', '@haumont'], claims=['c342']),
  dict(workId='w_fort', kind='FORT', basis=R, allegiance='FRIENDLY', label='Fort Douaumont', featureId='fort_douaumont', position='@fort', claims=['c123', 'rp_fort_1700']),
  dict(workId='w_vaux', kind='FORT', basis=R, allegiance='FRIENDLY', label='Fort Vaux', featureId='fort_vaux', position='@fort_vaux', claims=['c419', 'rp_units_in_line']),
  dict(workId='w_marre', kind='FORT', basis=R, allegiance='FRIENDLY', label='Fort de Marre', position='@marre', claims=['rp_marre_guns']),
  dict(workId='w_hardaumont', kind='STRONGPOINT', basis='SURVEYED', tracedFrom=HARD_SRC, allegiance='FRIENDLY', label='Hardaumont redoubt (Z.W. Hardaumont)', position='@zw_hardaumont', claims=['c452', 'rp_hardaumont']),
  dict(workId='w_herbebois_wood', kind='RUINS', basis=R, allegiance='FRIENDLY', label='Herbebois: felled', featureId='ruins_herbebois', position='@herbebois', radiusKm=0.7, unbuilt=True, claims=['c403', 'c404']),
  dict(workId='w_bty_gremilly', kind='BATTERY', basis=R, allegiance='ENEMY', label='German heavy batteries', position='@concentration', claims=['c204']),
  dict(workId='w_bty_cumieres', kind='BATTERY', basis=R, allegiance='FRIENDLY', label='Batteries at Cumières', position='@cumieres', claims=['rp_talou_flank']),
  dict(workId='w_bty_chattancourt', kind='BATTERY', basis=R, allegiance='FRIENDLY', label='Batteries at Chattancourt', position='@chattancourt', claims=['rp_talou_flank']),
]

forces = [
  dict(forceId='fr_362', label='362nd Infantry', allegiance='FRIENDLY', kind='INFANTRY', position=mid('w_f_haumont'), front=F_362, into='w_f_haumont', claims=['c341', 'c343']),
  dict(forceId='fr_driant', label="Driant's chasseurs", allegiance='FRIENDLY', kind='INFANTRY', position=mid('w_f_caures_a'), front=F_DRI, into='w_f_caures_a', claims=['c337', 'c393']),
  dict(forceId='fr_164', label='164th Infantry, 2nd battalion', allegiance='FRIENDLY', kind='INFANTRY', position=mid('w_f_herbebois'), front=F_164, into='w_f_herbebois', claims=['c354', 'c252', 'c290']),
  dict(forceId='fr_left', label='Thirtieth Corps', allegiance='FRIENDLY', kind='INFANTRY', featureId='front_24', claims=['c320', 'c350', 'c123', 'rp_no_reserves']),
  dict(forceId='fr_xx', label='Twentieth Corps', allegiance='FRIENDLY', kind='INFANTRY', claims=['c295', 'c104', 'rp_xx_village', 'rp_units_in_line']),
  dict(forceId='fr_i', label="Guillaumat's group", allegiance='FRIENDLY', kind='INFANTRY', claims=['rp_units_in_line']),
  dict(forceId='fr_guns_left', label='Left-bank batteries', allegiance='FRIENDLY', kind='ARTILLERY', position='@left_guns', front=['@cumieres', '@chattancourt'], claims=['rp_talou_flank', 'rp_bazelaire']),
  dict(forceId='fr_marre', label='Guns of the Marre ridge', allegiance='FRIENDLY', kind='ARTILLERY', position='@marre', into='w_marre', claims=['rp_marre_guns', 'c142']),
  dict(forceId='fr_woevre', label='Woëvre troops', allegiance='FRIENDLY', kind='INFANTRY', featureId='zone_woevre', claims=['c279', 'c101']),
  dict(forceId='fr_lorries', label='Motor service', allegiance='FRIENDLY', kind='TRANSPORT', strength=3900, counted='vehicles', claims=['rp_motor_service', 'c229']),
  dict(forceId='de_vii', label='Seventh Reserve Corps', allegiance='ENEMY', kind='INFANTRY', position=G_VII_M, front=G_VII, into='w_de_start', claims=['c206', 'c382', 'rp_talou_flank', 'rp_cp_endline']),
  dict(forceId='de_xviii', label='Eighteenth Corps', allegiance='ENEMY', kind='INFANTRY', position=G_XVIII_M, front=G_XVIII, into='w_de_start', claims=['c206', 'rp_louvemont', 'c140']),
  dict(forceId='de_iii', label='Third Corps', allegiance='ENEMY', kind='INFANTRY', position=G_III_M, front=G_III, into='w_de_start', claims=['c206', 'c366', 'c289', 'rp_fort_1700']),
  dict(forceId='de_24', label='24th Brandenburgers', allegiance='ENEMY', kind='INFANTRY', claims=['c124', 'c311']),
  dict(forceId='de_vres', label='Fifth Reserve Corps', allegiance='ENEMY', kind='INFANTRY', claims=['rp_hardaumont']),
  dict(forceId='de_guns', label='German heavy guns', allegiance='ENEMY', kind='ARTILLERY', strength=493, counted='heavy guns', position='@concentration', claims=['rp_german_guns', 'c204']),
]

scenes = [
 dict(title='Four days of fire', when='21 to 24 February', light='DAY', conditions=['SNOW_LYING'], frame=dict(center='@first_view', spanKm=17), shots=[
  shot("Four days before the order, on the twenty-first of February, close to five hundred German heavy guns opened on the French first position, from Brabant to Ornes. By noon Verdun knew its trenches were wrecked, the woods hacked to pieces, the shelters smashed in. Tear-gas shells fell on the one communication trench up from Samogneux.",
    ['c417', 'c376', 'c375', 'c377', 'rp_german_guns', 'c204', 'c388', 'c378', 'c342'],
    [ev('HOLD', force='fr_362'), ev('HOLD', force='fr_driant'), ev('HOLD', force='fr_164'),
     *[ev('BOMBARD', force='de_guns', front=f, radiusKm=0.7, weight='HEAVY', weapon='HEAVY_ARTILLERY', start=0, end=1) for f in FIRST_FRONTS],
     ev('BOMBARD', force='de_guns', front=['@samogneux', '@haumont'], radiusKm=0.25, weight='HARASSING', weapon='GAS_SHELLS', start=0.25, end=1),
     *[ev('WRECK', work=w, state='LEVELLED', start=0.6, end=1) for w in ('w_f_brabant', 'w_f_haumont', 'w_f_caures_a', 'w_f_caures_b', 'w_f_caures_c', 'w_f_ville', 'w_f_herbebois', 'w_f_ornes')]],
    caveat="The 362nd Infantry's war diary records ordinary and lachrymatory shells on the boyau de Samogneux and the ravine on the 21st: the cloud drawn along that trench is tear gas, and its extent is a reconstruction. Madelin, then at the Verdun headquarters, for the news at noon; the official account Jollivet prints says the first lines were levelled; the 362nd Infantry's outposts telephoned at 07:30 that heavy-calibre shells were falling on the first line and the support line. The Reichsarchiv counts 493 heavy guns in the three attack sectors; Bidou has the heaviest massed in the Gremilly wood, which no source used here locates: Gremilly village lies on the German front trench of the sketch, so the batteries are drawn behind it, in the region Bidou gives for the whole concentration (Damvillers, Ville, Azannes, Gremilly). The Mémorial de Verdun says the positions were turned over to a depth of 5 kilometres. The trenches are traced from sketch 1 of the German official history (1936), which prints the German starting position in blue and French lines in red without a legend entry for the red; where each shell fell is not recorded.",
    tally=[T('German heavy guns, attack sectors', '493', 'ENEMY')]),
  shot("In the Caures wood Colonel Driant's chasseurs held small works of gabions behind a belt of wire. On the second day German pioneers burned the abatis with flamethrowers. Driant and a hundred and twenty chasseurs made their last stand on the fallback line, and about 15:00 a German regiment carried one of its works and cut off the centre, where Driant was left with eighty survivors.",
    ['c337', 'c338', 'c339', 'c387', 'c392', 'c393', 'c394'],
    [ev('BOMBARD', force='de_guns', front=[mid('w_f_caures_a'), '@caures'], radiusKm=0.8, weight='HEAVY', start=0, end=0.35),
     ev('MOVE', force='de_xviii', to=mid('w_f_caures_a'), front=F_DRI, into='w_f_caures_a', pace='CHARGE', start=0.3, end=0.7),
     ev('FIRE', force='fr_driant', target='de_xviii', weapon='RIFLES', start=0.3, end=0.65),
     ev('FIRE', force='de_xviii', target='fr_driant', weapon='FLAMETHROWERS', start=0.7, end=0.92),
     ev('LOSS', force='fr_driant', severity='RUINOUS', start=0.7, end=0.92),
     ev('LEAVE', force='fr_driant', start=0.92, end=1)],
    caveat="The Chemins de mémoire account (Ministère des Armées): grand'gardes on the northern edge behind continuous wire, the S works, the R line; R3 fell about 15:00 on the 22nd, leaving Driant with 80 survivors. The Musée de l'Armée says some 80,000 shells are believed to have fallen on the wood, 3 kilometres by 800 metres, on the 21st, which is drawn as heavy fire, not drumfire: the account does not use the word. That account was read through a summarising fetch, has no second publisher, and dates the second day only as 'le lendemain'; the shell count rests on the one museum page. The S and R works have no known coordinates and are not drawn: the chasseurs are shown on the line the German sketch letters a, in the north of the wood, which no source equates with the grand'gardes.",
    frame=dict(center='@caures', spanKm=7)),
  shot("At Haumont heavy shells fell eight to ten to the minute on the twenty-second, at times twenty, and about 14:00 the concrete redoubt collapsed on eighty men. In the Herbebois the high wood became an abatis, and the men organised the shell holes among the felled trees. At noon on the twenty-third a work of the support line was attacked with flamethrowers.",
    ['c379', 'c380', 'c343', 'c341', 'c403', 'c404', 'c401', 'c354', 'c382'],
    [ev('BOMBARD', force='de_guns', at='@haumont', radiusKm=0.4, weight='HEAVY', weapon='HEAVY_ARTILLERY', start=0, end=0.4),
     ev('WRECK', work='w_haumont', state='LEVELLED', start=0.3, end=0.4),
     ev('LOSS', force='fr_362', severity='HEAVY', start=0.3, end=0.45),
     ev('BOMBARD', force='de_guns', at='@herbebois', radiusKm=0.7, weight='HEAVY', start=0.4, end=0.7),
     ev('WRECK', work='w_herbebois_wood', state='LEVELLED', start=0.5, end=0.7),
     ev('MOVE', force='de_iii', to=mid('w_f_herbebois'), front=F_164, into='w_f_herbebois', pace='CHARGE', start=0.6, end=0.85),
     ev('FIRE', force='de_iii', target='fr_164', weapon='FLAMETHROWERS', start=0.85, end=1),
     ev('LOSS', force='fr_164', severity='HEAVY', start=0.85, end=1)],
    frame=dict(center='@fire_view', spanKm=13),
    caveat="The 362nd Infantry's war diary for Haumont: 8 to 10 rounds a minute, at times 20 about 14:00. Bidou for the Herbebois; the 164th Infantry's history has its work K, on the support line, attacked with flamethrowers at noon on the 23rd, and its 2nd battalion holding the wood. The felled wood is drawn as ruins round the gazetteer point of the Herbebois, its extent the skin's. Bidou says the Germans took the first line there on the 21st; no usable source here says what became of the Haumont wood or of the 362nd that evening, so neither is moved. The German VII Reserve Corps reported the Haumont wood's obstacles destroyed and dugouts burning on the afternoon of the 21st."),
  shot("By the evening of the twenty-fourth the second position had been broken at Samogneux, Beaumont and the Fosses wood. The French still held the Côte du Talou and the crests of Louvemont, with the Côte du Poivre behind them, where a line had been sketched out, and the 164th Infantry's second battalion, down to 253 men, took up position in rifle pits south of the Bras to Douaumont road.",
    ['c273', 'c289', 'c418', 'c320', 'c350', 'c252', 'c290'],
    [ev('MOVE', force='fr_164', to=mid('w_bras_2'), front=B2, into='w_bras_2', pace='WITHDRAW', start=0, end=0.5),
     ev('DIG', work='w_bras_2', state='UNFINISHED', force='fr_164', start=0.5, end=1),
     ev('MOVE', force='de_vii', to=mid('w_s_samogneux'), front=S_SAM, into='w_s_samogneux', start=0.1, end=0.7),
     ev('MOVE', force='de_xviii', to=mid('w_s_beaumont'), front=S_BEAU, into='w_s_beaumont', start=0.1, end=0.7),
     ev('MOVE', force='de_iii', to=mid('w_s_fosses'), front=S_FOS, into='w_s_fosses', start=0.1, end=0.7),
     ev('ENTER', force='fr_left', to=mid('w_louvemont'), front=LOUV, into='w_louvemont', start=0.4, end=0.9)],
    caveat="Giraud for Samogneux and Beaumont, the communiqué and Bidou for the Fosses wood at 13:30. Bidou, from the Bulletin des armées, for the second position and for the intermediate line 'esquissée sur la contre-pente' (drawn on the red lines the German sketch for the 25th prints on those hills, unexplained by its legend, which dates only the German starting position of the 25th: that these were the lines held on the evening of the 24th is this project's reading); the official account has the French that evening on the Côte du Talou and the crests of Louvemont with the Côte du Poivre behind. The battalion's strength and its rifle pits are from the 164th Infantry's history; where along the road they lay is not given: they are put on one of the four dashes the German sketch for the 26th prints along the Bras road, a style its legend does not explain.",
    frame=dict(center='@second_view', spanKm=15),
    tally=[T('164th Infantry, 2nd battalion', '5 officers and 253 men', 'FRIENDLY')]),
 ]),
 dict(title='The order', when='25 February, 05:45', light='NIGHT', conditions=['SNOW_LYING'], frame=dict(center='@plateau_view', spanKm=14), shots=[
  shot("At Avize, at 05:45 on the twenty-fifth of February, Castelnau wrote his order. \"The Meuse must be held on the right bank.\"",
    ['c066', 'c106', 'c170', 'c221'],
    [ev('HOLD', force='fr_left'), ev('NOTE', at='@dugny', text="Herr's headquarters")],
    caveat="The hour and the words are Pétain's (1930). Mangin puts Castelnau with Langle de Cary at 04:00 and has Langle sign the telegram to Herr at Dugny; Giraud and Bidou make it Castelnau's own message. Avize lies off this chart. The snow on the ground is from Castelnau's own account of that dawn near Verdun, quoted by Giraud."),
  shot("Behind the worn line the Twentieth Corps was coming up, hurried forward without reconnaissance. The reinforcements of those days took their stand where fate led them, without trenches to shelter them.",
    ['c295', 'c292', 'c411', 'c123', 'rp_xx_village'],
    [ev('HOLD', force='fr_left'), ev('HOLD', force='fr_164'),
     ev('ENTER', force='fr_xx', from_='@regret', to=mid('w_village'), front=VIL, into='w_village')],
    caveat="Pétain: the corps made its way on to the spur of Douaumont, and the reinforcements of those days took their stand 'without trenches to shelter them'. It is set down on the red line the German sketch for the 26th draws along the north of Douaumont village, round which Pétain says it fought all the 25th; the sheet's legend dates only the German starting position of the 26th, and that the red line opposite it is the one held the evening before is this project's reading. The 156th Infantry of that corps was set down at the Fort de Regret at 01:00. The line of the forts is drawn battered: Pétain's later words are that many of its trenches had fallen in and the wire was broken."),
 ]),
 dict(title='The fifth day', when='25 February, morning to about 17:00', light='DAY', conditions=['SNOW_LYING'], frame=dict(center='@plateau_view', spanKm=14), shots=[
  shot("In the morning a German brigade stormed the Côte du Talou. French batteries at Cumières and Chattancourt, across the river, caught it in flank and rear, and the attack collapsed.",
    ['rp_talou_flank', 'rp_talou_storm', 'c410'],
    [ev('MOVE', force='de_vii', to='@talou_n', pace='CHARGE', start=0, end=0.45),
     ev('FIRE', force='fr_guns_left', target='de_vii', weapon='ARTILLERY', start=0.2, end=0.8),
     ev('LOSS', force='de_vii', severity='HEAVY', start=0.45, end=0.7),
     ev('DIG', work='w_347', state='UNFINISHED', start=0, end=0.6), ev('DIG', work='w_hassoule', state='UNFINISHED', start=0, end=0.6),
     ev('HOLD', force='fr_left')],
    frame=dict(center='@talou_view', spanKm=12),
    caveat="The 77th Infantry Brigade, with the Seventh Reserve Corps. The Reichsarchiv (1936) speaks of very heavy losses and blames insufficient artillery preparation as well; the Crown Prince says the shelling from the west bank brought the brigade to a stand, and that the batteries could not be found and silenced. No source used here says where the brigade went to ground, so it is left where it was stopped. Meanwhile, the Reichsarchiv says, German reconnaissance that morning found fresh French troops digging in by point 347 and in the Hassoule wood: those lines appear as its sketch draws them (the Hassoule line in dashes its legend does not explain)."),
  shot("On the plateau the Eighteenth Corps stormed Louvemont by 16:00, and took the north-eastern slopes of the Côte du Poivre in spite of violent French counter-attacks.",
    ['rp_louvemont', 'c140', 'rp_cp_26', 'c360', 'c456'],
    [ev('MOVE', force='de_xviii', to=mid('w_louvemont'), front=LOUV, into='w_louvemont', pace='CHARGE', start=0, end=0.5),
     ev('FIRE', force='fr_left', target='de_xviii', weapon='RIFLES', start=0.1, end=0.5),
     ev('MOVE', force='fr_left', to=mid('w_westost'), front=WO, into='w_westost', pace='WITHDRAW', start=0.5, end=1)],
    caveat="The Reichsarchiv has the 25th Infantry Division take the village and the position east of it by 16:00; the Crown Prince says the Germans had seen freshly dug strong points at Louvemont on the 20th, and has the corps checked south of Louvemont the next day. No source used here says where the French who lost Louvemont fell back to that evening: they are shown going to the line the German sketch for the 26th draws in red in the ravine north of Bras, which is this project's reading and not a recorded movement."),
  shot("At Fort Douaumont the order to man the fort had not been carried out: inside were twenty-three gunners. About 17:00 men of the 24th Brandenburg Regiment found the drawbridge down and walked in without firing a shot.",
    ['c123', 'c311', 'c122', 'rp_fort_1700', 'c124', 'c125', 'c079'],
    [ev('HOLD', force='fr_xx'),
     ev('ENTER', force='de_24', from_='@fosses', to='@fort', into='w_fort', start=0.4, end=0.9),
     ev('NOTE', at='@fort', text='Fort Douaumont: taken', start=0.9, end=1)],
    caveat="Pétain for the order, given to the Thirtieth Corps on the 24th before the sector passed to the Twentieth, and for the fort lying under newly fallen snow. Twenty-three is Mangin's count; Pétain gives one battery guard and a handful of gunners. The hour is the Reichsarchiv's. Mangin calls them a patrol and gives the drawbridge; the Crown Prince names the regiment's 2nd company under Captain Haupt and Lieutenant Brandis; Falkenhayn says the regiment stormed the fort. Where the patrol set out from is not given: it is drawn coming from the Fosses wood, which the Germans took on the 24th.",
    frame=FORT,
    advice=dict(advisorRole='INTEL', nodeId='intel_forts', said='the orders to the Thirtieth Corps were to make sure that Fort Douaumont is specially manned and held', verdict='UNHEEDED'),
    tally=[T('Garrison of Fort Douaumont (Mangin)', '23 gunners', 'FRIENDLY')]),
  shot("Beside it, in the village of Douaumont, the Twentieth Corps had fought all day and still held.",
    ['rp_xx_village', 'rp_cp_26'],
    [ev('MOVE', force='de_iii', to='@fort', into='w_fort', start=0, end=0.5),
     ev('FIRE', force='de_iii', target='fr_xx', weapon='RIFLES', start=0.5, end=1),
     ev('FIRE', force='fr_xx', target='de_iii', weapon='RIFLES', start=0.5, end=1),
     ev('NOTE', at='@fort', text='Fort Douaumont: taken')],
    caveat="Pétain, of the news that met him at Dugny that evening; the Crown Prince says the Third Corps, holding the fort, could not get into the village.",
    frame=FORT),
  shot("East of the heights the troops in the Woëvre plain fell back that day to the foot of the Meuse Heights, unhindered.",
    ['c101', 'c279', 'c140', 'rp_cp_endline', 'c467'],
    [ev('ENTER', force='fr_woevre', from_='@woevre', to=FOOT_M, front=FOOT, into='w_foot')],
    caveat="Pétain; Langle de Cary had ordered it at 20:00 on the 24th. They are set down by Eix on the red line the German sketch of the Woëvre fighting draws along the foot of the heights; that sheet (1:80,000) has no legend entry for it and does not say whose line it is or of what day: it is French only by the volume's colour convention, and the troops' end position on it is this project's reading.",
    frame=dict(center='@woevre_view', spanKm=26)),
 ]),
 dict(title='Pétain takes command', when='25 February, 23:00', light='NIGHT', conditions=['SNOW_LYING'], frame=dict(center='@command_view', spanKm=26), shots=[
  shot("That evening Joffre telegraphed that any commander who ordered a retreat would be court-martialled. At 23:00, at Souilly, Castelnau wrote Pétain's commission on a leaf of his notebook: command of both banks of the Meuse.",
    ['c180', 'c127', 'c128', 'c315', 'c317', 'c235'],
    [ev('NOTE', at='@souilly', text='Pétain takes command'), ev('NOTE', at='@dugny', text='Joffre: no order to retreat'), ev('HOLD', force='fr_xx')],
    caveat="Mangin for the telegram, addressed to Castelnau, Pétain and Herr. The commission is Pétain's own account; Giraud has him take command at 20:00, Mangin on the 26th. Heuzé writes that from the 25th snow covered everything."),
  shot("Pétain fixed one line of resistance on the right bank, the lines then held, with no ground behind it to give. That evening the 156th Infantry was sent to hold Bras and the road from Bras towards Douaumont, as part of a second line.",
    ['c129', 'c413', 'rp_order1', 'c246', 'c458'],
    [*[ev('DIG', work=w, state='UNFINISHED', start=0.2, end=1) for w in ('w_bras_1', 'w_bras_3', 'w_bras_4')],
     ev('HOLD', force='fr_xx'), ev('HOLD', force='fr_left'), ev('HOLD', force='fr_164')],
    caveat="Pétain's book: the instructions went out when the Second Army staff arrived on the morning of the 26th; the position faced north through Thiaumont and Souville, as close as possible to Douaumont, and east through the forts of Vaux, Tavannes and Moulainville. His order: 'to check at all costs the attacks of the enemy; to retake at once all lost ground.' The second line is the 156th Infantry's history: its brigade was charged with organising and holding the front from Bras to a calvary 600 metres from Douaumont, and the regiment left Froide-Terre at 18:30 for Bras; it is drawn on the dashes the German sketch prints along the Bras road. The long red line from Froide Terre to Douaumont village is that sketch's too. The sheet gives the starting position of the 26th; that it is the line of the evening before is this project's reading.",
    frame=dict(center='@plateau_view', spanKm=14)),
  shot("That night the German heavy guns were ordered forward, and jammed the roads behind the front.",
    ['c312'],
    [ev('HOLD', force='de_guns'), ev('NOTE', at='@concentration', text='Heavy guns ordered forward')],
    caveat="The Crown Prince: 'interminable delays and blocks on the roads in rear of the front'. Where the batteries went is not given, so they are not moved on the chart.",
    frame=dict(center='@plateau_view', spanKm=14)),
 ]),
 dict(title='The line holds', when='26 and 27 February', light='DAY', frame=dict(center='@plateau_view', spanKm=14), shots=[
  shot("On the morning of the twenty-sixth five French counter-attacks carried the line forward of the fort. A small group of Brandenburgers clung on inside.",
    ['c215', 'rp_cp_26'],
    [ev('FIRE', force='fr_xx', target='de_iii', weapon='RIFLES'),
     ev('FIRE', force='de_iii', target='fr_xx', weapon='MACHINE_GUNS'),
     ev('HOLD', force='de_24'),
     ev('NOTE', at='@village', text='Five counter-attacks')],
    caveat="Bidou (1916), who has the fort surrounded on three sides. The Crown Prince says the Third Corps kept the fort against violent counter-attacks by fresh troops. Where the line was carried to is not given, so the corps is not moved from the village.",
    frame=FORT),
  shot("The Third Corps kept the fort but could not get into the village. The Eighteenth Corps was stopped south of Louvemont.",
    ['rp_cp_26'],
    [ev('FIRE', force='de_iii', target='fr_xx', weapon='RIFLES'),
     ev('HOLD', force='fr_xx'),
     ev('MOVE', force='de_xviii', to='@south_louvemont', pace='CHARGE', start=0, end=0.45),
     ev('FIRE', force='fr_left', target='de_xviii', weapon='RIFLES', start=0.1, end=0.6)],
    caveat="The Crown Prince, of 26 February. Where the corps was stopped is his 'south of Louvemont'."),
  shot("East of the fort the Germans climbed the heights and took the Hardaumont redoubt. Balfourier's four divisions held the high ground from Douaumont village to Fort Vaux.",
    ['rp_hardaumont', 'rp_units_in_line'],
    [ev('ENTER', force='de_vres', from_='@ornes', to='@zw_hardaumont', into='w_hardaumont', start=0, end=0.6),
     ev('NOTE', at='@zw_hardaumont', text='Hardaumont redoubt: taken', start=0.6, end=1),
     ev('HOLD', force='fr_xx')],
    caveat="The Crown Prince puts Hardaumont on the 26th, with the trenches south of it; the Reichsarchiv's narrative appears to date the fall of the work to the 27th. The redoubt is put at the work the German sketch letters Z.W. Hardaumont. The French line is Pétain's list of the units in line."),
  shot("Guillaumat's two divisions stood in line astride the Meuse. No reserves remained but some completely exhausted detachments of the Thirtieth Corps.",
    ['rp_units_in_line', 'rp_no_reserves'],
    [ev('ENTER', force='fr_i', from_='@verdun', to=mid('w_westost'), front=WO, into='w_westost', start=0.5, end=1),
     ev('LEAVE', force='fr_left', to='@verdun', start=0, end=0.5)],
    caveat="Pétain: 'no reserves remained except some completely exhausted detachments of the Thirtieth Corps'. The relief itself, its hour and its route are not in a source used here."),
  shot("By evening the Germans were in Vacherauville, and the French guns across the river still fired into their flank. On the twenty-seventh the German high command wrote in its diary that the enemy had for the time being brought the offensive on the Côtes to a standstill.",
    ['rp_vacherauville', 'rp_marre_guns', 'rp_bazelaire', 'rp_standstill_diary', 'c142'],
    [ev('MOVE', force='de_vii', to='@vacherauville', start=0, end=0.4),
     ev('FIRE', force='fr_marre', target='de_vii', weapon='ARTILLERY', start=0.3, end=1),
     ev('FIRE', force='fr_guns_left', target='de_vii', weapon='ARTILLERY', start=0.3, end=1),
     ev('BOMBARD', force='de_guns', at='@marre', radiusKm=0.5, weight='HEAVY', weapon='HEAVY_ARTILLERY', start=0.3, end=0.8),
     ev('HOLD', force='fr_i'),
     ev('NOTE', at='@zw_hardaumont', text='Hardaumont redoubt: taken')],
    caveat="The Reichsarchiv: the 13th Reserve Division occupied Vacherauville on the evening of the 26th; the German heavy batteries, turned on the Marre ridge that day, could not silence the forts' armoured guns. Pétain had asked de Bazelaire to turn his left-bank batteries to face north-east. The diary entry is the Supreme Command's for 27 February, 'for the time being'. No source used here says what the Germans found or dug in the village, so no work is drawn there."),
 ]),
 dict(title='The road', when='27 February to 6 March', light='DAY', conditions=['MUD'], frame=dict(center='@road_view', spanKm=50), shots=[
  shot("Practically everything came up one road from Bar-le-Duc, about 65 kilometres, reserved to motors. The motor service had 3,900 vehicles.",
    ['c229', 'c302', 'rp_motor_service'],
    [ev('ENTER', force='fr_lorries', from_='@barleduc', to='@souilly', front=['@heippes', '@lemmes']), ev('NOTE', at='@barleduc', text='Railhead')],
    caveat="Heuzé (1918) for the road; the count is Pétain's for the end of February: 300 officers, 8,500 men and 3,900 vehicles. The narrow-gauge Meusien beside the road carried what food it could.",
    advice=dict(advisorRole='LOGISTICS', nodeId='log_road', said='the motor service alone must carry it on, about 65 kilometres by road', verdict='BORNE_OUT'),
    tally=[T('Vehicles of the motor service', '3,900', 'FRIENDLY')]),
  shot("On the twenty-eighth the thaw came and the road broke up in a few hours; territorials threw down stone, and the lorries crushed it. By the sixth of March the road had brought 190,000 men and 23,000 tons of munitions to Regret, outside Verdun.",
    ['c083', 'rp_thaw_road', 'rp_motor_service', 'c292'],
    [ev('MOVE', force='fr_lorries', to='@lemmes', via=['@issoncourt', '@heippes', '@souilly'], front=['@souilly', '@regret']),
     ev('NOTE', at='@heippes', text='Thaw, 28 February'), ev('NOTE', at='@regret', text='Regret'), ev('NOTE', at='@barleduc', text='Railhead')],
    caveat="Pétain for the date of the thaw and for the figures, counted from 27 February, with 2,500 tons of other stores; Heuzé for the quarries opened along the road and the gangs at work within 48 hours.",
    tally=[T('Men brought up, 27 February to 6 March', '190,000', 'FRIENDLY'), T('Munitions brought up', '23,000 tons', 'FRIENDLY')]),
 ]),
 dict(title='Standstill', when='28 and 29 February', light='DAY', frame=dict(center='@plateau_view', spanKm=14), shots=[
  shot("On the twenty-eighth the Germans attacked the work at Point 613 and Douaumont village, repeatedly, after a heavy bombardment that mostly fell too far forward, and failed. By the end of February their attack corps had lost about 25,000 men.",
    ['rp_village_28', 'rp_german_losses'],
    [ev('BOMBARD', force='de_guns', at='@village', radiusKm=0.4, weight='HEAVY', weapon='HEAVY_ARTILLERY', start=0, end=0.45),
     ev('MOVE', force='de_iii', to='@village', pace='CHARGE', start=0.35, end=0.6),
     ev('FIRE', force='fr_xx', target='de_iii', weapon='RIFLES', start=0.35, end=0.75),
     ev('LOSS', force='de_iii', severity='HEAVY', start=0.55, end=0.75),
     ev('MOVE', force='de_iii', to='@fort', into='w_fort', pace='WITHDRAW', start=0.75, end=1),
     ev('NOTE', at='@fort', text='Fort Douaumont: German')],
    caveat="The Reichsarchiv: the 5th Infantry Division's attacks on the work at Point 613 and the village, the heavy fire mostly too far forward for fear of short rounds; the loss is its figure up to 29 February. The Germans took the village on 2 March. The attackers are shown coming from the fort and going back to it; their start line that day is not given.",
    frame=FORT,
    tally=[T('German attack corps, losses to 29 February', 'about 25,000', 'ENEMY')]),
  shot("The German army gave the twenty-ninth chiefly to ammunition and to mending its roads. The French still held the heights of the right bank.",
    ['rp_29_roads', 'rp_impression', 'rp_cp_standstill', 'rp_cp_endline', 'c200', 'c142'],
    [ev('HOLD', force='fr_xx'), ev('HOLD', force='fr_i'), ev('HOLD', force='de_iii'), ev('HOLD', force='de_xviii'), ev('HOLD', force='de_vres')],
    caveat="The Reichsarchiv for the order and for the German commands' impression that the enemy was determined to hold the east bank; the Crown Prince writes that on the heights the attack had come to a standstill. The Germans carried the attack to the left bank on 5 or 6 March.",
    advice=dict(advisorRole='OPS', nodeId='ops_avize', said='I see the necessity of a withdrawal to the left bank of the Meuse', verdict='WRONG')),
  shot("The French took Fort Douaumont back in October. The battle lasted until December and cost the two armies about 700,000 killed, wounded and missing.",
    ['rp_retaken', 'c145', 'c201', 'c202'], [],
    caveat="The Mémorial de Verdun, citing Rémy Porte: 379,000 French and 333,000 German. Edmonds quotes Wendt's net totals, 362,000 and 336,831, for 21 February to 20 December, and Churchill's gross figures of 535,000 and 426,519.",
    tally=[T('French casualties, whole battle', '379,000', 'FRIENDLY'), T('German casualties, whole battle', '333,000', 'ENEMY')]),
 ]),
]

def fix(o):
    if isinstance(o, dict): return {('from' if k == 'from_' else k): fix(v) for k, v in o.items()}
    if isinstance(o, list): return [fix(v) for v in o]
    return o
replay = dict(title='The last days of February',
  otherwise=dict(text="History records a different order. At Avize, at 05:45 on 25 February 1916, Castelnau ordered that the Meuse be held on the right bank and the enemy checked there, cost what it may. The enemy, having advanced, would have to move his artillery, and that left the day to organise the fighting positions on the right bank.", claims=['c066', 'c106', 'c314']),
  forces=fix(forces), works=works, scenes=fix(scenes),
  result=dict(text='The right bank was held: by the end of February the German attack had come to a standstill before Douaumont village.', claims=['rp_cp_standstill', 'rp_cp_endline', 'rp_village_28']))
used = set()
def walk(o):
    if isinstance(o, str) and o.startswith('@'): used.add(o[1:])
    elif isinstance(o, dict): [walk(v) for v in o.values()]
    elif isinstance(o, list): [walk(v) for v in o]
walk(replay)
missing = used - set(P); assert not missing, missing
out = dict(briefingId='verdun_right_bank_1916__french', places={k: v for k, v in P.items() if k in used}, replay=replay)
json.dump(out, open(os.path.join(HERE, 'replay.json'), 'w', encoding='utf8'), indent=1, ensure_ascii=False)
n = sum(len(s['shots']) for s in scenes); w = sum(len(sh['text'].split()) for s in scenes for sh in s['shots'])
print(f'{len(scenes)} scenes, {n} shots, {w} spoken words, {len(forces)} forces, {len(works)} works')
