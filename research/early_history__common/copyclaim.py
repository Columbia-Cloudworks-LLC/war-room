"""copyclaim.py <fromBriefingId> <toBriefingId> <claimId>...: copy claims (and their sources) between dossiers; prints the new ids."""
import json,sys
a,b,ids=sys.argv[1],sys.argv[2],sys.argv[3:]
A=json.load(open(f'research/{a}/dossier.json')); pb=f'research/{b}/dossier.json'; B=json.load(open(pb))
have={s['sourceId'] for s in B['sources']}; texts={c['text']:c['claimId'] for c in B['claims']}
n=max(int(c['claimId'][1:]) for c in B['claims'] if c['claimId'][1:].isdigit())
for i in ids:
    c=next(x for x in A['claims'] if x['claimId']==i)
    if c['text'] in texts: print(i,'->',texts[c['text']],'(already there)'); continue
    for e in c['evidence']:
        if e['sourceId'] not in have:
            s=next(s for s in A['sources'] if s['sourceId']==e['sourceId'])
            if any(x['url']==s['url'] for x in B['sources']): e=dict(e); 
            B['sources'].append(s); have.add(s['sourceId'])
    n+=1; c=dict(c,claimId=f'c{n:03d}'); B['claims'].append(c); print(i,'->',c['claimId'])
json.dump(B,open(pb,'w'),indent=1,ensure_ascii=False)
