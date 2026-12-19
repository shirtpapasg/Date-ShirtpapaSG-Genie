"""ep28xmas/thumb28.py: EP25's three thumbnails (folder and file ids stay ep28x*), each from a strong frame of that video's own page (header, captions and key words removed).
Episode: a split image. Left, cold, snowy New York (FIX 17 Dec, round 2: the snowy park outside the New York window, its bare tree, the snowy
fir and the city behind, falling snow, Pip in the snow; the old frame time had drifted onto the beach); right, hot Singapore
(Basil on the beach under the Sun, an orange tint). "COLD" and "HOT", place pills, the series pill (FIX 17 Dec: smaller and higher, clear of COLD / HOT), and the hook "Same day?!" with a yellow border across the seam. 1920x1080 -> 1280x720 JPG.
Shorts (as ep19/thumb_shorts19.py): the scene alone, the pill, a two-tone title and one hook line, words clear of faces. 1080x1920 -> 720x1280 JPG.
Big files live in /dev/shm/ep28xmas/thumbs.
    python3 ep28xmas/thumb28.py              (from workspace/sau) -> ep28xmas/thumb_ep28x.jpg, ep28xmas/thumb_short1.jpg, ep28xmas/thumb_short2.jpg
    python3 ep28xmas/thumb28.py probe NAME t1 t2 ...   stills of NAME's clean page into /dev/shm/ep28xmas/thumbs"""
import json, os, subprocess, glob, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(H); E = 'ep28xmas'; T = '/dev/shm/ep28xmas/thumbs'; os.makedirs(T, exist_ok=True)
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip(), TMPDIR='/dev/shm/ep28xmas/tmp')
os.makedirs('/dev/shm/ep28xmas/tmp', exist_ok=True)
LIBS = f'common.js,geo_map.js,{E}/geo28.js,{E}/kid28.js,{E}/spr28.js,{E}/mouth28.js,{E}/lib28.js,buddy_motion.js,{E}/kit28.js,{E}/draw28.js,kit_fixes.js,{E}/scenes.js,{E}/scenes2.js,{E}/pov.js,{E}/mx25.js,{E}/tour25.js'   # as build.sh
C = {'ep28x': dict(at=[6.0, 301.0], W=1920, Hh=1080),   # 6.0 s Basil on the beach (cold open), 301 s the snowy New York park (fir scene)
     'short1': dict(at=36.0, tf='translate(540 1150) scale(1.15) translate(-540 -955)', W=1080, Hh=1920, white=['HOT IN SINGAPORE,', 'COLD IN NEW YORK?'], yellow='SAME SUN!', size=[92, 92, 124], banner='Spot the tilt! 🌍', bs=80),
     'short2': dict(at=17.5, tf='translate(520 1125) scale(1.0) translate(-540 -1030)', W=1080, Hh=1920, white=['WHO GETS', 'CHRISTMAS DAY'], yellow='FIRST?', size=[110, 110, 150], banner='An island wins! 🏝️', bs=72)}
fonts = os.path.relpath(f'{H}/fonts/node_modules/@fontsource/fredoka/files', T)
HEAD = '''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Fredoka;font-weight:700;src:url({f}/fredoka-latin-700-normal.woff2)}}
html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden;background:#000}} text{{font-family:Fredoka,sans-serif}} .out{{paint-order:stroke;stroke:#1b1b3a;stroke-linejoin:round}}
</style></head><body><svg width="{W}" height="{H}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="bot" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="ice" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4361ee" stop-opacity=".35"/><stop offset="1" stop-color="#4361ee" stop-opacity="0"/></linearGradient>
<linearGradient id="warm" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ff9e00" stop-opacity=".35"/><stop offset="1" stop-color="#ff9e00" stop-opacity="0"/></linearGradient>
<clipPath id="L"><polygon points="0,0 1010,0 910,1080 0,1080"/></clipPath><clipPath id="R"><polygon points="1010,0 1920,0 1920,1080 910,1080"/></clipPath></defs>'''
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
    import random; random.seed(21)
    pts = [(random.uniform(20, 940), random.uniform(380, 1060), random.uniform(5, 12)) for _ in range(80)]
    SNOW = ''.join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="#fff" opacity=".9"/>' for x, y, r in pts if not (x < 430 and y > 590))   # none on Pip
    SNOW += ''.join(f'<text x="{x}" y="{y}" font-size="{f}" fill="#fff" text-anchor="middle">❄</text>' for x, y, f in [(90, 480, 70), (470, 540, 60), (740, 1010, 56), (900, 330, 48)])
    if name == 'ep28x':   # the episode: a split, cold New York (Pip in the snow) | hot Singapore (Basil in the sun); "Same day?!" across the seam
        fs = [os.path.basename(x) for x in still(name, c, c['at'], f'{name}_bg')]; br = [f for f in fs if '0006.0' in f][0]; park = [f for f in fs if '0301.0' in f][0]
        import shutil; shutil.copy(f'{H}/../explained2/ep27/spr/pip_surprised.png', f'{T}/pip_thumb.png')
        body = ('<g clip-path="url(#L)"><linearGradient id="nysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ea6c2"/><stop offset="1" stop-color="#c8d4e2"/></linearGradient>'
                '<rect width="1010" height="1080" fill="#c8d4e2"/><g transform="translate(-193 291.6) scale(.73)"><image href="%s" x="0" y="0" width="1920" height="1080"/></g>'
                '<rect width="1010" height="428" fill="url(#nysky)"/><rect y="1068" width="1010" height="12" fill="#f8fafc"/>'
                '<path d="M0 790 Q70 770 130 840 Q185 905 170 1080 L0 1080 Z" fill="#f8fafc" stroke="#d6deea" stroke-width="6"/>'   # a snowbank over Momo's edge
                '<image href="pip_thumb.png" x="8" y="680" width="330" height="401"/>'
                '<rect width="1010" height="1080" fill="url(#ice)"/>SNOWTOKEN</g>'
                '<g clip-path="url(#R)"><rect x="900" width="1020" height="1080" fill="#6bcff3"/><g transform="translate(650 240) scale(.78)"><image href="%s" x="0" y="0" width="1920" height="1080"/><rect y="1071" width="1920" height="9" fill="#e9c98f"/></g>'
                '<rect x="900" width="1020" height="1080" fill="url(#warm)"/></g>'
                '<path d="M1010 0 L910 1080" stroke="#fff" stroke-width="16"/><path d="M1010 0 L910 1080" stroke="#1b1b3a" stroke-width="5"/>'
                '<rect width="1920" height="290" fill="url(#top)"/>'
                '<text x="400" y="264" text-anchor="middle" font-size="196" font-weight="700" class="out" stroke-width="32" fill="#caf0f8">COLD</text>'
                '<text x="1400" y="264" text-anchor="middle" font-size="196" font-weight="700" class="out" stroke-width="32" fill="#ffd60a">HOT</text>'
                '<rect x="165" y="294" width="470" height="80" rx="40" fill="#4361ee" stroke="#fff" stroke-width="5"/><text x="400" y="349" text-anchor="middle" font-size="44" font-weight="700" fill="#fff">NEW YORK</text>'
                '<rect x="1165" y="294" width="470" height="80" rx="40" fill="#e85d04" stroke="#fff" stroke-width="5"/><text x="1400" y="349" text-anchor="middle" font-size="44" font-weight="700" fill="#fff">SINGAPORE</text>'
                '<rect x="630" y="16" width="660" height="70" rx="35" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="960" y="65" text-anchor="middle" font-size="40" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan> · EP25</text>'
                % (park, br) + banner(935, 236, 'Same day?!', 80, 3)).replace('SNOWTOKEN', SNOW)
        W, Hh, out, sc = 1920, 1080, f'{E}/thumb_ep28x.jpg', 'scale=1280:720'
        open(f'{T}/{name}_thumb.html', 'w').write(HEAD.format(f=fonts, W=W, H=Hh) + body + '</svg></body></html>')
        subprocess.run(['node', 'shot.js', f'{T}/{name}_thumb.html', f'{T}/{name}_thumb.png', str(W), str(Hh)], check=True, env=env, capture_output=True)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{T}/{name}_thumb.png', '-vf', sc, '-q:v', '3', out], check=True)
        print('wrote', out, os.path.getsize(out) // 1024, 'KB'); continue
    bg = os.path.basename(still(name, c, [c['at']], f'{name}_bg')[0])
    if False:
        pass
    else:
        lines = c['white'] + [c['yellow']]; y = 170; ttl = ''
        for i, ln in enumerate(lines):
            fs = c['size'][i]; y += fs * 1.06
            ttl += f'<text x="540" y="{y:.0f}" text-anchor="middle" font-size="{fs}" font-weight="700" class="out" stroke-width="{fs * .2:.0f}" fill="{"#ffd60a" if i == len(lines) - 1 else "#fff"}">{ln}</text>'
        body = (f'<g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1080" height="1920"/></g>'
                f'<rect width="1080" height="{y + 120:.0f}" fill="url(#top)"/><rect y="1520" width="1080" height="400" fill="url(#bot)"/>'
                '<rect x="140" y="60" width="800" height="96" rx="48" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="540" y="125" text-anchor="middle" font-size="54" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan> · EP25</text>'
                + ttl + banner(540, 1780, c['banner'], c['bs']))
        W, Hh, out, sc = 1080, 1920, f'{E}/thumb_{name}.jpg', 'scale=720:1280'
    open(f'{T}/{name}_thumb.html', 'w').write(HEAD.format(f=fonts, W=W, H=Hh) + body + '</svg></body></html>')
    subprocess.run(['node', 'shot.js', f'{T}/{name}_thumb.html', f'{T}/{name}_thumb.png', str(W), str(Hh)], check=True, env=env, capture_output=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{T}/{name}_thumb.png', '-vf', sc, '-q:v', '3', out], check=True)
    print('wrote', out, os.path.getsize(out) // 1024, 'KB')
