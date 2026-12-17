# Measure a front / side / back turnaround sheet (side view facing right) into model units.
# Prints, for each height, the silhouette's left/right extents in the front and side panels, with the
# turquoise spikes and the white background excluded, plus where the eye, mouth line and cream areas sit.
import sys, json, numpy as np
from PIL import Image, ImageFilter
a = np.array(Image.open(sys.argv[1]).convert('RGB')).astype(int); H, W, _ = a.shape
r, g, b = a[..., 0], a[..., 1], a[..., 2]
white = (a.min(axis=2) > 205)
_m = Image.fromarray((~white*255).astype('uint8')).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5))      # drop faint specks in the background
white = ~(np.array(_m) > 0)
spike = (g - r > 70) & (b - r > 50) & (g > 120)                 # bright turquoise
dark = (a.sum(axis=2) < 200)                                     # outline, pupils
# the dark outline round a spike counts as spike too: grow the spike mask a little
spike = np.array(Image.fromarray((spike*255).astype('uint8')).filter(ImageFilter.MaxFilter(9))) > 0
spike &= ~((r > 100) & (g - r < 45) & (r < 190))      # ...but never the sage skin itself
cream = (r > 200) & (g > 195) & (b > 150) & (b < 225) & ~white
solid = ~white
panels = {'front': (0, W//3), 'side': (W//3, 2*W//3), 'back': (2*W//3, W)}
out = {}
for nm, (x0, x1) in panels.items():
    s = solid[:, x0:x1]; rows = np.where(s.sum(axis=1) > 3)[0]; top, bot = rows.min(), rows.max()
    body = s & ~spike[:, x0:x1]
    # top of the head without spikes: first row where non-spike pixels are wide
    nb = body.sum(axis=1); htop = next(y for y in range(top, bot) if nb[y] > 150)
    out[nm] = dict(x0=x0, top=int(top), head_top=int(htop), ground=int(bot))
    prof = []
    for y in range(htop, bot, 6):
        xs = np.where(body[y])[0]
        if len(xs) < 4: continue
        # longest run (ignores the separate tail to the side)
        runs = []; st = xs[0]; pv = xs[0]
        for x in xs[1:]:
            if x > pv + 70: runs.append((st, pv)); st = x      # bridge the eyes and highlights, but not the gap to the tail
            pv = x
        runs.append((st, pv)); L = max(runs, key=lambda t: t[1] - t[0])
        cr = np.where(cream[y, x0:x1])[0]
        prof.append((int(y), int(L[0] + x0), int(L[1] + x0), int(cr.min() + x0) if len(cr) > 20 else None, int(cr.max() + x0) if len(cr) > 20 else None))
    out[nm]['profile'] = prof
json.dump(out, open(sys.argv[2], 'w'))
for nm in out: print(nm, {k: v for k, v in out[nm].items() if k != 'profile'}, 'rows', len(out[nm]['profile']))
f = out['front']; print('FRONT sample', [p for p in f['profile'][::8]])
s = out['side']; print('SIDE sample', [p for p in s['profile'][::8]])
