#!/usr/bin/env python3
"""settimeframes.py <briefingId>: set every claim's timeframe for this briefing's own decision date.

The three Terra Nova dossiers are merged from one shared set of scout files, in which each claim
carries `knownOn`: the ISO date on which the American side knew or believed the fact, or
null if it never did. A claim is AT_THE_TIME for a briefing when knownOn is on or before that
briefing's decision date (the dossier's `date`), HINDSIGHT otherwise. Writes `knownOn` into each
claim's `locator`-free note field `known` so later helpers can see it. Run straight after
merge:scouts, before any verification."""
import json, sys, glob, re
bid = sys.argv[1]
p = f'research/{bid}/dossier.json'
d = json.load(open(p))
date = d['date'] if 'T' in d['date'] else d['date'] + 'T23:59'
known = {}
for f in sorted(glob.glob(f'research/{bid}/scouts/*.json')):
    for c in json.load(open(f)).get('claims', []):
        key = re.sub(r'\s+', ' ', c['text'].strip().lower())
        k = c.get('knownOn')
        # A claim two scouts both made is known from the earlier date.
        if key not in known or (k and (known[key] is None or k < known[key])): known[key] = k
n = {'AT_THE_TIME': 0, 'HINDSIGHT': 0}; missing = 0
for c in d['claims']:
    key = re.sub(r'\s+', ' ', c['text'].strip().lower())
    if key not in known: missing += 1; continue
    k = known[key]
    c['timeframe'] = 'AT_THE_TIME' if k and (k if 'T' in k else k + 'T00:00') <= date else 'HINDSIGHT'
    n[c['timeframe']] += 1
json.dump(d, open(p, 'w'), indent=1, ensure_ascii=False)
print(f'{bid} ({date}): {n["AT_THE_TIME"]} at the time, {n["HINDSIGHT"]} hindsight, {missing} claims not matched to a scout claim')
