"""manifest.py: add or update the Guadalcanal battles in public/corpus/manifest.json for the briefing files that exist."""
import json,os
E=[
 dict(battleId='guadalcanal_landing_1942',title='Guadalcanal: after the landing and Savo Island',date='1942-08-09',coordinates=dict(lat=-9.4281,lon=160.0547),tier='TIER_2_RECONSTRUCTED',
      a='U.S. 1st Marine Division (Vandegrift, at Lunga, 9 August)',j='Japanese Seventeenth Army (Hyakutake, at Rabaul, 13 August)'),
 dict(battleId='tenaru_1942',title='Guadalcanal: the Tenaru (Ilu River)',date='1942-08-20T20:00',coordinates=dict(lat=-9.42055,lon=160.06726),tier='TIER_2_RECONSTRUCTED',
      a='U.S. 1st Marine Division (Vandegrift, at Henderson Field)',j='Ichiki Detachment (Colonel Ichiki, east of the river)'),
 dict(battleId='edsons_ridge_1942',title="Guadalcanal: Edson's Ridge",date='1942-09-13T15:00',coordinates=dict(lat=-9.4468,lon=160.0475),tier='TIER_2_RECONSTRUCTED',
      a='U.S. 1st Marine Division (Vandegrift, below the ridge)',j='Kawaguchi Detachment (Major General Kawaguchi, south of the ridge)'),
 dict(battleId='guadalcanal_naval_1942',title='Guadalcanal: the naval battle of November',date='1942-11-13T16:00',coordinates=dict(lat=-9.1308,lon=159.8125),tier='TIER_2_RECONSTRUCTED',
      a='U.S. South Pacific Force (Halsey, at Noumea)',j='Japanese Combined Fleet (Yamamoto)'),
]
p='public/corpus/manifest.json'; m=json.load(open(p))
for e in E:
    f=[dict(factionId=s,factionName=e[k],briefingFile=f"{e['battleId']}__{s}.json") for s,k in (('allied','a'),('japanese','j')) if os.path.exists(f"public/corpus/{e['battleId']}__{s}.json")]
    if not f: continue
    row=dict(battleId=e['battleId'],title=e['title'],date=e['date'],coordinates=e['coordinates'],historicalConfidenceTier=e['tier'],availableFactions=f)
    m=[x for x in m if x['battleId']!=e['battleId']]+[row]
json.dump(m,open(p,'w'),indent=2,ensure_ascii=False); print([x['battleId'] for x in m])
