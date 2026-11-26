"""addclaim.py <briefingId> <json>: append a claim split or narrowed from an existing one, reusing its evidence.
json: {"from":"c060","topic":"PLOT","timeframe":"AT_THE_TIME","text":"...","quotes":[0]}  (quotes = indexes of the source claim's evidence to keep)
New claims start SOURCED and HIGH; prints the new id."""
import json,sys
b=sys.argv[1]; spec=json.loads(sys.argv[2]); p=f'research/{b}/dossier.json'; d=json.load(open(p))
hit=next((c for c in d['claims'] if c['text']==spec['text']),None)
if hit: print(hit['claimId']); sys.exit()
src=next(c for c in d['claims'] if c['claimId']==spec['from'])
n=max(int(c['claimId'][1:]) for c in d['claims'] if c['claimId'][0]=='c' and c['claimId'][1:].isdigit())+1  # other agents add ids like ex_c329 and portrait_petain
ev=[src['evidence'][i] for i in spec.get('quotes',range(len(src['evidence'])))]
d['claims'].append(dict(claimId=f'c{n:03d}',topic=spec['topic'],timeframe=spec['timeframe'],text=spec['text'],evidence=ev,risk=spec.get('risk','HIGH'),status='SOURCED'))
json.dump(d,open(p,'w'),indent=1,ensure_ascii=False); print(f'c{n:03d}')
