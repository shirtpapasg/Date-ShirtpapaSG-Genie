"""ep24/geo24_sg.py: redraws EP24's Singapore map (GEO24.SG in ep24/geo24.js) from the detailed outline in sau/geo_shared/
singapore_detailed.json (Singapore: URA Master Plan 2019 Subzone Boundary (No Sea), data.gov.sg, Singapore Open Data Licence v1.0;
the land around it: the OpenStreetMap coastline, (c) OpenStreetMap contributors, ODbL). 18 Dec 2026 (the checker): the 1:10m Natural
Earth outline was crude, lost the islands and was the same green as Johor. Same projection as geo24.py: 3300 px per degree around
(103.835 E, 1.345 N), x shrunk by cos 1.35 deg. SG.land: Malaysia and Indonesia; SG.sg: Singapore (drawn highlighted, as France and
India are); SG.isl: where Sentosa, Jurong Island, Pulau Ubin and Pulau Tekong are. Outer rings only (no lakes). geo24.py runs this at
its end. Read only: nothing outside ep24/ is changed.
    python3 ep24/geo24_sg.py      (from workspace/sau)"""
import json, math, os
H = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(H, '..', 'geo_shared', 'singapore_detailed.json')
def flat(lon0, lat0, K, kx, X0=810, Y0=480): return lambda lon, lat: (X0 + (lon - lon0) * K * kx, Y0 - (lat - lat0) * K)
def pathof(rs, P, box, step=2.0):   # as geo24.py
    x0, y0, x1, y1 = box; out = []
    for r in rs:
        pts = [P(x, y) for x, y in r]
        if not any(x0 < x < x1 and y0 < y < y1 for x, y in pts): continue
        pts = [(min(max(x, x0), x1), min(max(y, y0), y1)) for x, y in pts]; o = [pts[0]]
        for q in pts[1:]:
            if math.hypot(q[0] - o[-1][0], q[1] - o[-1][1]) >= step: o.append(q)
        if len(o) > 2: out.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in o) + 'Z')
    return ''.join(out)
def outers(g): return [g['coordinates'][0]] if g['type'] == 'Polygon' else [p[0] for p in g['coordinates']] if g['type'] == 'MultiPolygon' else []
BOX = (-650, -470, 2350, 1460);   # all of the data (the camera eases out to 0.83 to show Pulau Tekong)
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35)))
F = json.load(open(SRC))['features']
sg = [r for f in F if f['properties']['role'] == 'main' for r in outers(f['geometry'])]
nb = [r for f in F if f['properties']['role'] == 'neighbour' for r in outers(f['geometry'])]
lab = {f['properties']['name']: [round(v, 1) for v in Psg(*f['geometry']['coordinates'])] for f in F if f['properties']['role'] == 'label'}
assert len(sg) > 20 and nb and {'Sentosa', 'Jurong Island', 'Pulau Ubin', 'Pulau Tekong'} <= set(lab), 'singapore_detailed.json is incomplete'
f = os.path.join(H, 'geo24.js'); src = open(f).read(); a = src.index('const GEO24 = ') + len('const GEO24 = '); b = src.rindex(';')
G = json.loads(src[a:b])
G['SG'] = {"land": pathof(nb, Psg, BOX, 1.5), "sg": pathof(sg, Psg, BOX, 1.0), "isl": lab, "k": 3300,
           "src": "Singapore: URA MP2019 Subzone Boundary (No Sea), data.gov.sg; around it: OpenStreetMap coastline (ODbL)"}
head = src[:src.index('const GEO24 = ')].rstrip('\n')
if 'Singapore: detailed outline' not in head:
    head = head.replace(' */', ' Singapore: detailed outline (ep24/geo24_sg.py, from sau/geo_shared/singapore_detailed.json). */', 1)
open(f, 'w').write(head + '\nconst GEO24 = ' + json.dumps(G, separators=(',', ':')) + ';\n')
print('SG.sg', len(G['SG']['sg']), 'chars; SG.land', len(G['SG']['land']), 'chars; labels', lab)
