"""Kromayer's reconstruction read off Schlachten-Atlas Roem. Abt. Blatt 6 (pixels of the 4166x3450 archive.org scan)
and placed on modern coordinates. Fit: affine from kromayer-blatt6.json (npm run georeference), then shifted by the mean
residual of the four control points near the field (Cannae, Paulustimolo, Boccuto, Basso), so that the field sits right
against the modern ground; local RMS about 200 m. Prints JSON of features."""
import json, math
LON = [0.00007587272119, -0.000004069900668, 16.00251349]
LAT = [4.81191505e-7, -0.00005742419648, 41.37160052]
KX = 111320 * math.cos(math.radians(41.30)); KY = 110950
SHIFT_E, SHIFT_N = 172, 87   # metres, mean local residual (fit minus OSM)
def ll(x, y):
    lon = LON[0]*x + LON[1]*y + LON[2] - SHIFT_E/KX
    lat = LAT[0]*x + LAT[1]*y + LAT[2] - SHIFT_N/KY
    return dict(lat=round(lat, 5), lon=round(lon, 5))
PX = {
  'roman_large_camp': [(2155,555),(2328,665),(2250,780),(2088,670)],
  'roman_small_camp': [(2535,885),(2665,930),(2615,1010),(2500,985)],
  'hannibal_camp_2': [(1810,885),(1938,1035),(1825,1128),(1718,975)],
  'hannibal_camp_1': [(1955,1285),(2065,1460),(1955,1535),(1840,1355)],
  'roman_crossing': [(2295,725),(2400,830),(2485,905)],
  'roman_cavalry': [(2388,1035),(2565,1100)],
  'roman_infantry': [(2577,1102),(2874,1223)],
  'allied_cavalry': [(2878,1232),(3055,1292)],
  'punic_heavy_cavalry': [(2304,1224),(2488,1287)],
  'punic_infantry_crescent': [(2490,1290),(2526,1302),(2615,1287),(2748,1391),(2805,1422)],
  'punic_light_cavalry': [(2805,1422),(2980,1489)],
  'madonna_del_petto': [(2586,955)],
  'rione_del_carcere': [(2385,1035)],
  'case_vecchie': [(3058,1295)],
}
out = {k: [ll(*p) for p in v] for k, v in PX.items()}
def centre(pts): return dict(lat=round(sum(p['lat'] for p in pts)/len(pts),5), lon=round(sum(p['lon'] for p in pts)/len(pts),5))
for k in ('roman_large_camp','roman_small_camp','hannibal_camp_1','hannibal_camp_2'): out[k+'_centre'] = centre(out[k])
print(json.dumps(out, indent=1))
