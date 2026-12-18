"""ep24/geo24.py: writes ep24/geo24.js, EP24's real maps (rule 9), made as ep19/geo19.py makes its maps, from the same Natural Earth data:
geo/countries.geojson (1:50m countries), geo/land10.geojson (1:10m land) and Natural Earth's 1:50m admin-1 states and provinces
(downloaded once into /dev/shm/ep24/geo_dl: the root disk is small). Read only: nothing outside ep24/ is changed.
  SG  Singapore island (1:10m), 3300 px per degree around (103.835 E, 1.345 N), as EP19/EP20. 18 Dec 2026: then redrawn by
      ep24/geo24_sg.py from sau/geo_shared/singapore_detailed.json (URA MP2019 subzones, data.gov.sg; OpenStreetMap coastline).
  US  the lower 48 states, 38 px per degree around (96.0 W, 37.6 N), x shrunk by cos 37 deg: Idaho's outline and the EBR-II site
      (Idaho National Laboratory, about 43.6 N, 112.7 W); the six states that signed DOE's 2026 MOUs (Utah, Tennessee, Oklahoma,
      Louisiana, Idaho, West Virginia).
  FR  France and its neighbours, 70 px per degree around (2.4 E, 46.6 N), x shrunk by cos 46.6 deg: La Hague (49.68 N, 1.88 W).
  IN  India and its neighbours, 30 px per degree around (84.0 E, 21.5 N), as EP19: Tamil Nadu's outline and Kalpakkam (12.56 N, 80.17 E).
      18 Dec 2026: India and its neighbours are then redrawn by ep24/geo24_in.py from Natural Earth's India point-of-view countries
      (India's official outline: all of Jammu and Kashmir and Ladakh, Aksai Chin included), as Indian viewers expect.
    python3 ep24/geo24.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep24/geo_dl'
ST = f'{DL}/states50.geojson'
if not os.path.exists(ST):
    os.makedirs(DL, exist_ok=True)
    urllib.request.urlretrieve('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_1_states_provinces.geojson', ST)
ctry = json.load(open(f'{G}/countries.geojson')); land = json.load(open(f'{G}/land10.geojson')); states = json.load(open(ST))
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
def area(r): return abs(sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))) / 2
def centroid(rs):
    r = max(rs, key=area); a = 0; cx = cy = 0
    for i in range(len(r)):
        x0, y0 = r[i - 1]; x1, y1 = r[i]; c = x0 * y1 - x1 * y0; a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
    return cx / (3 * a), cy / (3 * a)
BOX = (-400, -300, 2020, 1260); r1 = lambda q: [round(q[0], 1), round(q[1], 1)]
allc = [r for f in ctry['features'] for r in rings(f['geometry'])]
cring = lambda names: [r for f in ctry['features'] if f['properties'].get('ADMIN') in names for r in rings(f['geometry'])]
sring = lambda adm, names: [r for f in states['features'] if f['properties']['admin'] == adm and f['properties']['name'] in names for r in rings(f['geometry'])]
# Singapore
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35)))
SG = {"land": pathof([r for f in land['features'] for r in rings(f['geometry']) if any(103.3 < x < 104.5 and .9 < y < 1.8 for x, y in r[::5] + [r[0]])], Psg, BOX, 2.5), "k": 3300}
# the USA
kx = math.cos(math.radians(37)); Pus = flat(-96.0, 37.6, 38, kx); USA = 'United States of America'
L48 = [f for f in states['features'] if f['properties']['admin'] == USA and f['properties']['name'] not in ('Alaska', 'Hawaii')]
MOU = ['Utah', 'Tennessee', 'Oklahoma', 'Louisiana', 'Idaho', 'West Virginia']
US = {"land": pathof(allc, Pus, BOX, 2.0), "usa": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 2.0),
      "states": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 1.5), "idaho": pathof(sring(USA, ['Idaho']), Pus, BOX, 1.0),
      "mou": pathof(sring(USA, MOU), Pus, BOX, 1.0), "mouLab": [r1(Pus(*centroid(sring(USA, [n])))) for n in MOU], "mouNames": MOU,
      "ebr": r1(Pus(-112.7, 43.6)), "k": 38}
# France
kf = math.cos(math.radians(46.6)); Pfr = flat(2.4, 46.6, 70, kf)
FR = {"land": pathof(allc, Pfr, BOX, 2.0), "france": pathof([r for r in cring(['France']) if any(-6 < x < 10 and 41 < y < 52 for x, y in r)], Pfr, BOX, 2.0),
      "hague": r1(Pfr(-1.88, 49.68)), "paris": r1(Pfr(2.35, 48.86)), "k": 70}
# India
Pin = flat(84.0, 21.5, 30, 1.0)
IN = {"land": pathof(allc, Pin, BOX, 2.0), "india": pathof(cring(['India']), Pin, BOX, 2.0), "tn": pathof(sring('India', ['Tamil Nadu']), Pin, BOX, 1.0),
      "kalpakkam": r1(Pin(80.17, 12.56)), "tnLab": r1(Pin(*centroid(sring('India', ['Tamil Nadu'])))), "k": 30}
assert US["idaho"] and US["mou"].count("M") >= 6 and FR["france"] and IN["tn"], "a map shape is missing"
out = {"SG": SG, "US": US, "FR": FR, "IN": IN}
open(os.path.join(H, 'geo24.js'), 'w').write('/* ep24/geo24.js: made by ep24/geo24.py from Natural Earth (rule 9: real coastlines and borders, places at their real longitude and latitude). */\nconst GEO24 = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({k: {kk: vv for kk, vv in v.items() if len(str(vv)) < 120} for k, v in out.items()})
import runpy; runpy.run_path(os.path.join(H, 'geo24_in.py'))   # India's official outline (18 Dec 2026)
runpy.run_path(os.path.join(H, 'geo24_sg.py'))   # Singapore's detailed outline, from sau/geo_shared (18 Dec 2026)
