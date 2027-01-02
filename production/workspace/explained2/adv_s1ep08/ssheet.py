# ssheet.py <dir> <out.jpg> [cols=3] name ...: tiles the named stills (dir/name.jpg), each labelled
import sys
from PIL import Image, ImageDraw
d, out, C = sys.argv[1], sys.argv[2], int(sys.argv[3]); names = sys.argv[4:]; W = 1920 // C; H = W * 9 // 16; R = (len(names) + C - 1) // C
S = Image.new('RGB', (1920, H * R), 'black'); g = ImageDraw.Draw(S)
for i, n in enumerate(names):
    im = Image.open(f"{d}/{n}.jpg").resize((W, H)); x, y = (i % C) * W, (i // C) * H; S.paste(im, (x, y)); g.rectangle([x, y, x + 90, y + 18], fill='black'); g.text((x + 4, y + 3), n, fill='yellow')
S.save(out, quality=85)
