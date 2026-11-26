# Coordinates: research/rorkes_drift_1879__common/gazetteer.md (copied to research/rorkes_drift_1879__zulu/gazetteer.md).
KWAJIM = dict(lat=-28.3579, lon=30.5365)          # Rorke's Drift mission: OSM node 7201124054
ISANDLWANA = dict(lat=-28.3517, lon=30.6517)      # the hill: OSM node 10669819694
SOTHONDOSE = dict(lat=-28.3883, lon=30.6150)      # Fugitives' Drift: point of the Buffalo, good to about 1 km
BATSHE_MOUTH = dict(lat=-28.3517, lon=30.5718)    # Batshe / Buffalo confluence
BATSHE_VALLEY = dict(lat=-28.3095, lon=30.5946)   # Batshe stream abreast of Ngedla
DRIFT = dict(lat=-28.3463, lon=30.5378)           # the Buffalo at Rorke's Drift (modern bridge; the 1879 drift is not mapped)
ISIPEZI = dict(lat=-28.3917, lon=30.8567)         # Siphezi hill: OSM node 6255289042
ONDINI = dict(lat=-28.3253, lon=31.4603)          # oNdini: OSM node 262714315
SHIYANE = dict(lat=-28.3569, lon=30.5481)         # iShiyane / Oscarberg: OSM node 11936579347
HELPMEKAAR = dict(lat=-28.4461, lon=30.4203)      # OSM node 262706980
MANGENI = dict(lat=-28.4621, lon=30.7670)         # Mangeni Falls: OSM node 2689692104
# Between the Ngwebeni stream point (-28.3100, 30.7364) and a point four miles due east of Isandlwana: see gazetteer.md.
BIVOUAC = dict(lat=-28.3250, lon=30.7280)
# The Buffalo (Mzinyathi) from above Rorke's Drift to below Sothondose's drift: vertices of the terrain file's river line.
RIVER = [dict(lat=a, lon=b) for a, b in [
    (-28.2932, 30.5224), (-28.3090, 30.5309), (-28.3164, 30.5122), (-28.3225, 30.5002), (-28.3314, 30.5043), (-28.3324, 30.5170),
    (-28.3344, 30.5308), (-28.3408, 30.5344), (-28.3458, 30.5385), (-28.3486, 30.5415), (-28.3466, 30.5490), (-28.3408, 30.5605),
    (-28.3396, 30.5665), (-28.3411, 30.5685), (-28.3517, 30.5718), (-28.3572, 30.5750), (-28.3643, 30.5842), (-28.3705, 30.5866),
    (-28.3807, 30.5812), (-28.3827, 30.5853), (-28.3811, 30.5941), (-28.3792, 30.5995), (-28.3829, 30.6059), (-28.3883, 30.6150),
    (-28.3889, 30.6234), (-28.3951, 30.6281), (-28.4046, 30.6293), (-28.4080, 30.6362), (-28.4147, 30.6355), (-28.4137, 30.6194),
    (-28.4200, 30.6053), (-28.4276, 30.5939), (-28.4368, 30.5915)]]

SPEC = dict(
  factionName='Zulu reserve at the Mzinyathi (Prince Dabulamanzi kaMpande)',
  commanderTitle="Zulu prince with the army's reserve, half-brother of King Cetshwayo",
  setting=dict(location="The Zulu bank of the Mzinyathi (Buffalo) river, between Sothondose's drift and the mouth of the Batshe",
               localTime='Afternoon, after the camp at Isandlwana has been carried', dateLabel='22 January 1879'),
  theaterId='ZULULAND_BORDER', accentPool=['en-ZA'],
  advisors=[
    dict(role='OPS', rank='inKosi', name='Mavumengwana kaNdlela', post='Joint commander of the army; principal induna of the uThulwana. Recorded with the reserve as it moved round Isandlwana, not at the river', age=49,
         claims=['c287', 'c288', 'c291']),
    dict(role='INTEL', rank='inDuna', name='Vumandaba kaNtati', post="The king's attendant (inceku); senior induna of the uMcijo; the induna heard at the river, by Bishop Colenso's inference", age=61,
         claims=['c017', 'c293', 'c294']),
  ],
  nodes=[
    dict(nodeId='ops_river', role='OPS', title='The reserve has reached the river without fighting',
      summary="The camp is carried. The Undi and the uDloko, held back in a circle and led round the north of Isandlwana, have not fought. They are following the fugitives to the Mzinyathi, and Natal lies beyond it. Mavumengwana is recorded with the reserve as it moved round Isandlwana, not at the river.",
      transcript=[
        "Prince, the camp under Isandlwana is carried.",
        "This morning no attack was intended, on account of the state of the moon.",
        "When the other regiments sprang up and charged, the Undi and the uDloko formed a circle and remained where they were.",
        "Ntshingwayo and I were with them, and several of the king's brothers.",
        "With those two corps we bore away to the north-west, keeping on the northern side of Isandlwana, unseen by the white men.",
        "The regiments are mixed up: a portion is pursuing the fugitives down to the Mzinyathi, and the remainder is plundering the camp.",
        "The men of the Undi have come up fresh and are driving the fugitives to Sothondose's drift.",
        "The other reserve regiments, meaning to cut them off, are making for the point where the Batshe flows into the river.",
        "There is a long line of stragglers making, as we suppose, for Jim's house.",
        "The river is in spate.",
        "The men of the reserve complain that they have had no opportunity of taking part in the battle.",
        "Across the water is Natal: hear first what the king said of crossing it.",
      ],
      map=(-28.368, 30.594, 7, 'ENEMY_DISPOSITIONS', -28.3883, 30.6150, "Sothondose's drift"),
      anchors=[("Jim's house", 'intel_jim'), ('what the king said of crossing it', 'intel_orders'), ('no opportunity of taking part in the battle', 'ops_regiments'), ('no attack was intended', 'ops_march')],
      claims=['c314', 'c019', 'c267', 'c028', 'c291', 'c297', 'c034', 'c262', 'c261', 'c282', 'c299', 'c263']),
    dict(nodeId='intel_orders', parentId='ops_river', role='INTEL', title="The king's word, and how the army carries it",
      summary="An induna at the river called his men back: the king is not invading, only defending the land of the Zulus. That he was Vumandaba is Bishop Colenso's inference from a second-hand report. One account of the king's address at Nodwengu has him give leave to follow the column into Natal if the river allowed.",
      transcript=[
        "Prince, I am the king's attendant, and have called my men back from the water.",
        "I shouted to them: has he said you were to cross?",
        "He is not invading.",
        "He is only defending the land of the Zulus.",
        "When the young warriors talked of crossing into Natal, before the war, the king had no wish to invade it and would not allow them.",
        "He wished it plain that the English are the aggressors, and told Ntshingwayo to engage them, if he could, in a way that showed it.",
        "He instructed his commanders to let the English fire first.",
        "Yet his words at Nodwengu on the seventeenth are also carried in another form.",
        "As it is repeated, he said: go against the column at Rorke's Drift and drive it back into Natal, and, if the state of the river will allow, follow it up through Natal, right up to the Drakensberg.",
        "Nor did he hamper his generals with particular instructions: they were to drive back the columns and act as they thought best.",
        "But he warned them against the entrenched positions of the white men, which are to be passed by.",
      ],
      map=(-28.372, 30.575, 5, 'NONE', -28.3883, 30.6150, 'The Mzinyathi: Natal beyond'),
      anchors=[('the entrenched positions of the white men', 'intel_jim'), ('his words at Nodwengu on the seventeenth', 'ops_march'), ('drive back the columns', 'ops_river')],
      claims=['c293', 'c294', 'c021', 'c271', 'c278', 'c018', 'c302', 'c269']),
    dict(nodeId='ops_regiments', parentId='ops_river', role='OPS', title='Four regiments of ringed men',
      summary="The reserve is the Undi corps (the uThulwana with the iNdlondlo and iNdluyengwe) and the uDloko. One reckoning of the army as it marched gives an 'Ulundi corps' of about three thousand and the uDloko about one thousand. They are men with rings, and fresh.",
      transcript=[
        "The reserve is the Undi corps and the uDloko.",
        "The Undi is the uThulwana, with the iNdlondlo and the iNdluyengwe, which Mpande incorporated into it.",
        "The king himself was enrolled in the uThulwana, as you were, Prince, and I am its principal induna.",
        "Its men are about forty-five years old, and carry white shields with small red spots.",
        "The iNdlondlo are some three years younger.",
        "The iNdluyengwe are the youngest, men of about thirty-three, and their shields are black with white spots on the lower half.",
        "The uDloko are of an age with the iNdlondlo, and carry red shields with white patches, or plain white.",
        "When the army left Nodwengu the Ulundi corps was reckoned at about three thousand strong and the uDloko at about one thousand.",
        "These are men with rings.",
        "They came up fresh when the camp was taken.",
        "The regiments that fought at Isandlwana are as tired as the Englishmen.",
        "The reserve complains that it has had no opportunity of taking part in the battle.",
      ],
      map=(-28.370, 30.594, 9, 'NONE', -28.3517, 30.5718, 'Mouth of the Batshe: reserve regiments'),
      anchors=[('When the army left Nodwengu', 'ops_march'), ('The king himself', 'intel_orders'), ('are as tired as the Englishmen', 'ops_river')],
      claims=['c005', 'c004', 'c002', 'c011', 'c288', 'c059', 'c060', 'c062', 'c061', 'c063', 'c263', 'c297', 'c298']),
    dict(nodeId='ops_march', parentId='ops_river', role='OPS', title='Five days from Nodwengu',
      summary="The army left Nodwengu on the 17th under orders to march slowly, moved in two columns from the 19th, and lay last night under the Nqutu hill about four miles from Isandlwana, the reserve on the left.",
      transcript=[
        "The army left Nodwengu late on the afternoon of the seventeenth, after the king had addressed it.",
        "He told us to march slowly, so as not to tire ourselves.",
        "That night we lay on the west bank of the White Mfolozi, about six miles on, and the next day we marched about nine miles more.",
        "On the nineteenth the army divided into two columns, marching within sight of each other.",
        "Ntshingwayo had the left column, and I commanded the other.",
        "On the twentieth we slept by the Isipezi hill.",
        "Yesterday, keeping away to the eastward, we occupied a valley under the spurs of the Nqutu hill, about four miles from Isandlwana.",
        "The Undi corps and the uDloko had the left of that encampment.",
        "We have been well fed during the whole march, the scouts driving in cattle and goats.",
        "Today the ceremonies that go before an action had not been performed when the fighting began.",
        "The reserve was held back in its circle.",
      ],
      map=(-28.37, 31.03, 1.3, 'NONE', -28.3250, 30.7280, 'Bivouac of the 21st'),
      anchors=[('after the king had addressed it', 'intel_orders'), ('The Undi corps and the uDloko', 'ops_regiments'), ('held back in its circle', 'ops_river')],
      claims=['c018', 'c311', 'c054', 'c292', 'c053', 'c027', 'c005', 'c055', 'c056', 'c028']),
    dict(nodeId='intel_jim', parentId='ops_river', role='INTEL', title="Jim's house and the white men's crossing",
      summary="Across the river is kwa Jim, the old store of the trader Rorke, at the principal crossing on the Mzinyathi. The English column crossed there; the king's spies called it the strongest, with their general.",
      transcript=[
        "The place beyond the river is kwa Jim, Jim's, after the trader Rorke who lived there.",
        "His store stood at the drift across the Mzinyathi, and since January of last year it has been a Swedish mission station.",
        "His farm commands the principal crossing on the river.",
        "Sihayo's people in the Batshe valley have watched all the traffic entering Zululand by that drift, and reported to the king.",
        "At that drift this column of the English crossed the border, and on the twelfth it destroyed Sihayo's homestead, further up the Batshe valley.",
        "The king's spies told him that the column working out of Rorke's Drift was the strongest, and that the English general was with it.",
        "For that reason he sent the main army against it.",
        "I was of the delegation that heard the demands of the English in December.",
        "We hold that we can win against white men with firearms if we force them to give battle in the open field, outside their defences.",
        "The stragglers from the camp are thought to be making for that house.",
      ],
      map=(-28.340, 30.562, 8, 'ENEMY_DISPOSITIONS', -28.3579, 30.5365, 'kwa Jim'),
      anchors=[('reported to the king', 'intel_orders'), ('stragglers from the camp', 'ops_river'), ('the main army', 'ops_march')],
      claims=['c050', 'c301', 'c275', 'c296', 'c303', 'c270', 'c293', 'c052', 'c261']),
  ],
  features=[
    dict(featureId='site_camp', kind='SITE', label='Isandlwana: the camp, carried', allegiance='FRIENDLY', confidence='CONFIRMED', position=ISANDLWANA, overlays=[], claims=['c314', 'c297']),
    dict(featureId='zone_undi', kind='ZONE', label="The Undi, behind the fugitives", allegiance='FRIENDLY', confidence='PROBABLE', position=SOTHONDOSE, radiusKm=1.5, overlays=[], claims=['c297', 'c034']),
    dict(featureId='zone_reserve', kind='ZONE', label='Other reserve regiments', allegiance='FRIENDLY', confidence='PROBABLE', position=BATSHE_MOUTH, radiusKm=2, overlays=[], claims=['c262']),
    dict(featureId='site_kwajim', kind='SITE', label="kwa Jim (Jim's house)", allegiance='ENEMY', confidence='CONFIRMED', position=KWAJIM, overlays=[], claims=['c050', 'c261', 'c301', 'c270', 'c296']),
    dict(featureId='front_river', kind='FRONT', label='The Mzinyathi: Natal beyond', allegiance='NEUTRAL', confidence='CONFIRMED', path=RIVER, overlays=[], claims=['c018', 'c294']),
    dict(featureId='zone_stragglers', kind='ZONE', label="Stragglers, making for Jim's house (supposed)", allegiance='ENEMY', confidence='SUSPECTED', position=dict(lat=-28.374, lon=30.577), radiusKm=2.5, overlays=['ENEMY_DISPOSITIONS'], claims=['c261']),
    dict(featureId='zone_drift', kind='ZONE', label="The white men's crossing", allegiance='NEUTRAL', confidence='CONFIRMED', position=DRIFT, radiusKm=1, overlays=['ENEMY_DISPOSITIONS'], claims=['c296', 'c275']),
    dict(featureId='zone_batshe', kind='ZONE', label="Batshe valley: Sihayo's people", allegiance='FRIENDLY', confidence='CONFIRMED', position=BATSHE_VALLEY, radiusKm=3, overlays=['ENEMY_DISPOSITIONS'], claims=['c275', 'c303']),
    dict(featureId='zone_bivouac', kind='ZONE', label='Bivouac of the 21st, under the Nqutu hill', allegiance='FRIENDLY', confidence='CONFIRMED', position=BIVOUAC, radiusKm=4, overlays=[], claims=['c027']),
    dict(featureId='site_isipezi', kind='SITE', label='Isipezi hill: night of the 20th', allegiance='FRIENDLY', confidence='CONFIRMED', position=ISIPEZI, overlays=[], claims=['c053']),
    dict(featureId='zone_nodwengu', kind='ZONE', label='Nodwengu, near oNdini', allegiance='FRIENDLY', confidence='CONFIRMED', position=ONDINI, radiusKm=4, overlays=[], claims=['c018', 'c053']),
  ],
  gate=dict(
    prompt="The reserve stands at the Mzinyathi with the fugitives going over in front of it, Jim's house beyond, and two readings of the king's word. Prince, do the regiments cross?",
    claims=['c307', 'c077', 'c026', 'c164', 'c035', 'c038', 'c023', 'c305', 'c158', 'c039'],
    choices=[
      dict(choiceId='attack', label="Cross, and lead the regiments against Jim's house", isHistorical=True,
        rationale="Four regiments have not fought, and their men complain that they had no part in the battle. They are fresh, where the regiments that fought are tired. A line of stragglers is making, as is supposed, for Jim's house. As the king's words at Nodwengu are also carried, the army was to drive the column back into Natal and, if the river allowed, follow it up.",
        outcome="This was done. Laband says Dabulamanzi held no official command and asserted his royal status to lead the assault; the War Office Narrative says the regiments were commanded by him. Laband writes that fugitives reported 3,000 to 4,000 of the reserve crossing the Mzinyathi in two columns. Chard reports 500 or 600 coming round the hill south of the post at about 16:30 and running at its south wall, and the main body lining a ledge of rock and caves above it. Chard, who had the news at the ponts at about 15:15 and reached the post at about 15:30, found its two buildings being joined by walls of mealie bags and wagons. The hospital roof was fired after about 18:00; firing ceased about 04:00. Chard reckoned about 350 Zulu killed; the War Office Narrative counts about 400 bodies round the post; Laband says probably about 600 died; Mehlokazulu heard about 300. Laband gives the defenders as eight officers and 131 men, 35 of them sick, and 17 dead.",
        claims=['c263', 'c297', 'c298', 'c261', 'c018', 'c011', 'c014', 'c010', 'c032', 'c072', 'c074', 'c075', 'c076', 'c097', 'c175', 'c085', 'c310', 'c315', 'c309', 'c308', 'c316']),
      dict(choiceId='turn_back', label='Turn back at the river, as Vumandaba has turned his men', isHistorical=False,
        rationale="Vumandaba has called his own men back with the words that the king is not invading, only defending the land of the Zulus. The king wished the English to be seen as the aggressors, and warned his commanders against the entrenched positions of the white men. The camp is carried.",
        outcome="Part of the army did this. Bishop Colenso's note reports, at second hand, four wagon-drivers who heard an induna call his men back at the river; they name nobody, and 'it appears' Vumandaba is the Bishop's inference. In the note the drivers say they 'were saved by that alone'. The History of the Zulu War by Frances Colenso and Edward Durnford has the Zulus who crossed at Rorke's Drift called back by their officers with the words 'Against the orders of your king!', and names no witness. The deserter whose statement Mr Drummond took says the whole force moved back to its bivouac towards sunset, hastened by the sight of another English force, and that next morning the greater part dispersed to their homes with their plunder; the same statement has the Undi and the uDloko fighting all that night. No source consulted says how the king would have received regiments that came home without fighting; it is unknowable.",
        claims=['c294', 'c271', 'c269', 'c314', 'c312', 'c024', 'c313', 'c307']),
      dict(choiceId='raid', label="Cross, pass Jim's house by, and raid the Natal bank", isHistorical=False,
        rationale="The king's warning is against entrenched positions, which are to be passed by, not attacked. As his words at Nodwengu are also carried, the army may follow the column into Natal if the river allows. The men of the reserve want their part.",
        outcome="No source consulted records this course being weighed. Laband gives the reserve's objectives as to ravage the plain between the river and the Helpmekaar heights, as well as to snatch the depot. Norris-Newman, riding with Chelmsford's column on the morning of the 23rd, saw 'numerous evidences of burning kraals bordering the Buffalo river itself' and concluded that the Zulu force in sight had attacked the post and was on its way back 'after raiding the Border'; the inference is his, and he names no kraal or farm. The War Office Narrative has Major Spalding, coming from Helpmekaar with two companies, meet a body of Zulus at sunset about three miles from the post. Knight calls a strike across the border something the king's instructions prohibited. No source consulted assesses what a raid that left the post alone would have brought, or how the king would have judged it; it is unknowable.",
        claims=['c269', 'c018', 'c263', 'c300', 'c283', 'c151', 'c152', 'c272']),
    ],
    historicalOutcome="The reserve crossed and attacked the post, and failed. The deserter whose statement Mr Drummond took says the Undi and the uDloko went to plunder it and 'lost very heavily, after fighting all the afternoon and night'. Chard reports a large body of the enemy on the hills to the south-west at about 07:00 on the 23rd, falling back as Chelmsford's column came up at about 08:00. Bishop Schreuder passed on the Zulu version that Dabulamanzi, among the horsemen that morning, said his men were so tired that they would have bolted if attacked. The relieving troops killed the Zulu wounded they found round the post, as Knight and Laband both write. The narrative Captain Poole took down from Cetshwayo says the king had 'most imperfect news' of the fight: Dabulamanzi reported that he had stormed and taken 'the house', and admitted that he had suffered heavily. Laband says Dabulamanzi retired in disgrace to eZuluwini; Mthethwa says he was never reprimanded. Mehlokazulu's verdict in 1879 was: 'not a good general; he is too hasty'. Laband's own assessment is that the failure to take the depot did not change the strategic picture. Dabulamanzi was shot by Boers on 22 September 1886.",
    groundTruth=[
      dict(believed="The king's word, as Vumandaba gave it, was that he was not invading and only defending the land of the Zulus; as it was also repeated, the army might follow the column into Natal if the river allowed.",
           actual="The words at the river come from four wagon-drivers, whose statement of about a week later the Bishop of Natal reports at second hand. They name no induna: 'it appears' Vumandaba is the Bishop's inference. They are evidence that some men were turned back at the river, not of any exchange with Dabulamanzi. On the king's orders the sources still disagree. The deserter whose statement Mr Drummond took has the king say to follow the column through Natal. The narrative Captain Poole took down from Cetshwayo says his armies were not hampered with particular instructions, and that raids into Natal were not his programme. Bishop Colenso held that the king's principle from the first was to defend himself and not to invade Natal. Laband writes that the king insisted his armies were not to follow a victory with an invasion, and Knight that a strike across the border was prohibited by his instructions.",
           claims=['c294', 'c018', 'c302', 'c020', 'c022', 'c268', 'c272']),
      dict(believed="The king had warned his commanders against the entrenched positions of the white men, which were to be passed by.",
           actual="Jim's house was such a position by the time the reserve reached it: Chard found the buildings being loopholed and joined by walls of mealie bags and two wagons. The historians differ on how strong the warning was: Laband says the king categorically forbade attacks on any form of entrenchment, Knight that he gave a general admonishment to be wary of them. Mehlokazulu, speaking of Khambula two months later, gave the king's orders as 'not to attack the entrenchments, but pass them by', and said the king was very angry when the army attacked that laager.",
           claims=['c269', 'c271', 'c085', 'c306', 'c265']),
      dict(believed="A long line of stragglers was making, as the Zulus supposed, for Jim's house.",
           actual="Laband gives the garrison as eight officers and 131 men, 35 of them sick in the hospital. Chard had the news of Isandlwana at the ponts at about 15:15, an hour and a quarter before the first Zulus came in sight, and reports that about a hundred mounted men and the detachment of the Natal Native Contingent left the post before the attack.",
           claims=['c261', 'c316', 'c097', 'c032', 'c175', 'c134']),
      dict(believed="The Ulundi corps was reckoned at about three thousand and the uDloko at about one thousand when the army left Nodwengu.",
           actual="Those are the deserter's figures, and 'Ulundi corps' is his statement's name for the body. The War Office Narrative gives the Tulwana as 2,450 and a second corps, which it prints as 'Qikazi', as 1,220. Poole's note to Cetshwayo's account says fifty companies of the Undi, supported by part of the uDloko, crossed the Buffalo and attacked the post. Chard considered that about 3,000 attacked him; Laband has the fugitives report 3,000 to 4,000 crossing.",
           claims=['c063', 'c006', 'c008', 'c310', 'c010']),
      dict(believed="The reserve was fresh, and complained that it had had no part in the battle.",
           actual="By the next morning, in the Zulu version Bishop Schreuder passed on, Dabulamanzi said his men were so tired that they would have bolted if Glyn's column had attacked them. Chard reckoned about 350 of them killed, the War Office Narrative says about 400 bodies were found, Laband says probably about 600 died, and Mehlokazulu heard about 300.",
           claims=['c297', 'c263', 'c026', 'c310', 'c315', 'c309', 'c308']),
      dict(believed="Mavumengwana and Ntshingwayo were with the reserve when it left the bivouac, and the decision at the river was put to the prince.",
           actual="Who led the reserve across is disputed. The War Office Narrative says the regiments 'were commanded by Dabulamanzi'. Mitford, who visited him after the war, wrote in a book of 1883 that he 'never held an actual command at all', only a precedence by virtue of his rank. Laband says he held no official command and asserted his royal status to lead the assault. Mehlokazulu says the attack was led by Dabulamanzi and a second man whose name is printed 'Yumangwana' and whom no source consulted identifies. Laband says Mavumengwana returned to his chiefdom after Isandlwana.",
           claims=['c291', 'c014', 'c013', 'c295', 'c011', 'c304', 'c290']),
      dict(believed="The Undi was following the fugitives to Sothondose's drift, and the other reserve regiments were making for the mouth of the Batshe.",
           actual="That is Mehlokazulu's account, and he was not with the reserve. The War Office Narrative says only that the enemy crossed 'below Rorke's Drift'. Chadwick's tour notes of 1978 put the crossing about two miles downstream of Rorke's Drift, without a source. A Military History Journal article of 1979 reconstructs it differently, without footnotes: the uThulwana and the uDloko (it prints 'uDlobo') crossing at a bend of the river with linked arms, and the iNdluyengwe crossing in the wake of the fugitives. The accounts are not reconciled.",
           claims=['c297', 'c262', 'c031', 'c281', 'c113']),
    ],
    map=dict(
      map=(-28.395, 30.595, 3, 'NONE', -28.3579, 30.5365, "kwa Jim: Rorke's Drift"),
      corrections=[
        dict(featureId='site_kwajim', verdict='AS_PLOTTED', note="Jim's house was where the Zulus knew it to be, but it was a barricaded post: Laband gives eight officers and 131 men, 35 of them sick, and Chard reports the two buildings loopholed and joined by walls of mealie bags and wagons.", claims=['c316', 'c085']),
        dict(featureId='site_camp', verdict='AS_PLOTTED', note="The camp was plundered and then left. The deserter whose statement Mr Drummond took says the whole force moved back to the bivouac of the night before towards sunset, and the War Office Narrative has Chelmsford's column halt on the neck beside the camp at 20:30.", claims=['c313', 'c108']),
      ],
      unplotted=[
        dict(featureId='gt_chelmsford', kind='ZONE', label="Chelmsford's force, Mangeni valley, about 13:00", allegiance='ENEMY', confidence='CONFIRMED', position=MANGENI, radiusKm=3, overlays=[],
             note="The War Office Narrative puts Chelmsford at the site of a new camp in the Mangeni valley at about 13:00. His column bivouacked by Isandlwana at 20:30 and reached Rorke's Drift the next morning.", claims=['c105', 'c108']),
        dict(featureId='gt_shiyane', kind='SITE', label='Shiyane: the ledges the riflemen fired from', allegiance='FRIENDLY', confidence='CONFIRMED', position=SHIYANE, overlays=[],
             note="Laband says Zulu sharpshooters took position on the rocky ledges of Shiyane overlooking the post; Chard reports the main body lining a ledge of rock and caves, its fire badly directed but taking the post in reverse.", claims=['c078', 'c074']),
        dict(featureId='gt_helpmekaar', kind='SITE', label='Helpmekaar: the relief that turned back', allegiance='ENEMY', confidence='CONFIRMED', position=HELPMEKAAR, overlays=[],
             note="The War Office Narrative says Major Spalding set out from Helpmekaar with two companies, met a body of Zulus at sunset about three miles from the post, saw the mission house on fire and marched back.", claims=['c151', 'c152']),
      ])),
  editorialNote=(
    "The dialogue is reconstructed. No account of any discussion at the river is in the sources, and nearly everything known of the Zulu side was taken down by Europeans afterwards: a deserter's statement taken by a Mr Drummond and printed in The Times; Mehlokazulu's statement after his capture, printed by Norris-Newman; four wagon-drivers' words in Bishop Colenso's notes to Vijn's journal; Cetshwayo's account taken down by Captain Poole; Mitford's book of 1883; and the histories of Laband and Knight. "
    "The decision is put to Dabulamanzi, more than the sources establish: the Narrative says the regiments were commanded by him, Mitford that he never held a command, Laband that he held none officially. "
    "The words given to Vumandaba were stated by wagon-drivers who named no one and are reported by Bishop Colenso at second hand; that he was Vumandaba is the Bishop's inference ('it appears'), and the words show only that some men were turned back, not that anyone argued with Dabulamanzi. He was induna of the uMcijo, not of the reserve. Mavumengwana is recorded with the reserve as it moved round Isandlwana, not at the river. The rest of both reports is drawn from documented facts. Zibhebhu is left out: nothing verified puts him at the river. Both ages rest on Laband's approximate birth years. Zulu speakers are narrated in South African English, by convention. "
    "None of the three options is recorded as weighed. Turning back was done by part of the army; the raid is posed from Laband's summary of the reserve's aims and Norris-Newman's burning kraals. Where the reserve crossed is plotted as zones after Mehlokazulu, who was not with it. Regimental ages and shields are Laband's; strengths are the deserter's, who speaks of an 'Ulundi corps'. "
    "Left out as unsourced: the washing of spears, a horn formation at the post, captured rifles, a dawn salute, and what the reserve knew of the garrison. "
    "Archival: Dabulamanzi's portrait, cropped from a group photograph dated only 'before 1886' and identified only by its Wikimedia Commons description; a Rijksmuseum print of Isandlwana (CC0); and a British Library plate of 1882 of Zulu soldiers (public domain), not these regiments. Both prints are marked as made afterwards. Mavumengwana's and Vumandaba's portraits are AI-generated and marked so; no likeness was found. The flag is a modern, unofficial Wikimedia Commons design chosen by the project's owner: no flag of the kingdom of 1879 was found. The eighteen papers are redrawn in the sources' words, captioned with who took each down and when; later statements are quoted only for earlier things. No period map or weather picture is shown. Coordinates, roads, rivers and relief are modern open data. The plotting-room skin is a placeholder drawn for a later era."
  ),
)
