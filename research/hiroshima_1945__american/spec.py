# Spec for hiroshima_1945__american. Build: python3 research/atomic_bombings_1945__common/build.py hiroshima_1945__american [--draft]
# The user sits in President Truman's chair at Babelsberg, 24 to 25 July 1945, as the directive to the Strategic Air Forces goes out.
# Three men report (Stimson OPS, Marshall LOGISTICS, Byrnes INTEL). The fourth role holds the two documents read aloud: both are
# memoranda addressed to the Secretary of War (Groves's report on the test, Bard's memorandum), one advisor slot with one voice,
# each node naming in `records` the man whose words it sets down.
# Coordinates: hand-set places of basemaps/westernPacific.ts and research/atomic_bombings_1945__common/gazetteer.md.

HIROSHIMA = (34.3917, 132.4518)
KOKURA = (33.8845, 130.8743)
NIIGATA = (37.9164, 139.0365)
NAGASAKI = (32.7502, 129.8781)
KYOTO = (35.0253, 135.7623)
TOKYO = (35.6838, 139.7507)
TINIAN = (15.0699, 145.6389)
KYUSHU = (32.6, 131.0)
HYPO_HIROSHIMA = (34.3914, 132.4575)
HYPO_NAGASAKI = (32.7733, 129.8632)

def site(fid, label, p, allegiance, claims, overlays=(), confidence='CONFIRMED', kind='SITE'):
    return dict(featureId=fid, kind=kind, label=label, allegiance=allegiance, confidence=confidence,
                position=dict(lat=p[0], lon=p[1]), overlays=list(overlays), claims=claims)

GROVES = dict(rank='Major General', name='Leslie R. Groves', post='Commanding General, Manhattan District Project', claims=['c099'])
BARD = dict(rank='', name='Ralph A. Bard', post='Under Secretary of the Navy until 30 June 1945', claims=['c101', 'c121'])

SPEC = dict(
    factionName='United States (President Truman, at Potsdam)',
    commanderTitle='President of the United States',
    setting=dict(location='The "Little White House", No. 2 Kaiser Strasse, Babelsberg', localTime='evening', dateLabel='25 July 1945'),
    theaterId='WESTERN_PACIFIC',
    accentPool=['en-US', 'en-US-south'],
    notice=('This scenario is the order to use the first atomic bomb. You sit in President Truman\'s chair at Babelsberg, outside Potsdam, '
            'on 24 and 25 July 1945, as the directive to the Strategic Air Forces goes out over General Handy\'s signature. No known written record '
            'shows Truman ordering the bomb\'s use: the directive records the approval of the Secretary of War and the Chief of Staff, and his diary '
            'says he told Stimson to use the weapon so that "military objectives and soldiers and sailors are the target and not women and children". The reports are drawn from the papers of the men who gave them, and two '
            'documents are read aloud. The telling after the order shows what the bomb did to the people of Hiroshima, with photographs of the injured and the dead.'),
    advisors=[
        dict(role='OPS', rank='Secretary of War', name='Henry L. Stimson', post='Secretary of War; at Babelsberg until 25 July', age=77, accent='en-US',
             claims=['c090', 'c2002']),
        dict(role='LOGISTICS', rank='General', name='George C. Marshall', post='Chief of Staff, United States Army', age=64, accent='en-US',
             claims=['c093']),
        dict(role='INTEL', rank='Secretary of State', name='James F. Byrnes', post='Secretary of State since 3 July 1945', age=63, accent='en-US-south',
             claims=['c095', 'c096']),
        dict(role='WEATHER', rank='', name="The Secretary of War's papers", document=True, age=45, accent='en-US',
             post='General Groves\'s report on the test, 18 July 1945, and Under Secretary Bard\'s memorandum, 27 June 1945',
             claims=['c099', 'c121']),
    ],
    nodes=[
        dict(nodeId='n_order', role='OPS', title='Stimson: the timetable, the targets and the directive',
             summary='Harrison\'s dates, Washington\'s order of choice of Hiroshima, Kokura and Niigata, Kyoto kept off the list, and the directive drafted for General Spaatz.',
             transcript=[
                 "Harrison's cable of the twenty-third, Mr. President: a good chance on the fourth or fifth of August and, barring unexpected relapse, almost certain before the tenth.",
                 'When I showed you those dates, you said that was just what you wanted, and that it gave you your cue for your warning.',
                 'Washington gives the order of choice of targets as Hiroshima, Kokura, Niigata.',
                 'Kyoto stays off the list: you agreed with the utmost emphasis, and I have cabled that my decision is confirmed by highest authority.',
                 'Its destruction might make it impossible to reconcile the Japanese to us, rather than to the Russians, after the war.',
                 "General Groves's draft of the directive to General Spaatz has come out for General Marshall's approval.",
                 'The 509 Composite Group will deliver its first special bomb as soon as weather will permit visual bombing after about the third of August, on Hiroshima, Kokura, Niigata or Nagasaki.',
                 'Additional bombs follow as soon as they are made ready.',
                 'Harrison cables that the doctor, General Groves, is back and confident that Little Boy, the type not yet tested in full, is as husky as his big brother; the tested type will be ready on the sixth of August.',
             ],
             map=(31.5, 135.0, 2.4, 'NONE', HIROSHIMA[0], HIROSHIMA[1], 'Hiroshima'),
             anchors=[('the tested type', 'n_test'), ('your cue for your warning', 'n_warning'), ("General Marshall's approval", 'n_invasion')],
             claims=['c047', 'c048', 'c046', 'c045', 'c049', 'c2008', 'c309', 'c305', 'c306', 'c036', 'c2007', 'c313']),
        dict(nodeId='n_test', role='WEATHER', parentId='n_order', title='General Groves\'s report: the test of 16 July',
             summary='Groves\'s memorandum of 18 July: the tower shot at Alamogordo, an energy he puts conservatively at 15,000 to 20,000 tons of TNT, the crater, the blast, and the cloud.',
             records=GROVES,
             transcript=[
                 'General Groves reports to the Secretary of War that at 05:30 on the sixteenth of July, at the Alamogordo Air Base in New Mexico, the first full-scale test was made of the implosion type atomic fission bomb.',
                 'It was exploded on a steel tower a hundred feet high, not dropped from an airplane.',
                 'Thunderstorms delayed it an hour and a half, to thirty minutes before sunrise.',
                 'He estimates the energy in excess of the equivalent of 15,000 to 20,000 tons of TNT, and calls this a conservative estimate.',
                 'For a brief period the light within twenty miles was equal to several suns in midday.',
                 'A crater twelve hundred feet across was formed, and the steel of the tower was evaporated.',
                 'Half a mile away a seventy-foot steel tower was torn from its foundations, and he no longer considers the Pentagon a safe shelter from such a bomb.',
                 'The radioactive cloud at no place reached a concentration which required evacuation of the population.',
                 'General Farrell called the effects unprecedented, magnificent, beautiful, stupendous and terrifying.',
                 'Near the end he writes: the battle test is what counts in the war with Japan.',
             ],
             map=(30.0, 138.0, 1.0, 'NONE', TOKYO[0], TOKYO[1], 'Japan'),
             anchors=[('the war with Japan', 'n_invasion'), ('the equivalent of 15,000 to 20,000 tons', 'n_order')],
             claims=['c103', 'c109', 'c104', 'c105', 'c106', 'c107', 'c108', 'c110', 'c2003']),
        dict(nodeId='n_warning', role='OPS', parentId='n_order', title='Stimson: no warning, the war plant, and the dynasty',
             summary='The Interim Committee\'s view of 31 May and 1 June, the scientists\' answer on a demonstration, Stimson\'s own case for a warning, and the dynasty sentence left out.',
             transcript=[
                 'On the thirty-first of May the committee agreed with my conclusion: we could not give the Japanese any warning, we could not concentrate on a civilian area, but we should seek to make a profound psychological impression on as many of the inhabitants as possible.',
                 "At Dr. Conant's suggestion I agreed that the most desirable target would be a vital war plant employing a large number of workers and closely surrounded by workers' houses.",
                 "The scientists' panel could propose no technical demonstration likely to bring an end to the war.",
                 'On the second of July I proposed to you a carefully timed warning, written without specific relation to any new weapon.',
                 'On the sixteenth I urged it be given during this conference: we are at the psychological moment.',
                 'Secretary Byrnes opposed a prompt warning, and had a timetable you had apparently agreed to, so I pressed it no further.',
                 'My draft allowed a constitutional monarchy under the present dynasty; I hear from Byrnes they preferred not to put it in.',
                 'You said you had that in mind, and would take care of it.',
             ],
             map=(35.0, 136.0, 3.0, 'NONE', TOKYO[0], TOKYO[1], 'Japan'),
             anchors=[('a carefully timed warning', 'n_bard'), ('Secretary Byrnes', 'n_tokyo')],
             claims=['c131', 'c132', 'c146', 'c2004', 'c155', 'c082', 'c157', 'c210', 'c065', 'c069', 'c070']),
        dict(nodeId='n_bard', role='WEATHER', parentId='n_warning', title='Bard\'s memorandum: a warning first',
             summary='The Under Secretary of the Navy\'s memorandum of 27 June: two or three days\' warning, emissaries on the China coast, assurances on the Emperor.',
             records=BARD,
             transcript=[
                 "This is Ralph Bard's memorandum on the use of S-1 Bomb, from the Under Secretary of the Navy to the Secretary of War, of the twenty-seventh of June.",
                 'Bard writes that before the bomb is actually used against Japan, Japan should have some preliminary warning, for say two or three days in advance of use.',
                 'The position of the United States as a great humanitarian nation, and the fair play attitude of its people, is in the main responsible for this feeling.',
                 'During recent weeks he has also had the feeling very definitely that the Japanese government may be searching for some opportunity which they could use as a medium of surrender.',
                 'Following the three-power conference, he proposes, emissaries from this country could contact representatives from Japan somewhere on the China Coast.',
                 "They would tell them of Russia's position, give some information on atomic power, and add whatever assurances the President might care to make about the Emperor and the treatment of Japan after unconditional surrender.",
                 'He ends that the only way to find out is to try it out.',
             ],
             map=(31.0, 128.0, 1.6, 'NONE', TOKYO[0], TOKYO[1], 'Japan'),
             anchors=[('the Emperor', 'n_tokyo')],
             claims=['c121', 'c122', 'c123', 'c124', 'c125']),
        dict(nodeId='n_invasion', role='LOGISTICS', parentId='n_order', title='Marshall: Kyushu on the first of November, and the blockade',
             summary='The invasion date and force, the price of Luzon and Okinawa, the Japanese build-up on Kyushu, the shipping and the convoys, the Russians, and the rainy season.',
             transcript=[
                 'Mr. President, Kyushu is set for the first of November.',
                 'The assault troops were shown as 766,700, against eight Japanese divisions, about 350,000 men.',
                 'We gave you no casualty estimate in numbers, but there was reason to believe the first thirty days on Kyushu should not exceed the price of Luzon: 31,000 killed, wounded and missing.',
                 'Okinawa, on a count not yet complete, cost 34,000 on the ground and 7,700 in the Navy.',
                 'Yesterday I told the British and Soviet chiefs that we estimate the Japanese have about 1,800,000 troops in Japan proper, and about 500,000 on Kyushu.',
                 'Two divisions from Manchuria have been identified on Kyushu in the last three months.',
                 'We believe Japanese shipping over a thousand tons is down from seven or eight million tons to one and a quarter.',
                 'Aircraft from the Philippines have cut the convoys from as far south as Indo-China from forty a day to none.',
                 'General Antonov says the Russians will be ready to begin operations in the last half of August.',
                 'Whether we still need them I could not answer directly; but even if we compel surrender without them, nothing would prevent them marching into Manchuria.',
             ],
             map=(31.0, 131.5, 4.0, 'ENEMY_DISPOSITIONS', KYUSHU[0], KYUSHU[1], 'Kyushu'),
             anchors=[('marching into Manchuria', 'n_tokyo'), ('the price of Luzon', 'n_order')],
             claims=['c212', 'c213', 'c215', 'c214', 'c236', 'c237', 'c238', 'c239', 'c203', 'c208']),
        dict(nodeId='n_tokyo', role='INTEL', parentId='n_order', title='Byrnes: the cables from Tokyo, and the declaration',
             summary='Togo to Sato on ending the war, the Konoye mission and unconditional surrender; Stalin\'s mid-August; the proclamation without the dynasty sentence, sent to Chiang and accepted by Churchill.',
             transcript=[
                 'Mr. President, here are the cables between Foreign Minister Togo in Tokyo and Ambassador Sato in Moscow, as intercepted.',
                 'On the eleventh Togo wrote that even the termination of the war is now being considered privately.',
                 'On the twelfth, that the Emperor intends to send Prince Konoye to the Soviet Union as special envoy, with his personal letter.',
                 'Yet as long as America and England insist on unconditional surrender, Japan has no alternative but to see it through.',
                 'On the seventeenth: inviting the Soviet Union to mediate does not include unconditional surrender.',
                 'On the twenty-first, after Sato argued that Japan must accept defeat, Togo answered that they will stand united if the enemy forcibly demands unconditional surrender.',
                 'Stalin told you on the seventeenth: mid August, as agreed at Yalta; they keep their word.',
                 'The draft that went to the Prime Minister yesterday, under my hand, has no sentence on the dynasty.',
                 'We have asked Chiang Kai-shek, through Ambassador Hurley, for his concurrence without delay.',
                 'Today Mr. Churchill sent it back: he will sign it in its present form, and hopes you will issue it as soon as possible.',
             ],
             map=(36.0, 137.0, 2.0, 'NONE', TOKYO[0], TOKYO[1], 'Tokyo'),
             anchors=[('unconditional surrender', 'n_bard'), ('Stalin told you', 'n_invasion')],
             claims=['c180', 'c181', 'c186', 'c196', 'c189', 'c059', 'c2001', 'c072', 'c073']),
    ],
    features=[
        site('site_hiroshima', 'Hiroshima: first choice', HIROSHIMA, 'ENEMY', ['c046', 'c305', 'c257']),
        site('site_kokura', 'Kokura', KOKURA, 'ENEMY', ['c046', 'c305', 'c258']),
        site('site_niigata', 'Niigata', NIIGATA, 'ENEMY', ['c046', 'c305', 'c259']),
        site('site_nagasaki', 'Nagasaki', NAGASAKI, 'ENEMY', ['c305', 'c295']),
        site('site_kyoto', 'Kyoto: struck off', KYOTO, 'NEUTRAL', ['c045', 'c2008']),
        site('site_tokyo', 'Tokyo: Togo\'s cables', TOKYO, 'ENEMY', ['c180', 'c186']),
        site('unit_509th', '509th Composite Group', TINIAN, 'FRIENDLY', ['c322', 'c305'], kind='UNIT'),
        dict(featureId='zone_kyushu', kind='ZONE', label='Kyushu: about 500,000', allegiance='ENEMY', confidence='PROBABLE',
             position=dict(lat=KYUSHU[0], lon=KYUSHU[1]), radiusKm=140, overlays=['ENEMY_DISPOSITIONS'], claims=['c236', 'c237']),
    ],
    gate=dict(
        prompt=('The directive has gone to General Spaatz today over General Handy\'s signature, issued with the approval of the Secretary of War and the Chief of Staff: '
                'the first special bomb as soon as the weather permits visual bombing after about the third of August, on Hiroshima, Kokura, Niigata or Nagasaki, and more as they are made ready. '
                'Secretary Stimson has left for Washington. Mr. Churchill will sign the declaration as it stands. You have written in your diary today that the target will be "a purely military one". What do you do with the order?'),
        claims=['c253', 'c305', 'c306', 'c307', 'c2002', 'c073', 'c287', 'c399', 'c384', 'c385', 'c430', 'c416', 'c423', 'c424', 'c427', 'c425', 'c2006', 'c458', 'c469', 'c909', 'c504', 'c289'],
        choices=[
            dict(choiceId='stand', isHistorical=True,
                 label='Let the order stand, and issue the declaration',
                 rationale=('Harrison expects the first bomb almost certainly before the tenth of August. You have told the Secretary of War to use it so that military objectives and soldiers and sailors are the target '
                            'and not women and children. The Interim Committee advised use as soon as possible and without warning, and the scientists saw no acceptable alternative to direct military use.'),
                 outcome=('This is what happened, though no written record shows Truman ordering it: the Truman Library says none is known, and the directive records the approval of Stimson and Marshall only. '
                          'The declaration was issued on 26 July; it warned of "prompt and utter destruction" and did not mention the bomb. On 28 July Prime Minister Suzuki told the press his government would ignore it, '
                          'which the Allies took as a rejection. Truman\'s handwritten note of 31 July released the public statement, not the bomb. In 1953 he wrote that the final decision was his and '
                          '"was not made until we were returning from Potsdam". His part is read differently: Groves later called it "noninterference"; the historians Alperovitz and Sherwin call it a real decision.'),
                 claims=['c047', 'c286', 'c140', 'c146', 'c012', 'c307', 'c074', 'c075', 'c081', 'c015', 'c030', 'c290', 'c083']),
            dict(choiceId='warn', isHistorical=False,
                 label='Hold the order until Japan has been warned of the weapon itself, or shown it',
                 rationale=('Under Secretary Bard asked for two or three days\' warning, and thought the Japanese may be searching for a way to surrender. The declaration, as Stimson first drafted it, '
                            'was written without relation to any new weapon.'),
                 outcome=('The project found no document showing that this course was put to Truman at Potsdam: it is posed here from what Bard and the Chicago scientists had argued in June. '
                          'It had been turned down before: the scientists\' panel could propose no technical demonstration likely to end the war, and the Department of Energy\'s history gives the fears that a demonstration bomb '
                          'might be a dud, that prisoners of war might be moved into the area, or that the plane might be shot down. What a warning would have done cannot be known. '
                          'Bard\'s own words were that the only way to find out was to try it out. Whether he ever put his case to Truman is disputed: Alperovitz cites evidence that he did; Bernstein notes that Bard later denied it.'),
                 claims=['c122', 'c123', 'c155', 'c146', 'c139', 'c125', 'c127', 'c148']),
            dict(choiceId='hold', isHistorical=False,
                 label='Hold the bomb while the blockade, the bombing and the Russians\' entry work, before the landing on 1 November',
                 rationale=('Stalin says the Russians will be ready in the middle of August, and the Chiefs wrote in June that their entry may well be the decisive action levering Japan into capitulation, at the time of a landing or shortly after. '
                            'Tokyo is already asking Moscow to mediate. The landing is not due until the first of November.'),
                 outcome=('The project found no document showing that anyone proposed this to Truman at Potsdam: it is posed here from the plans and cables before him. What would have followed cannot be known, and historians disagree. '
                          'The Strategic Bombing Survey gave its opinion in 1946 that "certainly prior to 31 December 1945, and in all probability prior to 1 November 1945" Japan would have surrendered even without the bombs, the Soviet entry or an invasion. '
                          'Tsuyoshi Hasegawa argues that the Soviet invasion had the more important effect on the decision to surrender; Sadao Asada and Richard Frank, as he gives them, argue that Hiroshima did. '
                          'The Soviet Union declared war on 8 August, from 9 August.'),
                 claims=['c509', 'c513', 'c476', 'c220', 'c059', 'c212', 'c181', 'c186']),
        ],
        historicalOutcome=('The order stood. On 6 August the bomb was dropped on Hiroshima and exploded at 08:15, about 600 metres over the city, by the City of Hiroshima\'s account. '
                           'The Strategic Bombing Survey says nearly all the schoolchildren were at work in the open, pulling down buildings for firebreaks; of the 8,911 children at that work, the city\'s record says, 5,618 died. '
                           'People were burned, crushed under buildings, and in the days and weeks after died of radiation sickness: the prefecture put six in ten deaths down to burns and three in ten to falling debris. '
                           'The estimates of the dead are separate and are not reconciled here: the Manhattan District gave 66,000 in 1946, the Strategic Bombing Survey 70,000 to 80,000, and the City of Hiroshima about 140,000 by the end of December 1945. '
                           'The "vital war plant ... closely surrounded by workers\' houses" was a city the Survey thought held about 245,000 people; the aiming point was the Aioi Bridge in its centre. '
                           'Tokyo first learned what the bomb was from the White House statement sixteen hours later. Japan\'s Supreme War Council did not meet until 9 August, after the Soviet Union had entered the war; the second bomb fell on Nagasaki that day, and Japan accepted the Potsdam terms on 14 August. '
                           'Whether Truman understood that Hiroshima was a city is not settled: Alex Wellerstein argues that the one decision Truman made on the targets was sparing Kyoto, and that Truman may have come to think Hiroshima a "purely military" target, a reading he himself calls "an interpretive leap".'),
        groundTruth=[
            dict(believed='The Interim Committee\'s most desirable target was "a vital war plant employing a large number of workers and closely surrounded by workers\' houses", and the directive names four cities.',
                 actual='The aiming point at Hiroshima was the Aioi Bridge in the centre of the city. The Strategic Bombing Survey thought about 245,000 people were in the city at the time of the attack, the Manhattan District about 255,000.',
                 claims=['c132', 'c305', 'c2006', 'c425']),
            dict(believed='Groves reported that the radioactive cloud at no place reached a concentration which required evacuation, and that no persons were injured outside the Government area.',
                 actual='At Hiroshima, the Survey reported from Japanese accounts, people very near the centre who escaped burns fell ill within two or three days; 95 percent of the traced survivors within 3,000 feet suffered from radiation disease.',
                 claims=['c108', 'c416', 'c417']),
            dict(believed='Togo\'s cables say mediation through Moscow does not include unconditional surrender, and Stalin speaks of the middle of August.',
                 actual='The Soviet Union declared war on 8 August, from the 9th. The Supreme War Council did not meet until 9 August, after the Soviet entry.',
                 claims=['c186', 'c059', 'c476', 'c469']),
            dict(believed='Marshall gave the President no casualty estimate in numbers for Kyushu, only that the first thirty days should not exceed the price of Luzon.',
                 actual='MacEachin reports that the Joint War Plans Committee\'s draft of 15 June gave, as an "educated guess", 132,500 to 220,000 casualties, and that the Joint Planning Staff\'s revision deleted the table; nothing shows Truman saw it. In 1953 Truman wrote that Marshall put the minimum at a quarter of a million; MacEachin says the phrase "as much as a million" was added by his staff.',
                 claims=['c215', 'c225', 'c2005', 'c234']),
            dict(believed='The draft declaration sent to Churchill on 24 July has no sentence on the dynasty, and Truman said he would take care of reassuring the Japanese.',
                 actual='Japan offered on 10 August to accept the Potsdam terms on the understanding that they did not prejudice the Emperor\'s prerogatives as a sovereign ruler. Byrnes replied on 11 August that the Emperor\'s authority would be subject to the Supreme Commander.',
                 claims=['c2001', 'c070', 'c501', 'c502']),
        ],
        map=dict(
            map=(31.0, 133.0, 2.2, 'NONE', HYPO_HIROSHIMA[0], HYPO_HIROSHIMA[1], 'Hiroshima, 6 August'),
            corrections=[
                dict(featureId='site_hiroshima', verdict='AS_PLOTTED',
                     note=('The Target Committee had written in May of "adjacent hills which are likely to produce a focussing effect"; the 1946 surveys found the city almost entirely flat, on the delta of the Ota, with a single hill in the east. '
                           'The castle grounds held the Chugoku District\'s command bunkers; the Second General Army had its headquarters at Futabanosato.'),
                     claims=['c257', 'c393', 'c390', 'c900']),
                dict(featureId='site_nagasaki', verdict='AS_PLOTTED',
                     note='The second bomb exploded over Nagasaki at 11:02 on 9 August (the city). The Manhattan District gave 39,000 dead there in 1946.',
                     claims=['c909', 'c423']),
                dict(featureId='site_kokura', verdict='AS_PLOTTED',
                     note='First choice for the second bomb. Sweeney said in 1962 that weather over Kokura kept the crew from releasing it, and that they went on to Nagasaki.',
                     claims=['c303', 'c833']),
            ],
            unplotted=[
                dict(featureId='gt_hypo_hiroshima', kind='SITE', label='Hiroshima: 08:15, 6 August', allegiance='NEUTRAL', confidence='CONFIRMED',
                     position=dict(lat=HYPO_HIROSHIMA[0], lon=HYPO_HIROSHIMA[1]), overlays=[],
                     note='The point under the burst, as the Peace Memorial Museum gives it, by the Shima Hospital, where all of about 80 people inside died.',
                     claims=['c897', 'c899', 'c399']),
                dict(featureId='gt_hypo_nagasaki', kind='SITE', label='Nagasaki: 11:02, 9 August', allegiance='NEUTRAL', confidence='CONFIRMED',
                     position=dict(lat=HYPO_NAGASAKI[0], lon=HYPO_NAGASAKI[1]), overlays=[],
                     note='The bomb burst about 500 metres over what is now the hypocenter park (the city).',
                     claims=['c909']),
            ])),
    editorialNote=('Every report is reconstructed. What Stimson, Marshall and Byrnes said to Truman about using the bomb on 24 or 25 July is not recorded: each speaks only from his own documented papers of those days, '
                   'Stimson\'s diary and cables as the Foreign Relations volumes print them, the minutes of 18 June and the Combined Chiefs\' meeting of 24 July, and the State Department\'s files. '
                   'Stimson left Babelsberg on 25 July, so his reports are set the day before. That Marshall could not answer directly whether the Russians were needed is Stimson\'s description in his diary of 23 July, which Foreign Relations prints; that Marshall thought them no longer needed is Stimson\'s inference and is not used. '
                   'The fourth seat holds two documents, both memoranda addressed to the Secretary of War, read by one voice, a staging choice: Groves\'s report of 18 July, '
                   'and Bard\'s memorandum of 27 June, which went to Stimson, not the President; Bard had left office on 30 June. '
                   'The cables from Tokyo are quoted from the State Department\'s later translation of the Japanese files, not from the Army\'s intercept summaries of the time, and which of them reached whom is not shown. '
                   'No record shows Truman approving the directive. Of the three courses at the end only the first is what happened; the project found no document showing either of the others put to him at Potsdam, and poses them from what Bard and the Chicago scientists, and the plans and cables, had set out. '
                   'The planners\' casualty table, which the Joint Planning Staff deleted, Truman\'s later figures and the Target Committee\'s description of Hiroshima appear only after the order, because nothing shows they reached this room. '
                   'All voices are general American English except Byrnes\'s, cast as Southern; the voice does not attempt his Charleston speech. '
                   'The chart is Natural Earth\'s modern coast and rivers; Potsdam and New Mexico lie off it, Kokura is today part of Kitakyushu, and the skin, drawn for a plotting room, stands in here. '
                   'Before the order the archival images are the directive of 25 July (its copy bears later declassification stamps), photographs of Potsdam and of the Trinity tower and shot, and the April mosaic of Hiroshima as the Strategic Bombing Survey printed it, from the National Archives and the Truman Library; '
                   'the papers on the table are set out from the documents in their own words. What was made after 25 July is kept for the telling after the order.'),
)
