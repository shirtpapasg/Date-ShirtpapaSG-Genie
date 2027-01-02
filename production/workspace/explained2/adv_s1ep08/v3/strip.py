"""strip.py: a strip of frames of one or more shots (by line id), to look at an effect as it moves.  python3 strip.py out.jpg n id [id ...]"""
import sys, json
import build3 as B
from PIL import Image, ImageDraw
out, n, ids = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
B.plan(); pl = json.load(open(B.OUT + "plan.json")); F = B.Frames(pl); rows = []
for id in ids:
    sh = next(s for s in pl["shots"] if id in s["ids"]); cells = []
    for i in range(n):
        t = sh["a"] + (sh["b"] - sh["a"]) * (i + .5) / n; im = F.frame(t).convert("RGB").resize((640, 360), Image.LANCZOS)
        ImageDraw.Draw(im).text((6, 4), "%s  %.1fs (+%.1f of %.1f)" % (id, t, t - sh["a"], sh["b"] - sh["a"]), fill=(255, 255, 0)); cells.append(im)
    r = Image.new("RGB", (640 * n, 360)); [r.paste(c, (k * 640, 0)) for k, c in enumerate(cells)]; rows.append(r)
S = Image.new("RGB", (640 * n, 360 * len(rows))); [S.paste(r, (0, k * 360)) for k, r in enumerate(rows)]; S.save(out, quality=85)
