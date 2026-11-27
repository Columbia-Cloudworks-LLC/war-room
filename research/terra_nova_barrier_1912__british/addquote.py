"""addquote.py <json>: append to this briefing's dossier a claim resting on a NEW verbatim quote, checked first against the
local copy of the text (research/terra_nova_1912__common/texts/). Reads and writes the dossier in one step.
json: {"topic":"PLOT","timeframe":"AT_THE_TIME","text":"...","risk":"HIGH","evidence":[{"sourceId":"aleph_scotts_last_expedition","quote":"...","locator":"..."}]}
A quote may join fragments of one passage with '...'. Ids continue from c901 (addclaim.py's range for this dossier). Prints the id."""
import json, sys, re
B = 'terra_nova_barrier_1912__british'; P = f'research/{B}/dossier.json'
TEXTS = {'aleph_scotts_last_expedition': 'scott-journals-vol1.txt', 'aleph_worst_journey_world': 'worst-journey.txt',
         'archive_scotts_last_expedition': 'scott-last-expedition-vol2-uoft.txt', 'aleph_south_with_scott': 'south-with-scott.txt'}
norm = lambda s: re.sub(r'\s+', ' ', s.replace('_', '')).strip()
spec = json.loads(sys.argv[1]); d = json.load(open(P))
hit = next((c for c in d['claims'] if c['text'] == spec['text']), None)
if hit: print(hit['claimId']); sys.exit()
for e in spec['evidence']:
    body = norm(open(f"research/terra_nova_1912__common/texts/{TEXTS[e['sourceId']]}", encoding='utf-8').read())
    for frag in e['quote'].split('...'):
        if norm(frag) not in body: sys.exit(f'quote fragment not in text: {frag!r}')
n = max(int(c['claimId'][1:]) for c in d['claims'] if c['claimId'][1:].isdigit()) + 1; n = max(n, 901)
d['claims'].append(dict(claimId=f'c{n:03d}', topic=spec['topic'], timeframe=spec['timeframe'], text=spec['text'],
                        evidence=spec['evidence'], risk=spec.get('risk', 'HIGH'), status='SOURCED'))
json.dump(d, open(P, 'w'), indent=1, ensure_ascii=False); print(f'c{n:03d}')
