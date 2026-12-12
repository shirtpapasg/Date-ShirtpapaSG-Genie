"""ep23/geo23.py: writes ep23/geo23.js, EP23's real maps (rule 9), as ep22/geo22.py (copied, not imported; nothing in ep22/ is changed),
from Natural Earth: geo/land10.geojson (1:10m land: coastlines only, NO borders), geo/countries.geojson (1:50m countries, for the USA's
outline only), and three files downloaded once into /dev/shm/ep23/geo_dl (the root disk is small): the 1:50m admin-1 states (Minnesota),
the 1:50m geography regions (the HIMALAYAS and KARAKORAM ranges, for relief shading) and the 1:10m lakes (Minnesota's big lakes).
  IN    South Asia, 30 px per degree around (80.0 E, 24.0 N): LAND ONLY, no country borders anywhere on the map (rule 4: Kashmir is
        disputed; SCRIPT.md 8.6), the Himalaya and Karakoram ranges shaded, a pin on Dal Lake, Srinagar (34.11 N, 74.87 E).
  INK   the same land and ranges closer, 150 px per degree around (76.0 E, 33.0 N): the Kashmir valley and Dal Lake.
  US    the lower 48 states (1:50m, each state's outline), 38 px per degree of latitude around (96.0 W, 37.6 N), x shrunk by cos 37 deg:
        Minnesota (its own outline, to fill), its centre (46.0 N, 94.5 W), its big lakes (1:10m, inside the state).
  SG    Singapore island (1:10m coastline), 3300 px per degree around (103.835 E, 1.345 N): MacRitchie Reservoir (1.342 N, 103.823 E) and
        Paya Lebar (1.357 N, 103.904 E, the MSS station with Singapore's lowest reading, 19.0 C on 14 Feb 1989).
    python3 ep23/geo23.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep23/geo_dl'
NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
F = {k: f'{DL}/{k}.geojson' for k in ('ne_50m_admin_1_states_provinces', 'ne_50m_geography_regions_polys', 'ne_10m_lakes')}
for k, f in F.items():
    if not os.path.exists(f): os.makedirs(DL, exist_ok=True); urllib.request.urlretrieve(NE + k + '.geojson', f)
land = json.load(open(f'{G}/land10.geojson')); ctry = json.load(open(f'{G}/countries.geojson'))
states = json.load(open(F['ne_50m_admin_1_states_provinces'])); regs = json.load(open(F['ne_50m_geography_regions_polys'])); lakes = json.load(open(F['ne_10m_lakes']))
def rings(g): return g['coordinates'] if g['type'] == 'Polygon' else [r for p in g['coordinates'] for r in p] if g['type'] == 'MultiPolygon' else []
def flat(lon0, lat0, K, kx, X0=810, Y0=480):
    return lambda lon, lat: (X0 + (lon - lon0) * K * kx, Y0 - (lat - lat0) * K)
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
BOX = (-400, -300, 2020, 1260)
r1 = lambda q: [round(q[0], 1), round(q[1], 1)]
allland = [r for f in land['features'] for r in rings(f['geometry'])]
rng = lambda names: [r for f in regs['features'] if (f['properties'].get('name') or f['properties'].get('NAME') or '') in names for r in rings(f['geometry'])]
RANGES = rng(('HIMALAYAS', 'KARAKORAM RA.'))
# ---- South Asia: land only (no borders), the ranges shaded
Pin = flat(80.0, 24.0, 30, 1.0)
IN = {"land": pathof(allland, Pin, BOX, 2.0), "hills": pathof(RANGES, Pin, BOX, 2.0), "dal": r1(Pin(74.87, 34.11)), "himal": r1(Pin(84.0, 28.6)),
      "india": r1(Pin(78.5, 21.5)), "k": 30}
Pk = flat(76.0, 33.0, 150, math.cos(math.radians(33.5)))
INK = {"land": pathof(allland, Pk, BOX, 2.0), "hills": pathof(RANGES, Pk, BOX, 2.0), "dal": r1(Pk(74.87, 34.11)), "k": 150}
# ---- the USA: states, Minnesota and its big lakes
kx = math.cos(math.radians(37)); Pus = flat(-96.0, 37.6, 38, kx)
US_STATES = [f for f in states['features'] if f['properties']['admin'] == 'United States of America' and f['properties']['name'] not in ('Alaska', 'Hawaii')]
MN = [f for f in US_STATES if f['properties']['name'] == 'Minnesota']
allc = [r for f in ctry['features'] for r in rings(f['geometry'])]
def inside(lon, lat, rs):
    c = False
    for r in rs:
        for i in range(len(r)):
            (x1, y1), (x2, y2) = r[i - 1], r[i]
            if (y1 > lat) != (y2 > lat) and lon < (x2 - x1) * (lat - y1) / (y2 - y1 + 1e-12) + x1: c = not c
    return c
mnr = [r for f in MN for r in rings(f['geometry'])]
mnl = [r for f in lakes['features'] for r in rings(f['geometry']) if inside(sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r), mnr)]
US = {"land": pathof(allc, Pus, BOX, 2.0), "states": pathof([r for f in US_STATES for r in rings(f['geometry'])], Pus, BOX, 1.5),
      "mn": pathof(mnr, Pus, BOX, 1.0), "mnLakes": pathof(mnl, Pus, BOX, 0.8), "mnc": r1(Pus(-94.5, 46.0)), "k": 38, "kx": round(kx, 4)}
# ---- Singapore
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35)))
SG = {"land": pathof([r for r in allland if any(103.3 < x < 104.5 and .9 < y < 1.8 for x, y in r[::5] + [r[0]])], Psg, BOX, 2.5),
      "mac": r1(Psg(103.823, 1.342)), "pl": r1(Psg(103.904, 1.357)), "k": 3300}
js = ("/* ep23/geo23.js: made by ep23/geo23.py from Natural Earth (rule 9: real coastlines, places at their real longitude and latitude; "
      "rule 4: the South Asia maps draw land only, no borders). */\nconst GEO23 = " + json.dumps({"IN": IN, "INK": INK, "US": US, "SG": SG}, separators=(',', ':')) + ";\n")
open(f'{H}/geo23.js', 'w').write(js)
print('geo23.js', len(js) // 1024, 'KB; MN lakes', len(mnl), {k: v for k, v in IN.items() if len(str(v)) < 30}, INK['dal'], US['mnc'], SG['mac'], SG['pl'])
