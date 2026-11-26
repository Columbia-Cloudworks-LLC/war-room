#!/usr/bin/env python3
"""bio.py <briefingId> <de|su> Name1 Name2 ...: copy the shared biography scout's claims about the named
people (and only the sources they use) into research/<id>/scouts/7-bio.json, before merge:scouts."""
import json, sys
bid, side, names = sys.argv[1], sys.argv[2], sys.argv[3:]
d = json.load(open(f'research/stalingrad_1942__common/scouts/bio-{side}.json'))
claims = [c for c in d['claims'] if any(n.lower() in c['text'].lower() for n in names)]
urls = {e['url'] for c in claims for e in c['evidence']}
out = dict(sources=[s for s in d['sources'] if s['url'] in urls], claims=claims, notFound=[n for n in d.get('notFound', []) if any(x.lower() in n.lower() for x in names)])
json.dump(out, open(f'research/{bid}/scouts/7-bio.json', 'w'), indent=1, ensure_ascii=False)
print(bid, len(claims), 'claims', len(out['sources']), 'sources')
