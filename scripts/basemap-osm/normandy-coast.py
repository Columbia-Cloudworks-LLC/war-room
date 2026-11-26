#!/usr/bin/env python3
"""Replace the Natural Earth land of the NORMANDY_COAST basemap with OpenStreetMap coastline.

Natural Earth 10m is a 1:10,000,000 coast: it closes the Baie des Veys, the Orne and the Vire
estuaries straight across and puts the Calvados beaches several hundred metres out, on a chart
whose briefings fight over Omaha (8 km) and Utah. This reads the `natural=coastline` ways of the
basemap's land box (the frame grown by 0.6 of its width and height, as scripts/make-basemap.ts clips
it), cut from the Geofabrik extracts with scripts/basemap-osm/pbf-ways.ts, joins them into chains
and builds the land inside the box as scripts/basemap-osm/troad-coast.py does: an island that closes
inside the box is a ring of its own; a coast that runs out of the box is closed along the box edge,
land on the left of the coastline's direction as OpenStreetMap draws it.

Two patches of Natural Earth remain, in the margin only, because the Normandy extracts stop there:
  - the coast of Brittany west of the Couesnon: the extract's coastline ends at Saint-Benoît-des-Ondes
    (about 1.68 W, 48.61 N); from there the Natural Earth coast is followed out of the box;
  - the Channel Islands (Jersey, Guernsey, Sark, Alderney and their rocks), which no Normandy extract
    holds: their Natural Earth rings are kept.
The coast is kept to about 10 m on the landing coast (Quinéville to Dives, BEACH below), 30 m in the
rest of the frame and 200 m in the margin.

  npx tsx scripts/basemap-osm/pbf-ways.ts --box=-2.95,48.452,1.45,50.278 --tag natural=coastline \
    --out scripts/terrain/.cache/NORMANDY_COAST-coast.json tmp/basse-normandie-261120.osm.pbf tmp/haute-normandie-261120.osm.pbf
  python3 scripts/basemap-osm/normandy-coast.py scripts/terrain/.cache/NORMANDY_COAST-coast.json

This is the MODERN coast (2026), not that of 1944; see the comment the script writes into
normandyCoast.ts for what is later. Coastline © OpenStreetMap contributors (ODbL); the theater's
terrain file carries the attribution the map prints. Natural Earth is public domain.
"""
import json, math, re, sys

TS = 'src/components/skins/WWIIPlottingRoom/basemaps/normandyCoast.ts'
NE = 'node_modules/.cache/natural-earth/ne_10m_land.geojson'
W, S, E, N = -2.95, 48.452, 1.45, 50.278  # the land box
FINE = (-1.8, 48.9, 0.3, 49.83)  # the frame and a little more: west, south, east, north
BEACH = (-1.36, 49.24, -0.04, 49.56)  # Quinéville to Dives: the landing coast
TOL_BEACH, TOL_FINE, TOL_FAR = 0.0001, 0.0003, 0.002  # degrees: about 10 m, 30 m and 200 m
MIN_BEACH, MIN_FINE, MIN_FAR = 2e-8, 1.5e-6, 2e-5  # square degrees; drops rocks and islets

# Coast ways later than 1944 that the drawn coast leaves out, by OSM way id, each with its reason.
# A dropped way is replaced by a straight line between its ends (the chain stays closed).
DROP = {
}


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
def signed(r): return sum(r[i][0] * r[(i + 1) % len(r)][1] - r[(i + 1) % len(r)][0] * r[i][1] for i in range(len(r))) / 2
def in_box(p): return W <= p[0] <= E and S <= p[1] <= N
def within(p, b): return b[0] <= p[0] <= b[2] and b[1] <= p[1] <= b[3]
def band(p): return 0 if within(p, BEACH) else 1 if within(p, FINE) else 2
TOLS = (TOL_BEACH, TOL_FINE, TOL_FAR)

def simplify(pts):
    """Douglas-Peucker in runs: finest on the landing coast, coarse in the margin. Ends are kept."""
    out = [pts[0]]; i = 0
    while i < len(pts) - 1:
        b = band(pts[i + 1]); j = i + 1
        while j < len(pts) - 1 and band(pts[j + 1]) == b: j += 1
        out += dp(pts[i:j + 1], TOLS[b])[1:]
        i = j
    return out

def cross(a, b):
    """Where the segment from a to b meets the box edge (one of them is inside)."""
    best = None
    for axis, v in ((0, W), (0, E), (1, S), (1, N)):
        d = b[axis] - a[axis]
        if d == 0: continue
        t = (v - a[axis]) / d
        if not 0 <= t <= 1: continue
        p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; p[axis] = v
        if W - 1e-9 <= p[0] <= E + 1e-9 and S - 1e-9 <= p[1] <= N + 1e-9 and (best is None or t < best[0]): best = (t, tuple(p))
    return best[1]

def along(p):
    """Position round the box edge, anticlockwise from the south-west corner."""
    x, y = p
    if abs(y - S) < 1e-9: return x - W
    if abs(x - E) < 1e-9: return (E - W) + (y - S)
    if abs(y - N) < 1e-9: return (E - W) + (N - S) + (E - x)
    return 2 * (E - W) + (N - S) + (N - y)
CORNERS = [(0.0, (W, S)), (E - W, (E, S)), ((E - W) + (N - S), (E, N)), (2 * (E - W) + (N - S), (W, N))]
PERIMETER = 2 * (E - W) + 2 * (N - S)

def ne_rings():
    """Outer rings of Natural Earth 10m land that reach into the box, each counter-clockwise (land on the left)."""
    out = []
    for f in json.load(open(NE))['features']:
        g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        for poly in polys:
            r = [tuple(p) for p in poly[0][:-1]]
            if not any(in_box(p) for p in r): continue
            if signed(r) < 0: r.reverse()
            out.append(r)
    return out

elements = json.load(open(sys.argv[1]))['elements']
ways = []
for e in elements:
    if e.get('tags', {}).get('natural') != 'coastline': continue
    g = [(n['lon'], n['lat']) for n in e['geometry']]
    if e['id'] in DROP: g = [g[0], g[-1]]
    ways.append(g)
by_start = {}
for w in ways: by_start.setdefault(w[0], []).append(w)
ends = {w[-1] for w in ways}
chains = []; used = set()
for w in [w for w in ways if w[0] not in ends] + ways:
    if id(w) in used: continue
    chain = list(w); used.add(id(w))
    while chain[-1] != chain[0]:
        nxt = next((c for c in by_start.get(chain[-1], []) if id(c) not in used), None)
        if nxt is None: break
        used.add(id(nxt)); chain += nxt[1:]
    chains.append(chain)

NE_RINGS = ne_rings()
def splice_ne(chain):
    """A chain the extract stops inside the box: carry it on along the Natural Earth coast out of the box."""
    end = chain[-1]
    best = None
    # The nearest point on a Natural Earth edge (not merely its nearest vertex, which can be kilometres off).
    for r in NE_RINGS:
        for i, p in enumerate(r):
            q = r[(i + 1) % len(r)]; dx, dy = q[0] - p[0], q[1] - p[1]
            t = max(0, min(1, ((end[0] - p[0]) * dx + (end[1] - p[1]) * dy) / (dx * dx + dy * dy or 1e-18)))
            foot = (p[0] + t * dx, p[1] + t * dy)
            d = (foot[0] - end[0]) ** 2 + (foot[1] - end[1]) ** 2
            if best is None or d < best[0]: best = (d, r, i, foot)
    _, r, i, foot = best
    out = list(chain) + [foot]
    for k in range(1, len(r) + 1):
        p = r[(i + k) % len(r)]; out.append(p)
        if not in_box(p): break
    print(f'  spliced Natural Earth onto the coast ending at {end} ({math.sqrt(best[0]) * 111:.1f} km jump), {len(out) - len(chain)} points', file=sys.stderr)
    return out

islands = []; runs = []
for c in chains:
    closed = c[0] == c[-1]
    if closed and all(in_box(p) for p in c):
        islands.append(c[:-1]); continue
    if closed:
        k = next(i for i, p in enumerate(c) if not in_box(p)); c = c[k:-1] + c[:k + 1]
    else:
        if in_box(c[-1]): c = splice_ne(c)
        if in_box(c[0]) or in_box(c[-1]):
            print(f'! a coastline chain ends inside the box at {c[0] if in_box(c[0]) else c[-1]}: left out', file=sys.stderr); continue
    run = None
    for a, b in zip(c, c[1:]):
        if in_box(b) and not in_box(a): run = [cross(a, b), b]
        elif in_box(b) and run is not None: run.append(b)
        elif run is not None: run.append(cross(b, a)); runs.append(run); run = None

rings = []; left = list(range(len(runs)))
while left:
    first = left.pop(0); ring = list(simplify(runs[first])); cur = first
    while True:
        t = along(runs[cur][-1])
        nxt = min([first] + left, key=lambda i: (along(runs[i][0]) - t) % PERIMETER or PERIMETER)
        gap = (along(runs[nxt][0]) - t) % PERIMETER or PERIMETER
        ring += [c for _, c in sorted(((ct - t) % PERIMETER, c) for ct, c in CORNERS if 0 < (ct - t) % PERIMETER < gap)]
        if nxt == first: break
        left.remove(nxt); ring += simplify(runs[nxt]); cur = nxt
    rings.append(ring)

def inside(p, r):
    x, y = p; c = False
    for i in range(len(r)):
        (x1, y1), (x2, y2) = r[i], r[(i + 1) % len(r)]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c

out = []
for r in rings:
    if abs(signed(r)) > MIN_FAR: out.append(r)
for r in islands:
    centre = (sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r))
    if abs(signed(r)) <= (MIN_BEACH, MIN_FINE, MIN_FAR)[band(centre)]: continue
    far = max(range(len(r)), key=lambda i: (r[i][0] - r[0][0]) ** 2 + (r[i][1] - r[0][1]) ** 2)
    s = simplify(r[:far + 1])[:-1] + simplify(r[far:] + [r[0]])[:-1]
    if len(s) >= 3: out.append(s)
# The Channel Islands: Natural Earth rings wholly inside the box that no OSM ring covers.
kept_ne = 0
for r in NE_RINGS:
    if not all(in_box(p) for p in r) or abs(signed(r)) <= MIN_FAR: continue
    centre = (sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r))
    if any(inside(centre, o) for o in out): continue
    if any(inside(p, r) for o in out for p in o[:1]): continue
    out.append(dp(r + [r[0]], TOL_FAR)[:-1]); kept_ne += 1
out.sort(key=lambda r: -abs(signed(r)))
def rnd(x, y):
    d = 5 if within((x, y), FINE) else 4
    return [round(x, d), round(y, d)]
out = [[rnd(x, y) for x, y in r] for r in out]

src = open(TS).read()
m = re.search(r'land: (\[\n.*?\n  \]),', src, re.S)
before = json.loads(m.group(1))
body = '[\n' + ',\n'.join('    ' + json.dumps(r, separators=(',', ':')) for r in out) + '\n  ]'
src = src[:m.start(1)] + body + src[m.end(1):]
open(TS, 'w').write(src)
area = lambda rs: sum(abs(signed(r)) for r in rs)
print(f'{len(out)} rings ({kept_ne} of them Natural Earth: the Channel Islands; {sum(map(len, out))} points, {area(out):.4f} square degrees of land) for {len(before)} rings before ({area(before):.4f})')
