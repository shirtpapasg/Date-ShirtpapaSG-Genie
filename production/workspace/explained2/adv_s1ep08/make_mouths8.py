"""make_mouths8.py: the TALKING FRAMES (teacher, 29 Dec 2026: "I need Basil, Momo and Pip's mouth to move as they speak, like the
previous series"). For each of the 18 official buddy pictures (bud8/<who>_<pose>.png) and for the guests' pictures that speak
(gst8/<name>_<view>.png) it writes copies of the SAME picture with only the mouth repainted, in the picture's own line colour and
line weight:  <pose>_m1.png (half open) and <pose>_m2.png (open);  for a picture whose mouth is already open (Pip's and Momo's
gasp, Basil's laugh)  <pose>_m0.png (closed) and <pose>_m1.png (half), the picture itself being the open frame.
How: "w" = Pip's and Momo's small mouth (the nose line J, the two arcs' low points L and R): the opening hangs under the join;
"lens" = Basil's long mouth line, traced in the picture: the lower jaw drops under it; "squeeze" = an open mouth is closed column
by column towards its upper line (the tongue, the teeth and the lower line move up with it); "smile" = a guest's small mouth line
between A and B. The mouth positions were read off the pictures by eye (the MOUTHS table). Writes mouths.json in both folders and
adds the frame list ("m", "open") to bud8/manifest.js and gst8/manifest.js.   python3 make_mouths8.py [debug sheet dir]"""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); SS = 4
RED, TONGUE = {"pip": (150, 62, 66), "momo": (112, 40, 54), "basil": (116, 52, 58), "g": (118, 44, 44)}, {"pip": (236, 160, 164), "momo": (240, 132, 132), "basil": (232, 142, 136), "g": (226, 120, 112)}
MOUTHS = {
  # Pip
  "bud8/pip_present": dict(k="w", J=(227.8, 380.2), L=(210, 382.5), R=(248, 382.5), d=(9, 17), lw=4.2),
  "bud8/pip_reach": dict(k="w", J=(643.5, 410.8), L=(622, 418.5), R=(659, 406), d=(9, 17), lw=4.2),
  "bud8/pip_smile": dict(k="w", J=(683.5, 412.5), L=(661, 424.5), R=(701, 405), d=(9, 17), lw=4.2),
  "bud8/pip_thumbsup": dict(k="w", J=(612.2, 391.5), L=(592, 402), R=(633, 388.5), d=(9, 17), lw=4.2),
  "bud8/pip_worried": dict(k="w", J=(636.5, 405.5), L=(606, 428.5), R=(651.5, 419), d=(3, 6.5), f=(.5, .85), bow=0, lw=4.2),
  "bud8/pip_gasp": dict(k="squeeze", poly=[(583.5, 379), (611, 370.5), (616, 376), (614, 387), (605.5, 401), (593, 407), (582, 398.5), (578, 388.5)], fill=(626, 396), lw=4),
  # Momo
  "bud8/momo_stand": dict(k="w", J=(503, 315), L=(481, 340), R=(516, 333.5), d=(6, 13), bow=5, lw=5),
  "bud8/momo_thumbsup": dict(k="w", J=(405.8, 282.5), L=(380, 303), R=(424, 295), d=(6, 13), bow=5, lw=5),
  "bud8/momo_wave": dict(k="w", J=(452.8, 374), L=(429, 380.5), R=(474, 398), d=(6, 13), bow=5, lw=5),
  "bud8/momo_wave2": dict(k="w", J=(433.8, 298.5), L=(409, 319.5), R=(458, 313.5), d=(6, 13), bow=5, lw=5),
  "bud8/momo_worried": dict(k="w", J=(476, 355), L=(449, 379), R=(499, 368), d=(3.5, 7), f=(.5, .85), bow=0, lw=5),
  "bud8/momo_gasp": dict(k="squeeze", poly=[(399, 289.5), (425.5, 276), (449, 279.5), (443, 314.5), (428, 333), (412, 329.5), (402, 312)], fill=(455.5, 325), lw=7, hd=1, half=dict(k="w", J=(426.8, 267), L=(407, 290.5), R=(446, 280), d=(10,), f=(1,), bow=5, lw=5)),
  # Basil
  "bud8/basil_explain": dict(k="lens", seed=(510, 239), span=(520, 662), d=(13, 27), lw=5),
  "bud8/basil_smile": dict(k="lens", seed=(430, 252), span=(440, 600), d=(13, 27), lw=5),
  "bud8/basil_thumbsup": dict(k="lens", seed=(290, 237), span=(196, 356), d=(13, 27), lw=5),
  "bud8/basil_wave": dict(k="lens", seed=(370, 242), span=(352, 506), d=(13, 27), lw=5),
  "bud8/basil_worried": dict(k="lens", seed=(520, 250), span=(490, 640), d=(10, 22), lw=5),
  "bud8/basil_laugh": dict(k="squeeze", poly=[(350, 215), (400, 205), (470, 198), (560, 183), (628, 192), (628, 296), (560, 304), (480, 296), (400, 256)], fill=(560, 322), lw=5, deep=1, half=dict(k="lens", seed=(540, 212), span=(497, 598), d=(17,), lw=5)),
  # the guests who speak in a picture
  "gst8/arun_side": dict(k="smile", A=(222, 239.4), B=(241, 243), d=(5.5, 10), lw=3.4),
  "gst8/kuya_jun_side": dict(k="smile", A=(230, 211), B=(249, 217), d=(5.5, 10), lw=3.4),
  "gst8/okafor_side": dict(k="smile", A=(214, 189), B=(233, 196), d=(5.5, 10), lw=3.4),
  "gst8/lakshmi_side": dict(k="smile", A=(222, 175), B=(238, 181), d=(5.5, 10), lw=3.4),
  "gst8/lakshmi_front": dict(k="smile", A=(143, 178), B=(189, 178), d=(11, 17), sag=7, lw=3.4),
  "gst8/kuya_jun_front": dict(k="smile", A=(194, 218), B=(248, 218), d=(12, 19), sag=8, lw=3.4),
  "gst8/okafor_front": dict(k="smile", A=(132, 192), B=(178, 192), d=(10, 16), sag=6, lw=3.4),
  # the pose pictures (31 Dec 2026) in which the guest speaks
  "gst8/arun_tray": dict(k="smile", A=(269.5, 277.5), B=(285, 278.5), d=(5.5, 10), lw=3.4),
  "gst8/arun_palm": dict(k="smile", A=(188, 300), B=(220, 298), d=(9, 14), sag=-7.5, lw=3.4),
  "gst8/arun_arm_forward": dict(k="smile", A=(243, 251.5), B=(259, 254.5), d=(5.5, 10), lw=3.4),
  "gst8/arun_arm_forward_g": dict(k="smile", A=(243, 251.5), B=(259, 254.5), d=(5.5, 10), lw=3.4),
  "gst8/mrs_diaz_sit": dict(k="smile", A=(240, 265.5), B=(259.5, 263), d=(5.5, 10), lw=3.4),
  "gst8/mrs_diaz_crawl": dict(k="smile", A=(517, 272.5), B=(540, 277), d=(5.5, 10), lw=3.4),
  "gst8/bea_kneel_cup": dict(k="smile", A=(359.5, 264), B=(375, 266.5), d=(5, 9), lw=3.4),
  "gst8/okafor_arm_forward": dict(k="smile", A=(228, 203), B=(249, 210), d=(5.5, 10), lw=3.4),
  "gst8/kuya_jun_pole": dict(k="smile", A=(231, 292.5), B=(259, 303), d=(6, 11), lw=3.8),
  "gst8/lola_nena_kneel_reach": dict(k="smile", A=(287, 232), B=(309.5, 239), d=(5.5, 10), lw=3.4),
  "gst8/leo_crawl": dict(k="smile", A=(512, 247.5), B=(533, 253), d=(5.5, 10), lw=3.4),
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
def w_mouth(im, who, S, i):
    J, L0, R0 = S["J"], S["L"], S["R"]; f = S.get("f", (.72, 1))[i]; d = S["d"][i]; bow = S.get("bow", 3) * f; col = linecol(im[..., :3], im[..., 3], J)
    L = (J[0] + (L0[0] - J[0]) * f, J[1] + (L0[1] - J[1]) * f); R = (J[0] + (R0[0] - J[0]) * f, J[1] + (R0[1] - J[1]) * f); mid = ((L[0] + R[0]) / 2, (L[1] + R[1]) / 2)
    n = norm((-(R[1] - L[1]), R[0] - L[0])); n = n if n[1] > 0 else (-n[0], -n[1])   # down, square to the mouth
    def edge(a, b):   # a bowed edge from the join out to an arc's low point
        m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); o = norm((m[0] - mid[0], m[1] - mid[1] + 1e-3)); return bez(a, (m[0] + o[0] * bow + n[0] * bow * .6, m[1] + o[1] * bow + n[1] * bow * .6), b, 12)
    bot = bez(L, (mid[0] + n[0] * 2 * d, mid[1] + n[1] * 2 * d), R); shape = edge(J, L) + bot + edge(J, R)[::-1]
    hw = math.hypot(R[0] - L[0], R[1] - L[1]) / 2; tc = (mid[0] + n[0] * d * 1.15, mid[1] + n[1] * d * 1.15); tr = (hw * .62, d * .62); ang = math.atan2(R[1] - L[1], R[0] - L[0])
    tong = [(tc[0] + math.cos(a) * tr[0] * math.cos(ang) - math.sin(a) * tr[1] * math.sin(ang), tc[1] + math.cos(a) * tr[0] * math.sin(ang) + math.sin(a) * tr[1] * math.cos(ang)) for a in [k * math.pi / 18 for k in range(36)]]
    paint(im, [("fill", shape, RED[who]), ("clipfill", (tong, shape), TONGUE[who]), ("line", shape + [shape[0]], col, S["lw"])])
def trace(rgb, seed, x0, x1):
    lum = rgb.astype(np.float32).mean(2); ys = {}; 
    for rng in (range(int(seed[0]), x1 + 1), range(int(seed[0]) - 1, x0 - 1, -1)):
        y = seed[1]
        for x in rng:
            a = int(round(y)) - 4; win = lum[a:a + 9, x]; j = int(np.argmin(win)); wgt = np.maximum(0, (win.max() - win)) ** 3; y = .5 * y + .5 * (a + float((wgt * np.arange(9)).sum() / max(wgt.sum(), 1e-3))); ys[x] = y
    xs = sorted(ys); Y = np.array([ys[x] for x in xs]); Y = np.convolve(np.pad(Y, 4, mode="edge"), np.ones(9) / 9, mode="valid"); return [(x, float(y)) for x, y in zip(xs, Y)]
def lens_mouth(im, who, S, i):
    xa, xb = S["span"]; d = S["d"][i]; top = trace(im[..., :3], S["seed"], xa - 6, xb + 6); top = [p for p in top if xa <= p[0] <= xb]; col = linecol(im[..., :3], im[..., 3], top[len(top) // 2], 4); n = len(top) - 1
    prof = lambda u, p=.75: math.sin(math.pi * u) ** p
    bot = [(x, y + d * prof(k / n)) for k, (x, y) in enumerate(top)]; shape = top + bot[::-1]
    tong = [(x, y + d * prof(k / n) - .5 * d * prof(min(1, max(0, (k / n - .2) / .6)), .6)) for k, (x, y) in enumerate(top) if .2 <= k / n <= .8]; tongs = tong + [b for k, b in enumerate(bot) if .2 <= k / n <= .8][::-1]
    paint(im, [("fill", shape, RED[who]), ("clipfill", (tongs, shape), TONGUE[who]), ("line", bot, col, S["lw"]), ("line", top, col, S["lw"])])
def squeeze_mouth(im, who, S, f):
    rgb = im[..., :3].astype(np.float32); H, W = rgb.shape[:2]; pm = np.zeros((H, W), np.uint8); cv2.fillPoly(pm, [np.array(S["poly"], np.float32).round().astype(np.int32)], 1)
    red = (rgb[..., 0] - rgb[..., 1] > 30) & (rgb[..., 0] - rgb[..., 2] > 18); M = (pm > 0) & red; M = cv2.morphologyEx(M.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)) > 0
    fx, fy = int(S["fill"][0]), int(S["fill"][1]); fill = np.median(rgb[fy - 3:fy + 4, fx - 3:fx + 4].reshape(-1, 3), 0); lw = int(math.ceil(S["lw"])) + 2; out = rgb.copy(); touched = np.zeros((H, W), np.uint8)
    for x in np.nonzero(M.any(0))[0]:
        ys = np.nonzero(M[:, x])[0]; yt, yb = int(ys[0]), int(ys[-1]); n = yb - yt + 1; below = rgb[min(H - 1, yb + lw + 3), x]; free = np.abs(below - fill).max() < 70   # under the lower line there is plain fur: the line can move
        n2 = int(round(f * n)); seg = rgb[yt:yb + 1 + (lw if free else 0), x]; end = yb + 1 + (lw if free else 0)
        new = np.empty((0, 3), np.float32)
        if n2 > 0: src = np.linspace(0, n - 1, n2); a = np.floor(src).astype(int); b = np.minimum(a + 1, n - 1); w = (src - a)[:, None]; new = seg[a] * (1 - w) + seg[b] * w
        if free and f > 0: new = np.concatenate([new, seg[n:]])
        col = np.concatenate([new, np.repeat(fill[None], max(0, (end - yt) - len(new)), 0)])[:end - yt]; out[yt:end, x] = col; touched[yt:end, x] = 1
    soft = cv2.GaussianBlur(out, (0, 0), .8); edge = cv2.dilate(touched, np.ones((3, 3), np.uint8)) > 0; out[edge] = soft[edge]; im[..., :3] = out.clip(0, 255).astype(np.uint8)
def shrink_mouth(im, S, f):
    x0, y0, x1, y1 = S["box"]; rgb = im[..., :3].astype(np.float32); fx, fy = S["fill"]; fill = np.median(rgb[fy - 3:fy + 4, fx - 3:fx + 4].reshape(-1, 3), 0); reg = rgb[y0:y1, x0:x1]; h = y1 - y0; h2 = max(2, int(round(h * f)))
    small = cv2.resize(reg, (x1 - x0, h2), interpolation=cv2.INTER_AREA); out = np.zeros_like(reg) + fill; out[:h2] = small
    m = np.zeros((h, x1 - x0), np.float32); m[2:-2, 2:-2] = 1; m = cv2.GaussianBlur(m, (0, 0), 1.2)[..., None]; rgb[y0:y1, x0:x1] = reg * (1 - m) + out * m; im[..., :3] = rgb.clip(0, 255).astype(np.uint8)
def erase_open(im, who, S):
    """an open mouth is painted out with the fur colour under it: the inside, the teeth, the tongue and the lower line go; the upper line stays (it is the closed mouth)."""
    rgb = im[..., :3].astype(np.float32); H, W = rgb.shape[:2]; pm = np.zeros((H, W), np.uint8); cv2.fillPoly(pm, [np.array(S["poly"], np.float32).round().astype(np.int32)], 1)
    red = (rgb[..., 0] - rgb[..., 1] > 30) & (rgb[..., 0] - rgb[..., 2] > 18); M = cv2.morphologyEx(((pm > 0) & red).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)) > 0
    fx, fy = int(S["fill"][0]), int(S["fill"][1]); fill = np.median(rgb[fy - 3:fy + 4, fx - 3:fx + 4].reshape(-1, 3), 0); lw = int(math.ceil(S["lw"])) + 3; E = np.zeros((H, W), np.uint8); xs = np.nonzero(M.any(0))[0]; top = {}
    for x in xs:
        ys = np.nonzero(M[:, x])[0]; yt, yb = int(ys[0]), int(ys[-1]); free = np.abs(rgb[min(H - 1, yb + lw + 3), x] - fill).max() < 70; E[yt:yb + 1 + (lw if free else 0), x] = 1; top[int(x)] = yt
        if S.get("deep"): E[yt:, x] = np.maximum(E[yt:, x], pm[yt:, x])   # down to the hand-drawn polygon's lower edge (the whole lower lip goes)
    if S.get("deep"):   # but never a hand in front of the mouth, nor its outline
        teal = ((rgb[..., 1] > rgb[..., 0] + 8) & (rgb[..., 2] > rgb[..., 0]) & (rgb.mean(2) > 95)).astype(np.uint8); teal = cv2.morphologyEx(teal, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); E[cv2.dilate(teal, np.ones((13, 13), np.uint8)) > 0] = 0
    if S.get("hd"):
        D = cv2.dilate(E, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * lw + 1, 2 * lw + 1))); lim = np.zeros((H, W), bool); x0, x1 = int(xs[0]), int(xs[-1])
        for x in range(max(0, x0 - lw - 1), min(W, x1 + lw + 2)): lim[top[min(max(x, x0), x1)] + S.get("hdy", 2):, x] = True
        E = ((E > 0) | ((D > 0) & lim)).astype(np.uint8)
    a = cv2.GaussianBlur(E.astype(np.float32), (0, 0), .9)[..., None]; a = np.clip(a * 1.6, 0, 1); im[..., :3] = (rgb * (1 - a) + fill * a).clip(0, 255).astype(np.uint8)
def smile_mouth(im, who, S, i):
    A, B = S["A"], S["B"]; d = S["d"][i]; sag = S.get("sag", 2); col = (24, 20, 22); mid = ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2); n = norm((-(B[1] - A[1]), B[0] - A[0])); n = n if n[1] > 0 else (-n[0], -n[1])
    sx, sy = int(mid[0] - n[0] * 14), int(mid[1] - n[1] * 14); skin = tuple(int(v) for v in np.median(im[sy - 2:sy + 3, sx - 2:sx + 3, :3].reshape(-1, 3), 0)); al0 = im[..., 3].copy()
    old = bez(A, (mid[0] + n[0] * 2 * sag, mid[1] + n[1] * 2 * sag), B); top = bez(A, (mid[0] + n[0] * 1.5, mid[1] + n[1] * 1.5), B, 10); bot = bez(A, (mid[0] + n[0] * 2 * d, mid[1] + n[1] * 2 * d), B); shape = top + bot[::-1]
    hw = math.hypot(B[0] - A[0], B[1] - A[1]) / 2; tc = (mid[0] + n[0] * d * 1.2, mid[1] + n[1] * d * 1.2); tong = [(tc[0] + math.cos(a) * hw * .6, tc[1] + math.sin(a) * d * .6) for a in [k * math.pi / 18 for k in range(36)]]
    side = "sag" not in S; inner = bez(A, (mid[0], mid[1]), B, 6) if not side else [A, (A[0] * .25 + B[0] * .75, A[1] * .25 + B[1] * .75)]
    paint(im, [("line", old if not side else inner, skin, S["lw"] + 3.2)], soft=.6)   # the old mouth line goes under the skin colour (a side view: not its last quarter, which is the face's outline)
    paint(im, [("fill", shape, RED["g"]), ("clipfill", (tong, shape), TONGUE["g"]), ("line", shape + [shape[0]], col, S["lw"])])
    im[..., 3] = al0
if __name__ == "__main__":
    dbg = sys.argv[1] if len(sys.argv) > 1 else None; frames = {"bud8": {}, "gst8": {}}; tiles = {}
    for key, S in MOUTHS.items():
        folder, name = key.split("/"); who = name.split("_")[0] if folder == "bud8" else "g"; base = np.array(Image.open(os.path.join(HERE, key + ".png")).convert("RGBA")); outs = []
        if S["k"] == "shrink":
            for tag, f in zip(("m0", "m1"), S["f"]): im = base.copy(); shrink_mouth(im, S, f); outs.append((tag, im))
            frames[folder][name] = {"frames": ["m0", "m1"], "open": 1}
        elif S["k"] == "squeeze":
            for tag, f in (("m0", 0.0), ("m1", .5)):
                im = base.copy()
                if "half" in S:
                    erase_open(im, who, S)
                    if f: {"w": w_mouth, "lens": lens_mouth}[S["half"]["k"]](im, who, S["half"], 0)
                else: squeeze_mouth(im, who, S, f)
                outs.append((tag, im))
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
