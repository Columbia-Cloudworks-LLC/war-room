# terra_nova_pole_party_1912__british: Scott in his tent at Camp 55, the evening of 2 January 1912.
# Coordinates: research/terra_nova_pole_party_1912__british/gazetteer.md. Longitudes are degrees east (0 to 360).
HUT = dict(lat=-77.8463, lon=166.6387)
CORNER = dict(lat=-78.0333, lon=169.0)
ONE_TON = dict(lat=-79.4833, lon=169.52)
HOOPER = dict(lat=-80.5333, lon=169.90)
MIDDLE = dict(lat=-81.5833, lon=170.28)
SOUTHERN = dict(lat=-82.7833, lon=170.71)
SHAMBLES = dict(lat=-83.51, lon=170.98)
LOWER = dict(lat=-83.58, lon=171.00)
DOGS = dict(lat=-83.65, lon=170.90)
MID = dict(lat=-84.30, lon=169.70)
GLACIER_MID = dict(lat=-84.62, lon=166.9)
UPPER = dict(lat=-85.1167, lon=163.0667)
THREE = dict(lat=-86.9297, lon=165.0967)
CAMP = dict(lat=-87.3356, lon=160.6814)
POLE = dict(lat=-90.0, lon=160.68)
MOTORS = dict(lat=-78.05, lon=168.7)
WHALES = dict(lat=-78.5, lon=195.6667)
TURN = dict(lat=-87.5333, lon=160.54)
POLHEIM = dict(lat=-89.975, lon=60.0)
LAST_TENT = dict(lat=-79.6667, lon=169.52)

SPEC = dict(
  factionName='The polar party, British Antarctic Expedition',
  commanderTitle='Captain, Royal Navy; leader of the British Antarctic Expedition',
  setting=dict(location='Camp 55, on the polar plateau', localTime="Evening, after a march that ended at half past six", dateLabel='2 January 1912'),
  theaterId='ROSS_BARRIER_TO_POLE', accentPool=['en-GB'], otherSide='The Norwegian party',
  advisors=[
    dict(role='INTEL', rank='Dr', name='Edward Wilson', post='Chief of the scientific staff; a doctor trained at St George\'s Hospital, in your own team', age=39, claims=['c282', 'c283', 'c284', 'c824']),
    dict(role='OPS', rank='Captain', name='Lawrence Oates', post='6th (Inniskilling) Dragoons; in charge of the ponies until they were shot', age=31, claims=['c288', 'c289', 'c292']),
    dict(role='LOGISTICS', rank='Petty Officer', name='Edgar Evans', post='Royal Navy; in charge of the sledges, tents, sleeping-bags and harness', age=35, claims=['c297', 'c298', 'c300', 'c301']),
    dict(role='WEATHER', rank='Lieutenant', name='Henry Bowers', post='Royal Indian Marine; stores, sights and the meteorological log; in the second team', age=28, claims=['c305', 'c307', 'c707', 'c839', 'c349', 'c004']),
  ],
  nodes=[
    dict(nodeId='wilson_men', role='INTEL', title='Eight men, two teams',
      summary="Scott's team, as it came up the glacier, pulls easily. The second team (Bowers, Crean, Lieutenant Evans and Lashly) has made heavy weather since the glacier and goes on foot. Lieutenant Evans and Lashly have hauled since the motors failed.",
      transcript=[
        "Sir, we are eight men in two tents tonight, at Camp 55.",
        "Your team is the one that came up the glacier: yourself, Captain Oates, Petty Officer Evans and I.",
        "At the Upper Glacier Depot Lieutenant Evans and Lashly joined Lieutenant Bowers and Crean.",
        "On the tenth of December I brought you Atkinson's word that Wright was getting played out, and Lashly not so fit as he was from the heavy pulling since the blizzard.",
        "On Christmas Day Lashly turned forty-four, and you called him as hard as nails.",
        "Lieutenant Evans and Lashly were with the motors, and have hauled on foot since the last one broke down: you found it on the sixth of November.",
        "On the twenty-seventh Bowers asked me whether our sledge ran easily, and I told him it did.",
        "On the thirtieth they kept dropping astern: we camped at half past six, they at a quarter past seven.",
        "On New Year's Day they went ahead on foot, not in very high spirits.",
        "Our own team pulls easily: today was a plod for the foot people, and pretty easy going for us.",
      ],
      map=(-86.25, 162.6, 3.2, 'NONE', CAMP['lat'], CAMP['lon'], 'Camp 55'),
      anchors=[('the Upper Glacier Depot', 'bowers_stores'), ('were with the motors', 'oates_march'), ('whether our sledge ran easily', 'evans_gear')],
      claims=['c801', 'c004', 'c695', 'c824', 'c052', 'c357', 'c361', 'c359', 'c833', 'c816', 'c018', 'c017', 'c019']),
    dict(nodeId='oates_march', parentId='wilson_men', role='OPS', title='From Hut Point to the plateau',
      summary="Motors found abandoned on 4 and 6 November; ponies shot one by one from 24 November, the last at Camp 31 on 9 December; the dogs sent home on 11 December; the first supporting party back from 85 degrees 15 on 22 December. On the plateau, seven to thirteen and a third miles a day.",
      transcript=[
        "Sir, the march.",
        "We left Hut Point with the ponies on the third of November.",
        "On the fourth we met a tin inscribed: big end, Day's motor, number two cylinder broken; and half a mile beyond, the motor itself, abandoned.",
        "The last was found on the sixth, its big end cracked, and the motor party went on hauling on foot.",
        "From the twenty-fourth of November the ponies were shot one by one, Jehu first.",
        "The rest were shot at Camp 31 on the ninth of December, within a mile or so of the slope up to the Gateway.",
        "On the eleventh you camped the dogs, put their loads on our sledges, and Meares turned for home.",
        "The first supporting party went back from eighty-five degrees fifteen on the twenty-second of December.",
        "On the plateau we made thirteen and a third geographical miles on the twenty-seventh, eleven on the thirtieth, and seven on the thirty-first.",
        "On New Year's Day the foot party made eleven point three, and today we made thirteen miles.",
        "You said you would be content with an average of thirteen.",
      ],
      map=(-83.2, 168.0, 1.0, 'NONE', SHAMBLES['lat'], SHAMBLES['lon'], 'Camp 31'),
      anchors=[('The first supporting party', 'bowers_stores'), ('today we made thirteen miles', 'bowers_log'), ('Meares turned for home', 'wilson_norwegians')],
      claims=['c481', 'c358', 'c359', 'c368', 'c369', 'c373', 'c490', 'c826', 'c837', 'c831', 'c818', 'c815', 'c814', 'c015', 'c806', 'c019', 'c820']),
    dict(nodeId='bowers_stores', parentId='wilson_men', role='WEATHER', title='Units of four',
      summary="The plan works in units of four men from the glacier onwards: twelve units of food for eight men from 85 degrees 10. A week for both units at the Three Degree Depot, where the second team depoted its ski; a week for each returning unit at each Barrier depot.",
      transcript=[
        "Sir, the stores.",
        "Your plan of September is made for units of four: three units of four men from the glacier onwards, and every figure in it I checked.",
        "You calculated the programme to start from eighty-five degrees ten with twelve units of food and eight men.",
        "At the Upper Glacier Depot I left two half-weekly units for the return of the two parties.",
        "We went on at a hundred and ninety pounds a man: the permanent weights, twelve weeks' food and oil, and spare runners.",
        "At the Three Degree Depot on the thirty-first we left a week's provisions for both units.",
        "That day my team depoted its ski, with other weights to about a hundred pounds.",
        "On New Year's Day you reckoned there was plenty of food left.",
        "On the way home the Barrier depots hold a week for each returning unit: Mount Hooper, the Middle Barrier and the Southern Barrier.",
        "At One Ton Camp, laid in February last, we left seven weeks' full provision bags for one unit, and eight and a half gallons of oil.",
      ],
      map=(-83.0, 167.5, 1.05, 'NONE', THREE['lat'], THREE['lon'], 'Three Degree Depot'),
      anchors=[('depoted its ski', 'evans_gear'), ('a week for each returning unit', 'oates_march')],
      claims=['c349', 'c399', 'c695', 'c005', 'c015', 'c495', 'c011', 'c017', 'c394', 'c395', 'c396', 'c387', 'c843']),
    dict(nodeId='bowers_log', parentId='oates_march', role='WEATHER', title='Nearly ten thousand feet',
      summary="Minus seventeen and minus eleven today at about 9,980 feet, by observation 87 degrees 20 south. Slightly overcast for the first time since the glacier; sastrugi and a light wind from the south-east; the surface poor late in the afternoon; the temperature falling. A hundred and seventy miles to go yesterday.",
      transcript=[
        "Sir, the log for today.",
        "The thermometer read minus seventeen, and minus eleven when the sights were taken.",
        "The observation gives eighty-seven degrees twenty south, a hundred and sixty degrees forty-one east.",
        "The height is about nine thousand nine hundred and eighty feet.",
        "Lashly says water boils at about a hundred and ninety-six degrees up here, and the food does not get enough heat in it.",
        "The sky is slightly overcast for the first time since we left the glacier, the sun showing through a veil of stratus.",
        "The sastrugi have all been from the south-east today, and the wind too, pretty light.",
        "Since the glacier the wind has blown at all times from the south, and at night it leaves a deposit of drift round the sledges.",
        "The surface became poor towards the end of the afternoon, though the plain seems to be flattening out.",
        "The temperature is steadily falling: minus ten on the thirtieth and the thirty-first, and minus fourteen yesterday.",
        "Yesterday you put it at only a hundred and seventy miles to go, and we have made thirteen geographical miles today.",
      ],
      map=(-88.45, 160.7, 4.0, 'WEATHER', CAMP['lat'], CAMP['lon'], 'Camp 55'),
      anchors=[('the food does not get enough heat', 'bowers_stores'), ('round the sledges', 'evans_gear')],
      claims=['c801', 'c835', 'c802', 'c803', 'c834', 'c804', 'c815', 'c814', 'c807', 'c017', 'c019']),
    dict(nodeId='evans_gear', parentId='wilson_men', role='LOGISTICS', title='Ten-foot sledges and a double tent',
      summary="The second sledge's trouble on 28 December was its structure, distorted by bad strapping and loading. On 31 December Evans and Crean built up the sledges again as ten-foot sledges; five turned into their bags in the double tent that night. Scott's team is on ski, the second team on foot.",
      transcript=[
        "Sledges and gear, sir.",
        "The sledges, tents, sleeping-bags and harness are my charge on this journey.",
        "On the twenty-eighth the second sledge dragged terribly, and when you exchanged sledges the second party came quite easily with ours.",
        "The trouble was the sledge: its runners ran well, but the structure was distorted by bad strapping and bad loading.",
        "On the thirty-first the sledges were stripped, and Crean and I built them up again as ten-foot sledges.",
        "It took longer than you expected, but by ten that night it was almost done, and the ten-foot sledges look very handy.",
        "While we worked, the rest of you sat in your tent with the inner lining up for the first time.",
        "That night five of you turned into your bags in the double tent, as warm as toast.",
        "Your team goes on ski, and the second team has gone on foot since it depoted its ski.",
        "The crampons and the ski shoes are my invention, sir, and the crampons and glacier gear we left at the Upper Glacier Depot.",
      ],
      map=(-87.13, 162.9, 14, 'NONE', THREE['lat'], THREE['lon'], 'Three Degree Depot'),
      anchors=[('five of you turned into your bags', 'bowers_stores'), ('as warm as toast', 'bowers_log')],
      claims=['c301', 'c817', 'c014', 'c812', 'c810', 'c811', 'c018', 'c011', 'c700', 'c695']),
    dict(nodeId='wilson_norwegians', parentId='oates_march', role='INTEL', title='The Norwegians',
      summary="Campbell's letter of February 1911 put Amundsen in the Bay of Whales, sixty miles nearer the Pole, with many dogs and an early start. Scott resolved to go on as if he were not there; in October he wrote that if Amundsen reached the Pole it must be first; on 4 December he thought luck might cut Amundsen's summit journey to a hundred miles.",
      transcript=[
        "Sir, of the Norwegians.",
        "Last February Campbell's letter told us of Amundsen established in the Bay of Whales.",
        "You judged his plan a very serious menace to ours: he has a shorter distance to the Pole by sixty miles.",
        "You never thought he could have got so many dogs safely to the ice, and he can start his journey early in the season, which is impossible with ponies.",
        "You resolved then to proceed exactly as though this had not happened, without fear or panic.",
        "In October you wrote that if he gets to the Pole it must be before us, for he is bound to travel fast with dogs and pretty certain to start early.",
        "You had decided at a very early date to act exactly as you would have done had he not existed, since any attempt to race must have wrecked the plan.",
        "On the fourth of December you thought that if Amundsen had a stroke of luck on the Barrier, he might well find his summit journey reduced to a hundred miles or so.",
      ],
      map=(-82.6, 178.0, 1.0, 'ENEMY_DISPOSITIONS', WHALES['lat'], WHALES['lon'], 'Bay of Whales'),
      anchors=[('a shorter distance to the Pole', 'bowers_log'), ('start his journey early in the season', 'oates_march')],
      claims=['c054', 'c055', 'c829', 'c056', 'c830', 'c058', 'c059']),
  ],
  features=[
    dict(featureId='camp_55', kind='WORKS', label='Camp 55', allegiance='FRIENDLY', confidence='CONFIRMED', work=dict(kind='TENT', basis='RECONSTRUCTED'), position=CAMP, overlays=[], claims=['c801']),
    dict(featureId='depot_three', kind='WORKS', label='Three Degree Depot', allegiance='FRIENDLY', confidence='CONFIRMED', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=THREE, overlays=[], claims=['c495', 'c813']),
    dict(featureId='depot_upper', kind='WORKS', label='Upper Glacier Depot', allegiance='FRIENDLY', confidence='CONFIRMED', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=UPPER, overlays=[], claims=['c494', 'c695', 'c832']),
    dict(featureId='depot_mid', kind='WORKS', label='Depot of 18 December', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=MID, overlays=[], claims=['c696']),
    dict(featureId='depot_lower', kind='WORKS', label='Lower Glacier Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=LOWER, overlays=[], claims=['c491']),
    dict(featureId='depot_southern', kind='WORKS', label='Southern Barrier Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=SOUTHERN, overlays=[], claims=['c396']),
    dict(featureId='depot_middle', kind='WORKS', label='Middle Barrier Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=MIDDLE, overlays=[], claims=['c395']),
    dict(featureId='depot_hooper', kind='WORKS', label='Mount Hooper Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=HOOPER, overlays=[], claims=['c394']),
    dict(featureId='depot_one_ton', kind='WORKS', label='One Ton Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=ONE_TON, overlays=[], claims=['c387', 'c843']),
    dict(featureId='zone_motors', kind='ZONE', label='Motors abandoned', allegiance='FRIENDLY', confidence='PROBABLE', position=MOTORS, radiusKm=25, overlays=[], claims=['c358', 'c359', 'c482']),
    dict(featureId='site_shambles', kind='SITE', label='Camp 31: ponies shot', allegiance='FRIENDLY', confidence='PROBABLE', position=SHAMBLES, overlays=[], claims=['c373', 'c490']),
    dict(featureId='zone_dogs', kind='ZONE', label='Dogs sent home', allegiance='FRIENDLY', confidence='PROBABLE', position=DOGS, radiusKm=12, overlays=[], claims=['c826', 'c837']),
    dict(featureId='zone_norwegians', kind='ZONE', label='Norwegians, Bay of Whales', allegiance='ENEMY', confidence='SUSPECTED', position=WHALES, radiusKm=30, overlays=['ENEMY_DISPOSITIONS'], claims=['c054']),
    dict(featureId='route_out', kind='ROUTE', label='The way from Hut Point', allegiance='FRIENDLY', confidence='PROBABLE', path=[HUT, CORNER, ONE_TON, HOOPER, MIDDLE, SOUTHERN, SHAMBLES, LOWER, MID, GLACIER_MID, UPPER, THREE, CAMP], overlays=[], claims=['c481', 'c482', 'c494', 'c495', 'c801']),
    dict(featureId='route_ahead', kind='ROUTE', label='To the Pole', allegiance='FRIENDLY', confidence='PROBABLE', path=[CAMP, POLE], overlays=[], claims=['c017', 'c801']),
  ],
  gate=dict(
    prompt="Sir, we are eight men in two teams at Camp 55, and the plan has one party go back. Who goes on to the Pole, and how many?",
    claims=['c801', 'c004', 'c349', 'c399', 'c021', 'c027', 'c028', 'c024', 'c065', 'c653', 'c060', 'c061', 'c339', 'c445', 'c522', 'c225', 'c526', 'c553', 'c554', 'c066', 'c588', 'c590', 'c067'],
    choices=[
      dict(choiceId='five', label='Take five on: your own four and Bowers, and send Lieutenant Evans, Lashly and Crean back', isHistorical=True,
        rationale="Your own team pulls easily and you never felt fitter; Bowers checks every figure, is the man you can thoroughly rely on for the transport work and about the hardest man among us; the second team is tiring; there is plenty of food left.",
        outcome="This is what Scott did. That morning he told off Lieutenant Evans, Lashly and Crean to return; Lashly wrote that Scott said he was satisfied they were all fit, but only so many could go on. On the 3rd his journal records a last note, headed 87 degrees 32 minutes, 'from a hopeful position'. On the 4th the second party followed until Scott was sure the five could get along, then said farewell. Cherry-Garrard, in 1922, listed the costs: food for four men by the week, a four-man tent, four pairs of ski for five; he judged that Scott had nothing to gain and a good deal to lose by an extra man, except perhaps if one man crocked.",
        claims=['c019', 'c825', 'c349', 'c310', 'c311', 'c009', 'c017', 'c021', 'c028', 'c653', 'c032', 'c008', 'c069', 'c070', 'c071', 'c068']),
      dict(choiceId='four', label='Keep to the plan of four: take your own team on and send four back', isHistorical=False,
        rationale="Your plan of September was made for units of four men from the glacier onwards, and you calculated twelve units of food for eight men from 85 degrees 10. Your own team pulls easily as it came up the glacier. The second team depoted its ski on the thirty-first.",
        outcome="This was the plan. Cherry-Garrard (1922) wrote that the final advance was to have been made by four men, with rations, tents and cookers made up in fours, and that the order four days earlier for the second sledge to depot its ski shows Scott then meant a party of four. On 3 January Scott wrote only that he had decided to reorganise. Of the three who did go back, Lieutenant Evans, by his own account, had developed symptoms of scurvy by the foot of the glacier; Crean walked 34 miles alone to Hut Point, and Evans was brought in on 22 February. Cherry-Garrard reckoned that five men would eat four men's 5 and a half weeks of food in about four. No named author assesses what four would have done: the outcome is unknowable.",
        claims=['c349', 'c399', 'c019', 'c004', 'c011', 'c008', 'c013', 'c021', 'c066', 'c588', 'c590', 'c069']),
      dict(choiceId='four_bowers', label='Go on four strong, with Bowers in place of one of your own team, and send four back', isHistorical=False,
        rationale="Bowers checks every figure and is the only man you can thoroughly rely on for the transport work, and about the hardest man among us. A party of four keeps the units as the plan made them.",
        outcome="The record does not show this course weighed: it is posed by this project. Scott's journal records Edgar Evans's cut hand on 7 January, and on 20 January that Scott thought Oates was feeling the cold and fatigue more than most. Scott took Bowers as a fifth man, not in place of another. Cherry-Garrard had written in his diary on 22 December that he hoped Scott would take 'Bill and Birdie'; in 1922 he wrote, 'if Scott had only taken a four-man party and Lashly to the Pole!' No named author assesses such a party of four: the outcome is unknowable.",
        claims=['c349', 'c310', 'c311', 'c399', 'c042', 'c049', 'c021', 'c077', 'c074']),
    ],
    historicalOutcome="That night Scott decided to reorganise, and told them, Wilson wrote, that Scott, Oates, Bowers, Petty Officer Evans and Wilson were to go to the Pole; next morning he told off Lieutenant Evans, Lashly and Crean to return. The last supporting party turned back on 4 January in 87 degrees 32 minutes south. At the Pole the five found the Norwegians' tent, with a record dated 16 December naming five men, Amundsen's party, which had stood there on 14 December 1911 (Scott's entry of 18 January); that day they built a cairn and put up their Union Jack. On the way back Edgar Evans died on the night of 17 February; Oates walked out into a blizzard on the morning Scott's entry headed 16 or 17 March calls 'yesterday'; Scott, Wilson and Bowers died in their tent eleven miles south of One Ton Depot, where Scott's last entry is dated 29 March. The search party found it on 12 November 1912. The three sent back reached Hut Point: Crean on foot, alone, and Lieutenant Evans, ill with what he himself called scurvy, brought in on the sledge on 22 February. Crean's news, Cherry-Garrard wrote, was that the last supporting party had been three men only, 'a possibility which had never been considered'.",
    groundTruth=[
      dict(believed="Twelve units of food for eight men from 85 degrees 10 (a unit, the 1913 editor explains, being a week's supplies for four men), and on New Year's Day plenty of food left.",
        actual="On the 3rd Scott counted 5 and a half units, 'practically over a month's allowance for five people'. Cherry-Garrard (1922): 5 and a half weeks' food for four men, which five would eat in about four weeks. On the way back Scott found oil short at the Southern Barrier and Middle Barrier depots, and at Mount Hooper 'Shortage on our allowance all round'.",
        claims=['c399', 'c017', 'c022', 'c069', 'c406', 'c407', 'c408']),
      dict(believed="Scott's own team pulled easily, as it had come up the glacier; it was the second team that was tiring.",
        actual="Cherry-Garrard (1922): what did not appear until the last party had turned for home was that Scott's team was wearing out too, breaking up from the 88th parallel. Edgar Evans's cut hand appears in Scott's journal on 7 January; on 20 January Scott thought Oates was feeling the cold and fatigue more than most.",
        claims=['c019', 'c009', 'c840', 'c042', 'c049']),
      dict(believed="Lieutenant Evans and Lashly had hauled on foot since the last motor broke down; Scott found it on 6 November.",
        actual="Three men went back. By Lieutenant Evans's own account (1921) a blizzard held them three days, and by the foot of the glacier he had symptoms of scurvy. Crean walked 34 miles alone to Hut Point in 18 hours while Lashly nursed Evans, and Evans was brought in on the sledge on 22 February.",
        claims=['c359', 'c066', 'c588', 'c590']),
      dict(believed="If Amundsen reached the Pole it must be before Scott; with luck on the Barrier his summit journey might be cut to a hundred miles or so.",
        actual="Five Norwegians had stood at the Pole on 14 December 1911 (Amundsen). On 18 January Scott's party found their tent, with a record dated 16 December naming the five.",
        claims=['c830', 'c059', 'c060', 'c061']),
      dict(believed="Five turned into their bags in the double tent on 31 December, as warm as toast, and the second team had depoted its ski.",
        actual="Cooking for five took perhaps half an hour longer in the day, 'an item I had not considered', Scott wrote on 5 January. Bowers, with no ski, pulled on foot and found the slog more tiring than the others did on ski; Cherry-Garrard counted four pairs of ski among five men.",
        claims=['c811', 'c011', 'c041', 'c038', 'c071']),
      dict(believed="Pretty easy going for Scott's team, and only a hundred and seventy miles to go on New Year's Day.",
        actual="On 18 January the five built a cairn at the Pole and put up their Union Jack. The last supporting party brought back the news that Scott must reach the Pole with the greatest ease: 'a false impression', Cherry-Garrard wrote in 1922.",
        claims=['c019', 'c017', 'c339', 'c841']),
    ],
    map=dict(
      map=(-83.6, 172.0, 0.95, 'ENEMY_DISPOSITIONS', CAMP['lat'], CAMP['lon'], 'Camp 55'),
      corrections=[
        dict(featureId='camp_55', verdict='AS_PLOTTED', note="Scott decided here to reorganise. On the 3rd both parties made a trifle over 12 miles; on the 4th the last supporting party turned back in 87 degrees 32 minutes.", claims=['c021', 'c024', 'c065']),
        dict(featureId='depot_three', verdict='AS_PLOTTED', note="Picked up on the way back on 31 January, with a week's provision and a line from Lieutenant Evans.", claims=['c710']),
        dict(featureId='depot_southern', verdict='AS_PLOTTED', note="Reached on 24 February: in order except for a shortage of oil.", claims=['c406']),
        dict(featureId='depot_middle', verdict='AS_PLOTTED', note="Reached on 1 March: a shortage of oil; 'with most rigid economy it can scarce carry us to the next depot' (71 miles away).", claims=['c407', 'c517']),
        dict(featureId='depot_hooper', verdict='AS_PLOTTED', note="Reached on 9 March: 'Shortage on our allowance all round'. 'The dogs which would have been our salvation have evidently failed', Scott wrote.", claims=['c408']),
        dict(featureId='depot_one_ton', verdict='AS_PLOTTED', note="When the dog party left on 10 March 1912, One Ton held man provisions for a party of five for over a month (Atkinson). The last tent was found eleven miles due south of it.", claims=['c581', 'c553']),
        dict(featureId='zone_norwegians', verdict='AS_PLOTTED', note="Their winter quarters, Framheim, were at the Bay of Whales; the southern party had left on 20 October 1911, five men, four sledges and fifty-two dogs.", claims=['c842', 'c623']),
      ],
      unplotted=[
        dict(featureId='gt_turn', kind='SITE', label='Last party turned, 4 January', allegiance='FRIENDLY', confidence='CONFIRMED', position=TURN, overlays=[], note="Lieutenant Evans, Lashly and Crean turned back in 87 degrees 32 minutes south on 4 January 1912.", claims=['c065', 'c653']),
        dict(featureId='gt_polheim', kind='WORKS', label='Polheim, the Norwegian tent', allegiance='ENEMY', confidence='CONFIRMED', work=dict(kind='TENT', basis='RECONSTRUCTED'), position=POLHEIM, overlays=['ENEMY_DISPOSITIONS'], note="Amundsen's party reached the Pole on 14 December 1911; his book gives the tent's probable position roughly as 89 degrees 58.5 minutes south, 60 degrees east.", claims=['c060', 'c506']),
        dict(featureId='gt_last_tent', kind='WORKS', label='The last tent', allegiance='FRIENDLY', confidence='CONFIRMED', work=dict(kind='TENT', basis='RECONSTRUCTED'), position=LAST_TENT, overlays=[], note="Found on 12 November 1912, eleven miles due south of One Ton, with the bodies of Scott, Wilson and Bowers.", claims=['c553', 'c554']),
      ])),
  editorialNote=(
    "The reports are reconstructions in English from the party's own record: Scott's journal in Scott's Last Expedition (1913); Bowers's, Lashly's and Wilson's diaries as Cherry-Garrard printed them in The Worst Journey in the World (1922); and Cherry-Garrard's account of the December depots, where he was present. "
    "The moment is the evening of 2 January 1912 at Camp 55, by Scott's observation 87 degrees 20 minutes south: on the 3rd Scott wrote 'Last night I decided to reorganise', and Wilson that Scott told them 'last night'. 87 degrees 32 minutes is the next night's camp; the parties parted on the 4th. "
    "Scott's tent held Wilson, Oates and Edgar Evans; Bowers, in the other tent, is not recorded as present. Oates and Edgar Evans left no free diary of these days, and the extracts of Wilson's that Cherry-Garrard prints say nothing of the men's condition: their reports, and Bowers's beyond his own diary, state only what Scott's journal and Bowers's and Lashly's diaries record. No unfitness the journal records later is told before the order. The three sent back left no free record written that night. "
    "Scott's journal says only that he 'decided to reorganise'. Four was the plan, by his journal of 10 September and Cherry-Garrard's reading of the ski order. Four with Bowers in place of one of Scott's own team is posed by this project: nothing records it as weighed. "
    "Lashly dates the ski depot to 30 December and gives 180 miles to go on 1 January; Scott's 31 December and 170 are followed. Ages are reckoned from birth dates in reference works. All voices are en-GB: the narration does not attempt Evans's Gower speech or a Scottish voice for Bowers, born at Greenock. "
    "Camp 55 and the Three Degree Depot stand at Scott's observations; depots fixed only by latitude stand on a straight line from Corner Camp to the Gateway, approximate; the depot of 18 December (the 1913 book's Mid Glacier Depot) stands by the Cloudmaker, approximate. The Norwegians stand where last heard of, in February 1911, at today's Bay of Whales. "
    "The photographs, all of 1911 and dated as made, are public domain or free of known restrictions; the papers are reconstructions in the journals' words; weather outlines are reconstructed. "
    "Under the plots lie Shackleton's two maps of 1909 (Library of Congress); whether Scott carried either is not recorded. Hold-out misfits: 0.5 to 1.2 km on the Southern Journey sheet, 1.0 to 5.2 km on the General Map. "
    "The chart is today's ice and rock, shaded and contoured from REMA, the Polar Geospatial Center's elevation model; the Barrier's edge has moved since 1911."),
)
