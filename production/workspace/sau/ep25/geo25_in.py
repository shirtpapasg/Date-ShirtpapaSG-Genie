"""ep25/geo25_in.py: gives EP25 India's official outline, as Indian viewers expect, on the flat India map (GEO25.IN) and on every globe
(GEO25.GLOBE, lib25.js g19Globe).
18 Dec 2026 (checker): geo25.py drew India from Natural Earth's default 1:50m countries, which show the de facto lines: Aksai Chin,
Gilgit-Baltistan, Pakistan-administered Kashmir and the Siachen area were drawn outside India, and the Line of Control and the Line of
Actual Control were drawn as borders. This script uses Natural Earth's India point-of-view countries instead
(ne_10m_admin_0_countries_ind: the whole of Jammu and Kashmir and Ladakh inside India, up to about 37 N; the neighbours drawn the same way).
  IN     reused from EP24's official map (ep24/geo24.js GEO24.IN, made by ep24/geo24_in.py): the same projection as geo25.py's
         (30 px per degree around 84.0 E, 21.5 N), so it is copied, not made twice. Bengaluru stays as geo25.py placed it.
  GLOBE  every country's rings rebuilt from the same point-of-view file (EP24's download, /dev/shm/ep24/geo_dl), with geo25.py's own rules:
         Douglas-Peucker 0.12 degrees, rings under 0.02 (India, USA) or 0.25 (others) square degrees left out, Singapore kept.
geo25.py runs this at its end, so a full rebuild keeps the official outline. It checks the result and stops if a test place (Aksai Chin,
Gilgit, Muzaffarabad, Srinagar, Siachen, Leh) is outside India on the globe. Read only: nothing outside ep25/ is changed.
    python3 -I ep25/geo25_in.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__))
URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries_ind.geojson'
SRC = '/dev/shm/ep24/geo_dl/countries10_ind.geojson'
if not os.path.exists(SRC):
    SRC = '/dev/shm/ep25/geo_dl_ind/countries10_ind.geojson'
    if not os.path.exists(SRC):
        os.makedirs(os.path.dirname(SRC), exist_ok=True); urllib.request.urlretrieve(URL, SRC)
pov = json.load(open(SRC))
def rings(g): return g['coordinates'] if g['type'] == 'Polygon' else [r for p in g['coordinates'] for r in p] if g['type'] == 'MultiPolygon' else []
def dp(pts, eps):   # Douglas-Peucker, as geo25.py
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
def inside(pt, ring):
    x, y = pt; c = False
    for i in range(len(ring)):
        x1, y1 = ring[i - 1][:2]; x2, y2 = ring[i][:2]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c
# the globe, as geo25.py, from the India point-of-view countries
GL = {"w": [], "in": [], "us": []}
for f in pov['features']:
    nm = f['properties'].get('ADMIN'); key = 'in' if nm == 'India' else 'us' if nm == 'United States of America' else 'w'
    for r in rings(f['geometry']):
        r = [p[:2] for p in r]
        if area(r) < (.02 if key != 'w' else .25) and nm not in ('Singapore',): continue
        m = max(range(len(r)), key=lambda i: (r[i][0] - r[0][0]) ** 2 + (r[i][1] - r[0][1]) ** 2); sm = dp(r[:m + 1], .12) + dp(r[m:], .12)[1:]
        if len(sm) < 4 and nm != 'Singapore': continue
        GL[key].append([round(v, 2) for p in sm for v in p])
assert GL['in'] and GL['us'] and len(GL['w']) > 200, {k: len(v) for k, v in GL.items()}
TEST = {'Aksai Chin': (79.5, 35.2), 'Gilgit': (74.3, 35.92), 'Muzaffarabad': (73.47, 34.37), 'Srinagar': (74.8, 34.08), 'Siachen': (77.1, 35.4), 'Leh': (77.58, 34.16)}
gin = [[(r[i], r[i + 1]) for i in range(0, len(r), 2)] for r in GL['in']]
missing = [k for k, p in TEST.items() if not any(inside(p, r) for r in gin)]
assert not missing, ('the globe leaves out', missing)
top = max(p[1] for r in gin for p in r); assert top > 36.8, top
# nothing else may be drawn over those places (no neighbour's ring covers them)
gw = [[(r[i], r[i + 1]) for i in range(0, len(r), 2)] for r in GL['w']]
over = [k for k, p in TEST.items() if any(inside(p, r) for r in gw)]
assert not over, ('another country covers', over)
# the flat India map: EP24's official one (same projection as geo25.py's IN)
s24 = open(os.path.join(H, '..', 'ep24', 'geo24.js')).read(); a = s24.index('const GEO24 = ') + len('const GEO24 = ')
IN24 = json.loads(s24[a:s24.rindex(';')])['IN']
assert IN24.get('k') == 30 and 'point of view' in IN24.get('pov', ''), 'ep24/geo24.js has no official India map (run ep24/geo24_in.py)'
f = os.path.join(H, 'geo25.js'); src = open(f).read(); a = src.index('const GEO25 = ') + len('const GEO25 = ')
G = json.loads(src[a:src.rindex(';')])
assert G['IN']['k'] == 30
G['GLOBE'] = GL; G['IN']['land'] = IN24['land']; G['IN']['india'] = IN24['india']
G['IN']['pov'] = 'Natural Earth 1:10m, India point of view (ne_10m_admin_0_countries_ind): IN from ep24/geo24.js, GLOBE rebuilt'
head = src[:src.index('const GEO25 = ')].rstrip('\n')
if 'India: official outline' not in head:
    head = head.replace(' */', ' India: official outline on the map and the globe (ep25/geo25_in.py, Natural Earth India point of view). */', 1)
open(f, 'w').write(head + '\nconst GEO25 = ' + json.dumps(G, separators=(',', ':')) + ';\n')
print('GLOBE rings', {k: len(v) for k, v in GL.items()}, 'India top %.2f N; IN.india' % top, len(G['IN']['india']), 'chars; inside India:', ', '.join(TEST))
