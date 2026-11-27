# Nagasaki: Bockscar over Kokura, about 10:30 Japanese time on 9 August 1945 (Sweeney's seat).
# Built by: python3 research/atomic_bombings_1945__common/build.py nagasaki_1945__american [--draft]
# Times in the transcripts are Japanese time. Ashworth's flight log keeps Tinian time, one hour ahead
# (c715): its 0347, 0400, 0500, 0900, 0950 and 1044 are given here as about 02:47, 03:00, 04:00,
# 08:00, 08:50 and 09:44. Coordinates: research/atomic_bombings_1945__common/gazetteer.md.
KOKURA = dict(lat=33.8845, lon=130.8743)        # OSM way 153209407, Kokura Castle (basemap place)
NAGASAKI = dict(lat=32.7502, lon=129.8781)      # OSM node 568515366, place=city (basemap place)
PREF_OFFICE = dict(lat=32.7499, lon=129.8674)   # OSM way 561130215, Nagasaki Prefectural Office (modern site), east shore of the harbour
URAKAMI_EAST = dict(lat=32.7650, lon=129.8660)  # by eye: east bank of the lower Urakami, from the field order's description (no source gives coordinates)
YAKUSHIMA = dict(lat=30.3479, lon=130.5245)     # OSM relation 4098977
IWO_JIMA = dict(lat=24.7803, lon=141.3206)      # OSM way 635777603
HYPOCENTER = dict(lat=32.7733, lon=129.8632)    # OSM way 497057024, Hypocenter Park
CATHEDRAL = dict(lat=32.7762, lon=129.8684)     # OSM way 280652259, Urakami Cathedral (rebuilt on its site)
MED_SCHOOL = dict(lat=32.7733, lon=129.8686)    # OSM way 90567268, Nagasaki University School of Medicine (successor of the Medical College)
YAWATA = dict(lat=33.8809, lon=130.7940)        # OSM way 88818243, the steel works (basemap place)

SPEC = dict(
  factionName='United States Army Air Forces (Major Sweeney, in the B twenty-nine Bockscar)',
  commanderTitle='Aircraft commander, Bockscar, and commander of the 393rd Bombardment Squadron',
  setting=dict(location='B twenty-nine Bockscar, over Kokura, northern Kyushu', localTime='about 10:30 Japanese time (11:30 on Tinian, an hour ahead)', dateLabel='9 August 1945'),
  theaterId='NORTHERN_KYUSHU', accentPool=['en-US'],
  notice=("This scenario is the second atomic bombing. You sit in the seat of Major Charles W. Sweeney, aircraft commander of the B twenty-nine Bockscar, "
          "over Kokura in northern Kyushu at about 10:30 Japanese time on 9 August 1945: the primary target is hidden, the order says the bomb must be aimed by eye, and the fuel is running down. "
          "The reports are reconstructed from the weaponeer's flight log and his narrative of 1946, a crewman's book of 1946 and the crew's much later recollections, which disagree on much, above all on who decided. "
          "After the order, the telling shows what the bomb did to the people of Nagasaki, with photographs of the injured and the dead."),
  advisors=[
    dict(role='OPS', rank='Commander, United States Navy', name='Frederick L. Ashworth', post='Weaponeer, in charge of the bomb', age=33, claims=['c579', 'c580', 'c523']),
    dict(role='INTEL', rank='Captain', name='Kermit K. Beahan', post='Bombardier', age=27, claims=['c581', 'c523']),
    dict(role='LOGISTICS', rank='Second Lieutenant', name='Frederick J. Olivi', post='Third pilot (the crew’s usual co-pilot)', age=23, claims=['c583', 'c575', 'c523']),
  ],
  nodes=[
    dict(nodeId='ops_kokura', role='OPS', title='Three runs on Kokura, and the aiming point never seen',
      summary="Since about 09:44 the aircraft has made three runs on Kokura. Smoke and haze hide the target, flak is bursting and fighters are coming up. The orders are for a visual run, on Kokura first and Nagasaki second.",
      transcript=[
        "Major, we reached the initial point at about 09:44 Japanese time and began our runs on Kokura.",
        "The target was completely obscured by smoke and haze.",
        "Two more runs were made, in the hope that we might pick it up on closer observation.",
        "At no time has the aiming point been seen.",
        "After the first pass I suggested we come round and try it from a different direction.",
        "Now anti-aircraft fire is bursting around us, and a number of enemy fighters are coming up after us.",
        "We have spent about forty-five minutes in the target area.",
        "The orders called for a visual run, on Kokura first and Nagasaki second.",
        "The weather reports this morning gave good conditions at both, and so we chose the primary.",
        "The bomb is armed, and it is in my charge.",
        "Lieutenant Olivi has the engineer's fuel figures, and Captain Beahan can tell you what the bombsight shows.",
      ],
      map=(33.88, 130.86, 6, 'ENEMY_DISPOSITIONS', 33.8845, 130.8743, 'Kokura'),
      anchors=[('completely obscured by smoke and haze', 'intel_kokura'), ('about forty-five minutes', 'log_fuel'), ('The bomb is armed', 'ops_weapon'), ('Nagasaki second', 'intel_nagasaki')],
      claims=['c733', 'c715', 'c647', 'c547', 'c553', 'c524', 'c600', 'c615', 'c540', 'c604', 'c580', 'c3003', 'c3021']),
    dict(nodeId='intel_kokura', parentId='ops_kokura', role='INTEL', title='What the bombsight shows',
      summary="The weather plane reported three-tenths low cloud at Kokura and improving conditions. On three runs Beahan has not once had the aiming point in the sight. The radar operator reports fighters coming up.",
      transcript=[
        "Major, Kokura was given first choice, and the aiming point lies inside the Army arsenal there.",
        "At the briefing we had the maps and photographs blown up as large as possible and very detailed.",
        "The weather plane radioed good weather at Kokura: three-tenths low cloud, no intermediate or high cloud, and a forecast of improving conditions.",
        "On the first run my aiming point had a cloud hanging over it, and I could not drop.",
        "After that pass we broke off and made a right turn toward the mountains.",
        "You took us up from thirty thousand to thirty-one thousand feet, hoping to throw off their fuses, and we went in again.",
        "Three runs now, and the aiming point has not been in my sight once.",
        "Sergeant Buckley calls fighters coming up at us, about ten of them.",
        "The weather plane over Nagasaki reported good weather there too.",
      ],
      map=(33.88, 130.85, 7, 'ENEMY_DISPOSITIONS', 33.8845, 130.8743, 'Kokura: the arsenal'),
      anchors=[('good weather there too', 'intel_nagasaki'), ('fighters coming up at us', 'ops_kokura'), ('thirty-one thousand feet', 'log_fuel')],
      claims=['c303', 'c3008', 'c615', 'c540', 'c552', 'c553', 'c547', 'c3002']),
    dict(nodeId='intel_nagasaki', parentId='intel_kokura', role='INTEL', title='The secondary: Nagasaki',
      summary="Nagasaki is the secondary, about ninety-five miles away. The field order and the group's planning summary give two different aiming points. The weather plane reported it good, with increasing cloudiness forecast.",
      transcript=[
        "Major, we were briefed on two targets only: Kokura the primary and Nagasaki the secondary.",
        "Nagasaki is on the west coast of Kyushu.",
        "It lies about ninety-five miles from Kokura, to the south-west, in the same general direction as Okinawa.",
        "The field order names the aiming point as the Mitsubishi Steel and Arms Works.",
        "Those works stand on the east bank of the Urakami River, in the northern arm of the city.",
        "The group's mission planning summary puts the aiming point somewhere else: in the commercial district east of the harbour.",
        "The weather plane over Nagasaki reported good weather this morning.",
        "Increasing cloudiness was forecast there, and for that reason the primary was chosen first.",
        "Those reports were in before we left Yakushima.",
        "Whatever the sky over Nagasaki, the order is for a visual run.",
      ],
      map=(32.757, 129.870, 16, 'NONE', 32.7650, 129.8660, 'Field order aiming point'),
      anchors=[('about ninety-five miles from Kokura', 'log_fuel'), ('the order is for a visual run', 'ops_weapon')],
      claims=['c838', 'c304', 'c3011', 'c600', 'c540', 'c615', 'c524']),
    dict(nodeId='log_fuel', parentId='ops_kokura', role='LOGISTICS', title='Fuel for one more pass',
      summary="Some six hundred gallons in the bomb-bay tank would not transfer from the start. After the climb to the rendezvous, three-quarters of an hour circling Yakushima and three-quarters of an hour over Kokura, the engineer reads fifteen hundred gallons: not enough for Iwo Jima, and only one more pass.",
      transcript=[
        "Major, before take-off the fuel in the bomb-bay tank would not transfer.",
        "Some six hundred gallons are trapped there.",
        "Colonel Tibbets told you that you did not need it, and you decided to go.",
        "We flew the rendezvous at thirty thousand feet instead of the eight thousand of the Hiroshima mission, and that burns more fuel.",
        "The order was to wait at Yakushima no more than fifteen minutes.",
        "We circled there for about three-quarters of an hour.",
        "Since then we have spent about forty-five minutes over Kokura.",
        "Sergeant Kuharek reads the gauges at fifteen hundred gallons.",
        "That is not enough to get us back to the emergency field at Iwo Jima.",
        "He says we can make only one more pass, because we are playing too close with our gas.",
        "Nagasaki lies to the south-west, in the same general direction as Okinawa.",
        "For what it is worth, I wrote down seven-tenths cloud over Kokura, that the bomb must be dropped visually, and that I don't think our chances are very good.",
      ],
      map=(33.3, 130.6, 0.9, 'NONE', 33.8845, 130.8743, 'Kokura'),
      anchors=[('seven-tenths cloud over Kokura', 'intel_kokura'), ('in the same general direction as Okinawa', 'intel_nagasaki'), ('no more than fifteen minutes', 'ops_weapon')],
      claims=['c634', 'c535', 'c536', 'c525', 'c524', 'c3001', 'c547', 'c3003', 'c3011', 'c549']),
    dict(nodeId='ops_weapon', parentId='ops_kokura', role='OPS', title='The bomb is armed, and one companion is with us',
      summary="Fat Man, the plutonium implosion bomb, has been armed since soon after take-off. Beser watches the fuse frequencies for jamming. Of the two companion aircraft only Bock's instrument plane joined at Yakushima.",
      transcript=[
        "The bomb is the plutonium implosion type, Fat Man, and it weighs ten thousand three hundred pounds.",
        "At about 03:00 Japanese time, before we pressurised, the green plugs were changed for red.",
        "At about 04:00 the detonator condensers were charged to test for leakage, and the test was satisfactory.",
        "On the way, Lieutenant Barnes saw a red light on the monitoring box begin to flash, and found two switches reversed and put them right.",
        "Lieutenant Beser is listening to see that the Japanese do not jam the bomb's fuse frequencies and set it off early.",
        "At the briefing the intelligence officer called this bomb slightly larger and much more efficient, much more.",
        "About five minutes after we reached Yakushima the first of our two companions joined us.",
        "That is Captain Bock's aircraft, The Great Artiste, still rigged with the instruments it carried at Hiroshima.",
        "The second aircraft failed to arrive, and we went on to the target without it.",
        "We are keeping radio silence, as the briefing ordered the three strike aircraft to do.",
        "Under that same briefing the bombing run must be visual.",
      ],
      map=(33.3, 130.6, 0.9, 'NONE', 33.8845, 130.8743, 'Kokura'),
      anchors=[('fuse frequencies', 'intel_kokura'), ('The Great Artiste', 'log_fuel')],
      claims=['c601', 'c604', 'c715', 'c3007', 'c586', 'c609', 'c636', 'c522', 'c524']),
  ],
  features=[
    dict(featureId='zone_kokura', kind='ZONE', label='Kokura: primary', allegiance='ENEMY', confidence='CONFIRMED', position=KOKURA, radiusKm=3, overlays=[], claims=['c303', 'c758', 'c600']),
    dict(featureId='zone_flak', kind='ZONE', label='Flak reported', allegiance='ENEMY', confidence='SUSPECTED', position=KOKURA, radiusKm=7, overlays=['ENEMY_DISPOSITIONS'], claims=['c647', 'c3002']),
    dict(featureId='zone_fighters', kind='ZONE', label='Fighters climbing', allegiance='ENEMY', confidence='SUSPECTED', position=KOKURA, radiusKm=25, overlays=['ENEMY_DISPOSITIONS'], claims=['c647', 'c3002']),
    dict(featureId='site_nagasaki', kind='SITE', label='Nagasaki: secondary', allegiance='ENEMY', confidence='CONFIRMED', position=NAGASAKI, overlays=[], claims=['c600', 'c304', 'c838']),
    dict(featureId='zone_ap_field', kind='ZONE', label='Field order', allegiance='ENEMY', confidence='PROBABLE', position=URAKAMI_EAST, radiusKm=1.2, overlays=[], claims=['c600']),
    dict(featureId='zone_ap_summary', kind='ZONE', label='Planning summary', allegiance='ENEMY', confidence='PROBABLE', position=PREF_OFFICE, radiusKm=0.8, overlays=[], claims=['c600']),
    dict(featureId='site_yakushima', kind='SITE', label='Yakushima rendezvous', allegiance='FRIENDLY', confidence='CONFIRMED', position=YAKUSHIMA, overlays=[], claims=['c524', 'c733']),
    dict(featureId='site_iwo', kind='SITE', label='Iwo Jima: emergency field', allegiance='FRIENDLY', confidence='CONFIRMED', position=IWO_JIMA, overlays=[], claims=['c3003']),
  ],
  gate=dict(
    prompt="Major, three runs, and Kokura's aiming point has not been seen. The order is for a visual drop, the engineer says one more pass, and Nagasaki is ninety-five miles away. What do we do with the bomb?",
    claims=['c547', 'c524', 'c3003', 'c3011', 'c3005', 'c3006', 'c593', 'c569', 'c846', 'c561', 'c560', 'c659', 'c661', 'c3009', 'c754', 'c667', 'c610', 'c695', 'c698', 'c699', 'c700', 'c683', 'c690', 'c3012', 'c691', 'c679', 'c494', 'c478', 'c712', 'c481'],
    choices=[
      dict(choiceId='nagasaki', label='Turn now for Nagasaki, the secondary target, and make one run there', isHistorical=True,
        rationale="The orders name Nagasaki as the secondary, and its weather was reported good this morning. Kokura's aiming point has not been seen in three runs, the engineer allows one more pass at most, and Nagasaki lies in the same general direction as Okinawa.",
        outcome="This is what was done. By the Army Air Forces' official history, Sweeney consulted Beahan and Ashworth, and they decided to make one run on Nagasaki and drop visually if possible or by radar if not; the radar part 'ran counter to Sweeney's orders' and 'was made on Ashworth's responsibility because of the shortage of fuel'. Over Nagasaki the history says they found eight-tenths cloud, and the run-in was ninety per cent by radar. The Department of Energy's history says Beahan caught a brief glimpse of the city's stadium through the clouds and dropped the bomb. The official history puts the release at 10:58 Nagasaki time; Correll gives the detonation at 11:02.",
        claims=['c3005', 'c659', 'c661', 'c3009']),
      dict(choiceId='kokura_again', label='Make one more run at Kokura, from yet another direction', isHistorical=False,
        rationale="Kokura is the primary, and the weather plane forecast improving conditions there. The engineer allows one more pass. Nagasaki's weather was last reported at about 08:00, with increasing cloudiness forecast.",
        outcome="Ray Gallagher, the assistant flight engineer, said long afterwards that the engineer warned only one more pass at Kokura was possible, and that the officers held a conference over the mountains after the third run and concluded there was no fuel to linger. Even after only one run at Nagasaki the aircraft reached Okinawa, by the engineer's later measurement as Correll gives it, with seven gallons left. General Groves wrote that why Kokura was not as the weather plane had reported was never determined. Whether a fourth run would have found the aiming point, and whether the aircraft could then have reached any field, is unknowable.",
        claims=['c861', 'c843', 'c679', 'c550', 'c615']),
      dict(choiceId='break_off', label='Break off: turn for Okinawa with the bomb aboard, or put it in the sea', isHistorical=False,
        rationale="The order is for a visual drop, and neither target has offered one. Flak and fighters are rising over Kokura. The bomb could be carried away rather than dropped blind.",
        outcome="No account found shows this weighed over Kokura: the crew's later accounts give carrying the bomb out to the ocean, or home, as the alternative if Nagasaki too was covered, and reject it. The Target Committee's summary of May 1945 had said that an aircraft unable to bomb visually 'should return to its base provided that it is in good operating condition', and that a Fat Man that could not be landed could probably be jettisoned 'by dropping the bomb into shallow water from a low altitude'; no record was found that this reached the crew. Tibbets said in 1989 that the bomb could have been rendered 'just as safe as it was when they took off'. Ashworth's message from Okinawa spoke of the 'questionable chance of reaching Okinawa with unit'. Sweeney said in 1998 that he would not have landed with the bomb aboard. What would have followed is unknowable.",
        claims=['c561', 'c267', 'c268', 'c3004', 'c562', 'c832']),
    ],
    historicalOutcome=("Bockscar left Kokura for Nagasaki. Who decided is disputed. The official history has Sweeney consulting Beahan and Ashworth and the three deciding together, with the radar drop on Ashworth's responsibility; Ray Gallagher remembered the pilot, on the way to Nagasaki, telling Ashworth they had no choice but to go in and get rid of the bomb, and Ashworth 'in full accord'; Abe Spitzer wrote in 1946 that after the Kokura runs Sweeney had Ashworth sent forward, 'the one who had to decide'; Lane Earns, from Olivi's recollections, wrote that 'Ashworth decided' on the radar drop; Tibbets wrote in 1995 that any other airplane commander would have aborted after the first attempt. "
      "Over Nagasaki the official history found eight-tenths cloud and a run-in ninety per cent by radar; through a break Beahan saw the city's stadium and released. The official history puts the release at 10:58 Nagasaki time, the time group of the strike message agrees, and the bomb exploded at 11:02 by Correll's and the Department of Energy's accounts. The bomb burst high over the industrial valley of the Urakami, almost midway between the Mitsubishi Steel and Arms Works and the Mitsubishi-Urakami Ordnance Works: some five or six hundred metres north of the designated point, by the city's account, and some three quarters of a mile off target in the National Security Archive's words. Its yield was later estimated at 21 thousand tons of TNT. By the Strategic Bombing Survey, drawing on the prefecture's report, the alert had been cancelled at 08:30 and the raid signal was given at 11:09, after the bomb, so only about 400 people were in the tunnel shelters. Hills shielded parts of the city: more than half its residential units escaped serious damage. "
      "The dead are counted differently: the official Japanese figures in the Air Forces history are 23,753 killed; the Strategic Bombing Survey of 1946 thought over 35,000 dead the most plausible estimate; Nagasaki City's committee counted 73,884 killed by the end of December 1945. Urakami Cathedral, about 500 metres from the hypocentre, collapsed and burned; 600 of the 850 students of the Medical College were killed; seven Allied prisoners of the Fukuoka 14-B camp were killed by the bomb. "
      "Bockscar reached Okinawa with a few gallons left. In Tokyo the news reached the Supreme War Council in the middle of its debate on the Soviet entry into the war and, Hasegawa writes, 'had no effect on the discussion'. On 10 August General Marshall wrote on Groves's report of the next bomb that it was 'not to be released over Japan without express authority from the President'."),
    groundTruth=[
      dict(believed="The weather plane radioed three-tenths low cloud at Kokura and a forecast of improving conditions, and the crew chose the primary on that report.",
        actual="What hid Kokura was never settled. Ashworth wrote in 1958 that it was haze and smoke, apparently from the raid on Yawata the night before; 221 B-29s had been sent against Yawata with incendiaries on 8 August. A Yawata steelworker said in 2014 that he had burned coal tar for a smoke screen that day. General Groves wrote that why Kokura was not as the weather plane had reported was never determined.",
        claims=['c615', 'c550', 'c760', 'c650']),
      dict(believed="Ashworth's narrative has anti-aircraft fire bursting around the aircraft and fighters coming up; in Ashworth's account the radar operator called about ten.",
        actual="The official history speaks only of 'a few enemy fighters rising to investigate'. The strike message sent after the drop, as Lane Earns prints it, reported Nagasaki bombed 'with no fighter opposition and no flak'.",
        claims=['c647', 'c3002', 'c621']),
      dict(believed="The weather plane reported Nagasaki good, with increasing cloudiness forecast.",
        actual="The official history says the crew found eight-tenths cloud over Nagasaki and the run-in was ninety per cent by radar. The strike message, as the White Sands museum prints it, said 'bombed visually through 7/10 cloud'.",
        claims=['c540', 'c659', 'c569']),
      dict(believed="The engineer allowed one more pass, with fuel for Nagasaki and then Okinawa.",
        actual="Bockscar reached Okinawa with, by the engineer's later measurement as Correll gives it, seven gallons left; the Los Alamos study says 'an excess of seven gallons'.",
        claims=['c3003', 'c679']),
      dict(believed="Air-sea rescue had been laid on at the briefing.",
        actual="By later accounts Hopkins, in the missing observation aircraft, broke radio silence, and his message was received on Tinian as 'Sweeney aborted'; by Correll's account emergency air-sea rescue preparations were terminated. Gallagher said the rescue aircraft left their stations.",
        claims=['c3008', 'c546', 'c3010', 'c848']),
      dict(believed="The intelligence officer called the bomb 'slightly larger and much more efficient, much more'.",
        actual="Its yield was later estimated at 21 thousand tons of TNT, 40 per cent greater than that of the Hiroshima bomb.",
        claims=['c609', 'c610']),
      dict(believed="The field order's aiming point was the Mitsubishi Steel and Arms Works; the group's planning summary put it in the commercial district east of the harbour.",
        actual="The bomb burst almost midway between the Steel and Arms Works and the Urakami Ordnance Works, some five or six hundred metres north of the point designated through the cloud, by the city's account.",
        claims=['c600', 'c754', 'c667']),
    ],
    map=dict(
      map=(33.3, 130.4, 1.1, 'NONE', 32.7733, 129.8632, 'Hypocentre'),
      corrections=[
        dict(featureId='zone_kokura', verdict='AS_PLOTTED', note="Kokura was not bombed. Why it was not as the weather plane reported was never determined, by Groves's account; Ashworth later blamed smoke from the Yawata raid, and a Yawata steelworker said in 2014 he had laid a smoke screen.", claims=['c550', 'c650']),
        dict(featureId='zone_ap_field', verdict='AS_PLOTTED', note="The official history places ground zero about 500 yards north of the edge of the arms plant, about 900 feet east of the Urakami.", claims=['c666']),
      ],
      unplotted=[
        dict(featureId='gt_burst', kind='SITE', label='Burst, 11:02', allegiance='NEUTRAL', confidence='CONFIRMED', position=HYPOCENTER, overlays=[], note="The bomb burst high over the industrial valley, almost midway between the two Mitsubishi works, detonating at 11:02 by the Department of Energy's history.", claims=['c754', 'c610', 'c667']),
        dict(featureId='gt_cathedral', kind='SITE', label='Urakami Cathedral', allegiance='NEUTRAL', confidence='CONFIRMED', position=CATHEDRAL, overlays=[], note="About 500 metres north-east of the hypocentre, the cathedral collapsed and burned.", claims=['c3012']),
        dict(featureId='gt_medcollege', kind='SITE', label='Medical College', allegiance='NEUTRAL', confidence='CONFIRMED', position=MED_SCHOOL, overlays=[], note="Within 3,000 feet of the centre of the explosion; 600 of its 850 students were killed.", claims=['c690', 'c3012']),
        dict(featureId='gt_yawata', kind='SITE', label='Yawata: raided 8 August', allegiance='ENEMY', confidence='CONFIRMED', position=YAWATA, overlays=[], note="221 B-29s were sent against Yawata with incendiaries on 8 August, about six miles west of Kokura; whether its smoke hid Kokura is disputed.", claims=['c760', 'c550']),
      ])),
  editorialNote=("The reports are reconstructions in English. Ashworth's lines on Kokura follow his flight log, as Vincent Jones's Army history prints it and the White Sands Missile Range Museum reproduces it, and his narrative of 1946 in the Manhattan Engineer District's report; the rest rests on the crew's recollections decades later and on Abe Spitzer's book of 1946. "
    "Beahan's own words over Kokura were not found online: his report is what his station saw as the log and his crewmates describe it, and Buckley's call of fighters is as Ashworth later told it. "
    "Sweeney is the user. Only men aboard with a sourced age speak, so Beser's watch on the fuse frequencies is reported by Ashworth, and Olivi reports the flight engineer Kuharek's fuel reading (a figure the White Sands museum gives without naming its source) and Gallagher's recollection of the warning of one more pass. Olivi's seven-tenths is his flight diary as Wellerstein quotes it from Coster-Mullen's book; when in the flight he wrote it is not given. Ashworth's suggestion of another direction is his own later account, as Coster-Mullen quotes it. All three speak in one American voice convention. "
    "Times are Japanese time. The log and the crew's books keep Tinian time, an hour ahead, though no source labels each entry's clock: the log's 10:44 is given as about 09:44, and the Japanese times on the papers are the project's conversion. Sources differ on the trapped fuel (600 or 640 gallons) and the cloud (three, seven or nine tenths). The flak and fighters are as Ashworth's narrative and later accounts give them; the strike message reported none at Nagasaki. "
    "Of the three courses, going on to Nagasaki was done, and another pass at Kokura is recorded as discussed in Gallagher's account. Breaking off with the bomb is posed by the project: later accounts record carrying it to sea or home only as the alternative to a radar drop at Nagasaki. Who decided is disputed. The crew heard of the Soviet declaration of war only on Okinawa, so it is not here; nor is the popular story's typhoon. "
    "Before the order the one archival image is the U.S. Navy's photograph of Fat Man readied on Tinian on 5 August 1945 (Wikimedia Commons, public domain); every other paper on the table is a reconstruction from the sources it names, and the weather pictures' outlines are reconstructions. No period map lies under the plots: the one plan of Nagasaki found, the Army Map Service city plan, belongs to a series of 1945 and 1946 whose sheet's date was not verified, so it is kept for the telling after the order. The photographs of the city and of the crew, that plan and the Strategic Bombing Survey's damage map are held back for the telling after the order. Beahan's and Olivi's portraits are cropped from the crew photograph taken after the mission. "
    "The chart is today's coast and rivers, from open data: Kokura and Yawata were separate cities in 1945. The arsenal and the two aiming points are areas set from the sources' descriptions, and Okinawa is placed by eye. The skin was drawn for a wartime plotting room and stands in here."),
)
