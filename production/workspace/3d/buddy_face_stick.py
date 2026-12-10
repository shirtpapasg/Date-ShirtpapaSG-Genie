"""Stick a face onto a blank-face buddy as flat pictures: eyes (from the 3 x 3 eye sheet), eyebrows and mouth (drawn here in
the style of the teacher's reference sheet, from measurements of it). Nothing is modelled: the face is one picture laid on
the skin by its own skin coordinates ("FaceUV"), so it follows the head and has no edge. Any eye state can be combined
with any eyebrow state and any mouth state.

Face units: D = distance between the eye centres on the reference; u across from the centre line; v down from the eye line.
Usage: EYE_U=.. EYE_V=.. EYE_SCALE=.. python3 -I buddy_face_stick.py NAME BLANK.blend FACE.json SHEET.jpg OUTDIR [samples]
In a scene:  import buddy_face_stick as F  is not needed; the saved blend carries the three atlases as custom data and
buddy_face.set_face(name, eyes, mouth, brows) composes them (see buddies/faced/README.md)."""
import bpy, sys, os, json, math, numpy as np
from mathutils import Vector, Matrix
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
a = [x for x in sys.argv if x != "-I" and not x.endswith("buddy_face_stick.py")]; SAMPLES = int(a[-1]) if a[-1].isdigit() else 48
NAME, src, jp, sheet, OUT = a[-6:-1] if a[-1].isdigit() else a[-5:]; os.makedirs(OUT, exist_ok=True)
EYES = ["open", "half", "closed", "happy", "surprised", "sad", "determined", "left", "right"]
MOUTHS = ["smile", "flat", "open_small", "open_wide", "oh", "sad"]
BROWS = ["neutral", "raised", "sad", "angry"]
UW, VH, PPD = 2.4, 2.4, 512                      # sticker size in D (across, down) and its sharpness in pixels per D
PW, PH = int(UW * PPD), int(VH * PPD)
EYE_U = float(os.environ.get("EYE_U", "0.5")); EYE_V = float(os.environ.get("EYE_V", "0.0"))      # where each eye centre goes
EYE_SCALE = float(os.environ.get("EYE_SCALE", "1.0"))      # each eye is enlarged about its own centre
def X(u): return PW / 2 + u * PPD
def Y(v): return PH / 2 + v * PPD

# ---- eyes: cut out of every cell of the sheet
sh = np.asarray(Image.open(sheet).convert("RGB")).astype(np.float32) / 255; SH, SW, _ = sh.shape; cw, chh = SW / 3, SH / 3; M = 8
cells = [sh[int(r * chh) + M:int((r + 1) * chh) - M, int(c * cw) + M:int((c + 1) * cw) - M] for r in range(3) for c in range(3)]
if os.environ.get("PUPIL_TARGET"):
    # Bring the iris and the pupil of every eye to the sizes measured on the teacher's reference (as a fraction of the whole
    # eye). The iris group is enlarged about its own centre, then the pupil about its centre; both stay inside the eye opening.
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "buddies", "game")); from measure_eyes import eyes as _eyes
    PT, IT = float(os.environ["PUPIL_TARGET"]), float(os.environ.get("IRIS_TARGET", "0"))
    _bg = lambda c: tuple(np.median(np.concatenate([c[:6].reshape(-1, 3), c[-6:].reshape(-1, 3)]), axis=0))
    E0 = _eyes(cells[0], _bg(cells[0]), None, 0.09, 0.22, 4); ed = np.mean([e["eye_d"] for e in E0]); s_i = (IT * ed / np.mean([e["iris_d"] for e in E0])) if IT else 1.0; s_p = PT * ed / (np.mean([e["pupil_d"] for e in E0]) * s_i)
    print("EYE SHEET before: iris/eye %.3f, pupil/eye %.3f | iris enlarged x%.3f, then pupil x%.3f" % (np.mean([e["iris_d"] for e in E0]) / ed, np.mean([e["pupil_d"] for e in E0]) / ed, s_i, s_p))
    def _scaled(img, msk, c, k):
        cy, cx = c[1], c[0]; off = (cy - cy / k, cx - cx / k); m2 = ndi.affine_transform(msk.astype(np.float32), (1 / k, 1 / k), offset=off, order=1) > 0.5
        return np.dstack([ndi.affine_transform(img[..., ch], (1 / k, 1 / k), offset=off, order=1, mode="nearest") for ch in range(3)]), m2
    for ci in range(len(cells)):
        try: Es = _eyes(cells[ci], _bg(cells[ci]), None, 0.09, 0.22, 4)
        except Exception: continue
        if len(Es) < 2: continue
        c = cells[ci].copy()
        for e in Es:
            whole, iris, pupil = e["masks"]
            if pupil.sum() < 30 or iris.sum() < 60: continue
            inner = ndi.binary_erosion(whole, iterations=max(2, int(round(0.05 * e["eye_w"]))))
            im2, m2 = _scaled(c, iris, e["iris_c"], s_i); put = m2 & inner; c[put] = im2[put]
            pm = ndi.affine_transform(pupil.astype(np.float32), (1 / s_i, 1 / s_i), offset=(e["iris_c"][1] - e["iris_c"][1] / s_i, e["iris_c"][0] - e["iris_c"][0] / s_i), order=1) > 0.5
            if pm.sum() < 30: continue
            pc = ndi.center_of_mass(pm)[::-1]; im3, m3 = _scaled(c, pm, pc, s_p); put = m3 & m2 & inner; c[put] = im3[put]
        cells[ci] = c
    E1 = _eyes(cells[0], _bg(cells[0]), None, 0.09, 0.22, 4); ed1 = np.mean([e["eye_d"] for e in E1])
    print("EYE SHEET after:  iris/eye %.3f, pupil/eye %.3f (targets %.3f and %.3f) | pupil inward %.3f of the eye width" % (np.mean([e["iris_d"] for e in E1]) / ed1, np.mean([e["pupil_d"] for e in E1]) / ed1, IT, PT, np.mean([(E1[0]["pupil_c"][0] - E1[0]["eye_c"][0]) / E1[0]["eye_w"], -(E1[1]["pupil_c"][0] - E1[1]["eye_c"][0]) / E1[1]["eye_w"]])))
if os.environ.get("DISC_TARGET"):
    # Put the coloured disc (iris with pupil) of each eye where it is on the teacher's turnaround sheet: DISC_TARGET =
    # "inward,down,size" = disc centre towards the nose (share of the eye's width), down (share of its height; negative is
    # up) and disc diameter (share of the eye's width). The move is worked out on the open eyes and the same move in
    # pixels is applied to the other chosen cells (DISC_CELLS, default open, half, surprised, sad, determined).
    T_IN, T_DN, T_SZ = [float(x) for x in os.environ["DISC_TARGET"].split(",")]; DCELLS = [int(x) for x in os.environ.get("DISC_CELLS", "0,1,4,5,6").split(",")]
    def _parts(c):
        bg_ = np.median(np.concatenate([c[:6].reshape(-1, 3), c[-6:].reshape(-1, 3)]), axis=0); solid = ndi.binary_fill_holes(np.abs(c - bg_).max(2) > 0.13); lb, n_ = ndi.label(solid); z_ = ndi.sum(solid, lb, range(1, n_ + 1)); out_ = []
        lum_ = c.mean(2)
        for t_ in sorted(np.argsort(z_)[-2:] + 1, key=lambda t_: ndi.center_of_mass(lb == t_)[1]):
            whole = lb == t_; xs_ = np.where(whole.any(0))[0]; ys_ = np.where(whole.any(1))[0]; ew = xs_.max() - xs_.min() + 1; eh = ys_.max() - ys_.min() + 1
            k_ = max(2, int(round(0.05 * ew))); core = ndi.binary_opening((lum_ < 0.62) & whole, iterations=k_); l2_, n2_ = ndi.label(core)
            if not n2_: out_.append(None); continue
            z2_ = ndi.sum(core, l2_, range(1, n2_ + 1)); raw = ndi.binary_fill_holes(l2_ == (1 + int(np.argmax(z2_)))); dx_ = np.where(raw.any(0))[0]; dy_ = np.where(raw.any(1))[0]
            # the disc as a clean ellipse fitted to its box (a pixel mask has slits where a highlight touches the rim)
            ecx, ecy = (dx_.min() + dx_.max() + 1) / 2, (dy_.min() + dy_.max() + 1) / 2; ra, rb = (dx_.max() - dx_.min() + 1) / 2 + 1, (dy_.max() - dy_.min() + 1) / 2 + 1
            yy_, xx_ = np.mgrid[0:c.shape[0], 0:c.shape[1]]; ell = ((xx_ - ecx) / ra) ** 2 + ((yy_ - ecy) / rb) ** 2 <= 1.0
            band = max(2, int(round(0.055 * ew))); inside = ndi.binary_erosion(whole, iterations=band) & ((lum_ > 0.80) | ell)          # inside the outline: the white of the eye and the disc, never the outline or a lid
            disc = ell & ndi.binary_erosion(whole, iterations=band)
            out_.append(dict(whole=whole, disc=disc, inside=inside, ec=((xs_.min() + xs_.max() + 1) / 2, (ys_.min() + ys_.max() + 1) / 2), ew=ew, eh=eh, dc=(ecx, ecy), dd=float(ra + rb - 2), full=(ra, rb)))
        return out_
    P0 = _parts(cells[0]); moves = []
    for sg, e in zip((1, -1), P0):
        cur_in = sg * (e["dc"][0] - e["ec"][0]) / e["ew"]; cur_dn = (e["dc"][1] - e["ec"][1]) / e["eh"]
        moves.append((sg * (T_IN - cur_in) * e["ew"], (T_DN - cur_dn) * e["eh"], T_SZ * e["ew"] / e["dd"]))
        print("EYE DISC (open, %s eye) before: %.3f of the eye width towards the nose, %.3f of its height down, size %.3f of the eye width -> move %.1f px across, %.1f px down, x%.3f" % ("left" if sg > 0 else "right", cur_in, cur_dn, e["dd"] / e["ew"], moves[-1][0], moves[-1][1], moves[-1][2]))
    for ci in DCELLS:
        c = cells[ci].copy(); Pp = _parts(c)
        for (dx, dy, k), e in zip(moves, Pp):
            if e is None or e["disc"].sum() < 0.05 * e["whole"].sum(): continue
            cx_, cy_ = e["dc"]; off = (cy_ - (cy_ + dy) / k, cx_ - (cx_ + dx) / k)
            m2 = ndi.affine_transform(e["disc"].astype(np.float32), (1 / k, 1 / k), offset=off, order=1) > 0.5
            im2 = np.dstack([ndi.affine_transform(c[..., ch], (1 / k, 1 / k), offset=off, order=1, mode="nearest") for ch in range(3)])
            c[e["disc"]] = 1.0; put = m2 & e["inside"]; c[put] = im2[put]
        cells[ci] = c
    P1 = _parts(cells[0])
    for sg, e in zip((1, -1), P1): print("EYE DISC (open, %s eye) after:  %.3f towards the nose (target %.3f), %.3f down (target %.3f), size %.3f (target %.3f)" % ("left" if sg > 0 else "right", sg * (e["dc"][0] - e["ec"][0]) / e["ew"], T_IN, (e["dc"][1] - e["ec"][1]) / e["eh"], T_DN, e["dd"] / e["ew"], T_SZ))
def cut(cell):
    bg = np.median(np.concatenate([cell[:6].reshape(-1, 3), cell[-6:].reshape(-1, 3)]), axis=0); d = np.abs(cell - bg).max(2)
    al = np.clip((d - 0.07) / 0.09, 0, 1); solid = ndi.binary_fill_holes(al > 0.6); al = np.maximum(al, solid.astype(np.float32)); return al, bg
al0, bg0 = cut(cells[0]); lab, n = ndi.label(al0 > 0.6); sz = ndi.sum(np.ones_like(lab), lab, range(1, n + 1)); two = np.argsort(sz)[-2:] + 1
cs = sorted([ndi.center_of_mass(lab == t)[::-1] for t in two]); sep = cs[1][0] - cs[0][0]; ax = (cs[0][0] + cs[1][0]) / 2
_ys, _xs = np.where(lab == two[0]); EW = (_xs.max() - _xs.min() + 1) / sep; EH = (_ys.max() - _ys.min() + 1) / sep
print("SHEET open cell: eye separation %.1f px = 1 D; one open eye is %.3f D wide and %.3f D tall on the sheet" % (sep, EW, EH))
if os.environ.get("EYE_DIAM"):
    EYE_SCALE = float(os.environ["EYE_DIAM"]) / max(EW, EH); print("EYE size set so the open eye is %.3f D across: scale %.3f of the sheet" % (float(os.environ["EYE_DIAM"]), EYE_SCALE))
def make_eyes(ev, eu=None, es=None):
    eu = EYE_U if eu is None else eu; es = EYE_SCALE if es is None else es
    out = []
    for cell in cells:
        al, bg = cut(cell); rgba = np.dstack([cell, al]); im = Image.fromarray((rgba * 255).astype(np.uint8), "RGBA"); sc = PPD / sep * es
        canvas = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); cut_x = int(round(ax))
        for half, (ex, ey), sg in ((im.crop((0, 0, cut_x, im.height)), cs[0], -1), (im.crop((cut_x, 0, im.width, im.height)), (cs[1][0] - cut_x, cs[1][1]), 1)):
            hs = half.resize((max(1, int(half.width * sc)), max(1, int(half.height * sc))), Image.LANCZOS)
            layer = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); layer.paste(hs, (int(round(X(sg * eu) - ex * sc)), int(round(Y(ev) - ey * sc)))); canvas.alpha_composite(layer)
        out.append(canvas)
    return out
# The pink cheeks, as painted on the skin (centre |u|, v, half-width, half-height), plus a small clear gap
BL = (0.79, 0.444, 0.203, 0.156); GAP = 0.02
gu, gv = np.meshgrid((np.arange(PW) + 0.5 - PW / 2) / PPD, (np.arange(PH) + 0.5 - PH / 2) / PPD)
cheek = (((np.abs(gu) - BL[0]) / (BL[2] + GAP)) ** 2 + ((gv - BL[1]) / (BL[3] + GAP)) ** 2) < 1
CLOSED = ("closed", "happy"); OPEN_IDX = [i for i, n_ in enumerate(EYES) if n_ not in CLOSED]
def ink(im): return np.asarray(im.getchannel("A")) > 128
# 1. open eyes: all moved up together by the same amount, just far enough that no eye touches a pink cheek
USE_CHEEK = os.environ.get("CHEEK", "1") == "1"       # only for a buddy with pink cheeks painted on the skin
ev = EYE_V
while True:
    eye_layers = make_eyes(ev); over = max(int((ink(eye_layers[i]) & cheek).sum()) for i in OPEN_IDX)
    if over == 0 or ev < EYE_V - 0.4 or not USE_CHEEK or os.environ.get('EYE_CLEAR', '1') == '0': break          # EYE_CLEAR=0: the teacher placed the eyes herself
    ev -= 0.005
print("EYES moved up %.3f D so that they clear the pink cheeks: eye centre now %.3f D above the eye line (was %.3f)" % (EYE_V - ev, -ev, -EYE_V)); EYE_V = ev
# 2. closed and happy eyes: moved straight down (no sideways change) until their lowest point is just above the cheeks
CHEEK_TOP = BL[1] - BL[3]; CLEAR = 0.035
for i, n_ in enumerate(EYES):
    if n_ in CLOSED and USE_CHEEK:
        m_ = ink(eye_layers[i]); rows_ = np.where(m_.any(1))[0]; low = (rows_.max() + 0.5 - PH / 2) / PPD; dy = int(round((CHEEK_TOP - CLEAR - low) * PPD))
        moved = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); moved.paste(eye_layers[i], (0, dy)); eye_layers[i] = moved
        print("EYES '%s' moved %s by %.3f D: lowest point now %.3f D above the top of the cheek" % (n_, "down" if dy > 0 else "up", abs(dy) / PPD, CLEAR))

# 3. open, half and surprised eyes: placed on the teacher's second set of blue circles (6 Dec 2026): eye centre OPEN_U from
#    the centre line and OPEN_V from the eye line. The sad, determined, left and right eyes were approved where they are.
if os.environ.get("OPEN_U"):
    ou, ov = float(os.environ["OPEN_U"]), float(os.environ["OPEN_V"]); alt = make_eyes(ov, ou)
    for i, n_ in enumerate(EYES):
        if n_ in ("open", "half", "surprised"):
            eye_layers[i] = alt[i]; print("EYES '%s' placed at %.3f D from the centre line, %.3f D above the eye line; touching a cheek: %s" % (n_, ou, -ov, bool((ink(alt[i]) & cheek).any())))

# 4. closed and happy eyes can keep their own size and place (Pip: the teacher approved them as they were before the
#    other eyes were moved to the blue circles). KEEP_CLOSED = "scale,u,v"
if os.environ.get("KEEP_CLOSED"):
    ks, ku, kv = [float(x) for x in os.environ["KEEP_CLOSED"].split(",")]; alt = make_eyes(kv, ku, ks)
    for i, n_ in enumerate(EYES):
        if n_ in CLOSED: eye_layers[i] = alt[i]; print("EYES '%s' kept at scale %.2f of the sheet, %.3f D from the centre line" % (n_, ks, ku))

# ---- mouth and eyebrows: drawn here, measured from the reference sheet
LINE = tuple(int(x) for x in os.environ.get("LINE_RGB", "46,20,33").split(",")) + (255,)      # the dark outline colour (Momo's reference: 0.18, 0.08, 0.13)
INSIDE = (112, 30, 38, 255); TONGUE = (246, 132, 150, 255)
LW = 0.047                                         # line thickness measured on the reference mouth
# the closed cat mouth of the reference: a short stem under the nose, then a bowl each side (u, v) measured every 0.04 D
BOWL = [(0.0, 0.555), (0.04, 0.590), (0.08, 0.623), (0.12, 0.641), (0.16, 0.650), (0.20, 0.647), (0.24, 0.635), (0.28, 0.607), (0.32, 0.558), (0.335, 0.530)]
STEM_TOP = 0.44
SS = 2                                             # drawn at double size, then reduced, for smooth edges
def new_layer(): return Image.new("RGBA", (PW * SS, PH * SS), (0, 0, 0, 0))
def done(im): return im.resize((PW, PH), Image.LANCZOS)
def stroke(d, pts, width=LW, fill=LINE):
    P = [(X(u) * SS, Y(v) * SS) for u, v in pts]; w = max(1, int(round(width * PPD * SS))); d.line(P, fill=fill, width=w, joint="curve")
    for (x, y) in (P[0], P[-1]): d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=fill)
def dense(pts, n=60):
    t = np.linspace(0, 1, len(pts)); tt = np.linspace(0, 1, n); return list(zip(np.interp(tt, t, [p[0] for p in pts]), np.interp(tt, t, [p[1] for p in pts])))
def bowls(depth=1.0, lift=0.0, reach=1.0):
    """The two bowls of the cat mouth; depth scales how far they dip below the stem's end, lift moves the corners up or down."""
    v0 = BOWL[0][1]; R = [(u * reach, v0 + (v - v0) * depth + lift * (u / 0.335) ** 2) for u, v in BOWL]; L = [(-u, v) for u, v in R]; return dense(L[::-1] + R[1:], 90)
def mouth(kind):
    im = new_layer(); d = ImageDraw.Draw(im)
    if kind == "smile" and os.environ.get("MOUTH_CIRCLES"):
        # the teacher's two green circles: each curl of the mouth is the lower half of a circle of radius R centred cu
        # either side of the centre line and cv below the eye line; a short stem comes down from the nose (sv)
        R_, cu_, cv_, sv_ = [float(x) for x in os.environ["MOUTH_CIRCLES"].split(",")]
        for sg_ in (-1, 1): stroke(d, [(sg_ * cu_ + R_ * math.cos(t), cv_ + R_ * math.sin(t)) for t in np.linspace(0, math.pi, 60)])
        stroke(d, [(-(cu_ - R_), cv_), (cu_ - R_, cv_)]); stroke(d, [(0, min(sv_, cv_)), (0, cv_)])
    elif kind == "smile": stroke(d, [(0, STEM_TOP), (0, BOWL[0][1])]); stroke(d, bowls())
    elif kind == "flat": stroke(d, [(0, STEM_TOP), (0, BOWL[0][1])]); stroke(d, bowls(depth=0.35, lift=0.02, reach=0.8))
    elif kind == "sad": stroke(d, [(0, STEM_TOP), (0, BOWL[0][1])]); stroke(d, bowls(depth=-0.15, lift=0.10, reach=0.75))
    elif kind in ("open_small", "open_wide"):
        wdt, dep = (0.15, 0.11) if kind == "open_small" else (0.21, 0.24)
        top = [(u, v) for u, v in bowls() if abs(u) <= wdt]; v_end = top[0][1]
        arc = [(wdt * math.cos(t), v_end + dep * math.sin(t)) for t in np.linspace(0, math.pi, 50)]          # the lower lip: half an oval hanging from the corners
        poly = top + arc; d.polygon([(X(u) * SS, Y(v) * SS) for u, v in poly], fill=INSIDE)
        tg = Image.new("RGBA", im.size, (0, 0, 0, 0)); td = ImageDraw.Draw(tg); cy = v_end + dep * 0.95; rx, ry = wdt * 0.62, dep * 0.55      # tongue: a pink mound at the bottom, kept inside the mouth
        td.ellipse([X(-rx) * SS, Y(cy - ry) * SS, X(rx) * SS, Y(cy + ry) * SS], fill=TONGUE)
        msk = Image.new("L", im.size, 0); ImageDraw.Draw(msk).polygon([(X(u) * SS, Y(v) * SS) for u, v in poly], fill=255); im.paste(tg, (0, 0), Image.composite(tg.getchannel("A"), Image.new("L", im.size, 0), msk))
        d = ImageDraw.Draw(im); stroke(d, poly + [poly[0]]); stroke(d, [(0, STEM_TOP), (0, BOWL[0][1])]); stroke(d, bowls())
    elif kind == "oh":
        stroke(d, [(0, STEM_TOP), (0, 0.55)]); cx, cy, rx, ry = 0.0, 0.645, 0.075, 0.095
        d.ellipse([X(cx - rx) * SS, Y(cy - ry) * SS, X(cx + rx) * SS, Y(cy + ry) * SS], fill=INSIDE)
        stroke(d, [(cx + rx * math.cos(t), cy + ry * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 70)])
    return done(im)
MV = float(os.environ.get("MOUTH_V", "0.6")); MHW = float(os.environ.get("MOUTH_HW", "0.6")); NOS = os.environ.get("NOSTRILS", "")     # lizard mouth: centre v, half width; nostrils "u,v"
def lizard_mouth(kind):
    """A snout-wide mouth (Basil): one line across the snout whose corners turn up; open shapes hang a lower lip from it."""
    im = new_layer(); d = ImageDraw.Draw(im); us = np.linspace(-MHW, MHW, 90)
    if os.environ.get("MOUTH_STYLE_ONLY") == "nostrils":
        nu, nv = [float(x) for x in NOS.split(",")]
        for sg in (-1, 1): d.ellipse([X(sg * nu - 0.020) * SS, Y(nv - 0.030) * SS, X(sg * nu + 0.020) * SS, Y(nv + 0.030) * SS], fill=LINE)
        return done(im)
    curl = {"smile": 0.10, "flat": 0.0, "sad": -0.08, "open_small": 0.07, "open_wide": 0.08, "oh": 0.03}[kind]
    top = [(u, MV - curl * (abs(u) / MHW) ** 2.2) for u in us]
    if kind in ("open_small", "open_wide"):
        wdt, dep = (MHW * 0.55, 0.10) if kind == "open_small" else (MHW * 0.72, 0.22)
        up = [(u, v) for u, v in top if abs(u) <= wdt]; arc = [(wdt * math.cos(t), up[-1][1] + dep * math.sin(t)) for t in np.linspace(0, math.pi, 60)]; poly = up + arc
        d.polygon([(X(u) * SS, Y(v) * SS) for u, v in poly], fill=INSIDE)
        tg = Image.new("RGBA", im.size, (0, 0, 0, 0)); td = ImageDraw.Draw(tg); cy = up[-1][1] + dep * 0.95; rx, ry = wdt * 0.6, dep * 0.55
        td.ellipse([X(-rx) * SS, Y(cy - ry) * SS, X(rx) * SS, Y(cy + ry) * SS], fill=TONGUE)
        msk = Image.new("L", im.size, 0); ImageDraw.Draw(msk).polygon([(X(u) * SS, Y(v) * SS) for u, v in poly], fill=255); im.paste(tg, (0, 0), Image.composite(tg.getchannel("A"), Image.new("L", im.size, 0), msk))
        d = ImageDraw.Draw(im); stroke(d, arc)
    elif kind == "oh":
        rx, ry = MHW * 0.22, 0.11; cy = MV + ry * 0.55
        d.ellipse([X(-rx) * SS, Y(cy - ry) * SS, X(rx) * SS, Y(cy + ry) * SS], fill=INSIDE); stroke(d, [(rx * math.cos(t), cy + ry * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 70)])
        top = [(u, v) for u, v in top if abs(u) >= rx * 0.9 and u < 0]; stroke(d, top); stroke(d, [(-u, v) for u, v in top])
        top = None
    if top: stroke(d, top)
    if NOS:
        nu, nv = [float(x) for x in NOS.split(",")]
        for sg in (-1, 1): d.ellipse([X(sg * nu - 0.022) * SS, Y(nv - 0.034) * SS, X(sg * nu + 0.022) * SS, Y(nv + 0.034) * SS], fill=LINE)
    return done(im)
def brows(kind, colour):
    """A rounded dab above each eye, as on the reference (0.29 D long, 0.11 D thick, gently arched)."""
    im = new_layer(); d = ImageDraw.Draw(im); length, thick = 0.29, 0.11 * float(os.environ.get("BROW_THICK", "1.0"))      # BROW_THICK: thickness against Momo's
    dv, tilt, arch = {"neutral": (0.0, -6, 0.035), "raised": (-0.10, -4, 0.05), "sad": (0.03, 20, 0.02), "angry": (0.07, -24, 0.0)}[kind]     # tilt: + lifts the inner end
    cu, cv = EYE_U + 0.02, EYE_V - 0.335 * EYE_SCALE / 1.0635 - 0.17 + dv                                   # centred over the eye, clear of its top edge
    if os.environ.get("BROW_FIT") == "1":          # the eyebrow is exactly as long as the open eye is wide, and sits straight above it
        m_ = ink(eye_layers[EYES.index("open")]); cols_ = np.where(m_[:, PW // 2:].any(0))[0]; ew_ = (cols_.max() - cols_.min() + 1) / PPD
        length = max(0.02, ew_ - thick); cu = (cols_.min() + cols_.max() + 1) / 2 / PPD; arch = arch * length / 0.29
        if kind == "neutral": print("BROW fitted to the eye: eye %.3f D wide, eyebrow %.3f D long end to end, centred %.3f D from the centre line" % (ew_, length + thick, cu))
    for sg in (-1, 1):
        pts = []
        for t in np.linspace(-1, 1, 30):
            lx = t * length / 2; ly = -arch * (1 - t * t); a_ = math.radians(tilt); rx = lx * math.cos(a_) - ly * math.sin(a_); ry = lx * math.sin(a_) + ly * math.cos(a_)
            pts.append((sg * (cu + rx), cv + ry))                                                            # lx > 0 is the outer end; mirrored for the other eye
        stroke(d, pts, width=thick, fill=colour)
    return done(im)

# ---- the blank model: skin coordinates for the face, and a material that lays the sticker over the skin
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jp)); scn = bpy.context.scene
body = bpy.data.objects["Body"]; bw = body.matrix_world; me = body.data
N = Vector(J["nose_tip"]); xa = Vector(J["x_axis"]); fw = Vector(J["forward"]); D = J["D"]; ze = J["eye_line_z"]
mat = me.materials[0]; nt = mat.node_tree; bsdf = next(n for n in nt.nodes if n.bl_idname == "ShaderNodeBsdfPrincipled"); skin = next(n for n in nt.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image)
W_, H_ = skin.image.size; spx = np.array(skin.image.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[..., :3]
sm = (spx[..., 0] > 0.45) & (spx[..., 0] < 0.8) & (spx[..., 1] > 0.10) & (spx[..., 1] < 0.26) & (spx[..., 2] < 0.12); stripe_c = np.median(spx[sm], axis=0) if sm.any() else np.array([0.2, 0.2, 0.2])
if os.environ.get("BROW_RGB"): stripe_c = np.array([float(x) for x in os.environ["BROW_RGB"].split(",")])
BROW_C = tuple(int(round(float(v) * 255)) for v in stripe_c) + (255,); print("BROW colour", [round(float(v), 3) for v in stripe_c])
MS = float(os.environ.get("MOUTH_SCALE", "1.0")); MDV = float(os.environ.get("MOUTH_DV", "0.0")); MSX = MS * float(os.environ.get("MOUTH_SX", "1.0")); MSY = MS * float(os.environ.get("MOUTH_SY", "1.0"))      # mouth size, and how far it moves down, for a buddy other than Momo
def place(im):
    if MSX == 1.0 and MSY == 1.0 and MDV == 0.0: return im
    cx, cy = X(0), Y(STEM_TOP); return im.transform(im.size, Image.AFFINE, (1 / MSX, 0, cx - cx / MSX, 0, 1 / MSY, cy - (cy + MDV * PPD) / MSY), resample=Image.BICUBIC)      # scaled about the top of the stem, then moved
mouth_layers = [lizard_mouth(k) if os.environ.get('MOUTH_STYLE') == 'lizard' else (mouth(k) if (k == 'smile' and os.environ.get('MOUTH_CIRCLES')) else place(mouth(k))) for k in MOUTHS]; brow_layers = [brows(k, BROW_C) for k in BROWS]
def atlas(layers, cols, name):
    A = Image.new("RGBA", (PW * cols, PH * ((len(layers) + cols - 1) // cols)), (0, 0, 0, 0)); [A.paste(s, (PW * (i % cols), PH * (i // cols))) for i, s in enumerate(layers)]; A.save(os.path.join(OUT, name)); return A
atlas(eye_layers, 3, NAME + "_eye_stickers.png"); atlas(mouth_layers, 3, NAME + "_mouth_stickers.png"); atlas(brow_layers, 2, NAME + "_brow_stickers.png")
uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV")
P = [bw @ v.co for v in me.vertices]; U = [(p - N).dot(xa) / D for p in P]; V = [-(p.z - ze) / D for p in P]; F = [(p - N).dot(fw) / D for p in P]
for poly in me.polygons:
    front = all(F[i] > -float(os.environ.get('FRONT_DEPTH', '1.7')) for i in poly.vertices)      # the front half of the head; the forehead can be well behind the nose tip
    for li, vi in zip(poly.loop_indices, poly.vertices):
        uvn.data[li].uv = ((U[vi] + UW / 2) / UW, 1 - (V[vi] + VH / 2) / VH) if front else (-1.0, -1.0)
img = bpy.data.images.new(NAME + "Face", PW, PH, alpha=True); img.alpha_mode = 'STRAIGHT'
uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = img; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.name = "FaceStickerMix"
nt.links.new(uvm.outputs["UV"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Alpha"], mix.inputs["Factor"]); nt.links.new(skin.outputs["Color"], mix.inputs["A"]); nt.links.new(tx.outputs["Color"], mix.inputs["B"]); nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
def set_face(eyes="open", mouth_="smile", brows_="neutral"):
    c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0))
    if brows_: c.alpha_composite(brow_layers[BROWS.index(brows_)])
    if mouth_: c.alpha_composite(mouth_layers[MOUTHS.index(mouth_)])
    if eyes: c.alpha_composite(eye_layers[EYES.index(eyes)])
    arr = np.asarray(c).astype(np.float32)[::-1] / 255; img.pixels.foreach_set(arr.ravel()); img.update()

# ---- pictures
cam = bpy.data.objects["CAM"]; scn.camera = cam; sun = bpy.data.objects["SUN"]; sun.data.energy = 1.9; sun.rotation_euler = (math.radians(55), 0, math.radians(35)); sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.45
scn.render.engine = 'CYCLES'; scn.cycles.samples = SAMPLES; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'
def shot(ang, name):
    scn.render.resolution_x = 900; scn.render.resolution_y = 760; cam.data.lens = 85
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ fw; tgt = N - fw * 0.06 + Vector((0, 0, float(os.environ.get('SHOT_UP', '0.07')))); cam.location = tgt + d * float(os.environ.get('SHOT_DIST', '1.9')) + Vector((0, 0, 0.02)); cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scn.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
WHICH = os.environ.get("SHOW", "mouths,brows,combos,body")
DEF_BROW = os.environ.get("DEFAULT_BROW", "neutral") or None
if "eyes" in WHICH:
    for st in EYES: set_face(st, "smile", "neutral"); shot(0, f"{NAME}_eyes_{st}.png")
if "mouths" in WHICH:
    for m in MOUTHS: set_face("open", m, "neutral"); shot(0, f"{NAME}_mouth_{m}.png")
if "brows" in WHICH:
    for b_, e_ in (("neutral", "open"), ("raised", "surprised"), ("sad", "sad"), ("angry", "determined")): set_face(e_, "smile" if b_ != "sad" else "sad", b_); shot(0, f"{NAME}_brow_{b_}.png")
if "combos" in WHICH:
    for nm, (e_, m_, b_) in {"laughing": ("happy", "open_wide", "raised"), "surprised": ("surprised", "oh", "raised"), "talking": ("open", "open_small", "neutral"), "sleepy": ("half", "flat", "neutral"), "threeq": ("open", "smile", "neutral")}.items():
        set_face(e_, m_, b_); shot(35 if nm == "threeq" else 0, f"{NAME}_combo_{nm}.png")
if "body" in WHICH:
    set_face("open", "smile", "neutral"); zs = [(bw @ v.co).z for v in me.vertices]; zmid = (min(zs) + max(zs)) / 2; hgt = max(zs) - min(zs); cen = Vector((N.x, N.y, zmid)) - fw * 0.25
    scn.render.resolution_x = 760; scn.render.resolution_y = 1000; cam.data.lens = 60
    for ang, nm in ((0, "front"), (35, "threeq"), (90, "side")):
        d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ fw; cam.location = cen + d * (hgt * 3.0) + Vector((0, 0, hgt * 0.1)); cam.rotation_euler = (cen - cam.location).to_track_quat('-Z', 'Y').to_euler()
        scn.render.filepath = os.path.join(OUT, f"{NAME}_body_{nm}.png"); bpy.ops.render.render(write_still=True)
if os.environ.get("FACE_SET"):          # whole-face pictures per eye state (same mouth and eyebrow), for blinking: a render or a game swaps the FaceSticker picture
    os.makedirs(os.path.join(OUT, "faces"), exist_ok=True)
    for st in os.environ["FACE_SET"].split(","):
        c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0))
        if DEF_BROW: c.alpha_composite(brow_layers[BROWS.index(DEF_BROW)])
        c.alpha_composite(mouth_layers[MOUTHS.index("smile")]); c.alpha_composite(eye_layers[EYES.index(st)]); c.save(os.path.join(OUT, "faces", f"{NAME}_face_{st}.png"))
set_face("open", "smile", DEF_BROW); img.pack(); body["face_stickers"] = json.dumps({"eyes": EYES, "mouths": MOUTHS, "brows": BROWS, "PW": PW, "PH": PH})
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, NAME + "_face_stick.blend")); print("DONE")
