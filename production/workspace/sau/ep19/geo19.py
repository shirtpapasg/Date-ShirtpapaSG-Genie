"""ep19/geo19.py: writes ep19/geo19.js, EP19's real maps (rule 9), as EP17's geo17.py, from the same Natural Earth data:
  geo/countries.geojson (1:50m countries), geo/land10.geojson (1:10m land) and Natural Earth's 1:50m admin-1 states and provinces
  (ne_50m_admin_1_states_provinces.geojson, downloaded once into /dev/shm/ep19/geo_dl: the root disk is small).
  GLOBE  every country's rings as longitude/latitude (Douglas-Peucker, 0.12 degrees), grouped "in" (India), "us" (USA) and "w" (the rest),
         for ep19's turning orthographic globe (lib19.js g19Globe): Singapore -> India -> the USA.
  SG     Singapore island (1:10m coastline), equirectangular, 3300 px per degree, in scene units across the whole screen:
         East Coast Park, Changi, Bukit Batok at their real longitude and latitude.
  IN     India and its neighbours (1:50m), 30 px per degree: West Bengal's real outline (admin-1), Kolkata (22.57 N, 88.36 E).
  US     the USA (1:50m, lower 48 states, each state's outline), 38 px per degree of latitude (x shrunk by cos 37 deg): Vivian, South Dakota
         (43.89 N, 100.28 W), Key West in the Florida Keys (24.56 N, 81.78 W), Oklahoma and Kansas (real outlines), and the Great Plains
         (the band east of the Rocky Mountains, about 97.5 W to 104.5 W, 31.5 N to 49 N, clipped to the land; shading only).
  Outside points are clamped to a margin box round each map (the scene clips to the screen), so a huge ring (Asia, the Americas) stays
  correct inside the view.
    python3 ep19/geo19.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo'); DL = '/dev/shm/ep19/geo_dl'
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
# Singapore island (1:10m land)
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35)))
SG = {"land": pathof([r for f in land['features'] for r in rings(f['geometry']) if any(103.3 < x < 104.5 and .9 < y < 1.8 for x, y in r[::5] + [r[0]])], Psg, BOX, 2.5),
      "ecp": r1(Psg(103.930, 1.302)),      # East Coast Park (the beach, Marine Parade)
      "changi": r1(Psg(103.992, 1.390)),   # Changi (Changi Beach)
      "bb": r1(Psg(103.750, 1.350)),       # Bukit Batok
      "k": 3300}
# India and neighbours
Pin = flat(84.0, 21.5, 30, 1.0)
cring = lambda names: [r for f in ctry['features'] if f['properties'].get('ADMIN') in names for r in rings(f['geometry'])]
allc = [r for f in ctry['features'] for r in rings(f['geometry'])]
sring = lambda adm, names: [r for f in states['features'] if f['properties']['admin'] == adm and f['properties']['name'] in names for r in rings(f['geometry'])]
IN = {"land": pathof(allc, Pin, BOX, 2.0), "india": pathof(cring(['India']), Pin, BOX, 2.0), "wb": pathof(sring('India', ['West Bengal']), Pin, BOX, 1.5),
      "kolkata": r1(Pin(88.36, 22.57)), "wbLab": r1(Pin(87.9, 24.2)), "bay": r1(Pin(89.0, 16.0)), "k": 30}
# the USA (lower 48), every state's outline
kx = math.cos(math.radians(37)); Pus = flat(-96.0, 37.6, 38, kx)
US_STATES = [f for f in states['features'] if f['properties']['admin'] == 'United States of America' and f['properties']['name'] not in ('Alaska', 'Hawaii')]
plains = [[-104.5, 31.5], [-97.5, 31.5], [-97.0, 37.0], [-97.3, 43.0], [-97.0, 49.0], [-104.8, 49.0], [-105.2, 42.0], [-104.9, 37.0], [-104.5, 31.5]]
def centroid(rs):
    r = max(rs, key=area); a = 0; cx = cy = 0
    for i in range(len(r)):
        x0, y0 = r[i - 1]; x1, y1 = r[i]; c = x0 * y1 - x1 * y0; a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
    return cx / (3 * a), cy / (3 * a)
US = {"land": pathof(allc, Pus, BOX, 2.0), "usa": pathof([r for f in US_STATES for r in rings(f['geometry'])], Pus, BOX, 2.0),
      "states": pathof([r for f in US_STATES for r in rings(f['geometry'])], Pus, BOX, 1.5),
      "ok": pathof(sring('United States of America', ['Oklahoma']), Pus, BOX, 1.0), "ks": pathof(sring('United States of America', ['Kansas']), Pus, BOX, 1.0),
      "sd": pathof(sring('United States of America', ['South Dakota']), Pus, BOX, 1.0), "fl": pathof(sring('United States of America', ['Florida']), Pus, BOX, 1.0),
      "plains": pathof([plains], Pus, BOX, 1.0),
      "okLab": r1(Pus(*centroid(sring('United States of America', ['Oklahoma'])))), "ksLab": r1(Pus(*centroid(sring('United States of America', ['Kansas'])))),
      "sdLab": r1(Pus(*centroid(sring('United States of America', ['South Dakota'])))),
      "vivian": r1(Pus(-100.28, 43.89)), "keywest": r1(Pus(-81.78, 24.56)), "plainsLab": r1(Pus(-101.0, 46.5)), "k": 38, "kx": round(kx, 4)}
# 12 Dec: the Florida Keys (1:10m land islands south-west of the Florida mainland; the 1:50m states have none), and their middle for the pin
KEYS = [r for f in land['features'] for r in rings(f['geometry']) if all(-82.3 < x < -80.0 and 24.3 < y < 25.4 for x, y in r)]
US["keys"] = pathof(KEYS, Pus, BOX, 0.25); US["keysMid"] = r1(Pus(-81.25, 24.70))
PLACES = {"sg": [103.82, 1.35], "kolkata": [88.36, 22.57], "vivian": [-100.28, 43.89], "keywest": [-81.78, 24.56], "ecp": [103.93, 1.30], "bb": [103.75, 1.35]}
js = ("/* ep19/geo19.js: made by ep19/geo19.py from Natural Earth (rule 9: real coastlines and borders, places at their real longitude and latitude). */\n"
      "const GEO19 = " + json.dumps({"GLOBE": GL, "SG": SG, "IN": IN, "US": US, "PL": PLACES}, separators=(',', ':')) + ";\n")
open(f'{H}/geo19.js', 'w').write(js)
print('geo19.js', len(js) // 1024, 'KB; globe rings', {k: len(v) for k, v in GL.items()}, 'points', sum(len(r) for v in GL.values() for r in v) // 2,
      {k: v for k, v in SG.items() if k != 'land'}, {k: v for k, v in IN.items() if len(str(v)) < 30}, {k: v for k, v in US.items() if len(str(v)) < 30})
