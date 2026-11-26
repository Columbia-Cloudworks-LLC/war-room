#!/usr/bin/env python3
"""How much a briefing shows, measured against the rest of the corpus.

  python3 .claude/skills/research-battle/scripts/depth.py                 the whole corpus, one row per briefing
  python3 .claude/skills/research-battle/scripts/depth.py <briefingId>    one briefing beside the others

Run from the repo root. Read-only. For one briefing it prints each measure with
the median and range of every OTHER briefing, marks a measure LOW when it falls
below their lower quartile, and lists what is missing outright (a portrait, a
flag, an unstaged node), then what to look at (weather spoken of but never
drawn, movement never shown as MOVE). LOW is a prompt to
look, not a failure: a thin record gives a short briefing, and padding one is
worse than leaving it short. Say in the report why a LOW measure is as it is.

Exit status is 1 only when something under MISSING is found.
"""
import glob
import json
import os
import re
import statistics
import sys

CORPUS = 'public/corpus'
WEATHER_WORDS = re.compile(r'\b(rain|rains|raining|storm|storms|thunder|cloud|clouds|fog|mist|wind|winds|gale|dust|mud|muddy|sodden|soaked|heat|drought|swell|overcast|squall|squalls|downpour)\b', re.I)
MOVE_WORDS = re.compile(r'\b(marched|march|moved|sailed|landed|crossed|withdrew|retired|advanced|arrived|rode|flew|came up|fell back)\b', re.I)
SIGNAL_WORDS = re.compile(r'\b(signalled|signaled|reported|report from|message|dispatch|despatch|telegram|cabled|radioed|wired|sent word|order went|orders went|courier)\b', re.I)


def chain(g):
    while g:
        yield g
        g = g.get('then')


def measure(b):
    nodes = list(b['nodes'].values())
    beats = [bt for n in nodes for bt in n.get('beats', [])]
    gestures = [g for bt in beats for g in chain(bt.get('gesture'))]
    ex = b.get('exhibits', [])
    gate = b['decisionGate']
    gmap = gate.get('groundTruthMap') or {}
    words = [len(n['transcript'].split()) for n in nodes]
    nb = max(len(beats), 1)
    m = {
        'advisors': len(b['advisors']),
        'nodes': len(nodes),
        'transcript words': sum(words),
        'words per node (median)': int(statistics.median(words)),
        'anchors per node': round(sum(len(n['keywordAnchors']) for n in nodes) / len(nodes), 1),
        'map features': len(b['mapFeatures']),
        'feature kinds': len({f['kind'] for f in b['mapFeatures']}),
        'sources cited': len(b['sources']),
        'beats': len(beats),
        'beats with a gesture %': round(100 * sum(1 for x in beats if x.get('gesture')) / nb),
        'beats with an exhibit %': round(100 * sum(1 for x in beats if x.get('exhibit')) / nb),
        'gesture kinds used': len({g['kind'] for g in gestures}),
        'gestures marked earlier': sum(1 for g in gestures if g.get('earlier')),
        'archival photographs/documents': sum(1 for e in ex if e['provenance'] == 'ARCHIVAL' and e['kind'] != 'MAP'),
        'archival maps': sum(1 for e in ex if e['provenance'] == 'ARCHIVAL' and e['kind'] == 'MAP'),
        'georeferenced maps': sum(1 for e in ex if e.get('georeference')),
        'reconstructions': sum(1 for e in ex if e['provenance'] == 'RECONSTRUCTION'),
        'weather pictures': len(b.get('weather', [])),
        'ground truth items': len(gate['groundTruth']),
        'plot corrections': len(gmap.get('corrections', [])),
        'unplotted reveals': len(gmap.get('unplotted', [])),
        'outcome words (median)': int(statistics.median(len(c['outcome'].split()) for c in gate['choices'])),
        'editorial note words': len(b['editorialNote'].split()),
        'advisor portraits': sum(1 for a in b['advisors'] if a.get('portrait')),
    }
    return m


def missing(b):
    out = []
    nodes = list(b['nodes'].values())
    for n in nodes:
        if not n.get('beats'):
            out.append(f"node {n['nodeId']} is not staged (no beats)")
    if not (b.get('commander') or {}).get('portrait'):
        out.append('no commander portrait (research/<id>/portraits.json)')
    if not b.get('flag'):
        out.append('no flag (fine only for a state that had none and no user-chosen emblem)')
    for a in b['advisors']:
        if not a.get('portrait'):
            out.append(f"no portrait for {a['role']} {a['name']} (archive rendition, else list under NEEDS GENERATED PORTRAIT)")
    if not b['decisionGate'].get('groundTruthMap'):
        out.append('no groundTruthMap: the debrief has no map reveal')
    return out


def hints(b):
    out = []
    for n in b['nodes'].values():
        beats = n.get('beats') or []
        if beats and WEATHER_WORDS.search(n['transcript']) and not any(x.get('weather') for x in beats):
            out.append(f"node {n['nodeId']} uses a weather word ('{WEATHER_WORDS.search(n['transcript']).group(0)}') but no beat lays a weather picture (right only where it is a bare criterion)")
    text = ' '.join(n['transcript'] for n in b['nodes'].values())
    kinds = {g['kind'] for n in b['nodes'].values() for bt in n.get('beats', []) for g in chain(bt.get('gesture'))}
    if MOVE_WORDS.search(text) and 'MOVE' not in kinds:
        out.append("transcripts tell of movement but no beat uses MOVE (needs sourced start and end)")
    if SIGNAL_WORDS.search(text) and 'SIGNAL' not in kinds:
        out.append("transcripts tell of messages but no beat uses SIGNAL (needs a sourced receiving place)")
    ex = b.get('exhibits', [])
    if not any(e['provenance'] == 'ARCHIVAL' for e in ex):
        out.append('no archival exhibit at all: say in the report what was searched')
    if not any(e.get('georeference') for e in ex):
        out.append('no georeferenced period map (optional at continental scale; expected for a single battlefield)')
    if not re.search(r'reconstruct', b['editorialNote'], re.I):
        out.append("editorialNote does not say what is reconstructed")
    return out


def load():
    out = {}
    for f in sorted(glob.glob(os.path.join(CORPUS, '*.json'))):
        if os.path.basename(f) == 'manifest.json':
            continue
        b = json.load(open(f, encoding='utf-8'))
        out[b['briefingId']] = b
    return out


def main():
    if not os.path.isdir(CORPUS):
        sys.exit('run from the repo root')
    corpus = load()
    stats = {k: measure(b) for k, b in corpus.items()}
    keys = list(next(iter(stats.values())).keys())
    if len(sys.argv) < 2:
        short = ['nodes', 'transcript words', 'map features', 'sources cited', 'beats', 'beats with a gesture %', 'beats with an exhibit %',
                 'gesture kinds used', 'archival photographs/documents', 'archival maps', 'reconstructions', 'weather pictures',
                 'ground truth items', 'unplotted reveals', 'advisor portraits']
        head = ['nod', 'words', 'feat', 'src', 'beats', 'gest%', 'exh%', 'gkinds', 'photo', 'maps', 'recon', 'wx', 'truth', 'unpl', 'portr']
        print(f"{'briefing':38}" + ''.join(f'{h:>7}' for h in head))
        for k, m in stats.items():
            print(f'{k:38}' + ''.join(f'{m[s]:>7}' for s in short))
        print(f"{'MEDIAN':38}" + ''.join(f'{statistics.median(m[s] for m in stats.values()):>7g}' for s in short))
        return
    bid = sys.argv[1]
    if bid not in corpus:
        sys.exit(f'no {CORPUS}/{bid}.json')
    others = [m for k, m in stats.items() if k != bid]
    mine = stats[bid]
    print(f'{bid} beside {len(others)} other briefings\n')
    print(f"{'measure':34}{'this':>7}{'median':>8}{'range':>12}")
    low = []
    for k in keys:
        vals = sorted(m[k] for m in others)
        q1 = statistics.quantiles(vals, n=4)[0] if len(vals) >= 4 else vals[0]
        flag = ''
        if mine[k] < q1:
            flag = '  LOW'
            low.append(k)
        print(f"{k:34}{mine[k]:>7}{statistics.median(vals):>8g}{f'{vals[0]}-{vals[-1]}':>12}{flag}")
    miss = missing(corpus[bid])
    print('\nMISSING' + (': nothing' if not miss else ''))
    for x in miss:
        print('  -', x)
    hs = hints(corpus[bid])
    print('\nLOOK AT' + (': nothing' if not (hs or low) else ''))
    for x in hs:
        print('  -', x)
    if low:
        print('  - LOW against the corpus:', ', '.join(low))
    sys.exit(1 if miss else 0)


if __name__ == '__main__':
    main()
