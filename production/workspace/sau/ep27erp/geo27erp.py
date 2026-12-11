"""ep27erp/geo27erp.py: writes ep27erp/geo27erp.js, EP27's real maps (rule 9), made as ep24/geo24.py and ep19/geo19.py make theirs, from the
same Natural Earth data: geo/countries.geojson (1:50m countries), geo/land10.geojson (1:10m land), and, downloaded once into
/dev/shm/ep27erp/geo_dl (the root disk is small), Natural Earth's 1:50m admin-1 states and provinces, 1:10m lakes and 1:10m roads.
Read only: nothing outside ep27erp/ is changed.
  SG  Singapore island (1:10m), 3300 px per degree around (103.835 E, 1.345 N), as EP19/EP24: the city centre (Downtown Core, about
      1.284 N, 103.851 E).
  IN  India and its neighbours, 30 px per degree around (84.0 E, 21.5 N), as EP19/EP24.
  US  North America round the lower 48 states, 38 px per degree around (96.0 W, 37.6 N), x shrunk by cos 37 deg: the USA, Canada,
      New York State and Ontario outlined (admin-1); New York City (40.71 N, 74.01 W); Toronto (43.65 N, 79.38 W); the Great Lakes (1:10m lakes).
  NY  Manhattan and its neighbours (1:10m land: Manhattan is its own island ring), 5200 px per degree around (73.965 W, 40.775 N),
      x shrunk by cos 40.8 deg; 60th Street as a line across the island from about (40.7726 N, 73.9917 W) at the Hudson to
      (40.7594 N, 73.9590 W) at the East River (the toll zone is "south of and including 60 Street", MTA).
  CA  Southern Ontario and Lake Ontario's shore (1:10m land and lakes, the Canada-USA border from admin-1), 560 px per degree around
      (79.45 W, 43.62 N), x shrunk by cos 43.6 deg (this window has no sea: it is all land, so the scene fills it with land and draws the lakes on top): Toronto, and Highway 407 ETR's two named ends, "Burlington (QEW)" (about 43.34 N,
      79.83 W) and "Brock Road" (Pickering, about 43.88 N, 79.08 W). NO LINE is drawn between them: Natural Earth's 1:10m roads layer has
      "407" only in three pieces that do not join up between the two named ends (one runs west of Burlington, which the real highway
      does not), so, as the script says, only the two named pins and a label (rule 10: never a made-up line). The check below prints
      the pieces each time.
    python3 ep27erp/geo27erp.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep27erp/geo_dl'
NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
os.makedirs(DL, exist_ok=True)
for f, u in (('states50.geojson', 'ne_50m_admin_1_states_provinces.geojson'), ('lakes10.geojson', 'ne_10m_lakes.geojson')):
    if not os.path.exists(f'{DL}/{f}'): urllib.request.urlretrieve(NE + u, f'{DL}/{f}')
ctry = json.load(open(f'{G}/countries.geojson')); land = json.load(open(f'{G}/land10.geojson'))
states = json.load(open(f'{DL}/states50.geojson')); lakes = json.load(open(f'{DL}/lakes10.geojson'))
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
alll = [r for f in land['features'] for r in rings(f['geometry'])]
cring = lambda names: [r for f in ctry['features'] if f['properties'].get('ADMIN') in names for r in rings(f['geometry'])]
sring = lambda adm, names: [r for f in states['features'] if f['properties']['admin'] == adm and f['properties']['name'] in names for r in rings(f['geometry'])]
lring = lambda names: [r for f in lakes['features'] if f['properties'].get('name') in names for r in rings(f['geometry'])]
GL = ['Lake Superior', 'Lake Michigan', 'Lake Huron', 'Lake Erie', 'Lake Ontario']
# Singapore
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35)))
SG = {"land": pathof([r for r in alll if any(103.3 < x < 104.5 and .9 < y < 1.8 for x, y in r[::5] + [r[0]])], Psg, BOX, 2.5), "city": r1(Psg(103.851, 1.284)), "k": 3300}
# India
Pin = flat(84.0, 21.5, 30, 1.0)
IN = {"land": pathof(allc, Pin, BOX, 2.0), "india": pathof(cring(['India']), Pin, BOX, 2.0), "k": 30}
# North America (the USA and Canada)
kx = math.cos(math.radians(37)); Pus = flat(-96.0, 37.6, 38, kx); USA = 'United States of America'
L48 = [r for f in states['features'] if f['properties']['admin'] == USA and f['properties']['name'] not in ('Alaska', 'Hawaii') for r in rings(f['geometry'])]
US = {"land": pathof(allc, Pus, BOX, 2.0), "usa": pathof(L48, Pus, BOX, 2.0), "states": pathof(L48, Pus, BOX, 1.5),
      "canada": pathof(cring(['Canada']), Pus, BOX, 2.0), "ny": pathof(sring(USA, ['New York']), Pus, BOX, 1.0),
      "ontario": pathof(sring('Canada', ['Ontario']), Pus, BOX, 1.0), "lakes": pathof(lring(GL), Pus, BOX, 1.5),
      "nyc": r1(Pus(-74.006, 40.713)), "toronto": r1(Pus(-79.383, 43.653)), "k": 38}
# Manhattan
Pny = flat(-73.965, 40.775, 5200, math.cos(math.radians(40.8)))
NYB = (-1400, -900, 3000, 2000)
NY = {"land": pathof([r for r in alll if any(-74.4 < x < -73.5 and 40.4 < y < 41.2 for x, y in r)], Pny, NYB, 3.0),
      "manhattan": pathof([r for r in alll if len(r) < 60 and all(-74.03 < x < -73.9 and 40.69 < y < 40.89 for x, y in r)], Pny, NYB, 1.0),
      "st60": [r1(Pny(-73.9917, 40.7726)), r1(Pny(-73.9590, 40.7594))], "k": 5200}
assert NY["manhattan"].count("M") == 1, "Manhattan is one island ring"
# Southern Ontario
Pca = flat(-79.45, 43.62, 560, math.cos(math.radians(43.6)))
CA = {"lakes": pathof(lring(['Lake Ontario', 'Lake Erie', 'Lake Simcoe', 'Lake Huron']), Pca, BOX, 1.5),
      "border": pathof(sring('Canada', ['Ontario']), Pca, BOX, 1.5),
      "toronto": r1(Pca(-79.383, 43.653)), "burl": r1(Pca(-79.83, 43.34)), "brock": r1(Pca(-79.08, 43.88)), "k": 560}
assert US["ny"] and US["ontario"] and US["lakes"] and CA["lakes"] and SG["land"] and IN["india"], "a map shape is missing"
# the check for a 407 line (rule 10): does Natural Earth's roads layer have one piece from Burlington (QEW) to Brock Road?
RD = f'{DL}/roads10.geojson'
if os.path.exists(RD):
    rd = json.load(open(RD)); P407 = [f for f in rd['features'] if f['properties'].get('sov_a3') == 'CAN' and f['properties'].get('name') == '407']
    ends = lambda c: (c[0], c[-1])
    near = lambda p, q: math.hypot((p[0] - q[0]) * .72, p[1] - q[1]) < .05
    one = [f for f in P407 if f['geometry']['type'] == 'LineString' and (lambda a, b: (near(a, (-79.83, 43.34)) and near(b, (-79.08, 43.88))) or (near(b, (-79.83, 43.34)) and near(a, (-79.08, 43.88))))(*ends(f['geometry']['coordinates']))]
    print('Natural Earth 10m roads, "407":', [(f['properties']['type'], [round(v, 3) for v in f['geometry']['coordinates'][0]], [round(v, 3) for v in f['geometry']['coordinates'][-1]]) for f in P407],
          '-> one piece between the named ends:', bool(one))
    CA["line407"] = bool(one)
else: CA["line407"] = False
out = {"SG": SG, "IN": IN, "US": US, "NY": NY, "CA": CA}
open(os.path.join(H, 'geo27erp.js'), 'w').write('/* ep27erp/geo27erp.js: made by ep27erp/geo27erp.py from Natural Earth (rule 9: real coastlines and borders, places at their real longitude and latitude). */\nconst GEO27 = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({k: {kk: vv for kk, vv in v.items() if len(str(vv)) < 120} for k, v in out.items()})
