#!/usr/bin/env python3
"""cut_sheet.py <video.mp4> <epdir> <out_prefix> [--t0 0] [--t1 120] [--per 24] [--w 300]

The CUT SHEET for a review (the cut-based director, 28 Nov 2026): for every cut in the director's shot list (<epdir>/director_p1.js)
between --t0 and --t1, the last frame BEFORE the cut and the first frame AFTER it, side by side, with the time, who speaks after the cut
and the new framing. So a reviewer can see each cut land on the right speaker with good framing. Writes <out_prefix>_1.jpg, _2.jpg, ...
(--per cuts a sheet, 3 pairs a row)."""
import sys, re, json, subprocess, argparse, math, os
from PIL import Image, ImageDraw, ImageFont
ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('epdir'); ap.add_argument('out')
ap.add_argument('--t0', type=float, default=0); ap.add_argument('--t1', type=float, default=120); ap.add_argument('--per', type=int, default=24); ap.add_argument('--w', type=int, default=300)
a = ap.parse_args(); FPS = 30
src = open(os.path.join(a.epdir, 'director_p1.js')).read()
SH = json.loads(re.search(r'window\.DIRSHOTS = (\[.*?\]);\n', src, re.S).group(1)); LB = json.loads(re.search(r'window\.DIRLABELS = (\[.*?\]);\n', src, re.S).group(1))
cuts = [(S[0], LB[i]) for i, S in enumerate(SH) if i > 0 and a.t0 <= S[0] <= a.t1]
W = a.w; H = W * 9 // 16
def grab(frames):
    """the frames (by number) as PIL images, one ffmpeg pass"""
    sel = '+'.join(f'eq(n\\,{f})' for f in frames)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', f"select='{sel}',scale={W}:{H}", '-vsync', '0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    n = len(raw) // (W * H * 3); return [Image.frombytes('RGB', (W, H), raw[i * W * H * 3:(i + 1) * W * H * 3]) for i in range(n)]
need = []
for t, _ in cuts: k = math.ceil(t * FPS - 1e-6); need += [k - 1, k]
need = sorted(set(need)); imgs = dict(zip(need, grab(need)))
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15); small = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
except Exception: font = small = ImageFont.load_default()
pairW, cap = 2 * W + 6, 40; cols = 3
for si in range(0, len(cuts), a.per):
    part = cuts[si:si + a.per]; rows = math.ceil(len(part) / cols)
    sheet = Image.new('RGB', (cols * (pairW + 16) + 16, rows * (H + cap + 14) + 14), (18, 14, 46)); d = ImageDraw.Draw(sheet)
    for j, (t, lab) in enumerate(part):
        k = math.ceil(t * FPS - 1e-6); x = 16 + (j % cols) * (pairW + 16); y = 14 + (j // cols) * (H + cap + 14)
        if k - 1 in imgs: sheet.paste(imgs[k - 1], (x, y + cap))
        if k in imgs: sheet.paste(imgs[k], (x + W + 6, y + cap))
        d.rectangle([x + W + 6, y + cap, x + 2 * W + 6, y + cap + H], outline=(255, 214, 10), width=3)
        mm, ss = divmod(t, 60); who = lab[2] if len(lab) > 2 else '-'
        d.text((x, y + 2), f'CUT {int(mm)}:{ss:05.2f}   before | after  (speaking: {who})', fill=(255, 214, 10), font=font)
        d.text((x, y + 21), (lab[0] or '')[:70], fill=(230, 230, 240), font=small)
    sheet.save(f'{a.out}_{si // a.per + 1}.jpg', quality=82)
    print(f'{a.out}_{si // a.per + 1}.jpg: {len(part)} cuts')
