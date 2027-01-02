"""eyes8.py: small eye life for the HUMAN pictures of EP8 v3 (teacher, 2 Jan 2027: "do not make these characters move up and down. instead, make
the kids with eye ball looked left and right, not in sync. Let the lady and Arun blink too, more natural").
The painted eyes are found in each picture itself (its own pixels): a small solid dark oval on skin ("dot" eyes), or for Bea the white of the
eye with its pupil ("white" eyes). A GLANCE slides the dot (or the pupil inside its white) a few pixels sideways; a BLINK paints the eye out
in the skin round it and draws a short closed-lid line in the picture's own line colour. Nothing else in the picture changes.
  kids (Bea, Paolo, Leo): glances, each on its own clock (hold .5 to 1.5 s, back to the middle now and then), and a rare blink
  everyone else: a blink every 3 to 6 s (closed about .13 s), each on its own clock"""
import random, math, numpy as np, cv2
KIDS = ("bea_", "paolo_", "leo_")
EYES = {}
def find(name, arr):
    """-> list of eyes in this picture (numpy RGBA, full size): dict(kind, box (x0, y0, x1, y1), ...)"""
    if name in EYES: return EYES[name]
    h, w = arr.shape[:2]; a = arr[..., 3] > 200; lum = arr[..., :3].astype(np.float32).mean(2); ys = np.where(a.any(1))[0]; top = ys[0]; hh = ys[-1] - top
    head = np.zeros((h, w), bool); head[top:top + int(hh * (.62 if "kneel" in name or "sit" in name or "crawl" in name else .42))] = True; out = []
    if name.startswith("bea_") and "side" not in name:
        n, lab, st, _ = cv2.connectedComponentsWithStats(((lum > 232) & a & head).astype(np.uint8), 8)
        for i in range(1, n):
            x, y, bw, bh, ar = st[i]
            if not (120 < ar < 4000 and bw > bh * 1.2): continue
            m = lab[y:y + bh, x:x + bw] == i; hull = np.zeros_like(m)
            for r in range(bh):
                c = np.where(m[r])[0]
                if len(c): hull[r, c[0]:c[-1] + 1] = True
            hull = cv2.erode(hull.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0; dark = (lum[y:y + bh, x:x + bw] < 90) & hull
            if dark.sum() < .08 * hull.sum(): continue
            out.append(dict(kind="white", box=(x, y, x + bw, y + bh), hull=hull, amp=bw * .13))
    else:
        n, lab, st, cen = cv2.connectedComponentsWithStats(((lum < 48) & a & head).astype(np.uint8), 8)
        for i in range(1, n):
            x, y, bw, bh, ar = st[i]
            if not (70 <= ar <= 900 and 7 <= bw <= 34 and 9 <= bh <= 44 and .9 <= bh / bw <= 2.6 and ar > .68 * bw * bh): continue
            p = 5; x0, y0, x1, y1 = max(0, x - p), max(0, y - p), min(w, x + bw + p), min(h, y + bh + p)
            ring = np.ones((y1 - y0, x1 - x0), bool); ring[2:-2, 2:-2] = False
            rl = lum[y0:y1, x0:x1][ring]; ra = a[y0:y1, x0:x1][ring]
            if not ra.all() or rl.min() < 62 or rl.max() - rl.min() > 40: continue          # the eye sits on plain skin
            skin = np.median(arr[y0:y1, x0:x1][ring][:, :3], 0)
            out.append(dict(kind="dot", box=(x0, y0, x1, y1), skin=skin, amp=max(3.0, bw * .30), cx=x + bw / 2, cy=y + bh / 2, bw=bw, bh=bh))
    if len(out) > 2: out = sorted(out, key=lambda e: -((e["box"][2] - e["box"][0]) * (e["box"][3] - e["box"][1])))[:2]
    EYES[name] = out; return out
def _sm(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def state(name, who_x, t, look=False):
    """-> (glance -1..1, blink 0..1) for this character at time t; its own clock (seeded by the picture's name and where it stands)"""
    base = name.split("+")[0]; seed = sum(ord(c) * (i + 3) for i, c in enumerate(base.split("_")[0])) + int(who_x) * 7; kid = base.startswith(KIDS) or look      # look: a shot where the grown-ups look about too (shots.py: look=True)
    g = 0.0
    if kid:
        r = random.Random(seed); tt = r.uniform(0, 1.2); cur = 0.0
        while True:
            hold = r.uniform(.45, .8) if look else r.uniform(.5, 1.5); nxt = r.choice(([-1, 1] if look else [-1, 1, 0, -1, 1]) if cur == 0 else [0, 0, -cur])      # look: never still for over a second
            if t < tt + hold: g = cur; break                       # holding this glance (or the middle)
            if t < tt + hold + .16: g = cur + (nxt - cur) * _sm((t - tt - hold) / .16); break
            tt += hold + .16; cur = nxt
    r = random.Random(seed * 3 + 11); tb = r.uniform(.8, 4.0); b = 0.0; gap = (5.0, 9.0) if kid else (3.0, 6.0)
    while tb < t + .2:
        if tb <= t < tb + .14: u = (t - tb) / .14; b = _sm(min(u, 1 - u) * 4); break
        tb += r.uniform(*gap)
    return round(g * 8) / 8, round(b * 3) / 3
def apply(name, arr, g, b, ink=(30, 30, 34)):
    """-> a copy of the picture with its eyes glancing (g) / blinking (b)"""
    eyes = find(name, arr)
    if not eyes or (g == 0 and b == 0): return arr
    arr = arr.copy()
    for e in eyes:
        x0, y0, x1, y1 = e["box"]; reg = arr[y0:y1, x0:x1]
        if e["kind"] == "dot":
            if b > 0:      # lid comes down: the dot is squashed to a line
                hh = y1 - y0; cy = e["cy"] - y0 + e["bh"] * .18; sy = max(.16, 1 - b)
                M = np.float32([[1, 0, 0], [0, sy, cy * (1 - sy)]]); new = cv2.warpAffine(reg, M, (x1 - x0, hh), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            else:
                M = np.float32([[1, 0, g * e["amp"]], [0, 1, 0]]); new = cv2.warpAffine(reg, M, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            arr[y0:y1, x0:x1] = new
        else:
            hull = e["hull"]; rgb = reg[..., :3].astype(np.float32); d = np.clip((235 - rgb.mean(2)) / 200, 0, 1) * hull
            M = np.float32([[1, 0, g * e["amp"]], [0, 1, 0]]); d2 = cv2.warpAffine(d.astype(np.float32), M, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
            if b > 0:      # her heavy lid comes down over the white
                rows = np.where(hull.any(1))[0]; cut = rows[0] + (rows[-1] - rows[0] + 1) * b; lid = (np.arange(hull.shape[0])[:, None] < cut)
                d2 = np.where(lid, 1.0, d2)
            col = 250 * (1 - d2[..., None]) + np.array(ink, np.float32) * d2[..., None]
            rgb = np.where(hull[..., None], col, rgb); reg[..., :3] = np.clip(rgb, 0, 255).astype(np.uint8)
    return arr
