"""ep28xmas/geo28.py: writes ep28xmas/geo28.js, EP28's real maps (rule 9), taken from EP19's maps (ep19/geo19.js, made by ep19/geo19.py from
Natural Earth: 1:10m Singapore coastline, 1:50m countries and admin-1 states). Read only: nothing in ep19/ is changed, nothing is
downloaded (geo19.js already holds every ring EP28 needs). EP28 needs:
  GLOBE every country's rings as longitude/latitude, for the sunbeam's globe (Singapore -> New York -> Sydney), the tilt and the spin.
  SG    Singapore island, 3300 px per degree around (103.835 E, 1.345 N): Orchard Road (1.304 N, 103.832 E).
  IN    India and its neighbours, 30 px per degree around (84.0 E, 21.5 N): Kochi in Kerala (9.93 N, 76.27 E), Kolkata (22.57 N, 88.36 E),
        Chennai (13.08 N, 80.27 E; South India).
  US    the lower 48 states, 38 px per degree around (96.0 W, 37.6 N), x shrunk by cos 37 deg: New York (40.71 N, 74.01 W).
  PL    places as longitude/latitude for the globe: Singapore, New York, Sydney, Kiritimati (1.87 N, 157.4 W), Pago Pago in American Samoa
        (14.28 S, 170.70 W), Kolkata, Kochi.
    python3 ep28xmas/geo28.py      (from workspace/sau)"""
import json, math, os
H = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(H, '..', 'ep19', 'geo19.js')).read()
G = json.loads(src[src.index('{'): src.rindex('}') + 1])
flat = lambda lon0, lat0, K, kx: (lambda lon, lat: [round(810 + (lon - lon0) * K * kx, 1), round(480 - (lat - lat0) * K, 1)])
Psg = flat(103.835, 1.345, 3300, math.cos(math.radians(1.35))); Pin = flat(84.0, 21.5, 30, 1.0); Pus = flat(-96.0, 37.6, 38, math.cos(math.radians(37)))
SG = {'land': G['SG']['land'], 'k': 3300, 'orchard': Psg(103.832, 1.304)}
IN = {k: G['IN'][k] for k in ('land', 'india', 'k')}; IN.update(kochi=Pin(76.27, 9.93), kolkata=Pin(88.36, 22.57), chennai=Pin(80.27, 13.08), delhi=Pin(77.21, 28.61))
US = {k: G['US'][k] for k in ('land', 'usa', 'states', 'k')}; US.update(ny=Pus(-74.01, 40.71))
PL = {'sg': [103.82, 1.35], 'ny': [-74.01, 40.71], 'syd': [151.21, -33.87], 'kir': [-157.4, 1.87], 'sam': [-170.70, -14.28], 'kol': [88.36, 22.57], 'kochi': [76.27, 9.93]}
out = {'GLOBE': G['GLOBE'], 'SG': SG, 'IN': IN, 'US': US, 'PL': PL}
open(os.path.join(H, 'geo28.js'), 'w').write('/* ep28xmas/geo28.js: made by ep28xmas/geo28.py from ep19/geo19.js (Natural Earth; rule 9: real coastlines, places at their real longitude and latitude). */\nconst GEO28 = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({k: ({kk: (vv if isinstance(vv, list) else len(str(vv))) for kk, vv in v.items()} if k != 'GLOBE' else len(str(v))) for k, v in out.items()})
