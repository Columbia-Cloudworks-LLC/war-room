# Spec for wannsee_1942__interior. Build: python3 research/wannsee_1942__common/build.py wannsee_1942__interior
# One "advisor": the minutes, read aloud. Each node names in `records` the man whose words the passage sets down.
# Transcripts are the project's own close rendering of the protocol's indirect speech, from the German
# (de.wikisource transcription) checked against the memorial's 2020 translation and the Nuremberg translation.

VILLA = (52.4329212, 13.1656018)

def row(fid, label, lat, lon, claim):
    return dict(featureId=fid, kind='SITE', label=label, allegiance='NEUTRAL', confidence='CONFIRMED',
                position=dict(lat=lat, lon=lon), overlays=['STATISTICS'], claims=[claim])

# The protocol's table, one plot a row. Each figure is set down inside the territory it is given for;
# where exactly is the project's placement, not a fact.
TABLE = [
    row('t_altreich', 'Altreich: 131,800', 51.3, 10.4, 'c119'),
    row('t_ostmark', 'Ostmark: 43,700', 47.7, 14.8, 'c120'),
    row('t_ostgebiete', 'Eastern territories: 420,000', 52.6, 17.6, 'c121'),
    row('t_gg', 'General Government: 2,284,000', 50.9, 21.2, 'c122'),
    row('t_bialystok', 'Bialystok: 400,000', 53.13, 23.15, 'c123'),
    row('t_protectorate', 'Protectorate: 74,200', 49.6, 15.6, 'c124'),
    row('t_estonia', 'Estonia: "free of Jews"', 58.8, 25.6, 'c125'),
    row('t_latvia', 'Latvia: 3,500', 57.0, 25.6, 'c126'),
    row('t_lithuania', 'Lithuania: 34,000', 55.4, 23.9, 'c127'),
    row('t_belgium', 'Belgium: 43,000', 50.6, 4.7, 'c128'),
    row('t_denmark', 'Denmark: 5,600', 56.1, 9.4, 'c129'),
    row('t_france_occ', 'France, occupied: 165,000', 48.2, 0.6, 'c130'),
    row('t_france_unocc', 'France, unoccupied: 700,000', 44.6, 2.6, 'c131'),
    row('t_greece', 'Greece: 69,600', 39.4, 22.0, 'c132'),
    row('t_netherlands', 'Netherlands: 160,800', 52.4, 5.7, 'c133'),
    row('t_norway', 'Norway: 1,300', 60.8, 9.2, 'c134'),
    row('t_bulgaria', 'Bulgaria: 48,000', 42.7, 25.3, 'c135'),
    row('t_england', 'England: 330,000', 52.6, -1.6, 'c136'),
    row('t_finland', 'Finland: 2,300', 61.4, 25.4, 'c137'),
    row('t_ireland', 'Ireland: 4,000', 53.2, -8.0, 'c138'),
    row('t_italy', 'Italy with Sardinia: 58,000', 42.9, 12.4, 'c139'),
    row('t_albania', 'Albania: 200', 41.1, 20.0, 'c140'),
    row('t_croatia', 'Croatia: 40,000', 45.3, 16.4, 'c141'),
    row('t_portugal', 'Portugal: 3,000', 39.7, -8.1, 'c142'),
    row('t_romania', 'Romania with Bessarabia: 342,000', 45.8, 25.2, 'c143'),
    row('t_sweden', 'Sweden: 8,000', 59.6, 15.4, 'c144'),
    row('t_switzerland', 'Switzerland: 18,000', 46.8, 8.2, 'c145'),
    row('t_serbia', 'Serbia: 10,000', 43.9, 20.9, 'c146'),
    row('t_slovakia', 'Slovakia: 88,000', 48.7, 19.6, 'c147'),
    row('t_spain', 'Spain: 6,000', 40.3, -3.8, 'c148'),
    row('t_turkey', 'Turkey, European part: 55,500', 41.3, 27.4, 'c149'),
    row('t_hungary', 'Hungary: 742,800', 47.1, 19.5, 'c150'),
    row('t_ussr', 'USSR: 5,000,000', 55.6, 40.5, 'c151'),
    row('t_ukraine', 'Ukraine: 2,994,684', 49.4, 31.6, 'c152'),
    row('t_belorussia', 'White Russia without Bialystok: 446,484', 53.7, 28.6, 'c153'),
]

HEYDRICH = dict(rank='SS-Obergruppenführer', name='Reinhard Heydrich', post='Chief of the Security Police and the SD', claims=['c065', 'c085'])

SPEC = dict(
    factionName='Reich Ministry of the Interior (State Secretary Stuckart, at the conference table)',
    commanderTitle='State Secretary in the Reich Ministry of the Interior',
    setting=dict(location='Am Grossen Wannsee 56-58, Berlin', localTime='12:00', dateLabel='20 January 1942'),
    theaterId='OCCUPIED_EUROPE',
    accentPool=['en-GB'],
    notice=('This scenario is the planning of genocide. On 20 January 1942 fifteen men from ministries, the SS and the Nazi Party met in this house. '
            'The memorial in the house today writes that Heydrich called them to involve their offices in the preparations for the murder of the Jews of Europe, '
            'and that the meeting gave the coordination needed to extend the genocide to almost the whole of Europe. You sit in the chair of one of them and hear the meeting as its own minutes '
            'record it, in the minutes\' language, which its drafter later said he had turned into official terms. Where the minutes say "evacuation", "final solution" and "treated accordingly", they mean deportation and murder. Every course open '
            'at the end is complicity; none is offered as a right answer. What the words meant, and what followed, is shown after the order.'),
    advisors=[dict(role='INTEL', rank='', name='The minutes', post='Protocol of the meeting, the sixteenth of thirty copies', age=45, document=True,
                   claims=['c022', 'c001'])],
    nodes=[
        dict(nodeId='n_mandate', role='INTEL', title='Heydrich opens: the commission and what has been done',
             summary='The minutes record Heydrich announcing that Göring has put him in charge of preparing the "final solution", and that "evacuation to the East" has replaced emigration.',
             records=HEYDRICH,
             transcript=[
                 'The minutes open with the meeting on the final solution of the Jewish question, held on the twentieth of January 1942 at Am Grossen Wannsee, Berlin.',
                 'They record that Heydrich, Chief of the Security Police and the SD, opened by announcing that the Reich Marshal had put him in charge of preparations for the final solution of the Jewish question in Europe.',
                 'The meeting, he said, had been called to clarify fundamental questions.',
                 'The minutes then give his survey of what had been done so far: by the thirty-first of October 1941 around 537,000 Jews had been brought to emigrate.',
                 'The Reichsführer SS has since forbidden emigration, they record, in view of the dangers of emigration in wartime and of the possibilities in the East.',
                 'In its place, with the Führer\'s prior approval, has come what the minutes call the evacuation of the Jews to the East.',
                 'These operations are called provisional, but the minutes say that practical experience is already being gathered in them, of great importance for the coming final solution.',
             ],
             map=(51.0, 14.5, 1.5, 'NONE', VILLA[0], VILLA[1], 'Am Grossen Wannsee'),
             anchors=[('the coming final solution', 'n_table'), ('evacuation of the Jews to the East', 'n_method'), ('fundamental questions', 'n_mixed')],
             claims=['c001', 'c015', 'c065', 'c160', 'c165', 'c166', 'c327', 'c339']),
        dict(nodeId='n_table', role='INTEL', parentId='n_mandate', title='The table: eleven million, country by country',
             summary='The minutes list the Jews of Europe by country in two lettered groups, including countries Germany does not control, and total them at over eleven million.',
             records=HEYDRICH,
             transcript=[
                 'The minutes record that roughly eleven million Jews will be taken into consideration in the final solution, and set them out country by country.',
                 'The list is in two parts, lettered A and B, which the minutes do not explain.',
                 'Under A stand the Altreich with 131,800, the General Government with 2,284,000, and occupied France with 165,000.',
                 'Estonia is entered with no figure, only the words: free of Jews.',
                 'Latvia is entered at 3,500.',
                 'Under B stand England with 330,000, Ireland with 4,000, Sweden with 8,000 and the Soviet Union with five million.',
                 'The total is given as over eleven million.',
                 'The minutes add that the figures for foreign countries count only Jews by religion, since definitions on racial lines are in part still lacking there.',
                 'They record that handling the matter will meet certain difficulties in individual countries, particularly in Hungary and Romania.',
             ],
             map=(50.0, 16.0, 1.0, 'STATISTICS', 50.9, 21.2, 'General Government'),
             anchors=[('certain difficulties', 'n_luther'), ('the General Government', 'n_buehler')],
             claims=['c155', 'c156', 'c119', 'c122', 'c130', 'c125', 'c126', 'c136', 'c138', 'c144', 'c151', 'c154', 'c157', 'c158']),
        dict(nodeId='n_method', role='INTEL', parentId='n_mandate', title='"Evacuation": labour columns, and the remnant',
             summary='The minutes describe labour columns in the East, "natural reduction", a remnant to be "treated accordingly", and Europe combed from west to east.',
             records=HEYDRICH,
             transcript=[
                 'The minutes record that in the course of the final solution, under appropriate supervision, the Jews are to be put to work in the East.',
                 'Those able to work are to be led there in large labour columns, the sexes separated, building roads.',
                 'A large part, the minutes say, will undoubtedly fall away through natural reduction.',
                 'Whatever remnant finally remains, being the most resistant part, will have to be, in the minutes\' words, treated accordingly, because if released it would be the germ cell of a new Jewish revival.',
                 'Europe is to be combed through from west to east, the Reich and the Protectorate of Bohemia and Moravia first.',
                 'The evacuated Jews are to be taken group by group to what the minutes call transit ghettos, and from there further east.',
                 'Jews over sixty-five are not to be evacuated but sent to an old-age ghetto, for which Theresienstadt is earmarked.',
                 'The start of each larger operation, the minutes say, will depend largely on military developments.',
             ],
             map=(51.0, 17.0, 1.5, 'NONE', 50.5107, 14.1497, 'Theresienstadt'),
             anchors=[('able to work', 'n_neumann'), ('further east', 'n_buehler')],
             claims=['c324', 'c325', 'c326', 'c218', 'c219', 'c220', 'c334', 'c328']),
        dict(nodeId='n_luther', role='INTEL', parentId='n_table', title='The Foreign Office: which countries will give difficulty',
             summary='The minutes record Under Secretary Luther advising that the Nordic states be deferred, and what is said of Slovakia, Croatia and Hungary.',
             records=dict(rank='Under Secretary of State', name='Martin Luther', post='Foreign Office', claims=['c058', 'c088']),
             transcript=[
                 'Of the countries Germany occupies or influences, the minutes say that in Slovakia and Croatia the matter is no longer very difficult, the essential questions there being already settled.',
                 'For Hungary they say it will soon be necessary to impose an adviser for Jewish questions on the Hungarian government.',
                 'The minutes then record that Under Secretary of State Luther, of the Foreign Office, said that thorough treatment of the problem would cause difficulties in some countries, such as the Nordic states.',
                 'He advised deferring those countries for the time being.',
                 'In view of the small numbers of Jews involved there, the minutes go on, the deferral is no substantial limitation.',
             ],
             map=(55.0, 13.0, 1.3, 'STATISTICS', 60.8, 9.2, 'Norway'),
             anchors=[],
             claims=['c329', 'c330', 'c332', 'c066', 'c067', 'c058']),
        dict(nodeId='n_neumann', role='INTEL', parentId='n_method', title='The Four Year Plan: Jews in war industries',
             summary='The minutes record State Secretary Neumann asking that Jews in war industries not be taken until replaced, and Heydrich\'s reply.',
             records=dict(rank='State Secretary', name='Erich Neumann', post='Office of the Plenipotentiary for the Four Year Plan', claims=['c055', 'c090']),
             transcript=[
                 'The minutes record that State Secretary Neumann, of the Office of the Four Year Plan, stated that Jews working in industries vital to the war could not be evacuated as long as no replacements were available.',
                 'They record Heydrich\'s reply: under the rules he had approved for the evacuations now under way, these Jews would not be evacuated in any case.',
             ],
             map=(51.3, 11.5, 2.0, 'NONE', VILLA[0], VILLA[1], 'Am Grossen Wannsee'),
             anchors=[],
             claims=['c070', 'c071', 'c055']),
        dict(nodeId='n_buehler', role='INTEL', parentId='n_table', title='The General Government: begin here',
             summary='The minutes record State Secretary Bühler saying the General Government would welcome a start there, and asking only for speed.',
             records=dict(rank='State Secretary Dr', name='Josef Bühler', post='Office of the Governor General, Kraków', claims=['c057', 'c091', 'c207']),
             transcript=[
                 'The minutes record that State Secretary Dr Bühler stated that the General Government would welcome it if the final solution were begun there.',
                 'The transport problem, he said, played no overriding part there, and questions of labour supply would not hinder the operation.',
                 'Jews must be removed from the General Government as quickly as possible, the minutes have him say, and they give his reasons: that there the Jew was an eminent danger as a carrier of epidemics, and disrupted the economy by constant illicit trading.',
                 'Of the roughly two and a half million Jews concerned, he is recorded as saying, the majority were unfit for work.',
                 'The matter lay with the Chief of the Security Police and the SD, he said, and the authorities of the General Government would support his work.',
                 'He had one request: that the Jewish question in this territory be solved as quickly as possible.',
                 'In conclusion, the minutes say, the various kinds of possible solution were discussed.',
                 'Here they record that Gauleiter Dr Meyer and Dr Bühler both held that certain preparatory work should begin at once in the territories concerned, without alarming the population.',
             ],
             map=(51.0, 21.0, 2.4, 'STATISTICS', 50.0544, 19.9360, 'Kraków'),
             anchors=[],
             claims=['c072', 'c073', 'c074', 'c075', 'c333', 'c057', 'c053']),
        dict(nodeId='n_mixed', role='INTEL', parentId='n_mandate', title='Section four: people of mixed descent and mixed marriages',
             summary='The minutes record Heydrich\'s rules: first-degree "Mischlinge" treated as Jews with exceptions, the exempted sterilised, marriages between Jews and people of German blood decided case by case.',
             records=HEYDRICH,
             transcript=[
                 'The minutes record that for carrying out the final solution the Nuremberg Laws should form the basis to a certain extent, and that settling mixed marriages and people of mixed descent is a precondition for clearing the matter up completely.',
                 'With reference to a letter from the Head of the Reich Chancellery, the minutes say, Heydrich discussed what follows, for the moment theoretically.',
                 'People of mixed descent of the first degree are to be treated as Jews in the final solution of the Jewish question.',
                 'Excepted are those married to a person of German blood where there are children of the marriage, and those already granted exemptions by the highest authorities of Party and state, each case to be reviewed.',
                 'Anyone exempted from evacuation is to be sterilised, to prevent any offspring: the minutes call this voluntary, and the condition for remaining in the Reich.',
                 'People of mixed descent of the second degree are to be treated in principle as of German blood, with exceptions.',
                 'For a marriage between a full Jew and a person of German blood it is to be decided case by case whether the Jewish spouse is evacuated or sent to an old-age ghetto.',
                 'Where a person of mixed descent of the first degree is married to another, or to a Jew, all of them, children included, are to be treated as Jews, and evacuated or sent to an old-age ghetto.',
             ],
             map=(51.6, 12.5, 2.0, 'NONE', VILLA[0], VILLA[1], 'Am Grossen Wannsee'),
             anchors=[('sterilised', 'n_hofmann')],
             claims=['c027', 'c028', 'c029', 'c030', 'c395', 'c031', 'c032', 'c033', 'c034']),
        dict(nodeId='n_hofmann', role='INTEL', parentId='n_mixed', title='The Race and Settlement Main Office: sterilisation',
             summary='The minutes record SS-Gruppenführer Hofmann holding that sterilisation must be widely used. The next name they give is the State Secretary of the Interior.',
             records=dict(rank='SS-Gruppenführer', name='Otto Hofmann', post='Race and Settlement Main Office', claims=['c061', 'c089']),
             transcript=[
                 'The minutes record that Gruppenführer Hofmann, of the Race and Settlement Main Office, held that extensive use must be made of sterilisation.',
                 'A person of mixed descent given the choice between evacuation and sterilisation, he is recorded as saying, would prefer sterilisation.',
                 'The next speaker the minutes name is the State Secretary of the Interior.',
             ],
             map=(51.6, 12.5, 2.0, 'NONE', VILLA[0], VILLA[1], 'Am Grossen Wannsee'),
             anchors=[],
             claims=['c035', 'c061', 'c036']),
    ],
    features=[
        dict(featureId='site_villa', kind='SITE', label='Am Grossen Wannsee 56-58', allegiance='FRIENDLY', confidence='CONFIRMED',
             position=dict(lat=VILLA[0], lon=VILLA[1]), overlays=[], claims=['c201', 'c202']),
        dict(featureId='site_theresienstadt', kind='SITE', label='Theresienstadt: "old-age ghetto"', allegiance='NEUTRAL', confidence='PROBABLE',
             position=dict(lat=50.5107, lon=14.1497), overlays=[], claims=['c220', 'c334', 'c221']),
        dict(featureId='site_krakow', kind='SITE', label='Kraków', allegiance='FRIENDLY', confidence='CONFIRMED',
             position=dict(lat=50.0544, lon=19.9360), overlays=[], claims=['c207', 'c057']),
        dict(featureId='site_riga', kind='SITE', label='Riga (Ostland)', allegiance='FRIENDLY', confidence='CONFIRMED',
             position=dict(lat=56.9494, lon=24.1052), overlays=[], claims=['c215', 'c216']),
    ] + TABLE,
    gate=dict(
        prompt=('Section four is before the meeting: people of mixed descent of the first degree are to be treated as Jews, with exceptions, and '
                'those exempted sterilised. Your ministry drew up the Nuremberg race laws on which, the minutes say, all this rests to a certain extent. The minutes name you next. What does the Interior Ministry say?'),
        claims=['c002', 'c005', 'c016', 'c017', 'c256', 'c253', 'c254', 'c082', 'c245', 'c394', 'c041', 'c049', 'c027', 'c393', 'c379', 'c378'],
        choices=[
            dict(choiceId='sterilise', isHistorical=True,
                 label='Call section four, in this form, endless administrative work, and propose forced sterilisation',
                 rationale=('Case-by-case rulings on every person of mixed descent and every mixed marriage would mean endless administrative work. '
                            'Gruppenführer Hofmann has just argued for wide use of sterilisation.'),
                 outcome=('This is what the minutes record of Stuckart: that carrying out the solutions just discussed would be endless administrative work, and that he '
                          'proposed forced sterilisation. The question was not settled in the room. On 6 March 1942 his representative told a follow-up conference that the '
                          'proposal was meant for people of mixed descent of the first degree only. A Foreign Office official noted the next day that sterilising roughly 70,000 people was held to be particularly difficult, '
                          'at 700,000 hospital days, and that it was suggested instead to gather them in one city and put sterilisation off until after the war. The minutes of a second conference on 27 October 1942 record agreement that all of them able to have children be sterilised '
                          '"on a voluntary basis" as the condition of remaining in the Reich: each was to be given the choice of deportation or sterilisation, with deportation to be depicted as the more severe. His desk officer Lösener wrote in 1950 that in September 1942 Stuckart told him the '
                          'sterilisation compromise was only apparent, since for technical reasons it could not be spoken of until after the war. The tribunal that tried Stuckart said it could not tell whether the '
                          'proposal was seriously meant or a delaying device, and gave him the benefit of the doubt, adding that no one would propose sterilisation as a mitigation unless convinced that '
                          'deportation meant death. It found him guilty.'),
                 claims=['c036', 'c037', 'c035', 'c041', 'c232', 'c362', 'c367', 'c368', 'c237', 'c243', 'c378', 'c245']),
            dict(choiceId='accept', isHistorical=False,
                 label='Accept section four as Heydrich has tabled it',
                 rationale=('Heydrich holds the Reich Marshal\'s commission and has taken the lead on the whole question. He refers to a letter from the Head of the '
                            'Reich Chancellery, and the minutes say he is discussing it, for the moment, theoretically.'),
                 outcome=('No record shows that Stuckart weighed this: the project poses it. What would have followed cannot be known. What the minutes say is that '
                          'people of mixed descent of the first degree "will be treated as Jews" in the final solution, and for Jews that meant deportation and murder: the USHMM states that nearly 2.7 million Jews were killed in the five killing centres alone. The Bundesarchiv gives the official count of such people in the census of '
                          'May 1939 as 52,005; a letter Lösener drafted for Stuckart in 1942, as Lösener printed it, speaks of about 64,000 in the Reich.'),
                 claims=['c029', 'c198', 'c186', 'c015', 'c028', 'c263', 'c299']),
            dict(choiceId='reserve', isHistorical=False,
                 label='Reserve the ministry\'s position: hold to the Nuremberg definitions and send the question to the legal officials',
                 rationale=('The minutes themselves say the Nuremberg Laws should form the basis to a certain extent, and that Heydrich is discussing it, for the moment, theoretically. '
                            'The definitions are your ministry\'s work.'),
                 outcome=('No record shows that Stuckart weighed this either: the project poses it. In the event the question was not settled in the room. The historian Kurt Pätzold writes that the '
                          'participants were not empowered to decide it and that the debate was to continue among the officials; follow-up conferences met on 6 March and 27 October 1942. '
                          'Lösener, who left the ministry in March 1943, wrote in 1950 that people of mixed descent of the first degree and Jews in mixed marriages were to the last essentially spared "the fate of the Jews", which was deportation and murder; '
                          'he added that he could report nothing of the last developments from his own knowledge.'),
                 claims=['c263', 'c027', 'c028', 'c041', 'c200', 'c250', 'c049']),
        ],
        historicalOutcome=('The House of the Wannsee Conference gives the meeting as about ninety minutes long, and says it would be wrong to say the murder of Europe\'s Jews was decided here: the state secretaries '
                           'were putting into effect what had been decided above them. The minutes are not a transcript. At his trial in 1961, as the USHMM reports it, Eichmann said that a secretary took notes in shorthand, which he '
                           'revised into more "official language"; asked by a judge in July 1961 what had been spoken of, he said that the various possibilities of killing were discussed. Ten days after the meeting Stuckart was made an '
                           'SS-Gruppenführer. In April 1949 a United States military tribunal found him guilty and sentenced him to three years, ten months and twenty days, the time he had already served.'),
        groundTruth=[
            dict(believed='The minutes speak of "evacuation of the Jews to the East", labour columns building roads, "natural reduction", and a remnant to be "treated accordingly".',
                 actual='Eichmann testified in 1961 that at the meeting "the various possibilities of killing were discussed". The USHMM states that the Germans killed nearly 2.7 million Jews in the five killing centres set up between December 1941 and July 1942.',
                 claims=['c166', 'c324', 'c325', 'c326', 'c253', 'c263']),
            dict(believed='The table enters Estonia as "free of Jews" and Latvia at 3,500, without a word on why.',
                 actual='The USHMM states that at least 25,000 Jews of the Riga ghetto had been shot at Rumbula on 30 November and 8 to 9 December 1941. Rudolf Lange, who sat at the table, commanded the Security Police in Latvia from that December.',
                 claims=['c125', 'c126', 'c258']),
            dict(believed='The minutes call the deportations so far "provisional options" in which practical experience is being gathered.',
                 actual='The USHMM gives around 42,000 Jews deported from the Greater German Reich between October and December 1941, virtually all to ghettos in Łódź, Minsk, Kaunas and Riga. Separately, at Chełmno, the first transport, Jews from nearby Koło, had been murdered by gas on 8 December 1941, six weeks before the meeting.',
                 claims=['c327', 'c192', 'c281']),
            dict(believed='The table counts over eleven million Jews, England, Ireland, Sweden and Turkey among them.',
                 actual='The USHMM notes that the estimate took in Jews living in countries outside German control, such as Ireland, Sweden, Turkey and Great Britain.',
                 claims=['c154', 'c136', 'c138', 'c144', 'c262']),
            dict(believed='Bühler is recorded as saying that in the General Government the transport problem played no overriding part and that most of the two and a half million Jews there were unfit for work.',
                 actual='The USHMM states that killing on a mass scale began at Bełżec on 17 March 1942, with Jews deported from Lublin and Lvov, and that Operation Reinhard murdered approximately 1.7 million Jews, counting the related mass shootings.',
                 claims=['c072', 'c073', 'c284', 'c299']),
            dict(believed='The minutes have the State Secretary of the Interior hear all this at the table in the language of evacuation.',
                 actual='The tribunal that tried him summarised the sworn account of his desk officer Lösener: on 21 December 1941 Lösener reported to Stuckart the fate of the German Jews deported to Riga (in Lösener\'s memoir of 1950, their mass murder, as an eyewitness had described it), and Stuckart answered, "do you not know that all this takes place by the highest order?" The tribunal held that account substantially true, and Stuckart\'s own counsel conceded that Lösener had told him of executions of Jews near Riga. The judgment found that Stuckart was fully aware of the fate that awaited Jews deported to the East, and calls the conference the place "where the program of deportation and extermination was made clearly apparent".',
                 claims=['c036', 'c370', 'c371', 'c372', 'c373', 'c244', 'c379', 'c171']),
            dict(believed='The minutes read as the record of a meeting: thirty copies, stamped Secret Reich Matter.',
                 actual='One copy is known to survive, the sixteenth, which the USHMM says belonged to Martin Luther of the Foreign Office. After the war the surviving participants claimed, the historians Jasch and Kreutzmüller write, unanimously and apparently in collusion, that Heydrich had not mentioned extermination.',
                 claims=['c022', 'c023', 'c248']),
        ],
        map=dict(
            map=(52.5, 21.0, 1.7, 'NONE', 52.1548, 18.7247, 'Chełmno'),
            corrections=[
                dict(featureId='t_latvia', verdict='AS_PLOTTED', note='The figure follows the shooting of at least 25,000 Jews of the Riga ghetto at Rumbula on 30 November and 8 to 9 December 1941 (USHMM).', claims=['c258']),
                dict(featureId='t_gg', verdict='AS_PLOTTED', note='The USHMM says approximately two million Jews lived in the General Government when Operation Reinhard was planned.', claims=['c261']),
                dict(featureId='t_denmark', verdict='AS_PLOTTED', note='The USHMM gives about 7,500 Jews living in Denmark, of whom 470 were deported, to Theresienstadt.', claims=['c259']),
                dict(featureId='t_hungary', verdict='AS_PLOTTED', note='Nearly 440,000 Jews were deported from Hungary between May and July 1944, most to Auschwitz-Birkenau (USHMM).', claims=['c260']),
                dict(featureId='site_theresienstadt', verdict='AS_PLOTTED', note='About 140,000 Jews passed through the ghetto; about 88,000 were deported on from it, of whom 3,500 survived (USHMM).', claims=['c321']),
            ],
            unplotted=[
                dict(featureId='gt_chelmno', kind='SITE', label='Chełmno: killing by gas since 8 December 1941', allegiance='NEUTRAL', confidence='CONFIRMED',
                     position=dict(lat=52.1548, lon=18.7247), overlays=[], note='The first transport, about 700 Jews from Koło, arrived on 7 December 1941 and was murdered the next day (USHMM). The minutes do not name the place.', claims=['c281']),
                dict(featureId='gt_rumbula', kind='SITE', label='Rumbula: at least 25,000 shot', allegiance='NEUTRAL', confidence='CONFIRMED',
                     position=dict(lat=56.8855, lon=24.2458), overlays=[], note='Jews of the Riga ghetto, shot on 30 November and 8 to 9 December 1941 (USHMM).', claims=['c258']),
                dict(featureId='gt_lodz', kind='SITE', label='Łódź ghetto: 20,000 deported here from the Reich', allegiance='NEUTRAL', confidence='CONFIRMED',
                     position=dict(lat=51.7728, lon=19.4785), overlays=[], note='Between 15 October and 4 November 1941 (USHMM).', claims=['c193', 'c192', 'c226']),
                dict(featureId='gt_minsk', kind='SITE', label='Minsk: deportations from the Reich since November 1941', allegiance='NEUTRAL', confidence='CONFIRMED',
                     position=dict(lat=53.9025, lon=27.5618), overlays=[], note='One of four destinations of the roughly 42,000 Jews deported from the Greater German Reich between October and December 1941 (USHMM).', claims=['c192', 'c223']),
                dict(featureId='gt_kaunas', kind='SITE', label='Kaunas: deportations from the Reich, 1941', allegiance='NEUTRAL', confidence='CONFIRMED',
                     position=dict(lat=54.8982, lon=23.9045), overlays=[], note='One of four destinations of the roughly 42,000 Jews deported from the Greater German Reich between October and December 1941 (USHMM).', claims=['c192', 'c224']),
            ])),
    editorialNote=('The reports are not reconstructed speech. Each is the protocol of the meeting, rendered closely into English by the project from the German '
                   '(the transcription on German Wikisource), checked against the House of the Wannsee Conference\'s translation of 2020 and the Nuremberg translation, and kept in '
                   'the protocol\'s own indirect speech and its own terms: "evacuation", "final solution", "treated accordingly". Those terms are the document\'s, quoted, and are not the project\'s description of what was done. '
                   'The protocol is not a transcript; one voice reads it, and that voice is staging. Each report is headed by the man the passage records; where a sentence names no speaker the report says "the minutes say". '
                   'The fiction that you hear the minutes at the table is the project\'s: they were drawn up afterwards and sent out weeks later. The protocol gives no hour; 12:00 is the hour in Heydrich\'s invitation of 8 January 1942. '
                   'Of the three courses at the end only the first is recorded. Nothing shows that accepting section four, or reserving the ministry\'s position, was weighed; the project poses them and says so. '
                   'The sentence about dissolving mixed marriages by law names no speaker in the protocol and is not given to Stuckart here. '
                   'On the chart each of the table\'s figures is set inside the territory it is given for; the exact spot is the project\'s. The coastline and the base map are today\'s, and no borders of 1942 are drawn. '
                   'Lösener\'s account of his talk with Stuckart in December 1941 is given after the order, as the tribunal summarised his sworn statement; the tribunal noted that under cross-examination he testified inconsistently with it, and held it substantially true. '
                   'Eichmann\'s words of 1961 are given as the USHMM and the memorial\'s historian Wolf Kaiser quote them: the trial transcript itself could not be read online by the project. '
                   'The minutes\' voice is read by one English voice of a set age; that is a staging convention, not a person.'),
)
