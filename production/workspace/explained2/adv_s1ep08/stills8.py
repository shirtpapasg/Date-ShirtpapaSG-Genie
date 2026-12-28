"""stills8.py <stills dir> <out dir> [prefix=stills_ep08]: tiles the stills of stills8.js, 24 to a sheet (6 x 4, 640 x 360 each), each one
numbered with its shot number, shot id (the line or [mark] it starts on), shot size and body time."""
import sys, json, os
from PIL import Image, ImageDraw, ImageFont
d, out = sys.argv[1], sys.argv[2]; pre = sys.argv[3] if len(sys.argv) > 3 else "stills_ep08"
idx = json.load(open(os.path.join(d, "index.json"))); C, R, W, H = 6, 4, 640, 360
try: F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 20)
except Exception: F = ImageFont.load_default()
os.makedirs(out, exist_ok=True); n = 0
for k in range(0, len(idx), C * R):
    S = Image.new("RGB", (C * W, R * H), "black"); g = ImageDraw.Draw(S)
    for j, s in enumerate(idx[k:k + C * R]):
        x, y = (j % C) * W, (j // C) * H; S.paste(Image.open(os.path.join(d, s["f"])).resize((W, H)), (x, y))
        lab = f"{s['i']}  {s['id']}  {s['kind']}  {int(s['t0'] // 60)}:{s['t0'] % 60:04.1f}"; w = g.textlength(lab, font=F)
        g.rectangle([x, y, x + w + 14, y + 28], fill="black"); g.text((x + 7, y + 3), lab, fill="#FFE27A", font=F)
    n += 1; S.save(os.path.join(out, f"{pre}_{n:02d}.jpg"), quality=84)
print(len(idx), "stills,", n, "sheets")
