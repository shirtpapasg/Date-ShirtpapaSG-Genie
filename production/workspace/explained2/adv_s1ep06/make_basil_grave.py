"""make_basil_grave.py (S1 EP6, QA round 5, 18 Dec 2026): Basil's SERIOUS frames. The painted sit frames (closed / half / wide, and the blinks) all
smile (an upturned lip line, an open happy mouth); pointing / arms_crossed smile too. The lip line is warped flat (a straight line) on the closed
frame; that muzzle is pasted over every sit frame's mouth area (feathered) and a small round "o" (half) or a larger one (wide) is drawn on the
flat lip. Writes spr6/basil_grave_<frame>.png on the same canvas (same anchors). The injury overlays are drawn by the engine over the painting,
so they are untouched. Run: python3 make_basil_grave.py"""
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
from grave_lib import *
OUT = "spr6/basil_grave_"
base = load("spr/basil_sit_closed.png"); A = np.array(base)
XA, XB = 340, 570
src = lip_line(A, XA, XB, 236, 290); tgt = np.interp(np.arange(XA, XB + 1), [XA, XB], [261, 257])
flat = warp_line(base, XA, XB, src, tgt, H1=16, H2=48, edge=36)
def fe(size): f = Image.new("L", size, 0); ImageDraw.Draw(f).rectangle([6, 6, size[0] - 7, size[1] - 7], fill=255); return f.filter(ImageFilter.GaussianBlur(5))
for fr in ["closed", "half", "wide", "blink", "half_blink", "wide_blink"]:
    im = load(f"spr/basil_sit_{fr}.png"); op = fr.startswith("half") or fr.startswith("wide")
    if op: im.save(OUT + fr + ".png"); continue   # teacher 19 Dec: "revert to the old speaking mouth for Basil" = his original painted talking frames; only the shut mouth is flattened
    B = (312, 224, 612, 360) if op else (312, 224, 612, 300)
    im.paste(flat.crop(B), B[:2], fe((B[2] - B[0], B[3] - B[1])))
    if op:
        cx = 470; cy = float(np.interp(cx, np.arange(XA, XB + 1), tgt)); rx, ry = (20, 8) if fr.startswith("half") else (25, 13)   # teacher 19 Dec ("what happen to Basil's mouth"): the talking mouth opens ON the lip line under the nose, not as a blob under it
        open_o(im, cx, cy + ry * .25, rx, ry)
    im.save(OUT + fr + ".png")
def single(name, xa, xb, ylo, yhi, y0, y1, H1=14, H2=40):
    im = load(f"spr/basil_{name}.png"); s = lip_line(np.array(im), xa, xb, ylo, yhi); t = np.interp(np.arange(xa, xb + 1), [xa, xb], [y0, y1])
    warp_line(im, xa, xb, s, t, H1, H2).save(OUT + name + ".png")
single("pointing", 300, 500, 152, 206, 190, 160)
single("arms_crossed", 255, 505, 150, 215, 178, 165)
print("ok")
