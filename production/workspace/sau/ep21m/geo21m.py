"""ep21m/geo21m.py: writes ep21m/geo21m.js, EP21's real maps (rule 9), made as ep24/geo24.py makes its maps, from Natural Earth data:
geo/countries.geojson (1:50m countries) and Natural Earth's 1:50m admin-1 states and provinces; Singapore's detailed outline (with Pulau
Tekong and Marina Reservoir) from the URA-based outline at github.com/yinshanyang/singapore (maps/0-country.geojson). Downloads go into
/dev/shm/ep21m/geo_dl (the root disk is small). Read only: nothing outside ep21m/ is changed.
  EA  East Asia: central China, the South China Sea, Singapore, 20 px per degree around (110 E, 19 N), x shrunk by cos 19 deg; the Equator.
  SG  Singapore (whole island and Pulau Tekong), 3000 px per degree around (103.83 E, 1.355 N).
  SGZ the route (central Singapore), 15000 px per degree around (103.868 E, 1.311 N): Bidadari (Alkaff Lake) -> Pelton Canal -> Kallang River
      -> Kallang Basin -> Marina Reservoir -> Marina Barrage. The waterways are drawn from points along their real courses (PUB's Alkaff Lake
      factsheet names the route; positions read from the URA map and street maps, about 100 m good); Marina Reservoir is the outline's own lake.
  IN  India and its neighbours, 30 px per degree around (84.0 E, 21.5 N), as EP24: Tamil Nadu's outline, Chennai (13.08 N, 80.27 E).
  USW the eastern Pacific and the western USA, 24 px per degree around (133 W, 32 N), x shrunk by cos 32 deg: Hawaii, California, Arizona,
      the Sierra Nevada's crest line (about 40.3 N 121.5 W to 35.6 N 118.3 W).
    python3 ep21m/geo21m.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep21m/geo_dl'; os.makedirs(DL, exist_ok=True)
ST, SGF = f'{DL}/states50.geojson', f'{DL}/country.geojson'
if not os.path.exists(ST): urllib.request.urlretrieve('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_1_states_provinces.geojson', ST)
if not os.path.exists(SGF): urllib.request.urlretrieve('https://raw.githubusercontent.com/yinshanyang/singapore/master/maps/0-country.geojson', SGF)
ctry = json.load(open(f'{G}/countries.geojson')); states = json.load(open(ST)); sgo = json.load(open(SGF))['features'][0]['geometry']
def rings(g): return g['coordinates'] if g['type'] == 'Polygon' else [r for p in g['coordinates'] for r in p] if g['type'] == 'MultiPolygon' else []
def flat(lon0, lat0, K, kx, X0=810, Y0=480): return lambda lon, lat: (X0 + (lon - lon0) * K * kx, Y0 - (lat - lat0) * K)
def pathof(rs, P, box, step=2.0, close=True):
    x0, y0, x1, y1 = box; out = []
    for r in rs:
        pts = [P(x, y) for x, y in r]
        if not any(x0 < x < x1 and y0 < y < y1 for x, y in pts): continue
        pts = [(min(max(x, x0), x1), min(max(y, y0), y1)) for x, y in pts]; o = [pts[0]]
        for q in pts[1:]:
            if math.hypot(q[0] - o[-1][0], q[1] - o[-1][1]) >= step: o.append(q)
        if len(o) > (2 if close else 1): out.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in o) + ('Z' if close else ''))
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
# ---- East Asia: the surge's road (MSS: cold air from central China over the South China Sea towards the Equator)
Pea = flat(110.0, 19.0, 20, math.cos(math.radians(19)))
EA = {"land": pathof(allc, Pea, BOX, 2.0), "china": pathof(cring(['China']), Pea, BOX, 2.0),
      "sg": r1(Pea(103.85, 1.30)), "china_c": r1(Pea(109.0, 31.0)), "scs": r1(Pea(114.0, 13.0)), "eqY": round(Pea(110, 0)[1], 1),
      "surge": [r1(Pea(x, y)) for x, y in ((112.0, 30.0), (114.5, 24.5), (114.0, 17.0), (110.0, 9.5), (105.5, 3.2))], "k": 20}
# ---- Singapore (the URA-based outline: the coast, Pulau Tekong, Marina Reservoir as the outline's own lake)
sg_all = rings(sgo); sg_outer = [p[0] for p in sgo['coordinates']]; sg_holes = [r for p in sgo['coordinates'] for r in p[1:] if len(r) > 300]
Psg = flat(103.83, 1.355, 3000, math.cos(math.radians(1.35)))
TEK = [p[0] for p in sgo['coordinates'] if min(x for x, _ in p[0]) > 104.0]
SG = {"land": pathof(sg_outer, Psg, BOX, 2.0), "lakes": pathof(sg_holes, Psg, BOX, 2.0), "tekong": pathof(TEK, Psg, BOX, 2.0),
      "tekongPt": r1(Psg(104.045, 1.405)), "changi": r1(Psg(103.99, 1.36)), "bidadari": r1(Psg(103.8727, 1.3405)), "barrage": r1(Psg(103.8711, 1.2806)), "k": 3000}
# ---- the route, zoomed in (points along the real courses)
ROUTE = {"pelton": [(103.8727, 1.3405), (103.8752, 1.3372), (103.8745, 1.3330), (103.8722, 1.3290), (103.8690, 1.3248), (103.8662, 1.3212)],
         "kallang": [(103.8620, 1.3300), (103.8632, 1.3255), (103.8662, 1.3212), (103.8688, 1.3165), (103.8702, 1.3110), (103.8715, 1.3055), (103.8705, 1.3010),
                     (103.8680, 1.2975), (103.8660, 1.2935)],
         "lake": (103.8735, 1.3398), "marina": (103.8640, 1.2880), "barrage": (103.8711, 1.2806), "basin": (103.8700, 1.3030)}
Pz = flat(103.868, 1.311, 15000, math.cos(math.radians(1.31)))
BZ = (-700, -500, 2300, 1500)
SGZ = {"land": pathof(sg_outer, Pz, BZ, 3.0), "lakes": pathof(sg_holes, Pz, BZ, 3.0),
       "pelton": [r1(Pz(*q)) for q in ROUTE["pelton"]], "kallang": [r1(Pz(*q)) for q in ROUTE["kallang"]],
       "lake": r1(Pz(*ROUTE["lake"])), "marina": r1(Pz(*ROUTE["marina"])), "barrage": r1(Pz(*ROUTE["barrage"])), "basin": r1(Pz(*ROUTE["basin"])), "k": 15000}
# ---- India
Pin = flat(84.0, 21.5, 30, 1.0)
IN = {"land": pathof(allc, Pin, BOX, 2.0), "india": pathof(cring(['India']), Pin, BOX, 2.0), "tn": pathof(sring('India', ['Tamil Nadu']), Pin, BOX, 1.0),
      "chennai": r1(Pin(80.27, 13.08)), "tnLab": r1(Pin(*centroid(sring('India', ['Tamil Nadu'])))), "bay": r1(Pin(88.5, 14.5)), "k": 30}
# ---- the eastern Pacific and the western USA
kx = math.cos(math.radians(32)); Pus = flat(-133.0, 32.0, 24, kx); USA = 'United States of America'
L48 = [f for f in states['features'] if f['properties']['admin'] == USA and f['properties']['name'] not in ('Alaska', 'Hawaii')]
USW = {"land": pathof(allc, Pus, BOX, 2.0), "usa": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 2.0),
       "states": pathof([r for f in L48 for r in rings(f['geometry'])], Pus, BOX, 1.5), "hawaii": pathof(sring(USA, ['Hawaii']), Pus, BOX, 1.0),
       "ca": pathof(sring(USA, ['California']), Pus, BOX, 1.0), "az": pathof(sring(USA, ['Arizona']), Pus, BOX, 1.0),
       "caLab": r1(Pus(-119.6, 37.0)), "azLab": r1(Pus(*centroid(sring(USA, ['Arizona'])))), "hi": r1(Pus(-156.5, 20.3)),
       "ar": [r1(Pus(x, y)) for x, y in ((-160.0, 17.0), (-151.0, 22.5), (-140.0, 29.5), (-130.0, 34.5), (-122.5, 38.2))],
       "sierra": [r1(Pus(x, y)) for x, y in ((-121.5, 40.3), (-120.4, 39.0), (-119.4, 37.8), (-118.6, 36.6), (-118.3, 35.6))], "k": 24}
# Arizona alone (the summer-monsoon inset), 70 px per degree
Paz = flat(-111.7, 34.2, 70, math.cos(math.radians(34)))
AZ = {"land": pathof(allc, Paz, BOX, 2.0), "states": pathof([r for f in L48 for r in rings(f['geometry'])], Paz, BOX, 1.5), "az": pathof(sring(USA, ['Arizona']), Paz, BOX, 1.0),
      "phx": r1(Paz(-112.07, 33.45)), "k": 70}
assert EA["china"] and SG["land"] and SG["tekong"] and SG["lakes"] and SGZ["land"] and IN["tn"] and USW["ca"] and USW["az"] and USW["hawaii"], "a map shape is missing"
out = {"EA": EA, "SG": SG, "SGZ": SGZ, "IN": IN, "USW": USW, "AZ": AZ}
open(os.path.join(H, 'geo21m.js'), 'w').write('/* ep21m/geo21m.js: made by ep21m/geo21m.py from Natural Earth and the URA-based Singapore outline (rule 9: real coastlines and borders, places at their real longitude and latitude). */\nconst GEO21 = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({k: {kk: vv for kk, vv in v.items() if len(str(vv)) < 160} for k, v in out.items()}); print(os.path.getsize(os.path.join(H, 'geo21m.js')) // 1024, 'KB')
