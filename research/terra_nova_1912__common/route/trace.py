"""Builds track-chart-trace.json from the pixel readings below.

  python3 trace.py

Every pixel was read by eye off the delivered scan
(public/exhibits/terra_nova_1912/track-chart-main-southern-journey-1913.jpg, 2357 x 3277) with
`npm run -s mapcrop`, at 2.4 to 5 times enlargement. OUT and BACK are the chart's own lines: a
point at every mark the chart prints beside the line (the line runs straight between marks, so
straight interpolation between them is the chart's line) and at each bend. The marks are the chart's
labels as printed: on this sheet the outward marks are dates (Nov, Dec, Jan) and so are the return
marks (Jan to Mar), not camp numbers. Pixels go to lon/lat with the same affine fit on the polar
stereographic plane that `npm run georeference -- track-chart-georef.json` prints for the exhibit,
so the trace lies on the scan as the skin lays it.

Also writes track-chart-overlay.json (the lines and marks in pixels) for
`npm run -s mapcrop -- <scan> --overlay route/track-chart-overlay.json --out <png>`.
"""
import json, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
R = 6371.0

# (label as printed, x, y, note). Order: from Hut Point south to the Pole.
OUT = [
    ("C. Armitage (start of the line)", 1062, 378, "the line leaves the coast at Cape Armitage, Hut Point peninsula"),
    ("Nov. 1st Corner Camp", 1156, 410, "depot ring"),
    ("2", 1160, 438, ""), ("3", 1163, 472, ""), ("4", 1167, 518, ""), ("5", 1172, 567, ""),
    ("6 Bluff Depot", 1176, 610, "depot ring"),
    ("7", 1180, 652, ""), ("8", 1183, 692, ""),
    ("One Ton Depot", 1185, 716, "depot ring"),
    ("9", 1185, 740, ""), ("10", 1186, 780, ""), ("11", 1186, 822, ""), ("12", 1186, 857, ""),
    ("13", 1186, 897, ""), ("14", 1186, 930, ""),
    ("15 Mt Hooper", 1187, 948, "depot ring; the label Mt Hooper stands to its right"),
    ("21", 1189, 962, "the next outward mark after 15 is 21"),
    ("22", 1197, 1005, ""), ("23", 1202, 1048, ""), ("24", 1211, 1095, ""), ("25", 1220, 1148, ""),
    ("Mid Barrier Depot", 1225, 1178, "depot ring"),
    ("26", 1232, 1197, ""), ("27", 1237, 1241, ""), ("28", 1237, 1290, ""), ("29", 1227, 1338, ""),
    ("30", 1225, 1385, ""),
    ("Dec. 1st S. Barrier Depot", 1224, 1432, "depot ring"),
    ("2", 1226, 1478, ""), ("3", 1227, 1520, ""), ("4", 1234, 1561, ""), ("9", 1239, 1585, "the next outward mark after 4 is 9"),
    ("10 Lower Glacier Depot", 1240, 1600, "depot ring"),
    ("11", 1240, 1618, "Meares & dog teams ret.d is lettered beside 11 and 12"), ("12", 1238, 1638, ""), ("13", 1237, 1655, ""),
    ("14", 1235, 1680, ""), ("15", 1232, 1705, ""), ("16", 1228, 1748, ""),
    ("17 Mid Glacier Depot", 1210, 1793, "depot ring"),
    ("18", 1186, 1826, ""), ("19", 1141, 1856, ""), ("20", 1102, 1915, ""),
    ("21", 1078, 1951, "the Upper Glacier Depot ring is drawn just west of the line here; Atkinson's party ret.d lettered beside it"),
    ("22", 1057, 1977, ""), ("(bend)", 1033, 2000, "no label"), ("23", 1022, 2012, ""), ("24", 1024, 2063, ""), ("25", 1030, 2112, ""),
    ("26", 1057, 2150, ""), ("27", 1067, 2200, ""), ("28", 1078, 2258, ""), ("29", 1090, 2290, ""),
    ("30", 1114, 2320, ""),
    ("31 Three Degree Depot", 1117, 2357, "depot ring"),
    ("Jan. 1st 1912", 1122, 2390, ""), ("2", 1108, 2432, ""),
    ("Lt Evans party ret.d", 1108, 2460, "lettered on the line between 2 and 3"),
    ("3", 1110, 2478, ""), ("4", 1114, 2528, ""), ("5", 1120, 2580, ""), ("6", 1128, 2605, ""),
    ("7", 1133, 2633, ""), ("9", 1138, 2650, "printed just south of 7; no 8 is printed"),
    ("1½ Degree Depot", 1139, 2667, "depot ring"),
    ("10", 1143, 2685, "a second ring"),
    ("11", 1152, 2726, "a small square on the line"),
    ("12", 1158, 2763, ""), ("13", 1166, 2808, ""),
    ("Last Depot", 1168, 2826, "depot ring, between the marks 13 and 14"),
    ("14", 1176, 2860, ""), ("15", 1180, 2884, ""), ("16", 1185, 2922, ""), ("17", 1196, 2980, ""),
    ("Jan. 18th 1912 South Pole", 1203, 3010, "the Pole mark"),
]

OFFLINE = [
    ("Upper Glacier Depot", 1067, 1942, "depot ring drawn just west of the outward line at the mark 21"),
]

BACK = [
    ("Jan. 18th 1912 South Pole", 1203, 3010, "the return line leaves the Pole"),
    ("Jan. 18th", 1192, 2980, "lettered left of the line beside the outward 17"),
    ("19", 1180, 2915, ""), ("20", 1171, 2865, ""), ("21", 1164, 2840, ""), ("22", 1159, 2793, ""),
    ("23", 1150, 2742, ""), ("24", 1139, 2700, ""), ("25", 1133, 2655, ""), ("26", 1122, 2595, ""),
    ("27", 1114, 2555, ""), ("28", 1106, 2490, ""), ("29", 1104, 2430, ""), ("30", 1113, 2370, ""),
    ("31", 1107, 2335, "two marks lettered 31 are printed, at y 2318 and 2335"),
    ("31", 1105, 2318, ""),
    ("Feb. 1st", 1082, 2280, ""), ("2", 1066, 2222, ""), ("3", 1055, 2172, "printed 3 with the dotted line through it"),
    ("4", 1027, 2112, ""), ("(bend)", 1021, 2065, "no label"), ("5", 1016, 2040, ""), ("(bend)", 1020, 2012, "no label"), ("6", 1035, 1995, ""),
    ("7", 1072, 1952, "beside the Upper Glacier Depot"),
    ("8", 1085, 1930, "the camp under Mount Buckley, 8 Feb in the journal"),
    ("(bend)", 1099, 1912, "no label"), ("(bend)", 1137, 1854, "no label"), ("(bend)", 1182, 1824, "no label"),
    ("13", 1206, 1793, "beside the Mid Glacier Depot"),
    ("(bend)", 1222, 1740, "no label"), ("15", 1228, 1700, ""), ("16", 1233, 1650, ""), ("17", 1230, 1628, ""),
    ("Evans", 1232, 1612, "a cross on the line, lettered Evans"),
    ("18", 1236, 1597, "beside the Lower Glacier Depot"),
    ("19", 1232, 1567, ""), ("20", 1228, 1555, ""), ("21", 1224, 1520, ""), ("22", 1222, 1495, ""),
    ("23", 1222, 1460, ""),
    ("24", 1223, 1432, "beside the S. Barrier Depot"),
    ("24", 1224, 1408, "a second 24, just north of the depot"),
    ("25", 1222, 1372, ""), ("26", 1223, 1334, ""), ("27", 1229, 1290, ""), ("28", 1229, 1229, ""),
    ("29", 1227, 1200, ""),
    ("Mar. 1st", 1225, 1178, "beside the Mid Barrier Depot"),
    ("2", 1215, 1143, ""), ("3", 1207, 1112, ""), ("4", 1204, 1097, ""),
    ("4", 1200, 1068, "a second 4 is printed here (no 5 to 8)"),
    ("(bend)", 1195, 1010, "no label"), ("(bend)", 1186, 962, "no label"),
    ("Mar. 9th", 1184, 948, "beside the Mt Hooper depot"),
    ("Oates", 1179, 800, "a cross on the line, lettered Oates"),
    ("Tent", 1180, 738, "a cross where the return line ends, lettered Tent"),
]


def load_fit():
    c = json.load(open(os.path.join(HERE, 'track-chart-georef.json')))
    import subprocess
    g = json.loads(subprocess.check_output(['npm', 'run', '-s', 'georeference', '--', 'research/terra_nova_1912__common/route/track-chart-georef.json', '--json'],
                                           cwd=os.path.join(HERE, '../../..')))
    return c, g


def to_lonlat(g, x, y):
    p = g['polar']
    X = p['x'][0] * x + p['x'][1] * y + p['x'][2]
    Y = p['y'][0] * x + p['y'][1] * y + p['y'][2]
    r = math.hypot(X, Y)
    lat = math.degrees(2 * math.atan(r / (2 * R))) - 90
    lon = (p['up'] + math.degrees(math.atan2(X, Y))) % 360
    return round(lon, 4), round(lat, 4)


def km(g, a, b):
    p = g['polar']
    f = lambda x, y: (p['x'][0] * x + p['x'][1] * y + p['x'][2], p['y'][0] * x + p['y'][1] * y + p['y'][2])
    (ax, ay), (bx, by) = f(*a), f(*b)
    return math.hypot(ax - bx, ay - by)


def densify(g, pts, glacier):
    """Straight between the chart's own points, with a point at least every 15 km (every 8 km
    on the Beardmore Glacier, y 1580 to 1990)."""
    out = [pts[0]]
    for a, b in zip(pts, pts[1:]):
        step = 8 if glacier(a) or glacier(b) else 15
        n = max(1, math.ceil(km(g, a, b) / step))
        for i in range(1, n + 1):
            out.append((a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n))
    return out


def main():
    c, g = load_fit()
    glacier = lambda p: 1580 <= p[1] <= 1990
    line = lambda ms: [(m[1], m[2]) for m in ms if True]
    # the return line, north-bound: keep the given order but drop the duplicate 31 out of sequence
    back_pts = [(m[1], m[2]) for m in BACK]
    out_d = densify(g, line(OUT), glacier)
    back_d = densify(g, back_pts, glacier)
    marks = []
    for side, ms in (("out", OUT), ("out", OFFLINE), ("return", BACK)):
        for label, x, y, note in ms:
            if label == "(bend)":
                continue
            lon, lat = to_lonlat(g, x, y)
            m = {"label": label, "side": side, "lon": lon, "lat": lat, "px": [x, y]}
            if note:
                m["note"] = note
            marks.append(m)
    misfit = g['rmsMetres'] / 1000
    trace = {
        "sheet": "British Antarctic Expedition 1910-13. Track Chart of Main Southern Journey (Scott's Last Expedition, vol. 1, London: Smith, Elder & Co., 1913)",
        "scan": "Internet Archive ScottquotslasteIScot, leaf 0945 (2357 x 3277), delivered as public/exhibits/terra_nova_1912/track-chart-main-southern-journey-1913.jpg",
        "georeference": {k: g[k] for k in ('lon', 'lat', 'controlPoints', 'rmsMetres', 'polar')},
        "misfitKm": round(misfit, 1),
        "lonConvention": "east longitude 0 to 360",
        "outward": [list(to_lonlat(g, x, y)) for x, y in out_d],
        "return": [list(to_lonlat(g, x, y)) for x, y in back_d],
        "marks": marks,
    }
    json.dump(trace, open(os.path.join(HERE, 'track-chart-trace.json'), 'w'), indent=1)
    overlay = {"lines": [
        {"id": "out", "px": [list(p) for p in line(OUT)], "color": "#e0157a"},
        {"id": "return", "px": [list(p) for p in back_pts], "color": "#1565e0"},
    ] + [{"id": f"{m['side'][0]}:{m['label'][:12]}", "px": [[m['px'][0] - 3, m['px'][1]], [m['px'][0] + 3, m['px'][1]]], "color": "#e0157a" if m['side'] == 'out' else "#1565e0"} for m in marks]}
    json.dump(overlay, open(os.path.join(HERE, 'track-chart-overlay.json'), 'w'), indent=1)
    print(f"outward {len(trace['outward'])} points, return {len(trace['return'])} points, {len(marks)} marks, misfit {misfit:.1f} km RMS")


if __name__ == '__main__':
    main()
