"""Traced paths for the field works of verdun_right_bank_1916__french (works pass 2a).

Used by spec.py and make_replay.py. A path is copied from
research/verdun_1916__common/works/traces/<sheet>.json by trace id, thinned so that points are at
least 150 m apart (first and last kept; no point is moved). Run from the repo root.
"""
import json, math
_T = 'research/verdun_1916__common/works/traces/'
_SHEETS = {'sk01': 'weltkrieg10-skizze01-ost-21feb', 'sk04': 'weltkrieg10-skizze04-ost-23feb', 'sk06': 'weltkrieg10-skizze06-ost-25feb',
           'sk07': 'weltkrieg10-skizze07-ost-26feb', 'sk08': 'weltkrieg10-skizze08-ost-25feb-10mar'}
_cache = {}
def _sheet(key):
    if key not in _cache:
        d = json.load(open(_T + _SHEETS[key] + '.json', encoding='utf8'))
        _cache[key] = (d['sheet']['tracedFrom'], {l['id']: l for l in d['lines']})
    return _cache[key]
def km(a, b):
    return math.hypot((b['lon'] - a['lon']) * 111.32 * math.cos(math.radians(a['lat'])), (b['lat'] - a['lat']) * 110.57)
def traced(trace_id, step=0.15):
    """(path, tracedFrom) of a traced line."""
    src, lines = _sheet(trace_id[:4]); p = lines[trace_id]['path']
    out = [p[0]]
    for q in p[1:-1]:
        if km(out[-1], q) >= step and km(q, p[-1]) >= step * 0.5: out.append(q)
    out.append(p[-1])
    return [dict(lat=q['lat'], lon=q['lon']) for q in out], src
def position(trace_id):
    src, lines = _sheet(trace_id[:4]); q = lines[trace_id]['position']
    return dict(lat=q['lat'], lon=q['lon']), src
def work(trace_id, kind='TRENCH', state=None):
    """Keyword arguments for a WORKS feature or a replay work drawn along a traced line."""
    path, src = traced(trace_id)
    w = dict(kind=kind, basis='SURVEYED', tracedFrom=src)
    if state: w['state'] = state
    return w, path
