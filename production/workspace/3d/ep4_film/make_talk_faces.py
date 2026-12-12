"""Talking mouths for the EP4 film. For every speaker with a sticker face this writes nine face pictures:
three eye states (open, half, closed) x three mouth states (rest, small, wide), as ep4_film/faces/NAME_EYE_MOUTH.png.
People: built from their own stored face layers (eyebrows, eyes, mouth). Pip and Momo: an open mouth is drawn under
their own mouth line. GLITCH: his smile is swapped for an open smile on the screen. Sizes come from each mouth's
measured place in the picture, never by eye.   usage: python3 -I make_talk_faces.py   (run from the 3d folder)"""
import os
from PIL import Image, ImageDraw
OUT = "ep4_film/faces"; Q = 4
def band_box(im, y0, y1):
    a = im.getchannel("A").crop((0, y0, im.width, y1 + 1)).getbbox(); return (a[0], y0 + a[1], a[2], y0 + a[3])
def ink(im, box):
    px = [p for p in im.crop(box).getdata() if p[3] > 200]; n = len(px); return tuple(sum(p[i] for p in px) // n for i in range(3))
def people(name, src):
    L = lambda k: Image.open("%s_%s.png" % (src, k)).convert("RGBA")
    for e in ("open", "half", "closed"):
        for m, mk in (("rest", "mouth_smile"), ("small", "mouth_open_small"), ("wide", "mouth_open_wide")):
            c = Image.new("RGBA", L("eyes_open").size, (0, 0, 0, 0)); c.alpha_composite(L("brows_neutral")); c.alpha_composite(L(mk)); c.alpha_composite(L("eyes_" + e)); c.save("%s/%s_%s_%s.png" % (OUT, name, e, m))
BIG = {"Pip": 1.7}          # Pip's mouth line is small, so his open mouth is drawn larger to read on screen
def cat_mouth(name, src, box):          # an open mouth hanging under the middle of the "w" line
    x0, y0, x1, y1 = box; mw = x1 - x0; cx = (x0 + x1) / 2; top = y0 + (y1 - y0) * 0.30
    for e in ("open", "half", "closed"):
        base = Image.open("%s_face_%s.png" % (src, e)).convert("RGBA"); col = ink(Image.open("%s_face_open.png" % src).convert("RGBA"), box)
        for m, (w, h) in (("rest", (0, 0)), ("small", (0.34 * mw * BIG.get(name, 1), 0.26 * mw * BIG.get(name, 1))), ("wide", (0.44 * mw * BIG.get(name, 1), 0.50 * mw * BIG.get(name, 1)))):
            im = base.copy()
            if w:
                W, H = im.size; lay = Image.new("RGBA", (W * Q, H * Q), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); bx = [(cx - w / 2) * Q, top * Q, (cx + w / 2) * Q, (top + h) * Q]; lw = max(2, int(mw * 0.035 * Q))
                d.ellipse(bx, fill=(88, 26, 38, 255)); msk = Image.new("L", lay.size, 0); ImageDraw.Draw(msk).ellipse(bx, fill=255)
                tg = Image.new("RGBA", lay.size, (0, 0, 0, 0)); ImageDraw.Draw(tg).ellipse([(cx - w * 0.36) * Q, (top + h * 0.55) * Q, (cx + w * 0.36) * Q, (top + h * 1.25) * Q], fill=(236, 120, 132, 255)); lay.paste(tg, (0, 0), Image.composite(tg.getchannel("A"), Image.new("L", lay.size, 0), msk))
                d.ellipse(bx, outline=col + (255,), width=lw); under = lay.resize((W, H), Image.LANCZOS); under.alpha_composite(im); im = under          # the "w" line stays on top
            im.save("%s/%s_%s_%s.png" % (OUT, name, e, m))
def screen_mouth(name, src, box):       # GLITCH: the smile line is replaced by a filled open smile in the same ink
    x0, y0, x1, y1 = box; mw = x1 - x0; cx = (x0 + x1) / 2; col = ink(Image.open("%s_face_open.png" % src).convert("RGBA"), box)
    for e in ("open", "half", "closed"):
        base = Image.open("%s_face_%s.png" % (src, e)).convert("RGBA")
        for m, (w, h) in (("rest", (0, 0)), ("small", (0.42 * mw, 0.30 * mw)), ("wide", (0.62 * mw, 0.62 * mw))):
            im = base.copy()
            if w:
                W, H = im.size; im.paste((0, 0, 0, 0), (x0 - 6, y0 - 6, x1 + 6, y1 + 6)); lay = Image.new("RGBA", (W * Q, H * Q), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); top = y0 + (y1 - y0) * 0.15
                d.pieslice([(cx - w / 2) * Q, (top - h) * Q, (cx + w / 2) * Q, (top + h) * Q], 0, 180, fill=col + (255,))
                d.pieslice([(cx - w * 0.30) * Q, (top + h * 0.45 - h * 0.5) * Q, (cx + w * 0.30) * Q, (top + h * 0.45 + h * 0.42) * Q], 0, 180, fill=tuple(min(255, c + 95) for c in col) + (255,))
                im.alpha_composite(lay.resize((W, H), Image.LANCZOS))
            im.save("%s/%s_%s_%s.png" % (OUT, name, e, m))
people("Lim", "lim/faces/Lim"); [people(n, "people/faces/" + n) for n in ("Man", "OlderWoman", "YoungWoman")]
B = "buddies/game/ready/faces/"
for n, (ya, yb) in (("Pip", (728, 812)), ("Momo", (854, 968))):
    bx = band_box(Image.open(B + n + "_face_open.png").convert("RGBA"), ya, yb); print(n, "mouth box", bx); cat_mouth(n, B + n, bx)
bx = band_box(Image.open(B + "Glitch_face_open.png").convert("RGBA"), 655, 804); print("Glitch mouth box", bx); screen_mouth("Glitch", B + "Glitch", bx)
print("DONE", len(os.listdir(OUT)), "pictures")
