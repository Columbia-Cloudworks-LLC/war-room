"""checktraces.py [key...]: sanity-check the D-Day traces against the theater's own coast.

For every entry of every works/traces/*.json it asks only what a viewer would see if it were wrong:
is the thing on the right side of the coast (beach obstacles and shore lines at or seaward of it,
everything else on land or within a little of the shore), is it inside the theater, and how far the
sheet's fit is out. It reads no image. Run it after any trace or fit changes; the position of each
symbol on its sheet is checked by eye with `npm run -s mapcrop -- <image> --overlay ...`.
"""
import json, glob, re, sys, math, os
ROOT = os.path.dirname(os.path.abspath(__file__)); T = ROOT + '/traces/'
src = open(ROOT + '/../../../src/components/skins/WWIIPlottingRoom/basemaps/normandyCoast.ts').read()
land = src[src.index('land:'):src.index('places:')]
rings = [[(float(a), float(b)) for a, b in re.findall(r'\[(-?[\d.]+), ?(-?[\d.]+)\]', r)] for r in re.findall(r'\[\[.*?\]\]', land, re.S)]
rings = [r for r in rings if len(r) > 2]
KX = 111.2 * math.cos(math.radians(49.4)); KY = 111.2
def inside(lon, lat):
    c = False
    for r in rings:
        for i in range(len(r)):
            (x1, y1), (x2, y2) = r[i], r[i - 1]
            if (y1 > lat) != (y2 > lat) and lon < (x2 - x1) * (lat - y1) / (y2 - y1) + x1: c = not c
    return c
SEGS = [(r[i - 1], r[i]) for r in rings for i in range(len(r)) if -1.5 < r[i][0] < 0.1 and 49.2 < r[i][1] < 49.75]
def coast_m(lon, lat):
    best = 1e9
    for (x1, y1), (x2, y2) in SEGS:
        ax, ay, bx, by, px, py = x1 * KX, y1 * KY, x2 * KX, y2 * KY, lon * KX, lat * KY
        d2 = (bx - ax) ** 2 + (by - ay) ** 2
        t = 0 if d2 == 0 else max(0, min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / d2))
        best = min(best, math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)))
    return best * 1000
def pts(e):
    out = list(e.get('path') or [])
    if e.get('position'): out.append(e['position'])
    for line in e.get('paths') or []: out += line
    return [(p['lon'], p['lat']) for p in out if isinstance(p, dict) and 'lon' in p]
keys = sys.argv[1:]
bad_total = 0
for f in sorted(glob.glob(T + '*.json')):
    name = os.path.basename(f)[:-5]
    if name.endswith('.claims') or name.endswith('.index') or (keys and not any(name.startswith(k) for k in keys)): continue
    d = json.load(open(f)); fit = (d.get('sheet') or {}).get('fit') or {}
    whose = (d.get('sheet') or {}).get('whose', '?')
    n = 0; flags = []
    for e in d.get('lines', []):
        P = pts(e)
        if not P: continue
        n += 1; kind = e.get('kind')
        wet = sum(1 for p in P if not inside(*p)); far = max(coast_m(*p) for p in P if not inside(*p)) if wet else 0
        if any(not (-1.75 < x < 0.25 and 48.95 < y < 49.78) for x, y in P): flags.append(f"{e['id']} ({kind}): outside the theater")
        elif kind == 'OBSTACLES' and e.get('obstacle') not in ('POLES',) and 'radiusKm' not in e:
            dry = [p for p in P if inside(*p) and coast_m(*p) > 60]
            if len(dry) > len(P) / 3: flags.append(f"{e['id']} (beach OBSTACLES): {len(dry)} of {len(P)} points more than 60 m inland")
            if far > 700: flags.append(f"{e['id']} (beach OBSTACLES): {far:.0f} m out to sea")
        elif kind in ('ROUTE', 'INUNDATION', 'HEDGEROW'):
            if wet > len(P) / 2 and far > 150: flags.append(f"{e['id']} ({kind}): mostly in the sea, up to {far:.0f} m out")
        elif wet and far > 80: flags.append(f"{e['id']} ({kind}): {wet} of {len(P)} points in the sea, up to {far:.0f} m from the coast")
    for sh in d.get('shores') or []:
        for w in ('lowWater', 'highWater'):
            P = [(p['lon'], p['lat']) for p in (sh.get(w) or {}).get('path', [])]
            if not P: flags.append(f"shore {sh.get('id')}: no {w}"); continue
            dm = [coast_m(*p) * (-1 if inside(*p) else 1) for p in P]
            mean = sum(dm) / len(dm)
            if w == 'highWater' and abs(mean) > 80: flags.append(f"shore {sh.get('id')} highWater: on average {mean:+.0f} m from today's coast (+ is seaward)")
            if w == 'lowWater' and not (100 < mean < 900): flags.append(f"shore {sh.get('id')} lowWater: on average {mean:+.0f} m from today's coast (+ is seaward)")
    npts = fit.get('points'); rms = fit.get('rmsMetres'); hold = fit.get('holdoutRmsMetres')
    if isinstance(npts, int) and 0 < npts < 8: flags.append(f"fit rests on {npts} control points (the brief asks for 12)")
    print(f"{name}: {n} entries, {whose}, fit {rms} m on {npts} points (hold-out {hold} m): {'OK' if not flags else str(len(flags)) + ' FLAGS'}")
    for x in flags[:12]: print('   ', x)
    if len(flags) > 12: print(f'    ... and {len(flags) - 12} more')
    bad_total += len(flags)
print(f'\n{bad_total} flags')
