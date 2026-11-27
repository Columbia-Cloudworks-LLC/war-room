"""Writes research/wannsee_1942__interior/replay.json: what followed the meeting, to the end of 1943.

  python3 research/wannsee_1942__interior/make_replay.py && npm run stage -- wannsee_1942__interior

A deportation, drawn as such (CLAUDE.md): holding places are rings whose area is a sourced count,
killing centres keep the count sources give as sent there, a transport is a mark on a line. Nobody is
drawn and nothing sounds. Every place is the point a dossier claim carries (the memorial's or town's
OpenStreetMap object); every number is a verified claim's, attributed in the caveat. Where a source
gives a total that runs past 1943 the shot says so. Edit this file, never replay.json.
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
    'east': (51.0, 22.9, 'The General Government', 'c299'), 'west': (50.2, 11.5, 'From the west', 'c318'), 'north': (53.6, 23.5, 'Ostland and Białystok', 'c315'),
}
# Counts of people held as the replay opens: only where a verified claim gives one (filled from the gap scout's claims).
HELD = {}  # fact-check: the Warsaw figure (c388) is undated, so no ring is drawn to scale; it is given in the caveat instead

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

def dep(a, b, count=None, **kw):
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
    dict(title='Already begun', when='December 1941 to September 1942', frame=dict(center='@lodz', spanKm=420), shots=[
        shot('Six weeks before the meeting, the killing by gas had already begun. The first transport reached Chełmno on the seventh of December 1941, about 700 Jews from Koło, and on the eighth they were murdered.',
             ['c281'], [op('chelmno')], caveat='Dates and number as the United States Holocaust Memorial Museum (USHMM) gives them.'),
        shot('From January 1942 the Germans deported Jews from the Łódź ghetto to Chełmno. By the end of September about 70,000 Jews and about 4,300 Roma had been deported there and murdered.',
             ['c283', 'c282', 'c384'], [dep('lodz', 'chelmno', 74300)], caveat='USHMM. The count drawn at Chełmno adds the two figures. In all, the USHMM states, at least 152,000 Jews and about 4,300 Roma were killed at Chełmno; the Chełmno museum gives about 200,000 lives.',
             tally=[tally('Łódź to Chełmno, to September 1942', 'about 70,000 Jews and 4,300 Roma')]),
    ]),
    dict(title='The General Government', when='March to December 1942', frame=dict(center='@east', spanKm=560), shots=[
        shot('On the seventeenth of March 1942 killing on a mass scale began at Bełżec. The first Jewish communities deported there came from Lublin and from Lwów. At the table State Secretary Bühler had said that the General Government would welcome a start there.',
             ['c284', 'c072'], [op('belzec', end=0.3), dep('lublin', 'belzec', start=0.3), dep('lwow', 'belzec', start=0.4)], caveat='USHMM.'),
        shot('From Kraków 1,500 Jews were deported to Bełżec in March, and up to 7,000 more in June. By August more than 65,000 Jews of Lwów had been deported and murdered.',
             ['c304', 'c303'], [dep('krakow', 'belzec'), dep('lwow', 'belzec')], caveat='USHMM. Its Kraków figure for June is "up to 7,000", and its Lwów figure is of Jews deported from the ghetto and murdered, without saying all went to Bełżec, so no count is drawn for either.'),
        shot('Sobibór began regular gassing in early May 1942. At least 167,000 people were murdered there.', ['c289'], [op('sobibor')], caveat='USHMM.'),
        shot('Treblinka was completed in July. Between the twenty-second of July and the twenty-first of September 1942 about 265,000 Jews were deported to it from the Warsaw ghetto and murdered, and approximately 35,000 were killed inside the ghetto.',
             ['c294', 'c301', 'c388'], [op('treblinka', end=0.25), dep('warsaw', 'treblinka', 265000, start=0.25)], caveat='USHMM. It also estimates the ghetto\'s population, swollen by Jews forced in from nearby towns, at over 400,000, without a date; no count of the ghetto is drawn, since none is dated and none is given for who was left.',
             tally=[tally('Warsaw to Treblinka, 22 July to 21 September 1942', 'about 265,000')]),
        shot('Around 346,000 more Jews were deported to Treblinka from the Radom district between August and November, to be murdered there.', ['c296'], [dict(kind='NOTE', at='@treblinka', text='Radom district: around 346,000')],
             caveat='USHMM. No transport is drawn: the figure is for a district, not a place.', tally=[tally('Radom district to Treblinka, August to November 1942', 'around 346,000')]),
        shot('The killing at Bełżec went on until December 1942. About 434,500 Jews had been deported there to be murdered.', ['c284', 'c288'], [cl('belzec')],
             caveat='USHMM gives about 434,500; the memorial plaque of 1963 said 600,000.', tally=[tally('Deported to Bełżec, March to December 1942', 'about 434,500')]),
    ]),
    dict(title='From the west', when='March 1942 to 1943', frame=dict(center='@west', spanKm=1500), shots=[
        shot('In March 1942 the SS began operating a killing centre at Auschwitz-Birkenau. That month the first transport left Drancy, outside Paris.',
             ['c306', 'c318'], [op('auschwitz', end=0.3), op('drancy', end=0.3), dep('drancy', 'auschwitz', start=0.3)],
             caveat='USHMM. By July 1944 about 64,000 Jews had been deported from Drancy in 62 transports, most to Auschwitz-Birkenau.',
             tally=[tally('From Drancy, March 1942 to July 1944', 'about 64,000')]),
        shot('The first transport left Westerbork in the Netherlands for Auschwitz-Birkenau on the fifteenth of July 1942. From Mechelen in Belgium the trains began on the fourth of August.',
             ['c319', 'c320'], [op('westerbork', end=0.2), op('mechelen', end=0.2), dep('westerbork', 'auschwitz', start=0.2), dep('mechelen', 'auschwitz', start=0.3)],
             caveat='USHMM. From Mechelen 28 trains carried 25,257 Jews by 31 July 1944.', tally=[tally('From Mechelen, August 1942 to July 1944', '25,257')]),
        shot('Between March and late July 1943 nineteen transports carried 34,313 people from the Netherlands to Sobibór, where they were murdered. Four more transports came from France in March.', ['c292', 'c318'], [dep('westerbork', 'sobibor', 34313), dep('drancy', 'sobibor')],
             caveat='The Sobibór Museum and Memorial\'s count. The USHMM gives about 2,000 Jews sent from France to Sobibór.'),
        shot('From Salonika, between March and August 1943, more than 40,000 Jews were deported to Auschwitz-Birkenau. Most were killed in the gas chambers on arrival.', ['c322'], [dep('salonika', 'auschwitz', 40000)], caveat='USHMM: "more than 40,000".'),
        shot('Theresienstadt was what the minutes called an old-age ghetto. About 88,000 people were deported on from it to ghettos, camps, killing sites and killing centres in the east, and 3,500 of them survived.', ['c321'], [dict(kind='NOTE', at='@theresienstadt', text='Deported on, to 1945: about 88,000; 3,500 survived')],
             caveat='USHMM, for the whole life of the ghetto to 1945. The sources read do not say how many went to which place, so no transport is drawn.',
             tally=[tally('Deported on from Theresienstadt, to 1945', 'about 88,000')]),
        shot('The Auschwitz museum counts about 197,000 Jews deported there in 1942 and about 270,000 in 1943. Of about 1.1 million Jews deported to Auschwitz in all, approximately one million were murdered there.', ['c307', 'c306'], [dict(kind='NOTE', at='@auschwitz', text='1942: about 197,000. 1943: about 270,000')],
             caveat='Auschwitz-Birkenau State Museum; over 600,000 more followed in 1944.'),
    ]),
    dict(title='The ghettos emptied', when='1943', frame=dict(center='@north', spanKm=900), shots=[
        shot('In February 1943 about 10,000 Jews of Białystok were deported to Treblinka and murdered. In August the Germans destroyed the ghetto; about 7,600 Jews were held in a transit camp in the city and then deported to Treblinka.', ['c315'], [dep('bialystok', 'treblinka', 10000, end=0.5), dep('bialystok', 'treblinka', start=0.5), cl('bialystok', start=0.8)], caveat='USHMM. Its 7,600 is the number held in the transit camp, not a count of all deported in August, so no count is drawn for August.'),
        shot('In Warsaw the ghetto rose on the nineteenth of April 1943 and fought until the sixteenth of May. About 42,000 survivors were captured and deported to camps at Poniatowa, Trawniki and Lublin-Majdanek, and another 7,000 were sent to Treblinka.',
             ['c302'], [dep('warsaw', 'majdanek', end=0.8), dep('warsaw', 'treblinka', 7000, end=0.8), cl('warsaw', start=0.8)], caveat='USHMM. One line is drawn, to Majdanek, for three camps, and without a count, since the 42,000 went to all three.'),
        shot('In early June 1943 the Germans destroyed the Lwów ghetto, killing thousands of Jews.', ['c303'], [cl('lwow')], caveat='USHMM.'),
        shot('At Treblinka the prisoners rose on the second of August 1943.', ['c297'], [cl('treblinka')],
             caveat='USHMM. It gives an estimated 925,000 Jews murdered at Treblinka; the Treblinka museum, 800,000 to 900,000.',
             tally=[tally('Murdered at Treblinka, July 1942 to September 1943', 'an estimated 925,000')]),
        shot('In late September 1943 the Vilna ghetto was liquidated: children, the elderly and the sick were sent to Sobibór or shot at Ponary. That autumn the Germans destroyed the Minsk ghetto, deporting some of its Jews to Sobibór and killing about 4,000 at Maly Trostinets.',
             ['c316', 'c313'], [dep('vilna', 'sobibor', end=0.5), cl('vilna', start=0.4, end=0.6), dep('minsk', 'sobibor', start=0.4, end=0.9), cl('minsk', start=0.8)], caveat='USHMM. The Sobibór museum also names the Vilnius and Lida ghettos and the Minsk labour camp among the last transports.'),
        shot('At Sobibór the prisoners rose on the fourteenth of October 1943. In December the last Jews of the Riga ghetto were sent to the Kaiserwald camp.',
             ['c293', 'c314'], [cl('sobibor', end=0.5), cl('riga', start=0.5)], caveat='USHMM and the Sobibór Museum. The USHMM says about 300 prisoners broke out that day and some 50 survived the war.'),
        shot('On the third and fourth of November 1943, in the camps at Majdanek, Trawniki and Poniatowa, some 42,000 Jews were killed. With that, Operation Reinhard was closed.', ['c300'], [dict(kind='NOTE', at='@majdanek', text='3 to 4 November 1943: some 42,000 shot')], caveat='USHMM.'),
    ]),
    dict(title='The count', when='To November 1943, and after', frame=dict(center='@east', spanKm=1100), shots=[
        shot('The killers kept their own count. A radio message that the British intercepted on the eleventh of January 1943 reported 1,274,166 arrivals to the end of 1942, set out under four camps\' initial letters.',
             ['c385'], [dict(kind='NOTE', at='@lublin', text='To 31 December 1942: 1,274,166')], caveat='The Höfle telegram, as the Sobibor Foundation gives its text: L 24733, B 434508, S 101370, T 71355. As printed there, the four figures add up to 631,966, not to the total; the total is the telegram\'s own.',
             tally=[tally('The SS\'s own count of arrivals, to 31 December 1942', '1,274,166')]),
        shot('Between March 1942 and November 1943 approximately 1,526,000 Jews were deported to Bełżec, Sobibór and Treblinka. Fewer than 500 survived. The rest were murdered.', ['c323'], [dict(kind='NOTE', at='@lublin', text='Bełżec, Sobibór, Treblinka: approximately 1,526,000')],
             caveat='USHMM. With the related mass shootings it gives approximately 1.7 million for Operation Reinhard.', tally=[tally('Operation Reinhard, with related shootings', 'approximately 1.7 million')]),
        shot('The question put to the State Secretary of the Interior was not settled during the war. His desk officer Lösener wrote afterwards that people of mixed descent of the first degree, and Jews in mixed marriages, were to the last essentially spared "the fate of the Jews": deportation and murder.',
             ['c041', 'c250', 'c263'], [], caveat='Bernhard Lösener, 1950, printed 1961; he left the ministry in 1943 and says he knew nothing of later developments at first hand. Kurt Pätzold (1992) on the question being put off.'),
        shot('In April 1949 a tribunal found Stuckart guilty and sentenced him to three years, ten months and twenty days: the time he had already served.', ['c245', 'c394'], [], caveat='Military Tribunal IV at Nuremberg, one of the United States Military Tribunals: the Ministries Case, 14 April 1949.'),
    ]),
]

REPLAY = dict(
    title='What followed, to the end of 1943',
    otherwise=dict(text='The minutes record another course. They have Stuckart say that carrying out the solutions for mixed marriages and mixed descent in this form would be endless administrative work, and propose forced sterilisation. The reason they give for the proposal is his wish to take the biological facts into account as well.', claims=['c036', 'c037']),
    forces=[],
    sites=SITES,
    scenes=SCENES,
    result=dict(text='Operation Reinhard alone, in its three killing centres and the related mass shootings, murdered approximately 1.7 million Jews.', claims=['c299']),
)

places = {k: dict(lat=v[0], lon=v[1], label=v[2], **{'from': f'dossier claim {v[3]} (the OpenStreetMap object named in its locator)' if k not in ('east', 'west', 'north') else 'a camera point, not a place'}) for k, v in P.items()}
json.dump(dict(briefingId='wannsee_1942__interior', places=places, replay=REPLAY), open('research/wannsee_1942__interior/replay.json', 'w'), indent=1, ensure_ascii=False)
print('wrote replay.json:', sum(len(s['shots']) for s in SCENES), 'shots,', len(SITES), 'sites')
