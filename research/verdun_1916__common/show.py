import json,sys
bid=sys.argv[1]; lo=int(sys.argv[2]) if len(sys.argv)>2 else 0; hi=int(sys.argv[3]) if len(sys.argv)>3 else 9999
d=json.load(open(f'research/{bid}/dossier.json'))
try: q=json.load(open(f'research/{bid}/quote-check.json'))['claims']
except Exception: q={}
for c in d['claims']:
    if not (c['claimId'][0]=='c' and c['claimId'][1:].isdigit()): continue
    n=int(c['claimId'][1:])
    if not lo<=n<=hi: continue
    qc=q.get(c['claimId']) if isinstance(q,dict) else None
    st=''
    if isinstance(qc,dict): st=','.join(sorted({str(e.get('result') or e.get('status')) for e in qc.get('evidence',[])})) if 'evidence' in qc else str(qc.get('result') or qc.get('status') or '')
    src=','.join(sorted({e['sourceId'][:22] for e in c['evidence']}))
    co=c.get('coordinates'); cs=f" @{co['lat']:.4f},{co['lon']:.4f}" if co else ''
    print(f"{c['claimId']} {c['topic'][:4]} {'H' if c['timeframe']=='HINDSIGHT' else 'T'} {c['risk'][0]}{c['status'][0]} {st[:12]} [{src[:60]}] {c['text'][:int(sys.argv[4]) if len(sys.argv)>4 else 230]}{cs}")
