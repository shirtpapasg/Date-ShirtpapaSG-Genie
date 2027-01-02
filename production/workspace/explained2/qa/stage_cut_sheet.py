#!/usr/bin/env python3
"""stage_cut_sheet.py <video.mp4> <epdir> <shot_census.json> <out_prefix> [--per 12] [--w 400]

The CUT SHEET for the STAGED-SHOT method (29 Nov 2026; kit/stage.js): for every cut, the last frame BEFORE it and the first frame AFTER it,
side by side, with the shot numbers and sizes, and the LINE TIMING around the cut: the line that ended before it (who, when its last word
ended), the cut time, the line that starts after it (who, when its first word starts) and the gap the cut sits in. A cut inside a line is
marked in red. Writes <out_prefix>_1.jpg, _2.jpg, ... (--per cuts a sheet, 2 pairs a row)."""
import sys, json, subprocess, argparse, math, os
from PIL import Image, ImageDraw, ImageFont
ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('epdir'); ap.add_argument('census'); ap.add_argument('out')
ap.add_argument('--per', type=int, default=12); ap.add_argument('--w', type=int, default=400); ap.add_argument('--part', default='1')
a = ap.parse_args()
# the video's own frame rate (P4 EP22, 30 Nov: the Explained episodes render at 60 fps; a fixed 30 picked frames at half the time)
try: _r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', a.video], capture_output=True, text=True).stdout.strip().split('/'); FPS = float(_r[0]) / float(_r[1] if len(_r) > 1 else 1)
except Exception: FPS = 30
shots = json.load(open(a.census))['shots']; TL = json.load(open(os.path.join(a.epdir, f'tl_p{a.part}.json')))
NM = {'heart': 'Heart', 'pip': 'Pip', 'momo': 'Momo', 'basil': 'Basil', 'glitch': 'GLITCH', 'lim': 'Uncle Lim'}
lines = sorted([dict(id=i, who=TL['lines'][i]['who'], a=TL['lines'][i]['words'][0]['a'], b=TL['lines'][i]['words'][-1]['b']) for i in TL['order']], key=lambda L: L['a'])
W = a.w; H = W * 9 // 16
cuts = shots[1:]
need = sorted(set(k for s in cuts for k in (math.ceil(s['t0'] * FPS - 1e-6) - 1, math.ceil(s['t0'] * FPS - 1e-6))))
sel = '+'.join(f'eq(n\\,{f})' for f in need)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', f"select='{sel}',scale={W}:{H}", '-vsync', '0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
imgs = dict(zip(need, [Image.frombytes('RGB', (W, H), raw[i * W * H * 3:(i + 1) * W * H * 3]) for i in range(len(raw) // (W * H * 3))]))
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans'
try: font = ImageFont.truetype(F + '-Bold.ttf', 17); small = ImageFont.truetype(F + '.ttf', 15)
except Exception: font = small = ImageFont.load_default()
pairW, cap, cols = 2 * W + 8, 70, 2
for si in range(0, len(cuts), a.per):
    part = cuts[si:si + a.per]; rows = math.ceil(len(part) / cols)
    sheet = Image.new('RGB', (cols * (pairW + 20) + 20, rows * (H + cap + 18) + 18), (18, 14, 46)); d = ImageDraw.Draw(sheet)
    for j, s in enumerate(part):
        x = 20 + (j % cols) * (pairW + 20); y = 18 + (j // cols) * (H + cap + 18); t = s['t0']; k = math.ceil(t * FPS - 1e-6)
        prev = shots[s['i'] - 2]; inside = [L for L in lines if L['a'] < t < L['b']]
        pv = [L for L in lines if L['b'] <= t]; nx = [L for L in lines if L['a'] >= t]; pv = pv[-1] if pv else None; nx = nx[0] if nx else None
        col = (255, 90, 80) if inside else (255, 214, 90)
        d.text((x, y), f"CUT {s['i'] - 1} at {t:.2f} s   shot {prev['i']} {prev['kind']} -> shot {s['i']} {s['kind']}", font=font, fill=col)
        if inside: info = f"INSIDE {inside[0]['id']} ({inside[0]['a']:.2f}-{inside[0]['b']:.2f})"
        else: info = (f"{pv['id']} {NM.get(pv['who'], pv['who'])} ends {pv['b']:.2f}" if pv else "(start)") + f"  |  cut {t:.2f}  |  " + (f"{nx['id']} {NM.get(nx['who'], nx['who'])} starts {nx['a']:.2f}" if nx else "(end)") + (f"   gap {nx['a'] - pv['b']:.2f} s" if pv and nx else "")
        d.text((x, y + 22), info, font=small, fill=(235, 230, 255)); d.text((x, y + 42), f"after: {s['label'][:80]}", font=small, fill=(190, 180, 230))
        for m, kk in enumerate((k - 1, k)):
            if kk in imgs: sheet.paste(imgs[kk], (x + m * (W + 8), y + cap))
        d.rectangle([x + W + 8 - 2, y + cap - 2, x + 2 * W + 8 + 1, y + cap + H + 1], outline=col, width=3)
    sheet.save(f"{a.out}_{si // a.per + 1}.jpg", quality=int(os.environ.get("Q", 86))); print(f"{a.out}_{si // a.per + 1}.jpg", len(part), 'cuts')
