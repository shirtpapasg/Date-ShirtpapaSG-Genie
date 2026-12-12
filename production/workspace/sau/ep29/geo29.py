"""ep29/geo29.py: writes ep29/geo29.js, EP29's real maps (rule 9), made as ep21m/geo21m.py makes its maps: Natural Earth (geo/countries.geojson,
1:50m countries; Natural Earth's 1:50m admin-1 states) and Singapore's detailed URA-based outline (github.com/yinshanyang/singapore,
maps/0-country.geojson: the coast, and Marina Bay / Marina Reservoir as the outline's own lake). Downloads go into /dev/shm/ep29/geo_dl (the
root disk is small). Read only: nothing outside ep29/ is changed.
  SG  Singapore (the whole island), 3000 px per degree around (103.83 E, 1.355 N): Marina Bay at its real place.
  (Marina Bay itself is shown with a pin at its real place on this outline: the URA-based outline fills the inner bay in, and no
  finer open shoreline could be fetched from the cloud, so no close-up bay map is drawn; the bay views in the scenes are pictures, not maps.)
  IN  India and its neighbours, 30 px per degree around (84.0 E, 21.5 N), as EP24 (no city pin needed).
  US  the lower 48 states, 38 px per degree around (96.0 W, 37.6 N), x shrunk by cos 37 deg, as EP24: Philadelphia (39.95 N, 75.17 W) and
      Pennsylvania's outline for 1777.
    python3 ep29/geo29.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep29/geo_dl'; os.makedirs(DL, exist_ok=True)
ST, SGF = f'{DL}/states50.geojson', f'{DL}/country.geojson'
if not os.path.exists(ST): urllib.request.urlretrieve('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_1_states_provinces.geojson', ST)
if not os.path.exists(SGF): urllib.request.urlretrieve('https://raw.githubusercontent.com/yinshanyang/singapore/master/maps/0-country.geojson', SGF)
ctry = json.load(open(f'{G}/countries.geojson')); states = json.load(open(ST)); sgo = json.load(open(SGF))['features'][0]['geometry']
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
# ---- Singapore (the URA-based outline)
sg_outer = [p[0] for p in sgo['coordinates']]; sg_holes = [r for p in sgo['coordinates'] for r in p[1:] if len(r) > 300]
Psg = flat(103.83, 1.355, 3000, math.cos(math.radians(1.35)))
SG = {"land": pathof(sg_outer, Psg, BOX, 2.0), "lakes": pathof(sg_holes, Psg, BOX, 2.0), "mb": r1(Psg(103.8575, 1.2865)), "k": 3000}
# ---- India
Pin = flat(84.0, 21.5, 30, 1.0)
IN = {"land": pathof(allc, Pin, BOX, 2.0), "india": pathof(cring(['India']), Pin, BOX, 2.0), "k": 30}
# ---- the USA (lower 48), Philadelphia
kx = math.cos(math.radians(37)); Pus = flat(-96.0, 37.6, 38, kx); USA = 'United States of America'
L48 = [f for f in states['features'] if f['properties']['admin'] == USA and f['properties']['name'] not in ('Alaska', 'Hawaii')]
US = {"land": pathof(allc, Pus, BOX, 2.0), "usa": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 2.0),
      "states": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 1.5), "pa": pathof(sring(USA, ['Pennsylvania']), Pus, BOX, 1.0),
      "phila": r1(Pus(-75.17, 39.95)), "k": 38}
assert SG["land"] and SG["lakes"] and IN["india"] and US["pa"], "a map shape is missing"
out = {"SG": SG, "IN": IN, "US": US}
open(os.path.join(H, 'geo29.js'), 'w').write('/* ep29/geo29.js: made by ep29/geo29.py from Natural Earth and the URA-based Singapore outline (rule 9: real coastlines and borders, places at their real longitude and latitude). */\nconst GEO29 = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({k: {kk: vv for kk, vv in v.items() if len(str(vv)) < 160} for k, v in out.items()}); print(os.path.getsize(os.path.join(H, 'geo29.js')) // 1024, 'KB')
