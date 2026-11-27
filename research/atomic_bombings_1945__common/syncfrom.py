#!/usr/bin/env python3
"""syncfrom.py <fromBriefingId> <toBriefingId>: carry verification work on the SHARED claims from one Terra Nova dossier to another.

The three dossiers were merged from one scout set, so ids c001 to c685 are the same claim in each. A claim voted on
(or reworded, re-risked, cut, or given extra evidence) in one dossier need not be voted on again: this copies its text,
risk, status, verification, cutReason and evidence to the other, and brings over source records (kind, publisher, title
fixes, verifiers' new sources). It also copies claims the first dossier's author added after the shared range (ids
c686 and up) if the target does not have that id yet, tagged HINDSIGHT unless the source tags them AT_THE_TIME and the
target's decision date is the later one: the target's author retags what its own tent knew. Timeframes of shared
claims are never touched (they are per decision date). Claims prefixed x_ or p_ are left to copyclaim.py."""
import json, sys, re
src, dst = sys.argv[1], sys.argv[2]
a = json.load(open(f'research/{src}/dossier.json')); p = f'research/{dst}/dossier.json'; b = json.load(open(p))
bs = {s['sourceId']: s for s in b['sources']}
for s in a['sources']:
    if s['sourceId'] in bs: bs[s['sourceId']].update({k: s[k] for k in ('kind', 'publisher', 'title')})
    else: b['sources'].append(s)
bc = {c['claimId']: c for c in b['claims']}
later = b['date'] >= a['date']
n = m = 0
for c in a['claims']:
    i = c['claimId']
    if not re.fullmatch(r'c\d+', i): continue
    if i in bc:
        if int(i[1:]) > 685: continue
        t = bc[i]
        before = json.dumps({k: t.get(k) for k in ('text', 'risk', 'status', 'verification', 'cutReason', 'evidence')}, sort_keys=True)
        for k in ('text', 'risk', 'status', 'evidence'): t[k] = c[k]
        for k in ('verification', 'cutReason'):
            if k in c: t[k] = c[k]
            else: t.pop(k, None)
        n += before != json.dumps({k: t.get(k) for k in ('text', 'risk', 'status', 'verification', 'cutReason', 'evidence')}, sort_keys=True)
    else:
        x = json.loads(json.dumps(c))
        if not (later and c['timeframe'] == 'AT_THE_TIME'): x['timeframe'] = 'HINDSIGHT'
        b['claims'].append(x); m += 1
json.dump(b, open(p, 'w'), indent=1, ensure_ascii=False)
print(f'{src} -> {dst}: {n} shared claims updated, {m} added claims copied')
