"""make_thumb.py: EP8 thumbnail in the series look (navy plate, gold rim, orange-to-gold hook, corner pill): one face (Pip), one word."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
import numpy as np, os
A = '/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/adv_s1ep08/'; H = os.path.dirname(os.path.abspath(__file__))
F = lambda s: ImageFont.truetype(H + '/Fredoka-700.ttf', s)
W, Hh, UP = 1920, 1080, 250
bg = Image.open(A + 'shipwreck/bg/K0_start_wave.png').convert('RGB')
bg = bg.crop((150, 0, 150 + 2450, 1536)); s = W / bg.width; bg = bg.resize((W, int(bg.height * s)), Image.LANCZOS)
im = Image.new('RGB', (W, Hh))
top = bg.crop((0, 0, W, UP)).transpose(Image.FLIP_TOP_BOTTOM).filter(ImageFilter.GaussianBlur(28))   # more storm sky above the crest
im.paste(top, (0, 0)); im.paste(bg, (0, UP))
seam = im.crop((0, UP - 40, W, UP + 40)).filter(ImageFilter.GaussianBlur(10)); m = Image.new('L', (W, 80), 0)
ImageDraw.Draw(m).rectangle((0, 22, W, 58), fill=255); im.paste(seam, (0, UP - 40), m.filter(ImageFilter.GaussianBlur(9)))
im = ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(1.12)).enhance(1.25)
# darker corners so the face and the word carry the picture
yy, xx = np.mgrid[0:Hh, 0:W]; v = 1 - .42 * np.clip(((xx - 900) / 1250) ** 2 + ((yy - 620) / 800) ** 2, 0, 1)
im = Image.fromarray((np.asarray(im) * v[..., None]).astype('uint8'))
# rain
d = ImageDraw.Draw(im, 'RGBA'); rng = np.random.default_rng(8)
for _ in range(150):
    x, y, l = rng.integers(0, W), rng.integers(0, Hh), rng.integers(50, 120); d.line((x, y, x - l * .28, y + l), fill=(235, 245, 255, 70), width=3)
# Pip, big, in front of the wave
pip = Image.open(A + 'bud8/pip_gasp.png').convert('RGBA'); ph = 850; pip = pip.resize((int(pip.width * ph / pip.height), ph), Image.LANCZOS)
al = pip.split()[3]; pad = 40; big = Image.new('L', (pip.width + 2 * pad, ph + 2 * pad), 0); big.paste(al, (pad, pad))
rim = big.filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(3))
px, py = 1040, 262
sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse((px + 60, py + ph - 60, px + pip.width - 40, py + ph + 40), fill=(10, 14, 40, 150))
im.paste(sh.filter(ImageFilter.GaussianBlur(18)), (0, 0), sh.filter(ImageFilter.GaussianBlur(18)))
im.paste(Image.new('RGB', rim.size, '#FFFFFF'), (px - pad, py - pad), rim)
im.paste(pip, (px, py), pip)
# the plate and the hook word
q = 'SHIPWRECKED!'; size = 168; f = F(size); tw = ImageDraw.Draw(im).textlength(q, font=f) + 3 * len(q); w = int(tw + 150)
L = Image.new('RGBA', (w + 80, 320), (0, 0, 0, 0)); ld = ImageDraw.Draw(L); cx, cy = L.width // 2, 160
ld.rounded_rectangle((cx - w // 2 - 10, cy - 118, cx + w // 2 + 10, cy + 118), 34, fill='#F2C14E', outline='#120E2E', width=12)
ld.rounded_rectangle((cx - w // 2 + 6, cy - 102, cx + w // 2 - 6, cy + 102), 26, fill='#1B2A5C')
T = Image.new('L', L.size, 0); td = ImageDraw.Draw(T); x = cx - tw / 2
for ch in q: td.text((x, cy), ch, font=f, fill=255, anchor='lm'); x += td.textlength(ch, font=f) + 3
ink = T.filter(ImageFilter.MaxFilter(23)); L.paste(Image.new('RGBA', L.size, '#120E2E'), (0, 0), ink)
g = np.zeros((L.height, L.width, 3), 'uint8'); stops = [(0, (255, 226, 122)), (.55, (255, 181, 61)), (1, (255, 122, 47))]
bb = T.getbbox()
for y in range(L.height):
    u = min(1, max(0, (y - bb[1]) / (bb[3] - bb[1])))
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        if a <= u <= b: g[y] = [ca[i] + (cb[i] - ca[i]) * (u - a) / (b - a) for i in range(3)]
L.paste(Image.fromarray(g), (0, 0), T)
L = L.rotate(3, resample=Image.BICUBIC, expand=True); im.paste(L, (960 - L.width // 2, 165 - L.height // 2), L)
# the series pill (bottom left, clear of Pip)
d = ImageDraw.Draw(im); x0, y0 = 40, 952
d.rounded_rectangle((x0, y0, x0 + 780, y0 + 116), 58, fill='#1B2A5C', outline='#F2C14E', width=9)
d.text((x0 + 390, y0 + 58), 'TheOneApp Adventure \u00b7 EP8', font=F(58), fill='#fff', anchor='mm')
d.rectangle((0, 0, W - 1, Hh - 1), outline='#120E2E', width=16)
out = im.resize((1280, 720), Image.LANCZOS); p = H + '/../adventure_s1ep08_thumb.jpg'; out.save(p, quality=92, optimize=True)
print(out.size, os.path.getsize(p))
