"""ep20/thumb20.py: EP20's three thumbnails, each from a strong frame of that video's own page (header, captions and key words removed).
Episode (script section 5, option A): the cold-open frame, the three buddies lit purple by the glowing phone and the Sure-O-Matic robot;
the series pill, a big tilted stamp "TRUE" (white) "or FAKE?" (yellow), and the hook "Who checked it?" with a yellow border. 1920x1080 -> 1280x720 JPG.
Shorts (as ep19/thumb_shorts19.py): the scene alone, the pill, a two-tone title and one hook line, words clear of faces. 1080x1920 -> 720x1280 JPG.
Big files live in /dev/shm/ep20/thumbs.
    python3 ep20/thumb20.py              (from workspace/sau) -> ep20/thumb_ep20.jpg, ep20/thumb_short1.jpg, ep20/thumb_short2.jpg
    python3 ep20/thumb20.py probe NAME t1 t2 ...   stills of NAME's clean page into /dev/shm/ep20/thumbs"""
import json, os, subprocess, glob, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(H); E = 'ep20'; T = '/dev/shm/ep20/thumbs'; os.makedirs(T, exist_ok=True)
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip(), TMPDIR='/dev/shm/ep20/tmp')
os.makedirs('/dev/shm/ep20/tmp', exist_ok=True)
LIBS = f'common.js,geo_map.js,{E}/geo20.js,{E}/kid20.js,{E}/spr20.js,{E}/mouth20.js,{E}/lib20.js,{E}/kit20.js,{E}/scenes.js,{E}/scenes2.js,{E}/pov.js'
C = {'ep20': dict(at=17.6, W=1920, Hh=1080, tf='translate(960 600) scale(1.06) translate(-960 -600)'),
     'short1': dict(at=4.04, tf='translate(0 110)', W=1080, Hh=1920, white=['CAN AI SOUND', 'TOTALLY SURE...'], yellow='AND BE WRONG?', size=[104, 104, 118], banner='It just guesses! 🎲', bs=76),
     'short2': dict(at=9.5, tf='translate(540 1170) scale(1.08) translate(-540 -1080)', W=1080, Hh=1920, white=['WRAP ICE IN', 'A CLOTH:'], yellow='FASTER OR SLOWER?', size=[104, 104, 96], banner='Do a fair test! 🧊', bs=80)}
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
    bg = os.path.basename(still(name, c, [c['at']], f'{name}_bg')[0])
    if name == 'ep20':   # the episode: 16:9, the stamp over the dark wall above the buddies, the hook along the bottom
        body = (f'<g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1920" height="1080"/></g>'
                '<rect width="1920" height="1080" fill="url(#glow)" style="mix-blend-mode:screen"/><rect width="1920" height="300" fill="url(#top)"/><rect y="780" width="1920" height="300" fill="url(#bot)"/>'
                '<rect x="50" y="40" width="560" height="90" rx="45" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="330" y="101" text-anchor="middle" font-size="50" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                '<g transform="translate(690 290) rotate(-6)">'
                '<rect x="-440" y="-165" width="880" height="330" rx="36" fill="#1b1b3a" fill-opacity=".93" stroke="#ff4d6d" stroke-width="14"/>'
                '<rect x="-414" y="-139" width="828" height="278" rx="24" fill="none" stroke="#ff4d6d" stroke-width="5" stroke-dasharray="26 14"/>'
                '<text x="0" y="50" text-anchor="middle" font-size="150" font-weight="700" class="out" stroke-width="28">'
                '<tspan fill="#fff">TRUE</tspan> <tspan fill="#ffd60a">or FAKE?</tspan></text></g>'
                + banner(960, 1020, 'Who checked it?', 116, 5))
        W, Hh, out, sc = 1920, 1080, f'{E}/thumb_ep20.jpg', 'scale=1280:720'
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
