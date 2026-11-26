"""Traced lines for verdun_west_bank_1916__german, read from research/verdun_1916__common/works/traces/.
Used by spec.py and replay_build.py. A path is copied as traced and only thinned (no point is moved)."""
import json, math
T = 'research/verdun_1916__common/works/traces/'
SHEETS = {'sk15': 'weltkrieg10-skizze15-west-6-30mar', 'sk16': 'weltkrieg10-skizze16-west-april',
          'sk07': 'weltkrieg10-skizze07-ost-26feb', 'sk08': 'weltkrieg10-skizze08-ost-25feb-10mar'}
_files = {}


def _sheet(key):
    if key not in _files:
        _files[key] = json.load(open(T + SHEETS[key] + '.json'))
    return _files[key]


def traced_from(key):
    return _sheet(key)['sheet']['tracedFrom']


def _line(lid):
    return next(l for l in _sheet(lid.split('_')[0])['lines'] if l['id'] == lid)


def dist_m(a, b):
    return math.hypot((a['lat'] - b['lat']) * 111000, (a['lon'] - b['lon']) * 72600)


def thin(pts, step=150):
    out = [pts[0]]
    for p in pts[1:-1]:
        if dist_m(out[-1], p) >= step:
            out.append(p)
    out.append(pts[-1])
    return out


def path(lid, step=150, reverse=False):
    pts = [dict(lat=round(p['lat'], 5), lon=round(p['lon'], 5)) for p in _line(lid)['path']]
    if reverse:
        pts.reverse()
    return thin(pts, step)


def pos(lid):
    l = _line(lid)
    p = l.get('position') or l['path'][0]
    return dict(lat=round(p['lat'], 5), lon=round(p['lon'], 5))


def first(lid):
    p = _line(lid)['path'][0]
    return dict(lat=round(p['lat'], 5), lon=round(p['lon'], 5))


def german_first_line():
    """Skizze 15's hatched German starting line: the stretch dated 20 March (west of the sheet's divider) and the stretch
    dated 6 March (east of it) are one continuous printed line."""
    a = path('sk15_german_start_20mar'); b = path('sk15_german_start_6mar')
    return a + (b[1:] if dist_m(a[-1], b[0]) < 30 else b)


def along(pts, t):
    """The point of the path at fraction t of its length (interpolated between two traced points: for a force's front only)."""
    seg = [dist_m(a, b) for a, b in zip(pts, pts[1:])]
    d = t * sum(seg)
    for (a, b), s in zip(zip(pts, pts[1:]), seg):
        if d <= s:
            f = d / s if s else 0
            return dict(lat=round(a['lat'] + (b['lat'] - a['lat']) * f, 5), lon=round(a['lon'] + (b['lon'] - a['lon']) * f, 5))
        d -= s
    return pts[-1]


def nearest_fraction(pts, p):
    """Fraction along the path of its traced point nearest to p."""
    seg = [0.0]
    for a, b in zip(pts, pts[1:]):
        seg.append(seg[-1] + dist_m(a, b))
    i = min(range(len(pts)), key=lambda k: dist_m(pts[k], p))
    return seg[i] / seg[-1]
