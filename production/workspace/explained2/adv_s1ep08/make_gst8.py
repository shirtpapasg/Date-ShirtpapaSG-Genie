"""make_gst8.py: cuts the teacher's guest pictures (ref/higgsfield_2026-12-29/<name>.webp: front view on the left, side view on the
right, flat light grey background, some with a soft ground shadow) out to gst8/<name>_front.png and gst8/<name>_side.png (RGBA, at
the source size, every side view facing right) and writes gst8/manifest.js (window.GST8: file, w, h, ax, ay = the ground point under
the feet, fh = the figure's pixel height, head = the head box for the face scans, mouth = from gst8/mouths.json).
The cut: the background is every light, colourless pixel the picture's border can reach (the shadow included; the black outlines
stop it), plus enclosed gaps of the same grey (between an arm and the body). The rim's alpha comes from how dark the pixel is.
Then gst8_mouths.py paints the talking frames.   python3 make_gst8.py [debug dir]"""
import sys, os, json
import numpy as np, cv2
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, "ref", "higgsfield_2026-12-29"); OUT = os.path.join(HERE, "gst8")
NAMES = "arun lakshmi kuya_jun lola_nena bea paolo okafor mrs_diaz leo pupilA pupilB pupilC fisherman stranger".split()
FACES_LEFT = {"fisherman"}   # side views drawn facing left in the source: mirrored here
UP = 1
def cut(path):
    im = cv2.imread(path, cv2.IMREAD_COLOR).astype(np.float32); H, W = im.shape[:2]
    v = im.mean(2); sat = im.max(2) - im.min(2); B = float(np.median(np.concatenate([v[:6].ravel(), v[-6:].ravel(), v[:, :6].ravel(), v[:, -6:].ravel()])))
    light = ((sat < 14) & (v > B - 62)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(light, connectivity=4)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge)) & (light > 0)
    for i in range(1, n):
        if i in edge or st[i, cv2.CC_STAT_AREA] < 30: continue
        m = lab == i
        if abs(float(np.median(v[m])) - B) < 7 and float(np.median(sat[m])) < 6: bg |= m   # an enclosed gap of the background grey
    fg = (~bg).astype(np.uint8)
    n2, lab2, st2, cen = cv2.connectedComponentsWithStats(fg, connectivity=8)
    keep = np.zeros_like(fg)
    for i in range(1, n2):
        if st2[i, cv2.CC_STAT_AREA] >= 40: keep[lab2 == i] = 1
    fg = keep
    # the rim: alpha from the darkness (a dark outline over the light grey)
    inner = cv2.erode(fg, np.ones((3, 3), np.uint8)); rim = (fg == 1) & (inner == 0)
    a = fg.astype(np.float32); ar = np.clip((B - v) / (B - 70), 0, 1); a[rim] = np.maximum(ar[rim], .0)
    # one more soft pixel outside the figure where the outline's blur lies on the grey
    out1 = (cv2.dilate(fg, np.ones((3, 3), np.uint8)) == 1) & (fg == 0); a[out1] = np.clip((B - 6 - v[out1]) / (B - 70), 0, 1)
    rgb = im.copy(); soft = (a > 0) & (a < 1); aa = np.maximum(a, .08)[..., None]; un = (im - (1 - aa) * B) / aa; rgb[soft] = np.clip(un, 0, 255)[soft]
    return np.dstack([rgb[..., ::-1], a * 255]).clip(0, 255).astype(np.uint8)
def up(px):
    f = px.astype(np.float32); al = f[..., 3:4] / 255; pm = np.dstack([f[..., :3] * al, f[..., 3:4]])
    big = cv2.resize(pm, None, fx=UP, fy=UP, interpolation=cv2.INTER_CUBIC); A = np.clip(big[..., 3:4], 0, 255); rgb = np.where(A > 1, big[..., :3] / np.maximum(A / 255, 1e-3), 0)
    return np.dstack([rgb, A]).clip(0, 255).astype(np.uint8)
if __name__ == "__main__":
    dbg = sys.argv[1] if len(sys.argv) > 1 else None; man = {}
    mouths = json.load(open(os.path.join(OUT, "mouths.json"))) if os.path.exists(os.path.join(OUT, "mouths.json")) else {}
    for name in NAMES:
        px = cut(os.path.join(SRC, name + ".webp")); al = px[..., 3] > 100; cols = al.any(0); W = px.shape[1]
        # the gap between the two views: the widest empty run of columns in the middle half
        best = (0, W // 2); run = 0
        for x in range(W // 4, 3 * W // 4):
            run = run + 1 if not cols[x] else 0
            if run > best[0]: best = (run, x - run // 2)
        sx = best[1]
        for view, sl in (("front", slice(0, sx)), ("side", slice(sx, W))):
            p = px[:, sl].copy(); a = p[..., 3] > 100
            n, lab, st, _ = cv2.connectedComponentsWithStats(a.astype(np.uint8), connectivity=8); big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
            bx0, by0, bw, bh = st[big, :4]
            for i in range(1, n):   # drop specks far from the figure
                x0, y0, w, h = st[i, :4]
                if i != big and (x0 + w < bx0 - 12 or x0 > bx0 + bw + 12 or y0 + h < by0 - 12 or y0 > by0 + bh + 12): p[lab == i] = 0
            a = p[..., 3] > 40; ys = np.nonzero(a.any(1))[0]; xs = np.nonzero(a.any(0))[0]; pad = 3
            p = p[max(0, ys[0] - pad):ys[-1] + pad + 1, max(0, xs[0] - pad):xs[-1] + pad + 1]
            if view == "side" and name in FACES_LEFT: p = p[:, ::-1].copy()
            big_ = up(p); a = big_[..., 3] > 128; ys = np.nonzero(a.any(1))[0]; y0, y1 = int(ys[0]), int(ys[-1]); fh = y1 - y0 + 1
            row = np.nonzero(a[y1 - int(.05 * fh):y1 + 1].any(0))[0]; body = np.nonzero(a[y0 + int(.45 * fh):y0 + int(.75 * fh)].any(0))[0]
            ax = (row[0] + row[-1]) / 2 if view == "front" else ((row[0] + row[-1]) / 2 * .5 + (body[0] + body[-1]) / 2 * .5)
            hd = np.nonzero(a[y0:y0 + int(.36 * fh)].any(0))[0]
            key = f"{name}_{view}"; Image.fromarray(big_, "RGBA").save(os.path.join(OUT, key + ".png"), optimize=True)
            man[key] = {"file": f"gst8/{key}.png", "w": int(big_.shape[1]), "h": int(big_.shape[0]), "ax": round(float(ax), 1), "ay": float(y1), "fh": fh, "top": y0,
                        "head": [int(hd[0]), y0, int(hd[-1]), y0 + int(.36 * fh)], "m": mouths.get(key, {}).get("frames", [])}
            print(key, big_.shape, "ax", round(float(ax)), "fh", fh)
            if dbg:
                os.makedirs(dbg, exist_ok=True)
                for bgc, tag in (((40, 60, 120), "dark"), ((250, 250, 250), "white")):
                    base = np.zeros(big_.shape[:2] + (3,), np.float32) + bgc; A = big_[..., 3:4] / 255.; Image.fromarray((big_[..., :3] * A + base * (1 - A)).astype(np.uint8)).save(os.path.join(dbg, f"{key}_{tag}.png"))
    open(os.path.join(OUT, "manifest.js"), "w").write("// gst8/manifest.js: written by make_gst8.py (the teacher's guest pictures, cut out; front and side views)\nwindow.GST8=" + json.dumps(man) + ";\n")
