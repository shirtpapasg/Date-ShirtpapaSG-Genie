"""make_bud8.py: cuts the teacher's 18 official buddy pose pictures (ref/higgsfield_2026-12-29b/*.webp, flat light grey backgrounds)
out to bud8/<who>_<pose>.png (RGBA, cropped) and writes bud8/manifest.js (window.BUD8: file, w, h, ax, ay = the ground point under the
feet, bh = the pixel height that stands for the old painting's body height, so the buddy is as tall on screen as before).
The cut: the background is every pixel within T of the border colour that the border can reach, plus enclosed gaps of the same flat
grey (between an arm, a tail and the body). On the 3 px rim the colour is un-mixed from the grey (alpha = how far the pixel has gone
from the grey towards the nearest inside colour; the pixel takes that inside colour), so no grey halo is left on any background.
Whiskers lighter than the grey (Pip) are kept as white hairs with their own alpha.   python3 make_bud8.py [debug dir]"""
import sys, os, glob, json
import numpy as np, cv2
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, "ref", "higgsfield_2026-12-29b"); OUT = os.path.join(HERE, "bud8")
T = 7          # how close to the border grey still counts as background
RIM = 3        # px of rim that is un-mixed
# old paintings: the sprite's visible height / its bh (spr manifest), so that new and old stand equally tall
OLDK = json.load(open(os.path.join(HERE, "bud8", "oldk.json")))
# the ground point under the body (x in source pixels) where the automatic one (the middle of the feet row) is off, and head discs
AX = {}
def cut(path):
    im = cv2.imread(path, cv2.IMREAD_COLOR).astype(np.float32); H, W = im.shape[:2]
    bord = np.concatenate([im[:4].reshape(-1, 3), im[-4:].reshape(-1, 3), im[:, :4].reshape(-1, 3), im[:, -4:].reshape(-1, 3)]); B = np.median(bord, 0)
    d = np.abs(im - B).max(2); near = (d <= T).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(near, connectivity=4)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0} if False else set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])))
    bg = np.zeros((H, W), bool); holes = []
    for i in range(1, n):
        m = lab == i
        if not near[m][0]: continue
        if i in edge: bg |= m
        elif st[i, cv2.CC_STAT_AREA] >= 60 and d[m].mean() < 3.2: bg |= m; holes.append(int(st[i, cv2.CC_STAT_AREA]))
    fg = (~bg).astype(np.uint8)
    # drop specks that are not the figure (keep the biggest piece and anything touching it within the rim)
    n2, lab2, st2, _ = cv2.connectedComponentsWithStats(fg, connectivity=8); big = 1 + int(np.argmax(st2[1:, cv2.CC_STAT_AREA])); fg = (lab2 == big).astype(np.uint8)
    inner = cv2.erode(fg, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * RIM + 1, 2 * RIM + 1)))
    # nearest inside pixel for every pixel
    dist, lbl = cv2.distanceTransformWithLabels((1 - inner).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    ys, xs = np.nonzero(inner); look = np.zeros((lbl.max() + 1, 3), np.float32); look[lbl[ys, xs]] = im[ys, xs]; Fn = look[lbl]
    v = Fn - B; c = im - B; vv = (v * v).sum(2); proj = (c * v).sum(2) / np.maximum(vv, 1e-3)
    a = np.ones((H, W), np.float32); rgb = im.copy(); rim = (fg == 1) & (inner == 0)
    strong = vv > 30 * 30
    ar = np.clip(proj, 0, 1)
    # where the inside colour is itself close to the grey (white fur with no line), fall back on the plain distance from the grey
    weak = np.clip((d - T * .5) / 14, 0, 1)
    al = np.where(strong, ar, weak)
    # hairs lighter than the grey (the pixel moved AWAY from a dark inside colour): white hairs
    light = rim & strong & (proj < .08) & ((im.mean(2) - B.mean()) > 5)
    nl, ll, sl, _ = cv2.connectedComponentsWithStats(light.astype(np.uint8), connectivity=8)   # a hair is a run of pixels; a lone speck is noise
    light = np.isin(ll, [i for i in range(1, nl) if sl[i, cv2.CC_STAT_AREA] >= 14])
    speck = rim & strong & (proj < .08) & ~light
    aw = np.clip((im.mean(2) - B.mean()) / max(8.0, 255 - B.mean() - 4), 0, 1)
    al = np.where(light, aw, al); al = np.where(speck, 0, al)
    a[rim] = al[rim]; a[fg == 0] = 0
    col = np.where(strong[..., None], Fn, im); col[light] = 255
    rgb[rim] = col[rim]
    # a soft 1 px anti-alias on the outer edge so the silhouette is not stair-stepped where alpha came out hard
    out = np.dstack([rgb[..., ::-1], a * 255]).clip(0, 255).astype(np.uint8)
    return out, B, holes
def feet(al):
    H, W = al.shape; ys = np.nonzero(al.max(1) > 128)[0]; y0, y1 = ys[0], ys[-1]
    return y0, y1
if __name__ == "__main__":
    dbg = sys.argv[1] if len(sys.argv) > 1 else None; man = {}
    for f in sorted(glob.glob(os.path.join(SRC, "*.webp"))):
        name = os.path.basename(f)[:-5]; who, pose = name.split("_", 1); px, B, holes = cut(f); al = px[..., 3]
        ys = np.nonzero(al.max(1) > 40)[0]; xs = np.nonzero(al.max(0) > 40)[0]; y0, y1, x0, x1 = ys[0], ys[-1], xs[0], xs[-1]; pad = 6
        X0, Y0, X1, Y1 = max(0, x0 - pad), max(0, y0 - pad), min(px.shape[1], x1 + pad + 1), min(px.shape[0], y1 + pad + 1); crop = px[Y0:Y1, X0:X1]
        Image.fromarray(crop, "RGBA").save(os.path.join(OUT, name + ".png"), optimize=True)
        hpx = y1 - y0 + 1
        meta = json.load(open(os.path.join(OUT, "anchors.json"))).get(name, {}) if os.path.exists(os.path.join(OUT, "anchors.json")) else {}
        # the feet row: the lowest 3 % of the figure; its middle is the default ground point
        row = np.nonzero(al[y1 - int(.03 * hpx):y1 + 1].max(0) > 128)[0]; ax = meta.get("ax", (row[0] + row[-1]) / 2) - X0
        man[who + "_o_" + pose] = {"file": f"bud8/{name}.png", "w": int(crop.shape[1]), "h": int(crop.shape[0]), "ax": round(float(ax), 1), "ay": round(float(y1 - Y0 - meta.get("sink", 2)), 1),
                                   "bh": round(hpx / OLDK[who] * meta.get("k", 1), 1), "head": [round(meta["head"][0] - X0, 1), round(meta["head"][1] - Y0, 1), meta["head"][2]] if meta.get("head") else None}
        print(name, "bg", B.round(), "bbox", x0, y0, x1, y1, "holes", holes)
        if dbg:
            os.makedirs(dbg, exist_ok=True)
            for bgc, tag in (((20, 30, 70), "dark"), ((60, 200, 90), "green")):
                base = np.zeros(crop.shape[:2] + (3,), np.float32) + bgc; A = crop[..., 3:4] / 255.; comp = (crop[..., :3] * A + base * (1 - A)).astype(np.uint8)
                Image.fromarray(comp).save(os.path.join(dbg, f"{name}_{tag}.png"))
    open(os.path.join(OUT, "manifest.js"), "w").write("// bud8/manifest.js: written by make_bud8.py (the teacher's 18 official buddy poses, cut out)\nwindow.BUD8=" + json.dumps(man) + ";\n")
