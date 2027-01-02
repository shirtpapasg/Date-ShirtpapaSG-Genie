# sheet.py <dir> [cols=3]: tiles <dir>/f_*.jpg into <dir>/sheet_NN.jpg (3 x 3, 640 x 360 each, the time written on each)
import sys, glob, os
from PIL import Image, ImageDraw
d = sys.argv[1]; C = int(sys.argv[2]) if len(sys.argv) > 2 else 3; fs = sorted(glob.glob(os.path.join(d, 'f_*.jpg'))); n = C * C
for k in range(0, len(fs), n):
    S = Image.new('RGB', (1920, 1080), 'black'); g = ImageDraw.Draw(S)
    for i, f in enumerate(fs[k:k + n]):
        im = Image.open(f).resize((640 * 3 // C, 360 * 3 // C)); x, y = (i % C) * (1920 // C), (i // C) * (1080 // C); S.paste(im, (x, y))
        t = float(os.path.basename(f)[2:-4]); g.rectangle([x, y, x + 120, y + 26], fill='black'); g.text((x + 6, y + 6), f"{int(t // 60)}:{t % 60:05.2f}", fill='yellow')
    S.save(os.path.join(d, f'sheet_{k // n:03d}.jpg'), quality=82)
print(len(fs), 'frames')
