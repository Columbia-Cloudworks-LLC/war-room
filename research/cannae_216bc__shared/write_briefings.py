"""Writes public/corpus/cannae_216bc__{roman,carthaginian}.json from the dossiers.

Every element lists the dossier claims it rests on; its sourceIds are derived from
those claims' evidence, and research/<id>/claims-used.json is written alongside.
Run from the repo root: python3 research/cannae_216bc__shared/write_briefings.py
Beats and exhibits are NOT written here: they come from `npm run stage`.
"""
import json, sys, os

CANNAE = dict(lat=41.296607, lon=16.1512848)
CANUSIUM = dict(lat=41.219631, lon=16.067466)
VENUSIA = dict(lat=40.961323, lon=15.814863)
VULTUR = dict(lat=40.9506693, lon=15.6356387)

def build(side, spec):
    bid = f'cannae_216bc__{side}'
    d = json.load(open(f'research/{bid}/dossier.json'))
    claims = {c['claimId']: c for c in d['claims']}
    used = set()
    def usable(c):
        return c['status'] == 'VERIFIED' or (c['status'] == 'SOURCED' and c['risk'] == 'LOW')
    def src(ids, hindsight_ok):
        out = set()
        for i in ids:
            c = claims[i]
            if not usable(c): sys.exit(f'{bid}: claim {i} is not usable ({c["status"]}, {c["risk"]})')
            if c['timeframe'] == 'HINDSIGHT' and not hindsight_ok: sys.exit(f'{bid}: hindsight claim {i} used before the gate')
            used.add(i)
            out |= {e['sourceId'] for e in c['evidence'] if not e['sourceId'].startswith('extra_')}
        return sorted(out)
    b = dict(briefingId=bid, battleId='cannae_216bc', factionName=spec['factionName'], commanderTitle=spec['commanderTitle'],
             setting=spec['setting'], eraSkinId='wwii-plotting-room', theaterId='APULIA', accentPool=spec['accentPool'])
    b['advisors'] = [dict(role=a['role'], rank=a['rank'], name=a['name'], post=a['post'],
                          speaker=dict(gender='MALE', accent=spec['accentPool'][0], age=a['age']), sourceIds=src(a['claims'], False)) for a in spec['advisors']]
    b['rootNodeId'] = spec['nodes'][0]['nodeId']
    b['nodes'] = {}
    for n in spec['nodes']:
        b['nodes'][n['nodeId']] = dict(nodeId=n['nodeId'], parentId=n.get('parentId'), advisorRole=n['role'], title=n['title'], summaryText=n['summary'],
            transcript=' '.join(n['transcript']), mapState=n['mapState'],
            keywordAnchors=[dict(anchorId=f"a_{n['nodeId']}_{k}", triggerTerm=t, targetAdvisorRole=next(x['role'] for x in spec['nodes'] if x['nodeId'] == tgt), targetNodeId=tgt)
                            for k, (t, tgt) in enumerate(n['anchors'])],
            sourceIds=src(n['claims'], False))
    b['mapFeatures'] = [dict({k: v for k, v in f.items() if k != 'claims'}, sourceIds=src(f['claims'], False)) for f in spec['features']]
    g = spec['gate']
    gm = g['map']
    b['decisionGate'] = dict(prompt=g['prompt'],
        choices=[dict(choiceId=c['choiceId'], label=c['label'], rationale=c['rationale'], isHistorical=c['isHistorical'], outcome=c['outcome'], sourceIds=src(c['claims'], True)) for c in g['choices']],
        historicalOutcome=g['historicalOutcome'], sourceIds=src(g['claims'], True),
        groundTruth=[dict(believed=t['believed'], actual=t['actual'], sourceIds=src(t['claims'], True)) for t in g['groundTruth']],
        groundTruthMap=dict(mapState=gm['mapState'],
            corrections=[dict({k: v for k, v in c.items() if k != 'claims'}, sourceIds=src(c['claims'], True)) for c in gm['corrections']],
            unplotted=[dict({k: v for k, v in c.items() if k != 'claims'}, sourceIds=src(c['claims'], True)) for c in gm['unplotted']]))
    b['editorialNote'] = spec['editorialNote']
    cited = set()
    def walk(o):
        if isinstance(o, dict):
            cited.update(o.get('sourceIds', []))
            for v in o.values(): walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    walk(b)
    b['sources'] = [s for s in d['sources'] if s['sourceId'] in cited]
    json.dump(b, open(f'public/corpus/{bid}.json', 'w'), indent=1, ensure_ascii=False)
    prev = []
    try: prev = [x for x in json.load(open(f'research/{bid}/claims-used.json')) if x.startswith('x')]
    except Exception: pass
    json.dump(sorted(used) + prev, open(f'research/{bid}/claims-used.json', 'w'))
    print(bid, 'nodes', len(b['nodes']), 'sources', len(b['sources']), 'claims used', len(used))
    for n in b['nodes'].values(): print('  ', n['nodeId'], len(n['transcript'].split()), 'words')

def ms(center, zoom, overlay, target, label):
    return dict(center=center, zoom=zoom, overlayType=overlay, crosshairTarget=dict(target, label=label))

FIELD = dict(lat=41.312, lon=16.175)
# Kromayer and Veith's reconstruction (Schlachten-Atlas, Roem. Abt. Blatt 6), fitted to modern ground:
# research/cannae_216bc__shared/georeference/ (kromayer-blatt6.json, kromayer-features.py).
G = json.load(open('research/cannae_216bc__shared/georeference/kromayer-features.json'))
def rev(path): return list(reversed(path))   # FRONT teeth point to the left of travel: east-to-west faces south
POS = ['p01', 'p02']
def camps(us, them, crossing='The crossing this morning'):
    """us/them: 'FRIENDLY'/'ENEMY' for the Romans and for Hannibal."""
    return [
      dict(featureId='camp_large', kind='ZONE', label='Larger Roman camp', allegiance=us, confidence='CONFIRMED', position=G['roman_large_camp_centre'], radiusKm=0.55, overlays=[], claims=['p04', 'p05', 's08']),
      dict(featureId='camp_small', kind='ZONE', label='Smaller Roman camp', allegiance=us, confidence='CONFIRMED', position=G['roman_small_camp_centre'], radiusKm=0.4, overlays=[], claims=['p03', 'p05', 's08']),
      dict(featureId='camp_hannibal', kind='ZONE', label="Hannibal's camp", allegiance=them, confidence='CONFIRMED', position=G['hannibal_camp_2_centre'], radiusKm=0.55, overlays=[], claims=['p04', 'p05', 'p08']),
      dict(featureId='camp_hannibal_old', kind='ZONE', label="Hannibal's first camp, by Cannae", allegiance=them, confidence='CONFIRMED', position=G['hannibal_camp_1_centre'], radiusKm=0.4, overlays=[], claims=['p05']),
      dict(featureId='route_crossing', kind='ROUTE', label=crossing, allegiance=us, confidence='CONFIRMED', path=G['roman_crossing'], overlays=[], claims=['p06', 'p08', 's12']),
    ]
def roman_line(al):
    return [
      dict(featureId='front_roman_cav', kind='FRONT', label='Roman cavalry (Aemilius)', allegiance=al, confidence='CONFIRMED', path=rev(G['roman_cavalry']), overlays=[], claims=['p02', 'p06', 's13', 's14']),
      dict(featureId='front_roman_inf', kind='FRONT', label='Roman infantry', allegiance=al, confidence='CONFIRMED', path=rev(G['roman_infantry']), overlays=[], claims=['p02', 'p06', 's13']),
      dict(featureId='front_allied_cav', kind='FRONT', label='Allied cavalry (Terentius)', allegiance=al, confidence='CONFIRMED', path=rev(G['allied_cavalry']), overlays=[], claims=['p02', 'p06', 's13', 's14']),
    ]
def punic_line(al, prefix=''):
    return [
      dict(featureId=prefix + 'front_punic_cav', kind='FRONT', label='Spanish and Celtic horse (Hasdrubal)', allegiance=al, confidence='CONFIRMED', path=G['punic_heavy_cavalry'], overlays=[], claims=['p07', 's16', 's18']),
      dict(featureId=prefix + 'front_punic_inf', kind='FRONT', label='Spaniards and Celts in a crescent, Africans at either end', allegiance=al, confidence='CONFIRMED', path=G['punic_infantry_crescent'], overlays=[], claims=['p07', 's16', 's17']),
      dict(featureId=prefix + 'front_numidians', kind='FRONT', label='Numidian horse', allegiance=al, confidence='CONFIRMED', path=G['punic_light_cavalry'], overlays=[], claims=['p07', 's16']),
    ]
NOTE_COMMON = ("The chart is drawn in the Second World War plotting-room style, a placeholder until an ancient-era skin exists. Its coastline, relief and the line of the "
    "Aufidus are modern open data: the river is the present channel of the Ofanto, which Kromayer (1912) thought may have run closer to the escarpment by Cannae in antiquity. "
    "The camps, the crossing and the lines are plotted where Kromayer and Veith's map puts them (Kromayer's reconstruction of 1912), with the battle on the right bank below Cannae. "
    "That is the reconstruction Kromayer says had gained more and more ground since the late nineteenth century; Arnold (1886) called the left-bank view almost universal, and the Cambridge Ancient History (1930) puts the battle on the left bank. "
    "The map was fitted to modern ground at six points (root-mean-square misfit about 310 metres) and then shifted to sit best on the four points nearest the field, which it now matches to within about 250 metres. The facing of the two lines is Polybius's; the Roberts translation of Livy cited here prints it the other way round. "
    "The date, 2 August, is the Roman calendar date given by Aulus Gellius and Macrobius from the fifth book of the Annals of Quintus Claudius. "
    "The photographs are present-day views of the places from Wikimedia Commons (CC BY-SA, resized), marked as made after the day; they show the ground as it is now, not as it was. "
    "Papers marked as reconstructions are drawn for this briefing from the cited sources and are not surviving documents. ")

ROMAN = dict(
  factionName='Roman consular army (Varro, on the Aufidus)', commanderTitle='Consul',
  setting=dict(location='The larger Roman camp on the Aufidus, near Cannae', localTime='just after sunrise', dateLabel='2 August 216 BC'),
  accentPool=['en-GB'],
  advisors=[
    dict(role='OPS', rank='Consul', name='Lucius Aemilius Paullus', post='Consul, sharing the command on alternate days', age=46, claims=['r01', 'r05', 's06', 's14']),
    dict(role='INTEL', rank='Consul of the previous year', name='Gnaeus Servilius Geminus', post="In command of the smaller camp, by Livy's account", age=44, claims=['r02', 'r03', 'r05', 's14']),
    dict(role='LOGISTICS', rank='Quaestor', name='Lucius Furius Bibulcus', post='Quaestor attached to the consuls', age=31, claims=['r12', 'r05']),
  ],
  nodes=[
    dict(nodeId='ops_ground', parentId=None, role='OPS', title='Aemilius on the ground',
      summary='Aemilius is against fighting on a flat, treeless plain where the enemy is superior in cavalry.',
      transcript=[
        "Consul, the command is yours today, and I will say again what I said when we first saw this country.",
        "The ground round us is flat and treeless, and the enemy is our superior in cavalry.",
        "I am against attacking him here.",
        "My advice is to draw him on into country where the battle would be decided by the infantry.",
        "I did not judge it wise to fight, and I could no longer withdraw the army in safety.",
        "So I put two thirds of the army in this camp on the bank of the Aufidus.",
        "I fortified a second camp beyond the river, to the east of the ford, to cover our foragers and to harass his.",
        "Hannibal has pitched his camp by this same bank.",
        "Yesterday he drew up his army along the river and offered battle.",
        "I did not like the ground, and I judged that he must soon shift his camp to find supplies.",
        "So I kept quiet and set covering forces before both camps.",
        "He waited for some time, and then he withdrew.",
      ],
      mapState=ms(FIELD, 11, 'NONE', CANNAE, 'Cannae'),
      anchors=[('superior in cavalry', 'intel_enemy'), ('a second camp beyond the river', 'intel_numidians'), ('shift his camp to find supplies', 'log_supply'), ('decided by the infantry', 'ops_line')],
      claims=['s06', 's07', 's08', 's09', 's10']),
    dict(nodeId='ops_line', parentId='ops_ground', role='OPS', title='The line of battle',
      summary='Eight legions, the maniples massed deep, the horse on the wings, and ten thousand foot left in camp.',
      transcript=[
        "Consul, if you lead us over the river, this is the line as you have ordered it.",
        "The troops of this camp cross first and form at once, and those of the smaller camp fall in next to them in the same line.",
        "The Roman cavalry stand on the right wing, close to the river, and I command there.",
        "The foot stand next to them.",
        "You have placed the maniples closer together than was our usage, and each is many times deeper than its front.",
        "The cavalry of the allies hold the far left, where you command.",
        "Gnaeus Servilius has the centre.",
        "Rome decided to bring eight legions into the field, a thing never done before, each of about five thousand men apart from the allies.",
        "In all we have about eighty thousand foot and rather more than six thousand horse.",
        "I am leaving ten thousand foot in my own camp.",
        "If Hannibal neglects his camp and brings his whole army into the field, they are to break in during the battle and take all his baggage.",
      ],
      mapState=ms(FIELD, 11, 'NONE', CANNAE, 'The plain by Cannae'),
      anchors=[('close to the river', 'intel_enemy'), ('eight legions', 'log_supply'), ('those of the smaller camp', 'intel_numidians')],
      claims=['s03', 's04', 's12', 's13', 's14', 's30']),
    dict(nodeId='intel_enemy', parentId='ops_ground', role='INTEL', title='What we know of Hannibal',
      summary='Skirmishing was ordered to train the levies. We face him at more than two to one, but he is a man of tricks.',
      transcript=[
        "Consul, I will tell you what we learned of him.",
        "My orders were on no account to risk a general engagement, but to skirmish, so as to train the lads and give them confidence for a general battle.",
        "We thought the chief cause of our late reverses was that we had used newly raised and quite untrained levies.",
        "As Lucius Aemilius told the men, they have now fought this enemy nearly every day for two years.",
        "They confront him at more than two to one, and it would be strange to be beaten now.",
        "But he is a man of tricks.",
        "Some days ago, when it was the turn of Aemilius to command, our men chased his in great disorder.",
        "Aemilius checked them, because he feared an ambuscade.",
        "Afterwards Hannibal left his camp with the fires lit and a few tents standing where we could easily see them.",
        "He has taken the citadel of Cannae, and he is our superior in cavalry.",
      ],
      mapState=ms(FIELD, 11, 'ENEMY_DISPOSITIONS', CANNAE, 'Cannae citadel'),
      anchors=[('more than two to one', 'ops_line'), ('the citadel of Cannae', 'log_supply'), ('superior in cavalry', 'ops_ground')],
      claims=['r06', 'r07', 'r08', 's01', 's06', 's07']),
    dict(nodeId='intel_numidians', parentId='ops_ground', role='INTEL', title='The smaller camp and the Numidians',
      summary='Numidians rode up to the palisade of the smaller camp and stopped the watering. The men will not bear more delay.',
      transcript=[
        "Consul, I speak for the smaller camp, on the other side of the river.",
        "That bank is not held by the enemy, and my men have had less trouble fetching water than yours.",
        "Yesterday, when no one came out to meet him, Hannibal sent his Numidians across the river against our water-bearers.",
        "They came up to the very palisade of the camp and kept the men from watering.",
        "They are eager for battle and they ill brook further delay.",
        "Yesterday the command was with Lucius Aemilius, and he kept quiet.",
        "Today the command is yours.",
      ],
      mapState=ms(FIELD, 11, 'ENEMY_DISPOSITIONS', CANNAE, 'The Aufidus by Cannae'),
      anchors=[('eager for battle', 'ops_line'), ('fetching water', 'log_supply'), ('he kept quiet', 'ops_ground')],
      claims=['r03', 's06', 's09', 's10', 's11']),
    dict(nodeId='log_supply', parentId='ops_ground', role='LOGISTICS', title='The stores at Cannae and the Senate',
      summary='Hannibal holds the stores at Cannae. The Senate has decided to give battle; Fabius and Aemilius would wait.',
      transcript=[
        "Consul, you know how we stand for supply.",
        "Hannibal has seized the citadel of Cannae.",
        "The town itself was razed before, but in the citadel we had collected the corn and other supplies from the country round Canusium.",
        "Those stores are his now.",
        "The army sent message after message to Rome.",
        "The commanders wrote that if they approached the enemy they could not escape a battle, for the country was being pillaged and the temper of all the allies was uncertain.",
        "The Senate decided to give the enemy battle.",
        "Lucius Aemilius was sent out with orders to decide the issue, when the time came, bravely and worthily of his country.",
        "There is another reckoning.",
        "Quintus Fabius is said to have told Aemilius that Hannibal grows weaker day by day, with neither supplies nor reinforcements nor money.",
        "If we sit still, he said, we shall get the better of him.",
        "And Aemilius judges that the Carthaginians must soon shift their camp to obtain supplies.",
      ],
      mapState=ms(dict(lat=41.26, lon=16.11), 4.5, 'NONE', CANUSIUM, 'Canusium'),
      anchors=[('decide the issue', 'ops_line'), ('If we sit still', 'ops_ground'), ('the citadel of Cannae', 'intel_enemy')],
      claims=['r09', 'r10', 's01', 's02', 's10']),
  ],
  features=[
    dict(featureId='site_cannae', kind='SITE', label='Cannae citadel (held by Hannibal)', allegiance='ENEMY', confidence='CONFIRMED', position=CANNAE, overlays=[], claims=['s01', 's38']),
    dict(featureId='site_canusium', kind='SITE', label='Canusium', allegiance='NEUTRAL', confidence='CONFIRMED', position=CANUSIUM, overlays=[], claims=['s01', 's39']),
  ] + camps('FRIENDLY', 'ENEMY', 'The crossing, if ordered') + roman_line('FRIENDLY'),
  gate=dict(
    prompt="The sun is up over the Aufidus and the command is yours today. Aemilius is against fighting on this plain. The men are eager, and the Senate has decided to give battle. Your order, Consul?",
    claims=['s12', 's24', 's25', 's26', 's27', 's28', 's29', 's35', 's36'],
    historicalOutcome=("Polybius says that just after sunrise Terentius moved his forces out of both camps and crossed the river; Livy says he gave the signal without consulting his colleague, and that Aemilius, "
      "though he disapproved, followed. By the river the Roman cavalry met the Spanish and Celtic horse in a fight where, Polybius says, the men dismounted and fought man to man. In the centre the Spaniards and Celts gave way "
      "before the weight of the legions, and the maniples pressed on until they had the Africans on both flanks. Hasdrubal, having cut up very nearly all the Roman cavalry by the river, rode across to the other wing, where the allied horse broke and fled, "
      "and charged the legions in the rear. The Romans were surrounded and killed where they stood, Aemilius and Servilius among them. Polybius gives about seventy thousand Roman dead; Livy 45,500 infantry and 2,700 cavalry; "
      "Plutarch fifty thousand. Polybius puts Hannibal's dead at about 5,700; Livy reports it said that there were as many as 8,000. Terentius escaped to Venusia with seventy horsemen in Polybius, about fifty in Livy. Livy says that on his return he was "
      "formally thanked because he had not despaired of the republic. Polybius says Rome recovered its supremacy in Italy and afterwards defeated the Carthaginians. "
      "The Roman date, the fourth day before the Nones of Sextilis, is given by Aulus Gellius and Macrobius from Quintus Claudius."),
    choices=[
      dict(choiceId='cross_fight', label='Cross the Aufidus and offer battle on the plain.', isHistorical=True,
        rationale="Rome has put eight legions in the field, and they face the enemy at more than two to one. The Senate has decided to give battle, the temper of the allies is uncertain, and the men ill brook further delay. Cross and give battle.",
        outcome=("This is the order Terentius gave. The deep Roman centre did drive in the Spaniards and Celts, but Polybius says the maniples, crowded up from the wings to the centre, pressed on so far that they had the Africans on both "
          "flanks and were caught between them, as Hannibal had designed, while his cavalry came round on their rear. Polybius's verdict is that the numerous Carthaginian cavalry contributed most to the victory. Dodge, writing in 1891, "
          "calls the Roman change of formation a great error, the mass so dense that it could not act."),
        claims=['s12', 's25', 's26', 's31', 's32']),
      dict(choiceId='refuse_battle', label='Keep the army in its camps today.', isHistorical=False,
        rationale="Aemilius judges that the Carthaginians must soon shift their camp to obtain supplies. Fabius is said to have argued that Hannibal grows weaker day by day and that Rome wins by sitting still. Secure both camps and let him wait again.",
        outcome=("Nobody can know. Livy says that when the consuls joined the army hardly ten days' rations remained to Hannibal, as was afterwards discovered, and that the Spaniards were prepared to desert if only the Romans had waited; "
          "he also says Hannibal could not remain many days where he was and is said to have thought of hurrying into Gaul with his cavalry. Livy places all this before Hannibal moved to Cannae, where Polybius says he took the Roman stores. Polybius, for his part, "
          "says Hannibal judged it in his interest to compel the enemy to fight by every means in his power. The command would have passed back to Aemilius the next day."),
        claims=['s06', 's10', 's22', 's23', 'k06', 'r10']),
      dict(choiceId='draw_off', label='Break camp and draw off to ground unfit for cavalry.', isHistorical=False,
        rationale="This plain is flat and treeless and the enemy is superior in cavalry. Aemilius advises luring him on into country where the battle would be decided by the infantry.",
        outcome=("Nobody can know, and the sources give little to go on. Polybius says Aemilius himself, by the time he camped on the Aufidus, could no longer withdraw the army in safety. "
          "What can be said is that Polybius's own lesson from the battle supports the reasoning: he holds that the numerous Carthaginian cavalry contributed most to the victory, and that it is better to give battle with half as many infantry as the enemy and an overwhelming "
          "force of cavalry than to be in all respects his equal."),
        claims=['s07', 's08', 's31']),
    ],
    groundTruth=[
      dict(believed="They confront him at more than two to one, and it would be strange to be beaten now.",
        actual="Polybius gives Hannibal about ten thousand cavalry and not much over forty thousand infantry, against about eighty thousand Roman foot and rather more than six thousand horse: about two to one in foot, and outnumbered in horse. The army was surrounded and destroyed. Polybius concludes that it is better to give battle with half as many infantry as the enemy and an overwhelming force of cavalry than to be in all respects his equal.",
        claims=['r06', 's04', 's05', 's27', 's31']),
      dict(believed="The Roman cavalry stand on the right wing, close to the river.",
        actual="Livy says the river on one side and the infantry on the other left the cavalry no room to manoeuvre. Polybius says Hasdrubal cut up very nearly all the Roman cavalry by the river, then rode over to the other wing, where the allied horse broke and fled, and then charged the legions in the rear.",
        claims=['s13', 's24', 's26']),
      dict(believed="The maniples are closer together than was our usage, and each is many times deeper than its front.",
        actual="Polybius says the maniples, crowded up from the wings to the centre, easily broke the thin Celtic line and pressed on until they had the heavy-armed Africans on both flanks. Dodge (1891) calls the change of formation a great error and suggests that twenty thousand infantry kept in reserve might have changed the entire result; he also says nothing shows just what the change was.",
        claims=['s13', 's25', 's32']),
      dict(believed="He is a man of tricks.",
        actual="Polybius says Hannibal pushed the centre of his Spaniards and Celts forward in a crescent, meaning to begin the action with them and keep the Africans as a reserve. The Africans were armed in the Roman fashion with captured arms; Livy says one might have taken them for Romans.",
        claims=['r08', 's17', 's19']),
      dict(believed="The Carthaginians must soon shift their camp to obtain supplies.",
        actual="Livy bears Aemilius out, at least for the time before Hannibal moved to Cannae: he says hardly ten days' rations remained to Hannibal when the consuls joined the army, as was afterwards discovered, and that the Spaniards were prepared to desert if only the Romans had waited.",
        claims=['s10', 's23']),
    ],
    map=dict(
      mapState=ms(FIELD, 10, 'ENEMY_DISPOSITIONS', G['punic_infantry_crescent'][2], 'The crescent'),
      corrections=[
        dict(featureId='front_roman_inf', verdict='AS_PLOTTED', claims=['p01', 'p02', 'p06'],
          note="Plotted where Kromayer and Veith draw it. Kromayer (1912) says the right bank below Cannae had more and more gained ground since the end of the nineteenth century; Arnold (1886) had called the left-bank view almost universal, and the Cambridge Ancient History (1930) placed it on the left bank."),
        dict(featureId='site_cannae', verdict='AS_PLOTTED', claims=['s20', 's21'],
          note="Livy says Hannibal had fixed his camp near the village with his back to the wind from Mount Vultur, and that in the battle it blew dust into the Romans' faces. Polybius does not mention the wind, and Kromayer judges the notice apocryphal."),
      ],
      unplotted=[dict(f, note=n) for f, n in zip(punic_line('ENEMY', 'gt_'), [
          "Polybius: the Spanish and Celtic horse by the river, under Hasdrubal. They broke the Roman cavalry, rode round to the other wing and charged the legions in the rear.",
          "Polybius: the Spaniards and Celts pushed forward in a crescent, with the Africans, armed in the Roman fashion, held back at either end. The legions broke the crescent and were caught between the two halves of the Africans.",
          "Polybius: the Numidian horse on the right wing, facing the allied cavalry."])] + [
        dict(featureId='gt_venusia', kind='SITE', label='Venusia: the consul Terentius escapes here', allegiance='FRIENDLY', confidence='CONFIRMED', position=VENUSIA, overlays=[], claims=['s28', 's40'],
          note="Polybius says seventy horsemen escaped to Venusia with Terentius; Livy says about fifty."),
        dict(featureId='gt_vultur', kind='SITE', label='Mount Vultur: the quarter of the wind, in Livy', allegiance='NEUTRAL', confidence='CONFIRMED', position=VULTUR, overlays=[], claims=['s20', 's41'],
          note="Livy says the wind that fills these plains with dust blows from Mount Vultur, and that Hannibal camped with his back to it."),
      ])),
  editorialNote=("The reports are reconstructions in English, built from the accounts of Polybius and Livy, who disagree on numbers, on who was present and on details of the day. "
    "Where a speaker states a figure or an argument it is the ancient author's. Livy gives Servilius the smaller camp at Gereonium, says the camps at Cannae kept the same distribution of troops, and has Atilius sent home; "
    "Polybius has both men in the centre. Livy places the checked pursuit and the camp left with its fires lit before Hannibal moved to Cannae. The quaestor's words are not recorded: "
    "he states only what Polybius and Livy report about supply and the Senate. No birth year was found for any Roman here in the sources used: the ages used for casting are inferred from the offices each man had held and the minimum ages of the later lex Villia, "
    "and the English voices are a staging convention. " + NOTE_COMMON +
    "Cut for want of a free online source: any reckoning of the solar season of the Roman date, and modern arguments that the tradition blaming Varro is biased."),
)

CARTHAGINIAN = dict(
  factionName="Carthaginian army in Italy (Hannibal, on the Aufidus)", commanderTitle='General',
  setting=dict(location="Hannibal's camp on the Aufidus, near Cannae", localTime='the morning, as the Romans cross the river', dateLabel='2 August 216 BC'),
  accentPool=['en-FR'],
  advisors=[
    dict(role='OPS', rank='General', name='Mago', post="Hannibal's brother, with him in the centre", age=28, claims=['k01', 'k02', 's18']),
  ],
  nodes=[
    dict(nodeId='ops_crossing', parentId=None, role='OPS', title='The Romans are crossing',
      summary='The consul has drawn up the forces of both camps across the river: an army more than double ours, its maniples massed deep.',
      transcript=[
        "Brother, they are coming over.",
        "Just after sunrise the consul began to move his forces out of both camps.",
        "Those from the larger camp crossed the river and were put in order of battle at once, and those from the other camp are drawn up next to them in the same line.",
        "Their Roman cavalry stand close to the river, on their right wing.",
        "Their foot stand next, with the maniples closer together than was their usage, and each many times deeper than its front.",
        "The cavalry of their allies are on the far left.",
        "It is an army more than double our own.",
        "Our people were confounded at first, by the number and by the boldness of their general.",
        "Gisco said to you that the number of the enemy amazed him.",
        "You answered that something more amazing still had escaped his notice: that in all that multitude there is no one called Gisco.",
        "Our slingers and pikemen are over the river and stationed in front.",
      ],
      mapState=ms(FIELD, 11, 'ENEMY_DISPOSITIONS', CANNAE, 'The plain by Cannae'),
      anchors=[('close to the river', 'ops_line'), ('more than double our own', 'ops_ground'), ('both camps', 'ops_supply')],
      claims=['s12', 's13', 'k03', 'k04', 'k09']),
    dict(nodeId='ops_line', parentId='ops_crossing', role='OPS', title='Our line and the crescent',
      summary='Horse on both wings, the Africans in two halves, and the Spaniards and Celts pushed forward in a crescent.',
      transcript=[
        "Brother, this is the line as you have ordered it.",
        "On our left, close to the river, the Spanish and Celtic horse under Hasdrubal will stand facing the Roman cavalry.",
        "Next to them will stand half of the heavy-armed Africans.",
        "Then will come the Spanish and Celtic infantry, and after them the other half of the Africans.",
        "On the right wing will be the Numidian horse.",
        "You and I take the centre.",
        "The Africans are armed in the Roman fashion, with the choicest of the arms captured in the earlier battles.",
        "A man might take most of them for Romans.",
        "You mean to advance the central companies of the Spaniards and Celts, with the rest keeping contact but gradually falling off, so that the line makes a crescent.",
        "The Spaniards and Celts are to begin the action, and the Africans are to be the reserve.",
        "We have about ten thousand horse, and our infantry, the Celts included, is not much over forty thousand.",
      ],
      mapState=ms(FIELD, 11, 'NONE', CANNAE, 'The plain by Cannae'),
      anchors=[('about ten thousand horse', 'ops_ground'), ('facing the Roman cavalry', 'ops_crossing'), ('captured in the earlier battles', 'ops_supply')],
      claims=['s05', 's16', 's17', 's18', 's19']),
    dict(nodeId='ops_ground', parentId='ops_crossing', role='OPS', title='The ground, the sun and the wind',
      summary='Cavalry ground such as you hoped for, the sun in no one\'s eyes, and the wind from Mount Vultur at our backs.',
      transcript=[
        "Brother, this is the ground you hoped for, and you told the army why.",
        "You asked the men what greater boon they could crave from the gods than to fight the decisive battle on such ground, greatly superior as we are in cavalry.",
        "You reminded them that they have beaten the Romans in three great battles.",
        "You said you had compelled the Romans to a fight they can no longer avoid.",
        "Now the consuls have given you what you hoped for: a battle on ground made for the movements of cavalry, the arm in which we have never yet been beaten.",
        "The Romans face south and we shall face north, so the rising sun troubles neither army.",
        "You fixed the camp near the village of Cannae with our backs to the wind that blows from Mount Vultur.",
        "It fills these dry plains with clouds of dust.",
      ],
      mapState=ms(dict(lat=41.2, lon=16.0), 3, 'WEATHER', CANNAE, 'Cannae'),
      anchors=[('greatly superior as we are in cavalry', 'ops_line'), ('a fight they can no longer avoid', 'ops_supply'), ('The Romans face south', 'ops_crossing')],
      claims=['k05', 'k08', 's15', 's20']),
    dict(nodeId='ops_supply', parentId='ops_crossing', role='OPS', title='Corn, pay and the days before',
      summary='Want of corn would not let the army stay where it was, and at Cannae you took the Roman stores. The Roman commanders quarrel, and most of their men are recruits.',
      transcript=[
        "Brother, remember what brought us here.",
        "We did not move out of the camp near Geronium until the season was far enough on to get supplies from the year's crops.",
        "There was nothing left anywhere for us to seize, for all the corn had been stored in the cities.",
        "For want of corn we could not have stayed there many days.",
        "The men protested loudly over their arrears of pay and complained of starvation.",
        "Then you seized the citadel of Cannae, where the Romans had collected the corn and other supplies from the country round Canusium.",
        "You judged it in our interest to compel the enemy to fight by every means in our power.",
        "Before we marched, you knew what went on in their camp as well as in your own.",
        "Their commanders quarrel, and two thirds of their army are recruits.",
        "Yesterday you drew up the army along the river, and no one came out to meet you.",
        "So you sent the Numidians against the water-bearers of their lesser camp, and they rode up to its very palisade.",
      ],
      mapState=ms(dict(lat=41.26, lon=16.11), 4.5, 'NONE', CANUSIUM, 'Canusium'),
      anchors=[('compel the enemy to fight', 'ops_ground'), ('Their commanders quarrel', 'ops_crossing'), ('the Numidians', 'ops_line')],
      claims=['k06', 'k07', 'k11', 'k12', 's01', 's10', 's11', 's22']),
  ],
  features=[
    dict(featureId='site_cannae', kind='SITE', label='Cannae citadel (taken, with the Roman stores)', allegiance='FRIENDLY', confidence='CONFIRMED', position=CANNAE, overlays=[], claims=['s01', 's38']),
    dict(featureId='site_canusium', kind='SITE', label='Canusium', allegiance='NEUTRAL', confidence='CONFIRMED', position=CANUSIUM, overlays=[], claims=['s01', 's39']),
  ] + camps('ENEMY', 'FRIENDLY') + roman_line('ENEMY') + punic_line('FRIENDLY'),
  gate=dict(
    prompt="The Romans are over the river and forming, more than double your numbers, their maniples massed deep. Your line is ready to follow. Your order, Hannibal?",
    claims=['k09', 's24', 's25', 's26', 's27', 's28', 's29', 's34', 's35', 's36'],
    historicalOutcome=("Hannibal crossed the river in two places and drew up his line. On the left the Spanish and Celtic horse met the Roman cavalry in a fight where, Polybius says, the men dismounted and fought man to man. "
      "In the centre the Spaniards and Celts gave way before the weight of the legions, and the Romans pressed on until they had the Africans on both flanks. Hasdrubal, having cut up very nearly all the Roman cavalry by the river, "
      "came across to help the Numidians, the allied horse fled, and he charged the legions in the rear. Polybius says the Romans were surrounded and finally all killed where they stood. Polybius gives about seventy thousand Roman dead; Livy 45,500 infantry and "
      "2,700 cavalry; Plutarch fifty thousand. Of Hannibal's army Polybius says about four thousand Celts, fifteen hundred Spaniards and Africans and two hundred cavalry fell; Livy reports it said that as many as 8,000 of his best troops were collected for burial. Livy says Maharbal then told Hannibal "
      "he would feast in the Capitol in five days, and, when he did not march, that he knew how to win a victory but not how to use it. Livy says Varro, on his return, was formally thanked because he had not despaired of the republic. Polybius says Rome recovered its supremacy in Italy and afterwards defeated the Carthaginians. "
      "The Roman date, the fourth day before the Nones of Sextilis, is given by Aulus Gellius and Macrobius from Quintus Claudius."),
    choices=[
      dict(choiceId='crescent', label='Accept battle: the centre forward in a crescent, the Africans held back.', isHistorical=True,
        rationale="The ground is made for cavalry and both wings are yours to win. Let the Spaniards and Celts begin the action in front and keep the Africans as the reserve.",
        outcome=("This is what Hannibal did. Polybius says the Spaniards and Celts gave way before the legions, and the Romans, crowding to the centre and pressing after them, were caught between the two divisions of Africans, as Hannibal had designed, "
          "while Hasdrubal's cavalry charged their rear. Polybius's verdict is that the numerous cavalry contributed most to the victory. Dodge (1891) calls the advance and withdrawal of the centre a dangerous evolution unless carried out "
          "with the greatest exactitude and unless the Roman centre was checked at the proper time."),
        claims=['s17', 's25', 's26', 's31', 's33']),
      dict(choiceId='straight_line', label='Accept battle in a straight line of even depth.', isHistorical=False,
        rationale="Meet them in the ordinary way, the Africans in the line beside the Spaniards and Celts, and trust the cavalry on the wings to decide it.",
        outcome=("Nobody can know: no ancient author and no historian read for this briefing weighs this option. What the sources do say is that Polybius credits the victory above all to the cavalry, which a straight line would also have had, "
          "and that the Celtic line, deployed thin, was easily penetrated by the weight of the Roman maniples. Whether a line without the crescent would have held long enough is not something the sources answer."),
        claims=['s25', 's31']),
      dict(choiceId='decline', label='Decline battle today and stay in camp.', isHistorical=False,
        rationale="The Romans refused you yesterday. You hold the stores of Cannae and can refuse them in turn, and wait for a day and a field still more to your liking.",
        outcome=("Nobody can know. Polybius says Hannibal saw that it was imperative for him to give battle, and had judged it in his interest to compel the enemy to fight by every means. Livy says that before the move to Cannae he was so short of corn "
          "that he could not stay many days where he was, and that, as was afterwards discovered, hardly ten days' rations had remained to him when the consuls arrived. The consuls commanded on alternate days, and the consul who had refused battle "
          "the day before would have held the command again on the morrow."),
        claims=['k06', 's06', 's10', 's22', 's23']),
    ],
    groundTruth=[
      dict(believed="It is an army more than double our own.",
        actual="Polybius gives the Romans about eighty thousand foot and rather more than six thousand horse, though Livy says his authorities vary too much to assert anything as certain. Not all of them were in the line: Polybius says Aemilius had left ten thousand foot in his own camp to break into Hannibal's camp during the battle and capture the baggage.",
        claims=['k04', 's04', 's30']),
      dict(believed="The Spaniards and Celts are to begin the action, and the Africans are to be the reserve.",
        actual="It went as designed. Polybius says the Spaniards and Celts gave way under the weight of the legions and the Romans, pressing after them, were caught between the two divisions of Africans. Dodge (1891) judges it a dangerous evolution that depended on the greatest exactitude.",
        claims=['s17', 's25', 's33']),
      dict(believed="A battle on ground made for the movements of cavalry.",
        actual="Livy says that by the river there was no room to manoeuvre, and Polybius that the horsemen dismounted and fought man to man. Hasdrubal's horse won there, crossed to the other wing, and then charged the legions in the rear. Polybius concludes that the cavalry contributed most to the victory.",
        claims=['k08', 's24', 's26', 's31']),
      dict(believed="You fixed the camp near the village of Cannae with our backs to the wind that blows from Mount Vultur.",
        actual="Livy says the wind called the Vulturnus did blow great clouds of dust into the Romans' faces, and Plutarch and Appian agree. Polybius's account does not mention it, and Kromayer (1912) judges the notice apocryphal.",
        claims=['s20', 's21']),
      dict(believed="Their commanders quarrel.",
        actual="Polybius says Aemilius opposed fighting on flat, treeless ground against superior cavalry and Terentius was of the contrary opinion. Livy says Varro gave the signal without consulting his colleague, and that Paulus, though he disapproved, followed because he was bound to support it.",
        claims=['k07', 's07', 's12']),
    ],
    map=dict(
      mapState=ms(FIELD, 10, 'ENEMY_DISPOSITIONS', G['punic_infantry_crescent'][2], 'The crescent'),
      corrections=[
        dict(featureId='front_punic_inf', verdict='AS_PLOTTED', claims=['p01', 'p07'],
          note="Plotted where Kromayer and Veith draw it. Kromayer (1912) says the right bank below Cannae had more and more gained ground since the end of the nineteenth century; Arnold (1886) had called the left-bank view almost universal, and the Cambridge Ancient History (1930) placed it on the left bank."),
      ],
      unplotted=[
        dict(featureId='gt_venusia', kind='SITE', label='Venusia: the consul Terentius escapes here', allegiance='ENEMY', confidence='CONFIRMED', position=VENUSIA, overlays=[], claims=['s28', 's40'],
          note="Polybius says seventy horsemen escaped to Venusia with Terentius; Livy says about fifty."),
        dict(featureId='gt_vultur', kind='SITE', label='Mount Vultur: the quarter of the wind, in Livy', allegiance='NEUTRAL', confidence='CONFIRMED', position=VULTUR, overlays=[], claims=['s20', 's41'],
          note="Livy says the wind that fills these plains with dust blows from Mount Vultur, and that Hannibal camped with his back to it."),
      ])),
  editorialNote=("The report is a reconstruction in English, built from the accounts of Polybius, Livy and Plutarch, who disagree on numbers, on commanders and on details of the day: "
    "Polybius names Hanno on the right wing, Livy Maharbal, so neither is named here. Where the speaker states a figure or an argument it is the ancient author's; the wind is Livy's and is absent from Polybius. "
    "The want of corn, the arrears of pay and what Hannibal knew of the Roman camp are also Livy's, told of the camp before the move to Cannae. "
    "Only Mago reports, because he is the one officer at Hannibal's side whose age can be bounded at all: no source read gives a birth year for Hasdrubal, Hanno, Maharbal or Gisco, and Mago's age is inferred only from his being the younger brother "
    "of Hannibal, who was born in 247 BC. The accented English voice is a staging convention, and Mago's rank is a label for the chart, not a title from the sources. " + NOTE_COMMON +
    "Cut for want of agreement or of a free online source: the false deserters and the ambush told by Livy and Appian, and any reckoning of the solar season of the Roman date."),
)

if __name__ == '__main__':
    which = sys.argv[1:] or ['roman', 'carthaginian']
    if 'roman' in which: build('roman', ROMAN)
    if 'carthaginian' in which: build('carthaginian', CARTHAGINIAN)
