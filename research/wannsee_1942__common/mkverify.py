"""mkverify.py <briefingId> [claimId...]: write verification batches (10 claims each) for the claims in
research/<id>/verify-needed.json (or the ids given) that are still SOURCED and have no ballot yet."""
import json,sys,os,glob
SIZE=int(os.environ.get("BATCH","10"))
b=sys.argv[1]; d=json.load(open(f'research/{b}/dossier.json'))
ids=sys.argv[2:] or json.load(open(f'research/{b}/verify-needed.json'))
byid={c['claimId']:c for c in d['claims']}; url={x['sourceId']:x['url'] for x in d['sources']}
vd=f'research/{b}/verify'; os.makedirs(vd,exist_ok=True)
done={v['claimId'] for f in glob.glob(vd+'/*.votes.json') for v in json.load(open(f)).get('votes',[])}
ids=[i for i in sorted(set(ids)) if i not in done and byid[i]['status']=='SOURCED']
start=len(glob.glob(vd+'/batch-*.md'))
for k in range(0,len(ids),SIZE):
    n=start+k//SIZE+1
    out=[f'# Verification batch {n}\n',f"Battle context: {d['battle']}, {d['date']}, {d['faction']}. Decision moment: {d['decisionMoment']}\n"]
    for i in ids[k:k+SIZE]:
        c=byid[i]; out.append(f"### {i}\nClaim ({'believed or known at the decision moment' if c['timeframe']=='AT_THE_TIME' else 'hindsight'}): {c['text']}\nCited evidence:")
        for e in c['evidence']: out.append(f"- {url[e['sourceId']]}\n  \"{e['quote']}\"" + (f"  [{e['locator']}]" if e.get('locator') else ''))
        out.append('')
    open(f'{vd}/batch-{n}.md','w').write('\n'.join(out))
    print(f'{b} batch-{n}: {len(ids[k:k+SIZE])} claims')
