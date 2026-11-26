"""Writes research/verdun_reliefs_1916__french/works_paths.json: the traced paths this briefing draws, copied
from research/verdun_1916__common/works/traces/ and thinned to a point every 150 m or so (points are dropped,
never moved). spec.py and replay_build.py read the JSON. Run from the repo root after a trace file changes:
  python3 -I research/verdun_reliefs_1916__french/works_paths.py
"""
import json, math
T = 'research/verdun_1916__common/works/traces/'
SK16 = 'weltkrieg10-skizze16-west-april'; SK11 = 'weltkrieg10-skizze11-ost-16apr-27may'
WANT = {
    SK16: ['sk16_german_start_4apr', 'sk16_german_reached_9_11apr_west', 'sk16_german_reached_9_11apr_east',
           'sk16_french_01', 'sk16_french_34', 'sk16_french_51', 'sk16_french_72', 'sk16_french_66'],
    SK11: ['sk11_french_front_thiaumont_caillette_vaux', 'sk11_french_front_fort_vaux',
           'sk11_german_start_16apr_douaumont_caillette', 'sk11_german_start_16apr_vaux_woevre'],
}
def dist(a, b): return math.hypot((a['lat'] - b['lat']) * 111.2, (a['lon'] - b['lon']) * 72.6)
def thin(p, step=0.15):
    out = [p[0]]
    for q in p[1:-1]:
        if dist(out[-1], q) >= step: out.append(q)
    out.append(p[-1])
    return [dict(lat=round(q['lat'], 5), lon=round(q['lon'], 5)) for q in out]
res = {}
for sheet, ids in WANT.items():
    d = json.load(open(T + sheet + '.json'))
    by = {l['id']: l for l in d['lines']}
    for i in ids:
        l = by[i]
        res[i] = dict(tracedFrom=d['sheet']['tracedFrom'], means=l['means'], date=l.get('date'), path=thin(l['path']))
# The east-bank French front from the Caillette wood eastwards only (the briefing's claims name the wood, not Thiaumont farm).
full = res['sk11_french_front_thiaumont_caillette_vaux']
k = next(i for i, q in enumerate(full['path']) if q['lon'] >= 5.438)
res['sk11_french_front_caillette_vaux_part'] = dict(tracedFrom=full['tracedFrom'], means=full['means'] + ' (the part east of longitude 5.438, from the Caillette wood)', date=full['date'], path=full['path'][k:])
json.dump(res, open('research/verdun_reliefs_1916__french/works_paths.json', 'w'), indent=1, ensure_ascii=False)
for k, v in res.items(): print(k, len(v['path']), v['path'][0], v['path'][-1])
