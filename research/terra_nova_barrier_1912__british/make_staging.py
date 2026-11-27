# make_staging.py: writes research/terra_nova_barrier_1912__british/staging.json (reconstructions, weather, beats). Run from anywhere, then `npm run stage -- terra_nova_barrier_1912__british`.
import json
S=['aleph_scotts_last_expedition']; SW=['aleph_scotts_last_expedition','aleph_worst_journey_world']
def doc(i,title,caption,src,form,**kw):
    return dict(exhibitId=i,kind='DOCUMENT',provenance='RECONSTRUCTION',title=title,caption=caption,sketch=dict(form=form,**kw),sourceIds=src)
CAPD="From Scott's journal, Scott's Last Expedition (1913), entries of %s, in his words and units (degrees Fahrenheit; miles as he printed them, without units).%s"
ex=[
 doc('table_days_feb',"The log, 18 to 23 February",CAPD%("18 to 23 February 1912",""),S,'TABLE',
   columns=['Date','Temp. °F','Miles','Surface, wind'],rows=[
   ['18 Feb','-5.5° (R. 32)','','"At Shambles Camp"'],
   ['19 Feb','-16° lunch; -17° night','4.6','"soft loose sandy snow"; "like pulling over desert sand"'],
   ['20 Feb','','7','Desolation Camp; "ski tracks pretty plain"'],
   ['21 Feb','-9 1/2° lunch; -11° supper','8 1/2','"we can\'t go on like this"'],
   ['22 Feb','','','"very fresh from the S.E."; "strong surface drift"'],
   ['23 Feb','','8.2 in 7 hours','"we can do 10 to 12 on this surface"']]),
 doc('table_days_late',"The log, 24 February to 2 March",CAPD%("24 February to 2 March 1912",""),S,'TABLE',
   columns=['Date','Temp. °F','Miles','Surface, wind'],rows=[
   ['24 Feb','-17° (R. 38)','4 1/2 + 4','"loose ice crystals spoiling surface"'],
   ['25 Feb','-20° (R. 39)','11.4','"the first double figure of steady dragging"'],
   ['26 Feb','-21°','11 1/2 in 9 hours','"Very cold nights now"'],
   ['27 Feb','-33° on getting up; -37° min.; -32° camp','12.2','"Desperately cold"; "absolutely calm to-night"'],
   ['28 Feb','below -40° night; -32° start','11 1/2','"slight north-westerly breeze--blighting"'],
   ['29 Feb','-37.5° min.; -30° on getting up','11 1/2','"north-west wind, force 4"'],
   ['1 Mar','-41.5° min.','6 by lunch','"Cloudless"; "light airs come from the north"'],
   ['2 Mar','below -40° night','close on 10','"dark overcast weather"; "strong wind and full sail"']]),
 doc('table_days_mar',"The log, 3 to 10 March",CAPD%("3 to 10 March 1912"," A blank cell is a figure the entries used here do not give."),S,'TABLE',
   columns=['Date','Temp. °F','Miles','Surface, wind'],rows=[
   ['3 Mar','','4 1/2 in 4 1/4 hours (R. 46)','"woolly crystals"; "impossible friction"'],
   ['4 Mar','"on the -20°"','3 1/2 in 4 1/2 hours','"sandy frostrime"; "Sun shining brightly"'],
   ['5 Mar','','9 1/2','"with help of wind"'],
   ['6 Mar','','6 1/2 (R. 49)',''],
   ['7 Mar','','just over 4 in 4 1/2 hours',''],
   ['8 Mar','','4 1/2 by lunch',''],
   ['10 Mar','','half an hour','calm, then wind from W.N.W.; "blizzard camp"']]),
 doc('table_depots',"The depots down the Barrier","Each depot as Scott's journal records it laid on the way south and found on the way home, in his words: Scott's Last Expedition (1913), entries of 17 February 1911 to 10 March 1912.",S,'TABLE',
   columns=['Depot','Lat.','Laid','Found'],rows=[
   ['Southern Barrier','82° 47\'','1 Dec 1911','24 Feb: "store in order except shortage oil"'],
   ['Middle Barrier','81° 35\'','26 Nov 1911','1 Mar: "a shortage of oil"'],
   ['Mt. Hooper','80° 32\' (the cairn); Camp 17, 80° 35\'','21 Nov 1911','9 Mar: "Shortage on our allowance all round"'],
   ['One Ton','79° 29\'','17 Feb 1911','the next depot']]),
 doc('table_in_hand',"Food and fuel in hand, to 2 March","What Scott's journal says of food, fuel and the distance to the next depot, 24 February to 2 March 1912, in his words: Scott's Last Expedition (1913). Distances as he printed them, without units.",S,'TABLE',
   columns=['Date','In hand, to go'],rows=[
   ['24 Feb','"ten full days\' provision"; "less than 70 miles to go"'],
   ['26 Feb','"Fuel is woefully short"; "Only 43 miles from the next depôt"'],
   ['27 Feb','"31 miles to depot, 3 days\' fuel at a pinch, and 6 days\' food"'],
   ['29 Feb','"exactly 13 miles"; "The oil will just about spin out"'],
   ['2 Mar','oil "can scarce carry us to the next depot" (71 miles away)']]),
 doc('table_in_hand_mar',"Food and fuel in hand, from 4 March","What Scott's journal says of food, fuel and the distance to the depot, 4 to 10 March 1912, in his words: Scott's Last Expedition (1913). Distances as he printed them, without units.",S,'TABLE',
   columns=['Date','In hand, to go'],rows=[
   ['4 Mar','"a week\'s food, but only about 3 to 4 days\' fuel"'],
   ['5 Mar','"decided to take the risk of running a full ration"'],
   ['5 Mar','"Our fuel dreadfully low"'],
   ['5 Mar','"cocoa and pemmican solid with the chill off"'],
   ['6 Mar','spirit lamp "a very poor substitute and we\'ve not got much spirit"'],
   ['5 Mar','"27 miles from depot" (that night)'],
   ['7 Mar','"16 from our depot"; "we may get to the next depot ... but not to One Ton Camp"'],
   ['8 Mar','"8 1/2 miles from the depot"; "another short allowance of fuel, God help us indeed"'],
   ['10 Mar','Mt. Hooper: "Shortage on our allowance all round"']]),
 doc('table_oates',"Captain Oates, as the journals record him","Oates's state in the words of Scott's journal (S), Scott's Last Expedition (1913), and once of Wilson's diary (W) as Cherry-Garrard printed it in 1922; Wilson's printed diary ends in February. Entries of 20 January to 10 March 1912 only.",SW,'TABLE',
   columns=['Date','Noted'],rows=[
   ['20 Jan (S)','"feeling the cold and fatigue more than most of us"'],
   ['4 Feb (W)','"Titus\' toes are blackening"'],
   ['29 Feb (S)','"Bowers and Oates in their last new finnesko"'],
   ['2 Mar (S)','toes "showing very bad indeed, evidently bitten by the late temperatures"'],
   ['5 Mar (S)','"One swelled up tremendously last night and he is very lame this morning"'],
   ['6 Mar (S)','"unable to pull, sits on the sledge when we are track-searching"'],
   ['6 Mar (S)','"He makes no complaint, but his spirits only come up in spurts now"'],
   ['7 Mar (S)','"One of Oates\' feet ... bad this morning"'],
   ['10 Mar (S)','"Oates\' foot worse"'],
   ['10 Mar (S)','"asked Wilson if he had a chance"; "Bill had to say he didn\'t know"'],
   ['10 Mar (S)','"He keeps us waiting in the morning"; "again at lunch"']]),
 doc('table_party',"The rest of the party","Evans's death and the state of the others in the words of Scott's journal (S), Scott's Last Expedition (1913), or Wilson's diary (W) as Cherry-Garrard printed it in 1922. Entries of 17 February to 10 March 1912 only.",SW,'TABLE',
   columns=['Who','Date','Noted'],rows=[
   ['Evans','17 Feb (W)','"died without recovering consciousness that night about 10 P.M."'],
   ['Evans','17 Feb (S)','"Wilson thinks it certain he must have injured his brain by a fall"'],
   ['Wilson','24 Feb (S)','"a fearful attack snow-blindness"'],
   ['All','26 Feb (S)','"cold feet starting march, as day footgear doesn\'t dry at all"'],
   ['All','2 Mar (S)','"it took 1 1/2 hours to get our foot gear on"'],
   ['Wilson','5 Mar (S)','"of the rest of us Wilson is feeling them most"'],
   ['Wilson','8 Mar (S)','"Wilson\'s feet giving trouble now"'],
   ['All','10 Mar (S)','"our gear gets steadily more icy and difficult to manage"'],
   ['All','7 Mar (S)','"none of us are improving"; "only kept going by good food"']]),
 doc('note_road',"Finding the road","The way home from the glacier to the cairns, from Scott's journal for 18 to 23 February 1912, Scott's Last Expedition (1913), in his words.",S,'NOTE',
   heading="The road, 18 to 23 February",lines=[
   '18 Feb, Shambles Camp: "plenty of horsemeat"',
   '21 Feb: "we passed the last pony walls"',
   '"ending the march actually on our old pony-tracks"',
   '22 Feb: "We lost the faint track immediately"',
   '23 Feb: "Bowers took a round of angles and with help of the chart"',
   '"an old double lunch cairn, the theodolite telescope confirmed it"',
   '"on the regular line of cairns, with no gaps right home, I hope"']),
 doc('note_dogs',"The dogs","What Scott's journal says of the dogs on the way down the Barrier, 27 February to 10 March 1912, in his words: Scott's Last Expedition (1913).",S,'NOTE',
   heading="The dogs",lines=[
   '27 Feb: "always discussing possibility of meeting dogs, where and when"',
   '7 Mar: "We hope against hope that the dogs have been to Mt. Hooper"',
   '10 Mar: "The dogs which would have been our salvation have evidently failed"',
   '10 Mar: "Meares had a bad trip home I suppose"']),
 doc('note_one_ton',"One Ton Camp and Hut Point","One Ton Camp as Scott's journal records it built on 17 February 1911, and the start from Hut Point on 3 November 1911: Scott's Last Expedition (1913), in his words.",S,'NOTE',
   heading="One Ton Camp, 17 February 1911",lines=[
   '"Stores left in depôt: Lat. 79° 29\'"',
   '"The depot cairn is more than 6 ft. above the surface, very solid and large"',
   '"Besides the flagstaff and black flag"',
   '"biscuit boxes, filled and empty, to act as reflectors"',
   '3 Nov 1911, Camp 1: "A keen wind with some drift at Hut Point, but we sailed away in detachments"']),
]
F=lambda f:{'featureId':f}
def E(eid,h=None):
    d={'exhibitId':eid}
    if h is not None: d['highlight']=h
    return d
def G(kind,refs,note=None,earlier=None,**kw):
    g={'kind':kind,'refs':[F(r) if isinstance(r,str) else r for r in refs]}
    if note: g['note']=note
    if earlier: g['earlier']=earlier
    g.update(kw); return g
W=lambda w,fr=None: ({'weatherId':w} if fr is None else {'weatherId':w,'frame':fr})
GEN=['map_shackleton_general_1909']
beats={
 'wilson_oates':[
  dict(focus=['camp_blizzard'],exhibit=E('table_oates')),
  dict(exhibit=E('table_oates',[2])),
  dict(exhibit=E('table_oates',[3]),gesture=G('POINT',['depot_middle'],"Oates's feet",'1 or 2 March')),
  dict(exhibit=E('table_oates',[4])),
  dict(exhibit=E('table_oates',[5])),
  dict(exhibit=E('table_oates',[6])),
  dict(exhibit=E('table_oates',[7,8])),
  dict(exhibit=E('table_oates',[9])),
  dict(focus=['camp_blizzard'],exhibit=E('medicine_chest_sledge_case')),
 ],
 'oates_ask':[
  dict(focus=['camp_blizzard'],exhibit=E('table_oates')),
  dict(exhibit=E('table_oates',[3]),gesture=G('POINT',['depot_middle'],'the toes very bad','1 or 2 March')),
  dict(exhibit=E('table_oates',[4])),
  dict(exhibit=E('table_oates',[9])),
  dict(focus=['camp_blizzard'],exhibit=E('table_oates',[9])),
 ],
 'wilson_party':[
  dict(focus=['camp_blizzard'],exhibit=E('scott_party_at_pole_1912')),
  dict(exhibit=E('table_party',[0]),gesture=G('CIRCLE',['zone_evans'],'Evans died, about 10 P.M.','17 February',radiusKm=10)),
  dict(exhibit=E('table_party',[1])),
  dict(exhibit=E('table_party',[2]),gesture=G('POINT',['depot_southern'],'Wilson snow-blind','24 February')),
  dict(exhibit=E('barrier_camp_wright_1911')),
  dict(exhibit=E('table_party',[4]),weather=W('wx_cold',4)),
  dict(exhibit=E('table_party',[5])),
  dict(exhibit=E('table_party',[6])),
  dict(exhibit=E('table_party',[7])),
  dict(focus=['camp_blizzard'],exhibit=E('table_party',[8])),
 ],
 'bowers_stores':[
  dict(exhibit=E('table_depots'),gesture=G('POINT',['depot_southern','depot_middle','depot_hooper'],'short at each depot','24 February to 9 March')),
  dict(exhibit=E('table_depots',[0]),gesture=G('POINT',['depot_southern'],'shortage oil','24 February')),
  dict(exhibit=E('table_in_hand',[0]),gesture=G('POINT',['depot_southern','depot_middle'],'less than 70 miles to go','24 February')),
  dict(exhibit=E('table_in_hand',[1])),
  dict(exhibit=E('table_in_hand',[4]),gesture=G('POINT',['depot_middle'],'shortage of oil','1 March',then=G('POINT',['depot_hooper'],'next depot, 71 miles away'))),
  dict(exhibit=E('table_in_hand_mar',[0])),
  dict(exhibit=E('table_in_hand_mar',[1])),
  dict(exhibit=E('table_in_hand_mar',[2,3])),
  dict(exhibit=E('table_in_hand_mar',[4])),
  dict(exhibit=E('table_depots',[2]),gesture=G('POINT',['depot_hooper'],'short all round','9 March')),
  dict(exhibit=E('table_depots',[3]),gesture=G('TRACE',['route_ahead'],'the road on',then=G('POINT',['depot_one_ton'],"79° 29' S"))),
 ],
 'bowers_log':[
  dict(exhibit=E('table_days_feb'),underlay=GEN,gesture=G('MOVE',['depot_lower','camp_shambles','depot_southern','depot_middle','depot_hooper','camp_blizzard'],'down the Barrier','since 18 February')),
  dict(exhibit=E('table_days_feb',[1])),
  dict(exhibit=E('table_days_late',[3]),weather=W('wx_cold',0)),
  dict(exhibit=E('table_days_late',[4]),weather=W('wx_cold',1)),
  dict(exhibit=E('table_days_late',[6]),focus=['depot_middle'],weather=W('wx_cold',3)),
  dict(exhibit=E('table_days_late',[6]),weather=W('wx_cold',3)),
  dict(exhibit=E('table_days_mar',[0])),
  dict(exhibit=E('man_hauling_1911'),weather=W('wx_4mar')),
  dict(exhibit=E('table_days_mar',[1]),weather=W('wx_4mar')),
  dict(exhibit=E('table_days_mar',[6]),weather=W('wx_10mar')),
  dict(exhibit=E('table_days_mar',[6]),weather=W('wx_10mar',2),gesture=G('MOVE',['depot_hooper','camp_blizzard'],'half an hour; camped','yesterday')),
 ],
 'bowers_road':[
  dict(exhibit=E('note_road'),gesture=G('TRACE',['route_back'],'the road home')),
  dict(exhibit=E('note_road',[0]),gesture=G('MOVE',['depot_lower','camp_shambles'],'horsemeat','18 February')),
  dict(exhibit=E('ponies_snow_wall_1911')),
  dict(exhibit=E('note_road',[3]),weather=W('wx_22feb')),
  dict(exhibit=E('note_road',[4]),underlay=GEN),
  dict(exhibit=E('note_road',[5]),underlay=GEN),
  dict(exhibit=E('note_road',[6]),gesture=G('POINT',['depot_southern'],'on the regular line of cairns','23 February')),
  dict(exhibit=E('dog_team_erebus_1911')),
  dict(exhibit=E('note_dogs',[1]),gesture=G('POINT',['depot_hooper'],'the dogs?','7 March')),
  dict(focus=['depot_hooper'],exhibit=E('note_dogs',[2,3])),
  dict(exhibit=E('note_one_ton',[0,1,2]),gesture=G('POINT',['depot_one_ton'],"79° 29' S")),
  dict(exhibit=E('note_one_ton',[4]),gesture=G('TRACE',['route_ahead'],'to Hut Point',then=G('POINT',['site_hut_point'],'started','3 November'))),
 ],
}
P=lambda lat,lon:{'lat':lat,'lon':lon}
weather=[
 dict(weatherId='wx_22feb',title='22 February: wind from the south-east, and drift',basis='OBSERVED',sourceIds=S,frames=[dict(label='22 February',systems=[
   dict(systemId='wind',kind='WIND',intensity='MODERATE',path=[P(-83.45,171.0),P(-82.85,170.95)],widthKm=40,headingDeg=315,label='Very fresh from the S.E.'),
   dict(systemId='drift',kind='SNOW',intensity='MODERATE',path=[P(-83.45,171.0),P(-82.85,170.95)],widthKm=28,label='Strong surface drift')])]),
 dict(weatherId='wx_cold',title='27 February to 2 March: the cold days before the Middle Barrier Depot',basis='OBSERVED',sourceIds=S,frames=[
   dict(label='27 February: fine, clear, calm at night',systems=[dict(systemId='clear',kind='FAIR',intensity='MODERATE',position=P(-82.1,171.1),radiusKm=25,label='Still fine clear weather; absolutely calm')]),
   dict(label='28 February: a slight north-westerly breeze',systems=[dict(systemId='air',kind='WIND',intensity='LIGHT',position=P(-81.95,171.2),radiusKm=22,headingDeg=135,label='Slight north-westerly breeze')]),
   dict(label='29 February: north-west wind, force 4',systems=[dict(systemId='air',kind='WIND',intensity='MODERATE',position=P(-81.8,171.2),radiusKm=22,headingDeg=135,label='North-west wind, force 4')]),
   dict(label='1 March, by the Middle Barrier Depot',systems=[dict(systemId='clear',kind='FAIR',intensity='MODERATE',position=P(-81.63,170.9),radiusKm=25,label='Cloudless'),dict(systemId='air',kind='WIND',intensity='LIGHT',position=P(-81.63,170.85),radiusKm=20,headingDeg=180,label='Light airs from the north')]),
   dict(label='Night of 1 March, and 2 March',systems=[dict(systemId='overcast',kind='CLOUD',intensity='HEAVY',position=P(-81.5,170.7),radiusKm=28,label='Dark overcast weather'),dict(systemId='air',kind='WIND',intensity='MODERATE',position=P(-81.45,170.65),radiusKm=22,label='Strong wind; full sail')])]),
 dict(weatherId='wx_4mar',title='4 March: sun, and sandy frostrime',basis='OBSERVED',sourceIds=S,frames=[dict(label='4 March, between the Middle Barrier and Mount Hooper depots',systems=[
   dict(systemId='sun',kind='FAIR',intensity='MODERATE',position=P(-81.2,170.35),radiusKm=25,label='Sun shining brightly')])]),
 dict(weatherId='wx_10mar',title='10 March: the wind from W.N.W., and the blizzard camp',basis='OBSERVED',sourceIds=S,frames=[
   dict(label='Breakfast, 10 March: calm',systems=[]),
   dict(label='Breaking camp: wind from W.N.W.',systems=[dict(systemId='wind',kind='WIND',intensity='MODERATE',position=P(-80.57,169.71),radiusKm=14,headingDeg=112.5,label='Wind from W.N.W.')]),
   dict(label='The rest of the day: blizzard camp (R. 52)',systems=[dict(systemId='wind',kind='WIND',intensity='HEAVY',position=P(-80.565,169.70),radiusKm=18,headingDeg=112.5,label='Blizzard camp, wind quite foul')])]),
]
out=dict(briefingId='terra_nova_barrier_1912__british',places={},exhibits=ex,weather=weather,beats=beats)
json.dump(out,open('/home/viralarchitect/projects/war-room/research/terra_nova_barrier_1912__british/staging.json','w'),indent=1,ensure_ascii=False)
