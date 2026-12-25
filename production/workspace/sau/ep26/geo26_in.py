"""ep26/geo26_in.py: redraws EP27's India map (GEO26.IN in ep26/geo26.js) with India's official outline, as Indian viewers expect.
18 Dec 2026 (v2 rebuild): as ep24/geo24_in.py. geo26.py drew India from Natural Earth's default 1:50m countries, which show the de facto lines: India stopped at
35.5 N, and Aksai Chin and Pakistan-administered Kashmir (Gilgit-Baltistan, Muzaffarabad) were drawn outside India. This script takes
Natural Earth's India point-of-view countries instead (ne_10m_admin_0_countries_ind: the whole of Jammu and Kashmir and Ladakh inside
India, up to about 37 N; the neighbours drawn the same way), with the same projection and simplification as geo26.py: 30 px per degree
around (82.0 E, 22.0 N), points 2 px apart. Only IN.land and IN.india change; IN.centre stays as geo26.py made it.
ep26/build.sh runs this after geo26.py, so a full rebuild keeps the official outline. It checks the result and stops if a test place is
outside India. Read only: nothing outside ep26/ is changed (the download goes to /home/user/render_store/ep26/geo_dl, never /dev/shm).
    python3 ep26/geo26_in.py      (from workspace/sau)"""
import json, math, os, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); DL = '/home/user/render_store/ep26/geo_dl'; SRC = f'{DL}/countries10_ind.geojson'
URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries_ind.geojson'
if not os.path.exists(SRC):
    os.makedirs(DL, exist_ok=True); urllib.request.urlretrieve(URL, SRC)
pov = json.load(open(SRC))
def rings(g): return g['coordinates'] if g['type'] == 'Polygon' else [r for p in g['coordinates'] for r in p] if g['type'] == 'MultiPolygon' else []
def flat(lon0, lat0, K, kx, X0=810, Y0=480): return lambda lon, lat: (X0 + (lon - lon0) * K * kx, Y0 - (lat - lat0) * K)
def pathof(rs, P, box, step=2.0):   # as geo26.py
    x0, y0, x1, y1 = box; out = []
    for r in rs:
        pts = [P(x, y) for x, y in r]
        if not any(x0 < x < x1 and y0 < y < y1 for x, y in pts): continue
        pts = [(min(max(x, x0), x1), min(max(y, y0), y1)) for x, y in pts]; o = [pts[0]]
        for q in pts[1:]:
            if math.hypot(q[0] - o[-1][0], q[1] - o[-1][1]) >= step: o.append(q)
        if len(o) > 2: out.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in o) + 'Z')
    return ''.join(out)
def inside(pt, ring):
    x, y = pt; c = False
    for i in range(len(ring)):
        x1, y1 = ring[i - 1][:2]; x2, y2 = ring[i][:2]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c
BOX = (-400, -300, 2020, 1260); Pin = flat(82.0, 22.0, 30, 1.0)
allc = [r for f in pov['features'] for r in rings(f['geometry'])]
india = [r for f in pov['features'] if f['properties'].get('ADMIN') == 'India' for r in rings(f['geometry'])]
assert india, 'no India in the point-of-view file'
TEST = {'Aksai Chin': (79.5, 35.2), 'Gilgit': (74.3, 35.92), 'Muzaffarabad': (73.47, 34.37), 'Srinagar': (74.8, 34.08), 'Siachen': (77.1, 35.4), 'Leh': (77.58, 34.16)}
missing = [k for k, p in TEST.items() if not any(inside(p, r) for r in india)]
assert not missing, ('the outline leaves out', missing)
top = max(p[1] for r in india for p in r); assert top > 36.8, top
f = os.path.join(H, 'geo26.js'); src = open(f).read(); a = src.index('const GEO26 = ') + len('const GEO26 = '); b = src.rindex(';')
G = json.loads(src[a:b])
G['IN']['land'] = pathof(allc, Pin, BOX, 2.0); G['IN']['india'] = pathof(india, Pin, BOX, 2.0)
G['IN']['pov'] = 'Natural Earth 1:10m, India point of view (ne_10m_admin_0_countries_ind)'
head = src[:src.index('const GEO26 = ')].rstrip('\n')
if 'India: official outline' not in head:
    head = head.replace(' */', ' India: official outline (ep26/geo26_in.py, Natural Earth India point of view). */', 1)
open(f, 'w').write(head + '\nconst GEO26 = ' + json.dumps(G, separators=(',', ':')) + ';\n')
print('IN.india', len(G['IN']['india']), 'chars, top %.2f N; IN.land' % top, len(G['IN']['land']), 'chars; inside India:', ', '.join(TEST))
