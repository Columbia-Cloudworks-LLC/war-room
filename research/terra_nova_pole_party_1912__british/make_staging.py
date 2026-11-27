"""Write research/terra_nova_pole_party_1912__british/staging.json (run from the repo root).

Every line of every paper is a usable claim of this briefing's dossier (claim ids in the comments),
in the diarist's own words where quoted. Nothing dated after the evening of 2 January 1912.
"""
import json

BID = 'terra_nova_pole_party_1912__british'
SLE = 'aleph_scotts_last_expedition'
WJ = 'aleph_worst_journey_world'
DWB = 'biography_dictionary_welsh_biography'

places = {
    'hut': dict(lat=-77.8463, lon=166.6387, label='Hut Point'),        # c481 (SCAR NZL 113599)
    'corner': dict(lat=-78.0333, lon=169.0, label='Corner Camp'),      # c482 (SCAR NZL 113051)
    'pole': dict(lat=-90.0, lon=160.68, label='the Pole'),
}

def note(eid, title, caption, heading, lines, src):
    return dict(exhibitId=eid, kind='DOCUMENT', provenance='RECONSTRUCTION', title=title, caption=caption,
                sketch=dict(form='NOTE', heading=heading, lines=lines), sourceIds=src)

def table(eid, title, caption, columns, rows, src):
    return dict(exhibitId=eid, kind='DOCUMENT', provenance='RECONSTRUCTION', title=title, caption=caption,
                sketch=dict(form='TABLE', columns=columns, rows=rows), sourceIds=src)

exhibits = [
    table('table_units', 'Two units of four',
          "Who hauls with whom on 2 January 1912: Bowers's diary for 22 December 1911 (as Cherry-Garrard printed it, 1922) and Scott's journal for 31 December 1911 and 1 January 1912 (Scott's Last Expedition, 1913); the sledge column is Cherry-Garrard's account (1922).",
          ['Team', 'Men', 'Sledge', 'Ski'],
          [["Scott's", 'Scott, Wilson, Oates, P.O. Evans: "as before"', '10-feet, rebuilt 31 Dec', '"We followed on ski"'],    # c004 c838 c018
           ['Second', 'Bowers, Crean; Lt Evans and Lashly "coming over"', '10-feet, rebuilt 31 Dec', 'depoted 31 Dec']],      # c004 c838 c011
          [WJ, SLE]),
    table('table_men', 'The two teams, as the journals record them',
          "From Scott's journal (S), Scott's Last Expedition (1913), and Bowers's diary (B) as Cherry-Garrard printed it in The Worst Journey in the World (1922), in their words; entries of 10 December 1911 to 2 January 1912.",
          ['Date', 'Noted'],
          [['10 Dec (S)', 'Atkinson: "Wright is getting played out"'],                  # c824
           ['10 Dec (S)', '"Lashly is not so fit as he was"'],                          # c824
           ['10 Dec (S)', '"I never felt fitter"; P.O. Evans "a tower of strength"'],  # c825
           ['22 Dec (S)', '"we have weeded the weak spots"'],                           # c006
           ['25 Dec (S)', '"Lashly is 44 to-day and as hard as nails"'],               # c052
           ['25 Dec (B)', 'Lashly "is 44 years of age, and due for his pension"'],     # c053
           ['27 Dec (B)', '"Ours is nothing but a desperate drag"'],                    # c833
           ['30 Dec (S)', '"The second party is certainly tiring"'],                    # c009
           ['30 Dec (S)', '"if I could persuade myself that the second party were quite fit"'],  # c010
           ['30 Dec (S)', '"camped at 6.30--they at 7.15"'],                            # c816
           ['1 Jan (S)', '"not in very high spirits"'],                                 # c017
           ['2 Jan (S)', '"a plod for the foot people and pretty easy going for us"']], # c019
          [SLE, WJ]),
    table('table_transport', 'Where the transport ended',
          "Motors, ponies and dogs, and the first party sent back, from Scott's journal (Scott's Last Expedition, 1913), in his words where quoted; the last two lines' turning places are Cherry-Garrard's list of the returning parties (1922).",
          ['Date', 'What', 'Where'],
          [['3 Nov', 'ponies "in detachments"', 'Hut Point'],        # c481
           ['4 Nov', '"Big end Day\'s motor No. 2 cylinder broken"', '"Some 4 miles out"'],  # c358
           ['6 Nov', '"The big end of No. 1 cylinder had cracked"', 'then man-hauling'],  # c359
           ['21 Nov', 'Motor Party met', 'Lat. 80° 32\''],   # c363 c484
           ['24 Nov', 'Jehu shot', '"eight marches beyond our last year limit"'],  # c368
           ['28 Nov', 'Chinaman shot; "four bags of forage" left', 'Camp 24'],                # c369
           ['1 Dec', 'Christopher shot; a depot left', 'Camp 27, 82° 47\''],  # c370 c487
           ['2 Dec', 'Victor: "the forage is so short"', 'Camp 28, 83°'],  # c371 c488
           ['4 Dec', 'Michael: the dogs "came in wanting food"', 'Camp 30'],          # c372
           ['9 Dec', '"the ponies have been shot"', 'Camp 31, by the Gateway'],               # c373 c490
           ['11 Dec', 'Meares and Dimitri turn back', 'bottom of the Beardmore'],  # c826 c837
           ['22 Dec', 'First Supporting Party turns back', 'lat. 85° 15\'']],                 # c837
          [SLE, WJ]),
    table('table_plateau', 'The plateau marches',
          "From Scott's journal, Scott's Last Expedition (1913), entries of 21 December 1911 to 2 January 1912, in his words and units (degrees Fahrenheit; heights in feet by aneroid; geographical miles); the last line is Lashly's diary as Cherry-Garrard printed it (1922). A blank cell is a figure the entries used here do not give.",
          ['Date', 'Camp, height', 'T. °F', 'Miles (geo.)'],
          [['21 Dec', 'Upper Glacier Depot, "about 8000"', '-2°', ''],   # c086     # c494
           ['26 Dec', '', '', '"content" with an average of 13'],     # c820
           ['27 Dec', 'hypsometer broken: "nothing to check our two aneroids"', '', '13 1/3'],  # c819                               # c818
           ['30 Dec', '', '-10°', '11, "very trying"'],                # c815
           ['31 Dec', 'Camp 53, "about 9126"', '-10°', '7; "We lose half a day"'],  # c016           # c814
           ['1 Jan', '', '-14°, "steadily falling"', 'foot party 11.3'],  # c807 c806
           ['2 Jan', 'Camp 55, "about 9980"', '-17°; -11° at sights', '13'],  # c801 c019
           ['2 Jan (Lashly)', '"over 10,000 feet"', '"water boils at about 196° F."', '']],  # c835
          [SLE, WJ]),
    note('note_jan2', 'New Year\'s Day and to-day',
         "Scott's journal (S), Scott's Last Expedition (1913), and Lashly's diary (L) as Cherry-Garrard printed it (1922), in their words; entries of 1 and 2 January 1912. Lashly's 180 miles are his own: Scott that day gives 170.",
         '1 and 2 January',
         ['1 Jan: ski shoes "took a good half-hour to get them right" (S)',      # c808
          '"the sledge pulled very easily", "rapidly gaining on the foot-haulers" (S)',  # c809
          '1 Jan: "ahead of Shackleton\'s dates", "only 180 miles to the Pole" (L)',  # c836
          '2 Jan: foot party "went off early, before 8, and marched till 1" (S)',  # c805
          '"Again from 2.35 to 6.30" (S)',                                         # c805
          '"We started more than half an hour later on each march and caught the others easy" (S)'],  # c805
         [SLE, WJ]),
    note('note_stores', 'The plan and the weights',
         "Scott's journal (S), Scott's Last Expedition (1913), and Bowers's diary (B) as Cherry-Garrard printed it (1922), in their words; entries of 10 September 1911 to 1 January 1912.",
         'Units of four',
         ['10 Sep: "every figure has been checked by Bowers" (S)',            # c349
          '"three units of four men from that point onwards" (S)',           # c349
          '20 Dec: "from 85° 10\' with 12 units of food and eight men" (S)',  # c399
          '22 Dec: "190 lbs. per man" (B)',                                   # c005
          '"permanent weights, twelve weeks\' food and oil, spare sledge runners" (B)',  # c005
          '31 Dec: second party "depoted its ski" and "about 100 lbs." (S)',  # c011
          '1 Jan: "only 170 miles to go and plenty of food left" (S)'],      # c017
         [SLE, WJ]),
    table('table_depots', 'The depots on the road home',
          "What was left in each depot, in the words of Scott's journal (Scott's Last Expedition, 1913), Bowers's diary and Cherry-Garrard's account (The Worst Journey in the World, 1922; he helped lay the December depots); latitudes as the journals give them. One Ton was laid on 17 February 1911.",
          ['Depot', 'Lat.', 'Left there'],
          [['Three Degree, 31 Dec', '86° 56\'', '"a week\'s provisions for both units"'],               # c495 c015
           ['Upper Glacier, 22 Dec', '85° 7\'', '"two half-weekly units"; "a large black flag"'],       # c494 c695 c832
           ['by the Cloudmaker, 18 Dec', '', '"three half-weekly units"; "a red flag on a bamboo"'],  # c696
           ['Lower Glacier, 11 Dec', '', '"made it very conspicuous"'],                                 # c491
           ['Southern Barrier', '82° 47\'', '"a week\'s ration for each returning party"'],            # c396
           ['Middle Barrier', '81° 35\'', '"one week for each" unit, "as at Mount Hooper"'],           # c395
           ['Mount Hooper', '80° 32\'', '"three S (summit) rations", "two cases of oil"'],              # c394
           ['One Ton', '79° 29\'', '"7 weeks\' full provision bags for 1 unit"; "8 1/2 gallons oil"']],  # c387
          [SLE, WJ]),
    note('note_sky', 'Sky, wind and surface',
         "Scott's journal for 2 January 1912 (S, Scott's Last Expedition, 1913) and Bowers's diary for 28 December 1911 (B, as Cherry-Garrard printed it, 1922), in their words.",
         'The plateau, 28 December to 2 January',
         ['"slightly overcast for the first time since we left the glacier" (S)',  # c802
          '"the sun can be seen already through the veil of stratus" (S)',      # c802
          '"The sastrugi have all been from the S.E. to-day" (S)',               # c803
          '"likewise the wind, which has been pretty light" (S)',                # c803
          'wind "always southerly"; "It never ceases" (B)',                      # c834
          '"low drift which at night forms quite a deposit round the sledges" (B)',  # c834
          'surface "became poor towards the end of the afternoon" (S)',          # c804
          '"the plain seems to be flattening out" (S)'],                         # c804
         [SLE, WJ]),
    note('note_gear', 'The sledges',
         "Petty Officer Evans's charge (Dictionary of Welsh Biography) and the sledges, from Scott's journal (S, Scott's Last Expedition, 1913) and Cherry-Garrard's account (C, The Worst Journey in the World, 1922), 28 to 31 December 1911.",
         "P.O. Evans's charge",
         ['the sledges, tents, sleeping bags and harness (DWB)',                        # c301
          '28 Dec: "a terrible drag, the second party coming quite easily with our sledge" (S)',  # c817
          '"The runners ran excellently, but the structure has been distorted" (S)',  # c817
          '31 Dec: 12-feet sledges turned into 10-feet, new runners "brought for the purpose" (C)',  # c838
          '10 P.M.: "now almost done. The 10-feet sledges look very handy" (S)'],      # c812
         [SLE, WJ, DWB]),
    note('note_tent', 'The double tent, ski and crampons',
         "Scott's journal (S, Scott's Last Expedition, 1913) and Bowers's diary (B, as Cherry-Garrard printed it, 1922), in their words; entries of 17 December 1911 to 1 January 1912.",
         'Tent, ski, crampons',
         ['31 Dec: "Except for the seamen we are all sitting in a double tent" (S)',  # c810
          '"the first time we have put up the inner lining" (S)',                    # c810
          '"(five of us) as warm as toast" (S)',                                       # c811
          '31 Dec: "The second party depoted its ski" (S)',                            # c011
          '1 Jan: "Evans\' party going ahead on foot. We followed on ski." (S)',      # c018
          '17 Dec: P.O. Evans "the inventor of both crampons and ski shoes" (S)',     # c700
          '22 Dec: "all crampons and glacier gear" depoted (B)'],                      # c695
         [SLE, WJ]),
    note('note_norwegians', "Scott's journal on Amundsen",
         "Scott's journal, Scott's Last Expedition (1913), in his words: the entry of 22 February 1911 on Campbell's news, a letter of October 1911 printed in it, and the entry of 4 December 1911.",
         'Amundsen',
         ['22 Feb 1911: "Amundsen established in the Bay of Whales"',              # c054
          '"a very serious menace to ours"',                                       # c055
          '"a shorter distance to the Pole by 60 miles"',                          # c055
          '"I never thought he could have got so many dogs safely to the ice"',  # c829
          '"start his journey early in the season--an impossible condition with ponies"',  # c829
          '"proceed exactly as though this had not happened"',                     # c056
          'Oct 1911: "If he gets to the Pole, it must be before we do"',            # c830
          '"act exactly as I should have done had he not existed"',                # c058
          '4 Dec: "his summit journey reduced to 100 miles or so"'],               # c059
         [SLE]),
]

UPPER = dict(lat=-85.1167, lon=163.0667)
THREE = dict(lat=-86.9297, lon=165.0967)
CAMP = dict(lat=-87.3356, lon=160.6814)
weather = [dict(
    weatherId='wx_blizzard', title='The blizzard at Camp 30, December 1911', basis='OBSERVED', sourceIds=[SLE],
    frames=[dict(label='5 December, Camp 30', systems=[
        dict(systemId='blizzard', kind='WIND', intensity='HEAVY', position=dict(lat=-83.3, lon=170.9), radiusKm=35, label='Blizzard fully developed'),  # c466
        dict(systemId='snow', kind='SNOW', intensity='HEAVY', position=dict(lat=-83.3, lon=170.9), radiusKm=30, label='+27° to +31°: snow melting as it fell')])]),  # c466 c376
  dict(
    weatherId='wx_plateau', title='The plateau: a southerly wind, then a veil of stratus', basis='OBSERVED', sourceIds=[SLE, WJ],
    frames=[
        dict(label='Since the glacier (Bowers, 28 December)', systems=[
            dict(systemId='south_wind', kind='WIND', intensity='MODERATE', path=[UPPER, THREE, CAMP], widthKm=60, headingDeg=0,
                 label='Always southerly, with low drift'),            # c834
            dict(systemId='clear', kind='FAIR', intensity='MODERATE', path=[UPPER, THREE, CAMP], widthKm=90,
                 label='No overcast since the glacier')]),             # c802
        dict(label='2 January, Camp 55', systems=[
            dict(systemId='stratus', kind='CLOUD', intensity='LIGHT', position=CAMP, radiusKm=40, label='Slightly overcast, a veil of stratus'),  # c802
            dict(systemId='se_wind', kind='WIND', intensity='LIGHT', position=CAMP, radiusKm=30, headingDeg=315, label='From the S.E., pretty light')]),  # c803
    ])]

F = lambda i: {'featureId': i}
def ex(eid, *hl):
    return {'exhibitId': eid, **({'highlight': list(hl)} if hl else {})}
def g(kind, refs, note=None, earlier=None, **kw):
    o = {'kind': kind, 'refs': refs}
    if note: o['note'] = note
    if earlier: o['earlier'] = earlier
    o.update(kw)
    return o
def fr(lat, lon, zoom):
    return {'center': {'lat': lat, 'lon': lon}, 'zoom': zoom}

BARRIER = ['@hut', '@corner', F('depot_one_ton'), F('depot_hooper'), F('depot_middle'), F('depot_southern'), F('site_shambles')]
GLACIER = [F('depot_lower'), F('depot_mid'), F('depot_upper')]
GEN = ['map_shackleton_general_1909']
SOU = ['map_shackleton_southern_journey_1909']
PLATEAU = fr(-86.3, 162.6, 4)
WX = fr(-86.9, 163.5, 4)

beats = {
 'wilson_men': [
  {'focus': ['camp_55'], 'exhibit': ex('table_units')},
  {'exhibit': ex('table_units', 0), 'gesture': g('POINT', [F('camp_55')], "Scott, Wilson, Oates, P.O. Evans")},
  {'exhibit': ex('night_camp_buckley_island_1911'), 'gesture': g('POINT', [F('depot_upper')], 'Lt Evans and Lashly join Bowers and Crean', '22 December'), 'frame': PLATEAU},
  {'exhibit': ex('table_men', 0, 1), 'frame': fr(-83.8, 169.5, 4), 'weather': {'weatherId': 'wx_blizzard'}},
  {'exhibit': ex('table_men', 4, 5)},
  {'exhibit': ex('lashly_motor_sledge_1911'), 'gesture': g('POINT', [F('zone_motors')], 'last motor found: on foot from here', 'the sixth of November')},
  {'exhibit': ex('table_men', 6)},
  {'exhibit': ex('table_men', 7, 8, 9)},
  {'exhibit': ex('note_jan2', 0, 1), 'gesture': g('MOVE', [F('depot_three'), F('camp_55')], "Lt Evans's party ahead on foot", "New Year's Day")},
  {'focus': ['camp_55'], 'exhibit': ex('note_jan2', 3, 4, 5)},
 ],
 'oates_march': [
  {'exhibit': ex('table_transport'), 'underlay': GEN, 'gesture': g('TRACE', [F('route_out')], 'Hut Point to Camp 55')},
  {'exhibit': ex('barrier_camp_wright_1911'), 'underlay': GEN, 'gesture': g('MOVE', ['@hut', '@corner'], 'ponies, in detachments', 'the third of November')},
  {'exhibit': ex('table_transport', 1), 'frame': fr(-78.0, 168.4, 10), 'gesture': g('POINT', [F('zone_motors')], "Day's motor abandoned", 'the fourth')},
  {'exhibit': ex('lashly_motor_sledge_1911'), 'frame': fr(-78.0, 168.4, 10), 'gesture': g('POINT', [F('zone_motors')], 'big end cracked: on foot', 'the sixth')},
  {'exhibit': ex('table_transport', 4, 5, 6, 7, 8), 'underlay': GEN, 'gesture': g('MOVE', BARRIER, 'ponies shot one by one', 'from 24 November')},
  {'exhibit': ex('ponies_snow_wall_1911'), 'underlay': SOU, 'frame': fr(-83.5, 170.6, 12), 'gesture': g('POINT', [F('site_shambles')], 'Camp 31: the last ponies shot', '9 December')},
  {'exhibit': ex('dog_team_erebus_1911'), 'underlay': GEN, 'gesture': g('MOVE', BARRIER + [F('zone_dogs')], 'Meares turns for home', 'the eleventh', leg='RECALLED')},
  {'exhibit': ex('cloudmaker_camp_1911'), 'underlay': GEN, 'gesture': g('MOVE', BARRIER + GLACIER, 'first party back, 85° 15\'', '22 December', leg='RECALLED')},
  {'exhibit': ex('table_plateau', 2, 3, 4), 'underlay': SOU, 'frame': PLATEAU, 'gesture': g('MOVE', [F('depot_upper'), F('depot_three')], '13 1/3, 11 and 7 miles', '27 to 31 December')},
  {'exhibit': ex('note_jan2', 3, 4), 'underlay': SOU, 'frame': PLATEAU, 'gesture': g('MOVE', [F('depot_three'), F('camp_55')], '11.3, then 13 miles', "New Year's Day and today")},
  {'exhibit': ex('table_plateau', 1), 'frame': fr(-88.6, 160.7, 3.2), 'gesture': g('TRACE', [F('route_ahead')], 'content with 13 miles a day')},
 ],
 'bowers_stores': [
  {'focus': ['camp_55'], 'exhibit': ex('note_stores')},
  {'exhibit': ex('note_stores', 0, 1)},
  {'exhibit': ex('note_stores', 2), 'underlay': SOU, 'frame': PLATEAU, 'gesture': g('POINT', [F('depot_upper')], "85° 10': 12 units, 8 men")},
  {'exhibit': ex('table_depots', 1), 'underlay': SOU, 'frame': PLATEAU, 'gesture': g('POINT', [F('depot_upper')], 'two half-weekly units for the return', '22 December')},
  {'exhibit': ex('note_stores', 3, 4), 'underlay': SOU, 'frame': PLATEAU, 'gesture': g('MOVE', [F('depot_upper'), F('depot_three')], '190 lbs. a man', 'from 22 December')},
  {'exhibit': ex('table_depots', 0), 'frame': fr(-87.1, 163.0, 8), 'gesture': g('POINT', [F('depot_three')], "a week's provisions for both units", 'the thirty-first')},
  {'exhibit': ex('note_stores', 5), 'frame': fr(-87.1, 163.0, 8), 'gesture': g('POINT', [F('depot_three')], 'ski depoted, about 100 lbs.', 'the thirty-first')},
  {'focus': ['camp_55'], 'exhibit': ex('note_stores', 6)},
  {'exhibit': ex('table_depots', 4, 5, 6), 'underlay': GEN, 'frame': fr(-81.6, 170.0, 2.2), 'gesture': g('POINT', [F('depot_southern'), F('depot_middle'), F('depot_hooper')], 'a week for each returning unit')},
  {'exhibit': ex('table_depots', 7), 'underlay': GEN, 'frame': fr(-79.3, 169.0, 3), 'gesture': g('POINT', [F('depot_one_ton')], "7 weeks for 1 unit, 8 1/2 gallons oil", 'February 1911')},
 ],
 'bowers_log': [
  {'focus': ['camp_55'], 'exhibit': ex('table_plateau', 6)},
  {'exhibit': ex('table_plateau', 6), 'gesture': g('POINT', [F('camp_55')], '-17°; -11° at the sights')},
  {'exhibit': ex('table_plateau', 6), 'gesture': g('POINT', [F('camp_55')], "87° 20' 8'' S., 160° 40' 53'' E.")},
  {'exhibit': ex('table_plateau', 0, 4, 6), 'frame': PLATEAU, 'gesture': g('POINT', [F('depot_upper')], 'about 8000 feet', '21 December',
       then=g('POINT', [F('depot_three')], 'about 9126', '31 December', then=g('POINT', [F('camp_55')], 'about 9980')))},
  {'focus': ['camp_55'], 'exhibit': ex('table_plateau', 7)},
  {'exhibit': ex('note_sky', 0, 1), 'frame': WX, 'weather': {'weatherId': 'wx_plateau', 'frame': 1}},
  {'exhibit': ex('note_sky', 2, 3), 'frame': WX, 'weather': {'weatherId': 'wx_plateau', 'frame': 1}},
  {'exhibit': ex('note_sky', 4, 5), 'frame': WX, 'weather': {'weatherId': 'wx_plateau', 'frame': 0}},
  {'exhibit': ex('note_sky', 6, 7), 'frame': WX, 'weather': {'weatherId': 'wx_plateau', 'frame': 1}},
  {'exhibit': ex('table_plateau', 3, 4, 5, 6), 'frame': WX, 'weather': {'weatherId': 'wx_plateau'}},
  {'exhibit': ex('table_plateau', 5, 6), 'frame': fr(-88.6, 160.7, 3.2), 'gesture': g('TRACE', [F('route_ahead')], "170 miles to go on New Year's Day")},
 ],
 'evans_gear': [
  {'focus': ['camp_55'], 'exhibit': ex('note_gear')},
  {'exhibit': ex('note_gear', 0)},
  {'exhibit': ex('man_hauling_1911')},
  {'exhibit': ex('note_gear', 1, 2)},
  {'exhibit': ex('note_gear', 3), 'gesture': g('POINT', [F('depot_three')], 'sledges rebuilt to 10 feet', 'the thirty-first')},
  {'exhibit': ex('note_gear', 4), 'focus': ['depot_three']},
  {'exhibit': ex('note_tent', 0, 1)},
  {'exhibit': ex('note_tent', 2)},
  {'exhibit': ex('note_tent', 3, 4), 'gesture': g('MOVE', [F('depot_three'), F('camp_55')], 'on ski; the second team on foot', 'since the thirty-first')},
  {'exhibit': ex('note_tent', 5, 6), 'underlay': SOU, 'frame': PLATEAU, 'gesture': g('POINT', [F('depot_upper')], 'crampons and glacier gear left', '22 December')},
 ],
 'wilson_norwegians': [
  {'focus': ['zone_norwegians'], 'exhibit': ex('note_norwegians')},
  {'exhibit': ex('note_norwegians', 0), 'underlay': GEN, 'gesture': g('POINT', [F('zone_norwegians')], 'Amundsen established', 'last February')},
  {'exhibit': ex('note_norwegians', 1, 2), 'gesture': g('POINT', [F('zone_norwegians'), '@hut'], '60 miles shorter to the Pole')},
  {'exhibit': ex('note_norwegians', 3, 4), 'gesture': g('SWEEP', [F('zone_norwegians'), '@pole'], 'dogs, and an early start')},
  {'exhibit': ex('note_norwegians', 5), 'gesture': g('TRACE', [F('route_out')], 'proceed exactly as though')},
  {'exhibit': ex('note_norwegians', 6), 'gesture': g('SWEEP', [F('zone_norwegians'), '@pole'], 'bound to travel fast with dogs')},
  {'exhibit': ex('note_norwegians', 7)},
  {'focus': ['zone_norwegians'], 'exhibit': ex('note_norwegians', 8)},
 ],
}

json.dump(dict(briefingId=BID, places=places, exhibits=exhibits, weather=weather, beats=beats),
          open(f'research/{BID}/staging.json', 'w'), indent=1, ensure_ascii=False)
print({k: len(v) for k, v in beats.items()})
