"""ep24/thumb24.py: EP24 v2's three thumbnails, each from its own video's clean page (header, captions and key words removed).
Episode: the used-fuel pool glowing blue (real Cherenkov light, at its brightest), the buddies in their bubbles; the series pill, the title "IS NUCLEAR WASTE"
(white) "REALLY WASTE?!" (yellow) and the hook "It glows BLUE?!" with a yellow border. 1920x1080 -> 1280x720 JPG.
Shorts: the scene alone, the pill, a two-tone title and one hook line, words clear of faces. 1080x1920 -> 720x1280 JPG.
All words sit 40 px or more from every edge, in the final 1280x720 / 720x1280 JPGs too (18 Dec: 60 px or more at full size); the page's progress bar is pushed off the bottom edge (no dark strip).
Big files live in /dev/shm/ep24/thumbs.
    python3 ep24/thumb24.py              (from workspace/sau) -> ep24/thumb_ep24.jpg, ep24/thumb_short1.jpg, ep24/thumb_short2.jpg
    python3 ep24/thumb24.py probe NAME t1 t2 ...   stills of NAME's clean page into /dev/shm/ep24/thumbs"""
import json, os, subprocess, glob, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(H); E = 'ep24'; T = '/dev/shm/ep24/thumbs'; os.makedirs(T, exist_ok=True)
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip(), TMPDIR='/dev/shm/ep24/tmpt')
os.makedirs('/dev/shm/ep24/tmpt', exist_ok=True)
LIBS = f'common.js,geo_map.js,{E}/geo24.js,{E}/kid24.js,{E}/spr24.js,{E}/mouth24.js,{E}/lib24.js,buddy_motion.js,{E}/kit24.js,kit_fixes.js,{E}/scenes.js,{E}/scenes2.js,{E}/pov.js,{E}/mw24.js,{E}/thumb_hide24.js'
C = {'ep24': dict(at=192.15, W=1920, Hh=1080),
     'short1': dict(at=19.2, tf='translate(0 250)', under='#bcd8ea', W=1080, Hh=1920, white=['IS NUCLEAR WASTE'], yellow='REALLY WASTE?', size=[98, 116], banner='Count the squares!', bs=84),
     'short2': dict(at=13.0, tf='translate(540 1075) scale(1.08) translate(-540 -1000)', W=1080, Hh=1920, white=['WHY IS USED FUEL'], yellow='UNDER WATER?', size=[104, 124], banner='It glows blue!', bs=88)}
for n, d in (('ep24', .25), ('short2', .3)):   # 18 Dec (checker: the thumbnails promised a glow they did not show): the moment Basil says "blue", when the pool glows brightest
    C[n]['at'] = round(json.load(open(f'{E}/{n}_tl.json'))['cues']['j5h']['blue'] + d, 2)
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
def clean_page(name, W, Hh, extra=False):   # the video's own page and timeline, with no header, captions or key words, so its real cues drive the scene
    seg = json.load(open(f'{E}/{name}_segments.json')); seg['title'] = ' '; seg['tag'] = ' '; json.dump(seg, open(f'{T}/{name}_segments.json', 'w'))
    tl = json.load(open(f'{E}/{name}_tl.json')); tl['caps'] = []; tl['kws'] = []; json.dump(tl, open(f'{T}/{name}_tl.json', 'w'))
    page = f'{E}/_thumb_{name}_page.html'
    subprocess.run(['python3', 'build_page.py', f'{T}/{name}_segments.json', f'{T}/{name}_tl.json', LIBS + (f',{E}/thumbscene24.js' if extra else ''), page, f'{W}x{Hh}'], check=True, capture_output=True)
    h = open(page).read(); open(page, 'w').write(h.replace('<g id="tag"', '<g id="tag" display="none"', 1))   # the blank tag pill would show as a dark dot
    return page
def still(name, c, times, prefix):
    page = clean_page(name, c['W'], c['Hh'], c.get('extra', False))
    for f in glob.glob(f'{T}/{prefix}_*'): os.remove(f)
    r = subprocess.run(['node', 'stills.js', page, f'{T}/{prefix}', str(c['W']), str(c['Hh'])] + [str(x) for x in times], capture_output=True, text=True, env=env)
    os.remove(page); print(r.stdout.strip()[-200:], r.stderr.strip()[-300:])
    return sorted(glob.glob(f'{T}/{prefix}_*'))
if sys.argv[1:2] == ['probe']:
    n = sys.argv[2]; print(still(n, C[n], [float(x) for x in sys.argv[3:]], f'{n}_probe')); sys.exit()
for name, c in C.items():
    bg = os.path.basename(still(name, c, [c['at']], f'{name}_bg')[0])
    if name == 'ep24':   # the episode: 16:9, the title across the top right (clear of Momo's bubble), the hook along the bottom
        body = (f'<g transform="translate(960 0) scale(1.014) translate(-960 0)"><image href="{bg}" x="0" y="0" width="1920" height="1080"/></g>'
                '<rect width="1920" height="420" fill="url(#top)" opacity=".45"/>'
                '<rect x="50" y="40" width="560" height="90" rx="45" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="330" y="101" text-anchor="middle" font-size="50" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                '<text x="1830" y="200" text-anchor="end" font-size="124" font-weight="700" class="out" stroke-width="26" fill="#fff">IS NUCLEAR WASTE</text>'
                '<text x="1830" y="380" text-anchor="end" font-size="164" font-weight="700" class="out" stroke-width="32" fill="#ffd60a">REALLY WASTE?!</text>'
                + banner(1180, 960, 'It glows BLUE?!', 112, 5))
        W, Hh, out, sc = 1920, 1080, f'{E}/thumb_ep24.jpg', 'scale=1280:720'
    else:
        lines = c['white'] + [c['yellow']]; y = 170; ttl = ''
        for i, ln in enumerate(lines):
            fs = c['size'][i]; y += fs * 1.06
            ttl += f'<text x="540" y="{y:.0f}" text-anchor="middle" font-size="{fs}" font-weight="700" class="out" stroke-width="{fs * .2:.0f}" fill="{"#ffd60a" if i == len(lines) - 1 else "#fff"}">{ln}</text>'
        body = (f'<rect width="1080" height="1920" fill="{c.get("under", "#06305f")}"/><g transform="translate(540 0) scale(1.014) translate(-540 0)"><g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1080" height="1920"/></g></g>'   # 18 Dec: the page's progress bar is pushed off the bottom edge (no dark strip)
                f'<rect width="1080" height="{y + 120:.0f}" fill="url(#top)"/><rect y="1520" width="1080" height="400" fill="url(#bot)" opacity=".3"/>'
                '<rect x="250" y="60" width="580" height="96" rx="48" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="540" y="125" text-anchor="middle" font-size="54" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                + ttl + banner(540, 1780, c['banner'], c['bs']))
        W, Hh, out, sc = 1080, 1920, f'{E}/thumb_{name}.jpg', 'scale=720:1280'
    open(f'{T}/{name}_thumb.html', 'w').write(HEAD.format(f=fonts, W=W, H=Hh) + body + '</svg></body></html>')
    subprocess.run(['node', 'shot.js', f'{T}/{name}_thumb.html', f'{T}/{name}_thumb.png', str(W), str(Hh)], check=True, env=env, capture_output=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{T}/{name}_thumb.png', '-vf', sc, '-q:v', '3', out], check=True)
    print('wrote', out, os.path.getsize(out) // 1024, 'KB')
