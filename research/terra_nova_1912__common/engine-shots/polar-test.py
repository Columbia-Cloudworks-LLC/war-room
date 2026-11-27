#!/usr/bin/env python3
"""A throwaway briefing on the polar sheet, for looking at the chart before any real briefing exists.
`in` writes public/corpus/polar_test__x.json (the Tollense briefing with every coordinate moved to the
Beardmore Glacier and the theater swapped) and adds a manifest entry; `out` removes both. Never commit
the corpus with it in."""
import json, sys, os
M='public/corpus/manifest.json'; F='public/corpus/polar_test__x.json'
def move(o):
    if isinstance(o, dict):
        if 'lat' in o and 'lon' in o and isinstance(o['lat'], (int, float)):
            o['lat'] = round(-84.3 + (o['lat'] - 53.74) * 20, 4); o['lon'] = round(169 + (o['lon'] - 13.31) * 60, 4)
        for v in o.values(): move(v)
    elif isinstance(o, list):
        for v in o: move(v)
m = json.load(open(M))
m = [b for b in m if b['battleId'] != 'polar_test']
if sys.argv[1] == 'in':
    d = json.load(open('public/corpus/tollense_1250bc__incomers.json'))
    move(d); d['briefingId'] = 'polar_test__x'; d['battleId'] = 'polar_test'; d['theaterId'] = 'ROSS_BARRIER_TO_POLE'
    d.pop('replay', None)
    json.dump(d, open(F, 'w'))
    b = json.loads(json.dumps([b for b in m if b['battleId'] == 'tollense_1250bc'][0]))
    b['battleId'] = 'polar_test'; b['title'] = 'Polar test'; b['coordinates'] = {'lat': -84.3, 'lon': 169}
    b['availableFactions'][0].update(factionId='x', briefingFile='polar_test__x.json'); b['sides'][0]['factionId'] = 'x'
    m.append(b)
elif os.path.exists(F): os.remove(F)
json.dump(m, open(M, 'w'), indent=2, ensure_ascii=False); open(M, 'a').write('\n')
