"""ep16/geo16.py: writes ep16/geo16.js, EP16's real maps (rule 9), from Natural Earth (geo/land10.geojson, geo/countries.geojson).
  WORLD  a plain longitude/latitude map (equirectangular) centred on the Pacific, 60E to 60W, drawn across the whole screen in scene
         units (x -150..1770, y -60..1020): the sample box flies from Singapore to the US CDC in Atlanta, both named (rule 10).
  PEN    places on geo_map.js's regionMap (the shared, accurate region map: orthographic, Singapore at 612,418 in the 1200 x 900 box),
         at their real longitude and latitude: the pig farms in Negeri Sembilan (the farms that sent pigs to Singapore in 1999; the
         episode's farm stands for "pig farms, Malaysia"), the road south through Johor, and the Causeway at Woodlands.
Every place sits at its real longitude and latitude.     python3 ep16/geo16.py      (from workspace/sau)"""
import json, math, os
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', 'geo')
ctry = json.load(open(f'{G}/countries.geojson'))
def rings(g): return g['coordinates'] if g['type'] == 'Polygon' else [r for p in g['coordinates'] for r in p] if g['type'] == 'MultiPolygon' else []
r1 = lambda q: [round(q[0], 1), round(q[1], 1)]
# ---- WORLD: lon 60E .. 300E (= 60W), 8 px per degree, the equator at y = 560
LON0, K, YC, X0 = 60, 8.0, 560, -150
def pe(lon, lat): return (X0 + ((lon % 360) - LON0) * K, YC - lat * K)
out = []
for f in ctry['features']:
    for r in rings(f['geometry']):
        ls = [x % 360 for x, _ in r]
        if max(ls) - min(ls) > 180: continue
        if max(ls) < LON0 - 5: continue
        pts = [pe(x, y) for x, y in r]; o = [pts[0]]
        for q in pts[1:]:
            if math.hypot(q[0] - o[-1][0], q[1] - o[-1][1]) >= 2.0: o.append(q)
        if len(o) > 3: out.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in o) + 'Z')
WORLD = {"land": ''.join(out), "sg": r1(pe(103.82, 1.35)), "atl": r1(pe(-84.39, 33.75)), "k": K, "yc": YC}
# ---- PEN: geo_map.py's projection (R 2300, centre 103.82E 1.35N, Singapore at 612,418)
L0, P0 = math.radians(103.82), math.radians(1.35); R = 2300; CX, CY = 612, 418
def proj(lon, lat):
    l, p = math.radians(lon), math.radians(lat)
    return (CX + R * math.cos(p) * math.sin(l - L0), CY - R * (math.cos(P0) * math.sin(p) - math.sin(P0) * math.cos(p) * math.cos(l - L0)))
PEN = {"farm": r1(proj(101.93, 2.62)),            # Negeri Sembilan pig farms (Bukit Pelandok area)
       "road": [r1(proj(102.4, 2.35)), r1(proj(103.3, 2.0)), r1(proj(103.62, 1.62))],   # south through Negeri Sembilan and Johor (over land)
       "causeway": r1(proj(103.77, 1.45)), "sg": r1(proj(103.82, 1.35)), "kl": r1(proj(101.69, 3.14))}
js = ("/* ep16/geo16.js: made by ep16/geo16.py from Natural Earth (rule 9: real coastlines, places at their real longitude and latitude). */\n"
      "const GEO16 = " + json.dumps({"WORLD": WORLD, "PEN": PEN}) + ";\n")
open(f'{H}/geo16.js', 'w').write(js); print('geo16.js', len(js) // 1024, 'KB', PEN, WORLD['sg'], WORLD['atl'])
