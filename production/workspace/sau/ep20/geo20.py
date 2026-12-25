"""ep20/geo20.py: writes ep20/geo20.js, EP20's real maps (rule 9), taken from EP19's maps (ep19/geo19.js, made by ep19/geo19.py from
Natural Earth: 1:10m Singapore coastline, 1:50m countries and admin-1 states). Read only: nothing in ep19/ is changed. EP20 needs:
  SG  Singapore island, equirectangular, 3300 px per degree around (103.835 E, 1.345 N), whole-screen scene units (X0 810, Y0 480).
  IN  India and its neighbours, 30 px per degree around (84.0 E, 21.5 N): the monsoon's start over Kerala (Kochi, 9.93 N 76.27 E).
  US  the lower 48 states, 38 px per degree around (96.0 W, 37.6 N), x shrunk by cos 37 deg: New York (40.75 N, 73.99 W) for the
      Empire State Building.
The globe (GEO19.GLOBE, every country's rings in longitude/latitude) is copied too (12 Dec: the equinox scene's turning Earth). Points are worked out here with the same projections as geo19.py.
    python3 ep20/geo20.py      (from workspace/sau)"""
import json, math, os
H = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(H, '..', 'ep19', 'geo19.js')).read()
G = json.loads(src[src.index('{'): src.rindex('}') + 1])
flat = lambda lon0, lat0, K, kx: (lambda lon, lat: [round(810 + (lon - lon0) * K * kx, 1), round(480 - (lat - lat0) * K, 1)])
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35))); Pin = flat(84.0, 21.5, 30, 1.0); Pus = flat(-96.0, 37.6, 38, math.cos(math.radians(37)))
SG = dict(G['SG']); SG.update(hdb=Psg(103.85, 1.37), ecp=Psg(103.930, 1.302))
IN = {k: G['IN'][k] for k in ('land', 'india', 'k')}; IN.update(kerala=Pin(76.27, 9.93), delhi=Pin(77.21, 28.61), mid=Pin(78.5, 20.0), north=Pin(77.5, 27.5))
US = {k: G['US'][k] for k in ('land', 'usa', 'states', 'k')}; US.update(ny=Pus(-73.99, 40.75), dc=Pus(-77.04, 38.9))
out = {'SG': SG, 'IN': IN, 'US': US, 'GLOBE': G['GLOBE']}
open(os.path.join(H, 'geo20.js'), 'w').write('/* ep20/geo20.js: made by ep20/geo20.py from ep19/geo19.js (Natural Earth; rule 9: real coastlines, places at their real longitude and latitude). */\nconst GEO20 = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({k: {kk: (vv if isinstance(vv, list) else len(str(vv))) for kk, vv in v.items()} for k, v in out.items()})
