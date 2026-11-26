"""Builds public/corpus/<briefingId>.json from research/<briefingId>/spec.py and its dossier.

  python3 research/troy__common/build.py <briefingId> [--draft]

For the two TIER_5_LEGENDARY Troy briefings. The spec must carry `legend` (one sentence saying whose
telling this is and that it is not a record); it is written to the briefing. Like the early-history
copy it understands INFERENCE:
- a transcript sentence may be written ("text", "SCHOLAR") or ("text", "PROJECT"); the node then
  carries `inferred` and the skin underlines the sentence. Each spec item must be ONE sentence.
- any element (advisor, node, feature, choice, gate, ground-truth item, correction, unplotted) may
  carry `inference=dict(by="SCHOLAR"|"PROJECT", note="...")`, copied through.
- an element with inferred sentences or an `inference` may list `basis` claims beside `claims`:
  the published readings or sourced facts the inference rests on. Hindsight is allowed there (a
  modern reading is always hindsight) and ONLY there; plain sentences still rest on `claims`.
- an advisor with `assumed=True` is a named figure of legend whose age and accent are staging:
  speaker.assumed is written.

spec.py defines SPEC (see any research/poland_1939__german/spec.py). Every element lists the dossier
claims it rests on; sourceIds are derived from those claims' evidence, and
research/<id>/claims-used.json is written alongside. A claim that is not usable (HIGH and not
VERIFIED, or CUT), or a HINDSIGHT claim used before the gate, stops the build. With --draft
nothing is written to the corpus; instead the unverified claims are listed in
research/<id>/verify-needed.json for the verification step.
Beats and exhibits are NOT written here: they come from `npm run stage` (an existing corpus
file's beats and exhibits are carried over so a rebuild does not drop them when the transcript
is unchanged).
"""
import json, sys, os, runpy
bid = sys.argv[1]; draft = '--draft' in sys.argv
spec = runpy.run_path(f'research/{bid}/spec.py')['SPEC']
d = json.load(open(f'research/{bid}/dossier.json'))
claims = {c['claimId']: c for c in d['claims']}
kinds = {s['sourceId']: s['kind'] for s in d['sources']}
pubs = {s['sourceId']: s['publisher'] for s in d['sources']}
used, need, bad = set(), set(), []
def strong(c):
    ev = [e['sourceId'] for e in c['evidence']]
    return c['risk'] == 'LOW' or any(kinds[s] != 'SECONDARY' for s in ev) or len({pubs[s] for s in ev}) >= 2
def src(ids, hindsight_ok, where, basis=()):
    out = set()
    if not ids and not basis: bad.append(f'{where}: no claims')
    ids = [(i, hindsight_ok) for i in ids] + [(i, True) for i in basis]
    for i, hindsight_ok in ids:
        c = claims.get(i)
        if not c: bad.append(f'{where}: no claim {i}'); continue
        if c['status'] == 'CUT': bad.append(f'{where}: claim {i} is CUT')
        elif not strong(c):
            bad.append(f'{where}: claim {i} is HIGH on a single secondary publisher')
            if c['status'] != 'VERIFIED': need.add(i)  # a verifier may add a second publisher
        elif c['risk'] == 'HIGH' and c['status'] != 'VERIFIED': need.add(i)
        if c['timeframe'] == 'HINDSIGHT' and not hindsight_ok: bad.append(f'{where}: hindsight claim {i} used before the gate')
        used.add(i)
        out |= {e['sourceId'] for e in c['evidence'] if not e['sourceId'].startswith('extra_')}
    return sorted(out)
def inf(e, where, marked=False):
    i = e.get('inference')
    if e.get('basis') and not i and not marked: bad.append(f'{where}: basis claims but nothing marked as inference')
    if i and (i.get('by') not in ('SCHOLAR', 'PROJECT') or not i.get('note')): bad.append(f'{where}: inference needs by and note')
    return {'inference': i} if i else {}
def ms(m): return dict(center=dict(lat=m[0], lon=m[1]), zoom=m[2], overlayType=m[3], crosshairTarget=dict(lat=m[4], lon=m[5], label=m[6]))
b = dict(briefingId=bid, battleId=bid.split('__')[0], factionName=spec['factionName'], commanderTitle=spec['commanderTitle'],
         setting=spec['setting'], eraSkinId='wwii-plotting-room', theaterId=spec['theaterId'], accentPool=spec['accentPool'])
b['advisors'] = [dict(role=a['role'], rank=a['rank'], name=a['name'], post=a['post'],
                      speaker=dict(gender=a.get('gender', 'MALE'), accent=a.get('accent', spec['accentPool'][0]), age=a['age'], **({'assumed': True} if a.get('assumed') else {})), sourceIds=src(a['claims'], False, a['name'], a.get('basis', ())), **inf(a, a['name'])) for a in spec['advisors']]
b['rootNodeId'] = spec['nodes'][0]['nodeId']
b['nodes'] = {}
role_of = {n['nodeId']: n['role'] for n in spec['nodes']}
for n in spec['nodes']:
    sents = [t if isinstance(t, str) else t[0] for t in n['transcript']]
    inferred = [dict(sentence=k, by=t[1]) for k, t in enumerate(n['transcript']) if not isinstance(t, str)]
    tr = ' '.join(sents)
    for t, tgt in n['anchors']:
        if t not in tr: bad.append(f"{n['nodeId']}: anchor '{t}' not in transcript")
    b['nodes'][n['nodeId']] = dict(nodeId=n['nodeId'], parentId=n.get('parentId'), advisorRole=n['role'], title=n['title'], summaryText=n['summary'],
        transcript=tr, mapState=ms(n['map']),
        keywordAnchors=[dict(anchorId=f"a_{n['nodeId']}_{k}", triggerTerm=t, targetAdvisorRole=role_of[tgt], targetNodeId=tgt) for k, (t, tgt) in enumerate(n['anchors'])],
        sourceIds=src(n['claims'], False, n['nodeId'], n.get('basis', ())), **({'inferred': inferred} if inferred else {}), **inf(n, n['nodeId'], bool(inferred)))
def feat(f, hs): return dict({k: v for k, v in f.items() if k not in ('claims', 'basis')}, sourceIds=src(f['claims'], hs, f.get('featureId', '?'), f.get('basis', ())), **({} if inf(f, f.get('featureId', '?')) else {}))
b['mapFeatures'] = [feat(f, False) for f in spec['features']]
g = spec['gate']; gm = g['map']
b['decisionGate'] = dict(prompt=g['prompt'],
    choices=[dict(choiceId=c['choiceId'], label=c['label'], rationale=c['rationale'], isHistorical=c['isHistorical'], outcome=c['outcome'], sourceIds=src(c['claims'], True, c['choiceId']), **inf(c, c['choiceId'])) for c in g['choices']],
    historicalOutcome=g['historicalOutcome'], sourceIds=src(g['claims'], True, 'gate'), **inf(g, 'gate'),
    groundTruth=[dict(believed=t['believed'], actual=t['actual'], sourceIds=src(t['claims'], True, 'groundTruth'), **inf(t, 'groundTruth')) for t in g['groundTruth']],
    groundTruthMap=dict(mapState=ms(gm['map']),
        corrections=[feat(c, True) for c in gm['corrections']],
        unplotted=[feat(c, True) for c in gm['unplotted']]))
b['legend'] = spec['legend']
b['editorialNote'] = spec['editorialNote']
cited = set()
def walk(o):
    if isinstance(o, dict):
        cited.update(o.get('sourceIds', []))
        for v in o.values(): walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
walk(b)
b['sources'] = [s for s in d['sources'] if s['sourceId'] in cited]
for n in b['nodes'].values(): print('  ', n['nodeId'], len(n['transcript'].split()), 'words')
if bad: print('\n'.join(bad))
print(bid, 'nodes', len(b['nodes']), 'sources', len(b['sources']), 'claims used', len(used), 'need verification', len(need))
if draft:
    json.dump(sorted(need), open(f'research/{bid}/verify-needed.json', 'w')); sys.exit(1 if bad else 0)
if bad or need: sys.exit(f'not written: {len(bad)} problems, {len(need)} unverified claims: {sorted(need)}')
path = f'public/corpus/{bid}.json'
if os.path.exists(path):
    old = json.load(open(path))
    if 'exhibits' in old: b['exhibits'] = old['exhibits']
    for k, n in old.get('nodes', {}).items():
        if k in b['nodes'] and 'beats' in n and n['transcript'] == b['nodes'][k]['transcript']: b['nodes'][k]['beats'] = n['beats']
order = ['briefingId', 'battleId', 'factionName', 'commanderTitle', 'setting', 'eraSkinId', 'theaterId', 'accentPool', 'advisors', 'rootNodeId', 'nodes', 'mapFeatures', 'exhibits', 'decisionGate', 'legend', 'editorialNote', 'sources']
json.dump({k: b[k] for k in order if k in b}, open(path, 'w'), indent=1, ensure_ascii=False)
prev = []
try: prev = [x for x in json.load(open(f'research/{bid}/claims-used.json')) if x in claims and claims[x]['status'] != 'CUT']
except Exception: pass
json.dump(sorted(used | set(prev)), open(f'research/{bid}/claims-used.json', 'w'))  # keeps claims the staging step added (exhibit catalogue records)
print('wrote', path)
