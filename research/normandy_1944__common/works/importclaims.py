"""importclaims.py <briefingId> <sheet> --list | <index> [<index> ...]: bring a traced sheet's claims into a briefing's dossier.

<sheet> is the base name of works/traces/<sheet>.claims.json (e.g. weltkrieg10-skizze15-west-6-30mar).
--list prints every claim of the sheet with its index (the tracers worded them differently: some name one
trace id, some a group of traces, some none), so you can pick: always take the claims that say what the sheet
is and what its legend and colours mean, plus the claim covering each traced line you draw.
With indexes, those claims are appended. Claims already in the dossier (same text) are not added twice. New
claims start SOURCED and HIGH, with the timeframe the tracer gave (HINDSIGHT for a later compilation);
evidence printed only on the image keeps `printedOn`, so check:sources reports it ON_IMAGE and it needs three
verifiers who open the image. Prints "<index> <claimId>" for each."""
import json, sys, re
b, sheet = sys.argv[1], sys.argv[2]
s = json.load(open(f'research/normandy_1944__common/works/traces/{sheet}.claims.json'))
if '--list' in sys.argv:
    for i, c in enumerate(s['claims']): print(f"{i:3d} | {c['timeframe']} | {c['text']}")
    sys.exit()
want = {int(x) for x in sys.argv[3:]}
p = f'research/{b}/dossier.json'; d = json.load(open(p))
byurl = {x['url']: x['sourceId'] for x in d['sources']}; ids = {x['sourceId'] for x in d['sources']}
def sid(src):
    host = re.sub(r'^www\.', '', re.sub(r'^https?://', '', src['url']).split('/')[0]).split('.')[0]
    base = re.sub(r'[^a-z0-9]+', '_', (host + '_' + src['title'].lower()))[:34].strip('_'); k = base; n = 2
    while k in ids: k = f'{base}_{n}'; n += 1
    return k
srcs = {x['url']: x for x in s['sources']}
def source(url):
    if url not in byurl:
        src = srcs[url]; k = sid(src); ids.add(k); byurl[url] = k
        d['sources'].append(dict(sourceId=k, title=src['title'], url=src['url'], publisher=src['publisher'], kind=src['kind']))
    return byurl[url]
bytext = {c['text']: c['claimId'] for c in d['claims']}
n = max(int(c['claimId'][1:]) for c in d['claims'] if c['claimId'][0] == 'c' and c['claimId'][1:].isdigit())
for i, c in enumerate(s['claims']):
    if i not in want: continue
    if c['text'] in bytext: print(i, bytext[c['text']]); continue
    n += 1; ev = []
    for e in c['evidence']:
        x = dict(sourceId=source(e['url']), quote=e['quote'])
        if e.get('locator'): x['locator'] = e['locator']
        if e.get('printedOn'): x['printedOn'] = dict(imageUrl=e['printedOn']) if isinstance(e['printedOn'], str) else e['printedOn']
        ev.append(x)
    x = dict(claimId=f'c{n:03d}', topic=c['topic'], timeframe=c['timeframe'], text=c['text'], evidence=ev, risk='HIGH', status='SOURCED')
    d['claims'].append(x); bytext[c['text']] = x['claimId']; print(i, x['claimId'])
json.dump(d, open(p, 'w'), indent=1, ensure_ascii=False)
