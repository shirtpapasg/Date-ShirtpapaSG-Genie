"""Cut a three-view part sheet (front, side, back in a row) into three square 1024 px pictures on white.
Usage: python3 split_sheet.py SHEET OUT_PREFIX   -> OUT_PREFIX_front.png, _side.png, _back.png"""
import sys
import numpy as np
from PIL import Image
src, pre = sys.argv[1:3]
im = Image.open(src).convert('RGBA'); im = Image.alpha_composite(Image.new('RGBA', im.size, 'white'), im).convert('RGB')
ink = np.asarray(im).astype(int).min(2) < 235; cs = ink.sum(0)
runs = []; s = None
for x, c in enumerate(cs > 2):
    if c and s is None: s = x
    if not c and s is not None:
        if x - s > 20: runs.append([s, x])
        s = None
if s is not None: runs.append([s, len(cs)])
m = [runs[0]]
for r in runs[1:]:
    if r[0] - m[-1][1] < 12: m[-1][1] = r[1]
    else: m.append(r)
while len(m) < 3:                      # two views touch: cut the widest run at its emptiest column near the middle
    i = max(range(len(m)), key=lambda k: m[k][1] - m[k][0]); a, b = m[i]
    lo, hi = int(a + 0.3 * (b - a)), int(a + 0.7 * (b - a)); c = lo + int(np.argmin(cs[lo:hi]))
    m[i:i+1] = [[a, c], [c + 1, b]]
rows = np.where(ink.sum(1) > 2)[0]; y0, y1 = rows[0], rows[-1]; H = y1 - y0; pad = int(H * 0.08)
for (x0, x1), v in zip(m, ('front', 'side', 'back')):
    xs = np.where(ink[y0:y1+1, x0:x1].sum(0) > 0)[0]; x0, x1 = x0 + xs[0], x0 + xs[-1] + 1
    w = x1 - x0; side = max(w, H) + 2 * pad; c = Image.new('RGB', (side, side), 'white')
    c.paste(im.crop((x0, y0, x1, y1 + 1)), ((side - w) // 2, (side - H) // 2)); c.resize((1024, 1024), Image.LANCZOS).save(f'{pre}_{v}.png')
print(src, m)
