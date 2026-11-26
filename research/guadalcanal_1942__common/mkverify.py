"""mkverify.py <battleId>: write verification batches for both sides from verify-needed.json.
Claims shared by both dossiers (same text) are verified once, under the Allied dossier's ids;
sharevotes.py copies those ballots to the Japanese dossier afterwards."""
import json,sys,os,glob
b=sys.argv[1]
D={s:json.load(open(f'research/{b}__{s}/dossier.json')) for s in ('allied','japanese')}
need={s:set(json.load(open(f'research/{b}__{s}/verify-needed.json'))) for s in D}
byid={s:{c['claimId']:c for c in D[s]['claims']} for s in D}
atext={c['text']:c['claimId'] for c in D['allied']['claims']}
share={}
for j in sorted(need['japanese']):
    t=byid['japanese'][j]['text']
    if t in atext: share[atext[t]]=j
todo={'allied':sorted(need['allied']|set(share)),'japanese':sorted(need['japanese']-set(share.values()))}
json.dump(share,open(f'research/{b}__shared/allied-to-japanese-ids.json','w'),indent=1)
for s,ids in todo.items():
    d=D[s]; url={x['sourceId']:x['url'] for x in d['sources']}; vd=f'research/{b}__{s}/verify'; os.makedirs(vd,exist_ok=True)
    done={v['claimId'] for f in glob.glob(vd+'/*.votes.json') for v in json.load(open(f)).get('votes',[])}
    ids=[i for i in ids if i not in done and byid[s][i]['status']=='SOURCED']
    start=len(glob.glob(vd+'/batch-*.md'))
    for k in range(0,len(ids),10):
        n=start+k//10+1
        out=[f'# Verification batch {n}\n',f"Battle context: {d['battle']}, 1942. Decision moment (Allied side): {D['allied']['decisionMoment']} Decision moment (Japanese side): {D['japanese']['decisionMoment']}\n"]
        for i in ids[k:k+10]:
            c=byid[s][i]; out.append(f"### {i}\nClaim: {c['text']}\nCited evidence:")
            for e in c['evidence']: out.append(f"- {url[e['sourceId']]}\n  \"{e['quote']}\"")
            out.append('')
        open(f'{vd}/batch-{n}.md','w').write('\n'.join(out))
        print(f'{b}__{s} batch-{n}: {len(ids[k:k+10])} claims')
