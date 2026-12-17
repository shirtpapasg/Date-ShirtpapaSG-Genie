"""ep22/thumb22.py: EP22's three thumbnails, each from a strong frame of that video's own page (header, captions and key words removed).
Episode (script section 5, option A): the cold open (East Coast Park at night, the grown-up pointing up, the family and the three buddies on the mat),
a big bright yellow streak drawn across the starry sky, the series pill, "SHOOTING STAR" (white) "or SPACE DUST?!" (yellow), and the hook
"Ride inside one!" with a yellow border. 1920x1080 -> 1280x720 JPG.
Shorts (as ep20/thumb20.py): the scene alone, the pill, a two-tone title and one hook line, words clear of faces. 1080x1920 -> 720x1280 JPG.
Big files live in /dev/shm/ep22/thumbs.
    python3 ep22/thumb22.py              (from workspace/sau) -> ep22/thumb_ep22.jpg, ep22/thumb_short1.jpg, ep22/thumb_short2.jpg
    python3 ep22/thumb22.py probe NAME t1 t2 ...   stills of NAME's clean page into /dev/shm/ep22/thumbs"""
import json, os, subprocess, glob, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(H); E = 'ep22'; T = '/dev/shm/ep22/thumbs'; os.makedirs(T, exist_ok=True)
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip(), TMPDIR='/dev/shm/ep22/tmp')
os.makedirs('/dev/shm/ep22/tmp', exist_ok=True)
LIBS = f'common.js,geo_map.js,{E}/geo22.js,{E}/kid22.js,{E}/spr22.js,{E}/mouth22.js,{E}/lib22.js,buddy_motion.js,{E}/kit22.js,kit_fixes.js,{E}/scenes.js,{E}/scenes2.js,{E}/pov.js,{E}/mw22.js'   # as ep22/build.sh
def _t(name, key, k, d):   # a frame time from the video's own timeline (segment or scene start/end + d), so a re-voice keeps the same picture
    tl = json.load(open(f'{E}/{name}_tl.json')); L = tl['segs'] if k in ('t0s', 't1s') else tl['scenes']; f = 'scene' if L is tl['scenes'] else 'id'
    x = next(v for v in L if v[f] == key); return round(x['t0' if k in ('t0', 't0s') else 't1'] + d, 2)
C = {'ep22': dict(at=_t('ep22', 'c0', 't0s', 3.4), W=1920, Hh=1080, tf='translate(960 1010) scale(1.32) translate(-1010 -1000)'),
     'short1': dict(at=_t('short1', 'povEntry', 't1', -1.46), tf='translate(540 1060) scale(1.25) translate(-540 -960)', W=1080, Hh=1920, white=['A SHOOTING STAR', "ISN'T A STAR?!"], yellow='RIDE INSIDE ONE!', size=[100, 100, 104], banner='It glows! ☄️', bs=92),
     'short2': dict(at=_t('short2', 'coldOpen', 't0', 1.59), tf='translate(540 1900) scale(1.6) translate(-560 -1450)', W=1080, Hh=1920, white=['HOW TO SEE A', 'SHOOTING STAR'], yellow='FROM SINGAPORE!', size=[104, 104, 100], banner='Here is how! ✨', bs=92)}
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
    h = open(page).read(); open(page, 'w').write(h.replace('<head>', '<head><script>window.THUMB = 1</script>', 1))   # pov.js hides the inset row for the thumbnail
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
    if name == 'ep22':   # the episode (option A): the close frame, a big bright streak across the sky, the two-tone title, the hook along the bottom
        body = (f'<g transform="{c.get("tf", "")}"><image href="{bg}" x="0" y="0" width="1920" height="1080"/></g>'
                '<defs><linearGradient id="sk" gradientUnits="userSpaceOnUse" x1="925" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffd60a" stop-opacity="0"/>'
                '<stop offset=".6" stop-color="#ffd60a" stop-opacity=".75"/><stop offset=".93" stop-color="#fff1a8"/><stop offset="1" stop-color="#fffdf0"/></linearGradient></defs>'
                '<rect width="1920" height="470" fill="url(#top)"/><rect y="800" width="1920" height="280" fill="url(#bot)"/>'
                '<g transform="translate(1090 560) rotate(-31.3)"><path d="M0 0 L925 -70 L925 70 Z" fill="url(#sk)" opacity=".45" style="filter:blur(18px)"/>'
                '<path d="M0 -15 L925 -2 L925 2 L0 15 A15 15 0 0 1 0 -15 Z" fill="url(#sk)"/><circle r="34" fill="#ffd60a" opacity=".5" style="filter:blur(12px)"/><circle r="13" fill="#fffdf0"/></g>'
                '<rect x="50" y="40" width="560" height="90" rx="45" fill="#1b1b3a" stroke="#fff" stroke-width="5"/>'
                '<text x="330" y="101" text-anchor="middle" font-size="50" font-weight="700" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text>'
                '<text x="60" y="300" font-size="170" font-weight="700" class="out" stroke-width="32" fill="#fff">SHOOTING STAR</text>'
                '<text x="60" y="470" font-size="170" font-weight="700" class="out" stroke-width="32" fill="#ffd60a">or SPACE DUST?!</text>'
                + banner(960, 1030, 'Ride inside one! ☄️', 110, 5))
        W, Hh, out, sc = 1920, 1080, f'{E}/thumb_ep22.jpg', 'scale=1280:720'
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
