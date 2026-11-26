"""appendscout.py <briefingId> <scout.json>: append a late scout file to an existing dossier without renumbering.
Sources are matched by URL (new ones get an id from the file name and a counter); claims get the next ids, SOURCED and HIGH
(LOW for topic ADVISOR). Prints the new claim ids."""
import json,sys,re
b,f=sys.argv[1],sys.argv[2]; p=f'research/{b}/dossier.json'; d=json.load(open(p)); s=json.load(open(f))
byurl={x['url']:x['sourceId'] for x in d['sources']}; ids={x['sourceId'] for x in d['sources']}
def sid(src):
    host=re.sub(r'^www\.','',re.sub(r'^https?://','',src['url']).split('/')[0]).split('.')[0]
    base=re.sub(r'[^a-z0-9]+','_',(host+'_'+src['title'].lower()))[:34].strip('_'); k=base; n=2
    while k in ids: k=f'{base}_{n}'; n+=1
    return k
for src in s['sources']:
    if src['url'] not in byurl:
        k=sid(src); ids.add(k); byurl[src['url']]=k
        d['sources'].append(dict(sourceId=k,title=src['title'],url=src['url'],publisher=src['publisher'],kind=src['kind']))
n=max(int(c['claimId'][1:]) for c in d['claims'] if c['claimId'][1:].isdigit()); new=[]
for c in s['claims']:
    n+=1; ev=[dict(sourceId=byurl[e['url']],quote=e['quote'],**({'locator':e['locator']} if e.get('locator') else {})) for e in c['evidence']]
    if c['topic'] not in ('SETTING','ADVISOR','BELIEF','PLOT','CHOICE','OUTCOME','GROUND_TRUTH','COUNTERFACTUAL'): c['topic']='GROUND_TRUTH' if c['timeframe']=='HINDSIGHT' else 'BELIEF'  # a scout's own label
    x=dict(claimId=f'c{n:03d}',topic=c['topic'],timeframe=c['timeframe'],text=c['text'],evidence=ev,risk='LOW' if c['topic']=='ADVISOR' else 'HIGH',status='SOURCED')
    if c.get('coordinates'): x['coordinates']=c['coordinates']
    d['claims'].append(x); new.append(x['claimId'])
json.dump(d,open(p,'w'),indent=1,ensure_ascii=False); print(' '.join(new))
