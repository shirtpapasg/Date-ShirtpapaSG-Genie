"""paint8.py: the painted satellite-phone picture (NB_phone_sand.png) as the shot for Kuya Jun's SOS call, o05 and o06 (teacher, 2 Jan 2027:
"we have this scene with satelite phone. Why dont use it?"). The painting is scaled once to 1920x1080 (12 rows of sky and sand trimmed so it is
exactly 16:9, Lanczos, a light unsharp mask). The CAMERA NEVER MOVES and nobody bobs: each shot has one fixed framing, and only this moves:
  Kuya Jun: his mouth (a small patch in the painting's own skin and line colours: closed and worried, or open on his words) and a blink every 3-6 s;
            his painted smile is painted out (a crisis) and his brow tilts up in the middle
  Pip, Basil: blinks and small glances, each on its own clock
  the sea: a small shimmer inside the sea only; the palm leaves: a slow sway of a few pixels
Nothing is added to the picture and nothing pops in."""
import math, numpy as np, cv2
from PIL import Image
import eyes8
W, H = 1920, 1080
BASE = {}
SKIN = None
EYE = {"pip": [(484, 804, 14, 14), (546, 792, 10, 13)], "basil": [(776, 750, 21, 21), (871, 729, 11, 18)]}      # (cx, cy, rx, ry) read off the picture
MOUTH = (1099, 626)
ARC = {"pip": [(0, 360), (60, 300)], "basil": [(0, 360), (80, 280)]}      # the part of the ring round each eye that lies on the face
def base(path):
    if "a" in BASE: return BASE
    a = cv2.imread(path)[:, :, ::-1]; h, w = a.shape[:2]; th = int(round(w * 9 / 16)); top = (h - th) * 2 // 3; a = a[top:top + th]
    b = cv2.resize(a, (W, H), interpolation=cv2.INTER_LANCZOS4); g = cv2.GaussianBlur(b, (0, 0), 1.6); b = cv2.addWeighted(b, 1.35, g, -.35, 0)
    # Kuya Jun's painted smile out (skin from round it), worried brow in
    skin = np.median(b[596:606, 1128:1140].reshape(-1, 3), 0); box = b[610:637, 1086:1124].astype(np.int32); m = (np.abs(box - skin).sum(2) > 40).astype(np.uint8)
    full = np.zeros((H, W), np.uint8); full[610:637, 1086:1124] = cv2.dilate(m, np.ones((3, 3), np.uint8)); b = cv2.inpaint(b, full, 4, cv2.INPAINT_TELEA)
    br = np.zeros((H, W), np.uint8); bx = b[546:566, 1086:1120].astype(np.int32); br[546:566, 1086:1120] = cv2.dilate((bx.sum(2) < 260).astype(np.uint8), np.ones((3, 3), np.uint8)); b = cv2.inpaint(b, br, 4, cv2.INPAINT_TELEA)
    S = 4; lay = np.zeros((24 * S, 40 * S, 3), np.uint8); lay[:] = 0; al = np.zeros((24 * S, 40 * S), np.uint8)
    cv2.line(al, (6 * S, 5 * S), (17 * S, 8 * S), 255, int(4.6 * S), cv2.LINE_AA); cv2.line(al, (17 * S, 8 * S), (29 * S, 14 * S), 255, int(4.2 * S), cv2.LINE_AA)
    al = cv2.resize(al, (40, 24), interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255; reg = b[544:568, 1084:1124].astype(np.float32); b[544:568, 1084:1124] = (reg * (1 - al) + np.array((34, 30, 30), np.float32) * al).astype(np.uint8)
    BASE["a"] = b; BASE["skin"] = skin
    # the sea: teal water and its foam between the horizon and the wet sand, away from Kuya Jun and the leaves
    r, g_, bl = [b[..., i].astype(np.int32) for i in range(3)]; sea = ((bl > r + 18) & (g_ > r + 8)) | ((r > 200) & (bl > 215)); band = np.zeros((H, W), bool); band[366:596] = True
    leaf = (g_ > r + 25) & (g_ > bl + 25); keep = np.ones((H, W), bool); keep[440:600, 940:1300] = False
    sm = (sea & band & keep & ~cv2.dilate(leaf.astype(np.uint8), np.ones((15, 15), np.uint8)).astype(bool)).astype(np.uint8); sm = cv2.erode(cv2.morphologyEx(sm, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)), np.ones((9, 9), np.uint8))
    BASE["sea"] = cv2.GaussianBlur(sm.astype(np.float32), (0, 0), 4)
    # the palm leaves at both edges: how far each pixel swings (more towards the leaf tips)
    lf = np.zeros((H, W), np.uint8); lf[:, :190] = leaf[:, :190]; lf[:, 1640:] = leaf[:, 1640:]; lw = cv2.GaussianBlur(cv2.dilate(lf, np.ones((13, 13), np.uint8)).astype(np.float32), (0, 0), 7)
    xs = np.arange(W, dtype=np.float32)[None]; tip = np.where(xs < 960, np.clip(xs / 170, 0, 1), np.clip((W - xs) / 260, 0, 1)); BASE["leaf"] = lw * (.35 + .65 * tip); BASE["side"] = np.where(xs < 960, 1.0, -1.0).astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); BASE["xx"], BASE["yy"] = xx, yy
    for who, es in EYE.items():      # the fur round each eye (for the lid)
        for k, (cx, cy, rx, ry) in enumerate(es):
            ring = []      # the fur just outside the eye's dark rim, on the face side only
            for an in range(*ARC[who][k], 15):
                for rr in (4, 6):
                    px, py = int(cx + (rx + rr) * math.cos(math.radians(an))), int(cy + (ry + rr) * math.sin(math.radians(an))); ring.append(b[py, px])
            BASE[who, k] = np.median(np.array(ring), 0)
    return BASE
def _eye(a, who, k, g, bk, ink):
    cx, cy, rx, ry = EYE[who][k]; p = 4; x0, y0, x1, y1 = cx - rx - p, cy - ry - p, cx + rx + p, cy + ry + p; reg = a[y0:y1, x0:x1].astype(np.float32); hh, ww = reg.shape[:2]
    yy, xx = np.mgrid[0:hh, 0:ww].astype(np.float32); d = ((xx - rx - p) / (rx - 1.5)) ** 2 + ((yy - ry - p) / (ry - 1.5)) ** 2; inside = np.clip((1.0 - d) * 4, 0, 1)[..., None]
    if g:      # a glance: what is inside the eye slides a little sideways inside its own outline
        M = np.float32([[1, 0, g * rx * .16], [0, 1, 0]]); sh = cv2.warpAffine(reg, M, (ww, hh), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); reg = reg * (1 - inside) + sh * inside
    if bk > 0:      # the lid: the fur round the eye comes down over it, with a curved lash line at its edge
        d2 = ((xx - rx - p) / (rx - .5)) ** 2 + ((yy - ry - p) / (ry - .5)) ** 2; eye = np.clip((1.0 - d2) * 2.5, 0, 1); edge = p + 2 * ry * (.1 + .62 * bk) + ry * .35 * (1 - ((xx - rx - p) / rx) ** 2)
        lid = np.clip(edge - yy + .5, 0, 1) * eye * .93; lash = np.clip(1.5 - np.abs(yy - edge), 0, 1) * np.clip((1.0 - ((xx - rx - p) / (rx - .5)) ** 2) * 3, 0, 1) * min(1, bk * 2)
        reg = reg * (1 - lid[..., None]) + BASE[who, k].astype(np.float32) * .93 * lid[..., None]; reg = reg * (1 - lash[..., None]) + np.array(ink, np.float32) * lash[..., None]
    a[y0:y1, x0:x1] = np.clip(reg, 0, 255).astype(np.uint8)
def _mouth(a, m):
    S = 4; w, h = 36, 28; x0, y0 = MOUTH[0] - w // 2, MOUTH[1] - h // 2; al = np.zeros((h * S, w * S), np.uint8); red = np.zeros((h * S, w * S), np.uint8)
    if m == 0: cv2.ellipse(al, (18 * S, 20 * S), (9 * S, 7 * S), 0, 205, 335, 255, int(2.6 * S), cv2.LINE_AA)      # closed: a short line, its ends turned down
    else:
        ry = (4.2, 6.6)[m - 1]; cv2.ellipse(al, (17 * S, 14 * S), (int(6.5 * S), int(ry * S)), -8, 0, 360, 255, -1, cv2.LINE_AA); cv2.ellipse(red, (17 * S, int((14 + ry * .45) * S)), (int(4 * S), int(ry * .4 * S)), -8, 0, 360, 255, -1, cv2.LINE_AA)
    al = cv2.resize(al, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255; red = cv2.resize(red, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255
    reg = a[y0:y0 + h, x0:x0 + w].astype(np.float32); reg = reg * (1 - al) + np.array((52, 26, 28), np.float32) * al; reg = reg * (1 - red * .85) + np.array((196, 84, 84), np.float32) * red * .85
    a[y0:y0 + h, x0:x0 + w] = np.clip(reg, 0, 255).astype(np.uint8)
def draw(path, t, m, frame=None):
    """-> the frame (RGBA, 1920x1080) at time t; m = Kuya Jun's mouth (0 closed, 1, 2 open); frame = (x0, y0, zoom), one fixed framing for the whole shot"""
    Bd = base(path); b = Bd["a"]
    dy = (2.4 * np.sin(Bd["xx"] / 70 + t * 1.5 + Bd["yy"] / 40) + 1.3 * np.sin(Bd["xx"] / 23 - t * 2.2)) * Bd["sea"]; dx = 1.6 * np.sin(Bd["yy"] / 18 + t * 1.1) * Bd["sea"]
    sw = (3.2 * math.sin(2 * math.pi * t / 4.6) + 1.3 * math.sin(2 * math.pi * t / 2.3 + 1)) * Bd["leaf"]
    a = cv2.remap(b, Bd["xx"] + dx + sw * .35 * Bd["side"], Bd["yy"] + dy + sw, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    for who, x in (("pip", 484), ("basil", 776)):
        g, bk = eyes8.state(who + "_nb", x, t, look=True)
        for k in range(2): _eye(a, who, k, g, bk, (44, 44, 52))
    g, bk = eyes8.state("kuya_jun_nb", 1100, t)
    if bk > 0:      # his dot eye squashes to a line
        x0, y0, x1, y1 = 1091, 568, 1110, 596; reg = a[y0:y1, x0:x1]; sy = max(.16, 1 - bk); cy = 16.0; M = np.float32([[1, 0, 0], [0, sy, cy * (1 - sy)]])
        a[y0:y1, x0:x1] = cv2.warpAffine(reg, M, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    _mouth(a, m)
    if frame:
        x0, y0, z = frame; a = cv2.resize(a[int(y0):int(y0 + H / z), int(x0):int(x0 + W / z)], (W, H), interpolation=cv2.INTER_LANCZOS4); g_ = cv2.GaussianBlur(a, (0, 0), 1.4); a = cv2.addWeighted(a, 1.25, g_, -.25, 0)
    return Image.fromarray(a).convert("RGBA")
