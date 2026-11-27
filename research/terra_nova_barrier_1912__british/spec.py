# terra_nova_barrier_1912__british: Scott in the blizzard camp on the Barrier (R. 52), 11 March 1912, after breakfast.
# Coordinates: research/terra_nova_barrier_1912__british/gazetteer.md. Longitudes are degrees east.
CAMP = dict(lat=-80.555, lon=169.70)
HOOPER = dict(lat=-80.5833, lon=169.725)
MIDDLE = dict(lat=-81.5833, lon=170.82)
SOUTHERN = dict(lat=-82.7833, lon=170.90)
SHAMBLES = dict(lat=-83.505, lon=170.98)
GATEWAY = dict(lat=-83.52635, lon=170.98215)
LOWER = dict(lat=-83.58, lon=171.00)
EVANS = dict(lat=-83.65, lon=171.20)
ONE_TON = dict(lat=-79.4833, lon=169.67)
CORNER = dict(lat=-78.0333, lon=169.0)
HUT = dict(lat=-77.8463, lon=166.6387)
LAST_CAMP = dict(lat=-79.67, lon=169.52)
OATES_BAG = dict(lat=-79.917, lon=169.67)
# route vertices on the outward line of march (drawing aid; see gazetteer.md)
def P(lat, lon): return dict(lat=lat, lon=lon)
BACK = [LOWER, GATEWAY, SHAMBLES, P(-83.33, 171.36), P(-83.14, 171.06), P(-82.95, 170.99), SOUTHERN, P(-82.30, 170.96),
        P(-82.08, 171.27), P(-81.85, 171.24), P(-81.65, 171.05), MIDDLE, P(-81.18, 170.36), P(-80.96, 170.09), P(-80.76, 169.95), HOOPER, CAMP]
AHEAD = [CAMP, P(-80.08, 169.66), P(-79.72, 169.68), ONE_TON, P(-78.94, 169.47), P(-78.52, 169.29), CORNER, HUT]

SPEC = dict(
  factionName='The polar party, British Antarctic Expedition',
  commanderTitle='Captain, Royal Navy; leader of the British Antarctic Expedition',
  setting=dict(location='The blizzard camp on the Barrier, a little north of the Mount Hooper depot', localTime='Morning, after breakfast', dateLabel='11 March 1912'),
  theaterId='ROSS_BARRIER_TO_POLE', accentPool=['en-GB'], otherSide='The Norwegian party',
  advisors=[
    dict(role='INTEL', rank='Dr', name='Edward Wilson', post='Chief of the scientific staff; doctor to the polar party', age=39, claims=['c282', 'c284', 'c285', 'c708']),
    dict(role='OPS', rank='Captain', name='Lawrence Oates', post='6th (Inniskilling) Dragoons; in the polar party, on foot since the ponies', age=31, claims=['c288', 'c289', 'c047']),
    dict(role='LOGISTICS', rank='Lieutenant', name='Henry Bowers', post='Royal Indian Marine; stores, navigation and the meteorological log', age=28, claims=['c305', 'c307', 'c309', 'c046', 'c707', 'c708']),
  ],
  nodes=[
    dict(nodeId='wilson_oates', role='INTEL', title="Captain Oates's feet",
      summary="At the Middle Barrier Depot Oates disclosed his feet, the toes very bad; one foot swelled in the night before the 5th; on the 6th he could not pull. On the 10th his foot was worse, and he asked Wilson if he had a chance. Wilson did not know.",
      transcript=[
        "Sir, Captain Oates first.",
        "On the twenty-ninth of February he and Lieutenant Bowers were in their last new finnesko.",
        "When we reached the Middle Barrier Depot he disclosed his feet, and the toes were showing very bad indeed, evidently bitten by the late temperatures.",
        "In the night before the fifth one foot swelled up tremendously, and that morning he was very lame.",
        "On the sixth he was unable to pull, and he sat on the sledge while we searched for the track.",
        "He makes no complaint, but his spirits only come up in spurts now, and he grows more silent in the tent.",
        "On the seventh one of his feet was very bad, and yesterday it was worse.",
        "Yesterday morning he asked me if he had a chance, and I had to say I didn't know.",
        "I have been doctoring his feet, sir.",
      ],
      map=(-80.565, 169.71, 60, 'NONE', CAMP['lat'], CAMP['lon'], 'The blizzard camp'),
      anchors=[('asked me if he had a chance', 'oates_ask'), ('their last new finnesko', 'wilson_party'), ('searched for the track', 'bowers_road')],
      claims=['c200', 'c203', 'c208', 'c209', 'c903', 'c901', 'c902', 'c213']),
    dict(nodeId='oates_ask', parentId='wilson_oates', role='OPS', title='Captain Oates',
      summary="Oates's feet as the journal records them: the toes very bad at the Middle Barrier Depot, one foot swollen and lame on the 5th, worse yesterday. Yesterday morning he asked Wilson if he had a chance; Wilson did not know.",
      transcript=[
        "Sir, my feet.",
        "At the Middle Barrier Depot I disclosed them, and the toes were showing very bad indeed.",
        "In the night before the fifth one swelled up tremendously, and that morning I was very lame.",
        "Yesterday morning I asked Dr Wilson if I had a chance.",
        "He said he didn't know.",
      ],
      map=(-80.565, 169.71, 80, 'NONE', CAMP['lat'], CAMP['lon'], 'The blizzard camp'),
      anchors=[('the Middle Barrier Depot', 'bowers_stores'), ('asked Dr Wilson', 'wilson_party')],
      claims=['c203', 'c208', 'c213']),
    dict(nodeId='wilson_party', parentId='wilson_oates', role='INTEL', title='The rest of us, and Evans',
      summary="Edgar Evans died in the tent abreast the Monument Rock on the night of 17 February; Wilson thinks it certain he must have injured his brain by a fall. Wilson has had snow-blindness and feels the cold most of the rest; his feet trouble him. Feet cold starting the march, gear icy, none improving.",
      transcript=[
        "As to the rest of us, sir.",
        "Petty Officer Evans died in the tent abreast the Monument Rock on the night of the seventeenth of February, about ten o'clock, without recovering consciousness.",
        "I think it certain he must have injured his brain by a fall.",
        "On the twenty-fourth of February I had a fearful attack of snow-blindness.",
        "The nights are very cold now, and our feet are cold starting the march, as the day foot gear does not dry at all.",
        "On the second of March it took an hour and a half to get our foot gear on.",
        "Of the rest of us, I have been feeling the low temperatures most.",
        "My own feet are giving trouble now.",
        "Our gear gets steadily more icy and difficult to manage.",
        "None of us is improving, though we are wonderfully fit considering the work, and we are only kept going by good food.",
      ],
      map=(-82.1, 170.6, 2.2, 'NONE', EVANS['lat'], EVANS['lon'], 'Where Evans died'),
      anchors=[('the low temperatures', 'bowers_log'), ('kept going by good food', 'bowers_stores')],
      claims=['c153', 'c513', 'c155', 'c907', 'c915', 'c204', 'c208', 'c904', 'c905', 'c908']),
    dict(nodeId='bowers_stores', parentId='wilson_oates', role='LOGISTICS', title='Food and oil: short at every depot',
      summary="Oil short at the Southern Barrier Depot (24 February) and the Middle Barrier Depot (1 March); short all round at Mount Hooper (9 March). By the 5th a full ration, and fuel dreadfully low, a spirit lamp in the making. The next depot is One Ton Camp.",
      transcript=[
        "Sir, the food and the oil.",
        "At the Southern Barrier Depot on the twenty-fourth of February the store was in order, except for a shortage of oil.",
        "We left it with ten full days' provision and less than seventy miles to go.",
        "Two days later the fuel was woefully short.",
        "At the Middle Barrier Depot on the first of March we found a shortage of oil again: with the most rigid economy it could scarce carry us to the next depot, seventy-one miles away.",
        "On the fourth we had a week's food, but only about three to four days' fuel.",
        "By the fifth we had decided to take the risk of running a full ration.",
        "That day our fuel was dreadfully low.",
        "We are making a spirit lamp to try and replace the primus, but we have not got much spirit.",
        "At Mount Hooper the day before yesterday we found a shortage on our allowance all round.",
        "The next depot is One Ton Camp.",
      ],
      map=(-81.0, 170.3, 2.0, 'NONE', HOOPER['lat'], HOOPER['lon'], 'Mount Hooper Depot'),
      anchors=[('the Middle Barrier Depot', 'bowers_road'), ('the fuel was woefully short', 'bowers_log'), ('a full ration', 'wilson_party')],
      claims=['c191', 'c195', 'c202', 'c206', 'c207', 'c208', 'c919', 'c906', 'c212', 'c249', 'c485']),
    dict(nodeId='bowers_log', parentId='bowers_stores', role='LOGISTICS', title='Minus forty, and a surface like sand',
      summary="Minus seventeen and a surface like desert sand on 19 February; minus thirty-three to below minus forty from the 27th, minus forty-one and a half on 1 March, light airs from the north; on the 3rd woolly crystals on the snow; three and a half miles in four and a half hours on the 4th; yesterday a blizzard from west-north-west.",
      transcript=[
        "Sir, the log since we came down on to the Barrier.",
        "On the nineteenth of February it was minus seventeen at the night camp, and we struggled out four point six miles over a surface like desert sand.",
        "On the twenty-seventh it was minus thirty-three when we got up, with a minimum of minus thirty-seven.",
        "The next night the thermometer went below minus forty.",
        "On the first of March the minimum was minus forty-one and a half.",
        "The light airs came from the north, and kept us horribly cold.",
        "On the third the surface was coated with woolly crystals, too firmly fixed for the wind to remove, and the friction on the runners was impossible.",
        "On the fourth it was covered with sandy frostrime, and we covered three and a half miles in four and a half hours.",
        "That day the temperature was on the minus twenty, for the moment.",
        "Yesterday it was calm at breakfast, but the wind came from west-north-west as we broke camp, and rapidly grew in strength.",
        "After half an hour none of us could go on facing it, and we camped here.",
      ],
      map=(-81.6, 170.5, 1.8, 'WEATHER', CAMP['lat'], CAMP['lon'], 'The blizzard camp'),
      anchors=[('woolly crystals', 'bowers_road'), ('none of us could go on', 'oates_ask')],
      claims=['c909', 'c196', 'c198', 'c201', 'c916', 'c205', 'c455', 'c457', 'c921']),
    dict(nodeId='bowers_road', parentId='bowers_stores', role='LOGISTICS', title='The road home, and no dogs',
      summary="Shambles Camp and its horsemeat on 18 February; the old pony-tracks on the 21st; the track lost on the 22nd and found again by angles and a lunch cairn on the 23rd; on the line of cairns that day. The dogs, hoped for at Mount Hooper, have not come. One Ton's cairn is at 79 degrees 29 minutes; Hut Point lies beyond.",
      transcript=[
        "Sir, the road.",
        "We came down to Shambles Camp on the eighteenth of February, and there was plenty of horsemeat there.",
        "On the twenty-first we passed the last pony walls, and ended the march on our old pony-tracks.",
        "On the twenty-second we lost the faint track at once, in a very fresh wind from the south-east with strong surface drift.",
        "Next day I took a round of angles, and with the chart we made out that we were inside our tracks.",
        "Then I saw an old double lunch cairn, and the theodolite telescope confirmed it.",
        "That day we came on to the regular line of cairns.",
        "We have talked often of meeting the dogs, where and when.",
        "We hoped against hope that the dogs had been to Mount Hooper.",
        "The dogs have evidently failed.",
        "One Ton Camp lies in seventy-nine degrees twenty-nine south; when it was built, the cairn stood more than six feet high, with a flagstaff and a black flag.",
        "Beyond it is Hut Point, where we started on the third of November.",
      ],
      map=(-80.6, 169.9, 1.5, 'NONE', ONE_TON['lat'], ONE_TON['lon'], 'One Ton Camp'),
      anchors=[('the regular line of cairns', 'bowers_log'), ('meeting the dogs', 'bowers_stores')],
      claims=['c157', 'c912', 'c189', 'c515', 'c910', 'c911', 'c197', 'c210', 'c212', 'c249', 'c391', 'c481']),
  ],
  features=[
    dict(featureId='camp_blizzard', kind='WORKS', label='Blizzard camp, 10 March', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='TENT', basis='RECONSTRUCTED'), position=CAMP, overlays=[], claims=['c457', 'c921', 'c212']),
    dict(featureId='depot_hooper', kind='WORKS', label='Mount Hooper Depot: short all round', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=HOOPER, overlays=[], claims=['c485', 'c212']),
    dict(featureId='depot_middle', kind='WORKS', label='Middle Barrier Depot: oil short', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=MIDDLE, overlays=[], claims=['c486', 'c202']),
    dict(featureId='depot_southern', kind='WORKS', label='Southern Barrier Depot: oil short', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=SOUTHERN, overlays=[], claims=['c487', 'c191']),
    dict(featureId='camp_shambles', kind='SITE', label='Shambles Camp: horsemeat', allegiance='FRIENDLY', confidence='PROBABLE', position=SHAMBLES, overlays=[], claims=['c490', 'c157']),
    dict(featureId='site_gateway', kind='SITE', label='The Gateway', allegiance='NEUTRAL', confidence='CONFIRMED', position=GATEWAY, overlays=[], claims=['c490']),
    dict(featureId='depot_lower', kind='WORKS', label='Lower Glacier Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=LOWER, overlays=[], claims=['c491']),
    dict(featureId='zone_evans', kind='ZONE', label='Where Evans died, 17 February', allegiance='FRIENDLY', confidence='PROBABLE', position=EVANS, radiusKm=10, overlays=[], claims=['c513', 'c153']),
    dict(featureId='depot_one_ton', kind='WORKS', label='One Ton Camp', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=ONE_TON, overlays=[], claims=['c249', 'c391']),
    dict(featureId='site_hut_point', kind='SITE', label='Hut Point', allegiance='FRIENDLY', confidence='CONFIRMED', position=HUT, overlays=[], claims=['c481']),
    dict(featureId='route_back', kind='ROUTE', label='Down the Barrier on the cairns', allegiance='FRIENDLY', confidence='PROBABLE', path=BACK, overlays=[], claims=['c912', 'c911', 'c191', 'c202', 'c212', 'c457']),
    dict(featureId='route_ahead', kind='ROUTE', label='On to One Ton and Hut Point', allegiance='FRIENDLY', confidence='PROBABLE', path=AHEAD, overlays=[], claims=['c249', 'c485', 'c481']),
  ],
  gate=dict(
    prompt="Sir, Captain Oates has as good as asked for advice. What are your orders?",
    claims=['c217', 'c218', 'c224', 'c225', 'c229', 'c234', 'c237', 'c236', 'c164', 'c554', 'c267', 'c565'],
    choices=[
      dict(choiceId='march_together', label="Urge Oates to march as long as he can, go on together, and have Wilson hand each man the means of ending his troubles", isHistorical=True,
        rationale="Oates cannot pull and his foot is worse. The allowance was short all round at Mount Hooper, the fuel is low, and the next food is at One Ton Camp. Wilson has been doctoring his feet.",
        outcome="This is what Scott did. 'Nothing could be said but to urge him to march as long as he could,' he wrote. He 'practically ordered' Wilson to hand over the means of ending their troubles, so that any of them might know how: each had thirty opium tabloids, and Wilson was left with a tube of morphine. After the forenoon's march that day Scott reckoned seven days' food and about 55 miles to One Ton that night: '6 × 7 = 42', thirteen miles short even if things got no worse. They made 6.9 miles that day; next day Scott wrote that Oates's hands as well as his feet were pretty well useless. At lunch on the 14th or 15th Oates said he could not go on and proposed to be left in his sleeping-bag; 'that we could not do', and he came on. In the entry he headed 16 or 17 March Scott wrote that the morning before, in a blizzard, Oates had said 'I am just going outside and may be some time', and that they had not seen him since.",
        claims=['c217', 'c218', 'c219', 'c221', 'c224', 'c225']),
      dict(choiceId='leave_oates', label="Leave Oates in this camp, and march for One Ton with three", isHistorical=False,
        rationale="Oates cannot pull, and he keeps the party waiting each morning until the warmth of breakfast is partly lost, and again at lunch. The allowance was short all round at Mount Hooper, and the next food is at One Ton Camp.",
        outcome="The record does not show this course weighed on 11 March: it is posed by this project. Oates himself proposed it at lunch on the 14th or 15th, Scott recorded, and 'that we could not do'. Of Edgar Evans, Scott wrote later that 'the safety of the remainder seemed to demand his abandonment', but that he died first, and they did not leave him till two hours after his death. In a letter that Cherry-Garrard prints he wrote 'We could have come through had we neglected the sick': that is Scott's own judgement. After Oates's death the three got within 11 miles of the depot and were held in the tent by a blizzard. No named author assesses what three men leaving Oates on 11 March would have met: the outcome is unknowable.",
        claims=['c224', 'c227', 'c228', 'c234', 'c237', 'c209', 'c215', 'c212', 'c249']),
      dict(choiceId='wait_dogs', label="Lie up in this camp and wait for the dogs to come south", isHistorical=False,
        rationale="The party has talked of meeting the dogs, and hoped against hope that they had been to Mount Hooper. Oates cannot pull, and the allowance was short all round at Mount Hooper.",
        outcome="The record does not show this course weighed: it is posed by this project. No dogs were coming. Cherry-Garrard and Dimitri had reached One Ton with the dogs on 4 March (by Atkinson's report; the night of the 3rd by Cherry-Garrard's), and on 10 March, after six days there of which Cherry-Garrard says the weather made travelling south on four either impossible or hopeless for seeing another party, depoted two weeks' provisions and started back. They reached Hut Point on 16 March and reported no sign of the polar party. Atkinson and Keohane started south on 26 March and turned back near Corner Camp on the 30th. On 19 March Scott recorded two days' food but barely a day's fuel. No named author assesses what lying up on 11 March would have brought: the outcome is unknowable.",
        claims=['c254', 'c251', 'c255', 'c252', 'c257', 'c258', 'c585', 'c586', 'c233', 'c197', 'c210', 'c209', 'c212']),
    ],
    historicalOutcome="Scott urged Oates to march as long as he could, and had Wilson hand over the means of ending their troubles: thirty opium tabloids each, and a tube of morphine. At lunch on the 14th or 15th Oates proposed to be left in his sleeping-bag, and the others would not. The next morning, in a blizzard, he said 'I am just going outside and may be some time', and went out; Scott's entry telling it is headed 16 or 17 March. He was not seen again. At No. 14 pony camp, two pony marches from One Ton, they left the theodolite, a camera and Oates's sleeping-bags, and kept the diaries and the geological specimens 'carried at Wilson's special request'. They got within 11 miles of the depot and were held in the tent by a blizzard; Scott's last entry is dated 29 March. He wrote to Barrie that they had intended to finish themselves when things proved like this, but had decided to die naturally in the track. The search party found the tent eleven miles due south of One Ton on 12 November 1912, with the bodies of Scott, Wilson and Bowers in it. Two days later it found Oates's sleeping-bag on the old pony walls, 26 miles from One Ton; a further search found no body.",
    groundTruth=[
      dict(believed="The dogs, hoped for at Mount Hooper, had evidently failed.",
        actual="Cherry-Garrard and Dimitri had waited at One Ton with the dogs since 4 March (the night of the 3rd by Cherry-Garrard), through weather that on four days of six, he says, made travelling south impossible or hopeless for seeing another party, and on 10 March depoted two weeks' provisions and turned for home. Atkinson wrote that the dogs were meant merely to hasten the party's return, by no means as a relief, and Cherry-Garrard's orders said Scott wanted the dogs not risked; Turney (2017) quotes orders in Wilson's sketchbook to try to meet the party about 1 March in 82 degrees or 82 degrees 30 minutes south.",
        claims=['c212', 'c254', 'c251', 'c255', 'c252', 'c571', 'c570', 'c618']),
      dict(believed="Oil was short at the Southern Barrier, Middle Barrier and Mount Hooper depots, and nobody could say why.",
        actual="In his Message to the Public Scott wrote of 'a shortage of fuel in our depots for which I cannot account'. The 1913 editor, citing Atkinson, put it down to volatile oil escaping through the stoppers, whose leather washers had perished in the great cold, and Cherry-Garrard to the perishing of the washers. The editor's note adds from Atkinson that of eight tins put out in September 1911 for a Cape Crozier depot, three were found empty in December 1912.",
        claims=['c191', 'c202', 'c645', 'c414', 'c601', 'c415']),
      dict(believed="At Mount Hooper the allowance was short all round, and the next depot was One Ton Camp.",
        actual="After the forenoon's march that day Scott reckoned seven days' food and about 55 miles to One Ton that night: six miles a day for seven days made 42, thirteen miles short even if things got no worse. They made 6.9 miles that day. They got within 11 miles of the depot and were held in the tent by a blizzard; by the Message to the Public they had fuel for one last meal and food for two days. Scott's last entry, of 29 March, still gives the depot as 11 miles away.",
        claims=['c212', 'c485', 'c249', 'c219', 'c221', 'c234', 'c646', 'c238']),
      dict(believed="None of them had expected such low temperatures.",
        actual="Simpson (1919) judged the temperatures the polar party met abnormally low. Fogt and others (2017) found late February and March 1912 unusual but not record cold. Cherry-Garrard (1922) came to think such conditions normal.",
        claims=['c208', 'c469', 'c476', 'c473']),
      dict(believed="Oates had asked Wilson if he had a chance, and Wilson had to say he did not know.",
        actual="At lunch on the 14th or 15th Oates proposed to be left in his sleeping-bag. The next morning he walked out into a blizzard. The search party's note put his death about 18 miles south of the last tent; his sleeping-bag was found on the old pony walls 26 miles from One Ton, the theodolite inside it.",
        claims=['c213', 'c224', 'c225', 'c664', 'c267']),
    ],
    map=dict(
      map=(-79.2, 169.4, 2.4, 'NONE', LAST_CAMP['lat'], LAST_CAMP['lon'], 'The last tent'),
      corrections=[
        dict(featureId='depot_one_ton', verdict='AS_PLOTTED', note="Cherry-Garrard and Dimitri waited here with the dogs from 4 to 10 March and left two weeks' provisions; Atkinson wrote that One Ton then held man provisions for five men for over a month.", claims=['c254', 'c255', 'c581']),
        dict(featureId='camp_blizzard', verdict='AS_PLOTTED', note="After the discussion on 11 March the party marched on, and made 6.9 miles that day.", claims=['c221']),
        dict(featureId='depot_hooper', verdict='AS_PLOTTED', note="The 1913 editor, citing Atkinson, put the shortages down to oil escaping through stoppers whose leather washers had perished; Scott wrote he could not account for them.", claims=['c414', 'c645']),
      ],
      unplotted=[
        dict(featureId='gt_last_tent', kind='WORKS', label='The last tent, found 12 November 1912', allegiance='FRIENDLY', confidence='CONFIRMED', work=dict(kind='TENT', basis='RECONSTRUCTED'), position=LAST_CAMP, overlays=[], note="Found eleven miles due south of One Ton Depot, with the bodies of Scott, Wilson and Bowers.", claims=['c164', 'c554']),
        dict(featureId='gt_oates_bag', kind='SITE', label="Oates's sleeping-bag", allegiance='FRIENDLY', confidence='PROBABLE', position=OATES_BAG, overlays=[], note="Found on 14 November 1912 on the old pony walls 26 miles from One Ton, with the theodolite inside.", claims=['c267']),
        dict(featureId='gt_atkinson_turn', kind='SITE', label='Atkinson turns back, 30 March', allegiance='FRIENDLY', confidence='PROBABLE', position=CORNER, overlays=[], note="Atkinson and Keohane, out from Hut Point on 26 March, turned back near Corner Camp and left most of a week's provisions there.", claims=['c585', 'c586']),
      ])),
  editorialNote=(
    "The reports are reconstructions in English from the party's own record, for these weeks almost wholly Scott's journal (Scott's Last Expedition, 1913), put in the three men's mouths. Wilson's diary as Cherry-Garrard prints it stops on 19 February, Bowers's in January, and Oates left no free diary of these days. Evans's death is told from Wilson's diary (about ten at night; Scott has half past midnight). Oates says only what the journal records of his feet and of his question to Wilson; his hands are first recorded on 12 March. "
    "The moment is the discussion after breakfast on 11 March, in the camp pitched after half an hour's march on the 10th, a little beyond the Mount Hooper depot. Scott's reckoning of seven days' food and about 55 miles to One Ton was written after that day's forenoon march, so it appears only after the order. "
    "Neither leaving Oates nor lying up for the dogs is recorded as weighed on 11 March: both are posed by this project, and their outcomes are unknowable. Oates asked to be left only on the 14th or 15th; the entry telling his going out is headed 16 or 17 March and puts it the morning before. Whether the tabloids or the morphine were used was not found in any free source. "
    "Scott prints his Barrier distances without units: they are given as printed. From 20 February his weekday names run a day behind his dates; dates are used as printed. The dog orders, the leather washers and whether the cold was abnormal appear only after the order, attributed. Ages are from reference works; all voices are en-GB. "
    "The papers on the table are reconstructions from the journals, in their words and units (degrees Fahrenheit). The photographs are public domain, all of 1911 but the one of the five at the Pole (18 January 1912); none shows the return. The medicine chest is a Wellcome Collection photograph of a museum object (CC BY 4.0), not the polar party's case, its contents not stated. Wind and drift outlines are reconstructions; their kind, time, place and direction are Scott's. "
    "Under the plots lies Shackleton's General Map of 1909 (Library of Congress), fitted to 2.6 km (hold-out points 1.0 to 5.2 km); whether Scott carried it is not recorded. "
    "The chart's ice, rock and crevasses are today's open data, its relief REMA's model of today's surface, drawn to the Pole; the Barrier's edge is not where it stood in 1912. Depots fixed only by a latitude, the camps, the place Evans died and both routes are put on the outward line of march, longitudes from the 1913 track chart, and are approximate. The skin is a placeholder drawn for war."),
)
