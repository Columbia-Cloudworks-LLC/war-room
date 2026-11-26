#!/usr/bin/env python3
"""Replace the Natural Earth land of the TROAD basemap with OpenStreetMap coastline.

Natural Earth 10m is a 1:10,000,000 coast: at the mouth of the Hellespont it cuts the bay east of
Kumkale straight across, leaves out Morto Bay and Beşik Bay and draws Tenedos as a lozenge, up to
a kilometre out, on a chart whose briefings land on those beaches. This reads an Overpass export
of `way[natural=coastline]` for the basemap's land box (see QUERY: the frame grown by 0.6 of its
width and height, as scripts/make-basemap.ts clips it), joins the ways into chains, and builds
the land inside the box: an island that closes inside the box is a ring of its own; a coast that
runs out of the box (Asia, the Gallipoli peninsula, Imbros or Lesbos where the box cuts them) is
closed along the box edge, land on the left of the coastline's direction as OpenStreetMap draws it.
The coast is kept to about 30 m inside the frame and 200 m in the margin.

Unlike scripts/basemap-osm/guadalcanal-coast.py it replaces every ring, the mainland too, so run
`npm run make:basemap` first only to make the file (and save `places` before regenerating).

  python3 scripts/basemap-osm/troad-coast.py <overpass.json>

This is the MODERN coast, like Natural Earth's: the plain north of Hisarlik was a bay in the
Bronze Age (see the comment in troad.ts). Coastline © OpenStreetMap contributors (ODbL); the
theater's terrain file carries the attribution the map prints.
"""
import json, math, re, sys

QUERY = '[out:json][timeout:120];way[natural=coastline](39.21,25.062,40.53,27.768);out tags geom;'
TS = 'src/components/skins/WWIIPlottingRoom/basemaps/troad.ts'
W, S, E, N = 25.062, 39.21, 27.768, 40.53  # the land box
FINE = (25.75, 39.52, 27.08, 40.22)  # the frame and a little more: west, south, east, north
TOL_FINE, TOL_FAR = 0.0003, 0.002  # degrees: about 30 m and 200 m
MIN_FINE, MIN_FAR = 1.5e-6, 2e-5  # square degrees; drops rocks and islets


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
def in_fine(p): return FINE[0] <= p[0] <= FINE[2] and FINE[1] <= p[1] <= FINE[3]

def simplify(pts):
    """Douglas-Peucker in runs: fine inside the frame, coarse in the margin. Ends are kept."""
    out = [pts[0]]; i = 0
    while i < len(pts) - 1:
        fine = in_fine(pts[i + 1]); j = i + 1
        while j < len(pts) - 1 and in_fine(pts[j + 1]) == fine: j += 1
        out += dp(pts[i:j + 1], TOL_FINE if fine else TOL_FAR)[1:]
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

ways = [[(n['lon'], n['lat']) for n in e['geometry']] for e in json.load(open(sys.argv[1]))['elements'] if e.get('tags', {}).get('natural') == 'coastline']
by_start = {}
for w in ways: by_start.setdefault(w[0], []).append(w)
ends = {w[-1] for w in ways}
chains = []; used = set()
# open chains from their heads first, then what is left are closed loops
for w in [w for w in ways if w[0] not in ends] + ways:
    if id(w) in used: continue
    chain = list(w); used.add(id(w))
    while chain[-1] != chain[0]:
        nxt = next((c for c in by_start.get(chain[-1], []) if id(c) not in used), None)
        if nxt is None: break
        used.add(id(nxt)); chain += nxt[1:]
    chains.append(chain)

islands = []; runs = []
for c in chains:
    closed = c[0] == c[-1]
    if closed and all(in_box(p) for p in c):
        islands.append(c[:-1]); continue
    if closed:  # an island the box cuts: start it outside the box and treat it as an open coast
        k = next(i for i, p in enumerate(c) if not in_box(p)); c = c[k:-1] + c[:k + 1]
    elif in_box(c[0]) or in_box(c[-1]):
        print(f'! a coastline chain ends inside the box at {c[0] if in_box(c[0]) else c[-1]}: left out', file=sys.stderr); continue
    run = None
    for a, b in zip(c, c[1:]):
        if in_box(b) and not in_box(a): run = [cross(a, b), b]
        elif in_box(b) and run is not None: run.append(b)
        elif run is not None: run.append(cross(b, a)); runs.append(run); run = None

# join the runs along the box edge: from where one leaves, anticlockwise to where the next enters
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

out = []
for r in rings:
    if abs(signed(r)) > MIN_FAR: out.append(r)
for r in islands:
    centre = (sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r))
    if abs(signed(r)) <= (MIN_FINE if in_fine(centre) else MIN_FAR): continue
    far = max(range(len(r)), key=lambda i: (r[i][0] - r[0][0]) ** 2 + (r[i][1] - r[0][1]) ** 2)
    s = simplify(r[:far + 1])[:-1] + simplify(r[far:] + [r[0]])[:-1]
    if len(s) >= 3: out.append(s)
out.sort(key=lambda r: -abs(signed(r)))
out = [[[round(x, 5 if in_fine((x, y)) else 4), round(y, 5 if in_fine((x, y)) else 4)] for x, y in r] for r in out]

src = open(TS).read()
m = re.search(r'land: (\[\n.*?\n  \]),', src, re.S)
before = json.loads(m.group(1))
body = '[\n' + ',\n'.join('    ' + json.dumps(r) for r in out) + '\n  ]'
src = src[:m.start(1)] + body + src[m.end(1):]
open(TS, 'w').write(src)
area = lambda rs: sum(abs(signed(r)) for r in rs)
print(f'{len(out)} OSM rings ({sum(map(len, out))} points, {area(out):.4f} square degrees of land) for {len(before)} rings before ({area(before):.4f})')
