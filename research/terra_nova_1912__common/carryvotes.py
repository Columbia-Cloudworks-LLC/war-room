#!/usr/bin/env python3
"""carryvotes.py <toBriefingId>: copy verification from the other two Terra Nova dossiers for SHARED claims (c001 to c685)
that are VERIFIED there and still SOURCED here with the same text. Unlike syncfrom.py it never downgrades or rewrites
anything: it only spares a second vote on a claim already voted on word for word."""
import json, sys
ALL = ['terra_nova_pole_party_1912__british', 'terra_nova_buckley_1912__british', 'terra_nova_barrier_1912__british']
dst = sys.argv[1]; p = f'research/{dst}/dossier.json'; d = json.load(open(p)); n = 0
for src in ALL:
    if src == dst: continue
    a = {c['claimId']: c for c in json.load(open(f'research/{src}/dossier.json'))['claims']}
    for c in d['claims']:
        i = c['claimId']
        if not (i[0] == 'c' and i[1:].isdigit() and int(i[1:]) <= 685): continue
        o = a.get(i)
        if o and o['status'] == 'VERIFIED' and c['status'] == 'SOURCED' and o['text'] == c['text']:
            c['status'] = 'VERIFIED'; c['verification'] = o['verification']; c['evidence'] = o['evidence']; n += 1
json.dump(d, open(p, 'w'), indent=1, ensure_ascii=False); print(f'{dst}: {n} votes carried')
