"""ep27erp/thumb27erp.py (made from ep24/thumb24.py): EP27's three thumbnails, each from a strong frame of that video's own page (header, captions and
key words removed). Episode (script section 5, option A): the "answer" frame, the family car under the gantry, bold radio arcs drawn
between the gantry's antenna and the unit behind the windscreen, "BEEP!", Basil's surprised face cut in at the side; the title "NO STOPPING"
(white) "HOW DID IT PAY?!" (yellow) and the hook "Radio magic?" with a yellow border. 1920x1080 -> 1280x720 JPG. Shorts (as EP24): the scene alone, the same arcs and BEEP!, the pill, a two-tone title and
one hook line. 1080x1920 -> 720x1280 JPG. Big files live in /dev/shm/ep27erp/thumbs.
    python3 ep27erp/thumb27erp.py              (from workspace/sau) -> ep27erp/thumb_ep27erp.jpg, ep27erp/thumb_short1.jpg, ep27erp/thumb_short2.jpg
    python3 ep27erp/thumb27erp.py ep27erp         only the named thumbnail(s)
    python3 ep27erp/thumb27erp.py probe NAME t1 t2 ...   stills of NAME's clean page into /dev/shm/ep27erp/thumbs"""
import json, math, os, subprocess, glob, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(H); E = 'ep27erp'; T = '/dev/shm/ep27erp/thumbs'; os.makedirs(T, exist_ok=True)
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip(), TMPDIR='/dev/shm/ep27erp/tmp')
os.makedirs('/dev/shm/ep27erp/tmp', exist_ok=True)
LIBS = f'common.js,geo_map.js,{E}/geo27erp.js,{E}/kid27erp.js,{E}/spr27erp.js,{E}/mouth27erp.js,{E}/lib27erp.js,{E}/kit27erp.js,{E}/scenes.js,{E}/scenes2.js,{E}/pov.js,{E}/thumb_hide27erp.js'
C = {'ep27erp': dict(at=30.0, W=1920, Hh=1080, tf='translate(-300 -40) scale(1.2)', A=(878, 400), U=(610, 724)),
     'short1': dict(at=37.0, tf='translate(540 1100) scale(2.2) translate(-540 -900)', W=1080, Hh=1920, white=['HOW DOES A CAR', 'PAY WITHOUT'], yellow='STOPPING?!', size=[104, 104, 120], banner='Radio magic? 📡', bs=84, A=(476, 878), U=(540, 1290), k=1.05, beep=(820, 1130, 140)),
     'short2': dict(at=24.0, tf='translate(540 1200) scale(1.5) translate(-540 -950)', W=1080, Hh=1920, white=['INDIA, USA', 'AND CANADA:'], yellow='SAME TRICK?!', size=[112, 112, 120], banner='Just like ERP? 📡', bs=80, A=(434, 836), U=(546, 1496), k=1.3, beep=(820, 1160, 140))}
fonts = os.path.relpath(f'{H}/fonts/node_modules/@fontsource/fredoka/files', T)
HEAD = '''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Fredoka;font-weight:700;src:url({f}/fredoka-latin-700-normal.woff2)}}
html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden;background:#000}} text{{font-family:Fredoka,sans-serif}} .out{{paint-order:stroke;stroke:#1b1b3a;stroke-linejoin:round}}
</style></head><body><svg width="{W}" height="{H}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="bot" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<radialGradient id="glow" cx="1500" cy="520" r="1250" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#b56bff" stop-opacity=".45"/><stop offset=".55" stop-color="#8a3ffc" stop-opacity=".2"/><stop offset="1" stop-color="#8a3ffc" stop-opacity="0"/></radialGradient></defs>'''
def banner(x, y, txt, fs, ls=4):
    return (f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{fs}" font-weight="700" letter-spacing="{ls}" fill="#1b1b3a" stroke="#1b1b3a" stroke-width="{fs * .37:.0f}" stroke-linejoin="round">{txt}</text>'
            f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{fs}" font-weight="700" letter-spacing="{ls}" fill="#1b1b3a" stroke="#ffd60a" stroke-width="{fs * .18:.0f}" stroke-linejoin="round" style="paint-order:stroke">{txt}</text>')
def clean_page(name, W, Hh):   # the video's own page and timeline, with no header, captions or key words, so its real cues drive the scene
    seg = json.load(open(f'{E}/{name}_segments.json')); seg['title'] = ' '; seg['tag'] = ' '; json.dump(seg, open(f'{T}/{name}_segments.json', 'w'))
    tl = json.load(open(f'{E}/{name}_tl.json')); tl['caps'] = []; tl['kws'] = []; json.dump(tl, open(f'{T}/{name}_tl.json', 'w'))
    page = f'{E}/_thumb_{name}_page.html'
    subprocess.run(['python3', 'build_page.py', f'{T}/{name}_segments.json', f'{T}/{name}_tl.json', LIBS, page, f'{W}x{Hh}'], check=True, capture_output=True)
    return page
def still(name, c, times, prefix):
    page = clean_page(name, c['W'], c['Hh'])
    for f in glob.glob(f'{T}/{prefix}_*'): os.remove(f)
    r = subprocess.run(['node', 'stills.js', page, f'{T}/{prefix}', str(c['W']), str(c['Hh'])] + [str(x) for x in times], capture_output=True, text=True, env=env)
    os.remove(page); print(r.stdout.strip()[-200:], r.stderr.strip()[-300:])
    return sorted(glob.glob(f'{T}/{prefix}_*'))
def arcs(P, a0, col, k=1):   # three arcs opening from P toward the angle a0 (degrees), dark outline under a bright stroke
    o = ''
    for r in (46 * k, 92 * k, 138 * k):
        a1, a2 = math.radians(a0 - 34), math.radians(a0 + 34); x1, y1 = P[0] + r * math.cos(a1), P[1] + r * math.sin(a1); x2, y2 = P[0] + r * math.cos(a2), P[1] + r * math.sin(a2)
        d = f'M{x1:.0f} {y1:.0f} A{r:.0f} {r:.0f} 0 0 1 {x2:.0f} {y2:.0f}'
        o += f'<path d="{d}" fill="none" stroke="#1b1b3a" stroke-width="{30 * k:.0f}" stroke-linecap="round"/><path d="{d}" fill="none" stroke="{col}" stroke-width="{16 * k:.0f}" stroke-linecap="round"/>'
    return o
def wave_pair(c, k=1):   # bold arcs from the gantry's antenna A toward the unit U (teal) and back from U toward A (yellow)
    A, U = c['A'], c['U']; ang = math.degrees(math.atan2(U[1] - A[1], U[0] - A[0])); return arcs(A, ang, '#5ef2c2', k) + arcs(U, ang + 180, '#ffd60a', k)
if sys.argv[1:2] == ['probe']:
    n = sys.argv[2]; print(still(n, C[n], [float(x) for x in sys.argv[3:]], f'{n}_probe')); sys.exit()
for name, c in C.items():
    if sys.argv[1:] and name not in sys.argv[1:]: continue   # python3 ep27erp/thumb27erp.py ep27erp -> only that thumbnail
    bg = os.path.basename(still(name, c, [c['at']], f'{name}_bg')[0])
    if name == 'ep27erp':   # the episode (script section 5, option A): the family car under the gantry, bold radio arcs between the gantry's antenna
        # and the unit behind the windscreen, "BEEP!" in the air, Basil surprised at the side
        bas = os.path.relpath(os.path.abspath('../explained2/ep27/spr/basil_surprised.png'), T)
        body = (f'<g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1920" height="1080"/></g>'
                '<rect width="1920" height="330" fill="url(#top)"/><rect y="800" width="1920" height="280" fill="url(#bot)"/>'
                + wave_pair(c) +
                f'<image href="{bas}" x="1290" y="330" width="760" height="780"/>'
                '<text x="1110" y="600" text-anchor="middle" font-size="160" font-weight="700" class="out" stroke-width="30" fill="#ffd60a" transform="rotate(-9 1110 600)">BEEP!</text>'
                '<rect x="50" y="40" width="560" height="90" rx="45" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="330" y="101" text-anchor="middle" font-size="50" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                '<text x="1270" y="150" text-anchor="middle" font-size="124" font-weight="700" class="out" stroke-width="26" fill="#fff">NO STOPPING</text>'
                '<text x="1270" y="290" text-anchor="middle" font-size="118" font-weight="700" class="out" stroke-width="26" fill="#ffd60a">HOW DID IT PAY?!</text>'
                + banner(620, 1040, 'Radio magic?', 120, 5))
        W, Hh, out, sc = 1920, 1080, f'{E}/thumb_ep27erp.jpg', 'scale=1280:720'
    else:
        lines = c['white'] + [c['yellow']]; y = 170; ttl = ''
        for i, ln in enumerate(lines):
            fs = c['size'][i]; y += fs * 1.06
            ttl += f'<text x="540" y="{y:.0f}" text-anchor="middle" font-size="{fs}" font-weight="700" class="out" stroke-width="{fs * .2:.0f}" fill="{"#ffd60a" if i == len(lines) - 1 else "#fff"}">{ln}</text>'
        body = (f'<g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1080" height="1920"/></g>'
                f'<rect width="1080" height="{y + 120:.0f}" fill="url(#top)"/><rect y="1520" width="1080" height="400" fill="url(#bot)"/>'
                '<rect x="250" y="60" width="580" height="96" rx="48" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="540" y="125" text-anchor="middle" font-size="54" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                + (wave_pair(c, c.get('k', 1)) if 'A' in c else '')
                + (f'<text x="{c["beep"][0]}" y="{c["beep"][1]}" text-anchor="middle" font-size="{c["beep"][2]}" font-weight="700" class="out" stroke-width="{c["beep"][2] * .2:.0f}" fill="#ffd60a" transform="rotate(-9 {c["beep"][0]} {c["beep"][1]})">BEEP!</text>' if 'beep' in c else '')
                + ttl + banner(540, 1780, c['banner'], c['bs']))
        W, Hh, out, sc = 1080, 1920, f'{E}/thumb_{name}.jpg', 'scale=720:1280'
    open(f'{T}/{name}_thumb.html', 'w').write(HEAD.format(f=fonts, W=W, H=Hh) + body + '</svg></body></html>')
    subprocess.run(['node', 'shot.js', f'{T}/{name}_thumb.html', f'{T}/{name}_thumb.png', str(W), str(Hh)], check=True, env=env, capture_output=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{T}/{name}_thumb.png', '-vf', sc, '-q:v', '3', out], check=True)
    print('wrote', out, os.path.getsize(out) // 1024, 'KB')
