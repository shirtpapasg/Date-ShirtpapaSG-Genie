"""ep17/geo17.py: writes ep17/geo17.js, EP17's real map (rule 9), from Natural Earth (geo/countries.geojson).
  NA_EU  a plain longitude/latitude map (equirectangular, 14 px per degree) of North America, the North Atlantic and Europe, drawn across
         the whole screen in scene units (x -150..1770 = 105W..32E, y 88..956 = 72N..10N): pins at the four places that made the test,
         at their real longitude and latitude: Penn State Altoona (Pennsylvania, USA), the German Aerospace Center (DLR, Cologne),
         the University of Parma (Italy) and Aston University (Birmingham, UK).
    python3 ep17/geo17.py      (from workspace/sau)"""
import json, math, os
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo')
ctry = json.load(open(f'{G}/countries.geojson'))
def rings(g): return g['coordinates'] if g['type'] == 'Polygon' else [r for p in g['coordinates'] for r in p] if g['type'] == 'MultiPolygon' else []
r1 = lambda q: [round(q[0], 1), round(q[1], 1)]
LON0, K, X0, LAT0, Y0 = -105, 14.0, -150, 44, 480
def pe(lon, lat): return (X0 + (lon - LON0) * K, Y0 - (lat - LAT0) * K)
out = []
for f in ctry['features']:
    for r in rings(f['geometry']):
        if not any(-150 <= x <= 75 and y >= -5 for x, y in r): continue
        pts = [pe(x, y) for x, y in r]; o = [pts[0]]
        for q in pts[1:]:
            if math.hypot(q[0] - o[-1][0], q[1] - o[-1][1]) >= 2.5: o.append(q)
        if len(o) > 3: out.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in o) + 'Z')
NA_EU = {"land": ''.join(out), "k": K, "eq": pe(0, 0)[1],
         "psu": r1(pe(-78.40, 40.54)),      # Penn State Altoona, Pennsylvania
         "dlr": r1(pe(7.12, 50.86)),        # German Aerospace Center (DLR), Cologne
         "parma": r1(pe(10.33, 44.80)),     # University of Parma
         "aston": r1(pe(-1.89, 52.49))}     # Aston University, Birmingham
js = ("/* ep17/geo17.js: made by ep17/geo17.py from Natural Earth (rule 9: real coastlines, places at their real longitude and latitude). */\n"
      "const GEO17 = " + json.dumps({"NA_EU": NA_EU}) + ";\n")
open(f'{H}/geo17.js', 'w').write(js); print('geo17.js', len(js) // 1024, 'KB', {k: v for k, v in NA_EU.items() if k != 'land'})
