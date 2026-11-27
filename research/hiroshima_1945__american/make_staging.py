# Writes research/hiroshima_1945__american/staging.json (reconstructions, places, one beat per sentence).
# Run: python3 research/hiroshima_1945__american/make_staging.py && npm run stage -- hiroshima_1945__american
# Each paper lists the dossier claims it rests on; its sourceIds are derived from them, and the script
# refuses a claim that is not usable (CUT, or HIGH and not VERIFIED) or not AT_THE_TIME.
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'dossier.json')))
C = {c['claimId']: c for c in D['claims']}


def srcs(claims):
    out = []
    for cid in claims:
        c = C[cid]
        if c['status'] == 'CUT' or (c['risk'] == 'HIGH' and c['status'] != 'VERIFIED'):
            sys.exit(f'{cid}: not usable ({c["risk"]} {c["status"]})')
        if c['timeframe'] != 'AT_THE_TIME':
            sys.exit(f'{cid}: hindsight claim on a paper before the gate')
        for e in c['evidence']:
            if e['sourceId'] not in out:
                out.append(e['sourceId'])
    return sorted(out)


def note(eid, title, caption, heading, lines, claims):
    return dict(exhibitId=eid, kind='DOCUMENT', provenance='RECONSTRUCTION', title=title, caption=caption,
                sketch=dict(form='NOTE', heading=heading, lines=lines), sourceIds=srcs(claims))


def table(eid, title, caption, columns, rows, claims):
    return dict(exhibitId=eid, kind='DOCUMENT', provenance='RECONSTRUCTION', title=title, caption=caption,
                sketch=dict(form='TABLE', columns=columns, rows=rows), sourceIds=srcs(claims))


EXHIBITS = [
    note('rec_harrison_cables', "Harrison's cables to Babelsberg",
         'Cables of George L. Harrison in Washington to the Secretary of War at Potsdam, 17 and 23 July 1945, in the words '
         'Foreign Relations of the United States prints; the line on 6 August is the National Security Archive\'s paraphrase of the cable of 23 July.',
         'Harrison to the Secretary of War, July 1945',
         ['17 July: "the Little Boy is as husky as his big brother"',
          '23 July: "some chance August 1 to 3"',
          '"good chance August 4 to 5"',
          '"barring unexpected relapse almost certain before August 10"',
          '23 July: "the tested type" ready for delivery on 6 August',
          '23 July: "Hiroshima, Kokura, Niigata in [is?] order of choice here"'],
         ['c036', 'c047', 'c313', 'c046']),
    note('rec_stimson_targets', 'Stimson on the dates and the one place',
         'Stimson\'s cable Victory 218 of 23 July and his diary for 24 July 1945, as Foreign Relations prints them; Foreign Relations '
         'identifies the place as Kyoto and the authority as the President.',
         'Stimson: cable of 23 July, diary of 24 July',
         ['On the dates: "just what he wanted"',
          '"it gave him his cue for his warning"',
          '"always excluding the particular place against which I have decided"',
          '"My decision has been confirmed by highest authority"',
          '"again reiterated with the utmost emphasis his own concurring belief"',
          '"might make it impossible ... to reconcile the Japanese to us in that area rather than to the Russians"'],
         ['c048', 'c045', 'c049', 'c2008']),
    note('rec_directive', 'The directive to General Spaatz',
         'The directive of 25 July 1945 signed by General Handy as Acting Chief of Staff, in its own words; the first line is the National Security Archive\'s account of how it was drafted.',
         'To General Carl Spaatz, 25 July 1945',
         ['Drafted by General Groves; sent to Potsdam for Marshall\'s approval',
          '"The 509 Composite Group, 20th Air Force will deliver its first special bomb"',
          '"as soon as weather will permit visual bombing after about 3 August 1945"',
          '"on one of the targets: Hiroshima, Kokura, Niigata and Nagasaki"',
          '"Additional bombs will be delivered on the above targets as soon as made ready by the project staff"'],
         ['c309', 'c305', 'c306']),
    note('rec_groves_shot', "Groves's report: the shot",
         'Major General Groves\'s memorandum to the Secretary of War of 18 July 1945, in its own words.',
         'Groves to the Secretary of War, 18 July 1945',
         ['"At 0530, 16 July 1945, in a remote section of the Alamogordo Air Base, New Mexico"',
          '"the first full scale test was made of the implosion type atomic fission bomb"',
          '"exploded on a platform on top of a 100-foot high steel tower"',
          '"We had to delay an hour and a half, to 0530 ... 30 minutes before sunrise"',
          '"in excess of the equivalent of 15,000 to 20,000 tons of TNT"',
          '"and this is a conservative estimate"'],
         ['c103', 'c109', 'c104']),
    note('rec_groves_effects', "Groves's report: the effects",
         'Major General Groves\'s memorandum to the Secretary of War of 18 July 1945, with General Farrell\'s impressions enclosed, in their own words.',
         'Groves to the Secretary of War: what it did',
         ['"within a radius of 20 miles equal to several suns in midday"',
          '"A crater ... with a diameter of 1200 feet"',
          '"The steel from the tower was evaporated."',
          'A 70-foot tower half a mile away: "tore the tower from its foundations"',
          '"I no longer consider the Pentagon a safe shelter"',
          'The cloud: no "concentration which required evacuation"',
          'Farrell: "unprecedented, magnificent, beautiful, stupendous, and terrifying"',
          '"The battle test is what counts in the war with Japan."'],
         ['c105', 'c106', 'c107', 'c108', 'c110', 'c2003']),
    note('rec_committee_panel', 'The Interim Committee and the Scientific Panel',
         'The notes of the Interim Committee\'s meeting of 31 May 1945 and the Scientific Panel\'s recommendations of 16 June 1945, in their own words.',
         'Interim Committee, 31 May; Scientific Panel, 16 June',
         ['"we could not give the Japanese any warning"',
          '"we could not concentrate on a civilian area"',
          '"a profound psychological impression on as many of the inhabitants as possible"',
          'At Conant\'s suggestion: "a vital war plant employing a large number of workers and closely surrounded by workers\' houses"',
          'Panel: "we can propose no technical demonstration likely to bring an end to the war"',
          '"we see no acceptable alternative to direct military use"'],
         ['c131', 'c132', 'c146']),
    note('rec_stimson_warning', 'Stimson on a warning',
         'Stimson\'s memorandum and covering letter to the President of 2 July, his memorandum of 16 July and his diary for 17 July 1945, as Foreign Relations prints them.',
         'Stimson on a warning, July 1945',
         ['2 July: "a carefully timed warning be given to Japan"',
          '"written without specific relation to the employment of any new weapon"',
          '16 July: "we are at the psychological moment to commence our warnings to Japan"',
          '"to be delivered during the course of this Conference, and rather earlier than later"',
          'Diary, 17 July: "Byrnes was opposed to a prompt and early warning"',
          '"so I pressed it no further"'],
         ['c2004', 'c155', 'c082', 'c157', 'c210']),
    note('rec_proclamation', 'The proclamation and the dynasty',
         'Stimson\'s draft of 2 July, his diary for 24 July, the draft marked "Handed to P. M. by U. S. Sec. of State", the President\'s telegram No. 311 to Ambassador Hurley of 24 July and Churchill\'s reply of 25 July 1945, as Foreign Relations prints them.',
         'The proclamation to Japan, July 1945',
         ['Draft, 2 July: "a constitutional monarchy under the present dynasty"',
          'Diary, 24 July: "heard from Byrnes that they preferred not to put it in"',
          'The President: "he would take care of it"',
          'Draft handed to the Prime Minister: no sentence on the dynasty',
          'To Hurley, 24 July: Chiang to "inform us without delay of his concurrence"',
          'Churchill, 25 July: "willing to sign it ... in its present form"',
          '"as soon as possible"'],
         ['c065', 'c069', 'c070', 'c2001', 'c072', 'c073']),
    note('rec_bard', "Bard's memorandum",
         'Under Secretary of the Navy Ralph A. Bard\'s memorandum of 27 June 1945 to the Secretary of War, in its own words.',
         'Memorandum on the use of S-1 Bomb',
         ['Bard, Under Secretary of the Navy, to the Secretary of War, 27 June 1945',
          '"Japan should have some preliminary warning for say two or three days in advance of use"',
          '"a great humanitarian nation and the fair play attitude of our people"',
          '"the Japanese government may be searching for some opportunity which they could use as a medium of surrender"',
          '"emissaries from this country could contact representatives from Japan somewhere on the China Coast"',
          '"whatever assurances the President might care to make with regard to the Emperor"',
          '"The only way to find out is to try it out."'],
         ['c121', 'c122', 'c123', 'c124', 'c125']),
    table('rec_june18', 'The White House meeting of 18 June',
          'The minutes of the meeting at the White House on 18 June 1945, with the Joint Chiefs\' digest General Marshall read, in their words and figures.',
          ['18 June 1945', 'As the minutes give it'],
          [['Kyushu, target date', '1 November'],
           ['Assault troops (memorandum)', '766,700'],
           ['Japanese opposition (estimated)', '8 divisions, about 350,000'],
           ['Casualty estimate in numbers', '"wrong to give any"'],
           ['First 30 days in Kyushu', '"should not exceed the price we have paid for Luzon"'],
           ['Luzon: killed, wounded, missing', '31,000'],
           ['Okinawa', '34,000 (Ground), 7,700 (Navy): "not a complete count"']],
          ['c212', 'c213', 'c215', 'c214']),
    note('rec_chiefs_24jul', 'Marshall to the tripartite chiefs',
         'General Marshall at the meeting of the American, British and Soviet Chiefs of Staff at Potsdam, 24 July 1945, as Foreign Relations prints the minutes.',
         'Marshall, 24 July 1945',
         ['"approximately 1,800,000 Japanese troops in Japan proper"',
          '"approximately 500,000 troops in Kyushu"',
          '"two divisions from Manchuria had been identified there"',
          'Shipping of 1,000 tons and over: from "seven or eight million tons" to "1¼ million tons"',
          'Aircraft based in the Philippines: "from forty convoys a day to none whatever"'],
         ['c236', 'c237', 'c238', 'c239']),
    note('rec_russians', 'When the Russians come in',
         'Bohlen\'s notes of the Truman-Stalin meeting of 17 July, the minutes of the tripartite chiefs of 24 July, and Stimson\'s diary for 23 July 1945, as Foreign Relations and the diary\'s transcription give them.',
         'The Russians and the war with Japan',
         ['Stalin, 17 July (Bohlen\'s notes): "mid August—as agreed at Yalta—we keep word"',
          'Antonov, 24 July: "ready to commence operations in the last half of August"',
          '"The actual date, however, would depend upon ... conferences with Chinese representatives"',
          'Stimson\'s diary, 23 July: "Marshall could not answer directly or explicitly"',
          '"that would not prevent the Russians from marching into Manchuria anyhow"'],
         ['c059', 'c203', 'c208']),
    note('rec_tokyo_cables', 'Togo to Sato',
         'Togo\'s cables to Sato in the State Department\'s later translation of the Japanese file (Foreign Relations), not the Army\'s intercept summaries; '
         'the Sato line is the National Security Archive\'s description of the summary of 22 July. Which of them reached whom is not shown.',
         'Togo to Sato, Tokyo to Moscow, July 1945',
         ['11 July: "even the termination of the war is now being considered privately"',
          '12 July: Prince Konoye to go "as special envoy"',
          '"as long as America and England insist on unconditional surrender ... no alternative but to see it through"',
          '17 July: mediation "does not include unconditional surrender"',
          'Sato "argued why Japan must accept defeat" (22 July summary)',
          '21 July: "we will stand united ... if the enemy forcibly demands our unconditional surrender"'],
         ['c180', 'c181', 'c186', 'c196', 'c189']),
]

PLACES = {
    # OSM relation 6995280 (place=island, Luzon), via Nominatim; see the shared gazetteer.md.
    'luzon': dict(lat=15.592, lon=120.7397, label='Luzon'),
    # The basemap's hand-set label point on the Natural Earth island (westernPacific.ts).
    'okinawa': dict(lat=26.5, lon=127.95, label='Okinawa'),
}

F = lambda fid: {'featureId': fid}
P = lambda key: '@' + key
EX = lambda eid, *hl: {'exhibitId': eid, **({'highlight': list(hl)} if hl else {})}
CITIES = [F('site_hiroshima'), F('site_kokura'), F('site_niigata'), F('site_nagasaki')]
TOKYO_THEN = lambda when, note: {'kind': 'POINT', 'refs': [F('site_tokyo')], 'note': note, 'earlier': when}

BEATS = {
    'n_order': [
        {'exhibit': EX('rec_harrison_cables', 1, 2, 3)},
        {'exhibit': EX('rec_stimson_targets', 0, 1)},
        {'exhibit': EX('photo_hiroshima_preattack_mosaic_13apr'),
         'gesture': {'kind': 'POINT', 'refs': [F('site_hiroshima'), F('site_kokura'), F('site_niigata')], 'note': 'order of choice'}},
        {'exhibit': EX('rec_stimson_targets', 2, 3, 4),
         'gesture': {'kind': 'CIRCLE', 'refs': [F('site_kyoto')], 'radiusKm': 15, 'note': 'always excluding'}},
        {'exhibit': EX('rec_stimson_targets', 5), 'focus': ['site_kyoto']},
        {'exhibit': EX('rec_directive', 0)},
        {'exhibit': EX('doc_handy_directive_25jul'),
         'gesture': {'kind': 'POINT', 'refs': [F('unit_509th')],
                     'then': {'kind': 'POINT', 'refs': CITIES, 'note': 'one of the targets'}}},
        {'exhibit': EX('rec_directive', 4),
         'gesture': {'kind': 'POINT', 'refs': CITIES, 'note': 'the above targets'}},
        {'exhibit': EX('rec_harrison_cables', 0, 4)},
    ],
    'n_test': [
        {'exhibit': EX('photo_trinity_explosion_16jul')},
        {'exhibit': EX('photo_trinity_gadget_tower_13jul')},
        {'exhibit': EX('rec_groves_shot', 3)},
        {'exhibit': EX('rec_groves_shot', 4, 5)},
        {'exhibit': EX('rec_groves_effects', 0)},
        {'exhibit': EX('rec_groves_effects', 1, 2)},
        {'exhibit': EX('rec_groves_effects', 3, 4)},
        {'exhibit': EX('rec_groves_effects', 5)},
        {'exhibit': EX('rec_groves_effects', 6)},
        {'exhibit': EX('rec_groves_effects', 7)},
    ],
    'n_warning': [
        {'exhibit': EX('rec_committee_panel', 0, 1, 2)},
        {'exhibit': EX('rec_committee_panel', 3)},
        {'exhibit': EX('rec_committee_panel', 4, 5)},
        {'exhibit': EX('rec_stimson_warning', 0, 1)},
        {'exhibit': EX('photo_potsdam_conference_room_17jul')},
        {'exhibit': EX('rec_stimson_warning', 4, 5)},
        {'exhibit': EX('rec_proclamation', 0, 1)},
        {'exhibit': EX('rec_proclamation', 2)},
    ],
    'n_bard': [
        {'exhibit': EX('rec_bard', 0)},
        {'exhibit': EX('rec_bard', 1)},
        {'exhibit': EX('rec_bard', 2)},
        {'exhibit': EX('rec_bard', 3),
         'gesture': {'kind': 'POINT', 'refs': [F('site_tokyo')], 'note': 'may be searching'}},
        {'exhibit': EX('rec_bard', 4)},
        {'exhibit': EX('rec_bard', 5)},
        {'exhibit': EX('rec_bard', 6)},
    ],
    'n_invasion': [
        {'exhibit': EX('rec_june18', 0),
         'gesture': {'kind': 'CIRCLE', 'refs': [F('zone_kyushu')], 'radiusKm': 150, 'note': '1 November'}},
        {'exhibit': EX('rec_june18', 1, 2), 'focus': ['zone_kyushu']},
        {'exhibit': EX('rec_june18', 3, 4, 5),
         'gesture': {'kind': 'POINT', 'refs': [P('luzon')], 'note': 'the price of Luzon', 'earlier': 'Luzon'}},
        {'exhibit': EX('rec_june18', 6),
         'gesture': {'kind': 'POINT', 'refs': [P('okinawa')], 'note': '34,000 and 7,700', 'earlier': 'Okinawa'}},
        {'exhibit': EX('rec_chiefs_24jul', 0, 1),
         'gesture': {'kind': 'CIRCLE', 'refs': [F('zone_kyushu')], 'radiusKm': 150}},
        {'exhibit': EX('rec_chiefs_24jul', 2),
         'gesture': {'kind': 'POINT', 'refs': [F('zone_kyushu')], 'note': 'two divisions from Manchuria'}},
        {'exhibit': EX('rec_chiefs_24jul', 3)},
        {'exhibit': EX('rec_chiefs_24jul', 4),
         'gesture': {'kind': 'POINT', 'refs': [P('luzon')], 'note': 'aircraft based in the Philippines'}},
        {'exhibit': EX('rec_russians', 1, 2)},
        {'exhibit': EX('rec_russians', 3, 4)},
    ],
    'n_tokyo': [
        {'exhibit': EX('photo_little_white_house_16jul'),
         'gesture': {'kind': 'POINT', 'refs': [F('site_tokyo')], 'note': 'Togo, Foreign Minister'}},
        {'exhibit': EX('rec_tokyo_cables', 0), 'gesture': TOKYO_THEN('the eleventh', 'considered privately')},
        {'exhibit': EX('rec_tokyo_cables', 1), 'gesture': TOKYO_THEN('the twelfth', 'Prince Konoye as special envoy')},
        {'exhibit': EX('rec_tokyo_cables', 2), 'gesture': TOKYO_THEN('the twelfth', 'see it through')},
        {'exhibit': EX('rec_tokyo_cables', 3), 'gesture': TOKYO_THEN('the seventeenth', 'does not include unconditional surrender')},
        {'exhibit': EX('rec_tokyo_cables', 4, 5), 'gesture': TOKYO_THEN('the twenty-first', 'we will stand united')},
        {'exhibit': EX('photo_potsdam_garden_25jul')},
        {'exhibit': EX('rec_proclamation', 3)},
        {'exhibit': EX('rec_proclamation', 4)},
        {'exhibit': EX('rec_proclamation', 5, 6)},
    ],
}

out = dict(briefingId='hiroshima_1945__american', places=PLACES, exhibits=EXHIBITS, weather=[], beats=BEATS)
json.dump(out, open(os.path.join(HERE, 'staging.json'), 'w'), indent=1, ensure_ascii=False)
print('wrote staging.json:', sum(len(v) for v in BEATS.values()), 'beats,', len(EXHIBITS), 'reconstructions')
