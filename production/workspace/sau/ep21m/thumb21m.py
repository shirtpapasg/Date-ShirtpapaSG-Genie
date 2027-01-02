"""ep21m/thumb21m.py (made from ep24/thumb24.py): EP21's three thumbnails, each from a strong frame of that video's own page (header, captions and
key words removed). Episode (script section 5, option A): the record frame, the straight-sided rain gauge filled to the 24 cm mark beside a
30 cm school ruler, slanting rain behind, Basil's astonished face cut in at the side; the title "MONSOON" (white) "SURGE!" (yellow) and the
hook "24 cm of rain in ONE day?!" with a yellow border. 1920x1080 -> 1280x720 JPG. Shorts (as EP24): the scene alone, the pill, a two-tone
title and one hook line. 1080x1920 -> 720x1280 JPG. Big files live in /dev/shm/ep21m/thumbs.
    python3 ep21m/thumb21m.py              (from workspace/sau) -> ep21m/thumb_ep21m.jpg, ep21m/thumb_short1.jpg, ep21m/thumb_short2.jpg
    python3 ep21m/thumb21m.py ep21m        only the named thumbnail(s)
    python3 ep21m/thumb21m.py probe NAME t1 t2 ...   stills of NAME's clean page into /dev/shm/ep21m/thumbs"""
import json, os, subprocess, glob, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(H); E = 'ep21m'; T = '/dev/shm/ep21m/thumbs'; os.makedirs(T, exist_ok=True)
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip(), TMPDIR='/dev/shm/ep21m/tmp')
os.makedirs('/dev/shm/ep21m/tmp', exist_ok=True)
LIBS = f'common.js,geo_map.js,{E}/geo21m.js,{E}/kid21m.js,{E}/spr21m.js,{E}/mouth21m.js,{E}/lib21m.js,buddy_motion.js,{E}/kit21m.js,kit_fixes.js,{E}/scenes.js,{E}/scenes2.js,{E}/pov.js,{E}/mw21m.js,{E}/thumb_hide21m.js'   # 17 Dec: the same libraries as build.sh
REC = next(x['t0'] for x in json.load(open(f'{E}/{E}_tl.json'))['scenes'] if x['scene'] == 'record')   # 17 Dec: the record frame follows the timeline
C = {'ep21m': dict(at=REC + 13.36, W=1920, Hh=1080, tf='translate(-250 -60) scale(1.2)'),
     'short1': dict(at=22.6, tf='translate(540 1100) scale(1.04) translate(-540 -1080)', W=1080, Hh=1920, white=['SEA WATER TO', 'SINGAPORE'], yellow='RAIN?!', size=[104, 112, 130], banner='Ride a monsoon surge! 💨', bs=72),
     'short2': dict(at=25.2, tf='translate(540 1150) scale(1.18) translate(-540 -1080)', W=1080, Hh=1920, white=['24 CM OF RAIN', 'IN ONE'], yellow='DAY?!', size=[104, 112, 140], banner='Why flash floods happen', bs=72)}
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
if sys.argv[1:2] == ['probe']:
    n = sys.argv[2]; print(still(n, C[n], [float(x) for x in sys.argv[3:]], f'{n}_probe')); sys.exit()
for name, c in C.items():
    if sys.argv[1:] and name not in sys.argv[1:]: continue   # python3 ep21m/thumb21m.py ep21m -> only that thumbnail
    bg = os.path.basename(still(name, c, [c['at']], f'{name}_bg')[0])
    if name == 'ep21m':   # the episode (script section 5, option A): the rain gauge filled to 24 cm beside a school ruler, slanting rain, Basil astonished
        bas = os.path.relpath(os.path.abspath('../explained2/ep27/spr/basil_surprised.png'), T)
        body = (f'<g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1920" height="1080"/></g>'
                '<rect width="1920" height="330" fill="url(#top)"/><rect y="800" width="1920" height="280" fill="url(#bot)"/>'
                f'<image href="{bas}" x="1290" y="330" width="760" height="780"/>'
                '<rect x="50" y="40" width="560" height="90" rx="45" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="330" y="101" text-anchor="middle" font-size="50" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                '<text x="1290" y="170" text-anchor="middle" font-size="150" font-weight="700" class="out" stroke-width="30" fill="#fff">MONSOON</text>'
                '<text x="1290" y="330" text-anchor="middle" font-size="160" font-weight="700" class="out" stroke-width="30" fill="#ffd60a">SURGE!</text>'
                + banner(760, 1030, '24 cm of rain in ONE day?!', 104, 3))
        W, Hh, out, sc = 1920, 1080, f'{E}/thumb_ep21m.jpg', 'scale=1280:720'
    else:
        lines = c['white'] + [c['yellow']]; y = 170; ttl = ''
        for i, ln in enumerate(lines):
            fs = c['size'][i]; y += fs * 1.06
            ttl += f'<text x="540" y="{y:.0f}" text-anchor="middle" font-size="{fs}" font-weight="700" class="out" stroke-width="{fs * .2:.0f}" fill="{"#ffd60a" if i == len(lines) - 1 else "#fff"}">{ln}</text>'
        body = (f'<g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1080" height="1920"/></g>'
                f'<rect width="1080" height="{y + 120:.0f}" fill="url(#top)"/><rect y="1520" width="1080" height="400" fill="url(#bot)"/>'
                '<rect x="250" y="60" width="580" height="96" rx="48" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="540" y="125" text-anchor="middle" font-size="54" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                + ttl + banner(540, 1780, c['banner'], c['bs']))
        W, Hh, out, sc = 1080, 1920, f'{E}/thumb_{name}.jpg', 'scale=720:1280'
    open(f'{T}/{name}_thumb.html', 'w').write(HEAD.format(f=fonts, W=W, H=Hh) + body + '</svg></body></html>')
    subprocess.run(['node', 'shot.js', f'{T}/{name}_thumb.html', f'{T}/{name}_thumb.png', str(W), str(Hh)], check=True, env=env, capture_output=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{T}/{name}_thumb.png', '-vf', sc, '-q:v', '3', out], check=True)
    print('wrote', out, os.path.getsize(out) // 1024, 'KB')
