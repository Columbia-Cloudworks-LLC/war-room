"""addclaim.py <briefingId> <json>: append a claim split or narrowed from an existing one, reusing its evidence.
json: {"from":"c060","topic":"PLOT","timeframe":"AT_THE_TIME","text":"...","quotes":[0],
       "extra":[{"url":"https://...","quote":"...","locator":"..."}]}
  quotes = indexes of the source claim's evidence to keep (absent: all of it)
  extra  = further evidence, e.g. what a verifier found: each url must already be a source of the dossier
           (a verifier's extraEvidence source is there once apply:votes has run), else the script stops
New claims start SOURCED and HIGH; prints the new id.

Each author numbers its additions in its own range, so the two dossiers' shared ids never collide:
from c2001 for hiroshima_1945__american and c3001 for nagasaki_1945__american. Claims other agents
add with ids like x_portrait_stimson are passed over when numbering."""
import json,sys
START={'hiroshima_1945__american':2001,'nagasaki_1945__american':3001}
b=sys.argv[1]; spec=json.loads(sys.argv[2]); p=f'research/{b}/dossier.json'; d=json.load(open(p))
hit=next((c for c in d['claims'] if c['text']==spec['text']),None)
if hit: print(hit['claimId']); sys.exit()
src=next(c for c in d['claims'] if c['claimId']==spec['from'])
nums=[int(c['claimId'][1:]) for c in d['claims'] if c['claimId'][1:].isdigit()]
n=max([START.get(b,0)-1]+[x for x in nums if x>=START.get(b,0)]+([] if b in START else nums))+1
ev=[src['evidence'][i] for i in spec.get('quotes',range(len(src['evidence'])))]
byurl={s['url']:s['sourceId'] for s in d['sources']}
for e in spec.get('extra',[]):
    if e['url'] not in byurl: sys.exit(f"no source in the dossier with url {e['url']}")
    ev.append(dict(sourceId=byurl[e['url']],quote=e['quote'],**({'locator':e['locator']} if e.get('locator') else {})))
d['claims'].append(dict(claimId=f'c{n:03d}',topic=spec['topic'],timeframe=spec['timeframe'],text=spec['text'],evidence=ev,risk=spec.get('risk','HIGH'),status='SOURCED'))
json.dump(d,open(p,'w'),indent=1,ensure_ascii=False); print(f'c{n:03d}')
