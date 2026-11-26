# troy_landing_1194bc__achaean: the Achaean fleet off the shore of Troy. Built by research/troy__common/build.py.
# TIER_5_LEGENDARY: every unmarked statement is what a named ancient text says; the earliest text wins.
# Coordinates: research/troy_landing_1194bc__achaean/gazetteer.md (theater file `places` and the local gazetteer TROAD).
S, P = 'SCHOLAR', 'PROJECT'
TROY = dict(lat=39.957362, lon=26.238011)          # Hisarlik: OSM way/423938794
TENEDOS = dict(lat=39.820585, lon=26.035321)       # the island (Bozcaada)
TENEDOS_TOWN = dict(lat=39.834734, lon=26.070192)  # its town and harbour: OSM node/7446867755
SIGEUM = dict(lat=40.007837, lon=26.198955)        # the cape at Kumkale
RHOETEUM = dict(lat=40.009681, lon=26.303295)      # OSM way/183604717 "Rhoiteion"
ELAEUS = dict(lat=40.054457, lon=26.223326)        # on the tip of the Chersonese
KUMTEPE = dict(lat=39.97812, lon=26.195977)        # OSM way/217554471: the centre chosen for the landing shore
BESIK = dict(lat=39.916958, lon=26.159399)         # Beşiktepe, on Beşik Bay: OSM way/212382335
FLEET = dict(lat=40.030, lon=26.235)               # open water in the mouth of the strait (this project's point)
OLD_SHORE = dict(lat=39.9637, lon=26.2297)         # one kilometre north-west of Hisarlik (this project's point)
SEA_1 = dict(lat=39.915, lon=26.105)               # sea waypoints of the crossing (this project's drawing)
SEA_2 = dict(lat=40.005, lon=26.160)
SEA_3 = dict(lat=40.028, lon=26.195)

SHORE_NOTE = ("No text says where on the coast the host came in. The plot follows Strabo, who puts the Naval Station near Sigeum, twenty stadia from the Ilium of his day. "
              "The University of Delaware's report (2003) on the work of Kraft, Rapp, Kayan and Luce quotes Kraft that Troy once stood beside a large bay, now filled, "
              "and adds that it appears Strabo correctly calculated at about four kilometres the distance of Troy from the Greek camp and ship station. "
              "The rival reading moors the ships at Beşik Bay, on the Aegean coast to the south-west. ")

SPEC = dict(
  legend="The Trojan War as Greek and Roman poets and mythographers told it, centuries after the age they set it in: a legend, not a record of events.",
  legendClaims=['c400', 'c403', 'c412', 'c418', 'c419', 'c394', 'c465'],
  factionName='The Achaean host (Agamemnon, off the shore of Troy)',
  commanderTitle='Commander of the whole army',
  setting=dict(location='Aboard the ships, off the shore of Troy', localTime='No text gives the hour',
               dateLabel="The second sailing from Aulis, some ten years before Troy's fall in the poets' count (about 1194 BC: ten years before the 1184 BC that a modern list gives for Eratosthenes's reckoning)"),
  theaterId='TROAD', accentPool=['en-GB'],
  advisors=[
    dict(role='OPS', rank='Captain', name='Achilles', post='Captain of the fifty ships of the Myrmidons, sent from Phthia by Peleus', age=25, assumed=True,
      claims=['c102', 'c103', 'c014', 'c034']),
    dict(role='INTEL', rank='Captain', name='Odysseus', post='Captain of the Cephallenians of Ithaca, the peer of Zeus in counsel', age=40, assumed=True,
      claims=['c087', 'c180', 'c091']),
    dict(role='WEATHER', rank='The seer', name='Calchas', post='Son of Thestor, far the best of bird-diviners, who guided the ships to Ilios', age=50, assumed=True,
      claims=['c093', 'c095']),
    dict(role='LOGISTICS', rank='King', name='Nestor', post='King in Pylos, leader of ninety hollow ships', age=70, assumed=True,
      claims=['c084', 'c083']),
  ],
  nodes=[
    dict(nodeId='ops_shore', role='OPS', title='The ships hang back from the shore',
      summary="The fleet has neared the shore of Troy. The Trojans have marched in arms to the sea. It is foretold that the first man ashore will perish, and the crews are delaying. Thetis has charged Achilles not to be first.",
      transcript=[
        "Lord Agamemnon, the fleet came as far as Tenedos, and now it has neared the shore of Troy.",
        ("The shore before us lies inside the mouth of the Hellespont, between two headlands.", S),
        "The Trojans have had word of our approach and have marched in arms down to the sea.",
        "They mean to keep us from landing by throwing stones.",
        "It has been foretold to the host that the man who first reaches the Trojan shore will perish.",
        "The fleet is close in, and the crews are delaying.",
        "Thetis has charged me not to be the first to land from the ships.",
        "The first to land, she says, will be the first to die.",
        "She forewarned me once already: if I killed Tenes, I should die by the hand of Apollo.",
        "Tenes saw us coming in to Tenedos and tried to keep us off by throwing stones, and I killed him with a sword-cut in the breast.",
        "I have the fifty ships of the Myrmidons with me.",
      ],
      map=(39.935, 26.17, 2.2, 'ENEMY_DISPOSITIONS', 39.97812, 26.195977, 'The shore: Trojans in arms'),
      anchors=[('marched in arms down to the sea', 'intel_troy'), ('the hand of Apollo', 'omens'), ('fifty ships of the Myrmidons', 'log_ships'), ('as far as Tenedos', 'log_before')],
      claims=['c013', 'c036', 'c043', 'c035', 'c034', 'c016', 'c102'],
      basis=['c261', 'c281', 'c334', 'c331']),
    dict(nodeId='intel_troy', parentId='ops_shore', role='INTEL', title='What is known of Troy',
      summary="Rumour ran ahead of the fleet and the Trojans stand ready. Poseidon is said to have built the walls; Heracles is said to have sacked the city once with six ships. Where the city stands, on a bay between the headlands, is a modern reconstruction.",
      transcript=[
        "Lord Agamemnon, rumour ran ahead of the fleet, and the Trojans stand ready to keep us from landing.",
        ("Between the two headlands a shallow bay runs inland towards the city.", S),
        ("The city stands beside that bay, on something of a promontory.", S),
        ("The river Scamander comes down into the bay.", S),
        ("From the city the peak of Tenedos can be seen, over the low hills along the western shore.", S),
        "At Aulis some in the host declared that Poseidon was aiding Troy, because he built the walls of that great city.",
        "Men say that Heracles once came here for the mares of Laomedon with only six ships and a smaller host, and yet sacked Ilios.",
        ("Priam is said to have fifty sons, nineteen of them born of one mother.", P),
        "After Philoctetes was bitten, I put him ashore on the island of Lemnos by your orders, with the bow of Heracles.",
        "The army could not endure the stench of his wound.",
        "I have twelve ships here, with vermilion prows.",
      ],
      map=(39.985, 26.235, 4.5, 'ENEMY_DISPOSITIONS', 39.957362, 26.238011, 'Ilios'),
      anchors=[('ready to keep us from landing', 'ops_shore'), ('At Aulis', 'omens'), ('twelve ships', 'log_ships')],
      claims=['c157', 'c138', 'c139', 'c180', 'c087'],
      basis=['c327', 'c328', 'c329', 'c324', 'c140']),
    dict(nodeId='omens', parentId='ops_shore', role='WEATHER', title='The sign at Aulis: nine years, and the tenth',
      summary="Calchas guided the ships to Ilios and confirmed the course Telephus showed. At Aulis a serpent ate eight sparrow chicks and their mother; he read it as nine years of war, and the city taken in the tenth.",
      transcript=[
        "Lord Agamemnon, by the prophetic power that Phoebus Apollo gave me I have guided the ships to Ilios.",
        "Telephus showed the course to steer, and I confirmed it by divination.",
        "At Aulis, while we sacrificed, a serpent, blood-red on the back, glided from beneath the altar and darted to the plane-tree.",
        "It ate eight sparrow chicks, and the mother that bore them was the ninth.",
        "Zeus, who sent it, turned it to stone.",
        "I read the sign for the host: for so many years shall we make war here, and in the tenth we shall take the city.",
        "When Artemis sent stormy winds to keep us from sailing, I told you of the anger of the goddess, and bade you sacrifice Iphigenia.",
        "When Achilles was nine years old I declared that Troy could not be taken without him.",
        "At Tenedos, while the host was feasting, a snake bit Philoctetes.",
        "Apollo rules mightily over Tenedos.",
      ],
      map=(39.92, 26.12, 2.2, 'NONE', 39.820585, 26.035321, 'Tenedos'),
      anchors=[('Telephus showed the course', 'log_before'), ('Troy could not be taken without him', 'ops_shore'), ('guided the ships', 'log_ships')],
      claims=['c093', 'c005', 'c094', 'c095', 'c177', 'c098', 'c013', 'c283']),
    dict(nodeId='log_ships', parentId='ops_shore', role='LOGISTICS', title='The ships, leader by leader',
      summary="Agamemnon a hundred ships; Menelaus sixty; Nestor ninety; Diomedes eighty; Idomeneus eighty; Achilles fifty; Protesilaus forty; Ajax twelve; Odysseus twelve; the seven of Philoctetes, who lies on Lemnos.",
      transcript=[
        "Lord Agamemnon, you are captain of a hundred ships, and with you follow the most men by far, and the best.",
        "They are the men of Mycenae and of Corinth and the towns round them.",
        "Your brother Menelaus leads sixty ships from Lacedaemon, marshalled apart.",
        "With me from Pylos are ranged ninety hollow ships.",
        "Diomedes leads eighty black ships, the men of Argos and Tiryns.",
        "Idomeneus, famed for his spear, has eighty black ships from Crete, and Meriones with him.",
        "Achilles is captain of fifty ships.",
        "The men of Phylace have Protesilaus as their leader, with forty black ships.",
        "Ajax has led twelve ships from Salamis.",
        "Odysseus has twelve.",
        "Philoctetes was leader of seven ships, and he lies on Lemnos, where we left him with the wound of a water-snake.",
      ],
      map=(40.0, 26.2, 3.0, 'NONE', 40.030, 26.235, 'The fleet'),
      anchors=[('where we left him', 'intel_troy'), ('captain of fifty ships', 'ops_shore'), ('With me from Pylos', 'log_before')],
      claims=['c076', 'c080', 'c084', 'c122', 'c123', 'c102', 'c012', 'c121', 'c087', 'c020']),
    dict(nodeId='log_before', parentId='ops_shore', role='LOGISTICS', title='Mysia and Aulis: what went wrong before',
      summary="The first sailing reached Teuthrania and sacked it, taking it for Ilium; a storm scattered the fleet. Eight years passed. Telephus was healed to be the guide. At Aulis Artemis held the fleet with winds. Then Tenedos, and a quarrel.",
      transcript=[
        "Lord Agamemnon, this is the second time the host has put to sea.",
        "The first time we reached Teuthrania and sacked it, taking it for Ilium.",
        "Telephus came out to the rescue and killed Thersander, the son of Polynices, and was himself wounded by Achilles.",
        "As we put out from Mysia a storm came on us and scattered us.",
        "Eight years passed before we came again to Aulis.",
        "We had no leader who could show us the way to Troy.",
        "Telephus was led by an oracle to go to Argos, and Achilles healed him so that he might be our guide on the voyage to Ilium.",
        "At Aulis the second time you shot a stag and boasted that you surpassed Artemis.",
        "The goddess was so angry that she sent stormy winds and kept us from sailing, until Calchas told us of her anger.",
        "Then we sailed as far as Tenedos.",
        "There Achilles quarrelled with you, because he was invited late.",
      ],
      map=(39.87, 26.3, 1.3, 'NONE', 39.820585, 26.035321, 'Tenedos'),
      anchors=[('taking it for Ilium', 'intel_troy'), ('Calchas told us of her anger', 'omens'), ('Achilles quarrelled with you', 'ops_shore')],
      claims=['c001', 'c173', 'c004', 'c167', 'c101', 'c177', 'c013', 'c014']),
  ],
  features=[
    dict(featureId='site_troy', kind='SITE', label='Ilios (the mound of Hisarlik)', allegiance='ENEMY', confidence='CONFIRMED', position=TROY, overlays=[],
      claims=['c093'], basis=['c354', 'c465', 'c295'],
      inference=dict(by=S, note="The poems name the city Ilios and give it no place on a modern map. It is plotted at the mound of Hisarlik, which the University of Tübingen's Troia project identifies with Troia and which, Rose says, had been identified as the place of the Trojan War by the seventh century BC. Strabo denied that the Ilium of his day stood where Homer's city had.")),
    dict(featureId='site_tenedos', kind='SITE', label='Tenedos: the last halt', allegiance='NEUTRAL', confidence='CONFIRMED', position=TENEDOS, overlays=[],
      claims=['c013'], basis=['c304'],
      inference=dict(by=S, note="The Cypria, as Proclus summarises it, brings the fleet as far as Tenedos. Strabo describes the island, not more than forty stadia from the mainland; the modern map's search for Tenedos returns the island of Bozcaada, where it is plotted.")),
    dict(featureId='route_crossing', kind='ROUTE', label='The crossing from Tenedos', allegiance='FRIENDLY', confidence='PROBABLE', path=[TENEDOS_TOWN, SEA_1, SEA_2, SEA_3, FLEET], overlays=[],
      claims=['c013', 'c036'], basis=['c331', 'c334'],
      inference=dict(by=P, note="The texts give only the two ends: Tenedos, and the shore of Troy. No text describes the course between them. The line is this project's drawing, from the island's harbour town round Cape Sigeum into the mouth of the Hellespont, where the reading followed here puts the landing; it is approximate.")),
    dict(featureId='zone_fleet', kind='ZONE', label='The fleet, standing off', allegiance='FRIENDLY', confidence='CONFIRMED', position=FLEET, radiusKm=1.5, overlays=[],
      claims=['c036'], basis=['c331', 'c334', 'c281'],
      inference=dict(by=S, note="Hyginus says only that the fleet had neared the shore. Where it stood is not told. " + SHORE_NOTE + "The circle is this project's placing, in today's open water off that shore.")),
    dict(featureId='zone_shore', kind='ZONE', label='The shore: Trojans in arms', allegiance='ENEMY', confidence='CONFIRMED', position=KUMTEPE, radiusKm=2, overlays=['ENEMY_DISPOSITIONS'],
      claims=['c043'], basis=['c331', 'c301', 'c327', 'c328', 'c333'],
      inference=dict(by=S, note="Apollodorus has the Trojans march in arms to the sea. " + SHORE_NOTE + "The coast drawn on this chart is today's: the circle lies on what is now dry land, centred by this project on the mound the modern map names Kumtepe, about four kilometres from Hisarlik. Kraft and his colleagues say exact shorelines of that age remain hard to fix.")),
    dict(featureId='site_sigeum', kind='SITE', label='Western headland (Sigeum)', allegiance='NEUTRAL', confidence='PROBABLE', position=SIGEUM, overlays=[],
      claims=['c261'], basis=['c288', 'c316'],
      inference=dict(by=S, note="The Iliad speaks of headlands that shut in the shore and does not name them. Strabo lists Sigeum along this coast; Walter Leaf (1912) identifies Sigeum and Rhoeteum with the two low ridges on either side of the plain of the Scamander.")),
    dict(featureId='site_rhoeteum', kind='SITE', label='Eastern headland (Rhoeteum)', allegiance='NEUTRAL', confidence='PROBABLE', position=RHOETEUM, overlays=[],
      claims=['c261'], basis=['c291', 'c316'],
      inference=dict(by=S, note="The Iliad does not name its headlands. Strabo describes Rhoeteum as a city on a hill with a low shore beside it; Walter Leaf (1912) identifies Rhoeteum with the low ridge that runs parallel to the Hellespont.")),
  ],
  gate=dict(
    prompt="The fleet has neared the shore of Troy. The Trojans are in arms at the sea, it is foretold that the first man ashore will perish, and the crews are delaying. Lord Agamemnon, what is the host to do?",
    inference=dict(by=P, note="None of the tellings used here records a council off the shore or an order by Agamemnon: in Apollodorus 'the Greeks' make sail, in Hyginus 'the others' delay. Seating Agamemnon as the one who decides, on the strength of his command of the whole army, is this project's staging. The three choices are the three courses the tellings give the host."),
    # the editorial note, the legend and the date label rest on these too
    claims=['c035', 'c036', 'c043', 'c162', 'c196', 'c197', 'c198', 'c095', 'c238', 'c415', 'c006', 'c024', 'c433', 'c212', 'c400', 'c403', 'c404', 'c412', 'c418', 'c419', 'c398', 'c247', 'c428', 'c429', 'c430', 'c432', 'c394', 'c465', 'c140', 'c261', 'c331', 'c328', 'c333'],
    choices=[
      dict(choiceId='land_now', label='Run the ships in and land at once; demand Helen afterwards', isHistorical=True,
        rationale="The Trojans are already in arms at the sea. The sign at Aulis, as Calchas read it, promises the city in the tenth year. The host has put to sea twice to reach this shore.",
        outcome="This is the course the earliest tellings give. In Proclus's summary of the Cypria the Greeks try to land at Ilium, the Trojans prevent them, and Protesilaus is killed by Hector; Achilles then kills Cycnus, the son of Poseidon, and drives the Trojans back. The Greeks take up their dead, and only then send envoys to demand Helen and the treasure. The Trojans refuse; the Greeks first assault the city, and then lay waste the country and the cities round about. The Iliad, the older poem, says only that a Dardanian warrior slew Protesilaus as he leapt from his ship, by far the first of the Achaeans, and that his wife was left in Phylace and his house but half established. Neither text mentions an oracle.",
        claims=['c043', 'c095', 'c001', 'c196', 'c197', 'c162', 'c111']),
      dict(choiceId='envoys_first', label='Send Odysseus and Menelaus to demand Helen before any man lands', isHistorical=False,
        rationale="The host has come for Helen and the property. Menelaus, more eager than any man for requital, and Odysseus, the peer of Zeus in counsel, could put the demand to the Trojans before the ships are run in.",
        outcome="This is the order of events in Apollodorus, whose Library was probably written in the first or second century AD. Putting to sea from Tenedos, the Greeks send Odysseus and Menelaus to demand Helen and the property. The Trojans summon an assembly, refuse, and threaten to kill the envoys. The Greeks, exasperated, stand to arms and make sail, and the landing follows: Protesilaus is first ashore, kills not a few, and falls by the hand of Hector; then Achilles lands with the Myrmidons. The Iliad knows the embassy, and that Antimachus bade the Trojans kill Menelaus then and there, but gives it no date. Herodotus, reporting what Egyptian priests told him, has the messengers sent after the army had disembarked. Dares sends Diomedes and Odysseus from Tenedos. Dictys puts an embassy before the host was gathered at all.",
        claims=['c023', 'c080', 'c087', 'c024', 'c046', 'c047', 'c031', 'c029', 'c026', 'c032', 'c033', 'c412']),
      dict(choiceId='hold_off', label='Hold the ships off the beach while the foretelling stands', isHistorical=False,
        rationale="It is foretold that the man who first reaches the Trojan shore will perish, and Thetis has charged Achilles not to be the first to land. The Trojans hold the shore with stones.",
        outcome="Of the texts found, only Hyginus shows the host holding back: while the others were delaying, Iolaus son of Iphiclus leapt first from his ship and was promptly killed by Hector. All called him Protesilaus after, since he was the first to die. What a longer delay would have brought, no text found says. In Ovid's Heroides Laodamia begs her husband to be the last to leave his ship. In Lucian the dead Protesilaus is charged with a rash leap and blames Fate. The one debate any text found sets before the landing is in Dares, a Latin work probably of the fifth century AD: whether to attack secretly at night or by day. Palamedes urged a landing by day, to draw the enemy out of the city, and his advice was accepted.",
        claims=['c035', 'c034', 'c043', 'c036', 'c205', 'c434', 'c435', 'c212', 'c423']),
    ],
    historicalOutcome="The story, as its earliest tellings give it, has the host land at once. In the Iliad Protesilaus, leader of the men of Phylace, leaps from his ship by far the first of the Achaeans and is killed by a Dardanian warrior. In the Cypria, as Proclus summarises it, the slayer is Hector; Achilles then kills Cycnus and drives the Trojans back, and envoys go to the city only after the dead are taken up. The Trojans refuse. The Achaeans assault the city, lay waste the country round it, and later wish to go home and are restrained by Achilles. The Iliad has the city sacked in the tenth year, as Calchas read the sign. Herodotus, in the fifth century BC, knew a tomb of Protesilaus at Elaeus in the Chersonese. None of this is a record of events, and no text found dates the landing. Clement of Alexandria preserves Eratosthenes' reckoning as intervals of years counted from the capture of Troy; a modern editor's note puts Eratosthenes' fall of Troy in 1183 BC and Rutter's list of the later Greeks' dates gives 1184; the Parian Marble, in entries partly restored, counts differently. The 1911 Encyclopaedia Britannica says that Eratosthenes' method was usually conjectural, and that guess-work, however careful, is still guess-work and not testimony.",
    groundTruth=[
      dict(believed="It has been foretold to the host that the man who first reaches the Trojan shore will perish.",
        actual="The foretelling comes late into the story. The Iliad knows no oracle, and Proclus's summary of the Cypria mentions none. Of the texts found, it first appears in Ovid's Heroides, where Laodamia writes of a prophecy without saying whose, and in Hyginus, who says 'an oracle' and names no giver. Neither names Calchas. Apollodorus has only Thetis's charge to Achilles. Ausonius, born about AD 310, adds a trick: Odysseus leapt down upon his own shield, so that his should not be the first foot to touch Trojan soil.",
        claims=['c035', 'c162', 'c111', 'c434', 'c433', 'c160', 'c092', 'c418', 'c419']),
      dict(believed="The Trojans have marched in arms to the sea to keep the host from landing.",
        actual="The tellings disagree about who meets the first man ashore. The Iliad says a Dardanian warrior and gives no name. The Cypria says Hector, whose power, Ovid says, the Greeks discovered only then, to their cost. Dictys says Aeneas. Quintus of Smyrna, in Way's translation, says Cycnus. Frazer's note adds Achates and Euphorbus from other writers. Apollodorus says the allies joined the Trojans only after nine years; Dictys has Sarpedon the Lycian first to the beach.",
        claims=['c043', 'c162', 'c196', 'c142', 'c049', 'c213', 'c116', 'c144', 'c145']),
      dict(believed="Calchas reads the sign at Aulis as nine years of war, with the city taken in the tenth.",
        actual="The story keeps his count: the Iliad has the city of Priam sacked in the tenth year. Thucydides explained the ten years by want of supplies: the Greeks, he thought, turned to farming the Chersonese and to piracy, and had they stuck to the siege the capture of Troy would have cost them less time and less trouble. Apollodorus reports another count: it is said that the war lasted twenty years.",
        claims=['c095', 'c247', 'c231', 'c232', 'c248']),
      dict(believed="Nestor counts ninety ships of his own and eighty with Idomeneus.",
        actual="Those are the Iliad's figures. Apollodorus gives Nestor forty ships and Idomeneus forty, and totals the armament at one thousand and thirteen. Thucydides read Homer's fleet as twelve hundred vessels. Dares, in R. M. Frazer's translation, counts 1,130. Scholars differ on what the Catalogue of Ships is worth: Beckman, Bryce and Cline say it is regarded as an authentic piece reflecting Bronze Age realities; Dickinson states flatly that it does not offer a good picture of Mycenaean Greece in the age of the palaces.",
        claims=['c084', 'c123', 'c009', 'c010', 'c011', 'c396'],
        inference=dict(by=S, note="The ship counts are the texts' own. What the Catalogue reflects is a matter of scholars' judgement: Beckman, Bryce and Cline (2011) against Dickinson.")),
      dict(believed="Telephus showed the course to steer, and Calchas confirmed it by divination.",
        actual="The earliest text names no other guide: the Iliad says Calchas guided the ships to Ilios by the power Apollo gave him. In the Cypria Telephus is healed so that he may be the guide. Hyginus knows an oracle that Troy could not be taken without the leadership of Telephus, and has him lead the host there, pointing out places and ways. Dictys has him sail with the fleet and leave for home once everyone was settled.",
        claims=['c005', 'c169', 'c101', 'c438', 'c170']),
      dict(believed="A shallow bay runs inland between the headlands, and the city stands near its head.",
        actual="That picture is modern geology, not the poets'. Kraft, Kayan, Rapp and Luce reconstruct a bay since filled by the two rivers, with the shore within about one kilometre of Troy at the time they assign to the Iliad, and say exact shorelines and harbours remain hard to fix. Of an earlier reconstruction by Kraft, Kayan and Erol, which ran the bay seven to eight kilometres inland, Cook thought the bay was not so deep as drawn. Walter Leaf, in 1912, held that the coast then was where it is now. Where the ships lay is as open. Strabo puts the Naval Station near Sigeum, and Pliny the fleet of Achilles there; this briefing follows them. A theory of the early twentieth century, with Dörpfeld its most prominent adherent, moors the ships at Beşik Bay instead; Burgess holds that the Iliad's placing of the ships near the Hellespont tells against it.",
        claims=['c327', 'c328', 'c329', 'c330', 'c317', 'c301', 'c309', 'c333', 'c334'],
        inference=dict(by=S, note="Every statement here is a named scholar's or ancient geographer's: Kraft, Kayan, Rapp and Luce (2001); Cook; Leaf (1912); Strabo; Pliny; Burgess.")),
      dict(believed="Calchas has guided the ships to Ilios.",
        actual="By the seventh century BC, Rose says, the mound of Hisarlik had been identified as the place of the Trojan War. Excavation there has found fortified Bronze Age settlements. Rose says the seventh was destroyed by an attack about 1200 BC, and that the destruction level does not give the identity of the attackers. Hittite texts name a land called Wilusa, which Hawkins identifies with the site of Troy and Kolb holds to be an open question; of the one reference to conflict over it between Hatti and Ahhiyawa, its editors say it is not clear whether there was a battle or merely a diplomatic dispute. Rutter concludes that belief or disbelief in the war is in the end an act of faith; Dickinson, that there is no good reason to think the tale has any close link with history; Hawkins, that it in all likelihood preserves a memory of actual events.",
        claims=['c093', 'c354', 'c465', 'c359', 'c363', 'c382', 'c386', 'c377', 'c394', 'c395', 'c391'],
        inference=dict(by=S, note="What excavation and the Hittite texts show is the reading of the scholars named: Rose (2004), Hawkins (2004), Kolb (2004), Beckman, Bryce and Cline (2011), Rutter, Dickinson.")),
    ],
    map=dict(
      map=(39.955, 26.19, 3.0, 'ENEMY_DISPOSITIONS', 40.054457, 26.223326, 'Elaeus: the tomb of Protesilaus'),
      corrections=[
        dict(featureId='zone_shore', verdict='AS_PLOTTED',
          note="In the Cypria the Trojans prevent the landing and Protesilaus is killed by Hector, before Achilles drives them back. Strabo, long after, was shown a Naval Station near Sigeum, twenty stadia from the Ilium of his day.",
          claims=['c196', 'c301'],
          inference=dict(by=S, note="The fight on the shore is the Cypria's. Its place on the chart follows Strabo, whose distance a report on the work of Kraft and his colleagues says appears correct, and lies on today's dry land.")),
        dict(featureId='site_sigeum', verdict='AS_PLOTTED',
          note="In the Iliad Achilles and Ajax draw up their ships at the two furthermost ends of the line. Pliny puts the fleet of Achilles near Sigeum. Burgess reports that the larger of the two mounds long shown there as the tombs of Achilles and Patroclus, it seems, cannot be dated earlier than the sixth century BC.",
          claims=['c219', 'c309', 'c335'],
          inference=dict(by=S, note="The Iliad names no headland. Sigeum is Pliny's placing; the dating of the mounds is reported by Burgess.")),
        dict(featureId='site_rhoeteum', verdict='AS_PLOTTED',
          note="Pliny puts the fleet of Ajax at the opposite point, by his tomb, thirty stadia from Sigeum. Leaf says the mound shown as that tomb was apparently built by Hadrian.",
          claims=['c309', 'c319'],
          inference=dict(by=S, note="Pliny's placing; the mound's date is Walter Leaf's (1912).")),
        dict(featureId='site_tenedos', verdict='AS_PLOTTED',
          note="In Virgil, Tenedos lies in sight of Troy, and at the end of the war the Greeks sail there and hide on its barren shore.",
          claims=['c311']),
      ],
      unplotted=[
        dict(featureId='gt_elaeus', kind='SITE', label='Elaeus: the tomb of Protesilaus', allegiance='NEUTRAL', confidence='CONFIRMED', position=ELAEUS, overlays=[],
          note="Herodotus says the tomb of Protesilaus, with a precinct round it holding much treasure, stood at Elaeus in the Chersonese. Strabo places his sanctuary there, opposite the Sigeian promontory.",
          claims=['c238', 'c290']),
        dict(featureId='gt_besik', kind='SITE', label='Beşik Bay: the rival anchorage', allegiance='NEUTRAL', confidence='SUSPECTED', position=BESIK, overlays=[],
          note="The other reading moors the Greek ships here, not on the shore of the Hellespont. Rutter describes it as the first natural harbour south of the entrance to the Dardanelles, often identified in the past as the most likely anchorage. Burgess reports that no naval evidence was found for the theory.",
          claims=['c333', 'c337'],
          inference=dict(by=S, note="The Beşik Bay theory, whose most prominent adherent was Dörpfeld, as Burgess reports it. The plot is the mound the modern map names Beşiktepe.")),
        dict(featureId='gt_old_shore', kind='ZONE', label='Bronze Age shore (Kraft and others)', allegiance='NEUTRAL', confidence='PROBABLE', position=OLD_SHORE, radiusKm=1, overlays=[],
          note="Kraft, Kayan, Rapp and Luce put the shoreline within one kilometre north-west of Troy at the time they assign to the Iliad. The plain drawn north of this point on the chart is later ground.",
          claims=['c328', 'c327'],
          inference=dict(by=S, note="Kraft, Kayan, Rapp and Luce (2001), who add that precise shorelines remain difficult to delineate. The circle is this project's placing, one kilometre north-west of Hisarlik.")),
      ])),
  editorialNote=(
    "This is legend, not record. Every unmarked sentence says what a named ancient text says, in the adviser's voice; the citations name the texts. "
    "Scholars place the Iliad at the close of the eighth century BC. The Cypria, written down in the seventh, is known from a summary by Proclus, either a grammarian of the Antonine age or the Neoplatonist who died in AD 485. Apollodorus's Library was probably written in the first or second century AD. The Britannica dates Ovid 43 BC to AD 17, and reports that Hyginus's Fabulae may be an abridgment of the later second century. "
    "Where they disagree the earliest is followed: the Iliad's ship counts, not Apollodorus's; the Cypria's order, landing first and envoys after; the feast at Tenedos. Later details no earlier text contradicts are kept: the foretelling (Hyginus), Thetis's charge, the killing of Tenes and the eight years (Apollodorus), the talk of Poseidon's walls (Ovid). "
    "No telling used records a council off the shore or an order by Agamemnon; seating him to decide is this project's staging. The three choices are courses the tellings give the host; none is recorded as weighed. "
    "The advisers' words are reconstructions, worded after Murray, Evelyn-White, Frazer, Grant and More. Ages, voices and accent are staging; Calchas takes the weather seat as reader of omens. The tellings followed give no wind, season or hour; none is stated. "
    "The date is ancient chronography's: Eratosthenes' intervals as Clement reports them, 1183 BC for the fall in a modern editor's note, 1184 in Rutter's list; the Parian Marble differs. The landing is set ten years earlier, by the Iliad's tenth year. "
    "On the chart Ilios at Hisarlik, the two headlands (unnamed in the Iliad), the bay and the ships' place are scholars' identifications, and marked; the briefing follows Strabo's Naval Station near Sigeum, with Beşik Bay the rival. Coast, relief and river channels are today's; the Bronze Age shore is reconstructed within a kilometre of Troy, so the landing shore lies on today's dry land. "
    "This project's inferences: that the host knew of Priam's fifty sons (he states them in the Iliad's tenth year), and the line of the crossing. "
    "The tray's papers are drawn by the project: a named translation's wording or, where captioned so, modern evidence. Four archival images are modern photographs: a Roman wall painting from Pompeii of the sacrifice at Aulis (the Naples museum permits photography for educational, non-commercial purposes) and three views of today's ground at Hisarlik. Portraits are ancient artists' imaginings: the Calchas mirror, photographed for the Vatican Museums' site, is public domain on Commons's statement; which krater figure is Nestor is this project's reading. The emblem is the Lion Gate relief, not a flag. "
    "The skin is a placeholder drawn for a later era. "
    "Cut: the embassy as something already seen, any total of ships or men, and Hector as a known enemy."),
)
