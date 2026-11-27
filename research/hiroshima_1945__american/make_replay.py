"""Writes research/hiroshima_1945__american/replay.json: what followed the order of 25 July 1945, to the surrender.

  python3 research/hiroshima_1945__american/make_replay.py && npm run stage -- hiroshima_1945__american

One telling that cuts by the clock between four viewpoints: the strike aircraft, the city, Tokyo, and
Allied command (Potsdam, the Augusta, Washington). Rules (research/atomic_bombings_1945__common/replay-brief.md):
nobody is drawn in the city (no PEOPLE forces, no FALL, no LOSS there); what the bomb did to people is told
in the shots, in recorded words quoted verbatim from a claim, and in archive photographs. Every clock is in
the place's own time and taken from the source its claim names; where sources differ the caveat gives the
other. The burnt-out ground is the Strategic Bombing Survey's traced extent of fire and the damaged ground
the Army Map Service plan's traced overprint (SURVEYED, research/hiroshima_1945__american/georeference/).
Edit this file, never replay.json.
"""
import json, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
GEO = os.path.join(HERE, 'georeference')

# key: (lat, lon, label, where the coordinates come from)
P = {
    'tinian': (15.0699, 145.6389, 'North Field, Tinian', 'dossier claim c799 (OpenStreetMap)'),
    'iwo': (24.7803, 141.3206, 'Iwo Jima', 'dossier claim c798 (OpenStreetMap)'),
    'shikoku_s': (32.9, 134.1, 'Off Shikoku', 'a point on the track, not a place: the AHF timeline has the formation cross Shikoku at 08:50 Tinian time (c726)'),
    'shikoku': (33.75, 133.55, 'Shikoku', 'a point on the track over Shikoku (c726), not a sourced place'),
    'hypo': (34.39139, 132.4575, 'Hypocentre (Shima Hospital)', 'dossier claim c897: the Hiroshima Peace Memorial Museum, 34 deg 23 min 29 s N, 132 deg 27 min 27 s E'),
    'aioi': (34.3963, 132.4528, 'Aioi Bridge', 'dossier claim c776 (OpenStreetMap)'),
    'castle': (34.4021, 132.4595, 'Chugoku command, castle grounds', 'dossier claims c778, c390 (OpenStreetMap)'),
    'ujina': (34.3524, 132.4550, 'Ujina', 'dossier claim c781 (OpenStreetMap)'),
    'miyuki': (34.374885, 132.460902, 'Miyuki Bridge', 'the bridge as printed on the Army Map Service plan, research/hiroshima_1945__american/georeference/ams-hiroshima-1945-shore.json'),
    'koi': (34.3989, 132.4327, 'Koi', 'npm run gaz: Koi Bridge, OSM way/1452724250'),
    'nagatsuka': (34.4343, 132.4558, 'Nagatsuka', 'npm run gaz: Nagatsuka 6-chome, OSM node/9119350960'),
    'hijiyama': (34.3831, 132.4731, 'Hijiyama', 'dossier claim c783 (OpenStreetMap)'),
    'yoshijima': (34.3597, 132.4445, 'Yoshijima', 'npm run gaz: Minami-Yoshijima 1-chome, OSM node/1949392047 (the airfield itself is not mapped)'),
    'redcross': (34.3808, 132.4540, 'Red Cross Hospital', 'dossier claim c780 (OpenStreetMap, modern site)'),
    'city': (34.385, 132.455, 'Hiroshima', 'a camera point, not a place'),
    'run': (34.40, 132.58, 'The bomb run', 'a camera point, not a place'),
    'tokyo': (35.6838, 139.7507, 'Tokyo', 'dossier claim c800 (OpenStreetMap: the Imperial Palace)'),
    'tokyo_bay': (35.40, 139.78, 'Tokyo Bay', 'a point in Tokyo Bay, for the lettering only'),
    'honshu': (34.95, 136.7, 'Central Japan', 'a camera point, not a place'),
    'pacific': (24.5, 139.5, 'The western Pacific', 'a camera point, not a place'),
    'south_of_city': (34.36, 132.44, 'South of Hiroshima', 'c457: the staff officer landed south of the city; the point is the project\'s'),
}
G = lambda k: '@' + k
pt = lambda lat, lon: dict(lat=round(lat, 5), lon=round(lon, 5))

J = lambda local: dict(local=local, offsetMin=540, zone='Japanese time')
T = lambda local: dict(local=local, offsetMin=600, zone='Tinian time')
W = lambda local: dict(local=local, offsetMin=-240, zone='Eastern War Time, Washington')
ZONE_J, ZONE_T, ZONE_W = ['c717'], ['c713', 'c717'], ['c2011']

def shot(text, claims, events, caveat=None, **kw):
    s = dict(text=text, claims=claims, events=events, **kw)
    if caveat: s['caveat'] = caveat
    return s
def words(text, by, where=None, given=None):
    w = dict(text=text, by=by)
    if where: w['where'] = where
    if given: w['given'] = given
    return w
def note(at, text, **kw): return dict(kind='NOTE', at=at, text=text, **kw)
def mv(force, to, **kw): return dict(kind='MOVE', force=force, to=to, **kw)
def tally(label, value): return dict(label=label, value=value, allegiance='NEUTRAL')

# ---- the traced outlines ------------------------------------------------------------------------
def main_ring(path, layer):
    d = json.load(open(os.path.join(GEO, path)))
    L = next(l for l in d['layers'] if l['name'] == layer)
    rings = [r['points'] for r in L['rings'] if not r['hole']]
    return max(rings, key=len)

def simplify(ring, n):
    """Douglas-Peucker down to about n points (a closed ring of [lon, lat])."""
    def dp(pts, eps):
        if len(pts) < 3: return pts
        (x1, y1), (x2, y2) = pts[0], pts[-1]
        dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1e-12
        far, i = max(((abs(dy * (x - x1) - dx * (y - y1)) / L, i) for i, (x, y) in enumerate(pts[1:-1], 1)), default=(0, 0))
        return dp(pts[:i + 1], eps)[:-1] + dp(pts[i:], eps) if far > eps else [pts[0], pts[-1]]
    half = len(ring) // 2
    eps = 0.00005
    while True:
        out = dp(ring[:half + 1], eps)[:-1] + dp(ring[half:] + [ring[0]], eps)[:-1]
        if len(out) <= n: return out
        eps *= 1.3

def inside(ring, x, y):
    c = False
    for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c

FIRE = simplify(main_ring('ussbs-hiroshima-extent-of-fire-1946-outline.json', 'extentOfFire'), 110)
DAMAGED = simplify(main_ring('ams-hiroshima-1945-outline.json', 'damaged'), 160)
# Fires are drawn inside the Survey's mapped extent of fire, on a regular grid: where each fire stood is the project's.
FIRES = []
lons = [p[0] for p in FIRE]; lats = [p[1] for p in FIRE]
for i in range(9):
    for j in range(9):
        x = min(lons) + (max(lons) - min(lons)) * (i + 0.5) / 9; y = min(lats) + (max(lats) - min(lats)) * (j + 0.5) / 9
        if (i + j) % 2 == 0 and inside(FIRE, x, y): FIRES.append(pt(y, x))

def burns(start=0.0, spread=0.6):
    n = len(FIRES)
    return [dict(kind='BURN', at=f, start=round(start + spread * ((k * 7) % n) / n, 2)) for k, f in enumerate(FIRES)]

# ---- forces --------------------------------------------------------------------------------------
FORCES = [
    dict(forceId='straight_flush', label='Straight Flush (weather)', allegiance='FRIENDLY', kind='AIRCRAFT', strength=1, counted='aircraft', claims=['c334']),
    dict(forceId='enola_gay', label='Enola Gay', allegiance='FRIENDLY', kind='AIRCRAFT', strength=1, counted='aircraft', claims=['c332', 'c333'], featureId='unit_509th'),
    dict(forceId='great_artiste', label='The Great Artiste', allegiance='FRIENDLY', kind='AIRCRAFT', strength=1, counted='aircraft', claims=['c333', 'c334']),
    dict(forceId='necessary_evil', label='Necessary Evil', allegiance='FRIENDLY', kind='AIRCRAFT', strength=1, counted='aircraft', claims=['c334']),
    dict(forceId='staff_plane', label='Staff officer from Tokyo', allegiance='ENEMY', kind='AIRCRAFT', strength=1, counted='aircraft', claims=['c457']),
]
WORKS = [
    dict(workId='ams_damaged', kind='DEVASTATION', state='BATTERED', basis='SURVEYED',
         tracedFrom='U.S. Army Map Service, Hiroshima, 1:12,500, First Edition (AMS 1), 1946: the outer edge of its two overprints',
         allegiance='NEUTRAL', label='Bombed Area, Completely and Partially Destroyed (Army Map Service)',
         path=[pt(y, x) for x, y in DAMAGED], unbuilt=True, claims=['x_m03', 'x_m04', 'x_m05', 'c402']),
    dict(workId='ussbs_fire', kind='DEVASTATION', state='LEVELLED', basis='SURVEYED',
         tracedFrom="U.S. Strategic Bombing Survey, 'The Effects of Atomic Bombs on Hiroshima and Nagasaki', 30 June 1946: the folded map catalogued as 'Atomic Bomb Damage on Hiroshima', its red overprint",
         allegiance='NEUTRAL', label='Red overprint of the Strategic Bombing Survey map (1946)',
         path=[pt(y, x) for x, y in FIRE], unbuilt=True, claims=['x_m06', 'c408']),
]

E, A, N = 'enola_gay', 'great_artiste', 'necessary_evil'
# The run from the east on 272 degrees, the release about six kilometres short of the aiming point, and the
# turn of 155 degrees to the right (c346, c350): the track is a reconstruction between those facts.
REL = pt(34.396, 132.515)
TURN = [pt(34.404, 132.503), pt(34.417, 132.502), pt(34.428, 132.513), pt(34.433, 132.53)]
COAST = "The coast and rivers drawn are today's, not those of 1945." 

SCENES = [
    dict(title='The declaration', place='Potsdam', offChart=True, when='26 to 31 July 1945', shots=[
        shot('On the twenty-sixth of July the declaration was issued from Potsdam. It did not mention the bomb. '
             'On the thirty-first Truman wrote his answer on the back of a cable from Stimson: release the statement when ready, but not sooner than the second of August.',
             ['c075', 'c360', 'c015', 'c012', 'c081'], [],
             caveat="The declaration's paragraph 13, as Foreign Relations prints it. The National Archives says Truman's note authorised only the release of the statement announcing the bomb, though it amounted to an implied final approval; the Truman Library knows of no written record in which Truman ordered the bomb's use. Between the two, on 28 July, Prime Minister Suzuki told the press his government would ignore the declaration, which the Allies took as a rejection.",
             exhibit='doc_stimson_cable_truman_reply_30jul',
             words=words('We call upon the Government of Japan to proclaim now the unconditional surrender of all the Japanese armed forces, and to provide proper and adequate assurances of their good faith in such action. The alternative for Japan is prompt and utter destruction.',
                         'The Potsdam Declaration, paragraph 13', given='issued 26 July 1945')),
    ]),
    dict(title='Take-off', place='Tinian', theaterId='WESTERN_PACIFIC', when='6 August 1945, before dawn', light='NIGHT',
         frame=dict(center=G('pacific'), spanKm=2400), shots=[
        shot('At 01:37 Tinian time, on the sixth of August, three weather planes took off for Hiroshima, Kokura and Nagasaki. The Straight Flush had Hiroshima.',
             ['c334', 'c343'] + ZONE_T, [dict(kind='ENTER', force='straight_flush', to=G('tinian')), mv('straight_flush', G('iwo'), start=0.2)],
             caveat='Times and names from the Atomic Heritage Foundation timeline, whose times are Tinian time, an hour ahead of Japan.',
             clock=T('1945-08-06T01:37'), exhibit='photo_tinian_airfields_1945'),
        shot('At 02:45 the Enola Gay began her take-off roll, with the bomb aboard and Colonel Paul Tibbets at the controls. Two observation planes followed her up.',
             ['c332', 'c335', 'c334', 'c333'],
             [dict(kind='ENTER', force=E, to=G('tinian')), dict(kind='ENTER', force=A, to=G('tinian'), start=0.3), dict(kind='ENTER', force=N, to=G('tinian'), start=0.4),
              mv('straight_flush', G('shikoku_s'))],
             caveat="The 509th's Operational History and the AHF timeline give 02:45. The AHF names the observation planes The Great Artiste and Necessary Evil; the official history (Craven and Cate) names Sweeney's The Great Artiste and Marquardt's No. 91.",
             clock=T('1945-08-06T02:45'), exhibit='photo_tibbets_cockpit_6aug',
             advice=dict(advisorRole='OPS', nodeId='n_order', said='almost certain before the tenth', verdict='BORNE_OUT')),
    ]),
    dict(title='The weather report', place='Over the Pacific', theaterId='WESTERN_PACIFIC', when='6 August, morning', light='DAY',
         frame=dict(center=pt(29.5, 137.0), spanKm=1500), shots=[
        shot('The three met over Iwo Jima at about six and climbed towards Japan. At 08:24 the Straight Flush signalled: cloud cover less than three tenths at all altitudes; advice, bomb primary. Tibbets told his crew: it is Hiroshima.',
             ['c337', 'c343'] + ZONE_T,
             [mv(E, G('iwo'), end=0.35), mv(A, G('iwo'), end=0.35), mv(N, G('iwo'), end=0.35),
              mv(E, G('shikoku_s'), start=0.35), mv(A, G('shikoku_s'), start=0.37), mv(N, G('shikoku_s'), start=0.4),
              mv('straight_flush', G('hypo'), end=0.5)],
             caveat="Van Kirk's log has them circling Iwo Jima at 05:55; the message's time and words are the AHF timeline's. Craven and Cate give the report as received at 08:15 Tinian time.",
             clock=T('1945-08-06T08:24')),
    ]),
    dict(title='The all-clear', place='Hiroshima', theaterId='HIROSHIMA_BAY', when='6 August, morning', light='DAY',
         frame=dict(center=G('city'), spanKm=11), shots=[
        shot('In Hiroshima the sirens had sounded at 07:09, and at 07:31 the all-clear was given. By a quarter past eight nearly all the schoolchildren were at work in the open, pulling down buildings for firebreaks.',
             ['c375', 'c371', 'c384'] + ZONE_J,
             [mv('straight_flush', pt(34.46, 132.20)), dict(kind='LEAVE', force='straight_flush', to=pt(34.46, 132.20), start=0.85)],
             caveat='Times from the Japanese information given to the Red Cross delegate Marcel Junod; the AHF timeline has the same, and Junod\'s informants say four B-29s had entered the sector, where the Department of Energy speaks of a solitary aircraft, the weather plane. The schoolchildren: the Strategic Bombing Survey. ' + COAST,
             clock=J('1945-08-06T07:31'), exhibit='photo_hiroshima_preattack_mosaic_13apr'),
    ]),
    dict(title='The run', place='Over Hiroshima', theaterId='HIROSHIMA_BAY', when='6 August, morning', light='DAY',
         frame=dict(center=G('run'), spanKm=26), shots=[
        shot('At 09:12 by the crew\'s clock the bombardier, Major Thomas Ferebee, took over for the run, heading west. I have the aiming point in sight, he said: the Aioi Bridge.',
             ['c345', 'c2009', 'c349'] + ZONE_T,
             [mv(E, pt(34.396, 132.545)), mv(A, pt(34.392, 132.555)), mv(N, pt(34.375, 132.57)), note(G('aioi'), 'Aiming point: Aioi Bridge')],
             caveat="Van Kirk's log and the AHF timeline give 09:12 Tinian time; Craven and Cate, 09:11. Ferebee's words as Tibbets described the run, in the AHF's excerpt from the Operational History.",
             clock=T('1945-08-06T09:12')),
    ]),
    dict(title='The warning', place='Hiroshima', theaterId='HIROSHIMA_BAY', when='6 August, morning', light='DAY',
         frame=dict(center=G('city'), spanKm=11), shots=[
        shot('At 08:13 a warning signal reached the girls at the switchboards of the Chugoku command bunker. At the broadcasting station an announcer began to read: three large enemy planes, over Saijo.',
             ['c448', 'c381', 'c923'],
             [note(G('castle'), 'Command bunker: 08:13')],
             caveat='The city booklet of 1972, quoting a memorial book by the girls who survived; it gives the broadcast without a time.',
             clock=J('1945-08-06T08:13'),
             words=words('Seeing B-29s flying overhead leaving jet trails, I instantly covered my eyes and ears with both my hands. I probably did it unconsciously because we had been trained to do so.',
                         'Hiroko Kawaguchi, a child', where='out of doors with friends in Hiroshima', given='testimony published by the Ministry of Foreign Affairs of Japan')),
    ]),
    dict(title='The release', place='Over Hiroshima', theaterId='HIROSHIMA_BAY', when='6 August, morning', light='DAY',
         frame=dict(center=G('run'), spanKm=26), shots=[
        shot('At 08:15 Japanese time the bomb fell away from 31,600 feet. Tibbets put the Enola Gay into a turn of 155 degrees, away from the city.',
             ['c347', 'c350'] + ZONE_J,
             [mv(E, REL, end=0.3), mv(E, pt(34.44, 132.57), via=TURN, start=0.3), mv(A, pt(34.43, 132.585), via=[pt(34.398, 132.53), pt(34.41, 132.52)]), mv(N, pt(34.41, 132.60))],
             caveat="The clock is the Operational History's 'precisely 0815:17 Japan time'. Craven and Cate give 09:15 Tinian time (08:15 Hiroshima) and a turn of 150 degrees; the AHF timeline and the National Park Service 09:15:15 Tinian time, from 31,060 feet. Where the bomb was released and the track of the turn are a reconstruction.",
             clock=J('1945-08-06T08:15:17')),
    ]),
    dict(title='The burst', place='Hiroshima', theaterId='HIROSHIMA_BAY', when='6 August, 08:16', light='DAY',
         frame=dict(center=G('city'), spanKm=11), shots=[
        shot('The bomb burst about 600 metres above the Shima Hospital, a short way from the Aioi Bridge. All of the eighty or so people inside the hospital died.',
             ['c897', 'c899', 'c2006', 'c399', 'c2012', 'c871', 'c872', 'c445', 'c351', 'x_m03', 'x_m04', 'x_m05'],
             [dict(kind='DETONATE', at=G('hypo'), heightM=600, start=0.1,
                   rings=[dict(radiusKm=1.609, label='almost everything completely destroyed: about 1 mile'),
                          dict(radiusKm=1.951, label='flash ignition of dry combustible material: 6,400 ft'),
                          dict(radiusKm=2.896, label='flash charring of wooden telegraph poles: 9,500 ft')]),
              dict(kind='WRECK', work='ams_damaged', state='BATTERED', start=0.2, end=0.7)],
             caveat="The clock is the Operational History's: release at 0815:17 Japan time, 'detonating 43 seconds later'. The AHF timeline gives 08:16:02 (09:16:02 Tinian time); the City of Hiroshima 8:15, 43 seconds after the drop; Craven and Cate some fifty seconds. Height: about 600 metres by the Peace Memorial Museum, which puts the point beneath at 34 deg 23 min 29 s N, 132 deg 27 min 27 s E; the AHF 1,968 feet. The rings are the Manhattan Engineer District's distances of 1946. The grey outline that comes on is the Army Map Service plan's 'Bombed Area', as traced from the sheet.",
             clock=J('1945-08-06T08:16:00'), exhibit='map_ams_hiroshima_1945',
             words=words('Suddenly--the time is approximately 8:14--the whole valley is filled by a garish light which resembles the magnesium light used in photography',
                         'Father Johannes Siemes, of the Catholic University in Tokyo', where='at the Jesuit novitiate in Nagatsuka, about two kilometres from the city', given='his eyewitness report of 1945')),
        shot('Within about a mile almost everything was destroyed, and within two kilometres most wooden houses were destroyed. People were burned by the flash and crushed beneath their houses.',
             ['c402', 'c407', 'c430', 'c922', 'c390'], [note(G('castle'), 'Castle grounds: some 24 army units')],
             caveat="The Manhattan Engineer District, 1946, and the City of Hiroshima. The castle grounds at Motomachi, 0.1 to 0.9 mile from the point beneath the burst, quartered some 24 army units (the city booklet). The prefecture's health department put six in ten deaths down to burns and three in ten to falling debris.",
             exhibit='photo_hiroshima_burns_legs_1945',
             words=words("I was crouching in order to do the laundry, but was suddenly blown backward by a blast coming from in front of me, and then crushed against a wall, after which I then passed out. I didn't remember anything but the flash.",
                         'Tsunematsu Tanaka, an employee of the Chugoku Haiden power company', where='in Hiroshima', given='testimony published by the Ministry of Foreign Affairs of Japan')),
        shot('Of the 8,911 children at the demolition work that morning, 5,618 died. At Nakajima-honmachi, a third of a mile from the centre, 343 boys of the Prefectural Middle School had been lined up for roll call.',
             ['c385', 'c386'], [note(pt(34.3925, 132.4515), 'Nakajima-honmachi: roll call')],
             caveat="The city booklet of 1972. It places the roll call at Nakajima-honmachi without coordinates; the mark is the project's, a third of a mile from the point beneath the burst.",
             exhibit='photo_hiroshima_sbs_1945_a'),
    ]),
    dict(title='My God', place='Over the Pacific', theaterId='WESTERN_PACIFIC', when='6 August, morning', light='DAY',
         frame=dict(center=pt(31.5, 135.5), spanKm=1400), shots=[
        shot('The shock waves caught the aircraft as they turned for home. Aboard the Enola Gay the co-pilot, Captain Robert Lewis, wrote the last words of his letter home.',
             ['c350', 'c351', 'c2010'] + ZONE_T,
             [mv(E, pt(30.5, 137.5)), mv(A, pt(30.6, 137.8)), mv(N, pt(30.3, 137.3))],
             caveat="Tibbets recalled three shocks; Craven and Cate say the crews felt two. The words and '9:16 AM' are from the AHF's radio programme on Lewis's letter, which names no clock: the project takes it to be Tinian time, the crew's clock, by which the AHF timeline puts the burst at 09:16:02. No clock is set, since 9:16 to the minute would read as before the burst.",
             exhibit='photo_hiroshima_cloud_6aug',
             words=words('My God', 'Captain Robert A. Lewis, co-pilot', where='aboard the Enola Gay', given='the last entry of his letter home, written in flight')),
    ]),
    dict(title='The line goes dead', place='Tokyo', theaterId='WESTERN_PACIFIC', when='6 August', light='DAY',
         frame=dict(center=G('honshu'), spanKm=800), shots=[
        shot('In Tokyo, at 08:16, the broadcasting control operator saw that the Hiroshima station had gone off the air. Twenty minutes later the railway telegraph found the main line dead just north of the city, and a young staff officer was sent to fly there and see.',
             ['c442', 'c456', 'c457'] + ZONE_J,
             [note(G('tokyo'), 'Hiroshima off the air'), dict(kind='ENTER', force='staff_plane', to=G('tokyo'), start=0.4),
              mv('staff_plane', G('south_of_city'), start=0.45), dict(kind='LEAVE', force='staff_plane', to=G('south_of_city'), start=0.97, end=1)],
             caveat="The Manhattan Engineer District's account of 1946, which names neither its source nor the officer; it says he saw the cloud from nearly 100 miles away after about three hours in the air, and landed south of the city. His track is a reconstruction. The report gives 8:16 to the minute only, so no clock is set: on the clock this shot would seem to come before the burst."),
    ]),
    dict(title='The fires and the black rain', place='Hiroshima', theaterId='HIROSHIMA_BAY', when='6 August', light='DAY',
         frame=dict(center=G('city'), spanKm=11), shots=[
        shot('Within five minutes smoke was rising from fires here and there in the city. In half an hour they had joined in one conflagration.',
             ['c410'], burns(0.05, 0.8) + [dict(kind='WRECK', work='ussbs_fire', state='LEVELLED', start=0.1, end=1)],
             caveat="The Hiroshima Meteorological Observatory's staff, in the city booklet. The fires are drawn inside the red overprint of the Strategic Bombing Survey's map; where each one stood is the project's.",
             exhibit='photo_hiroshima_sbs_1945_b'),
        shot('From about half past eight a sticky black rain fell, heavily at Koi, Yokogawa and Takasu. It was heavily radioactive.',
             ['c412', 'c411'], burns(0, 0.2) + [note(G('koi'), 'Black rain: heavy at Koi, Yokogawa, Takasu')],
             caveat="The city booklet gives 8:30 A.M. to 12:45 P.M. and says Ujina, Hijiyama and Senda-machi had none. Junod's Japanese informants describe instead a fine rain for five minutes about thirty minutes after the explosion. Where the rain is drawn is the skin's.",
             clock=J('1945-08-06T08:30'), conditions=['BLACK_RAIN']),
        shot('At Ujina, on the harbour, the Army Shipping Command began sending rescue teams into the city thirty-five minutes after the burst. The roads were blocked by fire, so they went up the rivers by boat.',
             ['c436', 'c2013'] + ZONE_J, burns(0, 0.3) + [note(G('ujina'), '08:50: first order, Army Shipping Command')],
             caveat="The city booklet; the order's text as the Hiroshima Prefecture publication gives it in English. The order prints 'Issued at 8:50, August 6, Ujina' and names no clock: the project takes it to be Japanese time.",
             clock=J('1945-08-06T08:50'),
             words=words('After a bombing by enemy aircraft at 8:15 a.m. today, August 6, fires have broken out in many areas. Coupled with the blast, there appears to be extensive damage.',
                         'The Army Shipping Command, first operation order', where='at Ujina', given='issued at 8:50 that morning')),
        shot('Between eleven and half past, on the Miyuki Bridge, police were pouring cooking oil over children. By the next morning, a priest wrote, the banks of the river were covered with dead and wounded.',
             ['c451', 'c446', 'c920'], burns(0, 0.3) + [note(G('miyuki'), 'Miyuki Bridge')],
             caveat="The Atomic Heritage Foundation's caption to a photograph Yoshito Matsushige of the Chugoku Shimbun took there; his photographs are not free to show. Shimasaki does not say at what hour he crossed. The priest is Father Siemes.",
             clock=J('1945-08-06T11:00'),
             words=words('While crossing the bridge, many people yanked at my legs, demanding water and saying, "Give me water, give me water."',
                         'Jiro Shimasaki, a second-year middle-school pupil', where='on the Miyuki Bridge, on his way home', given='testimony published by the Ministry of Foreign Affairs of Japan')),
        shot('The fire-wind rose to thirty or forty miles an hour, and the fires were at their height about two in the afternoon. In all, 4.4 square miles were almost completely burned out.',
             ['c408', 'c410', 'c409'], burns(0, 0.2),
             caveat="The Strategic Bombing Survey; the hour is the Meteorological Observatory's 'about two'. The Manhattan Engineer District gives heavy fire damage over a mean radius of about 6,000 feet and a maximum of about 11,000. The outline is the red overprint of the Survey's map of 30 June 1946, traced from the sheet.",
             clock=J('1945-08-06T14:00'), exhibit='map_ussbs_hiroshima_extent_of_fire_1946'),
        shot('In the evening the fire died down and burned itself out, for lack of fuel.',
             ['c411'], [note(G('hypo'), 'Burnt out')],
             caveat="Junod's Japanese informants.", exhibit='photo_hiroshima_sbs_1945_c'),
    ]),
    dict(title='The landing', place='Tinian', theaterId='WESTERN_PACIFIC', when='6 August, afternoon', light='DAY',
         frame=dict(center=pt(20.0, 141.0), spanKm=1600), shots=[
        shot('At 14:58 the Enola Gay touched down on Tinian, twelve hours and thirteen minutes after take-off. General Spaatz met Tibbets as he climbed down, and presented him with the Distinguished Service Cross.',
             ['c356'] + ZONE_T, [mv(E, G('tinian')), mv(A, pt(15.09, 145.66)), mv(N, pt(15.05, 145.62))],
             caveat='Time from Craven and Cate and the AHF timeline; the length of the flight from the AHF.',
             clock=T('1945-08-06T14:58'), exhibit='photo_enola_gay_hardstand_6aug'),
    ]),
    dict(title='At sea', place='Aboard the Augusta', offChart=True, when='6 August, returning from Potsdam', shots=[
        shot('Truman was at sea, on his way home from Potsdam aboard the Augusta. He was handed a message from Stimson: the bomb had been dropped.',
             ['c361'], [],
             caveat='The American Presidency Project, which says the message told him the bomb had been dropped at 7:15 p.m. on 5 August. The Edwards telegram shown was sent to Admiral Leahy the same day.',
             exhibit='doc_edwards_telegram_6aug'),
        shot('He announced it twice: first in the wardroom, to the officers, and then in the sailors\' mess.',
             ['c362'], [], caveat="The National Security Archive, from Walter Brown's diary of 6 August 1945.",
             exhibit='photo_truman_augusta_lunch_6aug'),
    ]),
    dict(title='The statement', place='Washington', offChart=True, when='6 August', shots=[
        shot('At eleven in the morning in Washington the White House issued the President\'s statement. It was the first that Tokyo learned of what the bomb had been.',
             ['c363', 'c364', 'c458'], [],
             caveat="Drafted before the President left Germany. The Foreign Relations text has 'an important Japanese Army base'; copies on the PBS site and in Air and Space Forces Magazine read 'and destroyed its usefulness to the enemy'. The Manhattan Engineer District and the Peace Memorial Museum say Tokyo learned from it that the bomb was atomic. The hour is Washington's own, on wartime daylight time; this shot carries no clock reading because the project found no source strong enough for the offset.",
             words=words('Sixteen hours ago an American airplane dropped one bomb on Hiroshima, an important Japanese Army base. ... It is an atomic bomb.',
                         'The statement issued in the President\'s name', given='press release, 6 August 1945')),
    ]),
    dict(title='The council', place='Tokyo', theaterId='WESTERN_PACIFIC', when='7 to 15 August 1945', light='DAY',
         frame=dict(center=G('tokyo'), spanKm=160), shots=[
        shot('On the seventh, Togo recalled, the army reported to the cabinet and played the bomb down, without admitting that it was atomic. The Deputy Chief of the Army General Staff wrote in his diary that day.',
             ['c464', 'c470'], [note(G('tokyo'), '7 August: the cabinet')],
             caveat="Togo's memoirs and Kawabe Torashiro's diary, both as Tsuyoshi Hasegawa gives them. The diary is of 7 August; when in the day he wrote is not given.",
             words=words('We must be tenacious and fight on.', 'Lieutenant General Kawabe Torashiro, Deputy Chief of the Army General Staff', where='in Tokyo', given='his diary, 7 August 1945, as Hasegawa translates it')),
        shot('The Supreme War Council did not meet until the ninth. By then the Soviet Union had declared war, from that day. At 10:00 the six met, and split three to three.',
             ['c469', 'c476', 'c489', 'c491', 'c492', 'c494', 'c513'] + ZONE_J, [note(G('tokyo'), '9 August: three to three')],
             caveat="Hasegawa says the Japanese government most likely learned of the Soviet invasion from a news agency report at about 04:00 on the ninth. The Council's hour and the split are the Strategic Bombing Survey's: Suzuki, Yonai and Togo against Anami, Umezu and Toyoda. News of a second bomb, on Nagasaki, reached them in the middle of the discussion; Hasegawa says it had no effect on it. Which weighed more, the bomb or the Soviet entry, historians dispute: Hasegawa holds the Soviet entry did; Sadao Asada and Richard Frank, as he gives them, Hiroshima.",
             clock=J('1945-08-09T10:00')),
        shot('At 23:30 the council met before the Emperor. At about three in the morning he gave his view: to accept, with the Emperor\'s prerogatives understood as unchanged. The offer went out through the Swiss.',
             ['c496', 'c497', 'c499', 'c501'], [note(G('tokyo'), '10 August: the offer')],
             caveat="The Strategic Bombing Survey, from Sakomizu's testimony, which it marks as his paraphrase. The offer's words are as the Swiss Chargé gave them to the State Department.",
             clock=J('1945-08-09T23:30'),
             words=words('to continue the war means nothing but the destruction of the whole nation.', 'The Emperor, as Chief Cabinet Secretary Sakomizu paraphrased him', where='at the Imperial conference', given="Sakomizu's testimony to the Strategic Bombing Survey")),
        shot('On the fourteenth Japan accepted the terms, and on the fifteenth the Emperor\'s rescript was broadcast.',
             ['c504', 'c505'], [note(G('tokyo'), '15 August: the rescript')],
             caveat="The Swiss Chargé's report and the official English translation of the rescript. The photograph shows how it was heard by Japanese prisoners on Guam.",
             exhibit='photo_guam_pows_hear_emperor_15aug',
             words=words('Moreover, the enemy has begun to employ a new and most cruel bomb, the power of which to damage is indeed incalculable, taking the toll of many innocent lives.',
                         'The Imperial rescript', given='14 August 1945, broadcast on 15 August, in the official English translation')),
    ]),
    dict(title='No more without the President', place='Washington', offChart=True, when='10 August 1945', shots=[
        shot('On the tenth General Groves reported that the next bomb should be ready for the first suitable weather after the seventeenth or eighteenth. Marshall wrote on his memorandum that it was not to be released over Japan without express authority from the President, and Truman told his cabinet he had given orders to stop atomic bombing.',
             ['c477', 'c478', 'c480', 'c712'], [],
             caveat="Marshall's note as the Marshall Foundation transcribes it. The cabinet meeting is Henry Wallace's diary for 10 August, as Alex Wellerstein quotes it. The National Security Archive says Truman did not assert presidential power over the use of the bomb until that day, after Nagasaki.",
             exhibit='doc_groves_another_bomb_10aug',
             words=words('the thought of wiping out another 100,000 people was too horrible. He didn’t like the idea of killing, as he said, ‘all those kids.’',
                         'Henry Wallace, recording the President', where='at the cabinet meeting', given='his diary, 10 August 1945')),
    ]),
    dict(title='Tokyo Bay', place='Tokyo Bay', theaterId='WESTERN_PACIFIC', when='2 September 1945', light='DAY',
         frame=dict(center=G('tokyo_bay'), spanKm=120), shots=[
        shot('On the second of September, in Tokyo Bay, Mamoru Shigemitsu signed for the Emperor and the government, and Yoshijiro Umezu for Imperial General Headquarters. General MacArthur accepted for the Allied Powers.',
             ['rp_s02', 'x_photo_macarthur_signs_2sep'], [note(G('tokyo_bay'), 'The Instrument of Surrender')],
             caveat='The Instrument of Surrender as the Avalon Project transcribes it.', exhibit='photo_macarthur_signs_2sep'),
        shot('Its first words bound Japan to the declaration issued at Potsdam on the twenty-sixth of July.', ['rp_s01'],
             [note(G('tokyo_bay'), 'Accepted: the Potsdam Declaration')], exhibit='doc_instrument_of_surrender_2sep',
             caveat='The Avalon Project transcription.',
             words=words('We, acting by command of and in behalf of the Emperor of Japan, the Japanese Government and the Japanese Imperial General Headquarters, hereby accept the provisions set forth in the declaration issued by the heads of the Governments of the United States, China, and Great Britain on 26 July 1945 at Potsdam',
                         'The Instrument of Surrender', given='signed at Tokyo Bay, 2 September 1945')),
    ]),
    dict(title='The weeks after', place='Hiroshima', theaterId='HIROSHIMA_BAY', when='August to December 1945', light='DAY',
         frame=dict(center=G('city'), spanKm=11), shots=[
        shot('On the eighth a survey team from Imperial Headquarters, with the scientist Yoshio Nishina, flew in to Hiroshima. On the tenth a joint army and navy meeting there concluded that it had been an atomic bomb.',
             ['c460', 'c461'], [note(G('yoshijima'), '8 August: the survey team lands')],
             caveat='The Hiroshima Peace Memorial Museum. The aerial photograph is undated beyond about August 1945.',
             exhibit='photo_hiroshima_aerial_tl_98_2459'),
        shot('By the tenth most of those killed outright had been gathered up; by the twentieth the military and police had disposed of 32,959 dead.',
             ['c441'], [],
             caveat="The city booklet.",
             exhibit='photo_hiroshima_postattack_mosaic_11aug'),
        shot('Of more than 200 doctors in the city, over nine in ten were killed or injured, and 1,654 of its 1,780 nurses. Only three of its forty-five civilian hospitals could be used.',
             ['c431', 'c400'], [note(G('redcross'), 'Red Cross Hospital: a shell')],
             caveat='The Strategic Bombing Survey. The city booklet says the Red Cross Hospital, a mile from the centre, was left a debris-littered shell.', exhibit='photo_hiroshima_navy_bank_hospital_a'),
        shot('Those near the centre who escaped burns fell ill within two or three days, and most died within a week. Farther out, most radiation cases showed no severe symptoms for one to four weeks. The Survey put fifteen to twenty in every hundred deaths down to radiation sickness.',
             ['c416', 'c417', 'c430'], [],
             caveat="The Strategic Bombing Survey, from Japanese accounts: 95 per cent of the traced survivors within 3,000 feet suffered from radiation disease.",
             exhibit='photo_hiroshima_navy_bank_hospital_b'),
        shot('How many died is not known. The Manhattan Engineer District gave 66,000 dead; the Strategic Bombing Survey believed 70,000 to 80,000; the City of Hiroshima estimates about 140,000 by the end of December 1945.',
             ['c423', 'c424', 'c427'], [],
             caveat='Three separate estimates, not reconciled here: the Manhattan District (1946), the Strategic Bombing Survey (1946) and the City of Hiroshima, which says the exact number is unknown.',
             exhibit='photo_hiroshima_navy_leveled_sep1945',
             tally=[tally('Dead, Manhattan Engineer District (1946)', '66,000'), tally('Dead, Strategic Bombing Survey (1946)', '70,000 to 80,000'),
                    tally('Dead by the end of 1945, City of Hiroshima', 'about 140,000')]),
    ]),
]

REPLAY = dict(
    title='The sixth of August',
    otherwise=dict(text='The order in fact given was to let the directive stand. No record shows the President giving any order at all: the directive went to General Spaatz with the approval of the Secretary of War and the Chief of Staff, and it stood. Truman wrote that day that he had told Stimson to use the weapon so that military objectives and soldiers and sailors were the target, and not women and children.',
                   claims=['c307', 'c012', 'c286']),
    forces=FORCES,
    works=WORKS,
    theaterId='WESTERN_PACIFIC',
    zero={**J('1945-08-06T08:15:17'), 'label': "the bomb's release"},
    scenes=SCENES,
    result=dict(text='The bomb destroyed the centre of Hiroshima; by the City\'s estimate about 140,000 people had died of it by the end of 1945.', claims=['c427', 'c402']),
)

places = {k: dict(lat=v[0], lon=v[1], label=v[2], **{'from': v[3]}) for k, v in P.items()}
json.dump(dict(briefingId='hiroshima_1945__american', places=places, replay=REPLAY), open(os.path.join(HERE, 'replay.json'), 'w'), indent=1, ensure_ascii=False)
n = sum(len(s['shots']) for s in SCENES)
w = sum(len(sh['text'].split()) + len(sh.get('words', {}).get('text', '').split()) for s in SCENES for sh in s['shots'])
print(f'wrote replay.json: {len(SCENES)} scenes, {n} shots, {w} spoken words, {len(FIRES)} fires, outlines {len(FIRE)}/{len(DAMAGED)} points')
