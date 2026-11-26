"""ENGINE TEST ONLY: swaps an invented replay into the Normandy briefing to exercise the landing engine.
   inject.py in   -> backs up and injects;   inject.py out -> restores. Nothing here is sourced."""
import json,sys,shutil,os
ROOT='/home/viralarchitect/projects/war-room'
SRC=f'{ROOT}/public/corpus/normandy_1944__allied.json'
F=os.environ.get('OUT',SRC)
BK=os.path.join(os.path.dirname(__file__),'normandy.backup.json')
if sys.argv[1]=='out':
    shutil.copy(BK,SRC); print('restored'); sys.exit()
if not os.path.exists(BK): shutil.copy(SRC,BK)
b=json.load(open(BK))
S=[b['sources'][0]['sourceId']]
P=lambda lon,lat:{'lat':lat,'lon':lon}
high=[P(-0.9036,49.3799),P(-0.8833,49.3723),P(-0.8657,49.3668),P(-0.8474,49.3617),P(-0.8257,49.3575)]
def off(p,m):  # metres seaward (bearing ~20 deg)
    return P(p['lon']+m*0.342/72400, p['lat']+m*0.94/111200)
low=[off(p,320) for p in high]
belt=lambda m:[off(p,m) for p in high]
C=lambda **k:dict(sourceIds=S,**k)
works=[
 C(workId='ob1',kind='OBSTACLES',obstacle='GATES',basis='RECONSTRUCTED',allegiance='ENEMY',label='Element C',path=belt(230)),
 C(workId='ob2',kind='OBSTACLES',obstacle='RAMPS',basis='RECONSTRUCTED',allegiance='ENEMY',label='Log ramps',path=belt(180)),
 C(workId='ob3',kind='OBSTACLES',obstacle='HEDGEHOGS',basis='RECONSTRUCTED',allegiance='ENEMY',label='Hedgehogs',path=belt(120)),
 C(workId='bank',kind='BANK',basis='RECONSTRUCTED',allegiance='NEUTRAL',label='Shingle',path=belt(-8)[1:]),
 C(workId='wall',kind='WALL',basis='RECONSTRUCTED',allegiance='ENEMY',label='Seawall',path=belt(-12)[:2]),
 C(workId='mines',kind='MINEFIELD',basis='RECONSTRUCTED',allegiance='ENEMY',path=belt(-110)[1:4]),
 C(workId='ditch',kind='DITCH',basis='RECONSTRUCTED',allegiance='ENEMY',label='Anti-tank ditch',path=[off(P(-0.8520,49.3630),-40),off(P(-0.8450,49.3610),-40)]),
 C(workId='wire',kind='WIRE',basis='RECONSTRUCTED',allegiance='ENEMY',path=belt(-30)[2:5]),
 C(workId='wn62',kind='STRONGPOINT',basis='RECONSTRUCTED',allegiance='ENEMY',label='WN 62',position=P(-0.8478,49.3600),radiusKm=0.16),
 C(workId='wn62k',kind='CASEMATE',basis='RECONSTRUCTED',allegiance='ENEMY',label='75 mm',position=P(-0.8488,49.3606),bearingDeg=292,arcDeg=44,rangeKm=1.6),
 C(workId='wn72k',kind='CASEMATE',basis='RECONSTRUCTED',allegiance='ENEMY',label='88 mm',position=P(-0.9040,49.3792),bearingDeg=112,arcDeg=30,rangeKm=2.2),
 C(workId='flood',kind='INUNDATION',basis='RECONSTRUCTED',allegiance='NEUTRAL',label='Flooded',path=[P(-0.880,49.356),P(-0.862,49.352),P(-0.850,49.3535),P(-0.858,49.3565),P(-0.872,49.3585)]),
 C(workId='poles',kind='OBSTACLES',obstacle='POLES',basis='RECONSTRUCTED',allegiance='ENEMY',label='Posts',position=P(-0.835,49.349),radiusKm=0.35),
 C(workId='minearea',kind='MINEFIELD',basis='RECONSTRUCTED',allegiance='ENEMY',position=P(-0.870,49.3655),radiusKm=0.12),
 C(workId='hedges',kind='HEDGEROW',basis='SURVEYED',tracedFrom='ENGINE TEST',allegiance='NEUTRAL',paths=[[P(-0.860,49.3600),P(-0.852,49.3585)],[P(-0.860,49.3600),P(-0.861,49.3580)],[P(-0.861,49.3580),P(-0.853,49.3566)],[P(-0.852,49.3585),P(-0.853,49.3566)],[P(-0.856,49.3593),P(-0.857,49.3573)],[P(-0.853,49.3566),P(-0.846,49.3552)],[P(-0.852,49.3585),P(-0.845,49.3572)],[P(-0.845,49.3572),P(-0.846,49.3552)]]),
]
sea=lambda lon,lat:P(lon,lat)
forces=[
 C(forceId='ships',label='Bombarding ships',allegiance='FRIENDLY',kind='WARSHIP',strength=3,counted='ships',position=P(-0.850,49.400)),
 C(forceId='lctr',label='Rocket craft',allegiance='FRIENDLY',kind='LANDING_CRAFT',strength=3,counted='craft',position=P(-0.862,49.385)),
 C(forceId='bombers',label='Bombers',allegiance='FRIENDLY',kind='AIRCRAFT',strength=24,counted='aircraft'),
 C(forceId='dd',label='DD tanks',allegiance='FRIENDLY',kind='ARMOUR',strength=29,counted='tanks'),
 C(forceId='wave1',label='First wave',allegiance='FRIENDLY',kind='LANDING_CRAFT',strength=6,counted='craft'),
 C(forceId='e16',label='E Company',allegiance='FRIENDLY',kind='INFANTRY',strength=190),
 C(forceId='f16',label='F Company',allegiance='FRIENDLY',kind='INFANTRY',strength=190),
 C(forceId='g726',label='WN 62 garrison',allegiance='ENEMY',kind='INFANTRY',strength=40,position=P(-0.8478,49.3600),into='wn62'),
 C(forceId='gun62',label='75 mm gun',allegiance='ENEMY',kind='ARTILLERY',strength=1,counted='guns',position=P(-0.8488,49.3606),into='wn62k'),
 C(forceId='gun72',label='88 mm gun',allegiance='ENEMY',kind='ARTILLERY',strength=1,counted='guns',position=P(-0.9040,49.3792),into='wn72k'),
 C(forceId='c47',label='Troop carriers',allegiance='FRIENDLY',kind='AIRCRAFT',strength=36,counted='aircraft'),
 C(forceId='para',label='Parachute battalion',allegiance='FRIENDLY',kind='INFANTRY',strength=600),
 C(forceId='gl',label='Gliders',allegiance='FRIENDLY',kind='GLIDERS',strength=6,counted='gliders'),
 C(forceId='coup',label='Glider company',allegiance='FRIENDLY',kind='INFANTRY',strength=180),
 C(forceId='billets',label='Reserve company',allegiance='ENEMY',kind='INFANTRY',strength=120,position=P(-0.842,49.350),scatterKm=0.3),
]
beach=P(-0.8565,49.3655); tl=lambda t:[P(a['lon']+(b['lon']-a['lon'])*t,a['lat']+(b['lat']-a['lat'])*t) for a,b in zip(low,high)]
fr=dict(center=P(-0.856,49.3655),spanKm=2.6)
close=dict(center=P(-0.853,49.3635),spanKm=1.1)
shot=lambda text,events,**k:C(text=text,events=events,**k)
scenes=[
 dict(title='ENGINE TEST: the run-in',when='test',light='DUSK',conditions=['ROUGH_SEA','OVERCAST'],tide=0.05,frame=fr,shots=[
  shot('Test shot one. The ships fire, the rockets go, and the bombs fall inland.',[
    dict(kind='BOMBARD',force='ships',weapon='NAVAL_GUNS',weight='HEAVY',at=P(-0.8478,49.3600),radiusKm=0.25,end=0.9),
    dict(kind='FIRE',force='lctr',weapon='ROCKETS',at=P(-0.866,49.3672),start=0.2),
    dict(kind='ENTER',force='bombers',to=P(-0.86,49.352),**{'from':P(-0.80,49.40)}),
    dict(kind='BOMBARD',weapon='BOMBS',weight='HEAVY',at=P(-0.862,49.350),radiusKm=0.5,start=0.4)],tide=0.12),
  shot('Test shot two. The swimming tanks set out and some founder; the craft run in.',[
    dict(kind='LEAVE',force='bombers',to=P(-0.92,49.33)),
    dict(kind='ENTER',force='dd',to=P(-0.857,49.376),**{'from':P(-0.850,49.392)}),
    dict(kind='ENTER',force='wave1',to=P(-0.855,49.380),front=[P(-0.864,49.382),P(-0.846,49.3775)],**{'from':P(-0.848,49.398)})],tide=0.2,frame=dict(center=P(-0.855,49.378),spanKm=2.4)),
  shot('Test shot three. The tanks swim for the beach under fire from the casemates.',[
    dict(kind='MOVE',force='dd',to=off(beach,240),pace='SWIM'),
    dict(kind='LOSS',force='dd',remaining=5,start=0.2,end=0.8),
    dict(kind='FIRE',force='gun72',weapon='ARTILLERY',target='dd'),
    dict(kind='FIRE',force='gun62',weapon='ARTILLERY',target='wave1'),
    dict(kind='MOVE',force='wave1',to=off(beach,235),front=[off(P(-0.8657,49.3668),235),off(P(-0.8474,49.3617),235)])],tide=0.3,frame=dict(center=off(beach,330),spanKm=1.3)),
  shot('Test shot four. The ramps go down and the men wade in to the shingle.',[
    dict(kind='ENTER',force='e16',outOf='wave1',to=off(P(-0.861,49.3655),-6),into='bank',front=[off(P(-0.8657,49.3668),-8),off(P(-0.857,49.3644),-8)]),
    dict(kind='ENTER',force='f16',outOf='wave1',to=off(P(-0.852,49.3630),-6),into='bank',front=[off(P(-0.857,49.3644),-8),off(P(-0.8474,49.3617),-8)]),
    dict(kind='FIRE',force='g726',weapon='MACHINE_GUNS',target='f16'),
    dict(kind='LOSS',force='f16',severity='HEAVY'),
    dict(kind='LOSS',force='wave1',remaining=4),
    dict(kind='WRECK',work='ob3',state='BATTERED')],tide=0.5,frame=close),
  shot('Test shot five. Smoke hides the bluff, and one company climbs.',[
    dict(kind='SMOKE',front=[P(-0.862,49.3640),P(-0.852,49.3615)],radiusKm=0.12),
    dict(kind='MOVE',force='e16',to=P(-0.859,49.3620),pace='CLIMB',start=0.2),
    dict(kind='LEAVE',force='wave1',to=P(-0.85,49.39)),
    dict(kind='FIRE',force='dd',weapon='ARTILLERY',at=P(-0.8488,49.3606)),
    dict(kind='WRECK',work='wn62k',state='BATTERED',start=0.6)],tide=0.8,frame=close),
 ]),
 dict(title='ENGINE TEST: the night drop',when='test',light='NIGHT',conditions=['OVERCAST'],frame=dict(center=P(-0.845,49.352),spanKm=4.5),shots=[
  shot('Test shot six. The carriers come over and the battalion jumps, scattered.',[
    dict(kind='ENTER',force='c47',to=P(-0.840,49.350),**{'from':P(-0.90,49.335)}),
    dict(kind='ENTER',force='para',outOf='c47',by='PARACHUTE',to=P(-0.838,49.349),scatterKm=1.2,start=0.55)]),
  shot('Test shot seven. The gliders come down on the posts; their company gets out.',[
    dict(kind='LEAVE',force='c47',to=P(-0.78,49.37)),
    dict(kind='ENTER',force='gl',to=P(-0.835,49.349),scatterKm=0.3,**{'from':P(-0.86,49.325)},end=0.6),
    dict(kind='ENTER',force='coup',outOf='gl',to=P(-0.833,49.3505),start=0.7),
    dict(kind='LOSS',force='gl',remaining=4,start=0.5,end=0.7)]),
  shot('Test shot eight. The battalion gathers on its rendezvous and the reserve company stands to.',[
    dict(kind='MOVE',force='para',to=P(-0.846,49.3535)),
    dict(kind='MOVE',force='billets',to=P(-0.842,49.3515))]),
 ]),
]
b['replay']=dict(title='ENGINE TEST (invented, not for the corpus)',otherwise=dict(sourceIds=[x['sourceId'] for x in b['sources']],text='This is a test. It is only a test. Nothing in it is sourced.'),forces=forces,works=works,
  shores=[C(shoreId='omaha',label='Tidal flat',lowWater=low,highWater=high,basis='RECONSTRUCTED')],theaterId='NORMANDY_COAST',scenes=scenes,result=C(text='Engine test complete.'))
b['theaterId']='NORMANDY_COAST'
root=b['nodes'][b['rootNodeId']]
root['mapState']=dict(center=P(-0.853,49.3635),zoom=75,overlayType=root['mapState']['overlayType'],crosshairTarget=dict(lat=49.3600,lon=-0.8478,label='WN 62 (test)'))
for bt in root.get('beats',[]):
    if 'exhibit' in bt or 'weather' in bt:
        for k in ('frame','gesture','focus','underlay'): bt.pop(k,None)
    else:
        for k in ('frame','gesture','underlay'): bt.pop(k,None)
        bt['focus']=['t_wn62']
for w in works:
    f=dict(featureId='t_'+w['workId'],kind='WORKS',label=w.get('label') or w['kind'].title(),allegiance=w['allegiance'],confidence='SUSPECTED' if w['workId'] in('mines','ob1') else 'CONFIRMED',overlays=[],sourceIds=S,
           work={k:w[k] for k in('kind','basis','tracedFrom','obstacle','bearingDeg','arcDeg','rangeKm') if k in w})
    for k in('path','paths','position','radiusKm'):
        if k in w: f[k]=w[k]
    b['mapFeatures'].append(f)
b['shores']=[dict(sourceIds=S,shoreId='omaha',lowWater=low,highWater=high,basis='RECONSTRUCTED',tide=0.45,overlays=[])]
json.dump(b,open(F,'w'),ensure_ascii=False,indent=1)
print('injected')
