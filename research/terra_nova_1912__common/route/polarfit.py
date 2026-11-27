"""Affine fit of a polar sheet's pixels to a plane about the South Pole, and its inverse.

  python3 polarfit.py <control.json> [equidistant|stereographic]

The control file is the one `npm run georeference` reads (points with x, y, lon, lat, holdout).
`equidistant` (the default here) puts a point at R * colatitude from the Pole, as a chart whose
parallels are evenly spaced draws it; `stereographic` is the plane the georeference script and the
theater use. Prints each point's misfit in km for the chosen plane. Imported by trace.py for the
inverse (pixel to lon/lat).
"""
import json, math, sys

R = 6371.0

def plane(lon, lat, up, kind):
    col = math.radians(90 + lat)
    r = R * col if kind == 'equidistant' else 2 * R * math.tan(col / 2)
    a = math.radians(lon - up)
    return r * math.sin(a), r * math.cos(a)

def unplane(X, Y, up, kind):
    r = math.hypot(X, Y)
    col = r / R if kind == 'equidistant' else 2 * math.atan(r / (2 * R))
    lat = math.degrees(col) - 90
    lon = (up + math.degrees(math.atan2(X, Y))) % 360
    return lon, lat

def lstsq3(rows, vals):
    # normal equations for v = a*x + b*y + c
    import itertools
    S = [[0.0] * 3 for _ in range(3)]; t = [0.0] * 3
    for (x, y), v in zip(rows, vals):
        f = (x, y, 1.0)
        for i in range(3):
            t[i] += f[i] * v
            for j in range(3):
                S[i][j] += f[i] * f[j]
    # Gaussian elimination
    M = [S[i] + [t[i]] for i in range(3)]
    for i in range(3):
        p = max(range(i, 3), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]
        for k in range(3):
            if k != i:
                f = M[k][i] / M[i][i]
                M[k] = [a - f * b for a, b in zip(M[k], M[i])]
    return [M[i][3] / M[i][i] for i in range(3)]

def fit(ctrl, kind='equidistant'):
    up = ctrl['polar']['up']
    pts = [p for p in ctrl['points'] if not p.get('dropped') and not p.get('holdout')]
    rows = [(p['x'], p['y']) for p in pts]
    P = [plane(p['lon'], p['lat'], up, kind) for p in pts]
    ax = lstsq3(rows, [q[0] for q in P]); ay = lstsq3(rows, [q[1] for q in P])
    def to_lonlat(x, y):
        return unplane(ax[0] * x + ax[1] * y + ax[2], ay[0] * x + ay[1] * y + ay[2], up, kind)
    def misfit(p):
        X, Y = plane(p['lon'], p['lat'], up, kind)
        return math.hypot(ax[0] * p['x'] + ax[1] * p['y'] + ax[2] - X, ay[0] * p['x'] + ay[1] * p['y'] + ay[2] - Y)
    return to_lonlat, misfit, (ax, ay)

if __name__ == '__main__':
    ctrl = json.load(open(sys.argv[1])); kind = sys.argv[2] if len(sys.argv) > 2 else 'equidistant'
    _, misfit, _ = fit(ctrl, kind)
    for grp, sel in (('fit', lambda p: not p.get('holdout')), ('hold-out', lambda p: p.get('holdout'))):
        ps = [p for p in ctrl['points'] if sel(p) and not p.get('dropped')]
        if not ps: continue
        for p in ps: print(f"  {grp:8} {p['name']:24} {misfit(p):6.2f} km")
        print(f"  {grp} RMS {math.sqrt(sum(misfit(p)**2 for p in ps)/len(ps)):.2f} km ({kind})")


def solve(A, b):
    n = len(b); M = [list(A[i]) + [b[i]] for i in range(n)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]
        for k in range(n):
            if k != i:
                f = M[k][i] / M[i][i]
                M[k] = [a - f * c for a, c in zip(M[k], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]


def fit_quadratic(ctrl, kind='equidistant', exclude=()):
    """Second-order polynomial from pixels to the plane: absorbs a gentle warp of the scan and the
    chart's own drawing, at the price of fitting its points more closely than it deserves; judge it
    by the hold-out points."""
    up = ctrl['polar']['up']
    pts = [p for p in ctrl['points'] if not p.get('dropped') and not p.get('holdout') and p['name'] not in exclude]
    s = 1000.0
    feats = lambda x, y: [1, x / s, y / s, (x / s) ** 2, (x / s) * (y / s), (y / s) ** 2]
    def ls(vals):
        F = [feats(p['x'], p['y']) for p in pts]
        A = [[sum(f[i] * f[j] for f in F) for j in range(6)] for i in range(6)]
        b = [sum(f[i] * v for f, v in zip(F, vals)) for i in range(6)]
        return solve(A, b)
    P = [plane(p['lon'], p['lat'], up, kind) for p in pts]
    cx = ls([q[0] for q in P]); cy = ls([q[1] for q in P])
    def fwd(x, y):
        f = feats(x, y); return sum(a * b for a, b in zip(cx, f)), sum(a * b for a, b in zip(cy, f))
    def to_lonlat(x, y):
        return unplane(*fwd(x, y), up, kind)
    def misfit(p):
        X, Y = plane(p['lon'], p['lat'], up, kind); u, v = fwd(p['x'], p['y']); return math.hypot(u - X, v - Y)
    return to_lonlat, misfit
