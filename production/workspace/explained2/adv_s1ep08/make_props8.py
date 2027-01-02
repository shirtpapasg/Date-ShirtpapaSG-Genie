"""make_props8.py: the things people HOLD in EP8 v3, drawn in code onto copies of their pictures (teacher, 2 Jan 2027: the satellite phone,
Leo's lantern and Arun's plaster were spoken about but never drawn; "an object suddenly appears in Arun's hand, no context").
Writes gst8/<pose>+<prop>.png and its talking frames (_m1, _m2) for every pose in HOLD. The originals are not touched.
Sizes are real against the person (a picture is about 700 px for a grown-up): phone 17 cm with its aerial, torch 15 cm, half-litre bottle 20 cm,
plaster 7 cm. A held thing sits in the hanging hand with the thumb across it (skin colour read off that hand), so the hand stays joined to
its arm and nothing is stretched.
  python3 make_props8.py [sheet.jpg]"""
import sys, os, math
import numpy as np
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(HERE, "gst8"); SS = 4
INK = (30, 36, 44, 255)
def P(pts): return [(x * SS, y * SS) for x, y in pts]
def poly(d, pts, fill, w=2.2, ink=INK):
    d.polygon(P(pts), fill=fill); d.line(P(list(pts) + [pts[0], pts[1]]), fill=ink, width=int(w * SS), joint="curve")
def phone(d, cx, cy, s=1.0, on=False):
    poly(d, [(cx + 4 * s, cy - 30 * s), (cx + 4 * s, cy - 62 * s), (cx + 13 * s, cy - 62 * s), (cx + 13 * s, cy - 30 * s)], (44, 48, 54, 255))            # the aerial
    poly(d, [(cx - 15 * s, cy - 32 * s), (cx + 15 * s, cy - 32 * s), (cx + 17 * s, cy - 28 * s), (cx + 17 * s, cy + 30 * s), (cx + 13 * s, cy + 34 * s), (cx - 13 * s, cy + 34 * s), (cx - 17 * s, cy + 30 * s), (cx - 17 * s, cy - 28 * s)], (232, 124, 44, 255))
    poly(d, [(cx - 11 * s, cy - 26 * s), (cx + 11 * s, cy - 26 * s), (cx + 11 * s, cy - 8 * s), (cx - 11 * s, cy - 8 * s)], (150, 232, 170, 255) if on else (54, 68, 72, 255), 1.5)
    for r in range(3):
        for c in range(3): x, y = cx + (-8 + c * 8) * s, cy + (0 + r * 9) * s; d.ellipse(((x - 2.4 * s) * SS, (y - 2.4 * s) * SS, (x + 2.4 * s) * SS, (y + 2.4 * s) * SS), fill=(44, 48, 54, 255))
def bag(d, cx, cy, s=1.0):
    """the phone sealed in a clear plastic snack bag"""
    box = ((cx - 27 * s) * SS, (cy - 66 * s) * SS, (cx + 27 * s) * SS, (cy + 46 * s) * SS); d.rounded_rectangle(box, 8 * s * SS, fill=(226, 240, 248, 120)); phone(d, cx, cy + 4 * s, s * .92); d.rounded_rectangle(box, 8 * s * SS, outline=(70, 110, 140, 255), width=int(2.2 * SS))
    d.line(P([(cx - 22 * s, cy - 56 * s), (cx + 22 * s, cy - 56 * s)]), fill=(60, 120, 190, 255), width=int(4 * SS)); d.line(P([(cx - 19 * s, cy - 44 * s), (cx - 19 * s, cy + 30 * s)]), fill=(255, 255, 255, 190), width=int(3 * SS))
def torch(d, cx, cy, s=1.0, lit=False):
    """the torch held by its handle, lens up (cy = the middle of the handle)"""
    poly(d, [(cx - 9 * s, cy + 34 * s), (cx - 9 * s, cy - 22 * s), (cx - 16 * s, cy - 36 * s), (cx - 16 * s, cy - 48 * s), (cx + 16 * s, cy - 48 * s), (cx + 16 * s, cy - 36 * s), (cx + 9 * s, cy - 22 * s), (cx + 9 * s, cy + 34 * s)], (210, 60, 52, 255))
    d.ellipse(((cx - 16 * s) * SS, (cy - 53 * s) * SS, (cx + 16 * s) * SS, (cy - 43 * s) * SS), fill=(255, 244, 170, 255) if lit else (150, 160, 166, 255), outline=INK, width=int(1.8 * SS))
def lantern(d, cx, cy, s=1.0):
    """the torch shining up through a clear plastic bottle of water: the whole bottle glows"""
    torch(d, cx, cy, s, True); b = cy - 50 * s; w, h = 22 * s, 112 * s
    for q in range(10):
        a = q * math.pi / 5 + .3; d.line(P([(cx + 40 * s * math.cos(a), b - h * .5 + 66 * s * math.sin(a)), (cx + 58 * s * math.cos(a), b - h * .5 + 90 * s * math.sin(a))]), fill=(255, 236, 150, 255), width=int(3.4 * SS))
    poly(d, [(cx - w, b), (cx - w, b - h * .7), (cx - w * .4, b - h * .9), (cx - w * .4, b - h), (cx + w * .4, b - h), (cx + w * .4, b - h * .9), (cx + w, b - h * .7), (cx + w, b)], (255, 244, 170, 245), 2.2, (120, 110, 60, 255))
    d.line(P([(cx - w + 2, b - h * .62), (cx + w - 2, b - h * .62)]), fill=(255, 255, 255, 255), width=int(2 * SS)); d.rectangle(((cx - w * .45) * SS, (b - h - 8 * s) * SS, (cx + w * .45) * SS, (b - h) * SS), fill=(60, 120, 190, 255), outline=INK, width=int(1.6 * SS))
def thumb(d, x0, y0, x1, y1, skin, w=9):
    d.line(P([(x0, y0), (x1, y1)]), fill=INK, width=int((w + 4) * SS)); d.line(P([(x0, y0), (x1, y1)]), fill=skin, width=int(w * SS))
    for p in ((x0, y0), (x1, y1)): d.ellipse(((p[0] - w / 2) * SS, (p[1] - w / 2) * SS, (p[0] + w / 2) * SS, (p[1] + w / 2) * SS), fill=skin)
def plaster(d, cx, cy, a, s=1.0):
    co, si = math.cos(a), math.sin(a); R = lambda x, y: (cx + x * co - y * si, cy + x * si + y * co)
    d.line(P([R(-20 * s, 0), R(20 * s, 0)]), fill=INK, width=int(17 * s * SS)); d.line(P([R(-19 * s, 0), R(19 * s, 0)]), fill=(236, 200, 160, 255), width=int(13 * s * SS)); d.line(P([R(-7 * s, 0), R(7 * s, 0)]), fill=(250, 238, 220, 255), width=int(13 * s * SS))
def cut(d, cx, cy, a, s=1.0):
    co, si = math.cos(a), math.sin(a); d.line(P([(cx - 11 * s * co, cy - 11 * s * si), (cx + 11 * s * co, cy + 11 * s * si)]), fill=(196, 40, 44, 255), width=int(4 * s * SS))
def callarm(d, ox):
    """Kuya Jun (side view) lifts the satellite phone to his mouth and speaks into it (teacher, 2 Jan 2027: "Show the hands holding a satelite
    phone and he speaks into it"). His OWN hanging forearm and hand are painted out (vest above the hem, trousers below), then the same
    forearm is drawn bent up from the elbow under his sleeve (same length as the hanging one, about 185 px), the phone in front of his chin
    (aerial up, clear of his face) and his fingers round it. One arm, one hand. ox = the pad added on the left of the picture."""
    O = lambda pts: [(x + ox, y) for x, y in pts]; SKIN = (231, 188, 145, 255); VEST = (231, 130, 50, 255); TR = (92, 80, 72, 255)
    d.polygon(P(O([(60, 399), (140, 399), (136, 500), (150, 512), (62, 508)])), fill=VEST)                         # the hanging forearm, over the vest
    d.polygon(P(O([(80, 512), (152, 514), (166, 545), (150, 592), (92, 592)])), fill=TR)                           # the hanging hand, over the trousers
    d.line(P(O([(56, 506), (152, 513)])), fill=INK, width=int(2.6 * SS))                                           # the vest's hem goes on across
    d.line(P(O([(150, 513), (150, 592)])), fill=TR, width=int(5 * SS))
    arm = [(66, 399), (70, 424), (92, 446), (122, 446), (270, 322), (250, 290), (138, 399)]
    d.polygon(P(O(arm)), fill=SKIN); d.line(P(O(arm)), fill=INK, width=int(2.6 * SS), joint="curve")               # elbow under the sleeve, forearm up to the phone
    cx, cy = 292 + ox, 262; phone(d, cx, cy, 1.15, True)
    hx, hy = 278 + ox, 300; d.ellipse(((hx - 21) * SS, (hy - 17) * SS, (hx + 19) * SS, (hy + 21) * SS), fill=SKIN, outline=INK, width=int(2.6 * SS))      # the palm behind the phone's foot
    for k in range(3): thumb(d, cx + 2, cy + 6 + k * 11, cx + 19, cy + 3 + k * 11, SKIN, 8)                        # fingers round the front of the phone
    thumb(d, cx - 20, cy + 22, cx - 12, cy + 4, SKIN, 9)                                                           # thumb
# pose -> {prop name: [(what, x, y, ...)]}: the hand coordinates are read off each picture (its own pixels)
HOLD = {
 "okafor_front_w": {"phonetorch": [("phone", 292, 506, 1.15), ("thumb", 280, 500, 304, 496), ("torch", 19, 500, 1.1), ("thumb", 8, 498, 30, 502)],
                    "bagtorch": [("bag", 294, 574, 1.15), ("thumb", 280, 506, 306, 502), ("torch", 19, 500, 1.1), ("thumb", 8, 498, 30, 502)],
                    "torch": [("torchlit", 19, 500, 1.1), ("thumb", 8, 498, 30, 502)]},
 "kuya_jun_side_w": {"phone": [("phoneon", 128, 566, 1.2), ("thumb", 114, 560, 142, 556)], "call": [("callarm",)]},
 "kuya_jun_front_w": {"phone": [("phoneon", 410, 548, 1.2), ("thumb", 396, 542, 424, 538)]},
 "leo_front_w": {"lantern": [("lantern", 284, 536, 1.25), ("thumb", 272, 532, 296, 528)]},
 "arun_palm": {"cut": [("cut", 348, 318, .9)], "plaster": [("plaster", 348, 318, .9, 1.25)]},
 "arun_side_w": {"plaster": [("plaster", 117, 548, 1.35, 1.1)]},
}
PAD = 60
def make(pose, prop, items0):
    outs = []
    for sfx in ("", "_m1", "_m2"):
        f = os.path.join(G, pose + sfx + ".png")
        if not os.path.exists(f): continue
        src = Image.open(f).convert("RGBA"); im = Image.new("RGBA", (src.width + 2 * PAD, src.height), (0, 0, 0, 0)); im.paste(src, (PAD, 0)); items = [it if it[0] == "callarm" else (it[0], it[1] + PAD) + tuple(it[2:]) if it[0] != "thumb" else (it[0], it[1] + PAD, it[2], it[3] + PAD, it[4]) for it in items0]   # room at the sides for what the hand holds
        a = np.array(im); lay = Image.new("RGBA", (im.width * SS, im.height * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(lay, "RGBA")
        for it in items:
            k = it[0]
            if k == "callarm": callarm(d, PAD)
            elif k == "phone": phone(d, it[1], it[2], it[3])
            elif k == "phoneon": phone(d, it[1], it[2], it[3], True)
            elif k == "bag": bag(d, it[1], it[2], it[3])
            elif k == "torch": torch(d, it[1], it[2], it[3])
            elif k == "torchlit": torch(d, it[1], it[2], it[3], True)
            elif k == "lantern": lantern(d, it[1], it[2], it[3])
            elif k == "plaster": plaster(d, it[1], it[2], it[3], it[4])
            elif k == "cut": cut(d, it[1], it[2], it[3])
            elif k == "thumb":
                xm, ym = int((it[1] + it[3]) / 2), int((it[2] + it[4]) / 2); reg = a[max(0, ym - 14):ym + 14, max(0, xm - 14):xm + 14].reshape(-1, 4); reg = reg[reg[:, 3] > 200]; lum = reg[:, :3].mean(1)
                skin = tuple(int(v) for v in np.median(reg[lum >= np.percentile(lum, 60)], 0)[:3]) + (255,); thumb(d, it[1], it[2], it[3], it[4], skin)
        im.alpha_composite(lay.resize(im.size, Image.LANCZOS)); im.save(os.path.join(G, "%s+%s%s.png" % (pose, prop, sfx)), optimize=True); outs.append(im)
    return outs[0]
if __name__ == "__main__":
    cells = []
    for pose, props in HOLD.items():
        for prop, items in props.items():
            im = make(pose, prop, items); b = Image.new("RGBA", im.size, (196, 214, 232, 255)); b.alpha_composite(im); s = 560 / im.height; t = b.resize((int(im.width * s), 560), Image.LANCZOS).convert("RGB")
            c = Image.new("RGB", (330, 590), (20, 30, 50)); c.paste(t, ((330 - t.width) // 2, 30)); ImageDraw.Draw(c).text((6, 8), pose + " + " + prop, fill=(255, 255, 255)); cells.append(c); print(pose + "+" + prop)
    if len(sys.argv) > 1:
        sh = Image.new("RGB", (330 * len(cells), 590)); [sh.paste(c, (i * 330, 0)) for i, c in enumerate(cells)]; sh.save(sys.argv[1], quality=90); print(sys.argv[1])
