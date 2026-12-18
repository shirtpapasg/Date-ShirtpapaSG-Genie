"""sau/geo_shared/make_singapore.py: writes sau/geo_shared/singapore_detailed.json, a detailed map of Singapore and the land around it
(longitude, latitude; WGS 84), for any episode that needs Singapore's real outline. Made 18 Dec 2026 for EP24 (the checker: the old
1:10m Natural Earth outline was crude and lost the islands).

  Singapore    the union of URA's Master Plan 2019 Subzone Boundary (No Sea), data.gov.sg dataset d_8594ae9ff96d0c708bc2af633048edfb
               (Singapore Open Data Licence v1.0): the main island and the offshore islands (Sentosa, Jurong Island, Pulau Ubin,
               Pulau Tekong, the Southern Islands, Pulau Semakau ...), sea left out.
  neighbours   land only, from the OpenStreetMap coastline (natural=coastline ways, (c) OpenStreetMap contributors, ODbL), turned
               into land polygons (land lies to the left of each coastline way) inside 103.40-104.30 E, 1.05-1.63 N; the part on
               Singapore's side of the OSM national border (relation 536780) is left out, so Singapore comes only from URA. Split at
               1.22 N into Malaysia (Johor) and Indonesia (the Riau Islands: Batam and the small islands near it).
  labels       points for Singapore, Sentosa, Jurong Island, Pulau Ubin and Pulau Tekong (each checked to lie on Singapore's land).

Tolerances: Singapore simplified to 0.00003 deg (about 3 m), the neighbours to 0.0001 deg (about 11 m); coordinates to 5 decimals.
Needs shapely (pip install shapely). The three downloads are read as data only:
  python3 -I make_singapore.py SUBZONES.geojson COAST.json BORDER.json OUT.json
  SUBZONES: https://api-open.data.gov.sg/v1/public/api/datasets/d_8594ae9ff96d0c708bc2af633048edfb/poll-download (then its data.url)
  COAST:    Overpass: [out:json];way["natural"="coastline"](1.00,103.35,1.68,104.35);out geom;
  BORDER:   Overpass: [out:json];rel["admin_level"="2"]["ISO3166-1"="SG"](1.2,103.8,1.3,103.9);out geom;"""
import json, sys
from shapely.geometry import shape, LineString, Polygon, MultiPolygon, Point, box, mapping
from shapely.ops import unary_union, linemerge, polygonize
from shapely.strtree import STRtree

sub_f, coast_f, border_f, out_f = sys.argv[1:5]
BB = box(103.40, 1.05, 104.30, 1.63)

def polys(g):
    return [g] if g.geom_type == 'Polygon' else [p for p in getattr(g, 'geoms', []) if p.geom_type == 'Polygon']

# ---- Singapore: URA subzones, dissolved (a 2 m close removes the slivers between subzones)
sub = json.load(open(sub_f))['features']
sg = unary_union([shape(f['geometry']).buffer(0) for f in sub]).buffer(0.00002, join_style=2).buffer(-0.00002, join_style=2)
sg = MultiPolygon([Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area > 1e-6]) for p in polys(sg) if p.area > 2e-8])

# ---- the land around it: OSM coastline ways (land on the left) -> faces inside the box -> land faces
coast = json.load(open(coast_f))['elements']
ways = [LineString([(q['lon'], q['lat']) for q in e['geometry']]) for e in coast if e['type'] == 'way' and len(e.get('geometry') or []) > 1]
merged = linemerge(ways, directed=True); lines = list(getattr(merged, 'geoms', [merged]))
tree = STRtree(lines)
faces = list(polygonize(unary_union([l.intersection(BB) for l in lines if l.intersects(BB)] + [BB.exterior])))
def is_land(face):
    p = face.representative_point(); L = lines[int(tree.nearest(p))]; d = L.project(p); e = 1e-6
    a = L.interpolate(max(d - e, 0.0)); b = L.interpolate(min(d + e, L.length))
    if a.equals(b): a = L.interpolate(max(d - 1e-4, 0.0)); b = L.interpolate(min(d + 1e-4, L.length))
    return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x) > 0
land = unary_union([f for f in faces if is_land(f)])

# ---- Singapore's side of the national border (OSM relation 536780, its outer ways) comes out of the neighbours
rel = [e for e in json.load(open(border_f))['elements'] if e['type'] == 'relation'][0]
outer = [LineString([(q['lon'], q['lat']) for q in m['geometry']]) for m in rel['members'] if m.get('role') == 'outer' and m.get('geometry')]
border = unary_union(list(polygonize(unary_union(outer))))
assert border.area > 0.04 and border.contains(Point(103.82, 1.35)), 'the Singapore border polygon did not close'
nb = land.difference(border.buffer(0.0003)).difference(sg.buffer(0.0003))
nb = [p for p in polys(nb.buffer(0)) if p.area > 3e-8]
my = MultiPolygon([p for p in nb if p.representative_point().y >= 1.22]); idn = MultiPolygon([p for p in nb if p.representative_point().y < 1.22])

# ---- checks: real places land where they should
def on(g, lon, lat): return g.buffer(0.0005).contains(Point(lon, lat))
SGP = {'Singapore': (103.820, 1.352), 'Sentosa': (103.8270, 1.2494), 'Jurong Island': (103.6960, 1.2660), 'Pulau Ubin': (103.9620, 1.4100), 'Pulau Tekong': (104.0530, 1.4030)}
bad = [k for k, (x, y) in SGP.items() if not on(sg, x, y)]; assert not bad, ('not on Singapore land', bad)
for k, (x, y), g in (('Johor Bahru', (103.76, 1.47), my), ('Batam', (104.03, 1.12), idn)): assert on(g, x, y), ('missing', k)
for k, (x, y) in (('Singapore Strait', (103.90, 1.20)), ("west of Tuas", (103.55, 1.18))): assert not (on(sg, x, y) or on(MultiPolygon(nb), x, y)), ('land in the sea', k)

def tidy(g, tol):
    g = g.simplify(tol, preserve_topology=True)
    return json.loads(json.dumps(mapping(g)), parse_float=lambda s: round(float(s), 5))
feats = [{"type": "Feature", "properties": {"name": "Singapore", "role": "main",
          "source": "URA Master Plan 2019 Subzone Boundary (No Sea), data.gov.sg (Singapore Open Data Licence v1.0)"}, "geometry": tidy(sg, 0.00003)},
         {"type": "Feature", "properties": {"name": "Malaysia (Johor)", "role": "neighbour", "source": "OpenStreetMap coastline, (c) OpenStreetMap contributors, ODbL"}, "geometry": tidy(my, 0.0001)},
         {"type": "Feature", "properties": {"name": "Indonesia (Riau Islands)", "role": "neighbour", "source": "OpenStreetMap coastline, (c) OpenStreetMap contributors, ODbL"}, "geometry": tidy(idn, 0.0001)}]
feats += [{"type": "Feature", "properties": {"name": k, "role": "label"}, "geometry": {"type": "Point", "coordinates": [x, y]}} for k, (x, y) in SGP.items()]
out = {"type": "FeatureCollection", "name": "singapore_detailed", "bbox": [103.40, 1.05, 104.30, 1.63],
       "note": "Singapore from URA MP2019 Subzone Boundary (No Sea), data.gov.sg, Singapore Open Data Licence v1.0; neighbouring land from OpenStreetMap (c) OpenStreetMap contributors, ODbL. Made by sau/geo_shared/make_singapore.py.",
       "features": feats}
json.dump(out, open(out_f, 'w'), separators=(',', ':'))
n = lambda g: sum(len(p.exterior.coords) for p in polys(g))
print('Singapore: %d parts, %d points; Malaysia %d parts; Indonesia %d parts; faces %d (land %d)' % (len(sg.geoms), n(sg.simplify(0.00003)), len(my.geoms), len(idn.geoms), len(faces), sum(map(is_land, faces))))
