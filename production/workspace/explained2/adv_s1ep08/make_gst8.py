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
# ---- THE POSE PICTURES (teacher, 31 Dec 2026: ref/higgsfield_2026-12-31_poses/NN_<guest>_<pose>): one figure per picture. A
# _cutout.png (or a .png that already has a transparent background) is used as it is; a grey .webp is keyed as above. Every picture is
# stored facing right (left = drawn facing left in the source: mirrored; front = a front view: kept). The manifest entry has the same
# fields as a standing picture, and "fh" is NOT the picture's own height but the height the same guest's STANDING picture would have
# at this picture's scale (so gst8() scales every picture of a guest alike): worked out from the width of the head (hair included)
# against the standing picture's ("ref": side or front), or crown to sole for a standing pose ("tall"), times "sc" where the eye
# disagreed. "ax" = the x of the hips (the point the shot's x means), "hN" / "hF" = the near and the far hand (where a prop goes);
# all read off the cut picture by eye, in its own pixels.
# TO ADD A PICTURE: put the file in the folder, add its line here, run make_gst8.py then make_mouths8.py.
PSRC = os.path.join(HERE, "ref", "higgsfield_2026-12-31_poses")
POSES = {
  "lola_nena_sit": dict(n="01", who="lola_nena", ax=150), "lola_nena_kneel_reach": dict(n="02", who="lola_nena", ax=150, hN=(415, 345)),
  "bea_sit": dict(n="03", who="bea", ax=130), "bea_kneel_cup": dict(n="04", who="bea", ax=110, hN=(340, 395)), "bea_hand_up": dict(n="05", who="bea", tall=1, hN=(345, 215)), "bea_drink": dict(n="06", who="bea", front=1, ref="front", tall=1),
  "paolo_sit": dict(n="07", who="paolo", ax=125), "mrs_diaz_sit": dict(n="08", who="mrs_diaz", ax=150), "mrs_diaz_crawl": dict(n="09", who="mrs_diaz", ax=170, hN=(420, 585)),
  "leo_sit": dict(n="10", who="leo", ax=125), "leo_crawl": dict(n="11", who="leo", ax=170, hN=(400, 500)), "leo_arms_up": dict(n="12", who="leo", front=1, ref="front", tall=1, hN=(548, 116), hF=(50, 116)),
  "arun_kneel_work": dict(n="13", who="arun", ax=110, hN=(290, 395), hF=(290, 395)), "arun_arm_forward": dict(n="14", who="arun", tall=1, hN=(365, 357), mouthline=((243, 251.5), (251, 255.5), (259, 254.5))), "arun_push": dict(n="15", who="arun", hN=(395, 360), hF=(395, 360)),
  "arun_palm": dict(n="16", who="arun", front=1, ref="front", tall=1, hN=(375, 360)), "arun_tray": dict(n="17", who="arun", tall=1, hN=(335, 455), hF=(335, 455)),
  "kuya_jun_kneel_work": dict(n="18", who="kuya_jun", ax=125, hN=(545, 405), hF=(545, 405)), "kuya_jun_push": dict(n="19", who="kuya_jun", hN=(432, 316), hF=(432, 316)), "kuya_jun_hands_head": dict(n="20", who="kuya_jun", front=1, ref="front", tall=1),
  "kuya_jun_pole": dict(n="21", who="kuya_jun", tall=1, crown=75, ay=888, ax=150, hN=(334, 438), hF=(334, 438)),
  "okafor_kneel_work": dict(n="22", who="okafor", src="ms_okafor", sc=.777, ax=130, hN=(400, 440), hF=(400, 440)), "okafor_push": dict(n="23", who="okafor", src="ms_okafor", tall=1, hN=(385, 318), hF=(385, 318)),
  "okafor_arm_forward": dict(n="24", who="okafor", src="ms_okafor", tall=1, hN=(422, 309)),
  "fisherman_pole": dict(n="25", who="fisherman", tall=1, crown=28, ax=180, hN=(385, 400), hF=(385, 400)),
  "stranger_arm_forward": dict(n="26", who="stranger", tall=1, hN=(408, 255)), "stranger_notebook": dict(n="27", who="stranger", front=1, ref="front", tall=1), "stranger_shoulder_hand": dict(n="28", who="stranger", left=1, tall=1, hN=(408, 255)),
}
def head_w(a, top, hh):
    rows = a[top:top + max(4, int(hh * .7))]; xs = np.nonzero(rows.any(0))[0]; return xs[-1] - xs[0] + 1
def cut_any(path):
    tmp = os.path.join("/tmp", "_gst8_tmp.png"); Image.open(path).convert("RGB").save(tmp); return cut(tmp)
def pose_cut(num, name, pose, left, mouthline=None):
    base = os.path.join(PSRC, f"{num}_{name}_{pose}"); src = next((base + e for e in ("_cutout.png", ".png", ".webp") if os.path.exists(base + e)), None)
    if not src: return None
    px = None
    if src.endswith(".png"):
        im = np.array(Image.open(src).convert("RGBA"))
        if (im[..., 3] < 128).mean() > .2: px = im
    if px is None: px = cut(src) if src.endswith(".webp") else cut_any(src)
    a = px[..., 3] > 100; n, lab, st, _ = cv2.connectedComponentsWithStats(a.astype(np.uint8), connectivity=8); big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); bx0, by0, bw, bh = st[big, :4]
    for i in range(1, n):
        x0, y0, w, h = st[i, :4]
        if i != big and (st[i, cv2.CC_STAT_AREA] < 40 or x0 + w < bx0 - 12 or x0 > bx0 + bw + 12 or y0 + h < by0 - 12 or y0 > by0 + bh + 12): px[lab == i] = 0
    a = px[..., 3] > 40; ys = np.nonzero(a.any(1))[0]; xs = np.nonzero(a.any(0))[0]; pad = 3
    px = px[max(0, ys[0] - pad):ys[-1] + pad + 1, max(0, xs[0] - pad):xs[-1] + pad + 1]
    px = px[:, ::-1].copy() if left else px.copy()
    if mouthline:   # this picture came without a mouth: a small closed mouth line is drawn in, in the outline's ink (it is where the talking frames open)
        big = cv2.resize(px[..., :3], None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC); P = [(int(round(x * 4)), int(round(y * 4))) for x, y in mouthline]
        for q0, q1 in zip(P, P[1:]): cv2.line(big, q0, q1, (24, 20, 22), 13, cv2.LINE_AA)
        for q in P: cv2.circle(big, q, 6, (24, 20, 22), -1, cv2.LINE_AA)
        px[..., :3] = cv2.resize(big, (px.shape[1], px.shape[0]), interpolation=cv2.INTER_AREA)
    return px
def poses(man, mouths, dbg):
    for key, S in POSES.items():
        nm = S["who"]; pose = key[len(nm) + 1:]; px = pose_cut(S["n"], S.get("src", nm), pose, S.get("left"), S.get("mouthline"))
        if px is None: print("  (no picture yet:", key + ")"); continue
        a = px[..., 3] > 128; ys = np.nonzero(a.any(1))[0]; y0, y1 = int(ys[0]), int(ys[-1]); R = man[f"{nm}_{S.get('ref', 'side')}"]; ra = np.array(Image.open(os.path.join(OUT, f"{nm}_{S.get('ref', 'side')}.png")))[..., 3] > 128
        top = S.get("crown", y0); hh0 = .30 * R["fh"]; w0 = head_w(ra, R["top"], hh0); s = 1.0
        for _ in range(6): s = head_w(a, top, hh0 * s) / w0
        if S.get("tall"): s = (S.get("ay", y1) - top + 1) / R["fh"]   # a standing pose: crown to sole, as the standing picture
        s *= S.get("sc", 1); fh = R["fh"] * s; row = np.nonzero(a[y1 - int(.04 * fh):y1 + 1].any(0))[0]; ax = S.get("ax", (row[0] + row[-1]) / 2)
        hd = np.nonzero(a[top:top + int(.36 * fh)].any(0))[0]; Image.fromarray(px, "RGBA").save(os.path.join(OUT, key + ".png"), optimize=True)
        man[key] = {"file": f"gst8/{key}.png", "w": int(px.shape[1]), "h": int(px.shape[0]), "ax": round(float(ax), 1), "ay": float(S.get("ay", y1)), "fh": round(float(fh), 1), "top": top, "head": S.get("head") or [int(hd[0]), top, int(hd[-1]), top + int(.36 * fh)],
                    "m": mouths.get(key, {}).get("frames", []), "pose": 1, "front": 1 if S.get("front") else 0, "hN": S.get("hN"), "hF": S.get("hF")}
        print(key, px.shape, "ax", round(float(ax)), "scale to standing %.3f" % s, "fh", round(fh))
        if dbg:
            os.makedirs(dbg, exist_ok=True)
            for bgc, tag in (((40, 60, 120), "dark"), ((250, 250, 250), "white")):
                base = np.zeros(px.shape[:2] + (3,), np.float32) + bgc; A = px[..., 3:4] / 255.; Image.fromarray((px[..., :3] * A + base * (1 - A)).astype(np.uint8)).save(os.path.join(dbg, f"{key}_{tag}.png"))
# Arun's blue glove (from s07 on): the same picture with the hand recoloured blue and a white cuff, <key>_g.png (x = where the wrist is).
GLOVED = {"arun_arm_forward": (328, (300, 357)), "arun_push": (362, (330, 362))}   # the wrist x, a point of plain skin
def gloves(man):
    for key, (gx, (hx, hy)) in GLOVED.items():
        if key not in man: continue
        px = np.array(Image.open(os.path.join(OUT, key + ".png")).convert("RGBA")); rgb = px[..., :3].astype(np.float32); skin = np.median(rgb[hy - 4:hy + 5, hx - 4:hx + 5].reshape(-1, 3), 0)
        m = (np.abs(rgb - skin).max(2) < 46) & (px[..., 3] > 0); m[:, :gx] = False; m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)) > 0; m[:, :gx] = False
        lum = rgb.mean(2, keepdims=True) / skin.mean(); blue = np.array([63, 143, 214], np.float32) * np.clip(lum, .6, 1.12); out = rgb.copy(); out[m] = blue[m]; cuff = m.copy(); cuff[:, gx + 9:] = False; out[cuff] = np.array([244, 241, 234]) * np.clip(lum[cuff], .8, 1.05)
        px[..., :3] = out.clip(0, 255).astype(np.uint8); Image.fromarray(px, "RGBA").save(os.path.join(OUT, key + "_g.png"), optimize=True); man[key + "_g"] = {**man[key], "file": f"gst8/{key}_g.png", "m": []}; print(key + "_g", int(m.sum()), "px")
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
    poses(man, mouths, dbg); gloves(man)
    open(os.path.join(OUT, "manifest.js"), "w").write("// gst8/manifest.js: written by make_gst8.py (the teacher's guest pictures, cut out; front and side views)\nwindow.GST8=" + json.dumps(man) + ";\n")
