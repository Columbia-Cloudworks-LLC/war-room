"""Writes research/wannsee_1942__interior/replay.json: what was already being done when the men met, and what followed, to 1945 and the fates of the fifteen.

  python3 research/wannsee_1942__interior/make_replay.py && npm run stage -- wannsee_1942__interior

A deportation, drawn as such (CLAUDE.md): holding places are rings whose area is a sourced count,
killing centres keep the count sources give as sent there, a transport is a mark on a line. Nobody is
drawn and nothing sounds. Every place is the point a dossier claim carries (the memorial's or town's
OpenStreetMap object); every number is a verified claim's, attributed in the caveat. Where a source
gives a total that runs past its shot's date the shot says so. Edit this file, never replay.json.

Impact pass, November 2026 (owner's choices): the shootings in the East, 1944 to the liberation and the fates
of the fifteen are told; the Jews of each country are POPULATION sites (the USHMM's prewar count, the minutes'
tabled figure as `tabled`), which come down as events count people out of them (`of`: this project's
subtraction, by the country the place lay in) and, in the last act, to the USHMM's own estimate of the dead
(its lower figure where it gives a range); `reckoning` sets the running count against the minutes' 11 million;
archive photographs are laid beside the shots they belong to (exhibits.json).
"""
import json

P = {  # key: (lat, lon, label, claim whose coordinates these are)
    'chelmno': (52.1548, 18.7247, 'Chełmno', 'c281'), 'lodz': (51.7728, 19.4785, 'Łódź', 'c283'),
    'belzec': (50.3724, 23.4578, 'Bełżec', 'c284'), 'sobibor': (51.4475, 23.5939, 'Sobibór', 'c289'),
    'treblinka': (52.6351, 22.0541, 'Treblinka', 'c294'), 'warsaw': (52.2523, 20.9891, 'Warsaw', 'c301'),
    'lwow': (49.8420, 24.0316, 'Lwów', 'c303'), 'krakow': (50.0619, 19.9369, 'Kraków', 'c304'),
    'auschwitz': (50.0389, 19.1713, 'Auschwitz-Birkenau', 'c306'), 'bialystok': (53.1275, 23.1471, 'Białystok', 'c315'),
    'vilna': (54.6870, 25.2829, 'Vilna', 'c316'), 'minsk': (53.9025, 27.5618, 'Minsk', 'c313'), 'riga': (56.9494, 24.1052, 'Riga', 'c314'),
    'drancy': (48.9187, 2.4533, 'Drancy', 'c318'), 'westerbork': (52.9211, 6.5697, 'Westerbork', 'c319'),
    'mechelen': (51.0342, 4.4793, 'Mechelen', 'c320'), 'theresienstadt': (50.5107, 14.1497, 'Theresienstadt', 'c321'),
    'salonika': (40.6403, 22.9353, 'Salonika', 'c322'), 'majdanek': (51.2253, 22.6063, 'Lublin-Majdanek', 'c300'),
    'lublin': (51.2182, 22.5547, 'Lublin', 'c299'),
    'kolo': (52.2019866, 18.6359912, 'Koło', 'c426'), 'poniatowa': (51.19298, 22.06505, 'Poniatowa', 'c427'), 'trawniki': (51.1351853, 22.9971028, 'Trawniki', 'c425'),
    'babiyar': (50.4757421, 30.4575597, 'Babyn Yar', 'c416'), 'kamenets': (48.6781294, 26.5854027, 'Kamenets-Podolsk', 'c417'), 'ninthfort': (54.9453887, 23.8708311, 'Ninth Fort, Kovno', 'c418'),
    'rumbula': (56.8854824, 24.2458016, 'Rumbula', 'c419'), 'ponary': (54.6274556, 25.1628421, 'Ponary', 'c420'), 'hungary': (47.4978789, 19.0402383, 'Hungary', 'c421'),
    'odessa': (46.4843023, 30.7322878, 'Odessa', 'c432'), 'iasi': (47.1615598, 27.5837814, 'Iasi', 'c433'), 'stanislawow': (48.9224763, 24.710334, 'Stanislawow', 'c435'), 'transnistria': (47.9, 29.4, 'Transnistria', None),
    'prague': (50.0875, 14.4213, 'Prague', 'c266'), 'berlin': (52.5174, 13.3951, 'Berlin', 'c274'), 'posen': (52.4083, 16.9335, 'Posen', 'c280'), 'sachsenhausen': (52.7798794, 13.2416656, 'Sachsenhausen', 'c267'),
    'landsberg': (48.0497, 10.8769, 'Landsberg', 'c268'), 'nuremberg': (49.4539, 11.0773, 'Nuremberg', 'c245'), 'ulm': (48.3985, 9.9912, 'Ulm', 'c276'), 'jerusalem': (31.7788, 35.2258, 'Jerusalem', 'c278'), 'argentina': (-34.9965, -64.9673, 'Argentina', 'c278'),
    'radom': (51.416727, 21.1607392, 'Radom district', None), 'trostinets': (53.8325445, 27.7009724, 'Maly Trostinets', None),
    'east': (51.0, 22.9, 'The General Government', 'c299'), 'west': (50.2, 11.5, 'From the west', 'c318'), 'north': (53.6, 23.5, 'Ostland and Białystok', 'c315'),
    'ostfront': (53.0, 27.0, 'The occupied East', 'c416'), 'europe': (49.5, 17.0, 'Europe', 'c412'), 'south': (48.6, 19.4, 'Hungary', 'c421'),
}
# Counts of people held as the replay opens: only where a verified claim gives one (filled from the gap scout's claims).
HELD = {'minsk': (80000, 'c438'), 'bialystok': (50000, 'c439')}  # fact-check: the Warsaw figure (c388) is undated, so no ring is drawn to scale; it is given in the caveat instead

def site(sid, kind, name, claims, unopened=False):
    s = dict(siteId=sid, kind=kind, name=name, position='@' + sid, claims=claims)
    if unopened: s['unopened'] = True
    if sid in HELD: s['held'] = HELD[sid][0]; s['claims'] = claims + [HELD[sid][1]]
    return s

SITES = [
    site('lodz', 'GHETTO', 'Łódź ghetto', ['c283']),
    site('warsaw', 'GHETTO', 'Warsaw ghetto', ['c301']),
    site('lublin', 'GHETTO', 'Lublin', ['c284']),
    site('lwow', 'GHETTO', 'Lwów ghetto', ['c303']),
    site('krakow', 'GHETTO', 'Kraków ghetto', ['c304']),
    site('bialystok', 'GHETTO', 'Białystok ghetto', ['c315']),
    site('vilna', 'GHETTO', 'Vilna ghetto', ['c316']),
    site('minsk', 'GHETTO', 'Minsk ghetto', ['c313']),
    site('riga', 'GHETTO', 'Riga ghetto', ['c314']),
    site('theresienstadt', 'GHETTO', 'Theresienstadt', ['c321']),
    site('drancy', 'TRANSIT_CAMP', 'Drancy', ['c318'], unopened=True),
    site('westerbork', 'TRANSIT_CAMP', 'Westerbork', ['c319'], unopened=True),
    site('mechelen', 'TRANSIT_CAMP', 'Mechelen', ['c320'], unopened=True),
    site('salonika', 'COMMUNITY', 'Salonika', ['c322']),
    site('chelmno', 'KILLING_CENTRE', 'Chełmno', ['c281', 'c282'], unopened=True),
    site('belzec', 'KILLING_CENTRE', 'Bełżec', ['c284'], unopened=True),
    site('sobibor', 'KILLING_CENTRE', 'Sobibór', ['c289'], unopened=True),
    site('treblinka', 'KILLING_CENTRE', 'Treblinka', ['c294'], unopened=True),
    site('auschwitz', 'KILLING_CENTRE', 'Auschwitz-Birkenau', ['c306'], unopened=True),
    site('majdanek', 'CAMP', 'Lublin-Majdanek', ['c300', 'c302']),
]

# The Jews of each country: (label point, name, the USHMM's count before, the year of that count, its estimate of the dead (lower figure), claim, the minutes' tabled figure and its claim)
PEOPLES = [
    ('poland', 52.9, 19.3, 'Poland', 3350000, 2770000, 'c396', None, None), ('ussr', 55.6, 40.5, 'Soviet Union', 3028538, 1340000, 'c397', 5000000, 'c151'),
    ('hungary', None, None, 'Hungary', 825007, 564507, 'c398', 742800, 'c150'), ('romania', 45.8, 25.2, 'Romania', 756930, 211214, 'c399', 342000, 'c143'),
    ('germany', 51.3, 10.4, 'Germany', 237723, 165200, 'c400', 131800, 'c119'), ('austria', 47.7, 14.8, 'Austria', 185026, 65459, 'c401', 43700, 'c120'),
    ('bohemia', 49.6, 15.6, 'Bohemia-Moravia', 117551, 77297, 'c402', 74200, 'c124'), ('slovakia', 48.7, 19.6, 'Slovakia', 88951, 60000, 'c403', 88000, 'c147'),
    ('lithuania', 55.4, 23.9, 'Lithuania', 153000, 130000, 'c404', 34000, 'c127'), ('latvia', 57.0, 25.6, 'Latvia', 93479, 70000, 'c405', 3500, 'c126'),
    ('netherlands', 52.4, 5.7, 'Netherlands', 140245, 102000, 'c406', 160800, 'c133'), ('france', 46.8, 2.4, 'France', 300000, 72900, 'c407', None, None),
    ('belgium', 50.6, 4.7, 'Belgium', 90000, 24387, 'c408', 43000, 'c128'), ('greece', 39.4, 22.0, 'Greece', 71611, 58800, 'c409', 69600, 'c132'),
    ('yugoslavia', 44.2, 18.6, 'Yugoslavia', 82242, 67228, 'c410', None, None), ('italy', 42.9, 12.4, 'Italy', 58412, 7858, 'c411', 58000, 'c139'),
]
DEAD = {k: dead for (k, _, _, _, _, dead, _, _, _) in PEOPLES}
for (k, lat, lon, name, before, dead, c, tabled, tc) in PEOPLES:
    if lat is not None: P[k] = (lat, lon, name, None)
    x = dict(siteId=k, kind='POPULATION', name=name, position='@' + k, held=before, claims=[c] + ([tc] if tc else []))
    if tabled is not None: x['tabled'] = tabled
    SITES.append(x)
SITES += [
    site('kolo', 'COMMUNITY', 'Koło', ['c426', 'c281']), site('radom', 'COMMUNITY', 'Radom district', ['c296']),
    site('poniatowa', 'CAMP', 'Poniatowa', ['c427', 'c302']), site('trawniki', 'CAMP', 'Trawniki', ['c425', 'c302']),
    site('kamenets', 'SHOOTING_SITE', 'Kamenets-Podolsk', ['c417'], unopened=True), site('babiyar', 'SHOOTING_SITE', 'Babyn Yar', ['c416'], unopened=True),
    site('ninthfort', 'SHOOTING_SITE', 'Ninth Fort, Kovno', ['c418'], unopened=True), site('rumbula', 'SHOOTING_SITE', 'Rumbula', ['c419'], unopened=True),
    site('ponary', 'SHOOTING_SITE', 'Ponary', ['c420'], unopened=True), site('iasi', 'SHOOTING_SITE', 'Iasi', ['c433'], unopened=True), site('stanislawow', 'SHOOTING_SITE', 'Stanislawow', ['c435'], unopened=True),
    site('odessa', 'SHOOTING_SITE', 'Odessa', ['c432'], unopened=True), site('transnistria', 'SHOOTING_SITE', 'Transnistria', ['c434'], unopened=True), site('trostinets', 'SHOOTING_SITE', 'Maly Trostinets', ['c313'], unopened=True),
]

# The fifteen, by portrait (owner's choices, November 2026: archive photographs of any date, dated as such; never generated).
# The six the briefing already shows come from portraits.json; the other nine from their catalogue claims.
_PJ = json.load(open('research/wannsee_1942__interior/portraits.json'))
_DOSSIER = json.load(open('research/wannsee_1942__interior/dossier.json'))
def _claim_of(source_id): return next(c['claimId'] for c in _DOSSIER['claims'] if any(e['sourceId'] == source_id for e in c['evidence']) and c['topic'] != 'GROUND_TRUTH' and c['status'] != 'CUT' and (c['risk'] == 'LOW' or c['status'] == 'VERIFIED'))
def _old(port):
    x = {k: v for k, v in port.items() if k != 'sourceIds'}
    x['claims'] = [_claim_of(sid) for sid in port['sourceIds']]
    return x
def _new(file, w, h, claim, dated, credit, lic, page, crop=None, ident=None):
    x = dict(image=dict(file='exhibits/wannsee_1942/portraits/' + file, width=w, height=h, credit=credit, license=lic, pageUrl='https://commons.wikimedia.org/wiki/File:' + page), dated=dated,
             crop=crop or dict(x=0, y=0, w=1, h=round(1.25 * w / h, 3)), claims=[claim])
    if ident: x['identification'] = ident
    return x
BA = 'CC BY-SA 3.0 de'
PEOPLE = [
    dict(personId='heydrich', name='Heydrich', post='Chief of the Security Police and the SD', portrait=_old(_PJ['records']['n_mandate']), claims=['c266']),
    dict(personId='stuckart', name='Stuckart', post='Reich Ministry of the Interior', portrait=_old(_PJ['commander']['portrait']), claims=['c265']),
    dict(personId='freisler', name='Freisler', post='Reich Ministry of Justice', claims=['c274'], portrait=_new('freisler.jpg', 500, 702, 'c111', '1942', 'Heinscher. Bundesarchiv, Bild 183-J03238', BA, 'Bundesarchiv_Bild_183-J03238,_Roland_Freisler.jpg')),
    dict(personId='meyer', name='Meyer', post='Ministry for the Occupied Eastern Territories', claims=['c272'], portrait=_new('meyer.jpg', 500, 748, 'c109', 'November 1941', 'Bundesarchiv, Bild 183-1991-0712-500', BA, 'Bundesarchiv_Bild_183-1991-0712-500,_Alfred_Meyer.jpg')),
    dict(personId='leibbrandt', name='Leibbrandt', post='Ministry for the Occupied Eastern Territories', claims=['c273'], portrait=_new('leibbrandt.jpg', 330, 455, 'c110', 'undated', 'Photographer unknown; reproduced by the Holocaust Research Project. Wikimedia Commons "LeibbrandtGeorg.jpg"', 'Public domain in the United States (17 U.S.C. 104A(a)(2): copyright seized by the Alien Property Custodian)', 'LeibbrandtGeorg.jpg', ident='Undated photograph; Commons gives the sitter as Georg Leibbrandt.')),
    dict(personId='neumann', name='Neumann', post='Office of the Four Year Plan', portrait=_old(_PJ['records']['n_neumann']), claims=['c269']),
    dict(personId='buehler', name='Bühler', post='Government of the General Government', portrait=_old(_PJ['records']['n_buehler']), claims=['c270']),
    dict(personId='luther', name='Luther', post='Foreign Office', portrait=_old(_PJ['records']['n_luther']), claims=['c267']),
    dict(personId='klopfer', name='Klopfer', post='Party Chancellery', claims=['c276'], portrait=_new('klopfer.jpg', 500, 787, 'c112', '27 November 1942', 'Bundesarchiv, Bild 119-06-44-12', BA, 'Bundesarchiv_Bild_119-06-44-12,_Gerhard_Klopfer.jpg')),
    dict(personId='kritzinger', name='Kritzinger', post='Reich Chancellery', claims=['c275'], portrait=_new('kritzinger.jpg', 500, 224, 'c117', '1945', 'US National Archives: his detention report as a prisoner. Wikimedia Commons "FwiKritzinger.jpg"', 'Public domain (US federal government work)', 'FwiKritzinger.jpg', crop=dict(x=0.274, y=0.223, w=0.2, h=0.558))),
    dict(personId='hofmann', name='Hofmann', post='SS Race and Settlement Main Office', portrait=_old(_PJ['records']['n_hofmann']), claims=['c268']),
    dict(personId='mueller', name='Müller', post='Reich Security Main Office, Gestapo', claims=['c277'], portrait=_new('mueller.png', 500, 678, 'c113', 'about 1938 or 1939', 'Photographer unknown. Bundesarchiv, Bild-544451-001', 'Public domain (author anonymous, copyright expired)', 'Bundesarchiv_Bild-544451-001,_Heinrich_M%C3%BCller.png')),
    dict(personId='eichmann', name='Eichmann', post='Reich Security Main Office, section IV B 4', claims=['c278'], portrait=_new('eichmann.jpg', 500, 784, 'c114', '1941, 1942 or 1943: sources differ', 'Photographer unknown. Wikimedia Commons "Adolf Eichmann, 1942.jpg"', 'Public domain', 'Adolf_Eichmann,_1942.jpg')),
    dict(personId='schoengarth', name='Schöngarth', post='Security Police and SD, General Government', claims=['c279'], portrait=_new('schoengarth.jpg', 500, 786, 'c116', '1930s', 'Photographer unknown. Wikimedia Commons "KarlEberhardSchongarth.jpg"', 'Public domain (author anonymous, copyright expired)', 'KarlEberhardSchongarth.jpg')),
    dict(personId='lange', name='Lange', post='Security Police and SD, Latvia', claims=['c280'], portrait=_new('lange.jpg', 330, 494, 'c115', 'about 1942', 'Photographer unknown. Wikimedia Commons "Rudolf Lange.jpg"', 'Public domain (author died more than 70 years ago)', 'Rudolf_Lange.jpg')),
]
def who(pid, *fates, word=None):
    x = dict(person=pid)
    if fates: x['fates'] = list(fates)
    if word: x['word'] = word
    return x
def ring(key, text, **kw): return dict(kind='RING', at='@' + key, text=text, **kw)

def kill(s, n=None, of=None, **kw):
    e = dict(kind='KILL', site=s, **kw)
    if n is not None: e['count'] = n
    if of: e['of'] = of
    return e
def count(s=None, n=None, **kw):
    e = dict(kind='COUNT', **kw)
    if s: e['site'] = s
    if n is not None: e['count'] = n
    return e
def dead(*ks): return [count(k, DEAD[k], start=round(i * 0.6 / len(ks), 2), end=round(i * 0.6 / len(ks) + 0.4, 2)) for i, k in enumerate(ks)]
USHMM_LOSSES = 'The United States Holocaust Memorial Museum\'s country-by-country estimates, which it calls subject to change. Where it gives a range for the dead the chart takes the lower figure. What the chart shows as left is this project\'s subtraction from the museum\'s prewar count; it is not a count of survivors, and people who fled or were deported from another country are not told apart.'

def dep(a, b, count=None, of=None, **kw):
    if of: kw['of'] = of
    e = dict(kind='DEPORT', site=a, toSite=b, **kw)
    if count is not None: e['count'] = count
    return e
def op(s, **kw): return dict(kind='OPEN', site=s, **kw)
def cl(s, **kw): return dict(kind='CLOSE', site=s, **kw)
def tally(label, value): return dict(label=label, value=value, allegiance='NEUTRAL')
def shot(text, claims, events, caveat=None, **kw):
    s = dict(text=text, claims=claims, events=events, **kw)
    if caveat: s['caveat'] = caveat
    return s

SCENES = [
    dict(title='Before the meeting', when='August to December 1941', frame=dict(center='@ostfront', spanKm=1500), shots=[
        shot('When the fifteen men sat down at Wannsee, the murder of the Jews of Europe had been going on for seven months. Within days of the invasion of the Soviet Union in June 1941, Romanian authorities staged a pogrom at Iasi. At least 4,000 Jews were murdered.',
             ['c433'], [op('iasi', end=0.25), kill('iasi', 4000, of='romania', start=0.25)], caveat='USHMM.'),
        shot('In the last days of August 1941, at Kamenets-Podolsk, German SS and police units shot 23,600 Jews.',
             ['c417'], [op('kamenets', end=0.25), kill('kamenets', 23600, start=0.25)], caveat='USHMM, from the report of the SS general in command, Friedrich Jeckeln; it dates the killings 26 to 28 August 1941. The dead were Jews deported there, many from Hungary, and local Jews, so they are counted out of no one country.'),
        shot('On the twenty-ninth and thirtieth of September 1941, at the ravine of Babyn Yar outside Kyiv, they shot 33,771 Jews in two days. The number is the killers\' own, from their report to Berlin.',
             ['c416'], [op('babiyar', end=0.25), kill('babiyar', 33771, of='ussr', start=0.25)], caveat='USHMM, citing the reports sent to the Einsatzgruppen headquarters. On the chart the dead are counted out of the Soviet Union\'s prewar count: this project\'s subtraction.', exhibit='photo_babi_yar_1941'),
        shot('On the twelfth of October German forces shot between 8,000 and 12,000 Jews at Stanislawow. Ten days later, at Odessa, Romanian authorities began a massacre, and killed at least 25,000 Jews in the city and its suburbs.',
             ['c435', 'c432'], [op('stanislawow', end=0.2), kill('stanislawow', 8000, of='poland', start=0.2, end=0.6), op('odessa', start=0.4, end=0.6), kill('odessa', start=0.6), dict(kind='NOTE', at='@odessa', text='22 to 26 October 1941: at least 25,000')],
             caveat='USHMM. For Stanislawow the chart takes its lower figure. For Odessa it gives at least 25,000 to 30,000; they are not added to the count here, because they fall within its figure for Transnistria, which is counted later.'),
        shot('From October 1941 the Jews of the Reich itself were being deported. By December around 42,000 had been sent east, virtually all to the ghettos of Łódź, Minsk, Kovno and Riga.',
             ['c192'], [dep('germany', 'lodz'), dep('germany', 'minsk', start=0.1), dep('germany', 'riga', start=0.2)], caveat='USHMM, for the Greater German Reich: Germany, Austria and the Protectorate. The lines are drawn from Germany\'s mark for all three, and carry no count, since the source does not divide the number. Kovno\'s ghetto has no mark of its own on this chart.'),
        shot('At Kovno, on the twenty-eighth of October, the Germans picked out more than 9,200 Jews of the ghetto, nearly 4,300 of them children. The next morning German and Lithuanian police took them to the Ninth Fort and shot them into pits.',
             ['c418'], [op('ninthfort', end=0.25), kill('ninthfort', 9200, of='lithuania', start=0.25)], caveat='USHMM.'),
        shot('Over three days in November and December 1941 at least 25,000 Jews of the Riga ghetto were shot in the Rumbula forest. By the end of the year about 40,000 Jews had been killed in the forest of Ponary, outside Vilna.',
             ['c419', 'c420', 'c258'], [op('rumbula', end=0.2), kill('rumbula', 25000, of='latvia', start=0.2, end=0.6), op('ponary', start=0.4, end=0.6), kill('ponary', 40000, start=0.6)],
             caveat='USHMM. Vilna lay in Poland before the war and in Lithuania after 1939, so the dead of Ponary are counted out of neither country\'s prewar count here. The minutes\' own table lists Estonia as "free of Jews" and Latvia with 3,500.'),
        shot('Shooting went on throughout the war, in more than 1,500 cities, towns and villages across the occupied East. The chart can mark only the few this telling names.',
             ['c428'], [], caveat='USHMM. No source read gives the number shot by the day of the meeting as one figure, so none is given here; its figures for the spring of 1943 and for the whole war come in their place.', exhibit='photo_ivanhorod_1942'),
    ]),
    dict(title='Already begun', when='December 1941 to September 1942', frame=dict(center='@lodz', spanKm=420), shots=[
        shot('Six weeks before the meeting, the killing by gas had already begun. The first transport reached Chełmno on the seventh of December 1941, about 700 Jews from Koło, and on the eighth they were murdered.',
             ['c281', 'c426'], [op('chelmno', end=0.3), dep('kolo', 'chelmno', 700, of='poland', start=0.3)], caveat='Dates and number as the United States Holocaust Memorial Museum (USHMM) gives them. From here on, people deported from a place in prewar Poland are counted out of Poland\'s prewar count: this project\'s subtraction. Some of those held in the ghettos had been deported there from other countries.'),
        shot('From January 1942 the Germans deported Jews from the Łódź ghetto to Chełmno. By the end of September about 70,000 Jews and about 4,300 Roma had been deported there and murdered.',
             ['c283', 'c282', 'c384'], [dep('lodz', 'chelmno', 70000, of='poland', end=0.8), dep('lodz', 'chelmno', 4300, start=0.2)], caveat='USHMM. The count drawn at Chełmno adds the two figures. In all, the USHMM states, at least 152,000 Jews and about 4,300 Roma were killed at Chełmno; the Chełmno museum says the camp took about 200,000 lives.',
             tally=[tally('Łódź to Chełmno, to September 1942', 'about 70,000 Jews and 4,300 Roma')]),
    ]),
    dict(title='The General Government', when='March to December 1942', frame=dict(center='@east', spanKm=560), shots=[
        shot('On the seventeenth of March 1942 killing on a mass scale began at Bełżec. The first Jewish communities deported there came from Lublin and from Lwów. At the table State Secretary Bühler had said that the General Government would welcome a start there.',
             ['c284', 'c072'], [op('belzec', end=0.3), dep('lublin', 'belzec', start=0.3), dep('lwow', 'belzec', start=0.4)], caveat='USHMM.'),
        shot('From Kraków 1,500 Jews were deported to Bełżec in March, and up to 7,000 more in June. By August more than 65,000 Jews of Lwów had been deported and murdered.',
             ['c304', 'c303'], [dep('krakow', 'belzec'), dep('lwow', 'belzec')], caveat='USHMM. Its Kraków figure for June is "up to 7,000", and its Lwów figure is of Jews deported from the ghetto and murdered, without saying all went to Bełżec, so no count is drawn for either.'),
        shot('Sobibór began regular gassing in early May 1942. At least 167,000 people were murdered there.', ['c289'], [op('sobibor', end=0.4), count('sobibor', 167000, start=0.4)], caveat='USHMM. The figure is for the whole life of the camp, to October 1943, and is on the chart from here because it is told here.'),
        shot('Treblinka was completed in July. Between the twenty-second of July and the twenty-first of September 1942 about 265,000 Jews were deported to it from the Warsaw ghetto and murdered, and approximately 35,000 were killed inside the ghetto.',
             ['c294', 'c301', 'c388'], [op('treblinka', end=0.25), dep('warsaw', 'treblinka', 265000, of='poland', start=0.25), kill('warsaw', 35000, of='poland', start=0.4)], caveat='USHMM. It also estimates the ghetto\'s population, swollen by Jews forced in from nearby towns, at over 400,000, without a date; no count of the ghetto is drawn, since none is dated and none is given for who was left.',
             tally=[tally('Warsaw to Treblinka, 22 July to 21 September 1942', 'about 265,000')], exhibit='photo_umschlagplatz_1942'),
        shot('Around 346,000 more Jews were deported to Treblinka from the Radom district between August and November, to be murdered there.', ['c296'], [dep('radom', 'treblinka', 346000, of='poland')],
             caveat='USHMM. The figure is for a district, not a town: the mark stands at Radom, the district\'s seat, and the line is drawn from there.', tally=[tally('Radom district to Treblinka, August to November 1942', 'around 346,000')]),
        shot('The killing at Bełżec went on until December 1942. About 434,500 Jews had been deported there to be murdered.', ['c284', 'c288'], [count('belzec', 434500, end=0.7), cl('belzec', start=0.7)],
             caveat='USHMM gives about 434,500; the memorial plaque of 1963 said 600,000.', tally=[tally('Deported to Bełżec, March to December 1942', 'about 434,500')]),
    ]),
    dict(title='From the west and the south', when='March 1942 to 1943', frame=dict(center='@west', spanKm=1500), shots=[
        shot('In March 1942 the SS began operating a killing centre at Auschwitz-Birkenau. That month the first transport left Drancy, outside Paris.',
             ['c306', 'c318'], [op('auschwitz', end=0.3), op('drancy', end=0.3), dep('drancy', 'auschwitz', 64000, of='france', start=0.3)],
             caveat='USHMM. By July 1944 about 64,000 Jews had been deported from Drancy in 62 transports, most to Auschwitz-Birkenau: the whole of that number is drawn here, on the first transport\'s line, and counted out of France.',
             tally=[tally('From Drancy, March 1942 to July 1944', 'about 64,000')], exhibit='photo_drancy_1941'),
        shot('The first transport left Westerbork in the Netherlands for Auschwitz-Birkenau on the fifteenth of July 1942. From Mechelen in Belgium the trains began on the fourth of August.',
             ['c319', 'c320'], [op('westerbork', end=0.2), op('mechelen', end=0.2), dep('westerbork', 'auschwitz', start=0.2), dep('mechelen', 'auschwitz', 25257, start=0.3)],
             caveat='USHMM. From Mechelen 28 trains carried 25,257 Jews by 31 July 1944, most to Auschwitz-Birkenau: the whole number is drawn here.', tally=[tally('From Mechelen, August 1942 to July 1944', '25,257')], exhibit='photo_westerbork_train'),
        shot('From Slovakia, with the cooperation of the Slovak authorities, the Germans deported more than 50,000 Jews to Auschwitz-Birkenau and to Majdanek.', ['c386'], [dep('slovakia', 'auschwitz'), dep('slovakia', 'majdanek', start=0.2)],
             caveat='USHMM. The page read does not date these deportations or say how many went to each camp, so no count is drawn; in autumn 1944, it says, 10,000 more were deported to Auschwitz-Birkenau.'),
        shot('Between March and late July 1943 nineteen transports carried 34,313 people from the Netherlands to Sobibór, where they were murdered. Four more transports came from France in March.', ['c292', 'c318'], [dep('westerbork', 'sobibor', 34313, of='netherlands'), dep('drancy', 'sobibor')],
             caveat='The Sobibór Museum and Memorial\'s count. The USHMM gives about 2,000 Jews sent from France to Sobibór.'),
        shot('From Salonika, between March and August 1943, more than 40,000 Jews were deported to Auschwitz-Birkenau. Most were killed in the gas chambers on arrival.', ['c322'], [dep('salonika', 'auschwitz', 40000, of='greece')], caveat='USHMM: "more than 40,000".'),
        shot('From Croatia, in August 1942 and May 1943, the authorities let the Germans take about 7,000 Jews, most of those still alive there, to Auschwitz-Birkenau.', ['c436'], [dep('yugoslavia', 'auschwitz', 7000)],
             caveat='USHMM. Croatia has no mark of its own: the line is drawn from Yugoslavia\'s, the country it was part of before the war, and the 7,000 are counted out of Yugoslavia\'s count.'),
        shot('In Transnistria, between 1941 and 1944, German and Romanian authorities murdered or caused the deaths of between 150,000 and 250,000 Romanian and Ukrainian Jews.', ['c434'], [op('transnistria', end=0.25), kill('transnistria', 150000, start=0.25)],
             caveat='USHMM. The chart takes the lower figure. The mark stands for the region, not for one place; the dead of Odessa fall within it.'),
        shot('Theresienstadt was what the minutes called an old-age ghetto. About 88,000 people were deported on from it to ghettos, camps, killing sites and killing centres in the east, and 3,500 of them survived. In the autumn of 1942 approximately 16,000 of its elderly were sent to Treblinka.', ['c321', 'c437'], [dep('theresienstadt', 'treblinka', 16000), dict(kind='NOTE', at='@theresienstadt', text='Deported on, to 1945: about 88,000; 3,500 survived')],
             caveat='USHMM, for the whole life of the ghetto to 1945. Only the transports to Treblinka of September and October 1942 are given a number, so only they are drawn. About 34,000 more died in the ghetto itself, of disease, starvation and other causes.',
             tally=[tally('Deported on from Theresienstadt, to 1945', 'about 88,000')]),
        shot('The Auschwitz museum counts about 197,000 Jews deported there in 1942 and about 270,000 in 1943.', ['c307'], [dict(kind='NOTE', at='@auschwitz', text='1942: about 197,000. 1943: about 270,000')],
             caveat='Auschwitz-Birkenau State Museum; over 600,000 more followed in 1944.'),
    ]),
    dict(title='The ghettos emptied', when='1943', frame=dict(center='@north', spanKm=900), shots=[
        shot('In February 1943 about 10,000 Jews of Białystok were deported to Treblinka and murdered. In August the Germans destroyed the ghetto; about 7,600 Jews were held in a transit camp in the city and then deported to Treblinka.', ['c315'], [dep('bialystok', 'treblinka', 10000, of='poland', end=0.5), dep('bialystok', 'treblinka', start=0.5), cl('bialystok', start=0.8)], caveat='USHMM. Its 7,600 is the number held in the transit camp, not a count of all deported in August, so no count is drawn for August.'),
        shot('By the spring of 1943 the Einsatzgruppen and other SS and police units had murdered more than a million Jews in the occupied Soviet Union.', ['c431'],
             [count(None, 1000000, means='SHOOTINGS'), dict(kind='NOTE', at='@ostfront', text='Occupied Soviet Union, to spring 1943: more than a million murdered')],
             caveat='USHMM. From here the chart\'s count of those shot is this figure, in place of the sum of the few shootings the telling names, which it includes.'),
        shot('In Warsaw the ghetto rose on the nineteenth of April 1943 and fought until the sixteenth of May. About 42,000 survivors were captured and deported to camps at Poniatowa, Trawniki and Lublin-Majdanek, and another 7,000 were sent to Treblinka.',
             ['c302'], [dep('warsaw', 'poniatowa', end=0.8), dep('warsaw', 'trawniki', end=0.8), dep('warsaw', 'majdanek', end=0.8), dep('warsaw', 'treblinka', 7000, of='poland', end=0.8), cl('warsaw', start=0.8)], caveat='USHMM. The lines to the three camps carry no count, since the source gives 42,000 for all three together.', exhibit='photo_stroop_1943'),
        shot('In early June 1943 the Germans destroyed the Lwów ghetto, killing thousands of Jews.', ['c303'], [cl('lwow')], caveat='USHMM.'),
        shot('At Treblinka the prisoners rose on the second of August 1943. An estimated 925,000 Jews had been murdered there.', ['c297'], [count('treblinka', 925000, end=0.7), cl('treblinka', start=0.7)],
             caveat='USHMM\'s estimate; the Treblinka museum gives 800,000 to 900,000.',
             tally=[tally('Murdered at Treblinka, July 1942 to September 1943', 'an estimated 925,000')]),
        shot('In late September 1943 the Vilna ghetto was liquidated: children, the elderly and the sick were sent to Sobibór or shot at Ponary. That autumn the Germans destroyed the Minsk ghetto, deporting some of its Jews to Sobibór and killing about 4,000 at Maly Trostinets.',
             ['c316', 'c313'], [dep('vilna', 'sobibor', end=0.5), kill('ponary', start=0.1, end=0.5), cl('vilna', start=0.4, end=0.6), dep('minsk', 'sobibor', start=0.4, end=0.9), op('trostinets', start=0.4, end=0.55), kill('trostinets', 4000, start=0.55, end=0.9), cl('minsk', start=0.8)], caveat='USHMM. The Sobibór museum also names the Vilnius and Lida ghettos and the Minsk labour camp among the last transports. The mark for Maly Trostinets stands at today\'s memorial.'),
        shot('At Sobibór the prisoners rose on the fourteenth of October 1943. At least 167,000 people had been murdered there. In December the last Jews of the Riga ghetto were sent to the Kaiserwald camp.',
             ['c293', 'c314', 'c289'], [count('sobibor', 167000, end=0.4), cl('sobibor', start=0.3, end=0.5), cl('riga', start=0.5)], caveat='USHMM and the Sobibór Museum. The USHMM says about 300 prisoners broke out that day and some 50 survived the war.'),
        shot('On the third and fourth of November 1943, in the camps at Majdanek, Trawniki and Poniatowa, some 42,000 Jews were shot. At Trawniki and a camp near it, at least 6,000 on the first day. With that, Operation Reinhard was closed.', ['c300', 'c425'],
             [kill('majdanek', end=0.6), kill('poniatowa', start=0.1, end=0.7), kill('trawniki', 6000, start=0.2), dict(kind='NOTE', at='@majdanek', text='3 to 4 November 1943: some 42,000 shot in three camps')],
             caveat='USHMM. It gives 42,000 for the three camps together and at least 6,000 for Trawniki and Dorohucza, so only the 6,000 enters the chart\'s count. That the people were shot is the USHMM\'s account of the operation at Trawniki; its figure of 42,000 is of Jews killed.'),
    ]),
    dict(title='To the end', when='May 1944 to January 1945', frame=dict(center='@south', spanKm=1300), shots=[
        shot('The minutes had said that Hungary would need an adviser forced on its government. Between the fifteenth of May and the ninth of July 1944 approximately 437,000 Jews were deported from Hungary on 147 trains. About 420,000 of them were sent to Auschwitz-Birkenau.',
             ['c421', 'c330', 'c260'], [dep('hungary', 'auschwitz', 420000)], caveat='USHMM. The mark for Hungary stands at Budapest for the whole country; the deportations of these weeks were from the provinces. The 420,000 are counted out of Hungary\'s count in its borders of 1941.', exhibit='photo_birkenau_ramp_1944'),
        shot('In May 1944 the Łódź ghetto, the last in occupied Poland, still held about 75,000 Jews. In June and July about 7,000 were sent to Chełmno. In August the Germans deported almost all the rest to Auschwitz-Birkenau.',
             ['c422', 'c282'], [dep('lodz', 'chelmno', 7000, of='poland', end=0.45), dep('lodz', 'auschwitz', start=0.4, end=0.9), count('chelmno', 156300, start=0.5, end=0.9), cl('lodz', start=0.85)],
             caveat='USHMM. Chełmno\'s figure on the chart is the USHMM\'s total for the camp, at least 152,000 Jews and about 4,300 Roma, added together here. The transports of August carry no count: the source says "almost all", not a number.'),
        shot('Soviet troops reached Majdanek in the night of the twenty-second of July 1944: the first of the great camps to be freed. On the twenty-seventh of January 1945 they liberated Auschwitz. Of about 1.1 million Jews deported to Auschwitz, approximately one million had been murdered there.',
             ['c423', 'c424', 'c306'], [cl('majdanek', end=0.4), count('auschwitz', 1000000, start=0.3, end=0.8), cl('auschwitz', start=0.8)], caveat='USHMM. It says Majdanek, once counted as a sixth killing centre, is on newer research usually classed as a concentration camp; the chart marks it as a camp where a killing is counted.', exhibit='photo_auschwitz_children_1945'),
    ]),
    dict(title='The count', when='1945', frame=dict(center='@europe', spanKm=3000), shots=[
        shot('The killers kept their own count. A radio message that the British intercepted on the eleventh of January 1943 reported 1,274,166 arrivals to the end of 1942, set out under four camps\' initial letters.',
             ['c385'], [dict(kind='NOTE', at='@lublin', text='To 31 December 1942: 1,274,166')], caveat='The Höfle telegram, as the Sobibor Foundation gives its text: L 24733, B 434508, S 101370, T 71355. As printed there, the four figures add up to 631,966, not to the total; the total is the telegram\'s own.',
             tally=[tally('The SS\'s own count of arrivals, to 31 December 1942', '1,274,166')], exhibit='doc_hoefle_telegram'),
        shot('Between March 1942 and November 1943 approximately 1,526,000 Jews were deported to Bełżec, Sobibór and Treblinka. Fewer than 500 survived. The rest were murdered.', ['c323'], [dict(kind='NOTE', at='@lublin', text='Bełżec, Sobibór, Treblinka: approximately 1,526,000')],
             caveat='USHMM. With the related mass shootings it gives approximately 1.7 million for Operation Reinhard.', tally=[tally('Operation Reinhard, with related shootings', 'approximately 1.7 million')]),
        shot('The table in the minutes was a list of people to be killed, country by country. Of the Jews of Poland, at least 2,770,000 were murdered. Of the Jews of the Soviet Union, approximately 1,340,000.',
             ['c396', 'c397'], dead('poland', 'ussr'), caveat=USHMM_LOSSES + ' For Poland it gives 2,770,000 to 3,000,000 dead of 3,350,000 counted in 1937. The minutes list occupied Poland under several headings, so no tabled figure is marked for it.', exhibit='doc_protocol_table'),
        shot('Of the Jews of Hungary in its borders of 1941, 564,507 were murdered. Of Romania, at least 211,214.',
             ['c398', 'c399'], dead('hungary', 'romania'), caveat=USHMM_LOSSES + ' For Romania it gives 211,214 to 260,000.'),
        shot('Of the Jews of Germany, 165,200 were murdered, and of Austria, 65,459. Of Bohemia and Moravia, 77,297, and of Slovakia, approximately 60,000.',
             ['c400', 'c401', 'c402', 'c403'], dead('germany', 'austria', 'bohemia', 'slovakia'), caveat=USHMM_LOSSES),
        shot('Of the Jews of Lithuania, 130,000 were murdered, and of Latvia, 70,000. Of the Netherlands, 102,000, of France, at least 72,900, and of Belgium, 24,387.',
             ['c404', 'c405', 'c406', 'c407', 'c408'], dead('lithuania', 'latvia', 'netherlands', 'france', 'belgium'),
             caveat=USHMM_LOSSES + ' For France it gives 72,900 to 74,000 dead of 300,000 to 330,000. The minutes list France in two rows, occupied and unoccupied, 165,000 and 700,000, so no single tabled figure is marked.'),
        shot('Of the Jews of Greece, at least 58,800 were murdered. Of Yugoslavia, 67,228, and of Italy, 7,858.',
             ['c409', 'c410', 'c411'], dead('greece', 'yugoslavia', 'italy'), caveat=USHMM_LOSSES + ' For Greece it gives 58,800 to 65,000.'),
        shot('Approximately 2.7 million were murdered in the five killing centres. About two million were shot, or killed in massacres, in more than 1,500 places across the occupied East. Between 800,000 and a million were murdered in ghettos and camps, and at least 250,000 in other violence.',
             ['c413', 'c428', 'c429', 'c430'], [count(None, 2700000, means='KILLING_CENTRES', end=0.4), count(None, 2000000, means='SHOOTINGS', start=0.2, end=0.6), count(None, 800000, means='GHETTOS_AND_CAMPS', start=0.4, end=0.8), count(None, 250000, means='OTHER', start=0.6),
              dict(kind='NOTE', at='@ostfront', text='Shot across the occupied East, in more than 1,500 places: about 2,000,000')],
             caveat='The USHMM\'s own breakdown of the six million. For the ghettos and camps the chart takes its lower figure, so the four parts shown come to 5,750,000.'),
        shot('Six million Jews were murdered. The men at Wannsee had tabled eleven million.',
             ['c412', 'c262'], [count(None, 6000000, text='Six million: the United States Holocaust Memorial Museum\'s figure for all the Jews murdered.')],
             caveat='USHMM: the six million is calculated from German documents and from prewar and postwar demographic data. The eleven million of the minutes included the Jews of countries Germany never controlled, such as England, Ireland, Sweden and Turkey.'),
    ]),
    dict(title='The fifteen', when='1942 to 1962', frame=dict(center='@europe', spanKm=2600), shots=[
        shot('Heydrich, who called the meeting, was attacked by Czech resistance fighters in Prague on the twenty-seventh of May 1942 and died of his injuries on the fourth of June. Freisler was killed in an air raid on Berlin in February 1945.',
             ['c266', 'c274'], [ring('prague', 'Prague, 1942'), ring('berlin', 'Berlin, 1945', start=0.45)], caveat='The House of the Wannsee Conference\'s biography of each man, here and in the shots that follow. A cross on a portrait means that he was executed, was killed, or took his own life.',
             people=[who('heydrich', 'DEAD', word='died of his wounds, 4 June 1942'), who('freisler', 'DEAD', word='killed in an air raid, 3 February 1945')]),
        shot('Lange took his own life in Posen in February 1945, and Meyer took his in May. Müller has been missing since May 1945.',
             ['c280', 'c272', 'c277'], [ring('posen', 'Posen, 1945')], caveat='The House of the Wannsee Conference. Its sheet for Meyer, as read, does not say where he died.',
             people=[who('lange', 'DEAD', word='suicide, February 1945'), who('meyer', 'DEAD', word='suicide, May 1945'), who('mueller', 'MISSING', word='missing since May 1945')]),
        shot('Luther was dismissed in 1943 for trying to overthrow his minister and was imprisoned in Sachsenhausen. He died in Berlin a month after the Red Army freed him. Kritzinger, who died in 1947, was arrested and admitted that he had been there and that the conference was criminal.',
             ['c267', 'c275'], [ring('sachsenhausen', 'Sachsenhausen'), ring('berlin', 'Berlin', start=0.3)], caveat='The House of the Wannsee Conference. Luther was imprisoned by his own regime, so his portrait carries no bars. Kritzinger was soon spared custody because of illness.',
             people=[who('luther', 'DIED', word='died 1945'), who('kritzinger', 'IMPRISONED', 'RELEASED', 'DIED', word='arrested, spared custody; died 1947')]),
        shot('Two were sentenced to death. Schöngarth was condemned by a British military court in February 1946, for the shooting of a prisoner of war, and executed. Bühler was extradited to Poland, and executed in Kraków in July 1948.',
             ['c279', 'c270'], [ring('krakow', 'Kraków, 1948', start=0.4)], caveat='The House of the Wannsee Conference. Neither sentence, as the memorial gives them, names the conference. Its sheet for Schöngarth, as read, does not say where he was executed.',
             people=[who('schoengarth', 'IMPRISONED', 'DEAD', word='executed, 1946'), who('buehler', 'IMPRISONED', 'DEAD', word='executed, July 1948')]),
        shot('Eichmann was held by the Americans after the war and got away. In 1950 he fled to Argentina. In May 1960 he was found there and taken to Israel, sentenced to death in Jerusalem in December 1961, and executed on the thirty-first of May 1962.',
             ['c278', 'c444'], [ring('argentina', 'Argentina, 1950'), ring('jerusalem', 'Jerusalem, 1961', start=0.5)], caveat='The House of the Wannsee Conference, and the USHMM for his detention by the Americans and the name he lived under, Ricardo Klement. On the small sheet of the world the line is not his route.',
             people=[who('eichmann', 'IMPRISONED', 'RELEASED', 'FLED', 'IMPRISONED', 'DEAD', word='fled to Argentina; executed, 31 May 1962')]),
        shot('Others walked free. Hofmann was sentenced to twenty-five years in 1948 and released from Landsberg in 1954 after a pardon. Neumann was interned in 1945, released in 1948 because of illness, and died in 1951.',
             ['c268', 'c269'], [ring('landsberg', 'Landsberg')], caveat='The House of the Wannsee Conference.',
             people=[who('hofmann', 'IMPRISONED', 'RELEASED', word='25 years; released 1954'), who('neumann', 'IMPRISONED', 'RELEASED', 'DIED', word='interned; released 1948; died 1951')]),
        shot('Leibbrandt was interned in 1945 and released in 1949, and an investigation of him was closed in 1950. Klopfer was declared "less incriminated" at Nuremberg in 1949, and an investigation at Ulm over his presence at Wannsee was closed in 1962.',
             ['c273', 'c276'], [ring('nuremberg', 'Nuremberg, 1949', start=0.4), ring('ulm', 'Ulm, 1962', start=0.6)], caveat='The House of the Wannsee Conference. Klopfer\'s classing was by the Nuremberg main denazification chamber.',
             people=[who('leibbrandt', 'IMPRISONED', 'RELEASED', word='interned; released 1949; never tried'), who('klopfer', word='never tried')]),
    ]),
    dict(title='At Nuremberg', when='1945 to 1961', frame=dict(center='@nuremberg', spanKm=900), shots=[
        shot('The International Military Tribunal opened at Nuremberg on the twentieth of November 1945, and tried 22 leaders of the regime. Of thirty copies of the minutes only one has been found. It was first used as evidence in 1947.',
             ['c440', 'c026'], [ring('nuremberg', 'Nuremberg')], caveat='USHMM for the tribunal; the House of the Wannsee Conference for the copies and for the first use in evidence, which it puts in the Ministries Trial. Sources differ on where and when the surviving copy was found, so that is not told.', exhibit='doc_protocol_table'),
        shot('The United States held twelve more trials at Nuremberg. The eleventh, the Ministries Case, tried 21 men: three Reich ministers, state secretaries and members of the party hierarchy. Stuckart was one of them.',
             ['c441', 'c442', 'c245'], [ring('nuremberg', 'Nuremberg, 1947 to 1949')], caveat='USHMM. The tribunal was created on 11 December 1947 and gave judgment in April 1949; it acquitted two of the 21.', people=[who('stuckart', 'IMPRISONED', word='arrested 26 May 1945')]),
        shot('His defence called the minutes "the so-called Wannsee record", the one document the prosecution had to tie him to the measures against the Jews. Lammers, the head of the Reich Chancellery, called them one-sided minutes, and denied that they ever reached him.',
             ['c380', 'c356'], [], caveat='The printed record of the trial: the opening statement for Stuckart, and Lammers\'s testimony of 1948, in which he says the minutes were compiled in the Reich Security Main Office.', people=[who('stuckart')]),
        shot('The tribunal did not accept that. Its judgment says that Stuckart attended the conference, "where the program of deportation and extermination was made clearly apparent".',
             ['c379'], [], caveat='The judgment in the Ministries Case, 1949.', people=[who('stuckart')]),
        shot('On his proposal of forced sterilisation it gave him the benefit of the doubt. But it held that no one would propose sterilisation as a mercy unless he was convinced that deportation meant a worse fate: "namely, death".',
             ['c378'], [], caveat='The judgment in the Ministries Case: it was not satisfied whether the proposal was seriously meant or a device to delay.', people=[who('stuckart')]),
        shot('The question put to the State Secretary of the Interior was not settled during the war. His desk officer Lösener wrote afterwards that people of mixed descent of the first degree, and Jews in mixed marriages, were to the last essentially spared "the fate of the Jews": deportation and murder.',
             ['c041', 'c250', 'c263'], [], caveat='Bernhard Lösener, 1950, printed 1961; he left the ministry in 1943 and says he knew nothing of later developments at first hand. Kurt Pätzold (1992) on the question being put off.'),
        shot('In April 1949 the tribunal found Stuckart guilty and sentenced him to three years, ten months and twenty days: the time he had already served. In 1950 he was classed as a follower. He was killed in an accident in November 1953.', ['c245', 'c394', 'c265'], [],
             caveat='Military Tribunal IV at Nuremberg, one of the United States Military Tribunals: the Ministries Case, 14 April 1949. The classing of 1950, as a "Mitläufer", and his death are as the House of the Wannsee Conference gives them.',
             people=[who('stuckart', 'RELEASED', 'DIED', word='time served, 1949; killed in an accident, 1953')]),
        shot('Twelve years later, in Jerusalem, a judge asked Eichmann what had really been spoken of at Wannsee. He answered that the various possibilities of killing were discussed.',
             ['c253', 'c254'], [ring('jerusalem', 'Jerusalem, 21 July 1961')], caveat='Eichmann\'s testimony of 21 July 1961, session 106, as the House of the Wannsee Conference presents it. He said he remembered it because of the tone in which Stuckart, a stickler for the law, had spoken.',
             exhibit='photo_eichmann_trial_1961', people=[who('eichmann')]),
    ]),
]

REPLAY = dict(
    title='What was being done, and what followed',
    otherwise=dict(text='The minutes record another course. They have Stuckart say that carrying out the solutions for mixed marriages and mixed descent in this form would be endless administrative work, and propose forced sterilisation. The reason they give for the proposal is his wish to take the biological facts into account as well.', claims=['c036', 'c037']),
    forces=[],
    sites=SITES,
    people=PEOPLE,
    reckoning=dict(of=11000000, label='the total the minutes tabled', claims=['c262']),
    scenes=SCENES,
    result=dict(text='Six million Jews were murdered. Operation Reinhard alone, in its three killing centres and the related mass shootings, murdered approximately 1.7 million.', claims=['c299', 'c412']),
)

CAMERA = ('east', 'west', 'north', 'ostfront', 'europe', 'south')
TOWNS = ('prague', 'berlin', 'posen', 'sachsenhausen', 'landsberg', 'nuremberg', 'ulm', 'jerusalem', 'argentina')
NOCLAIM = {'transnistria': 'a label point for the region, not a place', 'radom': 'Nominatim, OpenStreetMap relation 1668045, the town of Radom, standing for its district', 'trostinets': 'Nominatim, OpenStreetMap way 605364723, the memorial at Maly Trostinets'}
places = {k: dict(lat=v[0], lon=v[1], label=v[2], **{'from': f'the place dossier claim {v[3]} names; the point is Nominatim\'s for the town (for Argentina, the country)' if k in TOWNS else f'dossier claim {v[3]} (the OpenStreetMap object named in its locator)' if v[3] and k not in CAMERA else 'a camera point, not a place' if k in CAMERA else NOCLAIM.get(k, 'a label point inside the country, not a place')}) for k, v in P.items()}
json.dump(dict(briefingId='wannsee_1942__interior', places=places, replay=REPLAY), open('research/wannsee_1942__interior/replay.json', 'w'), indent=1, ensure_ascii=False)
print('wrote replay.json:', sum(len(s['shots']) for s in SCENES), 'shots,', len(SITES), 'sites')
