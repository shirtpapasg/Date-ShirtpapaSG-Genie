"""prerender_sheets.py: the stills of prerender_sheets.js -> contact sheets prerender_sheet_NN.jpg (3 x 4, labelled)."""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
src = sys.argv[1] if len(sys.argv) > 1 else '/home/user/render_store/p6ep10ex_fix/prerender'
dst = sys.argv[2] if len(sys.argv) > 2 else '/home/user/render_store/p6ep10ex_fix'
L = json.load(open(os.path.join(src, 'shots.json'))); W, H, C, R = 640, 360, 3, 4
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
except Exception: font = ImageFont.load_default()
for old in [f for f in os.listdir(dst) if f.startswith('prerender_sheet_')]: os.remove(os.path.join(dst, old))
for k in range(0, len(L), C * R):
    sheet = Image.new('RGB', (C * W, R * (H + 30)), '#111')
    d = ImageDraw.Draw(sheet)
    for j, s in enumerate(L[k:k + C * R]):
        x, y = (j % C) * W, (j // C) * (H + 30)
        sheet.paste(Image.open(s['f']).resize((W, H), Image.LANCZOS), (x, y + 30))
        d.text((x + 6, y + 4), f"#{s['i'] + 1}  {int(s['t'] // 60)}:{s['t'] % 60:04.1f}  {s['scene']}  {s['kind']}", fill='#fff', font=font)
    p = os.path.join(dst, f'prerender_sheet_{k // (C * R) + 1:02d}.jpg'); sheet.save(p, quality=82); print(p)
