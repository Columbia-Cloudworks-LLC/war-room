"""Spec for stalingrad_surrender_1943__german: Paulus at Gumrak, 8 January 1943, with the Soviet ultimatum.

Build: python3 research/stalingrad_1942__common/build.py stalingrad_surrender_1943__german [--draft]
Every element lists the dossier claims it rests on. Places: research/stalingrad_surrender_1943__german/gazetteer.md.
The moment is 8 January 1943 as Adam tells it (he gives no hour): the terms have reached Paulus, Hube has
reported, Paulus has asked the Army High Command for a decision, and the corps commanders are
gathering in the next room. The Army High Command's answer is not yet in.
"""
GUMRAK_HQ = dict(lat=48.779517, lon=44.377752)       # Gumrak railway station, node/9325339761
PITOMNIK = dict(lat=48.734157, lon=44.2085)          # urochishche Pitomnik, node/2981308272
KONNY = dict(lat=48.853796, lon=44.345184)           # Konny siding, node/1600252179
KOTLUBAN_STN = dict(lat=48.947864, lon=44.22079)     # Kotluban station, node/10621063378
MARINOVKA = dict(lat=48.692368, lon=43.832142)       # node/287000073
KARPOVKA = dict(lat=48.702431, lon=43.977371)        # node/356772558
DMITRIEVKA = dict(lat=48.772559, lon=43.916251)      # node/1468621050
KALACH = dict(lat=48.681876, lon=43.538)             # node/286982957
MOROZOVSK = dict(lat=48.3524, lon=41.8288)           # node/356772687 (off the chart)
KARPOVSKAYA = dict(lat=48.681258, lon=44.055734)     # Karpovskaya station, node/2155904028
NOSE = dict(lat=48.722, lon=43.905)                  # centre of the three strongpoints

SPEC = dict(
  factionName='German 6th Army (Paulus, at Gumrak inside the Stalingrad pocket)',
  commanderTitle='Commander-in-Chief, 6th Army',
  setting=dict(location='6th Army command post near Gumrak station, inside the Stalingrad pocket',
               localTime="After General Hube's return, as the corps commanders gather",
               dateLabel='8 January 1943'),
  theaterId='STALINGRAD', accentPool=['en-DE'],
  advisors=[
    dict(role='OPS', rank='Generalmajor', name='Arthur Schmidt', post='Chief of the General Staff, 6th Army', age=47,
         claims=['c285', 'c302', 'c286', 'c042']),
    dict(role='INTEL', rank='General der Panzertruppe', name='Hans-Valentin Hube', post='Commanding General, XIV Panzer Corps, just back from the Führer', age=52,
         claims=['c317', 'c318', 'c320']),
    dict(role='LOGISTICS', rank='Oberst', name='Wilhelm Adam', post='First Adjutant, 6th Army', age=49,
         claims=['c288', 'c331']),
  ],
  nodes=[
    dict(nodeId='ops_terms', role='OPS', title='The Soviet terms: an answer by 10:00 tomorrow',
      summary="The envoys' paper, signed by Voronov and Rokossovsky: cease resistance and hand over the army in good order; life, food, medical care and a return home after the war are guaranteed. The answer is wanted in writing by 10:00 Moscow time on 9 January, on the road from Konny siding.",
      transcript=[
        'Herr Generaloberst, this is the paper the envoys brought, signed by Colonel-General Voronov for the Soviet High Command and Lieutenant-General Rokossovsky of the Don Front.',
        'It calls on all the encircled troops, with you and your staff at their head, to cease resistance.',
        'You are to hand over all personnel, weapons and equipment in good order.',
        'It guarantees life and safety to all who stop fighting, and after the war a return to Germany or any country they choose.',
        'They keep uniforms, badges of rank, decorations and valuables, and senior officers their edged weapons.',
        'It promises normal food at once, and medical care for the wounded, the sick and the frostbitten.',
        'It says our transport aircraft fly in from far away, and that their help is becoming unreal.',
        'Your answer is wanted in writing by 10:00 Moscow time tomorrow, through a representative you appoint yourself.',
        'He is to drive a car with a white flag along the road from Konny siding to Kotluban station.',
        'If you refuse, the Red Army and the Red Air Fleet will destroy the encircled troops, and the responsibility will be yours.',
      ],
      map=(48.86, 44.30, 3.0, 'NONE', 48.853796, 44.345184, 'Konny siding'),
      anchors=[('a representative you appoint yourself', 'ops_holding'), ('their help is becoming unreal', 'log_supply'), ('the wounded, the sick and the frostbitten', 'log_men')],
      claims=['c236', 'c240', 'c241', 'c351', 'c352', 'c244', 'c237', 'c238', 'c239', 'c353']),
    dict(nodeId='ops_holding', parentId='ops_terms', role='OPS', title='How it came, and what binds the army',
      summary="The envoys were announced by radio on the 7th and appeared on the northern sector today; the Fifty-first Army Corps brought the terms. The commander has asked the Army High Command for a decision. Manstein says follow orders; the corps commanders are gathering.",
      transcript=[
        'On the seventh the Russians announced envoys by radio, and the army agreed to receive them.',
        'Today the northern sector reported envoys approaching our line.',
        'Soviet loudspeakers began reading out the offer, and aircraft with red stars dropped leaflets.',
        'Later an officer of the Fifty-first Army Corps brought you the terms.',
        'In the west we still hold the point of the pocket, at Marinovka, Karpovka and Dmitrievka.',
        "On New Year's Day you said you were still bound by the Führer's order to hold to the last cartridge.",
        'Field Marshal von Manstein writes that higher authority can judge the situation better, and that you must follow your orders.',
        'You have asked the Army High Command for its decision on the offer, since orders from above leave you no freedom of action.',
        'On the twenty-first of December I told Army Group Don that a breakout could begin on the twenty-fourth, but that I did not believe we could hold the pocket afterwards if losses were heavy.',
        'When Colonel Selle brought us the picture from outside, I said the battle will go on.',
        'The corps commanders are gathering in the next room.',
      ],
      map=(48.77, 44.10, 2.0, 'NONE', 48.779517, 44.377752, 'Army headquarters, Gumrak'),
      anchors=[('no freedom of action', 'intel_hube'), ('the battle will go on', 'log_supply'), ('the point of the pocket', 'log_men')],
      claims=['c016', 'c162', 'c019', 'c163', 'c124', 'c349', 'c346', 'c022', 'c067', 'c347', 'c340']),
    dict(nodeId='intel_hube', parentId='ops_holding', role='INTEL', title='What the Führer promised',
      summary="Hube is back from the Führer: a new relief offensive with larger forces than Hoth had, not before mid-February, and better air supply at once. The army must keep tying down enemy forces while Army Group A comes out of the Caucasus. Neither Hube nor the Führer's headquarters nor Army Group Don could tell Paulus where the southern front runs.",
      transcript=[
        'Herr Generaloberst, I was flown out to receive the Swords, and I have reported to the Führer.',
        'I landed at Pitomnik today and came straight here from the airfield.',
        'You wanted him told how we stand without embellishment.',
        'The Führer plans a new relief offensive with considerably larger forces than General Hoth had.',
        'Tanks are to assemble behind the new front in the south.',
        'It cannot be expected to begin before the middle of February.',
        'He promised to reorganise the air supply at once, and to improve it greatly.',
        'All of this depends on a new defence line in the south, and on bringing Army Group A out of the Caucasus without heavy losses.',
        'So the Sixth Army must go on tying down as many enemy forces as possible.',
        'The Führer agreed only to a reduction of the pocket, if it becomes necessary.',
        'When you asked me where the front in the south now runs, I could not tell you; the Führer\'s headquarters and Army Group Don give only general information.',
        'All that is certain is that Army Group A is falling back toward Rostov.',
      ],
      map=(48.76, 44.29, 2.6, 'NONE', 48.734157, 44.2085, 'Pitomnik airfield'),
      anchors=[('improve it greatly', 'log_supply'), ('tying down as many enemy forces', 'ops_holding')],
      claims=['c320', 'c026', 'c168', 'c048', 'c051', 'c350', 'c052', 'c084', 'c053', 'c085']),
    dict(nodeId='log_supply', parentId='ops_terms', role='LOGISTICS', title='Bread, horses and the air bridge',
      summary="Bread ration cut to 100 grams a day on 15 December; horses slaughtered; 70 tons flown in on 26 December. Morozovsk and Tatsinskaya are lost and the supply fields lie 350 to 400 kilometres away. Adam has no trust left in promises of better air supply.",
      transcript=[
        'Herr Generaloberst, on the fifteenth of December the bread ration was cut to one hundred grams a day.',
        'Captain Tepke allowed four thousand horses to be slaughtered.',
        'On the twenty-sixth of December only seventy tons came in, and you radioed that the bread would run out next day.',
        'Captain Tepke flew out eight days ago to see to our supply, and the situation has hardly changed.',
        'Morozovsk and Tatsinskaya are lost, and the flights from the supply airfields have grown much longer.',
        'Shakhty, Novocherkassk, Voroshilovgrad and Salsk lie three hundred and fifty to four hundred kilometres from Pitomnik.',
        'The airmen report the Russian anti-aircraft defence much stronger, and more aircraft shot down.',
        'In December the quartermaster, von Kunowski, told us the last aircraft had brought crates of condoms, five tons of sweets and four tons of marjoram and pepper.',
        'Two transport aircraft brought soldiers early this month.', 'The Forty-fourth Infantry Division has had the heaviest losses in these last days.',
        'You asked Army Group Don to send food instead of men.',
        'I have no trust left in these ever-encouraging promises of better air supply.',
      ],
      map=(48.73, 44.10, 1.6, 'NONE', 48.734157, 44.2085, 'Pitomnik airfield'),
      anchors=[('promises of better air supply', 'intel_hube'), ('The Forty-fourth Infantry Division', 'ops_holding')],
      claims=['c356', 'c357', 'c343', 'c341', 'c152', 'c153', 'c342', 'c354', 'c344', 'c345', 'c087']),
    dict(nodeId='log_men', parentId='ops_terms', role='LOGISTICS', title='Hunger, rumours and the fear of capture',
      summary="On New Year's Day the doctors were saying hunger and frost cost more men than the enemy, and the hospitals were full. Soldiers' rumours put SS divisions at Kalach. The Führer's New Year message met doubt. Seydlitz's memorandum warned of two hundred thousand men destroyed; in December Elchlepp said capture means death.",
      transcript=[
        "On New Year's Day you told me the doctors say hunger and frost cause more losses than the enemy.",
        'You said the hospitals and divisional medical posts were crammed with thousands of wounded, half-frozen and exhausted men, short of the barest necessities.',
        'In December Colonel Elchlepp told me the large hospitals lie west of the Don, and that dressings, anaesthetics and medicines are short.',
        'In the first days of January I told you that soldiers on the western sector were saying SS divisions had reached Kalach.',
        "You called it nonsense, and wanted to wait for General Hube's return before telling the troops the truth.",
        "In his New Year message the Führer radioed that he would not abandon the fighters on the Volga.",
        'It was received with more doubt than his message six weeks before.',
        "General von Seydlitz's memorandum demanded a breakout against the order to hold.",
        'It said that complete destruction of two hundred thousand soldiers threatened.',
        'In December Colonel Elchlepp told me that capture means death.',
        'I am not convinced that the Russians really shoot everyone they take prisoner.',
      ],
      map=(48.72, 43.95, 1.3, 'NONE', 48.681876, 43.538, 'Kalach: SS divisions? (rumour)'),
      anchors=[("General Hube's return", 'intel_hube'), ('the order to hold', 'ops_holding')],
      claims=['c102', 'c348', 'c073', 'c093', 'c094', 'c316', 'c063', 'c105']),
  ],
  features=[
    dict(featureId='site_hq', kind='SITE', label='6th Army HQ, Gumrak', allegiance='FRIENDLY', confidence='CONFIRMED', position=GUMRAK_HQ, overlays=[], claims=['c359']),
    dict(featureId='site_pitomnik', kind='SITE', label='Pitomnik airfield', allegiance='FRIENDLY', confidence='CONFIRMED', position=PITOMNIK, overlays=[], claims=['c168', 'c128']),
    dict(featureId='zone_nose', kind='ZONE', label='Western strongpoints', allegiance='FRIENDLY', confidence='CONFIRMED', position=NOSE, radiusKm=9, overlays=[], claims=['c124']),
    dict(featureId='site_marinovka', kind='SITE', label='Marinovka', allegiance='FRIENDLY', confidence='CONFIRMED', position=MARINOVKA, overlays=[], claims=['c124']),
    dict(featureId='site_karpovka', kind='SITE', label='Karpovka', allegiance='FRIENDLY', confidence='CONFIRMED', position=KARPOVKA, overlays=[], claims=['c124']),
    dict(featureId='site_dmitrievka', kind='SITE', label='Dmitrievka', allegiance='FRIENDLY', confidence='CONFIRMED', position=DMITRIEVKA, overlays=[], claims=['c124']),
    dict(featureId='route_envoy_road', kind='ROUTE', label='Konny–Kotluban road', allegiance='NEUTRAL', confidence='CONFIRMED', path=[KONNY, KOTLUBAN_STN], overlays=[], claims=['c238', 'c239']),
    dict(featureId='site_konny', kind='SITE', label='Konny siding', allegiance='NEUTRAL', confidence='CONFIRMED', position=KONNY, overlays=[], claims=['c238', 'c239']),
    dict(featureId='zone_ss_rumour', kind='ZONE', label='SS divisions? (rumour)', allegiance='FRIENDLY', confidence='SUSPECTED', position=KALACH, radiusKm=8, overlays=[], claims=['c093']),
    dict(featureId='site_morozovsk', kind='SITE', label='Morozovsk (lost)', allegiance='NEUTRAL', confidence='CONFIRMED', position=MOROZOVSK, overlays=[], claims=['c152', 'c147']),
  ],
  gate=dict(
    prompt="Herr Generaloberst, the corps commanders are waiting next door, the Army High Command has not yet answered, and the Russians want a reply by 10:00 tomorrow. What is the army's answer to the ultimatum?",
    claims=['c237', 'c340', 'c022', 'c236', 'c172', 'c173', 'c203', 'c204', 'c205', 'c208', 'c209', 'c206', 'c211', 'c213', 'c214'],
    choices=[
      dict(choiceId='accept', label='Accept the terms: send a representative down the Konny road before the deadline', isHistorical=False,
        rationale="The paper guarantees life, food at once and care for the wounded. Your own doctors say hunger and frost cost more men than the enemy, the relief cannot start before mid-February, and the airmen report the air bridge growing harder. Seydlitz's memorandum warned of two hundred thousand men destroyed.",
        outcome="What a surrender on 9 January would have saved is unknowable; there are only opinions. Adam, writing in 1965, believed that with a timely capitulation many more than 100,000 men could have survived to go home after the war. The Soviet historian Samsonov writes that the choice left was either to capitulate, preserving the lives of tens of thousands, or to resist to the last soldier. Against that stands the fate of those who did surrender at the end: an NKVD summary of 15 April 1943, cited by Sidorov, counts 55,228 of 92,090 prisoners from the pocket already dead, a figure that includes men taken straight to hospital by Red Army units, and Sidorov puts the roughly 80,000 deaths of 1943 down mainly to the winter, stress and hunger of the encirclement. Accepting would also have meant defying Hitler's order to hold.",
        claims=['c040', 'c360', 'c211', 'c216', 'c349', 'c241', 'c352', 'c102', 'c051', 'c342', 'c316', 'c063']),
      dict(choiceId='ask', label='Wait on the High Command: press for freedom of action, and keep the envoys talking', isHistorical=False,
        rationale="You have already asked the Army High Command for its decision, and the Führer has allowed a smaller pocket if necessary. A relief is promised for mid-February. The Russians have asked for a representative; whether they would have talked or given time is not known.",
        outcome="The answer to Paulus's request came while the corps commanders sat: 'Capitulation is ruled out. Every extra day the army holds helps the whole front and draws Russian divisions away from it' (Adam's account, from Colonel Selle), and Army Group Don shared that view. Wieder recalls that Paulus asked for freedom of action and that Hitler personally forbade capitulation. The Soviet side did not wait: by Rokossovsky's account, the envoys who came again on 9 January were taken blindfold to a command post and told that the German command refused an ultimatum it knew from the radio, and the offensive opened on 10 January. When Paulus asked again on 22 January, Hitler answered: 'Surrender is out of the question.' Whether talks could have won time or better terms is unknowable.",
        claims=['c088', 'c023', 'c258', 'c021', 'c172', 'c190', 'c037', 'c022', 'c053', 'c051', 'c238']),
      dict(choiceId='reject', label='Reject the ultimatum and fight on, to tie down the Soviet armies', isHistorical=True,
        rationale="The Führer's order binds the army, and Manstein says higher authority judges best. Hube brings word of a relief with larger forces, not before mid-February, and a promise of better air supply, and every enemy force held here helps bring Army Group A out of the Caucasus.",
        outcome="This is what Paulus did. By Adam's account, from Colonel Selle, the corps commanders all spoke against capitulation; Schmidt ordered the staffs, rear services and hospitals combed for more units and the enemy's envoys met with fire. Wieder recalls an order from army headquarters, radioed to his staff, to fire without warning on Soviet envoys. Paulus rejected the offer in writing on 9 January, Wieder says, and by Adam's account told the troops that afternoon it was enemy propaganda. The Soviet bombardment began at 08:05 on 10 January (Rokossovsky). Pitomnik was lost early on 16 January by Ziemke and Bauer's date (12 January in Ziemke's later volume). Promoted field marshal on 30 January, Paulus surrendered on 31 January; the northern pocket ceased fighting on 2 February.",
        claims=['c045', 'c043', 'c257', 'c259', 'c089', 'c133', 'c183', 'c196', 'c200', 'c349', 'c346', 'c051', 'c052', 'c084']),
    ],
    historicalOutcome="Paulus rejected the ultimatum, and the Don Front opened Operation Ring (Koltso) on the morning of 10 January against the western nose of the pocket. About 91,000 men were taken prisoner, the figure Voronov, Rokossovsky, Samsonov and the German Historical Museum all give; Hayward gives 108,000 taken into captivity in all, 91,000 of them in the last three days. The totals of the dead differ: the museum gives about 150,000 German soldiers dead in the pocket from fighting, cold or hunger; Ziemke and Bauer report Soviet accounts of 147,000 German dead counted on the battlefield; Samsonov gives about 140,000 lost. None of these figures isolates the deaths between 10 January and 2 February. Of the prisoners, an NKVD summary of 15 April 1943 (cited by Sidorov) records 55,228 of 92,090 already dead, a count that includes men taken straight to hospital, and perhaps 6,000 came home, by 1956 in the museum's account; Hayward also gives six thousand. Whether the three weeks bought anything is disputed, and what acceptance on 9 January would have saved is unknowable.",
    groundTruth=[
      dict(believed="Hube brought word of a new relief offensive with larger forces than Hoth's, not before mid-February, and a promise to improve the air supply at once.",
        actual="After the first day of the Soviet offensive Paulus himself reported that there was no longer any prospect of holding until mid-February (Ziemke and Bauer). Ziemke and Bauer give the airlift as averaging 120 tons a day in the first three weeks of January, against what they give as a 300-ton daily minimum; the OKW war diary logs about 250 tons on 4 January and 45 tons on 6 January. Wieder remembers the news differently: no relief before spring, and only a promise of more air supply.",
        claims=['c103', 'c098', 'c273', 'c276', 'c268', 'c267']),
      dict(believed="Soldiers on the western sector said SS divisions had already reached Kalach.",
        actual="Hitler's supplement of 1 January to Operations Order No. 2 named the SS divisions Adolf Hitler, Das Reich and the 7th SS, with Grossdeutschland, for the relief, but even Hitler did not expect them to be deployed before mid-February (Ziemke and Bauer).",
        claims=['c093', 'c095']),
      dict(believed="The Soviet paper told the army that the help of its transport aircraft was 'becoming unreal'.",
        actual="Deliveries did fall far short: Ziemke and Bauer give 120 tons a day for the first three weeks of January against a 300-ton minimum. The Soviet side, for its part, was wrong about the pocket's size. Its communique of 17 January put the encircled force at no more than 70 to 80 thousand men; Voronov recalls his intelligence chief naming 86,000; Ziemke and Bauer report that Don Front attacked believing Paulus had 80,000 to 85,000 men, when he had closer to 200,000. Don Front itself held the ring with seven armies and 281,000 troops.",
        claims=['c244', 'c098', 'c245', 'c179', 'c180', 'c176']),
      dict(believed="The army had to keep tying down as many enemy forces as possible while Army Group A came out of the Caucasus.",
        actual="Disputed. Ziemke and Bauer write that Hitler often said Sixth Army tied down several hundred thousand Soviet troops, but that it was a service performed for the wrong reasons. Ziemke records that Zeitzler, answering a request Kleist made on 13 January, thought it too late for Army Group A to escape through Rostov, and that the German command could decide deliberately about Army Group A mainly because the Soviets mounted no more than a token offensive against it. Manstein wrote that there was no need to discuss how events would have gone had Sixth Army not tied down such forces; Samsonov holds that once Pitomnik was lost the resistance lost its strategic meaning. How Army Group A's withdrawal would have gone without the three weeks cannot be known.",
        claims=['c225', 'c230', 'c234', 'c116', 'c228']),
      dict(believed="Colonel Elchlepp held that capture meant death; Adam was not convinced the Russians shot every prisoner, and the terms promised life, food and medical care.",
        actual="An NKVD summary of 15 April 1943, cited by Sidorov, records 55,228 of the 92,090 prisoners taken from the pocket already dead, including men taken straight to hospital by Red Army units. Sidorov puts about 80,000 deaths in 1943 down mainly to the winter, stress and hunger of the encirclement. Perhaps 6,000 returned to Germany, by 1956 in the German Historical Museum's account.",
        claims=['c105', 'c211', 'c216', 'c213']),
      dict(believed="The bread ration had been cut to 100 grams a day on 15 December.",
        actual="The OKW war diary for 6 January records food and strength worse at Stalingrad, with fuel and ammunition critical. Greiner's note for 10 January gives the ration as 75 grams of bread, 200 grams of horse meat with bone, 12 grams of fat and 11 grams of sugar. Wieder recalls the bread cut to 50 grams at the New Year.",
        claims=['c356', 'c274', 'c275', 'c265']),
    ],
    map=dict(
      map=(48.74, 44.05, 1.2, 'NONE', 48.681258, 44.055734, 'Karpovskaya station'),
      corrections=[
        dict(featureId='zone_ss_rumour', verdict='GHOST', note="Only a rumour. Hitler's order of 1 January named SS divisions for the relief, but even he did not expect them deployed before mid-February (Ziemke and Bauer).", claims=['c095']),
        dict(featureId='zone_nose', verdict='AS_PLOTTED', note="The offensive opened against the western nose on 10 January; Rokossovsky says the 44th, 376th and 3rd Motorised Divisions holding the Marinovka salient were destroyed by the evening of 12 January.", claims=['c172', 'c135']),
        dict(featureId='site_pitomnik', verdict='AS_PLOTTED', note="Lost early on 16 January, by Ziemke and Bauer's date; Ziemke's later volume gives 12 January.", claims=['c183', 'c184']),
        dict(featureId='site_hq', verdict='AS_PLOTTED', note="The army staff left for the dugouts near Stalingradsky ('Hartmannstadt') on the morning of 16 January (Adam).", claims=['c141']),
        dict(featureId='route_envoy_road', verdict='AS_PLOTTED', note="The offer was not accepted. Paulus rejected it in writing on 9 January (Wieder), and the Soviet communique of 17 January says the rejection was why the general attack began on 10 January.", claims=['c259', 'c246']),
      ],
      unplotted=[
        dict(featureId='gt_main_blow', kind='ROUTE', label='Main blow, 10 January', allegiance='ENEMY', confidence='CONFIRMED', path=[DMITRIEVKA, KARPOVSKAYA], overlays=[],
             note="The Stavka directive of 28 December that Samsonov quotes sent the main blow from the Dmitrievka area south to Karpovskaya station; Ziemke and Bauer give it to the 65th Army, thrusting from the north-west toward Karpovskaya.", claims=['c171', 'c131']),
      ])),
  editorialNote=(
    "The reports are reconstructions; no minutes of 8 January 1943 were found online. The moment follows the memoir of Wilhelm Adam, Paulus's adjutant (read in Russian translation): the terms reach Paulus, Hube reports, Paulus asks the Army High Command for a decision, the corps commanders gather. Adam dates the envoys' approach to 8 January; the rest of the day rests on his sequence. The three options are the briefing's framing; the sources record only the request to the High Command and the rejection. Schmidt's own recorded words are his answer to Army Group Don on 21 December, as Ziemke gives it, and his reply to Colonel Selle, as Adam heard it; his other lines read out the Soviet paper and what Adam records of headquarters. Hube's words are not recorded: his report is Paulus's summary of it to Adam. Manstein has Hube at Army Group Don's headquarters on 8 January, returning, and Wieder recalls the news as no relief before spring and only more air supply; the briefing follows Adam. Adam was the adjutant, not the quartermaster: his lines are what he records seeing or being told. The quartermaster von Kunowski, the medical chief Renoldi, the operations chief Elchlepp and the officer Niemeyer cannot speak: no birth data was found. Seydlitz, Strecker and Heitz have birth data, but none of their words on 8 January is recorded; Adam has only Selle's report that all the corps commanders spoke against capitulation. The terms are read as Izvestiya printed them on 17 January 1943, with a reply due by 10:00 Moscow time on 9 January; Adam's copy of the leaflet and a 2021 Russian Ministry of Defence publication, as Life.ru reports it, give 15:00. The envoys' approach follows Adam, who says nothing of firing; Rokossovsky and Dyatlenko's report say they were fired on. The officers speak accented English by convention. The chart's rivers and railways are modern courses: the Volga above the Tractor Factory and the Don below Kalach are centre lines through modern reservoirs, whose drowned valleys have no contours; the railways west of Marinovka follow post-1952 routes; no roads are drawn. The western strongpoints are shaded round three named places, and the envoys' road is drawn straight. The papers on the table are reconstructions: the ultimatum translated from Izvestiya's text, the rest from Adam's memoir and the U.S. Army history; the airfields sketch sets the fields Adam names on modern positions. The one photograph is an uploader's reproduction, captioned Pitomnik, 1942-43, photographer unknown; no weather is shown. Cut for want of a free source: Hitler's reported promise to Hube of SS panzer divisions and Milch's aircraft, a count of deaths after 10 January, and early-January returns."
  ),
)
