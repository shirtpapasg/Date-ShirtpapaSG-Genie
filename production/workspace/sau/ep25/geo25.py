"""ep25/geo25.py: writes ep25/geo25.js, EP25's real maps (rule 9), made as ep24/geo24.py (and ep19/geo19.py) make theirs, from the same
Natural Earth data: geo/countries.geojson (1:50m countries), geo/land10.geojson (1:10m land) and Natural Earth's 1:50m admin-1 states and
provinces (downloaded once into /dev/shm/ep25/geo_dl: the root disk is small; if it cannot be downloaded the US map has no state lines).
Read only: nothing outside ep25/ is changed.
  GLOBE every country's rings as longitude/latitude (Douglas-Peucker 0.12 degrees), as ep19/geo19.py, for the turning globe (lib25.js g19Globe).
  SG  Singapore island (1:10m; geo25_sg.py then redraws it from sau/geo_shared/singapore_detailed.json), 3300 px per degree around (103.835 E, 1.345 N), as EP19/EP24: Tengeh Reservoir (1.340 N, 103.672 E, in
      the west), the West Coast, and a playground pin in the heartland (Bishan, 1.351 N, 103.848 E, a generic HDB estate).
  US  the lower 48 states, 38 px per degree around (96.0 W, 37.6 N), x shrunk by cos 37 deg: Washington, DC (NASA headquarters,
      38.883 N, 77.016 W).
  IN  India and its neighbours, 30 px per degree around (84.0 E, 21.5 N), as EP19/EP24: Bengaluru (ISRO headquarters, 12.97 N, 77.59 E).
    python3 ep25/geo25.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep25/geo_dl'
ST = f'{DL}/states50.geojson'
try:
    if not os.path.exists(ST):
        os.makedirs(DL, exist_ok=True)
        urllib.request.urlretrieve('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_1_states_provinces.geojson', ST)
    states = json.load(open(ST))
except Exception as e:
    print('no states file:', e); states = {'features': []}
ctry = json.load(open(f'{G}/countries.geojson')); land = json.load(open(f'{G}/land10.geojson'))
def rings(g): return g['coordinates'] if g['type'] == 'Polygon' else [r for p in g['coordinates'] for r in p] if g['type'] == 'MultiPolygon' else []
def flat(lon0, lat0, K, kx, X0=810, Y0=480): return lambda lon, lat: (X0 + (lon - lon0) * K * kx, Y0 - (lat - lat0) * K)
def pathof(rs, P, box, step=2.0):
    x0, y0, x1, y1 = box; out = []
    for r in rs:
        pts = [P(x, y) for x, y in r]
        if not any(x0 < x < x1 and y0 < y < y1 for x, y in pts): continue
        pts = [(min(max(x, x0), x1), min(max(y, y0), y1)) for x, y in pts]; o = [pts[0]]
        for q in pts[1:]:
            if math.hypot(q[0] - o[-1][0], q[1] - o[-1][1]) >= step: o.append(q)
        if len(o) > 2: out.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in o) + 'Z')
    return ''.join(out)
def dp(pts, eps):   # Douglas-Peucker, as ep19/geo19.py
    if len(pts) < 4: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True; st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop(); (x1, y1), (x2, y2) = pts[a], pts[b]; dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1e-9; best, bi = -1, -1
        for i in range(a + 1, b):
            d = abs(dy * (pts[i][0] - x1) - dx * (pts[i][1] - y1)) / L
            if d > best: best, bi = d, i
        if best > eps: keep[bi] = True; st += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]
def area(r): return abs(sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))) / 2
# the globe (lib25.js g19Globe): every country's rings as longitude/latitude, as ep19/geo19.py
GL = {"w": [], "in": [], "us": []}
for f in ctry['features']:
    nm = f['properties'].get('ADMIN'); key = 'in' if nm == 'India' else 'us' if nm == 'United States of America' else 'w'
    for r in rings(f['geometry']):
        if area(r) < (.02 if key != 'w' else .25) and nm not in ('Singapore',): continue
        m = max(range(len(r)), key=lambda i: (r[i][0] - r[0][0]) ** 2 + (r[i][1] - r[0][1]) ** 2); sm = dp(r[:m + 1], .12) + dp(r[m:], .12)[1:]
        if len(sm) < 4 and nm != 'Singapore': continue
        GL[key].append([round(v, 2) for p in sm for v in p])
BOX = (-400, -300, 2020, 1260); r1 = lambda q: [round(q[0], 1), round(q[1], 1)]
allc = [r for f in ctry['features'] for r in rings(f['geometry'])]
cring = lambda names: [r for f in ctry['features'] if f['properties'].get('ADMIN') in names for r in rings(f['geometry'])]
# Singapore
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35)))
SG = {"land": pathof([r for f in land['features'] for r in rings(f['geometry']) if any(103.3 < x < 104.5 and .9 < y < 1.8 for x, y in r[::5] + [r[0]])], Psg, BOX, 2.5),
      "tengeh": r1(Psg(103.672, 1.340)), "home": r1(Psg(103.848, 1.351)), "k": 3300}
# the USA (lower 48)
kx = math.cos(math.radians(37)); Pus = flat(-96.0, 37.6, 38, kx); USA = 'United States of America'
L48 = [f for f in states['features'] if f['properties'].get('admin') == USA and f['properties'].get('name') not in ('Alaska', 'Hawaii')]
US = {"land": pathof(allc, Pus, BOX, 2.0), "usa": pathof(cring([USA]), Pus, BOX, 2.0),
      "states": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 1.5), "dc": r1(Pus(-77.016, 38.883)), "k": 38}
# India
Pin = flat(84.0, 21.5, 30, 1.0)
IN = {"land": pathof(allc, Pin, BOX, 2.0), "india": pathof(cring(['India']), Pin, BOX, 2.0), "blr": r1(Pin(77.59, 12.97)), "k": 30}
assert SG["land"] and US["usa"] and IN["india"], "a map shape is missing"
out = {"GLOBE": GL, "SG": SG, "US": US, "IN": IN}
open(os.path.join(H, 'geo25.js'), 'w').write('/* ep25/geo25.js: made by ep25/geo25.py from Natural Earth (rule 9: real coastlines and borders, places at their real longitude and latitude). */\nconst GEO25 = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({k: {kk: vv for kk, vv in v.items() if len(str(vv)) < 120} for k, v in out.items() if k != 'GLOBE'}, 'state lines:', len(US['states']) > 0)
# 18 Dec 2026 (checker): India's official outline on the India map and every globe, from Natural Earth's India point of view.
import subprocess, sys
subprocess.run([sys.executable, '-I', os.path.join(H, 'geo25_in.py')], check=True)
# 18 Dec 2026 (checker, round 2): Singapore redrawn from the detailed outline (sau/geo_shared/singapore_detailed.json: URA MP2019 subzones,
# data.gov.sg; the land around it from the OpenStreetMap coastline), Singapore highlighted apart from Johor, its four big islands placed.
subprocess.run([sys.executable, '-I', os.path.join(H, 'geo25_sg.py')], check=True)
