# terra_nova_buckley_1912__british: Scott under the moraine of Mount Buckley, 8 February 1912, after lunch.
# Coordinates: research/terra_nova_buckley_1912__british/gazetteer.md. Longitudes are degrees east.
CAMP = dict(lat=-84.975, lon=164.05)
BUCKLEY = dict(lat=-84.96559, lon=163.94146)
BUCKLEY_ISLAND = dict(lat=-84.95, lon=164.0)
DARWIN = dict(lat=-85.04865, lon=163.11827)
UPPER = dict(lat=-85.1167, lon=163.0667)
MID = dict(lat=-84.30, lon=169.70)
ICEFALL = dict(lat=-84.22, lon=169.90)
LOWER = dict(lat=-83.58, lon=171.00)
TURN = dict(lat=-87.5333, lon=160.54)
THREE = dict(lat=-86.9333, lon=161.17)
HALF = dict(lat=-88.4833, lon=159.55)
SOUTHERN = dict(lat=-89.4492, lon=160.9458)
POLE_CAMP = dict(lat=-89.99, lon=160.0)  # route vertex only
TENT = dict(lat=-89.975, lon=160.0)
POLE = dict(lat=-90.0, lon=160.0)
GLACIER_MID = dict(lat=-84.62, lon=166.9)
LAST_CAMP = dict(lat=-79.661, lon=169.52)

SPEC = dict(
  factionName='The polar party, British Antarctic Expedition',
  commanderTitle='Captain, Royal Navy; leader of the British Antarctic Expedition',
  setting=dict(location='Under the moraine of Mount Buckley, head of the Beardmore Glacier', localTime='Afternoon, after lunch at two o\'clock, out of the wind', dateLabel='8 February 1912'),
  theaterId='ROSS_BARRIER_TO_POLE', accentPool=['en-GB'], otherSide='The Norwegian party',
  advisors=[
    dict(role='INTEL', rank='Dr', name='Edward Wilson', post='Chief of the scientific staff; doctor and geologist to the polar party', age=39, claims=['c282', 'c284', 'c285', 'c708']),
    dict(role='OPS', rank='Captain', name='Lawrence Oates', post='6th (Inniskilling) Dragoons; in the polar party, on foot since the ponies', age=31, claims=['c288', 'c289', 'c047']),
    dict(role='LOGISTICS', rank='Petty Officer', name='Edgar Evans', post='Royal Navy; in charge of the sledges, tents, sleeping-bags and harness', age=35, claims=['c297', 'c298', 'c300', 'c302']),
    dict(role='WEATHER', rank='Lieutenant', name='Henry Bowers', post='Royal Indian Marine; stores, navigation and the meteorological log', age=28, claims=['c305', 'c307', 'c309', 'c046', 'c707', 'c708']),
  ],
  nodes=[
    dict(nodeId='wilson_rocks', role='INTEL', title='The moraine under Mount Buckley',
      summary="Out of the wind under cliffs of Beacon sandstone with coal seams in them: the formation Taylor lectured on in June, when he asked for leaves. Bowers brought dolerite from Mount Darwin this morning.",
      transcript=[
        "Sir, we are down at the moraine under Mount Buckley, and out of the wind at last.",
        "Above us stand perpendicular cliffs of Beacon sandstone, weathering fast, and carrying veritable coal seams.",
        "Taylor told us in his lecture of the fifth of June that Mount Buckley was sedimentary, with layers of coal between sandstone, and that it would be interesting to investigate the coal.",
        "He thought a fossil conifer wood had come from that formation, and said it would be better to get leaves, and to wrap fossils up for protection.",
        "Going up the glacier on the eighteenth of December, Wright found a bit of sandstone and a bit of black basalt among the wind-blown debris.",
        "This morning Birdie went on ski to Mount Darwin, since I cannot wear mine at present.",
        "He collected some dolerite, the only rock he could see on the nunatak.",
      ],
      map=(-85.0, 163.6, 40, 'NONE', CAMP['lat'], CAMP['lon'], 'The moraine under Mount Buckley'),
      anchors=[('since I cannot wear mine', 'wilson_men'), ('Birdie went on ski to Mount Darwin', 'oates_march'), ('the wind-blown debris', 'bowers_log')],
      claims=['c705', 'c121', 'c081', 'c082', 'c085', 'c115', 'c116']),
    dict(nodeId='wilson_men', parentId='wilson_rocks', role='INTEL', title='Evans going downhill, and three of five hurt',
      summary="Evans's fingers suppurate, his nose is very bad, and on the 4th, the day of his second fall into a crevasse, Scott found him becoming rather dull and incapable. Oates feels the cold most; his toes are blackening. Wilson's leg keeps him off ski; Scott's shoulder is hurt. Bowers is splendid.",
      transcript=[
        "As to the men, sir, Petty Officer Evans is the chief anxiety.",
        "By the thirty-first of January his finger-nails were all coming off, very raw and sore.",
        "Since the fifth his fingers have been suppurating, and his nose is very bad and rotten-looking.",
        "On the fourth he fell into a crevasse with you, his second fall, and he is becoming rather dull and incapable.",
        "This morning he was detached from the sledge.",
        "He is going steadily downhill, though things may mend for him on the glacier, and his wounds get some respite in warmer conditions.",
        "Captain Oates is feeling the cold and fatigue more than most of us: on the fourth his toes were blackening, and his nose and cheeks were dead yellow.",
        "I strained a tendon in my leg on the thirtieth of January, and I cannot wear my ski at present.",
        "You came a heavy fall on your shoulder on the second, which made three of the five of us injured.",
        "Lieutenant Bowers is splendid, full of energy and bustle all the time.",
      ],
      map=(-85.0, 163.6, 30, 'NONE', CAMP['lat'], CAMP['lon'], 'Camp under Mount Buckley'),
      anchors=[('detached from the sledge', 'evans_gear'), ('Captain Oates is feeling the cold', 'oates_march'), ('Lieutenant Bowers is splendid', 'bowers_stores')],
      claims=['c106', 'c688', 'c690', 'c102', 'c103', 'c117', 'c112', 'c702', 'c049', 'c105', 'c097', 'c115', 'c101', 'c701']),
    dict(nodeId='oates_march', parentId='wilson_rocks', role='OPS', title='Three weeks back from the Pole',
      summary="Twenty-seven days out to the Pole and twenty-one back, past the Norwegian tent and three depots. Off the plateau to the Upper Glacier Depot last night; this morning a cold run down, Evans detached; lunch at two in half a gale; then crevassed slopes in crampons down to the rocks.",
      transcript=[
        "Sir, it took us twenty-seven days to reach the Pole, and twenty-one days back.",
        "At the Pole we found the Norwegian tent, a small compact affair on a single bamboo, about a mile and a half from the Pole by our reckoning.",
        "Coming back we picked up the Southern Depot on the twentieth of January, the Half Degree Depot on the twenty-fifth, and the Three Degree Depot on the thirty-first.",
        "Last night we camped beside the Upper Glacier Depot at half past seven.",
        "This morning you sent Bowers on ski to Mount Darwin for rock.",
        "When he rejoined we skidded downhill pretty fast, the leaders on ski, Dr Wilson and I on foot alongside the sledge, and Evans detached.",
        "We lunched at two, well down towards Mount Buckley, in half a gale, and everybody very cold and cheerless.",
        "After lunch, pulling with crampons, we crossed very irregular steep slopes with big crevasses, and slid down towards the rocks.",
        "We have come on some miles since, and we are out of the wind.",
        "The day's run is nine point two miles.",
      ],
      map=(-87.5, 162.0, 1.4, 'ENEMY_DISPOSITIONS', CAMP['lat'], CAMP['lon'], 'Camp under Mount Buckley'),
      anchors=[('the Upper Glacier Depot', 'bowers_stores'), ('very irregular steep slopes', 'bowers_log'), ('Evans detached', 'evans_gear')],
      claims=['c108', 'c091', 'c503', 'c093', 'c508', 'c710', 'c111', 'c115', 'c117', 'c118', 'c441', 'c705', 'c113']),
    dict(nodeId='bowers_log', parentId='oates_march', role='WEATHER', title='Warmer, and the ice-falls below',
      summary="Minus eleven at the start, minus five at lunch, a strong cold wind and half a gale at lunch; the plateau's seven weeks of cold behind. Going up, the glacier gave pressure waves and an icefall by the Cloudmaker. Below lie the Cloudmaker and Lower Glacier Depots.",
      transcript=[
        "Sir, the log for today: minus eleven at the start, and minus five at lunch.",
        "The wind this morning was very strong and cold, and half a gale at lunch.",
        "The height here is six thousand two hundred and sixty feet.",
        "At the depot last night the temperature was higher, but there was a cold wind.",
        "On the fourth, at eight thousand six hundred and twenty feet, it was twenty degrees lower than when we passed there going out.",
        "On the plateau we had nearly seven weeks in low temperature, with almost incessant wind.",
        "On the seventeenth we crossed pressure waves, in places thirty feet from crest to hollow.",
        "On the sixteenth we found a long icefall right across our track, and made in for the Cloudmaker.",
        "The Cloudmaker Depot lies down by the Cloudmaker, and below it the Lower Glacier Depot, which we built on the eleventh of December.",
      ],
      map=(-84.35, 167.6, 5, 'WEATHER', ICEFALL['lat'], ICEFALL['lon'], 'Icefall by the Cloudmaker'),
      anchors=[('The Cloudmaker Depot', 'bowers_stores'), ('almost incessant wind', 'oates_march')],
      claims=['c113', 'c441', 'c703', 'c437', 'c108', 'c692', 'c691', 'c694', 'c491']),
    dict(nodeId='bowers_stores', parentId='bowers_log', role='WEATHER', title='A full day\'s biscuit short',
      summary="Eight days' food in hand on 1 February, on the one-seventh increase, and the party getting hungry. The Upper Glacier Depot's biscuit box was a full day's allowance short. The next food is the Cloudmaker Depot, laid on 18 December after snow in the night, and known then to be hard to pick up again.",
      transcript=[
        "Sir, as to food.",
        "On the first of February we had eight days' food in hand at full feeding, and we have opened out on the one-seventh increase.",
        "The extra food is certainly helping us, but we are getting pretty hungry.",
        "I rigged the Upper Glacier Depot on the twenty-second of December, with two half-weekly units for the return of the two parties, and all the crampons and glacier gear.",
        "Last night the biscuit box at the depot was short by a full day's allowance.",
        "There is great doubt how it came about, for we certainly have not over-issued allowances.",
        "This morning we started late, weighing the biscuit and rearranging matters.",
        "Lieutenant Evans's note there says his party passed through safely on the fourteenth of January, half a day longer between depots than we have been.",
        "The next food is the Cloudmaker Depot: three half-weekly units, under a red flag on a bamboo on a small mound, laid on the morning of the eighteenth of December.",
        "It had begun to snow in the night, and no bearings were taken till the morning, when only the base of the mountains on the west side was visible, and we knew we might have difficulty in picking it up again.",
      ],
      map=(-84.7, 166.4, 6, 'NONE', UPPER['lat'], UPPER['lon'], 'Upper Glacier Depot'),
      anchors=[('all the crampons and glacier gear', 'evans_gear'), ('we are getting pretty hungry', 'wilson_men')],
      claims=['c100', 'c698', 'c695', 'c109', 'c110', 'c114', 'c111', 'c696', 'c697']),
    dict(nodeId='evans_gear', parentId='wilson_men', role='LOGISTICS', title='Sledge and gear',
      summary="Evans has charge of every sledge, fitting, tent, bag and harness. The crampons came out of the depot; the party pulled in them after lunch. The bags are very wet.",
      transcript=[
        "Sledge and gear, sir.",
        "Every sledge, every sledge fitting, the tent, the sleeping-bags and the harness are my charge.",
        "The crampons and the glacier gear were left at the Upper Glacier Depot in December.",
        "We pulled in crampons on the steep slopes after lunch.",
        "The crampons are my invention, sir, and the ski shoes.",
        "The bags are getting very wet.",
        "I was detached from the sledge on the run down this morning.",
      ],
      map=(-85.0, 163.6, 45, 'NONE', CAMP['lat'], CAMP['lon'], 'Camp under Mount Buckley'),
      anchors=[('the Upper Glacier Depot in December', 'bowers_stores'), ('the steep slopes after lunch', 'oates_march')],
      claims=['c302', 'c695', 'c705', 'c700', 'c699', 'c117']),
  ],
  features=[
    dict(featureId='camp_buckley', kind='WORKS', label='Camp under Mount Buckley', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='TENT', basis='RECONSTRUCTED'), position=CAMP, overlays=[], claims=['c705', 'c113']),
    dict(featureId='zone_moraine', kind='ZONE', label='Moraine and sandstone cliffs', allegiance='NEUTRAL', confidence='CONFIRMED', position=dict(lat=-84.972, lon=163.98), radiusKm=3, overlays=[], claims=['c705', 'c121']),
    dict(featureId='site_darwin', kind='SITE', label='Mount Darwin: Bowers\'s rock', allegiance='NEUTRAL', confidence='CONFIRMED', position=DARWIN, overlays=[], claims=['c115', 'c116']),
    dict(featureId='depot_upper', kind='WORKS', label='Upper Glacier Depot', allegiance='FRIENDLY', confidence='CONFIRMED', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=UPPER, overlays=[], claims=['c494']),
    dict(featureId='depot_mid', kind='WORKS', label='Cloudmaker Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=MID, overlays=[], claims=['c696']),
    dict(featureId='depot_lower', kind='WORKS', label='Lower Glacier Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=LOWER, overlays=[], claims=['c491']),
    dict(featureId='zone_icefall', kind='ZONE', label='Icefall and pressure, 16 to 17 December', allegiance='NEUTRAL', confidence='PROBABLE', position=ICEFALL, radiusKm=14, overlays=[], claims=['c691']),
    dict(featureId='depot_three', kind='WORKS', label='Three Degree Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=THREE, overlays=[], claims=['c495']),
    dict(featureId='depot_half', kind='WORKS', label='Half Degree Depot', allegiance='FRIENDLY', confidence='CONFIRMED', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=HALF, overlays=[], claims=['c497']),
    dict(featureId='depot_southern', kind='WORKS', label='Southern Depot', allegiance='FRIENDLY', confidence='PROBABLE', work=dict(kind='DEPOT', basis='RECONSTRUCTED'), position=SOUTHERN, overlays=[], claims=['c499']),
    dict(featureId='tent_norwegian', kind='WORKS', label='Norwegian tent', allegiance='ENEMY', confidence='CONFIRMED', work=dict(kind='TENT', basis='RECONSTRUCTED'), position=TENT, overlays=['ENEMY_DISPOSITIONS'], claims=['c091', 'c503']),
    dict(featureId='route_back', kind='ROUTE', label='The way back from the Pole', allegiance='FRIENDLY', confidence='PROBABLE', path=[POLE_CAMP, SOUTHERN, HALF, TURN, THREE, UPPER, CAMP], overlays=[], claims=['c108', 'c494', 'c705']),
    dict(featureId='route_ahead', kind='ROUTE', label='Down the glacier', allegiance='FRIENDLY', confidence='PROBABLE', path=[CAMP, GLACIER_MID, MID, LOWER], overlays=[], claims=['c694', 'c491']),
  ],
  gate=dict(
    prompt="Sir, we are under the moraine of Mount Buckley, out of the wind, with the afternoon before us. What are your orders for the rest of the day?",
    claims=['c705', 'c121', 'c109', 'c112', 'c120', 'c152', 'c225', 'c164', 'c554', 'c162', 'c633', 'c177', 'c179'],
    choices=[
      dict(choiceId='geologise', label='Camp here, spend the rest of the day geologising, and carry what is found', isHistorical=True,
        rationale="The moraine lies under cliffs of Beacon sandstone carrying coal seams, the formation Taylor lectured on, and he asked for leaves. Out of the wind, the sick may mend in warmer conditions.",
        outcome="This is what Scott did. Wilson picked plant impressions out of the coal, among them a piece with beautifully traced leaves in layers, and that night a limestone with archaeocyathus; by Wilson's diary all geologised till supper, and the socks dried on the rocks. Next day at the end of Mount Buckley Wilson had half an hour more over the rocks. The specimens stayed on the sledge to the end, 'carried at Wilson's special request', Scott wrote in March. The search party found them in November 1912: 35 pounds by Atkinson's report, thirty by Cherry-Garrard's later account. Atkinson wrote that the party knew they were so much weight added to what they had to pull; Cherry-Garrard argued that the friction of the snow on the runners mattered, not the dead weight.",
        claims=['c121', 'c081', 'c082', 'c705', 'c702', 'c122', 'c123', 'c127', 'c129', 'c131', 'c159', 'c162', 'c557', 'c163', 'c166']),
      dict(choiceId='march_on', label='Strike on down the glacier for the Cloudmaker Depot at once, and collect nothing', isHistorical=False,
        rationale="Last night the biscuit box was a full day's allowance short, and the next food is the depot by the Cloudmaker, which we knew might be hard to pick up again. Evans is going steadily downhill.",
        outcome="The record does not show this course weighed: it is posed by this project. What lay on that road is known. On 9 February the party made about 13 miles; on the 10th Scott had two full days' food left and was certain they were within two outward marches of the depot, though their position was uncertain. On the 11th, 'the worst day we have had during the trip', Scott recorded 'the fatal decision to steer east', and that night three pemmican meals were made into four; on the 12th one meal remained. On the 13th Wilson saw the depot flag and they took up their three and a half days' food. No named author assesses what an afternoon's march on the 8th would have changed: it is unknowable.",
        claims=['c109', 'c694', 'c697', 'c112', 'c132', 'c137', 'c140', 'c141', 'c142', 'c143']),
      dict(choiceId='rest_men', label='Camp, but for the men: rest Evans and Oates, and add no weight to the sledge', isHistorical=False,
        rationale="Evans's fingers are suppurating, and on the 4th he was becoming rather dull and incapable; Oates's toes are blackening. Out of the wind, the sick may mend in warmer conditions, and nothing need be added to the load.",
        outcome="The record does not show this course weighed: it is posed by this project. Next day Scott wrote that all had felt very slack that morning, partly from the rise of temperature and partly reaction, that they must march to keep on the full ration, and that they wanted rest but were by no means worn out. Evans did not mend. On the 16th he collapsed, and he died on the night of the 17th, at half past midnight by Scott's journal, about ten at night by Wilson's diary. The editor of the journals put his dullness of the 4th down to concussion. Oates's toes were 'showing very bad indeed' on 2 March. No named author assesses what a rest under Mount Buckley would have done: it is unknowable.",
        claims=['c690', 'c103', 'c105', 'c702', 'c134', 'c135', 'c151', 'c152', 'c153', 'c104', 'c203']),
    ],
    historicalOutcome="Scott camped and spent the rest of the day geologising: the moraine, he wrote, was 'obviously so interesting'. Wilson's specimens went on with the sledge to the last camp. Edgar Evans died on the night of 17 February, and Oates walked out into a blizzard in the middle of March: Scott's entry, headed 16 or 17 March, puts it 'yesterday'. The search party found the tent eleven miles due south of One Ton Depot on 12 November 1912, with the bodies of Scott, Wilson and Bowers in it and 35 pounds of specimens on the sledge. In 1914 Seward described the Buckley leaves as Glossopteris, naming a new variety after Wilson, and wrote that their occurrence 300 miles from the Pole was 'a fact of the greatest interest'. Chaloner and Kenrick (2015) note that the party was apparently unaware of the leaves' identity or significance.",
    groundTruth=[
      dict(believed="Taylor had lectured that Mount Buckley was sedimentary, with coal between sandstone, that a fossil conifer wood seemed to come from it, and that leaves would be better.",
        actual="Wilson's specimens held Glossopteris: Seward (1914) described a new variety, Glossopteris indica var. Wilsoni, from Buckley Island. Arber reported that every plant specimen came from moraine material on the glacier face, not from rock in place.",
        claims=['c081', 'c082', 'c633', 'c181']),
      dict(believed="Evans was going steadily downhill, but things might mend for him on the glacier, his wounds getting some respite in warmer conditions.",
        actual="They did not. Evans collapsed on 16 February and died on the night of the 17th. The editor of Scott's journals put his dullness of the 4th down to concussion in that morning's fall.",
        claims=['c112', 'c702', 'c151', 'c152', 'c104']),
      dict(believed="The biscuit box at the Upper Glacier Depot was a full day's allowance short, and the next food lay at the depot by the Cloudmaker, which they knew might be hard to pick up again.",
        actual="By the night of the 12th one meal remained in the food bag and the depot was 'doubtful in locality'. Wilson saw its flag on the 13th.",
        claims=['c109', 'c697', 'c142', 'c143']),
      dict(believed="The two advance parties had left the Upper Glacier Depot in December at 190 pounds a man.",
        actual="The search party found 35 pounds of geological specimens on the sledge by Atkinson's report, thirty in Cherry-Garrard's 1922 account. Atkinson wrote that the party knew they were so much weight; Cherry-Garrard argued that the snow's friction on the runners mattered, not the dead weight.",
        claims=['c005', 'c162', 'c557', 'c163', 'c166']),
      dict(believed="Oates was feeling the cold and fatigue more than most, and on 4 February his toes were blackening.",
        actual="On 2 March he showed his feet, the toes 'showing very bad indeed'. On a morning of blizzard in the middle of March (Scott's entry headed 16 or 17 March puts it 'yesterday') he said 'I am just going outside and may be some time', and was not seen again.",
        claims=['c049', 'c105', 'c203', 'c225']),
    ],
    map=dict(
      map=(-84.6, 167.0, 1.0, 'ENEMY_DISPOSITIONS', CAMP['lat'], CAMP['lon'], 'Mount Buckley'),
      corrections=[
        dict(featureId='camp_buckley', verdict='AS_PLOTTED', note="The party camped here and geologised until supper; next day it went on along the moraine to the end of Mount Buckley.", claims=['c120', 'c127', 'c131']),
        dict(featureId='depot_mid', verdict='AS_PLOTTED', note="Found on 13 February, with one meal left in the food bag the night before; the party took up three and a half days' food.", claims=['c142', 'c143']),
        dict(featureId='zone_icefall', verdict='AS_PLOTTED', note="On 11 February, 'the worst day we have had during the trip', Scott wrote of 'the fatal decision to steer east'.", claims=['c140']),
        dict(featureId='tent_norwegian', verdict='AS_PLOTTED', note="Mr. Alexander's report on the observations, printed in Amundsen's book, gives Polheim's probable position roughly as 89 degrees 58.5 minutes south, 60 degrees east: about as far from the Pole as Scott reckoned the tent, on another meridian than the one this chart gives it.", claims=['c506']),
      ],
      unplotted=[
        dict(featureId='gt_buckley_island', kind='SITE', label='Buckley Island: Glossopteris', allegiance='NEUTRAL', confidence='CONFIRMED', position=BUCKLEY_ISLAND, overlays=[], note="Seward named Glossopteris indica var. Wilsoni from Buckley Island, at the head of the Beardmore.", claims=['c633']),
        dict(featureId='gt_last_camp', kind='WORKS', label='The last tent, found 12 November 1912', allegiance='FRIENDLY', confidence='CONFIRMED', work=dict(kind='TENT', basis='RECONSTRUCTED'), position=LAST_CAMP, overlays=[], note="Found eleven miles due south of One Ton Depot, with the specimens on the sledge.", claims=['c164', 'c162']),
      ])),
  editorialNote=(
    "The reports are reconstructions in English from the party's own record: Scott's journal as printed in Scott's Last Expedition (1913), and Wilson's, Bowers's and Lashly's diaries as Cherry-Garrard printed them in The Worst Journey in the World (1922). Bowers's printed diary ends in January; Oates and Edgar Evans left no free diary of these days, so their reports are drawn in plain service language from what Scott and Wilson recorded. "
    "The decision is Scott's own: out of the wind under the moraine he camped to geologise. No source records that marching on, or resting the sick without collecting, was weighed: both are posed by this project, and their outcomes are unknowable. The specimens' weight is known only from November 1912. "
    "The accounts disagree: Scott calls Bowers's Mount Darwin rock granite, Wilson dolerite; Evans died at half past midnight by Scott, about ten at night by Wilson; Atkinson gives 35 pounds of specimens, Cherry-Garrard thirty. That Evans's dullness was concussion is the 1913 editor's note. Distances are printed as Scott printed them, mostly without units. Ages are from reference works (Edgar Evans's birthday is 7 or 9 March 1876). All voices are en-GB. "
    "The photographs (Bowers, Wright, Ponting's library: Wikimedia Commons, the Library of Congress, the Alexander Turnbull Library) are public domain; those of 1911 show the glacier and the hauling as they looked, dated as made. The papers on the table are reconstructions from the journals in their words. Wind and snow outlines are reconstructions; the weather's kind, time and place are the journals'. "
    "Under the plots lie Shackleton's two maps of 1909 (Library of Congress), the best of this ground before Scott's own: the Southern Journey sheet fits the polar plane to 0.7 km (hold-out points 0.5 to 1.2 km), the General Map to 2.6 km (hold-out points 1.0 to 5.2 km); whether Scott carried either is not recorded. "
    "The chart is a polar sheet whose ice, rock and crevasses are today's open data, its relief and shading REMA, the Polar Geospatial Center's elevation model of today's surface (heights above the ellipsoid), drawn to the Pole; the Barrier's edge is not where it stood in 1911. Depots the journals fix only by a latitude, the camp and the ice-fall are put on the line of march, with longitude between the nearest printed fixes, and plotted as approximate; three camps of the way back follow the 1913 track chart's line. The depot by the Cloudmaker is described in Cherry-Garrard's words of 1922. The skin is a placeholder drawn for war."),
)
