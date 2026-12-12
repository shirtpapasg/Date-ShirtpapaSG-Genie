"""ep25/thumb25.py (made from ep24/thumb24.py): EP25's three thumbnails, each from its own video's clean page (header, captions and key words
removed; ep25/thumb_hide25.js hides the small labels and, on povFuse, draws the thumbnail picture). Episode (script section 5, option A): the
povFuse moment, four bright hydrogen balls rushing together into the white-gold core with the warm bloom, Basil's grinning face cut in at the
side; the title "WHY DOES THE SUN" (white) "SHINE?!" (yellow) and the hook "It's NOT fire!" with a yellow border. 1920x1080 -> 1280x720 JPG.
Shorts (as EP24): the scene alone, the pill, a two-tone title and one hook line. 1080x1920 -> 720x1280 JPG. Big files live in /dev/shm/ep25/thumbs.
Nobody looks at the Sun in any of them, and the Sun has no flames.
    python3 ep25/thumb25.py              (from workspace/sau) -> ep25/thumb_ep25.jpg, ep25/thumb_short1.jpg, ep25/thumb_short2.jpg
    python3 ep25/thumb25.py ep25         only the named thumbnail(s)
    python3 ep25/thumb25.py probe NAME t1 t2 ...   stills of NAME's clean page into /dev/shm/ep25/thumbs"""
import json, os, subprocess, glob, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(H); E = 'ep25'; T = '/dev/shm/ep25/thumbs'; os.makedirs(T, exist_ok=True)
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip(), TMPDIR='/dev/shm/ep25/tmp')
os.makedirs('/dev/shm/ep25/tmp', exist_ok=True)
LIBS = f'common.js,geo_map.js,{E}/geo25.js,{E}/kid25.js,{E}/spr25.js,{E}/mouth25.js,{E}/lib25.js,buddy_motion.js,{E}/kit25.js,kit_fixes.js,{E}/scenes.js,{E}/scenes2.js,{E}/pov.js,{E}/thumb_hide25.js'
C = {'ep25': dict(at=76.0, W=1920, Hh=1080, tf='translate(-130 -40) scale(1.08)'),
     'short1': dict(at=20.0, tf='translate(540 980) scale(1.45) translate(-540 -960)', W=1080, Hh=1920, white=['THE SUN', "ISN'T ON"], yellow='FIRE?!', size=[124, 124, 150], banner='Why does it shine?', bs=84),
     'short2': dict(at=30.5, tf='translate(540 1000) scale(1.2) translate(-500 -984)', W=1080, Hh=1920, white=['CAN YOU LOOK', 'AT THE SUN WITH'], yellow='SUNGLASSES?', size=[104, 96, 118], banner='NEVER! 🚫', bs=96)}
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
    h = open(page).read(); open(page, 'w').write(h.replace('<g id="tag"', '<g id="tag" display="none"', 1))   # the blank tag pill would show as a dark dot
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
    if sys.argv[1:] and name not in sys.argv[1:]: continue   # python3 ep25/thumb25.py ep25 -> only that thumbnail
    bg = os.path.basename(still(name, c, [c['at']], f'{name}_bg')[0])
    if name == 'ep25':   # the episode (script section 5, option A): four hydrogen balls rushing into the white-gold core, Basil grinning
        bas = os.path.relpath(os.path.abspath('../explained2/ep27/spr/basil_laughing.png'), T)
        body = (f'<g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1920" height="1080"/></g>'
                '<rect width="1920" height="330" fill="url(#top)"/><rect y="800" width="1920" height="280" fill="url(#bot)"/>'
                f'<image href="{bas}" x="1300" y="330" width="740" height="760"/>'
                '<rect x="50" y="40" width="560" height="90" rx="45" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="330" y="101" text-anchor="middle" font-size="50" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                '<text x="1250" y="160" text-anchor="middle" font-size="122" font-weight="700" class="out" stroke-width="26" fill="#fff">WHY DOES THE SUN</text>'
                '<text x="1250" y="320" text-anchor="middle" font-size="160" font-weight="700" class="out" stroke-width="30" fill="#ffd60a">SHINE?!</text>'
                + banner(640, 1030, "It's NOT fire!", 124, 5))
        W, Hh, out, sc = 1920, 1080, f'{E}/thumb_ep25.jpg', 'scale=1280:720'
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
