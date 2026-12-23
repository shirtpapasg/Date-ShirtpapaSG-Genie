# gate_sheet.py <dir>: tiles gate.js's stills 12 a sheet (4 x 3, 640 x 360 each): mid_NN.jpg (mid-shot) and wide_NN.jpg (widest arm / walk
# frame), each tile labelled with shot number, body time and scene name
import sys, json, os
from PIL import Image, ImageDraw, ImageFont
d = sys.argv[1]; L = json.load(open(os.path.join(d, 'labels.json'))); ks = sorted(L)
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
except Exception: F = ImageFont.load_default()
for pre, key, name in (('m', 'tm', 'mid'), ('w', 'tw', 'wide')):
    for k in range(0, len(ks), 12):
        S = Image.new('RGB', (2560, 1080), 'black'); g = ImageDraw.Draw(S)
        for j, n in enumerate(ks[k:k + 12]):
            im = Image.open(os.path.join(d, f'{pre}_{n}.jpg')).resize((640, 360)); x, y = (j % 4) * 640, (j // 4) * 360; S.paste(im, (x, y)); t = L[n][key]
            txt = f"#{L[n]['i']}  {int(t // 60)}:{t % 60:05.2f}  {L[n]['scene']}"; w = g.textlength(txt, font=F); g.rectangle([x, y, x + w + 12, y + 28], fill='black'); g.text((x + 6, y + 3), txt, fill='yellow', font=F)
        S.save(os.path.join(d, f'{name}_{k // 12 + 1:02d}.jpg'), quality=84)
print(len(ks), 'shots tiled')
