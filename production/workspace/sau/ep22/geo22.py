"""ep22/geo22.py: writes ep22/geo22.js, EP22's real maps (rule 9), as ep19/geo19.py (copied, not imported; nothing in ep19/ is changed),
from the same Natural Earth data: geo/countries.geojson (1:50m countries), geo/land10.geojson (1:10m land) and the 1:50m admin-1 states
(ne_50m_admin_1_states_provinces.geojson, downloaded once into /dev/shm/ep22/geo_dl: the root disk is small).
  GLOBE  every country's rings as longitude/latitude (lib22.js g19Globe): the Earth the grain of dust falls towards (Asia facing us).
  SG     Singapore island (GADM 4.1 outline; its neighbours from the 1:10m land), 3300 px per degree around (103.835 E, 1.345 N), whole-screen scene units (X0 810, Y0 480):
         East Coast Park (1.302 N, 103.930 E), Changi Beach Park (1.390 N, 103.992 E), the island's west tip at Tuas (1.300 N, 103.615 E)
         and its east tip at Changi (1.360 N, 104.035 E): the main island is about 49 km east to west (SingStat).
  IN     India and its neighbours (1:50m), 30 px per degree around (84.0 E, 21.5 N): Hanle, Ladakh (the Indian Astronomical Observatory,
         32.78 N, 78.96 E), New Delhi (28.61 N, 77.21 E), Mumbai (19.08 N, 72.88 E).
  US     the lower 48 states (1:50m, each state's outline), 38 px per degree of latitude around (96.0 W, 37.6 N), x shrunk by cos 37 deg.
    python3 ep22/geo22.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep22/geo_dl'
ST = f'{DL}/states50.geojson'
if not os.path.exists(ST):
    os.makedirs(DL, exist_ok=True)
    urllib.request.urlretrieve('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_1_states_provinces.geojson', ST)
ctry = json.load(open(f'{G}/countries.geojson')); land = json.load(open(f'{G}/land10.geojson')); states = json.load(open(ST))
def rings(g): return g['coordinates'] if g['type'] == 'Polygon' else [r for p in g['coordinates'] for r in p] if g['type'] == 'MultiPolygon' else []
def dp(pts, eps):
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

# ---- the globe: lon/lat rings
GL = {"w": [], "in": [], "us": []}
for f in ctry['features']:
    nm = f['properties'].get('ADMIN'); key = 'in' if nm == 'India' else 'us' if nm == 'United States of America' else 'w'
    for r in rings(f['geometry']):
        if area(r) < (.02 if key != 'w' else .25) and nm not in ('Singapore',): continue
        m = max(range(len(r)), key=lambda i: (r[i][0] - r[0][0]) ** 2 + (r[i][1] - r[0][1]) ** 2); s = dp(r[:m + 1], .12) + dp(r[m:], .12)[1:]   # a closed ring: split at its far point
        if len(s) < 4 and nm != 'Singapore': continue
        GL[key].append([round(v, 2) for p in s for v in p])
# ---- flat maps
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
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35)))
# Singapore itself from GADM 4.1 (gadm41_SGP_0.json, downloaded once into /dev/shm/ep22/geo_dl/gadm): Natural Earth's 1:10m land has the
# older coastline without the reclaimed land at Tuas and Changi; GADM's main island runs 103.609 E to 104.035 E, Tuas to Changi, as today.
GZ = f'{DL}/gadm/sgp.zip'
if not os.path.exists(GZ):
    os.makedirs(os.path.dirname(GZ), exist_ok=True); urllib.request.urlretrieve('https://geodata.ucdavis.edu/gadm/gadm4.1/json/gadm41_SGP_0.json.zip', GZ)
import zipfile; _z = zipfile.ZipFile(GZ); SGP = [r for f in json.loads(_z.read(_z.namelist()[0]))['features'] for r in rings(f['geometry'])]
def _sgring(r): cx = sum(x for x, y in r) / len(r); cy = sum(y for x, y in r) / len(r); return 103.55 < cx < 104.12 and 1.2 < cy < 1.48
SG = {"land": pathof([r for f in land['features'] for r in rings(f['geometry']) if any(103.3 < x < 104.5 and .9 < y < 1.8 for x, y in r[::5] + [r[0]]) and not _sgring(r)] + SGP, Psg, BOX, 2.5),
      "ecp": r1(Psg(103.930, 1.302)), "changi": r1(Psg(103.992, 1.390)), "tuas": r1(Psg(103.615, 1.300)), "east": r1(Psg(104.035, 1.360)), "k": 3300}
Pin = flat(84.0, 21.5, 30, 1.0)
cring = lambda names: [r for f in ctry['features'] if f['properties'].get('ADMIN') in names for r in rings(f['geometry'])]
allc = [r for f in ctry['features'] for r in rings(f['geometry'])]
IN = {"land": pathof(allc, Pin, BOX, 2.0), "india": pathof(cring(['India']), Pin, BOX, 2.0),
      "hanle": r1(Pin(78.96, 32.78)), "delhi": r1(Pin(77.21, 28.61)), "mumbai": r1(Pin(72.88, 19.08)), "k": 30}
kx = math.cos(math.radians(37)); Pus = flat(-96.0, 37.6, 38, kx)
US_STATES = [f for f in states['features'] if f['properties']['admin'] == 'United States of America' and f['properties']['name'] not in ('Alaska', 'Hawaii')]
US = {"land": pathof(allc, Pus, BOX, 2.0), "usa": pathof([r for f in US_STATES for r in rings(f['geometry'])], Pus, BOX, 2.0),
      "states": pathof([r for f in US_STATES for r in rings(f['geometry'])], Pus, BOX, 1.5), "k": 38, "kx": round(kx, 4),
      "denver": r1(Pus(-104.99, 39.74)), "chicago": r1(Pus(-87.63, 41.88))}
js = ("/* ep22/geo22.js: made by ep22/geo22.py from Natural Earth (rule 9: real coastlines and borders, places at their real longitude and latitude). */\n"
      "const GEO22 = " + json.dumps({"GLOBE": GL, "SG": SG, "IN": IN, "US": US}, separators=(',', ':')) + ";\n")
open(f'{H}/geo22.js', 'w').write(js)
print('geo22.js', len(js) // 1024, 'KB', {k: v for k, v in SG.items() if k != 'land'}, {k: v for k, v in IN.items() if len(str(v)) < 30})
