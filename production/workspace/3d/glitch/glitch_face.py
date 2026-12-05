"""GLITCH's screen face, the same drawing as the published episode (adv_s1ep02/glitch3.js, g3Face / g3Header), as a picture
for the 3D screen. Units are the show's: the glass is 212 x 152 units, origin at its top-left (144, 218 in the sprite).
faces: happy | talk | oops | proud | curious | sad | surprised | think | sleepy;  m = mouth 0..2 (lip-sync);  b = blink 0..1;
head = readout above the eyes ('?', '!', '...' or a short word);  bzzt = the update flicker.
face_image(...) returns a PIL picture;  set_face(...) (inside Blender) puts it on the screen of the loaded GLITCH."""
import math, os
from PIL import Image, ImageDraw, ImageFont
GW, GH, K = 212, 152, 6                                   # glass size in units, pixels per unit
LED, GLASS, GLASS2, CHEEK, HEADC = (184, 255, 240), (20, 54, 63), (31, 85, 96), (255, 157, 176), (255, 226, 122)
FONTS = [os.path.join(os.path.dirname(os.path.abspath(__file__)), "fredoka-700.ttf"), "/home/user/render_scratch/glitch/fredoka-700.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]
def _font(size):
    for f in FONTS:
        if os.path.exists(f): return ImageFont.truetype(f, int(size * K))
    return ImageFont.load_default()
def face_image(face="happy", m=0, b=0, head=None, bzzt=False):
    im = Image.new("RGB", (GW * K, GH * K), GLASS); d = ImageDraw.Draw(im, "RGBA")
    P = lambda x, y: ((x - 144) * K, (y - 218) * K)
    def ell(cx, cy, rx, ry, col, a=255): x, y = P(cx, cy); d.ellipse((x - rx * K, y - ry * K, x + rx * K, y + ry * K), fill=(*col, a))
    def quad(p0, c, p1, w, col):                         # a round-ended curve
        pts = [P((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]) for t in [i / 160 for i in range(161)]]
        for x, y in pts: d.ellipse((x - w * K / 2, y - w * K / 2, x + w * K / 2, y + w * K / 2), fill=(*col, 255))
    if bzzt:
        d.rectangle((0, 0, GW * K, GH * K), fill=(232, 255, 249, 255))
        for y in (250, 290, 330): d.line([P(150, y), P(350, y)], fill=(159, 233, 216, 255), width=10 * K)
        return im
    if face in ("happy", "proud", "talk"): ell(172, 324, 14, 8, CHEEK, 140); ell(328, 324, 14, 8, CHEEK, 140)
    ey = 288
    for x in (204, 296):
        s = 1 if x < 250 else -1
        if b > .5 and face not in ("happy", "proud"): quad((x - 20, ey), (x, ey + 8), (x + 20, ey), 9, LED)
        elif face in ("happy", "proud"): quad((x - 22, ey + 8), (x, ey - 22), (x + 22, ey + 8), 10, LED)
        elif face == "sad":
            ell(x, ey + 6, 16, 20, LED); d.line([P(x - s * 24, ey - 26), P(x + s * 22, ey - 14)], fill=(*GLASS, 255), width=14 * K)
        elif face in ("oops", "surprised"): r = 25 if face == "surprised" else 22; ell(x, ey, r, r, LED); ell(x + 6, ey - 7, 7, 7, (255, 255, 255))
        elif face == "think": ell(x + 6, ey - 6, 15, 20, LED); ell(x + 11, ey - 14, 5, 5, (255, 255, 255))
        elif face == "curious":
            if x < 250: ell(x, ey, 15, 19, LED)
            else: ell(x, ey - 2, 20, 25, LED); ell(x + 6, ey - 10, 6, 6, (255, 255, 255))
        elif face == "sleepy": ell(x, ey + 4, 17, 13, LED); d.rectangle((*P(x - 20, ey - 14), *P(x + 20, ey + 1)), fill=(*GLASS, 255)); quad((x - 18, ey + 1), (x, ey + 3), (x + 18, ey + 1), 6, LED)   # half-closed lids (added for 3D)
        else: ell(x, ey, 17, 23, LED); ell(x + 6, ey - 9, 6, 6, (255, 255, 255))
    my = 336
    if m > 0:
        big = m > 1; ell(250, my, 22 if big else 18, 15 if big else 9, LED); ell(250, my + (6 if big else 3), 12 if big else 9, 6 if big else 3, GLASS2)
    elif face == "sad": quad((228, my + 8), (250, my - 8), (272, my + 8), 8, LED)
    elif face == "oops":
        for i in range(193): x, y = P(226 + 48 * i / 192, my - 3.5 * abs(math.sin(math.pi * i / 48))); d.ellipse((x - 3.5 * K, y - 3.5 * K, x + 3.5 * K, y + 3.5 * K), fill=(*LED, 255))
    elif face == "surprised": ell(250, my + 2, 13, 15, LED)
    elif face in ("think", "curious"): quad((234, my + 2), (250, my + 6), (268, my - 4), 7, LED)
    elif face == "sleepy": quad((238, my + 2), (250, my + 5), (262, my + 2), 7, LED)
    elif face == "proud":
        d.polygon([P((1 - t) ** 2 * 222 + 2 * (1 - t) * t * 250 + t * t * 278, (1 - t) ** 2 * (my - 6) + 2 * (1 - t) * t * (my + 26) + t * t * (my - 6)) for t in [i / 40 for i in range(41)]], fill=(*LED, 255))
    else: quad((226, my - 4), (250, my + 18), (274, my - 4), 8, LED)
    if head == "...":
        for i in range(3): ell(232 + i * 18, 242, 5, 5, HEADC)
    elif head:
        f = _font(34 if head in ("?", "!") else 20); x, y = P(250, 252 if head in ("?", "!") else 250); d.text((x, y), head, font=f, fill=(*HEADC, 255), anchor="ms")
    x0, y0 = P(160, 226); x1, y1 = P(240, 248); d.rounded_rectangle((x0, y0, x1, y1), radius=11 * K, fill=(255, 255, 255, 26))     # the glass shine
    return im
def set_face(face="happy", m=0, b=0, head=None, bzzt=False, image_name="GlitchFace"):
    import bpy, numpy as np
    im = face_image(face, m, b, head, bzzt).transpose(Image.FLIP_TOP_BOTTOM).convert("RGBA"); img = bpy.data.images[image_name]
    if tuple(img.size) != im.size: img.scale(*im.size)
    img.pixels.foreach_set((np.asarray(im, dtype=np.float32) / 255.0).ravel()); img.update()
if __name__ == "__main__":
    import sys
    faces = ["happy", "talk", "oops", "proud", "curious", "sad", "surprised", "think", "sleepy"]; sh = Image.new("RGB", (GW * 2 * 5 + 10, GH * 2 * 3 + 10), (40, 40, 40))
    cells = [(f, 0, 0, None) for f in faces] + [("talk", 1, 0, None), ("talk", 2, 0, None), ("curious", 0, 1, None), ("think", 0, 0, "?"), ("oops", 0, 0, "..."), (None, 0, 0, None)]
    for i, (f, m, b, h) in enumerate(cells): sh.paste(face_image(f or "happy", m, b, h, bzzt=f is None).resize((GW * 2, GH * 2), Image.LANCZOS), (5 + (i % 5) * GW * 2, 5 + (i // 5) * GH * 2))
    sh.save(sys.argv[1], quality=92)
