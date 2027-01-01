"""make_mouths8.py: the TALKING FRAMES (teacher, 29 Dec 2026: "I need Basil, Momo and Pip's mouth to move as they speak, like the
previous series"). For each of the 18 official buddy pictures (bud8/<who>_<pose>.png) and for the guests' pictures that speak
(gst8/<name>_<view>.png) it writes copies of the SAME picture with only the mouth repainted, in the picture's own line colour and
line weight:  <pose>_m1.png (half open) and <pose>_m2.png (open);  for a picture whose mouth is already open (Pip's and Momo's
gasp, Basil's laugh)  <pose>_m0.png (closed) and <pose>_m1.png (half), the picture itself being the open frame.
How (sixth pass, 31 Dec 2026: the teacher failed the first frames, "the pet buddies open way too small ... Basil's mouth is the worst. The lady is the
worst"; the open frames now follow the old series' open mouths: dark inside, the tongue, about twice as deep and three times the area):
"w" = Pip's and Momo's small mouth (the nose line J, the two arcs' low points L and R): a round open mouth hangs from the join between the arcs;
"lens" = Basil's wide lizard mouth: his own mouth line is traced from corner to corner and stays as the upper lip, the lower jaw drops under the whole
of it; "squeeze" = a mouth painted open (the gasps) is made less tall inside a hand-drawn outline, the fur under it drawn up into the room it leaves
(basil_laugh has no frames: a hand is in front of the mouth and he never speaks in it); "smile" = a guest's small mouth line between A and B: the old
line is inpainted out of the skin, the open mouth drawn in the picture's own line colour, and in a side view the face's outline is never painted on.
The mouth positions were read off the pictures by eye (the MOUTHS table). Writes mouths.json in both folders and
adds the frame list ("m", "open") to bud8/manifest.js and gst8/manifest.js.   python3 make_mouths8.py [debug sheet dir]"""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); SS = 4
RED, TONGUE = {"pip": (108, 54, 68), "momo": (92, 42, 56), "basil": (112, 54, 62), "g": (106, 40, 44)}, {"pip": (230, 150, 158), "momo": (226, 122, 120), "basil": (226, 146, 140), "g": (224, 122, 114)}   # the insides and the tongues of the pictures' own open mouths (the gasps, the laugh)
MOUTHS = {
  # Pip
  "bud8/pip_present": dict(k="w", J=(227.8, 380.2), L=(210, 382.5), R=(248, 382.5), d=(34, 62), bulge=1.0, lw=4.2),
  "bud8/pip_reach": dict(k="w", J=(643.5, 410.8), L=(622, 418.5), R=(659, 406), d=(34, 62), bulge=1.0, lw=4.2),
  "bud8/pip_smile": dict(k="w", J=(683.5, 412.5), L=(661, 424.5), R=(701, 405), d=(34, 62), bulge=1.0, lw=4.2),
  "bud8/pip_thumbsup": dict(k="w", J=(612.2, 391.5), L=(592, 402), R=(633, 388.5), d=(34, 62), bulge=1.0, lw=4.2),
  "bud8/pip_worried": dict(k="w", J=(636.5, 405.5), L=(606, 428.5), R=(651.5, 419), d=(20, 38), f=(.9, 1), bulge=.5, bow=0, lw=4.2),
  "bud8/pip_gasp": dict(k="squeeze", poly=[(580, 378), (584, 373), (592, 370), (600, 368), (608, 368), (614, 371), (619, 376), (620, 386), (617, 396), (612, 403), (604, 408), (597, 410), (590, 407), (584, 402), (580, 395)], lw=4, f=(.3, .62), under=10),
  # Momo
  "bud8/momo_stand": dict(k="w", J=(503, 315), L=(481, 340), R=(516, 333.5), d=(15, 30), bow=5, lw=5),
  "bud8/momo_thumbsup": dict(k="w", J=(405.8, 282.5), L=(380, 303), R=(424, 295), d=(15, 30), bow=5, lw=5),
  "bud8/momo_wave": dict(k="w", J=(452.8, 374), L=(429, 380.5), R=(474, 398), d=(15, 30), bow=5, lw=5),
  "bud8/momo_wave2": dict(k="w", J=(433.8, 298.5), L=(409, 319.5), R=(458, 313.5), d=(15, 30), bow=5, lw=5),
  "bud8/momo_worried": dict(k="w", J=(476, 355), L=(449, 379), R=(499, 368), d=(10, 22), f=(.8, 1), bow=0, lw=5),
  "bud8/momo_gasp": dict(k="squeeze", poly=[(396, 288), (410, 292), (424, 281), (428, 268), (440, 272), (454, 270), (452, 290), (447, 314), (441, 328), (428, 338), (412, 334), (401, 318), (397, 300)], top_min=285, lw=6, f=(.3, .62)),
  # Basil: span = his mouth line from one corner to the other (the curl at each end left out), u0 = where under the snout the jaw drops most
  "bud8/basil_explain": dict(k="lens", seed=(510, 240), span=(426, 680), d=(67, 99), bot=([(430, 230.3), (432, 230.6), (434, 231.0), (436, 231.3), (438, 231.7), (440, 232.2), (442, 232.6), (444, 233.0), (446, 233.4), (448, 233.9), (450, 234.3), (452, 234.7), (454, 235.1), (456, 235.6), (458, 236.0), (460, 236.4), (462, 236.8), (464, 237.2), (466, 237.6), (468, 238.0), (470, 238.4), (472, 238.8), (474, 239.2), (476, 239.6), (478, 239.9), (480, 240.3), (482, 240.7), (484, 241.0), (486, 241.4), (488, 241.7), (490, 242.0), (492, 242.3), (494, 242.7), (496, 243.0), (498, 243.3), (500, 243.6), (502, 243.9), (504, 244.1), (506, 244.4), (508, 244.7), (510, 244.9), (512, 245.2), (514, 245.4), (516, 245.7), (518, 245.9), (520, 246.2), (522, 246.4), (524, 246.6), (526, 246.9), (528, 247.1), (530, 247.3), (532, 247.6), (534, 247.8), (536, 248.0), (538, 248.3), (540, 248.5), (542, 248.7), (544, 249.0), (546, 249.2), (548, 249.4), (550, 249.6), (552, 249.8), (554, 250.0), (556, 250.2), (558, 250.3), (560, 250.5), (562, 250.6), (564, 250.8), (566, 250.9), (568, 250.9), (570, 251.0), (572, 251.1), (574, 251.1), (576, 251.1), (578, 251.0), (580, 251.0), (582, 250.9), (584, 250.8), (586, 250.7), (588, 250.6), (590, 250.4), (592, 250.2), (594, 250.1), (596, 249.8), (598, 249.6), (600, 249.4), (602, 249.1), (604, 248.8), (606, 248.6), (608, 248.3), (610, 247.9), (612, 247.6), (614, 247.3), (616, 246.9), (618, 246.5), (620, 246.1), (622, 245.7), (624, 245.3), (626, 244.9), (628, 244.4), (630, 243.9), (632, 243.4), (634, 242.8), (636, 242.2), (638, 241.6), (640, 240.9), (642, 240.1), (644, 239.3), (646, 238.4), (648, 237.4), (650, 236.4), (652, 235.1), (654, 233.8), (656, 232.2), (658, 230.5), (660, 228.5), (662, 226.3), (664, 223.7), (666, 220.9), (668, 217.7), (670, 214.3), (672, 210.7), (674, 206.9), (676, 203.3)], [(430, 231.1), (432, 231.6), (434, 232.2), (436, 232.8), (438, 233.4), (440, 234.1), (442, 234.8), (444, 235.5), (446, 236.2), (448, 237.0), (450, 237.7), (452, 238.4), (454, 239.1), (456, 239.8), (458, 240.5), (460, 241.3), (462, 242.0), (464, 242.7), (466, 243.4), (468, 244.1), (470, 244.8), (472, 245.4), (474, 246.1), (476, 246.8), (478, 247.5), (480, 248.1), (482, 248.8), (484, 249.5), (486, 250.1), (488, 250.7), (490, 251.4), (492, 252.0), (494, 252.6), (496, 253.2), (498, 253.8), (500, 254.3), (502, 254.9), (504, 255.4), (506, 255.9), (508, 256.4), (510, 256.9), (512, 257.4), (514, 257.8), (516, 258.3), (518, 258.7), (520, 259.1), (522, 259.5), (524, 259.9), (526, 260.2), (528, 260.6), (530, 260.9), (532, 261.2), (534, 261.5), (536, 261.8), (538, 262.1), (540, 262.3), (542, 262.6), (544, 262.8), (546, 263.0), (548, 263.2), (550, 263.4), (552, 263.5), (554, 263.7), (556, 263.8), (558, 264.0), (560, 264.1), (562, 264.2), (564, 264.3), (566, 264.4), (568, 264.5), (570, 264.5), (572, 264.6), (574, 264.6), (576, 264.6), (578, 264.6), (580, 264.6), (582, 264.6), (584, 264.6), (586, 264.5), (588, 264.5), (590, 264.4), (592, 264.3), (594, 264.2), (596, 264.0), (598, 263.9), (600, 263.7), (602, 263.5), (604, 263.3), (606, 263.1), (608, 262.8), (610, 262.5), (612, 262.2), (614, 261.9), (616, 261.5), (618, 261.1), (620, 260.7), (622, 260.2), (624, 259.7), (626, 259.1), (628, 258.5), (630, 257.9), (632, 257.1), (634, 256.4), (636, 255.5), (638, 254.6), (640, 253.6), (642, 252.5), (644, 251.4), (646, 250.1), (648, 248.8), (650, 247.3), (652, 245.8), (654, 244.0), (656, 242.2), (658, 240.1), (660, 237.8), (662, 235.2), (664, 232.3), (666, 229.1), (668, 225.5), (670, 221.5), (672, 217.3), (674, 212.9), (676, 208.4)]), lw=5),   # teacher 1 Jan 2027: lower lip = teacher's green lines, smoothed (Catmull-Rom + blur, no pointy bends)
  "bud8/basil_smile": dict(k="lens", seed=(480, 251), span=(391, 673), d=(75, 110), lw=5),
  "bud8/basil_thumbsup": dict(k="lens", seed=(350, 238), span=(116, 440), d=(72, 108), bot=([(137, 217), (154, 235), (172, 251), (189, 262), (206, 270), (224, 275), (241, 278), (258, 279), (276, 278), (293, 276), (311, 273), (328, 268), (345, 262), (363, 256), (380, 249), (398, 240), (415, 232)], [(132, 217), (150, 239), (167, 259), (185, 275), (202, 287), (219, 296), (237, 301), (254, 303), (272, 303), (289, 301), (306, 296), (324, 290), (341, 282), (358, 272), (376, 262), (393, 249), (411, 236)]), lw=5),
  "bud8/basil_wave": dict(k="lens", seed=(370, 244), span=(308, 578), d=(72, 105), lw=5),
  "bud8/basil_worried": dict(k="lens", seed=(560, 248), span=(452, 702), d=(66, 97), lw=5),
  # the guests who speak in a picture
  "gst8/arun_side": dict(k="smile", A=(222, 239.4), B=(241, 243), d=(6.5, 12), lw=2.8),
  "gst8/kuya_jun_side": dict(k="smile", A=(230, 211), B=(249, 217), d=(6.5, 12), lw=2.8),
  "gst8/okafor_side": dict(k="smile", A=(214, 189), B=(233, 196), d=(6.5, 12), lw=2.8),
  "gst8/lakshmi_side": dict(k="smile", A=(222, 175), B=(238, 181), d=(6.5, 12), lw=2.8),
  "gst8/lakshmi_front": dict(k="smile", A=(143, 178), B=(189, 178), d=(9, 16), sag=7, lw=3.2),
  "gst8/kuya_jun_front": dict(k="smile", A=(194, 218), B=(248, 218), d=(10, 18), sag=8, lw=3.2),
  "gst8/okafor_front": dict(k="smile", A=(132, 192), B=(178, 192), d=(9, 16), sag=6, lw=3.2),
  # the pose pictures (31 Dec 2026) in which the guest speaks
  "gst8/arun_tray": dict(k="smile", A=(269.5, 277.5), B=(285, 278.5), d=(6.5, 12), lw=2.8),
  "gst8/arun_palm": dict(k="smile", A=(188, 300), B=(220, 298), d=(8, 14), sag=-7.5, lw=3.2),
  "gst8/arun_arm_forward": dict(k="smile", A=(243, 251.5), B=(259, 254.5), d=(6.5, 12), lw=2.8),
  "gst8/arun_arm_forward_g": dict(k="smile", A=(243, 251.5), B=(259, 254.5), d=(6.5, 12), lw=2.8),
  "gst8/mrs_diaz_sit": dict(k="smile", A=(240, 265.5), B=(259.5, 263), d=(6.5, 12), lw=2.8),
  "gst8/mrs_diaz_crawl": dict(k="smile", A=(517, 272.5), B=(540, 277), d=(6.5, 12), lw=2.8),
  "gst8/bea_kneel_cup": dict(k="smile", A=(359.5, 264), B=(375, 266.5), d=(6, 11), lw=2.8),
  "gst8/okafor_arm_forward": dict(k="smile", A=(228, 203), B=(249, 210), d=(6.5, 12), lw=2.8),
  "gst8/kuya_jun_pole": dict(k="smile", A=(231, 292.5), B=(259, 303), d=(7, 13), lw=3.2),
  "gst8/lola_nena_kneel_reach": dict(k="smile", A=(287, 232), B=(309.5, 239), d=(6.5, 12), lw=2.8),
  "gst8/leo_crawl": dict(k="smile", A=(512, 247.5), B=(533, 253), d=(6.5, 12), lw=2.8),
  "gst8/kuya_jun_hands_head": dict(k="shrink", box=(186, 231, 304, 297), fill=(250, 302), f=(.42, .72)),   # an open mouth with plain skin all round: the whole mouth is made less tall, from its upper lip
}
def bez(a, c, b, n=24): return [((1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]) for u in [i / n for i in range(n + 1)]]
def linecol(rgb, al, p, r=7):
    x, y = int(p[0]), int(p[1]); reg = rgb[y - r:y + r + 1, x - r:x + r + 1].reshape(-1, 3).astype(np.float32); lum = reg.mean(1); return tuple(int(v) for v in np.median(reg[lum <= np.percentile(lum, 8)], 0))
def paint(im, shapes, soft=.45):
    """shapes: list of (kind, pts, colour, width) in picture pixels: 'fill' polygon, 'line' open stroke, 'clipfill' = (poly, clip poly). Drawn 4x and laid on the picture (its own alpha is kept)."""
    pts = [q for s in shapes for q in (s[1] if s[0] != "clipfill" else s[1][0])]; x0 = int(min(p[0] for p in pts)) - 12; y0 = int(min(p[1] for p in pts)) - 12; x1 = int(max(p[0] for p in pts)) + 13; y1 = int(max(p[1] for p in pts)) + 13
    x0, y0 = max(0, x0), max(0, y0); x1, y1 = min(im.shape[1], x1), min(im.shape[0], y1); W, H = (x1 - x0) * SS, (y1 - y0) * SS; lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); T = lambda P: [((p[0] - x0) * SS, (p[1] - y0) * SS) for p in P]
    for s in shapes:
        if s[0] == "fill": d.polygon(T(s[1]), fill=s[2] + (255,))
        elif s[0] == "line":
            P = T(s[1]); w = s[3] * SS; d.line(P, fill=s[2] + (255,), width=int(round(w)), joint="curve")
            for p in (P[0], P[-1]): d.ellipse((p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2), fill=s[2] + (255,))
        elif s[0] == "clipfill":
            m1 = Image.new("L", (W, H), 0); ImageDraw.Draw(m1).polygon(T(s[1][0]), fill=255); m2 = Image.new("L", (W, H), 0); ImageDraw.Draw(m2).polygon(T(s[1][1]), fill=255)
            lay.paste(Image.new("RGBA", (W, H), s[2] + (255,)), (0, 0), Image.fromarray(np.minimum(np.array(m1), np.array(m2))))
            d = ImageDraw.Draw(lay)
    small = np.array(lay.resize((x1 - x0, y1 - y0), Image.LANCZOS).filter(ImageFilter.GaussianBlur(soft))).astype(np.float32); a = small[..., 3:4] / 255
    reg = im[y0:y1, x0:x1].astype(np.float32); reg[..., :3] = reg[..., :3] * (1 - a) + small[..., :3] * a; im[y0:y1, x0:x1] = reg.clip(0, 255).astype(np.uint8)
def norm(v): n = math.hypot(*v) or 1; return (v[0] / n, v[1] / n)
def mixc(a, b, k): return tuple(int(round(a[i] * (1 - k) + b[i] * k)) for i in range(3))
def w_mouth(im, who, S, i):
    """Pip's and Momo's small mouth: the two arcs stay; between their low points L and R a round open mouth hangs from the join J (dark inside, the tongue at the bottom), as the old series' open frames."""
    J, L0, R0 = S["J"], S["L"], S["R"]; f = S.get("f", (.86, 1))[i]; d = S["d"][i]; bow = S.get("bow", 3) * f; col = linecol(im[..., :3], im[..., 3], J)
    L = (J[0] + (L0[0] - J[0]) * f, J[1] + (L0[1] - J[1]) * f); R = (J[0] + (R0[0] - J[0]) * f, J[1] + (R0[1] - J[1]) * f); mid = ((L[0] + R[0]) / 2, (L[1] + R[1]) / 2)
    n = norm((-(R[1] - L[1]), R[0] - L[0])); n = n if n[1] > 0 else (-n[0], -n[1])   # down, square to the mouth
    def edge(a, b):   # a bowed edge from the join out to an arc's low point
        m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); o = norm((m[0] - mid[0], m[1] - mid[1] + 1e-3)); return bez(a, (m[0] + o[0] * bow + n[0] * bow * .6, m[1] + o[1] * bow + n[1] * bow * .6), b, 12)
    N = 32; pr = lambda u: math.sin(math.pi * u) ** .62; bg = S.get("bulge", 0)   # bulge: the sides swell out under the arcs (Pip: his arcs are narrow, the mouth is as wide as Momo's)
    bot = [(L[0] + (R[0] - L[0]) * (k / N - bg * math.sin(math.pi * k / N) * math.cos(math.pi * k / N) / 2) + n[0] * d * pr(k / N), L[1] + (R[1] - L[1]) * (k / N - bg * math.sin(math.pi * k / N) * math.cos(math.pi * k / N) / 2) + n[1] * d * pr(k / N)) for k in range(N + 1)]; shape = edge(J, L) + bot + edge(J, R)[::-1]
    hw = math.hypot(R[0] - L[0], R[1] - L[1]) / 2 * (1 + bg * .3); tc = (mid[0] + n[0] * d * .86, mid[1] + n[1] * d * .86); tr = (hw * .7, d * .46); ang = math.atan2(R[1] - L[1], R[0] - L[0])
    tong = [(tc[0] + math.cos(a) * tr[0] * math.cos(ang) - math.sin(a) * tr[1] * math.sin(ang), tc[1] + math.cos(a) * tr[0] * math.sin(ang) + math.sin(a) * tr[1] * math.cos(ang)) for a in [k * math.pi / 18 for k in range(36)]]
    paint(im, [("fill", shape, RED[who]), ("clipfill", (tong, shape), TONGUE[who]), ("line", shape + [shape[0]], col, S["lw"])])
def trace(rgb, seed, x0, x1):
    lum = rgb.astype(np.float32).mean(2); ys = {}; 
    for rng in (range(int(seed[0]), x1 + 1), range(int(seed[0]) - 1, x0 - 1, -1)):
        y = seed[1]
        for x in rng:
            a = int(round(y)) - 4; win = lum[a:a + 9, x]; j = int(np.argmin(win)); wgt = np.maximum(0, 105 - win) ** 2;   # the dark line only (the skin over it is darker than the beard under it and must not pull the trace up)
            y = .5 * y + .5 * (a + float((wgt * np.arange(9)).sum() / max(wgt.sum(), 1e-3))); ys[x] = y
    xs = sorted(ys); Y = np.array([ys[x] for x in xs]); Y = np.convolve(np.pad(Y, 4, mode="edge"), np.ones(9) / 9, mode="valid"); return [(x, float(y)) for x, y in zip(xs, Y)]
def lens_mouth(im, who, S, i):
    """Basil's wide lizard mouth, the teacher's green line: his own closed smile line, traced from corner to corner, is the top edge and stays as painted; the bottom edge is one smooth U hung from the left corner to the right corner (depth d under the straight line between the corners), meeting the smile line in a point at each corner: one lens, a slice of melon. Dark inside, the tongue lying in the bottom."""
    xa, xb = S["span"]; d = S["d"][i]; top = trace(im[..., :3], S["seed"], xa - 6, xb + 6); top = [p for p in top if xa <= p[0] <= xb]; col = linecol(im[..., :3], im[..., 3], top[len(top) // 2], 4); n = len(top) - 1
    (x0, y0), (x1, y1) = top[0], top[-1]; prof = lambda u: math.sin(math.pi * u) ** (1 - .35 * u)   # a little fuller on the far side, as drawn
    bot = [(x, max(y, y0 + (y1 - y0) * k / n + d * prof(k / n))) for k, (x, y) in enumerate(top)]
    if "bot" in S:   # the lower jaw line measured off the teacher's drawing (picture coordinates), joined to the two corners
        g = [(x0, y0)] + list(S["bot"][i]) + [(x1, y1)]; yb = np.interp([p[0] for p in top], [p[0] for p in g], [p[1] for p in g]); yb = np.convolve(np.pad(yb, 6, mode="edge"), np.ones(13) / 13, "valid"); bot = [(x, max(y, float(b))) for (x, y), b in zip(top, yb)]; bot[0], bot[-1] = top[0], top[-1]; d = 1.25 * max(b[1] - t[1] for b, t in zip(bot, top))
    shape = top + bot[::-1]; ta, tb = .2, .82
    tong = [(x, bot[k][1] - .4 * d * math.sin(math.pi * (k / n - ta) / (tb - ta)) ** .5) for k, (x, y) in enumerate(top) if ta <= k / n <= tb]; tongs = tong + [b for k, b in enumerate(bot) if ta <= k / n <= tb][::-1]
    shade = top + [(x, y + .25 * (bot[k][1] - y)) for k, (x, y) in enumerate(top)][::-1]   # the roof of the mouth, in the upper lip's shadow
    paint(im, [("fill", shape, RED[who]), ("clipfill", (shade, shape), mixc(RED[who], (40, 20, 30), .35)), ("clipfill", (tongs, shape), TONGUE[who]), ] + ([] if "bot" in S else [("line", tong, mixc(TONGUE[who], RED[who], .45), 1.6)]) + [("line", bot, col, S["lw"]), ("line", top, col, S["lw"])])
def squeeze_mouth(im, who, S, f):
    """a mouth that is painted open is made less tall: every column is closed towards its upper line; the upper and the lower outline keep their weight, the inside and the tongue between them shrink, and the fur just under the mouth is drawn out upwards into the room that is left (no flat patch). Worked 4x and laid back, so the lines stay smooth."""
    P = np.array(S["poly"], np.float32); x0, y0, x1, y1 = int(P[:, 0].min()) - 14, int(P[:, 1].min()) - 14, int(P[:, 0].max()) + 15, int(P[:, 1].max()) + 15; crop = im[y0:y1, x0:x1, :3]; h0, w0 = crop.shape[:2]
    rgb = cv2.resize(crop, (w0 * SS, h0 * SS), interpolation=cv2.INTER_CUBIC).astype(np.float32); H, W = rgb.shape[:2]; pm = np.zeros((H, W), np.uint8); cv2.fillPoly(pm, [((P - (x0, y0)) * SS).round().astype(np.int32)], 1)
    if "top_min" in S: pm[:int((S["top_min"] - y0) * SS)] = 0   # what is above this row stays as painted (the notch under the nose)
    M = pm > 0; lw = int(math.ceil(S["lw"])) * SS; out = rgb.copy()
    for x in np.nonzero(M.any(0))[0]:
        ys = np.nonzero(M[:, x])[0]; yt, yb = int(ys[0]), int(ys[-1]); h = yb - yt + 1; seg = rgb[yt:yb + 1, x]
        if h <= 2 * lw + 2: h2 = max(1, int(round(h * max(f, .5)))); src = np.linspace(0, h - 1, h2)
        else: mid = max(1, int(round((h - 2 * lw) * f))); src = np.concatenate([np.arange(lw), np.linspace(lw, h - lw - 1, mid), np.arange(h - lw, h)])
        E = min(S.get("under", 12) * SS, H - 2 - yb); src = np.concatenate([src, np.linspace(h, h + E - 1, h + E - len(src))]); seg = rgb[yt:yb + 1 + E, x]; hh = len(seg)   # the fur just under the mouth is drawn out upwards into the room the mouth leaves
        a = np.floor(src).astype(int); b = np.minimum(a + 1, hh - 1); w = (src - a)[:, None]; new = seg[a] * (1 - w) + seg[b] * w; out[yt:yt + len(new), x] = new
    al = cv2.GaussianBlur(cv2.dilate(pm, np.ones((2 * SS + 1, 2 * SS + 1), np.uint8)).astype(np.float32), (0, 0), SS * .8)[..., None]; out = cv2.GaussianBlur(out, (0, 0), SS * .35) * al + rgb * (1 - al)
    im[y0:y1, x0:x1, :3] = cv2.resize(out, (w0, h0), interpolation=cv2.INTER_AREA).clip(0, 255).astype(np.uint8)
def shrink_mouth(im, S, f):
    x0, y0, x1, y1 = S["box"]; rgb = im[..., :3].astype(np.float32); fx, fy = S["fill"]; fill = np.median(rgb[fy - 3:fy + 4, fx - 3:fx + 4].reshape(-1, 3), 0); reg = rgb[y0:y1, x0:x1]; h = y1 - y0; h2 = max(2, int(round(h * f)))
    small = cv2.resize(reg, (x1 - x0, h2), interpolation=cv2.INTER_AREA); out = np.zeros_like(reg) + fill; out[:h2] = small
    m = np.zeros((h, x1 - x0), np.float32); m[2:-2, 2:-2] = 1; m = cv2.GaussianBlur(m, (0, 0), 1.2)[..., None]; rgb[y0:y1, x0:x1] = reg * (1 - m) + out * m; im[..., :3] = rgb.clip(0, 255).astype(np.uint8)
def smile_mouth(im, who, S, i):
    """a guest's small mouth line between A and B. The old line is taken out of the skin (inpainted from the skin round it, so no patch shows), then the open mouth is drawn in the picture's own line colour: the upper lip where the line was, the lower lip dropped, dark inside, the tongue. In a side view the face's outline is never painted on: the mouth ends at it."""
    A, B = S["A"], S["B"]; d = S["d"][i]; sag = S.get("sag", 2); side = "sag" not in S; al0 = im[..., 3].copy(); rgb0 = im[..., :3].copy(); H, W = al0.shape
    if side: A = (A[0] + (A[0] - B[0]) * S.get("ext", .18), A[1] + (A[1] - B[1]) * S.get("ext", .18))
    mid = ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2); n = norm((-(B[1] - A[1]), B[0] - A[0])); n = n if n[1] > 0 else (-n[0], -n[1]); A0 = S["A"]
    old = bez(A0, ((A0[0] + B[0]) / 2 + n[0] * 2 * sag, (A0[1] + B[1]) / 2 + n[1] * 2 * sag), B, 30); lum = rgb0.astype(np.float32).mean(2)
    sx, sy = int(mid[0] - n[0] * 12 - (B[0] - A[0]) * (.25 if side else 0)), int(mid[1] - n[1] * 12 - (B[1] - A[1]) * (.25 if side else 0)); skin = np.median(rgb0[sy - 2:sy + 3, sx - 2:sx + 3].reshape(-1, 3), 0); sl = float(skin.mean())
    prot = cv2.dilate((al0 < 128).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))) > 0 if side else np.zeros((H, W), bool)   # the face's outline (it lies along the picture's edge): hands off
    near = np.zeros((H, W), np.uint8); cv2.polylines(near, [np.array(old, np.float32).round().astype(np.int32)], False, 1, int(S["lw"] + 18)); line = (near > 0) & (lum < sl * .62) & ~prot   # the line's own dark pixels only (a cheek line or a blush beside the mouth is lighter and stays)
    line = cv2.dilate(line.astype(np.uint8), np.ones((5, 5), np.uint8)) & (~prot).astype(np.uint8); col = tuple(int(v) for v in np.median(rgb0[(near > 0) & (lum < sl * .45)].reshape(-1, 3), 0)) if ((near > 0) & (lum < sl * .45)).sum() > 5 else (24, 20, 22)
    x0, y0, x1, y1 = int(min(A[0], B[0])) - 30, int(min(A[1], B[1])) - 30, int(max(A[0], B[0])) + 30, int(max(A[1], B[1])) + 40; x0, y0 = max(0, x0), max(0, y0); x1, y1 = min(W, x1), min(H, y1)
    crop = np.ascontiguousarray(im[y0:y1, x0:x1, :3]); im[y0:y1, x0:x1, :3] = cv2.inpaint(crop, np.ascontiguousarray(line[y0:y1, x0:x1]) * 255, 3, cv2.INPAINT_TELEA)
    lift = S.get("lift", 1.5 if side else sag * .9); top = bez(A, (mid[0] + n[0] * lift, mid[1] + n[1] * lift), B, 16); N = 28; pr = lambda u: math.sin(math.pi * u) ** .7
    bot = [(A[0] + (B[0] - A[0]) * k / N + n[0] * (lift * 2 * (k / N) * (1 - k / N) + d * pr(k / N)), A[1] + (B[1] - A[1]) * k / N + n[1] * (lift * 2 * (k / N) * (1 - k / N) + d * pr(k / N))) for k in range(N + 1)]; shape = top + bot[::-1]
    hw = math.hypot(B[0] - A[0], B[1] - A[1]) / 2; ang = math.atan2(B[1] - A[1], B[0] - A[0]); tc = (mid[0] + n[0] * (d * .92 + lift * .5), mid[1] + n[1] * (d * .92 + lift * .5)); tr = (hw * .62, d * .44)
    tong = [(tc[0] + math.cos(a) * tr[0] * math.cos(ang) - math.sin(a) * tr[1] * math.sin(ang), tc[1] + math.cos(a) * tr[0] * math.sin(ang) + math.sin(a) * tr[1] * math.cos(ang)) for a in [k * math.pi / 18 for k in range(36)]]
    paint(im, [("fill", shape, RED["g"]), ("clipfill", (tong, shape), TONGUE["g"]), ("line", shape + [shape[0]], col, S["lw"])])
    if side: a = cv2.GaussianBlur(prot.astype(np.float32), (0, 0), .8)[..., None]; im[..., :3] = (im[..., :3] * (1 - a) + rgb0 * a).round().clip(0, 255).astype(np.uint8)
    im[..., 3] = al0
if __name__ == "__main__":
    dbg = sys.argv[1] if len(sys.argv) > 1 else None; frames = {"bud8": {}, "gst8": {}}; tiles = {}
    for key, S in MOUTHS.items():
        folder, name = key.split("/"); who = name.split("_")[0] if folder == "bud8" else "g"; base = np.array(Image.open(os.path.join(HERE, key + ".png")).convert("RGBA")); outs = []
        if S["k"] == "shrink":
            for tag, f in zip(("m0", "m1"), S["f"]): im = base.copy(); shrink_mouth(im, S, f); outs.append((tag, im))
            frames[folder][name] = {"frames": ["m0", "m1"], "open": 1}
        elif S["k"] == "squeeze":
            for tag, f in zip(("m0", "m1"), S.get("f", (.25, .6))):
                im = base.copy(); squeeze_mouth(im, who, S, f); outs.append((tag, im))
            frames[folder][name] = {"frames": ["m0", "m1"], "open": 1}
        else:
            for i, tag in enumerate(("m1", "m2")): im = base.copy(); {"w": w_mouth, "lens": lens_mouth, "smile": smile_mouth}[S["k"]](im, who, S, i); outs.append((tag, im))
            frames[folder][name] = {"frames": ["m1", "m2"], "open": 0}
        for tag, im in outs:
            assert (im[..., 3] == base[..., 3]).all(); Image.fromarray(im, "RGBA").save(os.path.join(HERE, f"{key}_{tag}.png"), optimize=True)
        if dbg:
            P = [(S["box"][0], S["box"][1]), (S["box"][2], S["box"][3])] if "box" in S else [S["J"]] if "J" in S else [S["A"], S["B"]] if "A" in S else [((S["span"][0] + S["span"][1]) / 2, S["seed"][1])] if "span" in S else S["poly"]; cx = int(sum(p[0] for p in P) / len(P)); cy = int(sum(p[1] for p in P) / len(P)); r = 150 if folder == "bud8" else 70; Z = 2 if folder == "bud8" else 4
            seq = [("as painted", base)] + outs if S["k"] not in ("squeeze", "shrink") else outs + [("as painted (open)", base)]; row = []
            for tag, im in seq:
                bgc = Image.new("RGBA", (im.shape[1], im.shape[0]), (112, 142, 200, 255)); bgc.alpha_composite(Image.fromarray(im, "RGBA")); c = bgc.crop((cx - r, cy - r, cx + r, cy + r)).resize((2 * r * Z, 2 * r * Z), Image.LANCZOS).convert("RGB"); ImageDraw.Draw(c).text((6, 4), f"{name} {tag}", fill=(255, 255, 255)); row.append(c)
            sh = Image.new("RGB", (sum(c.width for c in row), row[0].height)); x = 0
            for c in row: sh.paste(c, (x, 0)); x += c.width
            tiles.setdefault(who if folder == "bud8" else "guests", []).append(sh)
    for folder, var in (("bud8", "BUD8"), ("gst8", "GST8")):
        json.dump(frames[folder], open(os.path.join(HERE, folder, "mouths.json"), "w"), indent=0, sort_keys=True)
        p = os.path.join(HERE, folder, "manifest.js"); head, body = open(p).read().split(f"window.{var}=", 1); man = json.loads(body.rstrip().rstrip(";"))
        for k, v in man.items():
            nm = os.path.basename(v["file"])[:-4]; fr = frames[folder].get(nm, {}); v["m"] = fr.get("frames", []); v["open"] = fr.get("open", 0)
        open(p, "w").write(head + f"window.{var}=" + json.dumps(man) + ";\n")
    if dbg:
        os.makedirs(dbg, exist_ok=True)
        for who, rows in tiles.items():
            sh = Image.new("RGB", (max(r.width for r in rows), sum(r.height for r in rows))); y = 0
            for r in rows: sh.paste(r, (0, y)); y += r.height
            if who != "guests": sh = sh.resize((sh.width // 2, sh.height // 2), Image.LANCZOS)
            sh.save(os.path.join(dbg, f"mouths_{who}.jpg"), quality=90); print(os.path.join(dbg, f"mouths_{who}.jpg"), sh.size)
