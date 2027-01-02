"""make_pip_grave.py (S1 EP6, 18 Dec 2026): Pip's SERIOUS talking frames. The painted sit frames (closed / half / wide) all smile; this repaints only the
mouth (the muzzle is smooth fur): the smile is inpainted away from the closed frame's muzzle, that clean muzzle is pasted over every sit frame's mouth
area (feathered), and a flat / small-open / open serious mouth is drawn in its place (4x supersampled). Writes spr6/pip_grave_<frame>.png on the same
900x672 canvas (same anchors), so the engine swaps them in with no other change. Run: python3 make_pip_grave.py"""
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
SP = "spr/pip_sit_"; OUT = "spr6/pip_grave_"
BOX = (488, 288, 652, 372)     # x0, y0, x1, y1: the mouth area (nose ends about y 290)
INK = (46, 48, 78, 255); IN = (112, 38, 52, 255); TG = (196, 98, 108, 255)
base = Image.open(SP + "closed.png").convert("RGBA")
a = np.array(base)[:, :, :3].copy(); m = np.zeros(a.shape[:2], np.uint8)
m[292:332, 512:626] = 255
dark = (a.sum(2) < 600); m = np.where(dark, m, 0).astype(np.uint8)
for (ex, ey, rx, ry) in ((533, 297, 9, 8), (603, 291, 10, 12)): cv2.ellipse(m, (ex, ey), (rx, ry), 0, 0, 360, 255, -1)   # the cheek dimples of the smile
m = cv2.dilate(m, np.ones((7, 7), np.uint8))
clean = cv2.inpaint(a, m, 6, cv2.INPAINT_TELEA)
clean = Image.fromarray(clean).convert("RGBA"); clean.putalpha(base.getchannel("A"))
k = 4
def mouth(kind):
    L = Image.new("RGBA", (900 * k // 4 * 1, 672 * k // 4 * 1), (0, 0, 0, 0))  # placeholder replaced below
    W = (BOX[2] - BOX[0]) * k; H = (BOX[3] - BOX[1]) * k
    L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    P = lambda x, y: ((x - BOX[0]) * k, (y - BOX[1]) * k)
    cx = 573
    # philtrum (short line from the nose)
    d.line([P(cx, 292), P(cx, 301)], fill=INK, width=int(2.0 * k)) if kind == 'closed' else None
    if kind == "closed":      # flat mouth, corners a little down
        d.line([P(cx - 24, 313), P(cx - 12, 306), P(cx, 303), P(cx + 12, 306), P(cx + 24, 313)], fill=INK, width=int(3.2 * k), joint="curve")
    else:
        rx, ry = (13, 10) if kind == "half" else (16, 15)
        y0 = 300
        box = [P(cx - rx, y0)[0], P(cx, y0)[1], P(cx + rx, y0 + 2 * ry)[0], P(cx, y0 + 2 * ry)[1]]
        d.ellipse(box, fill=IN, outline=INK, width=int(3 * k))
        # tongue hint at the bottom
        d.ellipse([P(cx - rx * .55, y0 + ry * 1.25)[0], P(cx, y0 + ry * 1.25)[1], P(cx + rx * .55, y0 + 2 * ry - 2)[0], P(cx, y0 + 2 * ry - 2)[1]], fill=TG)
        # upper lip: flat
    return L.resize((BOX[2] - BOX[0], BOX[3] - BOX[1]), Image.LANCZOS)
feather = Image.new("L", (BOX[2] - BOX[0], BOX[3] - BOX[1]), 0); ImageDraw.Draw(feather).rectangle([-4, -4, feather.width + 3, feather.height - 10], fill=255)
feather = feather.filter(ImageFilter.GaussianBlur(4))
for frame in ["closed", "half", "wide", "blink", "half_blink", "wide_blink"]:
    im = Image.open(SP + frame + ".png").convert("RGBA")
    patch = clean.crop(BOX); im.paste(patch, BOX[:2], feather)       # clean muzzle over the old mouth
    kind = "closed" if frame in ("closed", "blink") else ("half" if frame.startswith("half") else "wide")
    im.alpha_composite(mouth(kind), BOX[:2])
    im.save(OUT + frame + ".png")
print("ok")
