#!/usr/bin/env python3
"""Replace the coarse Natural Earth rings of the GUADALCANAL basemap with OpenStreetMap coastline.

Natural Earth 10m is a 1:10,000,000 coast (several hundred metres out at a river mouth), too
coarse for briefings that zoom to the Lunga perimeter. This reads an Overpass export of
`way[natural=coastline]` for the theater frame (see QUERY), joins the ways into closed rings,
simplifies them, and swaps them in for every Natural Earth ring whose island OSM closes inside
the frame. Islands cut by the frame edge (Malaita, Santa Isabel) keep their Natural Earth ring.

  python3 scripts/basemap-osm/guadalcanal-coast.py <overpass.json>

Coastline © OpenStreetMap contributors (ODbL); the theater's terrain file carries the attribution
the map prints.
"""
import json, re, sys, math
QUERY = '[out:json][timeout:90];way[natural=coastline](-9.98,159.45,-8.85,160.95);out tags geom;'
TS = 'src/components/skins/WWIIPlottingRoom/basemaps/guadalcanal.ts'
TOL = 0.00035  # degrees, about 40 m
MIN_AREA = 2e-6  # square degrees; drops rocks and reef islets

def dp(pts, tol):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True; stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop(); (ax, ay), (bx, by) = pts[a], pts[b]; dx, dy = bx - ax, by - ay; n = math.hypot(dx, dy) or 1e-12
        best, bi = 0, -1
        for i in range(a + 1, b):
            d = abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / n
            if d > best: best, bi = d, i
        if best > tol: keep[bi] = True; stack += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]
def area(r): return abs(sum(r[i][0] * r[(i + 1) % len(r)][1] - r[(i + 1) % len(r)][0] * r[i][1] for i in range(len(r)))) / 2
def inside(p, r):
    x, y = p; c = False
    for i in range(len(r)):
        (x1, y1), (x2, y2) = r[i], r[(i + 1) % len(r)]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c

ways = [[(n['lon'], n['lat']) for n in e['geometry']] for e in json.load(open(sys.argv[1]))['elements'] if e.get('tags', {}).get('natural') == 'coastline']
by_start = {}
for w in ways: by_start.setdefault(w[0], []).append(w)
rings = []; used = set()
for w in ways:
    if id(w) in used: continue
    chain = list(w); used.add(id(w))
    while chain[-1] != chain[0]:
        nxt = next((c for c in by_start.get(chain[-1], []) if id(c) not in used), None)
        if nxt is None: break
        used.add(id(nxt)); chain += nxt[1:]
    if chain[-1] == chain[0] and len(chain) > 3: rings.append(chain[:-1])
rings = [r for r in rings if area(r) > MIN_AREA]
# split the long ring at its farthest point so Douglas-Peucker has two open halves
out = []
for r in rings:
    far = max(range(len(r)), key=lambda i: (r[i][0] - r[0][0]) ** 2 + (r[i][1] - r[0][1]) ** 2)
    s = dp(r[:far + 1], TOL)[:-1] + dp(r[far:] + [r[0]], TOL)[:-1]
    if len(s) >= 3: out.append([[round(x, 5), round(y, 5)] for x, y in s])
src = open(TS).read()
m = re.search(r'land: (\[\n.*?\n  \]),', src, re.S)
ne = json.loads(m.group(1))
kept = [r for r in ne if not any(inside((sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r)), o) or inside(tuple(r[0]), o) for o in out)]
# a Natural Earth ring with no OSM ring inside it either stays (cut by the frame)
kept = [r for r in kept if not any(inside(tuple(o[0]), r) for o in out)]
land = out + kept
body = '[\n' + ',\n'.join('    ' + json.dumps(r) for r in land) + '\n  ]'
src = src[:m.start(1)] + body + src[m.end(1):]
src = src.replace(' * GUADALCANAL: land from Natural Earth 10m (public domain), clipped and', ' * GUADALCANAL: islands wholly inside the frame are OpenStreetMap coastline (ODbL; simplified to\n * about 40 m by scripts/basemap-osm/guadalcanal-coast.py); islands cut by the frame are\n * Natural Earth 10m (public domain), clipped and')
open(TS, 'w').write(src)
print(f'{len(out)} OSM rings ({sum(map(len, out))} points), {len(kept)} Natural Earth rings kept of {len(ne)}')
