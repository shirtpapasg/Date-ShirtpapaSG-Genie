"""ep26/geo26.py: writes ep26/geo26.js, EP26's real maps (rule 9), made as ep19/geo19.py and ep24/geo24.py make theirs, from the same Natural
Earth data: geo/countries.geojson (1:50m countries), geo/land10.geojson (1:10m land, for the Florida Keys) and Natural Earth's 1:50m admin-1
states (downloaded once into /dev/shm/ep26/geo_dl: the root disk is small). Read only: nothing outside ep26/ is changed.
  US  the lower 48 states, 38 px per degree around (96.0 W, 37.6 N), x shrunk by cos 37 deg: Florida's outline and Marathon, in the
      Florida Keys (24.71 N, 81.09 W; FKMCD's 2025 Wolbachia release sites).
  FL  Florida and the Keys close up (1:10m land), 125 px per degree around (82.6 W, 26.9 N), x shrunk by cos 27 deg: Marathon.
  IN  India and its neighbours, 30 px per degree around (82.0 E, 22.0 N), as EP19/EP24 (no pin: the advice is national).
    python3 ep26/geo26.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep26/geo_dl'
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
BOX = (-400, -300, 2020, 1260); r1 = lambda q: [round(q[0], 1), round(q[1], 1)]
allc = [r for f in ctry['features'] for r in rings(f['geometry'])]
cring = lambda names: [r for f in ctry['features'] if f['properties'].get('ADMIN') in names for r in rings(f['geometry'])]
sring = lambda adm, names: [r for f in states['features'] if f['properties']['admin'] == adm and f['properties']['name'] in names for r in rings(f['geometry'])]
USA = 'United States of America'; MAR = (-81.09, 24.71)
# the USA
Pus = flat(-96.0, 37.6, 38, math.cos(math.radians(37)))
L48 = [f for f in states['features'] if f['properties']['admin'] == USA and f['properties']['name'] not in ('Alaska', 'Hawaii')]
US = {"land": pathof(allc, Pus, BOX, 2.0), "usa": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 2.0),
      "states": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 1.5), "fl": pathof(sring(USA, ['Florida']), Pus, BOX, 1.0),
      "marathon": r1(Pus(*MAR)), "k": 38}
# Florida and the Keys close up (1:10m land: the Keys are small islands)
Pfl = flat(-82.6, 26.9, 125, math.cos(math.radians(27)))
l10 = [r for f in land['features'] for r in rings(f['geometry']) if any(-92 < x < -74 and 22 < y < 33 for x, y in r[::4] + [r[0]])]
FL = {"land": pathof(l10, Pfl, BOX, 1.5), "fl": pathof(sring(USA, ['Florida']), Pfl, BOX, 1.5), "marathon": r1(Pfl(*MAR)), "k": 125,
      "keys": [r1(Pfl(x, y)) for x, y in ((-80.4, 25.1), (-81.78, 24.56))]}
# India
Pin = flat(82.0, 22.0, 30, 1.0)
IN = {"land": pathof(allc, Pin, BOX, 2.0), "india": pathof(cring(['India']), Pin, BOX, 2.0), "k": 30, "centre": r1(Pin(79.0, 22.5))}
assert US["fl"] and FL["land"] and IN["india"], "a map shape is missing"
out = {"US": US, "FL": FL, "IN": IN}
open(os.path.join(H, 'geo26.js'), 'w').write('/* ep26/geo26.js: made by ep26/geo26.py from Natural Earth (rule 9: real coastlines and borders, places at their real longitude and latitude). */\nconst GEO26 = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({k: {kk: vv for kk, vv in v.items() if len(str(vv)) < 120} for k, v in out.items()})
