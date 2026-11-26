import json,sys
b=sys.argv[1]; w=int(sys.argv[2]) if len(sys.argv)>2 else 200
A=json.load(open(f'research/{b}__allied/dossier.json'))['claims']; J=json.load(open(f'research/{b}__japanese/dossier.json'))['claims']
jt={c['text']:c['claimId'] for c in J}; at={c['text'] for c in A}
def line(c,extra=''):
    src=','.join(sorted({e['sourceId'].replace('ibiblio_','')[:10] for e in c['evidence']}))
    return f"{c['claimId']}{extra} {c['topic'][:3]} {'H' if c['timeframe']=='HINDSIGHT' else 'T'}{c['risk'][0]} [{src[:22]}] {c['text'][:w]}"
print('## ALLIED ONLY'); [print(line(c)) for c in A if c['text'] not in jt and c['topic']!='ADVISOR']
print('## SHARED (allied id = japanese id)'); [print(line(c,'='+jt[c['text']])) for c in A if c['text'] in jt]
print('## JAPANESE ONLY'); [print(line(c)) for c in J if c['text'] not in at and c['topic']!='ADVISOR']
