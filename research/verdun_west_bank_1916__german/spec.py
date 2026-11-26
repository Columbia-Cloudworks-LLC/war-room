# Spec for verdun_west_bank_1916__german. Build: python3 research/verdun_1916__common/build.py verdun_west_bank_1916__german
# Coordinates: research/verdun_west_bank_1916__german/gazetteer.md
def P(lat, lon): return dict(lat=lat, lon=lon)
TOTER = P(49.2281, 5.2511); H304 = P(49.2252, 5.2077); FORGES = P(49.2625, 5.2915)
CUMIERES_BATT = P(49.232, 5.272); MARRE = P(49.195, 5.308); FORT_MARRE = P(49.1957, 5.3148)
VACHERAUVILLE = P(49.2207, 5.3596); FDOUAUMONT = P(49.2168, 5.4388); DOUAUMONT_VIL = P(49.2108, 5.4276)
POIVRE = P(49.2313, 5.3958); MOULAINVILLE = P(49.1623, 5.4964); CLERMONT = P(49.1068, 5.0712)
VERDUN = P(49.1589, 5.3867); METZ = P(49.1197, 6.1764); VAUX = P(49.2005, 5.4701)
# Works pass (November 2026). Lines the Reichsarchiv's sketches print are SURVEYED: their paths are copied from the traces in
# research/verdun_1916__common/works/traces/ by works_traces.py (thinned, never moved). Before the gate a traced line keeps the
# AT_THE_TIME claims that say the room knew a line ran there; in the gate it rests on the sheet's own claims (c407 onwards).
import importlib.util
_s = importlib.util.spec_from_file_location('works_traces', 'research/verdun_west_bank_1916__german/works_traces.py')
wt = importlib.util.module_from_spec(_s); _s.loader.exec_module(wt)
R = 'RECONSTRUCTED'
SK15 = wt.traced_from('sk15'); SK07 = wt.traced_from('sk07')
def SV(kind, sheet, **kw): return dict(kind=kind, basis='SURVEYED', tracedFrom=sheet, **kw)
AVOCOURT = P(49.2068, 5.1424); CUMIERES = P(49.2321, 5.2805)
CHATTANCOURT = P(49.2177, 5.2694); FORT_BOURRUS = P(49.1923, 5.2992)
FORGES = P(49.2578, 5.2852)  # the village block on Skizze 15 (the rebuilt village stands about 650 m north-east of it)
# German first line: Skizze 15's hatched starting line (dated 20 March west of the sheet's divider, 6 March east of it); c214 has
# the corps on this front at the turn of the year and no attack was made from it before 6 March (c191, c336)
GLINE = wt.german_first_line()
# German line on the east bank: the places the reports name as reached on 25 and 26 February (c189 Vacherauville, c186 the
# Pfefferrücken, c187 Fort Douaumont, c190 the Hardaumont wood), joined. Pass 2b: the earlier path joined Skizze 7's bars across
# their gaps and ran on along Skizze 8's line of 27/28 February; on screen it read as more exact than it is, so it is simplified.
HARDAUMONT = P(49.2124, 5.4612)
ELINE = [VACHERAUVILLE, POIVRE, FDOUAUMONT, HARDAUMONT]

SPEC = dict(
  factionName='German Supreme Command (General von Falkenhayn, with the Fifth Army of Crown Prince Wilhelm)',
  commanderTitle='Chief of the General Staff of the Field Army',
  setting=dict(location="The Crown Prince's headquarters (Fifth Army)", localTime='After the early-morning order', dateLabel='29 February 1916'),
  theaterId='VERDUN', accentPool=['en-DE'],
  advisors=[
    dict(role='OPS', rank='Generalleutnant', name='Konstantin Schmidt von Knobelsdorf', post='Chief of Staff, Fifth Army', age=55, claims=['c034', 'c254']),
    dict(role='INTEL', rank='Crown Prince', name='Wilhelm of Prussia', post='Commanding the Fifth Army', age=33, claims=['c032', 'c033']),
    dict(role='LOGISTICS', rank='Oberstleutnant', name='Max Bauer', post="Operations Section, Supreme Command; liaison officer at the front", age=47, claims=['c323', 'c322', 'c329']),
  ],
  nodes=[
    dict(nodeId='ops_westbank', role='OPS', title='The west bank, without delay',
      summary="The 77th Brigade's storm of the Côte de Talou collapsed, and the army blamed the flanking fire from the west bank. The army asked for a division and 13 heavy batteries; on the 26th, with Falkenhayn at Stenay, the request was noted as not approved. The crossing of the 27th failed. This morning he ordered fresh forces up, and Knobelsdorf asks for the attack now.",
      transcript=[
        'Excellency, since the twenty-second the east bank has asked for help against flanking fire, apparently from the forts on the Marre ridge and batteries near Cumières.',
        'On the twenty-fourth I told the Sixth Reserve Corps to prepare an attack on the Cumières position.',
        'It answered that with one infantry division and thirteen heavy batteries it could take that position at once.',
        "We sent it on to you with the words 'at the very least' and 'the quicker the better'.",
        "On the twenty-fifth the Seventy-Seventh Brigade's storm of the Côte de Talou collapsed, and that evening we put it down to the flanking fire from the west bank.",
        'On the twenty-sixth, when you came to Stenay, our note recorded that the request could not be approved in view of the general situation.',
        "It says our present forces will take the east bank; Oberstleutnant von Heymann wrote down your reason, that the forces needed can soon come from the corps there.",
        'On the twenty-seventh the crossing at Regnéville failed, and the Sixth Reserve Corps did not attack from Forges.',
        'This morning you ordered the Tenth Reserve Corps headquarters, two divisions and twenty-one heavy batteries up behind the Sixth Reserve Corps.',
        'I ask that the west-bank attack begin without delay.',
      ],
      map=(49.235, 5.30, 4.5, 'ENEMY_DISPOSITIONS', 49.2281, 5.2511, 'Toter Mann'),
      anchors=[('the forts on the Marre ridge', 'log_guns'), ('thirteen heavy batteries', 'ops_westground'), ('in view of the general situation', 'intel_french'), ('our present forces will take the east bank', 'ops_east')],
      claims=['c209', 'c219', 'c220', 'c221', 'c182', 'c183', 'c226', 'c227', 'c268', 'c228', 'c333', 'c191', 'c231', 'c232']),
    dict(nodeId='ops_east', parentId='ops_westbank', role='OPS', title='The east bank: the fort taken, the village not',
      summary="Fort Douaumont, Louvemont, the Pfefferrücken and Vacherauville are taken, but Douaumont village still holds. The army lacks fresh divisions, its heavy guns are not all forward and ammunition lags; today is for ammunition and roads, with the attack to resume on 1 March.",
      transcript=[
        'On the east bank, Excellency, Brandenburg infantry of the Third Corps took Fort Douaumont at about 17:00 on the twenty-fifth.',
        'The Eighteenth Corps took Louvemont that day, and at midnight the Pfefferrücken, the Côte du Poivre.',
        'On the twenty-sixth the Thirteenth Reserve Division occupied Vacherauville.',
        "Douaumont village still holds out: on the twenty-eighth the Fifth Division's attacks on it, twice repeated, failed.",
        'On the twenty-seventh a regimental commander of the Twenty-Fifth Division reported that fresh troops are absolutely necessary to go on.',
        'We have three weak points.',
        'No fresh divisions can relieve the attack except the 113th, due next.',
        'The heavy artillery has not finished changing position: the roads were iced and crowded on the twenty-fourth, and rain made a quagmire on the twenty-fifth.',
        'And the ammunition reaching the batteries falls well behind what they fire.',
        'Last evening we ordered the attack resumed on the first of March, and set today aside chiefly for ammunition and the roads.',
        'We have not been able to establish our own losses even approximately.',
        'By the evening of the twenty-seventh the army and Army Detachment Strantz had taken about 15,000 prisoners and 45 guns.',
      ],
      map=(49.22, 5.40, 5.0, 'NONE', 49.2168, 5.4388, 'Fort Douaumont'),
      anchors=[('the ammunition reaching the batteries', 'log_guns'), ('Douaumont village still holds out', 'intel_french'), ('three weak points', 'ops_westground')],
      claims=['c187', 'c185', 'c186', 'c189', 'c192', 'c339', 'c208', 'c244', 'c066', 'c047', 'c196', 'c340', 'c338']),
    dict(nodeId='intel_french', parentId='ops_westbank', role='INTEL', title='Seventeen French divisions about Verdun',
      summary="Prisoners and identifications show French reinforcements arriving since the 22nd. On the 28th the army credits the French with 17 divisions in and around Verdun, three no longer fit, with heavy traffic from Clermont. Both headquarters judge that the French mean to hold the east bank.",
      transcript=[
        "Excellency, on the twenty-second, by prisoners' statements, the French were hurrying reinforcements up every road from the south and south-west.",
        'By the evening of the twenty-fourth the Algerian Thirty-Seventh Division stood before our Third Corps, and a Moroccan division was said to have arrived.',
        'On the evening of the twenty-fifth one brigade of their Sixty-Seventh Division stood just west of the Meuse.',
        'The few prisoners from the Woëvre plain said the retreat from it had been planned for days.',
        'Yesterday we credited the French with seventeen divisions in and around Verdun, three no longer fit for battle and nine in the line from the Meuse to the Combres height.',
        'The Thirty-Ninth Division of the Twentieth Corps is new at Vacherauville, and the Sixty-Eighth near Moulainville.',
        'Traffic is heavy on the roads east from Clermont and on the railway from Clermont to Verdun.',
        "By the prisoners' stories, the French once meant to retire.",
        'They have now decided to hold the heights of the east bank, and our war diary says as much.',
      ],
      map=(49.18, 5.28, 2.6, 'ENEMY_DISPOSITIONS', 49.1589, 5.3867, 'Verdun'),
      anchors=[('just west of the Meuse', 'ops_westground'), ('the heights of the east bank', 'ops_east'), ('Clermont to Verdun', 'log_guns')],
      claims=['c063', 'c200', 'c201', 'c203', 'c206', 'c015', 'c071', 'c341']),
    dict(nodeId='log_guns', parentId='ops_westbank', role='LOGISTICS', title='The guns behind the Marre ridge',
      summary="Bauer warned on 7 February that the guns behind the Côte de Marre could be fought only by infantry advancing on the west bank, and proposed again an attack on both banks at once. On the 24th he pressed at Mézières for heavy batteries; that evening Falkenhayn wrote that the Côte de Marre could disturb the main attack very severely.",
      transcript=[
        'Excellency, on the seventh of February I reported from the Fifth Army, in agreement with General Schmidt von Knobelsdorf.',
        'The difficulties, I wrote, lie in the great depth of ground and in the flanking of the attack from the west bank.',
        'Even with more of our artillery on that bank, it can reach only the guns behind Le Mort Homme.',
        'The artillery behind the Côte de Marre can be fought only by pushing infantry forward on the west bank.',
        'You held to a later west-bank attack, and I proposed again, in vain, to attack there at the same time.',
        'On the twenty-fourth I went in person to Mézières to get heavy batteries freed for the west bank.',
        'That evening you wrote that artillery might be better used on the left bank than in the Woëvre.',
        'The main attack, you wrote, can be disturbed very severely from the Côte de Marre.',
        "Our war diary for the twenty-seventh records the impression that the enemy has, for the time being, brought our offensive on the Côtes to a standstill.",
        "The Supreme Command set each gun's daily rate of shells below what the army asked.",
      ],
      map=(49.22, 5.32, 4.5, 'ENEMY_DISPOSITIONS', 49.1957, 5.3148, 'Fort de Marre'),
      anchors=[('in agreement with General Schmidt von Knobelsdorf', 'ops_westbank'), ('very severely from the Côte de Marre', 'ops_westground'), ('brought our offensive on the Côtes to a standstill', 'intel_french')],
      claims=['c325', 'c327', 'c326', 'c259', 'c328', 'c322', 'c224', 'c225', 'c207', 'c330']),
    dict(nodeId='ops_westground', parentId='ops_westbank', role='OPS', title='The Sixth Reserve Corps across the Meuse',
      summary="At the turn of the year the VI Reserve Corps held the west bank north of the Forges ravine; only three of its heavy batteries could reach the Marre ridge. On 18 February Falkenhayn wrote that its demand for 47 batteries was beyond his forces. On the 24th the Meuse lowland was reported flooded and Forges strongly held; yesterday Forts Marre and Bourrus were seen firing.",
      transcript=[
        "Excellency, at the turn of the year General von Goßler's Sixth Reserve Corps held some twenty kilometres, from the Avocourt wood to the north of the Forges ravine and east to the Meuse.",
        'Our plan of the fourth of January said that at least the heights of the Cumières wood, the Toter Mann and Höhe 304 must soon be taken.',
        'On the twenty-first the corps had twenty-seven heavy and heaviest batteries, but only three could reach the works on the Marre ridge.',
        'In February it asked for forty-seven heavy batteries, and on the eighteenth you wrote that the demands were, unfortunately, beyond our forces.',
        'On the twenty-fourth we were told the Meuse lowland stood under water nine hundred metres wide, and Forges village was strongly held.',
        'For the twenty-seventh, seven of our heaviest batteries were set against the Marre ridge, and the Twelfth Reserve Division was to storm Forges, until the crossing failed.',
        "The forts' armoured guns could not be silenced.",
        'Yesterday Forts Marre and Bourrus were seen firing, and new artillery was found in the Bourrus wood.',
      ],
      map=(49.235, 5.24, 4.2, 'ENEMY_DISPOSITIONS', 49.2625, 5.2915, 'Forges'),
      anchors=[('the works on the Marre ridge', 'log_guns'), ('Forges village was strongly held', 'intel_french'), ('the Toter Mann and Höhe 304', 'ops_westbank'), ('from the Avocourt wood to the north of the Forges ravine', 'ops_positions')],
      claims=['c214', 'c320', 'c215', 'c216', 'c264', 'c265', 'c218', 'c336', 'c210', 'c337']),
    dict(nodeId='ops_positions', parentId='ops_westground', role='OPS', title='The positions: dugouts, floods and French wood works',
      summary="Over the winter the VI Reserve Corps built shell-proof dugouts into its forward lines and battery positions; it has stopped its night patrols since early February. Until the 24th it thought of a first thrust on its right, by the Avocourt wood; the floods make one on the left much harder. East of the Meuse the army has learned what French wood positions are like, and frost stopped its own infantry digging in.",
      transcript=[
        'Excellency, over the winter the Sixth Reserve Corps built shell-proof dugouts in its forward lines and its battery positions, and large troop camps further back.',
        'Rainy weather hampered the work badly.',
        'In the first days of February it stopped its nightly patrols against the French.',
        'Until the twenty-fourth the corps had always thought of a first thrust on its right, in the wood of Avocourt and against the Termiten-Hügel and Haucourt.',
        'Fresh reconnaissance has confirmed that a thrust on the left is made much harder by the floods in the Meuse valley and on the Forges brook.',
        'Single heaviest batteries on the east bank already fire on targets west of the river.',
        'East of the Meuse, on the twenty-third, we learned what difficulties the French wood positions offer.',
        'They are often a very broad breastwork of fascines and limestone rubble, up to two and a half metres high, with deep dugouts and wire or abatis up to forty metres wide.',
        'Machine-gun blockhouses hidden in the wood flank them.',
        'On the evening of the twenty-second a biting frost with light snow defeated every attempt of our infantry there to dig in.',
      ],
      map=(49.245, 5.235, 4.0, 'FIELD_WORKS', 49.2642, 5.2332, 'North of the Forges ravine'),
      anchors=[('the floods in the Meuse valley', 'ops_westground'), ('East of the Meuse', 'ops_east'), ('its battery positions', 'log_guns')],
      claims=['c347', 'c348', 'c351', 'c353', 'c350', 'c355', 'c354']),
  ],
  features=[
    dict(featureId='trench_vires', kind='WORKS', work=SV('TRENCH', SK15), label='VI Reserve Corps: first line', allegiance='FRIENDLY', confidence='CONFIRMED', path=GLINE, overlays=[], claims=['c214', 'c320', 'c191']),
    dict(featureId='dug_vires', kind='WORKS', work=SV('DUGOUTS', SK15), label='Shell-proof dugouts', allegiance='FRIENDLY', confidence='CONFIRMED', path=GLINE, overlays=['FIELD_WORKS'], claims=['c347', 'c214']),
    dict(featureId='front_east', kind='FRONT', label='Line reached, 25 and 26 February', allegiance='FRIENDLY', confidence='PROBABLE', path=ELINE, overlays=[], claims=['c189', 'c186', 'c187', 'c190']),
    dict(featureId='fort_marre', kind='WORKS', work=SV('FORT', SK15), label='Fort de Marre: firing', allegiance='ENEMY', confidence='CONFIRMED', position=wt.pos('sk15_fort_marre'), overlays=['ENEMY_DISPOSITIONS'], claims=['c337']),
    dict(featureId='fort_bourrus', kind='WORKS', work=SV('FORT', SK15), label='Fort Bourrus: firing', allegiance='ENEMY', confidence='CONFIRMED', position=wt.pos('sk15_fort_bourrus'), overlays=['ENEMY_DISPOSITIONS'], claims=['c337']),
    dict(featureId='fort_vacherauville', kind='WORKS', work=SV('FORT', SK15), label='Fort Vacherauville: firing again', allegiance='ENEMY', confidence='CONFIRMED', position=wt.pos('sk15_fort_vacherauville'), overlays=['ENEMY_DISPOSITIONS'], claims=['c337']),
    dict(featureId='bty_cumieres', kind='WORKS', work=dict(kind='BATTERY', basis=R), label='Batteries, not found', allegiance='ENEMY', confidence='SUSPECTED', position=CUMIERES, overlays=['ENEMY_DISPOSITIONS'], claims=['c010']),
    dict(featureId='bty_chattancourt', kind='WORKS', work=dict(kind='BATTERY', basis=R), label='Batteries, not found', allegiance='ENEMY', confidence='SUSPECTED', position=CHATTANCOURT, overlays=['ENEMY_DISPOSITIONS'], claims=['c010']),
    dict(featureId='site_forges', kind='SITE', label='Forges: strongly held', allegiance='ENEMY', confidence='PROBABLE', position=FORGES, overlays=[], claims=['c218']),
    dict(featureId='site_toter', kind='SITE', label='Toter Mann (Mort-Homme)', allegiance='ENEMY', confidence='PROBABLE', position=TOTER, overlays=[], claims=['c215', 'c116']),
    dict(featureId='site_h304', kind='SITE', label='Höhe 304 (Côte 304)', allegiance='ENEMY', confidence='PROBABLE', position=H304, overlays=[], claims=['c215']),
    dict(featureId='zone_cumieres_batt', kind='ZONE', label='Batteries near Cumières', allegiance='ENEMY', confidence='PROBABLE', position=CUMIERES_BATT, radiusKm=2.5, overlays=['ENEMY_DISPOSITIONS'], claims=['c209', 'c210', 'c116']),
    dict(featureId='zone_marre', kind='ZONE', label='Guns behind the Marre ridge', allegiance='ENEMY', confidence='CONFIRMED', position=MARRE, radiusKm=2.5, overlays=['ENEMY_DISPOSITIONS'], claims=['c209', 'c216', 'c326']),
    dict(featureId='site_fdouaumont', kind='WORKS', work=SV('FORT', SK07), label='Fort Douaumont', allegiance='FRIENDLY', confidence='CONFIRMED', position=wt.pos('sk07_work_fort_douaumont'), overlays=[], claims=['c187']),
    dict(featureId='site_douaumont_vil', kind='SITE', label='Douaumont village', allegiance='ENEMY', confidence='CONFIRMED', position=DOUAUMONT_VIL, overlays=[], claims=['c192', 'c195']),
    dict(featureId='site_pfeffer', kind='SITE', label='Pfefferrücken', allegiance='FRIENDLY', confidence='CONFIRMED', position=POIVRE, overlays=[], claims=['c186']),
    dict(featureId='unit_13rd', kind='UNIT', label='13th Reserve Division', allegiance='FRIENDLY', confidence='CONFIRMED', position=VACHERAUVILLE, overlays=[], claims=['c189']),
    dict(featureId='unit_fr68', kind='UNIT', label='French 68th Division', allegiance='ENEMY', confidence='PROBABLE', position=MOULAINVILLE, overlays=['ENEMY_DISPOSITIONS'], claims=['c206']),
    dict(featureId='route_clermont', kind='ROUTE', label='Traffic from Clermont', allegiance='ENEMY', confidence='PROBABLE', path=[CLERMONT, VERDUN], overlays=['ENEMY_DISPOSITIONS'], claims=['c015']),
    dict(featureId='unit_113', kind='UNIT', label='113th Division, from Metz', allegiance='FRIENDLY', confidence='PROBABLE', position=METZ, overlays=[], claims=['c208', 'c073']),
  ],
  gate=dict(
    prompt="Your order of this morning brings the Tenth Reserve Corps headquarters, two divisions and twenty-one heavy batteries up behind the Sixth Reserve Corps. General Schmidt von Knobelsdorf presses for the attack on the west bank to begin without delay. Excellency, do you agree?",
    claims=['c231', 'c232', 'c346', 'c274', 'c275', 'c301', 'c302', 'c303', 'c304', 'c345', 'c297', 'c142', 'c149', 'c312', 'c060'],
    choices=[
      dict(choiceId='agree', label='Agree: attack on the west bank as soon as it can be ready', isHistorical=True,
        rationale="Since the 22nd the east bank has asked for help against flanking fire from the Marre ridge and the batteries near Cumières, and the army put the check at the Côte de Talou down to it. Bauer warned on 7 February that the guns behind the Côte de Marre could be fought only by infantry advancing on the west bank, and on the 24th you wrote that the main attack could be disturbed very severely from there. The new divisions are already ordered up.",
        outcome="This is what Falkenhayn did. His order of 29 February gave as its aim effective fighting of the French artillery behind the Marre ridge and so relief for the attack on the right bank; an attack on the permanent works of the left bank was 'vorläufig nicht im Plan', for the present not in the Supreme Command's plan. On 3 March General von Goßler fixed the assault for 6 March. That day, hazy and at times snowing, the infantry rose a few minutes before noon by the Reichsarchiv's account; Pétain writes ten o'clock. Regnéville, surrounded on the 6th, fell on the morning of the 7th, but only the eastern part of the Rabenwald could be taken. The north summit of the Toter Mann was held by 14 March. Falkenhayn dates the main part of Höhe 304 to 7 May. The Reichsarchiv puts the Sixth Reserve Corps' loss in March at about 20,000 men.",
        claims=['c209', 'c183', 'c326', 'c225', 'c231', 'c346', 'c233', 'c234', 'c237', 'c280', 'c161', 'c282', 'c283', 'c291', 'c142', 'c295']),
      dict(choiceId='hold', label='Hold them back: finish the east bank first, as ruled on the 26th', isHistorical=False,
        rationale="On the 26th you ruled that the army's present forces would take the east bank and so free forces for the west bank. On the 24th the army was told that the Meuse lowland was flooded and Forges strongly held, and on 18 February you wrote that its demands were beyond our forces.",
        outcome="The east-bank attack went on in any case. Douaumont village was stormed on 2 March; the Fifth Army put the resumption of the east-bank attack off to 8 March at the Third Corps' request; early on 9 March the army was wrongly told that Fort Vaux had fallen. The Reichsarchiv says the troops were too exhausted and shrunken for the attacks of 9 and 10 March to advance appreciably, and that from early March to mid-April practically no progress was made on the east bank. It judged in 1936 that an attack on the west bank made at the same time as the first assault could have considerably reduced the dangers of the east-bank advance, and that the forces the Supreme Command gave were 'viel zu gering', far too small. No source consulted assesses an east-bank attack without the west bank after 29 February; the outcome is unknowable.",
        claims=['c228', 'c218', 'c265', 'c198', 'c301', 'c302', 'c303', 'c304', 'c314', 'c310', 'c309']),
      dict(choiceId='break_off', label='Break off on the Meuse and strike elsewhere', isHistorical=False,
        rationale="This is your own option; it is not on the table today. The army now credits the French with seventeen divisions in and around Verdun, three no longer fit for battle, and a regimental commander of the Twenty-Fifth Division has reported that fresh troops are absolutely necessary to go on.",
        outcome="The Reichsarchiv dates to the beginning of March Falkenhayn's weighing of whether to give up the operations on the Meuse for an undertaking elsewhere; proposals from five armies came in during the first days of March. Falkenhayn later writes, in an undated passage, that General Headquarters saw no reason to do so: 'We had hitherto achieved what we had set out to achieve.' The Crown Prince writes, without a date, that his army made going on conditional on men and material on a large scale, failing which it would be well advised to break off the battle straightway. No source consulted assesses what a break-off on 29 February would have brought; it is unknowable.",
        claims=['c206', 'c339', 'c344', 'c082', 'c083', 'c087', 'c053']),
    ],
    historicalOutcome="Falkenhayn agreed. The order of 29 February, as the Reichsarchiv quotes it: 'It is intended in this way to achieve effective fighting of the French artillery behind the Marre ridge and so relief for the attack on the right bank of the Meuse. Opening an attack on the permanent works of the left bank is for the present not in the plan of the Supreme Command.' Preparations were to be finished by 4 or 5 March, and the Seventh Reserve Corps was to join by crossing at Regnéville. The west-bank attack began on 6 March; the east-bank attack was put off to 8 March; early on 9 March the army was wrongly told that Fort Vaux had fallen, and the Reichsarchiv says the attacks of 9 and 10 March could not be carried appreciably forward. The Reichsarchiv gives German losses of about 25,000 men to 29 February, a figure compiled on 5 and 6 March, and about 50,000 by 10 March. Falkenhayn dates the main part of Höhe 304 to 7 May, and the Crown Prince writes that the crest of the Toter Mann was stormed on 20 May. In 1936 the Reichsarchiv judged that the west-bank attack came 'zu spät', too late, and from its first days degenerated into a battle of material; the Neue Deutsche Biographie calls Falkenhayn's renunciation of a simultaneous attack on both banks 'folgenschwer', grave in its consequences, for the stalling of the first attack.",
    groundTruth=[
      dict(believed="The Fifth Army credited the French with seventeen divisions in and around Verdun on 28 February, nine of them in the line from the Meuse to the Combres height.",
        actual="The Supreme Command's intelligence section reckoned about the turn of the month that 15 to 18 French divisions had been sent to Verdun. On the west bank, by the Reichsarchiv, the French 67th Division held from the Meuse to Béthincourt and the 29th on to Avocourt by 6 March, with half the 19th and the 26th behind; Pétain writes that General de Bazelaire had the equivalent of four divisions in line and one in reserve when the bombardment began on 5 March.",
        claims=['c206', 'c015', 'c343', 'c213', 'c159']),
      dict(believed="The flanking fire came from the forts on the Marre ridge and from batteries near Cumières and Chattancourt, which the Germans could neither find nor silence.",
        actual="Pétain writes that the French batteries on the left bank were few, and that de Bazelaire was asked to turn them to face north-east, to sweep the German batteries moving up near their infantry on the right bank. The Reichsarchiv judged that the flanking fire hurt the German infantry markedly and disturbed the heavy artillery's move forward still more, drawing it into positions visible from the west bank.",
        claims=['c209', 'c010', 'c136', 'c158', 'c211']),
      dict(believed="On 26 February the army's note at Stenay said its present forces would take the east bank.",
        actual="That day Tappen, head of the Supreme Command's operations section, wrote in his diary that because of the rapid advance on the east bank 'we need give no further forces; the Fifth Army will help itself.' The Reichsarchiv says that from early March to mid-April practically no progress was made on the east bank despite all sacrifices, and that the troops there were too exhausted and shrunken for the attacks of 9 and 10 March to advance appreciably.",
        claims=['c228', 'c229', 'c012', 'c314', 'c304']),
      dict(believed="Bauer held that the artillery behind the Côte de Marre could be fought only by pushing infantry forward on the west bank.",
        actual="The Crown Prince writes that the west-bank successes did not allow the artillery to be pushed forward behind the Sixth Reserve Corps' infantry, which had been the purpose of the whole operation; Falkenhayn writes that the successes could not be used to bring the artillery far enough forward. Pétain writes that he had a barrage position laid out through Avocourt and Fort de Marre.",
        claims=['c326', 'c132', 'c141', 'c163']),
      dict(believed="The Fifth Army meant to carry the west-bank attack as far as the Toter Mann.",
        actual="By 17:00 on 14 March the 12th Reserve Division, with parts of the 22nd, held the north summit; the southern summit was given up from the start, though the German communiqué proudly announced the advance onto the heights. The Crown Prince writes that the crest was stormed on 20 May. The Sixth Reserve Corps lost about 20,000 men in March, against nearly 10,000 prisoners taken.",
        claims=['c332', 'c291', 'c292', 'c149', 'c295']),
      dict(believed="The army could not establish its own losses even roughly.",
        actual="The Reichsarchiv gives about 25,000 to 29 February, from compilations of 5 and 6 March, and about 50,000 by 10 March. For February to the end of August 1916 it gives about 282,000 German and 317,000 French casualties; Edmonds quotes Wendt's net totals for 21 February to 20 December 1916 as 336,831 German and 362,000 French; the Mémorial de Verdun gives 333,000 German and 379,000 French for the battle of 1916.",
        claims=['c340', 'c345', 'c297', 'c316', 'c154', 'c155']),
      dict(believed="The staff had learned on the east bank what French wood positions were like: broad breastworks, deep dugouts, wire or abatis up to forty metres wide. Of the French trenches on the west bank the reports say only that Forges was strongly held and the lowland flooded; the corps had stopped its night patrols early in February.",
        actual="By the Reichsarchiv, after the French official history, the fortified position of Verdun had four continuous positions in mid-February: the foremost strongly built but thinly held, the second and third far from finished. On the west bank Pétain writes that the advanced position along the Forges brook was left to outposts and that the line to be held with all strength ran between Cumières and Avocourt by the Mort-Homme and Hill 304; from 27 February he ordered new continuous, strongly wired lines, all starting from Avocourt.",
        claims=['c355', 'c218', 'c351', 'c359', 'c361', 'c406', 'c360']),
    ],
    map=dict(
      map=(49.22, 5.30, 3.6, 'ENEMY_DISPOSITIONS', 49.2281, 5.2511, 'Toter Mann'),
      corrections=[
        dict(featureId='site_toter', verdict='AS_PLOTTED', note="The north summit was held by 17:00 on 14 March; the Crown Prince writes that the crest was stormed on 20 May.", claims=['c291', 'c149']),
        dict(featureId='site_h304', verdict='AS_PLOTTED', note="Falkenhayn dates the main part of Höhe 304 to 7 May; Edmonds says a nineteen-day battle from 3 May just reached the summit.", claims=['c142', 'c148']),
        dict(featureId='zone_cumieres_batt', verdict='AS_PLOTTED', note="Pétain writes that the French batteries on the left bank were few, and that de Bazelaire was asked to turn them to face north-east.", claims=['c136', 'c158']),
        dict(featureId='site_douaumont_vil', verdict='AS_PLOTTED', note="The 5th Infantry Division stormed the village on 2 March, and it had to be cleared again in fighting all day on 4 March.", claims=['c198']),
        dict(featureId='trench_vires', verdict='AS_PLOTTED', note="From this line the 12th and 22nd Reserve Divisions attacked on 6 March. The 11th Bavarian Division, put into it in the Avocourt wood in the night to 4 March, found a well-built position with no field of fire at all.", claims=['rp_batteries', 'c378']),
        dict(featureId='fort_marre', verdict='AS_PLOTTED', note="After four months of attacks the foremost German line was still about five kilometres from the Marre and Bois Bourrus ridge.", claims=['rp_close']),
      ],
      unplotted=[
        dict(featureId='gt_first_west', kind='WORKS', work=SV('TRENCH', SK15), label='French first position: outposts', allegiance='ENEMY', confidence='CONFIRMED', path=wt.path('sk15_french_first_position_malancourt_bethincourt'), overlays=[], note="The Reichsarchiv's sketch of 1936 draws it in red from the works north-west of Malancourt past the work the Germans called Wasserstelle, north of Béthincourt and along the Forges brook; red has no legend entry there and is French by the volume's colour convention. Pétain writes that this advanced position was left to outposts.", claims=['c417', 'c410', 'c407', 'c361', 'c362']),
        dict(featureId='gt_first_forges', kind='WORKS', work=SV('TRENCH', SK15), label='French first position, Forges', allegiance='ENEMY', confidence='CONFIRMED', path=wt.path('sk15_french_first_position_forges'), overlays=[], note="The same sketch draws the position round the north and east of Forges village to the railway by the Meuse;", claims=['c418', 'c410', 'c407']),
        dict(featureId='gt_oie', kind='WORKS', work=SV('TRENCH', SK15), label='French line, Côte de l\'Oie', allegiance='ENEMY', confidence='CONFIRMED', path=wt.path('sk15_french_cote_de_l_oie'), overlays=[], note="Behind it the sketch draws a French line along the ridge the Germans called the Gänserücken, past the height 265 to Regnéville. Height 265, built into a strongpoint, was stormed soon after 18:00 on 6 March.", claims=['c419', 'c410', 'c371']),
        dict(featureId='gt_main_line', kind='WORKS', work=dict(kind='TRENCH', basis=R), label='French line of resistance', allegiance='ENEMY', confidence='CONFIRMED', path=[CUMIERES, TOTER, H304, AVOCOURT], overlays=[], note="Pétain writes that the line to be held with all strength ran between Cumières and Avocourt, by the Mort-Homme and Hill 304. It is joined here through those four places; the sketch draws a network of French lines on the heights, not one line.", claims=['c406', 'c361', 'c421']),
        dict(featureId='gt_new_line', kind='WORKS', work=dict(kind='TRENCH', state='UNFINISHED', basis=R), label='New wired line, ordered', allegiance='ENEMY', confidence='CONFIRMED', path=[AVOCOURT, FORT_BOURRUS, FORT_MARRE], overlays=[], note="From 27 February Pétain ordered new continuous, strongly wired lines from Avocourt, one of them by the Bourrus wood to the Marre ridge; he writes that he decided on a barrage position through Avocourt and Fort de Marre. How far it was dug by 6 March is not recorded.", claims=['c360', 'c163']),
        dict(featureId='gt_fr67', kind='ZONE', label='French 67th Division', allegiance='ENEMY', confidence='CONFIRMED', position=P(49.24, 5.27), radiusKm=3, overlays=[], note="By the Reichsarchiv, the 67th Division held the west bank from the Meuse to Béthincourt by 6 March.", claims=['c213']),
        dict(featureId='gt_fr29', kind='ZONE', label='French 29th Division', allegiance='ENEMY', confidence='CONFIRMED', position=P(49.225, 5.18), radiusKm=3.5, overlays=[], note="The 29th Division held on from Béthincourt to Avocourt, with half the 19th and the 26th Division behind.", claims=['c213']),
        dict(featureId='gt_vaux', kind='SITE', label='Fort Vaux: falsely reported', allegiance='ENEMY', confidence='CONFIRMED', position=VAUX, overlays=[], note="Early on 9 March the Fifth Army was wrongly told that the 9th Reserve Division had taken Fort Vaux; during the day it emerged the fort was not in German hands.", claims=['c302', 'c303']),
      ])),
  editorialNote="The reports are reconstructions from the German official history (Reichsarchiv, Der Weltkrieg 1914 bis 1918, Band 10, 1936), which prints the documents quoted, and from the later memoirs of Falkenhayn and the Crown Prince. Band 10 says that early on 29 February Falkenhayn ordered fresh forces up, then went to the Crown Prince's headquarters, where Knobelsdorf repeatedly urged an immediate attack and he agreed; the moment falls between the two. The refusal of the 26th rests on the headquarters note, Heymann's undated record of the oral instruction and Tappen's diary; the 25th's rain and quagmire are the army's experience as the Crown Prince later wrote it. Band 10 names Stenay only for the 26th; the Crown Prince writes his headquarters remained there. Knobelsdorf is the only advisor Band 10 places there that day: the Crown Prince and Bauer are not recorded as present. The Crown Prince's report gives the Fifth Army's picture of the enemy from Band 10, with prisoners' statements from his own later book. Bauer, the Supreme Command's liaison officer, is identified as Max Bauer through the book the Reichsarchiv lists under Oberst Bauer and the Neue Deutsche Biographie ascribes to him; his lines are his reports, his Mézières visit, Falkenhayn's reply, the war diary and ammunition rates. No source consulted records a break-off as urged or weighed on 29 February: Falkenhayn's and the Crown Prince's passages are undated later testimony, and Band 10 dates Falkenhayn's weighing to early March; the third choice is the commander's own option. The reports stop at the early-morning order of the 29th; the loss figure of about 25,000 was compiled on 5 and 6 March. On 6 March the Reichsarchiv has the assault a few minutes before noon, Pétain at ten. The officers speak English with a German accent. Positions are named places; the battery areas are approximate. Field works: the Sixth Reserve Corps's first line is traced from Skizze 15 of Band 10, a sheet compiled in 1936 that dates the line 6 and 20 March; it is shown for 29 February because Band 10 has the corps on that front since the turn of the year and no attack from it before 6 March. The east-bank line joins the places the reports name as reached on 25 and 26 February. The forts stand where Skizzen 7 and 15 print them; the trench teeth, dugout, battery and fort marks are symbols. No French trench is plotted before the order, because no source read says what the staff knew of them. In the debrief the French first position and the Côte de l'Oie line are traced from Skizze 15, whose red lines have no legend entry and are French by the volume's colour convention; the line of resistance and the new wired line are joined through the places Pétain and the Reichsarchiv name. Cut for want of a free source: Zwehl's reports and any by the army's artillery general. The table's papers are translated reconstructions. Archival images (Wikimedia Commons): the map under the plots, Die Festung Verdun und Umgebung, a German commercial sheet after the French 1:80,000, dated 1915 by Commons, with a handwritten \"1916.3.\" and no printed date (17 points, 115 m RMS; hold-outs 174 m, worst 335 m), and a 1916 bird's-eye print, both CC BY-SA 3.0; a 21 cm mortar hauled at Antwerp in 1914 and a 1916 ammunition depot, public domain. The print and depot are dated by year only, possibly later. The chart's roads, railways, streams and relief are modern OpenStreetMap data; the Meusien and the German field railways are not drawn. The flooded lowland and the 25th's rain are drawn with the mud kind; their outlines are reconstructions.",
)
