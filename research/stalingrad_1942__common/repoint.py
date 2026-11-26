#!/usr/bin/env python3
"""repoint.py <briefingId> <sourceId> <textdir>: evidence on <sourceId> that the quote checker marked MISSING is
looked for in the HyperWar chapters of Ziemke & Bauer, "Moscow to Stalingrad" (text files <textdir>/<n>.txt, fetched
with `npm run fetch -- <url> --text -o`), and moved to the chapter that carries the same words (letters and digits
compared, in order). The quote itself is never changed; what is not found stays MISSING for the author to drop."""
import json, re, sys, os, unicodedata
bid, sid, tdir = sys.argv[1:4]
URL = 'https://www.ibiblio.org/hyperwar/USA/USA-EF-Decision/USA-EF-Decision-%d.html'
def letters(s): return re.sub(r'[\W_]+', '', unicodedata.normalize('NFKC', s).lower())
chap = {}
for f in os.listdir(tdir):
    if f.endswith('.txt'):
        t = re.sub(r'-\s*\n\s*', '', open(os.path.join(tdir, f), errors='replace').read())
        chap[int(f[:-4])] = letters(t)
p = f'research/{bid}/dossier.json'; d = json.load(open(p))
q = {c['claimId']: c for c in json.load(open(f'research/{bid}/quote-check.json'))['claims']}
src = {s['url']: s for s in d['sources']}
moved = left = 0
for c in d['claims']:
    st = q.get(c['claimId'], {}).get('evidence', [])
    for k, e in enumerate(c['evidence']):
        if e['sourceId'] != sid or k >= len(st) or st[k]['status'] != 'MISSING': continue
        parts = [letters(x) for x in re.split(r'\.\.\.|\[\.\.\.\]', e['quote']) if letters(x)]
        hit = None
        for n, t in sorted(chap.items()):
            at = 0; ok = True
            for part in parts:
                i = t.find(part, at)
                if i < 0: ok = False; break
                at = i + len(part)
            if ok: hit = n; break
        if hit is None: left += 1; continue
        u = URL % hit
        if u not in src:
            s = dict(sourceId=f'hyperwar_moscow_stalingrad_ch{hit}', title=f'Ziemke & Bauer, Moscow to Stalingrad: Decision in the East, chapter {hit}', url=u, publisher='U.S. Army Center of Military History', kind='OFFICIAL_HISTORY')
            d['sources'].append(s); src[u] = s
        e['sourceId'] = src[u]['sourceId']; moved += 1
json.dump(d, open(p, 'w'), indent=1, ensure_ascii=False)
print(bid, 'moved', moved, 'left', left)
