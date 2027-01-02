"""inserts.py: the OBJECT / EFFECT shots of EP8 (House Rules 7, "Show the science, then the faces"; teacher, 2 Jan 2027: "during the speech
about explanation of science, focus on the object / science effects / phenomena rather than the characters' faces ... tying of knots ...
show the movement of the rope, can ignore the hands"). Every insert is drawn in code over the painted set of the scene (a fixed, closer
view of it: the camera never moves) and the speaker is heard over it; the shot AFTER an insert is always the characters' faces.
Physics: things fall and float as they do; a rope keeps its width, slack sags and a pulled rope is straight; a rope end is threaded along
its path (it never passes through itself or the thing it ties); nothing appears from nowhere inside a shot.
draw(name, img, u, dur, t, ...): u = seconds since the shot began, dur = its length, t = story time."""
import math, random
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W, H, SS = 1920, 1080, 2
FONT = "/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/short1/engine/fonts/"
_F = {}
def F(n, s):
    if (n, s) not in _F: _F[(n, s)] = ImageFont.truetype(FONT + n, s)
    return _F[(n, s)]
INK = (30, 42, 52, 255); RED = (226, 44, 44, 255); WHITE = (255, 255, 255, 255)
def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
def seg(u, a, b): return min(1, max(0, (u - a) / max(1e-6, b - a)))
def rot(pts, c, a): s, co = math.sin(a), math.cos(a); return [(c[0] + (x - c[0]) * co - (y - c[1]) * s, c[1] + (x - c[0]) * s + (y - c[1]) * co) for x, y in pts]
class Cv:
    def __init__(s, img): s.im = img.convert("RGB").resize((W * SS, H * SS), Image.BILINEAR); s.d = ImageDraw.Draw(s.im, "RGBA")      # drawn straight onto the set (RGB), so see-through paint (water, glass) blends
    def P(s, pts): return [(x * SS, y * SS) for x, y in pts]
    def line(s, pts, fill, w): s.d.line(s.P(pts), fill=fill, width=max(1, int(round(w * SS))), joint="curve")
    def poly(s, pts, fill, outline=INK, w=5):
        if fill: s.d.polygon(s.P(pts), fill=fill)
        if outline: s.line(list(pts) + [pts[0], pts[1]], outline, w)
    def ell(s, cx, cy, rx, ry, fill, outline=INK, w=5): s.d.ellipse(((cx - rx) * SS, (cy - ry) * SS, (cx + rx) * SS, (cy + ry) * SS), fill=fill, outline=outline, width=int(w * SS) if outline else 0)
    def rrect(s, x0, y0, x1, y1, r, fill, outline=INK, w=5): s.d.rounded_rectangle((x0 * SS, y0 * SS, x1 * SS, y1 * SS), r * SS, fill=fill, outline=outline, width=int(w * SS) if outline else 0)
    def text(s, x, y, txt, size, fill=WHITE, font="Inter-800.ttf", stroke=0, sf=(0, 0, 0, 255), anchor="mm"): s.d.text((x * SS, y * SS), txt, font=F(font, size * SS), fill=fill, anchor=anchor, stroke_width=stroke * SS, stroke_fill=sf)
    def onto(s, img): img.paste(s.im.resize((W, H), Image.LANCZOS))
def tag(cv, x, y, txt, size=40):
    """a short label: a white pill, dark words"""
    w = cv.d.textlength(txt, font=F("Inter-800.ttf", size * SS)) / SS; cv.rrect(x - w / 2 - 22, y - size * .78, x + w / 2 + 22, y + size * .78, size * .6, (255, 255, 255, 240), (20, 30, 44, 255), 4); cv.text(x, y, txt, size, (20, 30, 44, 255))
def trace(cv, pts, w=7, dash=False):
    """the feature traced in red (House Rules: the comparison style)"""
    if not dash: cv.line(pts, RED, w); return
    for i in range(0, len(pts) - 1, 2): cv.line(pts[i:i + 2], RED, w)
def arrow(cv, a, b, w=9, col=RED):
    cv.line([a, b], col, w); an = math.atan2(b[1] - a[1], b[0] - a[0]); h = 30
    cv.poly([(b[0] + 10 * math.cos(an), b[1] + 10 * math.sin(an)), (b[0] - h * math.cos(an - .5), b[1] - h * math.sin(an - .5)), (b[0] - h * math.cos(an + .5), b[1] - h * math.sin(an + .5))], col, None)
def drop(cv, x, y, s=1.0): cv.poly([(x, y - 26 * s), (x + 9 * s, y - 4 * s), (x, y + 8 * s), (x - 9 * s, y - 4 * s)], (170, 214, 240, 240), (40, 90, 130, 255), 3)

# ------------------------------------------------------------------ rope
ROPE_D, ROPE_L, ROPE_T = (70, 46, 24, 255), (218, 180, 112, 255), (150, 106, 56, 255)
def dense(pts, step=6.0):
    out = [pts[0]]
    for i in range(len(pts) - 1):
        d = math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); m = max(1, int(round(d / step)))
        for k in range(1, m + 1): f = k / m; out.append((pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f))
    return out
def dense2(pts, val, step=6.0):
    """the same, carrying one value per point (depth, or front / back)"""
    out = [pts[0]]; ov = [val[0]]
    for i in range(len(pts) - 1):
        d = math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); m = max(1, int(round(d / step)))
        for k in range(1, m + 1):
            f = k / m; out.append((pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f)); ov.append(val[i + 1] if isinstance(val[i], bool) else val[i] + (val[i + 1] - val[i]) * f)
    return out, ov
def spline(c, n=14):
    P = [c[0]] + list(c) + [c[-1]]; out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(n):
            u = k / n; out.append(tuple(.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u * u + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u ** 3) for j in (0, 1)))
    return out + [c[-1]]
def sag(a, b, d, n=24): return [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n + d * math.sin(math.pi * k / n)) for k in range(n + 1)]
def rope(cv, pts, w=18, depth=None, cap=True):
    """a thick twisted rope along a dense polyline: dark outline, tan body, the lay of its strands. With depth (one number per point) the
    low parts are drawn first, so where the rope crosses itself the right part lies on top."""
    n = len(pts); g = max(1.0, w / 20.0); ol = 7 * g      # a thicker rope (seen closer) keeps its proportions: outline and strand marks grow with it
    if n < 2: return
    def strands(i):
        if i % 2 or i < 1 or i >= n - 1: return
        (x0, y0), (x1, y1) = pts[i - 1], pts[i + 1]; L = math.hypot(x1 - x0, y1 - y0) or 1; tx, ty = (x1 - x0) / L, (y1 - y0) / L; x, y = pts[i]; r = w * .36
        cv.line([(x - ty * r - tx * 3.5 * g, y + tx * r - ty * 3.5 * g), (x + ty * r + tx * 3.5 * g, y - tx * r + ty * 3.5 * g)], ROPE_T, 2.6 * g)
    if depth is None:
        cv.line(pts, ROPE_D, w + ol); cv.line(pts, ROPE_L, w)
        for i in range(n): strands(i)
    else:
        for i in sorted(range(n - 1), key=lambda i: depth[i]):
            q = pts[max(0, i - 1):i + 3]; cv.line(q, ROPE_D, w + ol); cv.line(q, ROPE_L, w); strands(i); strands(i + 1)
    if cap: p = pts[-1]; cv.ell(p[0], p[1], w * .5 + 2, w * .5 + 2, ROPE_T, ROPE_D, 3)       # the cut end
def take(pts, L):
    """how many points make the first L pixels of the path (the rope is fed along its path, end first)"""
    s = 0.0
    for i in range(len(pts) - 1):
        s += math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])
        if s >= L: return i + 2
    return len(pts)
def plen(pts): return sum(math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) for i in range(len(pts) - 1))

def knot_path(cx, cy, S, yl, slack):
    """an overhand knot: the open trefoil x = t^3 - 3t, y = t^4 - 4t^2 (its height z = t^5 - 10t says which part lies on top), joined to the
    standing rope on the left and the working end on the right. -> (points, depth)"""
    core = []; z = []
    for k in range(-60, 61):
        t = 2 * k / 60; core.append((cx + S * (t ** 3 - 3 * t), cy - S * (t ** 4 - 4 * t * t) * .9 - S * 1.8)); z.append(t ** 5 - 10 * t)
    a, b = core[0], core[-1]
    left = spline([(-80, yl + slack * .3), (cx * .35, yl + slack), (a[0] - S * 1.6, yl + slack * .2), (a[0] - S * .55, a[1] - S * .75), a], 10)[:-1]
    right = spline([b, (b[0] + S * .55, b[1] - S * .75), (b[0] + S * 1.6, yl + slack * .2), (b[0] + S * 3.2 + 120, yl + slack * .6), (b[0] + S * 3.2 + 330, yl + slack * .2)], 10)[1:]
    return dense2(left + core + right, [0.0] * len(left) + z + [0.0] * len(right))
def ins_knot(cv, u, dur, t):
    """a13 'it bends without breaking: flexible': the rope end is led round into a loop, through the loop, and pulled tight"""
    feed = ease(seg(u, .2, dur * .52)); tight = ease(seg(u, dur * .56, dur * .76)); S = 74 - 46 * tight; slack = 46 * (1 - tight)
    pts, dep = knot_path(900, 500 + 30 * tight, S, 470, slack); L = plen(pts)
    if tight >= 1: j = 2.2 * math.sin(t * 31) * math.exp(-(u - dur * .76) * 3); pts = [(x, y + j * math.sin(math.pi * x / W)) for x, y in pts]
    n = take(pts, 140 + (L - 140) * feed); rope(cv, pts[:n], 20, dep[:n])
    if tight >= 1:
        k = ease(seg(u, dur * .76, dur * .88)); m = int(40 * k)
        trace(cv, [(900 + 124 * math.cos(q * math.pi / 20 - 1.57), 512 + 104 * math.sin(q * math.pi / 20 - 1.57)) for q in range(m + 1)], 7)
        if k >= 1: tag(cv, 900, 720, "it bends and does not break")
def ins_pull(cv, u, dur, t):
    """a11 strength: the rope is pulled hard from both ends. It goes from slack to straight, and holds"""
    k = ease(seg(u, .5, 2.0)); jit = 3 * math.sin(t * 34) * (1 if k >= 1 else 0) * (.4 + .6 * abs(math.sin(t * 1.7)))
    rope(cv, dense(sag((-60, 500), (W + 60, 500), 150 * (1 - k) + jit, 40)), 24, cap=False)
    if u > 1.2:
        o = 18 * (.5 + .5 * math.sin(t * 5)); arrow(cv, (520 - o, 640), (300 - o, 640), 12); arrow(cv, (1400 + o, 640), (1620 + o, 640), 12)
        cv.text(410, 700, "pull", 44, RED, stroke=5, sf=WHITE); cv.text(1510, 700, "pull", 44, RED, stroke=5, sf=WHITE)
    if u > 2.6: tag(cv, 960, 330, "pulled hard: it does not break or tear")

def rope_runs(cv, pts, flags, want, w):
    run = []
    for p, f in zip(pts, flags):
        if f == want: run.append(p)
        else:
            if len(run) > 1: rope(cv, run, w, cap=False)
            run = []
    if len(run) > 1: rope(cv, run, w, cap=False)
def ins_knot_bottles(cv, u, dur, t, B, hit, frame=(560, 640, 2.6)):
    """a07 'I've already tied the bottles on' + a08 'Oh no!': the rope is wound twice round the row of glass bottles and pulled tight; then the
    boat lurches (hit = seconds into the shot), the end bottle tips, knocks its neighbour and smashes, and the pieces fall and lie still"""
    # the row stands where the deck's own bottles stand (B.BOTX, B.BOTY), at this shot's scale: seen very close, the rope fills the screen
    k = frame[2] * 1.0; ox, oy = (B.BOTX[0] - frame[0]) * frame[2], (B.BOTY - frame[1]) * frame[2]; xs = [0, 48, 96, 144]; BH = B.BH; q_ = k / 3.0; RW = 20 * q_
    feed = ease(seg(u, .15, hit * .55)); tight = ease(seg(u, hit * .58, hit * .80)); rx = (72 + 20 + 26 * (1 - tight)) * k; ry = (9 + 12 * (1 - tight)) * k; xc = ox + 72 * k; y0 = oy - 24 * k
    pts = sag((W + 60, oy + 30 * q_), (xc + rx, y0), (60 * (1 - tight) + 4) * q_, 30); fl = [True] * len(pts)
    for q in range(2 * 48 + 1): ph = 2 * math.pi * q / 48; pts.append((xc + rx * math.cos(ph), y0 - 26 * k * ph / (2 * math.pi) + ry * math.sin(ph))); fl.append(math.sin(ph) >= -.05)
    x, y = pts[-1]
    for q in range(1, 9): pts.append((x + (8 + 50 * q / 8) * q_, y + 120 * q_ * (q / 8) ** 1.6)); fl.append(True)          # the short end hangs down in front
    pts, fl = dense2(pts, fl, 6.0 * q_); n = take(pts, 120 * q_ + (plen(pts) - 120 * q_) * feed); vis, vf = pts[:n], fl[:n]
    cv.ell(xc, oy + 6, 100 * k, 9 * k, (20, 24, 30, 80), None); rope_runs(cv, vis, vf, False, RW)
    class S_:
        def __call__(self, p): return ((ox + p[0] * k) * SS, (oy + p[1] * k) * SS)
    S = S_(); S.k = k * SS; S.lw = int(round(k * SS * 1.6)); dt = u - hit; smashed = dt >= 0
    tip = min(1, max(0, (dt + .4) / .4)) ** 2 * -.42; wob = 0.0 if not smashed else -.10 * math.exp(-dt * 5) * math.cos(dt * 22)
    for i in (0, 1): B._bottle(cv.d, S, xs[i], 0)
    B._bottle(cv.d, S, xs[2], 0, wob)
    if not smashed: B._bottle(cv.d, S, xs[3], 0, tip)
    else: B._bottle(cv.d, S, xs[3] + 4, 2, 0.0, cut=20)
    rope_runs(cv, vis, vf, True, RW); p = vis[-1]; cv.ell(p[0], p[1], 12 * q_, 12 * q_, ROPE_T, ROPE_D, 3 * q_)
    if smashed:
        for P_ in B._shards(dt):
            mx = sum(p[0] for p in P_) / len(P_); my = sum(p[1] for p in P_) / len(P_); P_ = [(mx + (p[0] - mx) * .5, my + (p[1] - my) * .5) for p in P_]      # seen close, a piece is the size of a piece of that bottle
            q = [(ox + (xs[3] + p[0] - B.BOTX[3]) * k, oy + (p[1] - B.BOTY) * k) for p in P_]; cv.poly(q, (206, 240, 228, 225), (34, 78, 72, 255), 4)
            cv.line([((q[0][0] * 2 + q[1][0]) / 3, (q[0][1] * 2 + q[1][1]) / 3), ((q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2)], (255, 255, 255, 215), 3)
        if dt < .25:
            c = (ox + (xs[3] - 14) * k, oy - BH * .55 * k)
            for q in range(9): a_ = q * .7 + .2; r1, r2 = (26 + dt * 220) * k, (50 + dt * 330) * k; cv.line([(c[0] + r1 * math.cos(a_), c[1] + r1 * math.sin(a_) * .7), (c[0] + r2 * math.cos(a_), c[1] + r2 * math.sin(a_) * .7)], (255, 255, 255, int(255 * (1 - dt / .25))), 8)

# ------------------------------------------------------------------ water, things that float and sink
def surf(x, ys, t, amp=7): return ys + amp * math.sin(x / 90 + t * 2.1) + amp * .5 * math.sin(x / 37 - t * 1.4)
def water(cv, ys, t, x0=0, x1=W, yb=H):
    top = [(x, surf(x, ys, t)) for x in range(int(x0), int(x1) + 1, 16)]
    cv.d.polygon(cv.P(top + [(x1, yb), (x0, yb)]), fill=(24, 96, 128, 105)); cv.d.polygon(cv.P([(x0, ys + 170), (x1, ys + 170), (x1, yb), (x0, yb)]), fill=(10, 40, 60, 36)); cv.line(top, (236, 248, 250, 235), 6)
def seabed(cv, y=830): cv.d.polygon(cv.P([(0, y), (W, y), (W, H), (0, H)]), fill=(196, 176, 128, 255)); cv.line([(0, y), (W, y)], (120, 104, 70, 255), 5)
def plank(cv, cx, cy, w, h, a=0.0):
    cv.poly(rot([(cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2), (cx - w / 2, cy + h / 2)], (cx, cy), a), (176, 124, 72, 255), INK, 6)
    for f in (-.2, .18): cv.line(rot([(cx - w / 2 + 14, cy + h * f), (cx - w * .1, cy + h * f - 3), (cx + w / 2 - 14, cy + h * f + 2)], (cx, cy), a), (128, 86, 46, 255), 3.5)
def metal(cv, cx, cy, w, h, a=0.0):
    cv.poly(rot([(cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2), (cx - w / 2, cy + h / 2)], (cx, cy), a), (150, 160, 170, 255), INK, 6)
    cv.line(rot([(cx - w / 2 + 18, cy - h * .2), (cx + w * .1, cy - h * .2)], (cx, cy), a), (214, 222, 228, 255), 5)
    for f in (-.42, .42): q = rot([(cx + w * f, cy + h * .12)], (cx, cy), a)[0]; cv.ell(q[0], q[1], 6, 6, (96, 104, 114, 255), INK, 2.5)
def jug(cv, cx, cy, s=1.0, col=(66, 128, 206, 255), a=0.0, crack=False, fill=0.0, air=False):
    """a plastic jug with a handle and a screw cap (the raft's floats). fill = how much water has got in (0..1)"""
    w, h = 170 * s, 210 * s; body = [(-w / 2, h / 2 - 14 * s), (-w / 2, -h * .22), (-w * .34, -h / 2 + 10 * s), (w * .05, -h / 2 + 10 * s), (w * .05, -h / 2 - 12 * s), (w * .30, -h / 2 - 12 * s), (w * .30, -h / 2 + 10 * s), (w / 2, -h * .30), (w / 2, h / 2 - 14 * s), (w / 2 - 14 * s, h / 2), (-w / 2 + 14 * s, h / 2)]
    T = lambda pts: rot([(cx + x, cy + y) for x, y in pts], (cx, cy), a); cv.poly(T(body), col, INK, 6)
    if fill > 0: yy = h / 2 - 8 * s - (h * .8) * fill; cv.d.polygon(cv.P(T([(-w / 2 + 8 * s, h / 2 - 12 * s), (-w / 2 + 8 * s, yy), (w / 2 - 8 * s, yy), (w / 2 - 8 * s, h / 2 - 12 * s)])), fill=(20, 60, 90, 150))
    cv.poly(T([(-w * .30, -h * .30), (-w * .30, -h * .04), (-w * .06, -h * .04), (-w * .06, -h * .30)]), (255, 255, 255, 70), INK, 4.5)      # the handle hole
    cv.poly(T([(w * .03, -h / 2 - 12 * s), (w * .03, -h / 2 - 34 * s), (w * .32, -h / 2 - 34 * s), (w * .32, -h / 2 - 12 * s)]), (236, 236, 230, 255), INK, 4.5)   # the cap
    cv.line(T([(w * .36, -h * .18), (w * .36, h * .3)]), (255, 255, 255, 120), 7 * s)
    if crack: cv.line(T([(w * .08, h * .05), (w * .20, h * .16), (w * .12, h * .26), (w * .26, h * .40)]), INK, 5)
    if air: m = [(-w / 2 + 16 * s, h / 2 - 18 * s), (-w / 2 + 16 * s, -h * .2), (-w * .3, -h / 2 + 24 * s), (w * .28, -h / 2 + 24 * s), (w / 2 - 16 * s, -h * .26), (w / 2 - 16 * s, h / 2 - 18 * s)]; trace(cv, dense(T(m + [m[0]]), 14), 6, dash=True)
def cooler(cv, cx, cy, s=1.0, a=0.0):
    w, h = 250 * s, 150 * s; T = lambda pts: rot([(cx + x, cy + y) for x, y in pts], (cx, cy), a)
    cv.poly(T([(-w / 2, -h * .18), (w / 2, -h * .18), (w / 2, h / 2), (-w / 2, h / 2)]), (238, 238, 232, 255), INK, 6); cv.poly(T([(-w / 2 - 8, -h / 2), (w / 2 + 8, -h / 2), (w / 2 + 8, -h * .18), (-w / 2 - 8, -h * .18)]), (52, 120, 190, 255), INK, 6)
    cv.line(T([(-w * .2, -h / 2), (-w * .2, -h * .72), (w * .2, -h * .72), (w * .2, -h / 2)]), INK, 7)
def bubbles(cv, x, y0, y1, t, n=7, seed=0):
    r = random.Random(seed)
    for i in range(n):
        ph = (t * r.uniform(.5, .9) + r.random()) % 1; xx = x + r.uniform(-30, 30) + 8 * math.sin(t * 3 + i); yy = y0 + (y1 - y0) * ph; rr = r.uniform(5, 11); cv.ell(xx, yy, rr, rr, (255, 255, 255, 60), (236, 248, 250, 230), 3)
def sink_y(u, t0, y0, y1, v=200): return min(y1, y0 + max(0, u - t0) * v)       # a steady fall through water (the water slows it)
def ins_woodmetal(cv, u, dur, t):
    """m06 'it is what it is made of. Most types of wood float. Most metals sink': the plank and the metal cover, let go side by side"""
    ys = 500; seabed(cv); px, mx = 520, 1400; fy = surf(px, ys, t) - 6; tw = math.sqrt((ys - 250) / 700); py = 250 + 700 * u * u
    if py >= fy: py = fy + 26 * math.exp(-(u - tw) * 2.2) * math.cos((u - tw) * 7)
    my = 250 + 700 * u * u
    if my >= ys: my = sink_y(u, tw, ys, 800, 190)
    metal(cv, mx, my, 380, 46, 0 if my >= 800 else .10 * math.sin(u * 4)); plank(cv, px, py, 520, 56, .03 * math.sin(t * 1.4)); water(cv, ys, t); cv.line([(960, 250), (960, 820)], (255, 255, 255, 170), 5)
    if ys < my < 790: bubbles(cv, mx, my - 30, ys + 10, t, 5, 5)
    if u > 1.3: tag(cv, px, 330, "WOOD: floats"); trace(cv, [(px - 270, ys + 50), (px + 270, ys + 50)], 8)
    if my >= 800: tag(cv, mx, 330, "METAL: sinks"); trace(cv, [(mx - 200, 850), (mx + 200, 850)], 8)
def ins_four(cv, u, dur, t):
    """m11 the answer to the pause: the plank floats, the closed jug floats, the metal sinks, the cracked jug fills and sinks"""
    ys = 470; seabed(cv); xs = [270, 730, 1190, 1650]
    my = sink_y(u, 2.4, ys - 20, 800, 200); metal(cv, xs[2], my, 300, 42)
    f = ease(seg(u, 3.4, 5.0)); jy = surf(xs[3], ys, t) - 40 + 50 * f
    if f >= 1: jy = sink_y(u, 5.0, ys + 10, 740, 170)
    jug(cv, xs[3], jy, .85, (214, 70, 60, 255), .25 * f, True, f)
    plank(cv, xs[0], surf(xs[0], ys, t) - 6, 380, 50, .03 * math.sin(t * 1.5)); jug(cv, xs[1], surf(xs[1], ys, t) - 40, .85, (66, 128, 206, 255), .06 * math.sin(t * 1.2)); water(cv, ys, t)
    if ys < my < 790: bubbles(cv, xs[2], my - 30, ys + 10, t, 4, 2)
    if f > .1 and jy < 735: bubbles(cv, xs[3] + 30, jy - 60, ys + 6, t, 6, 4)
    for i, (a_, s_) in enumerate(((.4, "floats"), (1.5, "floats"), (2.8, "sinks"), (4.4, "sinks"))):
        if u > a_: tag(cv, xs[i], 300, s_, 44)
    for i, s_ in enumerate(("wooden plank", "closed jug", "metal cover", "cracked jug")): cv.text(xs[i], 226, s_, 34, stroke=5)
def ins_crack(cv, u, dur, t):
    """r03 'crack it, and the water pushes the air out. Down it goes': water gets in through the crack, the air bubbles out, the jug sinks"""
    ys = 430; seabed(cv); x = 860; f = ease(seg(u, .5, 2.6)); y = surf(x, ys, t) - 50 + 60 * f
    if f >= 1: y = sink_y(u, 2.6, ys + 10, 690, 170)
    jug(cv, x, y, 1.35, (214, 70, 60, 255), .3 * f, True, f); water(cv, ys, t)
    if f > .05 and y < 685: bubbles(cv, x + 60, y - 110, ys + 6, t, 9, 6)
    if f > .1: arrow(cv, (x + 300, y + 40), (x + 130, y + 40), 10); cv.text(x + 420, y + 40, "water in", 40, RED, stroke=5, sf=WHITE)
    if f > .3: cv.text(x + 250, ys - 70, "air out", 40, RED, stroke=5, sf=WHITE)
def ins_floaters(cv, u, dur, t):
    """x04 'closed jugs, cooler, plank. They float. Trapped air is your friend': the raft's parts ride on the water"""
    ys = 560; xs = [330, 620, 1010, 1470]
    jug(cv, xs[0], surf(xs[0], ys, t) - 52, 1.0, (66, 128, 206, 255), .05 * math.sin(t * 1.2), air=u > 1.6); jug(cv, xs[1], surf(xs[1], ys, t + .8) - 52, 1.0, (232, 190, 60, 255), .05 * math.sin(t * 1.1 + 1), air=u > 1.6)
    cooler(cv, xs[2], surf(xs[2], ys, t + 1.7) - 36, 1.2, .03 * math.sin(t * .9)); plank(cv, xs[3], surf(xs[3], ys, t + 2.2) - 6, 520, 56, .03 * math.sin(t * 1.4)); water(cv, ys, t)
    if u > 1.6: tag(cv, 475, 300, "trapped air")
    if u > .6: tag(cv, 1240, 300, "they float")

# ------------------------------------------------------------------ water and fabric, plastic
def drops(cv, x0, x1, y0, y1, t, n=9, seed=1):
    """rain drops falling (they speed up) from y0 to y1"""
    r = random.Random(seed)
    for i in range(n):
        x = r.uniform(x0, x1); per = r.uniform(1.1, 1.7); ph = (t / per + r.random()) % 1
        if ph * per < .45: f = ph * per / .45; drop(cv, x, y0 + (y1 - y0) * f * f)
def weave(cv, x0, y0, x1, y1, col, dark):
    cv.rrect(x0, y0, x1, y1, 18, col, INK, 6)
    for x in range(int(x0) + 22, int(x1) - 10, 22): cv.line([(x, y0 + 10), (x, y1 - 10)], dark, 2.5)
    for y in range(int(y0) + 22, int(y1) - 10, 22): cv.line([(x0 + 10, y), (x1 - 10, y)], dark, 2.5)
def beads(cv, x0, y0, x1, y1, t, seed=7, n=10):
    """drops that stay on the outside as round beads, run down and drip off"""
    r = random.Random(seed)
    for i in range(n):
        x = r.uniform(x0 + 50, x1 - 50); per = r.uniform(2.2, 3.4); ph = (t / per + r.random()) % 1; y = y0 + 70 + (y1 - y0 - 40) * ph ** 1.6; rr = r.uniform(11, 19)
        if y < y1 - 4: cv.ell(x, y, rr, rr * 1.15, (176, 220, 244, 235), (40, 90, 130, 255), 3); cv.ell(x - rr * .3, y - rr * .35, rr * .25, rr * .25, (255, 255, 255, 240), None)
        else: drop(cv, x, y1 + (y - y1) * 5)
def ins_soak(cv, u, dur, t):
    """b04 'my thick hoodie got soaked through in the rain. Thick is not waterproof': rain lands on thick fabric, spreads into it, drips out under it"""
    x0, y0, x1, y1 = 560, 400, 1360, 740; weave(cv, x0, y0, x1, y1, (196, 84, 80, 255), (150, 56, 56, 255)); drops(cv, x0 + 80, x1 - 80, 130, y0 + 40, t, 9, 4)
    g = ease(seg(u, .4, dur - .6)); r = random.Random(4)
    for i in range(9):
        x = r.uniform(x0 + 80, x1 - 80); y = y0 + 40 + r.uniform(0, 250); rr = (40 + 90 * r.random()) * g
        if rr > 4: cv.ell(x, min(y, y1 - 30 - rr * .5), rr, rr * .62, (118, 36, 44, 170), None)
    cv.rrect(x0, y0, x1, y1, 18, None, INK, 6)
    if g > .55:
        tag(cv, (x0 + x1) / 2, y1 + 86, "soaked through")
        trace(cv, [(x0 + 30, y1 + 24), (x1 - 30, y1 + 24)], 8)
def ins_absorb(cv, u, dur, t):
    """s01 'fabric absorbs water and lets it pass through': the towel seen from the side; drops land, soak in, and drip out underneath"""
    x0, x1, y0, y1 = 360, 1560, 450, 570; g = ease(seg(u, .3, 2.4)); cv.rrect(x0, y0, x1, y1, 40, (238, 226, 200, 255), INK, 6)
    if g > .03: cv.d.rounded_rectangle((x0 * SS + 8, (y0 + 6) * SS, x1 * SS - 8, (y0 + 6 + (y1 - y0 - 12) * max(g, .35)) * SS), 34 * SS, fill=(150, 170, 186, int(210 * min(1, g * 3))))
    for x in range(x0 + 30, x1 - 20, 34): cv.line([(x, y0 + 8), (x + 10, y0 + 22)], (190, 176, 150, 255), 4); cv.line([(x, y1 - 8), (x + 10, y1 - 22)], (190, 176, 150, 255), 4)
    for bx in (x0 + 70, x1 - 70): cv.poly([(bx - 60, y1 - 4), (bx + 60, y1 - 4), (bx + 60, y1 + 230), (bx - 60, y1 + 230)], (150, 104, 62, 255), INK, 6); cv.line([(bx - 40, y1 + 70), (bx + 40, y1 + 64)], (110, 74, 40, 255), 4); cv.line([(bx - 40, y1 + 150), (bx + 40, y1 + 156)], (110, 74, 40, 255), 4)   # it rests on two wooden blocks
    cv.rrect(x0, y0, x1, y1, 40, None, INK, 6); drops(cv, x0 + 100, x1 - 100, 150, y0 + 6, t, 10, 12)
    if g > .9:
        r = random.Random(3)
        for k in range(7): ph = (t * r.uniform(.6, .9) + r.random()) % 1; drop(cv, r.uniform(x0 + 170, x1 - 170), y1 + 6 + 200 * ph * ph)
        a = 10 * (.5 + .5 * math.sin(t * 4)); arrow(cv, (x1 + 90, y0 - 90 + a), (x1 + 90, y1 + 110 + a), 11)
    cv.text(960, 360, "a towel, seen from the side", 34, stroke=5)
def ins_compare_wp(cv, u, dur, t):
    """s05 'plastic does not absorb water. Does not let it through. Waterproof': fabric and plastic side by side under the same rain"""
    cv.line([(960, 200), (960, 800)], (255, 255, 255, 170), 5); g = ease(seg(u, .3, 3.0)); x0, y0, x1, y1 = 180, 380, 800, 690; weave(cv, x0, y0, x1, y1, (238, 226, 200, 255), (196, 182, 150, 255)); r = random.Random(4)
    for i in range(7):
        x = r.uniform(x0 + 80, x1 - 80); y = y0 + 50 + r.uniform(0, 200); rr = (36 + 80 * r.random()) * g
        if rr > 4: cv.ell(x, min(y, y1 - 30 - rr * .5), rr, rr * .62, (136, 156, 176, 190), None)
    cv.rrect(x0, y0, x1, y1, 18, None, INK, 6); drops(cv, x0 + 60, x1 - 60, 150, y0 + 30, t, 7, 4)
    X0, X1 = 1120, 1740; cv.rrect(X0, y0, X1, y1, 26, (206, 230, 244, 215), (70, 110, 140, 255), 6); cv.line([(X0 + 40, y0 + 40), (X0 + 40, y1 - 40)], (255, 255, 255, 200), 10); drops(cv, X0 + 60, X1 - 60, 150, y0 + 30, t, 7, 9); beads(cv, X0, y0 - 40, X1, y1, t, 7, 9)
    tag(cv, 490, 270, "FABRIC: absorbs water"); tag(cv, 1430, 270, "PLASTIC: waterproof")
    if u > 1.5: trace(cv, [(x0 + 20, y1 + 24), (x1 - 20, y1 + 24)], 8); trace(cv, [(X0 + 20, y1 + 24), (X1 - 20, y1 + 24)], 8)

# ------------------------------------------------------------------ bacteria
def germs(cv, cx, cy, R, t, n=16, seed=5):
    r = random.Random(seed)
    for i in range(n):
        a0 = r.uniform(0, 6.28); d = R * math.sqrt(r.random()) * .8; x = cx + d * math.cos(a0) + 10 * math.sin(t * r.uniform(1, 2) + i); y = cy + d * math.sin(a0) + 10 * math.cos(t * r.uniform(1, 2) + i * 2); an = a0 + .6 * math.sin(t * 1.5 + i)
        L = r.uniform(24, 40) * R / 220; dx, dy = L * .5 * math.cos(an), L * .5 * math.sin(an); col = (120, 190, 110, 255) if i % 3 else (214, 120, 150, 255)
        cv.line([(x - dx, y - dy), (x + dx, y + dy)], INK, 19 * R / 220); cv.line([(x - dx, y - dy), (x + dx, y + dy)], col, 12 * R / 220)
def lens(cv, cx, cy, R, t, fill=(150, 200, 214, 235)):
    """the round view down a microscope (no handle: a hand lens is not strong enough to show bacteria)"""
    cv.ell(cx, cy, R, R, fill, INK, 14); germs(cv, cx, cy, R - 30, t); cv.ell(cx, cy, R, R, None, INK, max(5, R * .055)); cv.ell(cx, cy, R - 12, R - 12, None, (196, 204, 210, 255), 6)
    if R > 200: cv.text(cx, cy + R + 44, "seen through a microscope", 34, stroke=5)
def ins_bacteria(cv, u, dur, t):
    """s03 'bacteria. Tiny living things. Too small to see without a microscope': one drop of the dirty water, seen many times bigger"""
    cv.ell(560, 540, 90, 110, (120, 150, 140, 235), INK, 6); cv.ell(534, 500, 18, 26, (255, 255, 255, 170), None); cv.text(560, 700, "one drop of the water", 34, stroke=5)
    k = ease(seg(u, .4, 1.4)); R = max(40, 250 * k)
    if k > .05: trace(cv, [(645, 500), (1240 - R * .98, 450)], 5); trace(cv, [(645, 590), (1240 - R * .9, 640)], 5); lens(cv, 1240, 520, R, t, (150, 186, 170, 240))
def ins_pool(cv, u, dur, t):
    """n04 'bacteria are too small to see. Clear water can still be full of them': the clear rock pool, and the same water seen much bigger"""
    k = ease(seg(u, .5, 1.5)); R = max(40, 270 * k); px, py = 520, 640
    if k > .05: trace(cv, [(px + 30, py - 30), (1300 - R * .9, 400)], 5); trace(cv, [(px + 40, py + 20), (1300 - R * .6, 640)], 5); lens(cv, 1300, 450, R, t, (160, 214, 226, 240))
    cv.ell(px, py, 46, 34, None, RED, 7)

# ------------------------------------------------------------------ light
def torch(cv, cx, cy, s=1.0):
    """the torch standing on its end, lens up, switched on"""
    cv.poly([(cx - 26 * s, cy), (cx - 26 * s, cy - 150 * s), (cx - 44 * s, cy - 190 * s), (cx - 44 * s, cy - 222 * s), (cx + 44 * s, cy - 222 * s), (cx + 44 * s, cy - 190 * s), (cx + 26 * s, cy - 150 * s), (cx + 26 * s, cy)], (210, 60, 52, 255), INK, 5)
    cv.ell(cx, cy - 222 * s, 44 * s, 11 * s, (255, 244, 170, 255), INK, 4); cv.rrect(cx - 10 * s, cy - 120 * s, cx + 10 * s, cy - 84 * s, 6 * s, (40, 44, 50, 255), None)
def glow(img, cx, cy, r, a=150, col=(255, 236, 150)):
    g = Image.new("L", (W // 4, H // 4), 0); ImageDraw.Draw(g).ellipse(((cx - r) / 4, (cy - r) / 4, (cx + r) / 4, (cy + r) / 4), fill=int(a)); g = g.filter(ImageFilter.GaussianBlur(r / 10)).resize((W, H)); lay = Image.new("RGBA", (W, H), col + (0,)); lay.putalpha(g); img.alpha_composite(lay)
def wbottle(cv, cx, cy, s=1.0, lit=False):
    """a clear plastic bottle of water"""
    w, h = 64 * s, 250 * s; body = [(cx - w, cy), (cx - w, cy - h * .7), (cx - w * .4, cy - h * .9), (cx - w * .4, cy - h), (cx + w * .4, cy - h), (cx + w * .4, cy - h * .9), (cx + w, cy - h * .7), (cx + w, cy)]
    cv.poly(body, (255, 246, 190, 200) if lit else (200, 230, 244, 150), (60, 110, 140, 255), 5); cv.d.polygon(cv.P([(cx - w + 6, cy - 4), (cx - w + 6, cy - h * .62), (cx + w - 6, cy - h * .62), (cx + w - 6, cy - 4)]), fill=(255, 240, 150, 150) if lit else (150, 200, 230, 130))
    cv.line([(cx - w + 6, cy - h * .62), (cx + w - 6, cy - h * .62)], (255, 255, 255, 220), 4); cv.rrect(cx - w * .44, cy - h - 22 * s, cx + w * .44, cy - h, 5, (60, 120, 190, 255), INK, 4); cv.line([(cx - w * .6, cy - h * .55), (cx - w * .6, cy - 20)], (255, 255, 255, 190), 7 * s)
def ins_light(cv, u, dur, t, img):
    """x08 'shine it through a clear plastic bottle of water. Transparent': two lit torches side by side. A metal tin goes over one: its light is
    gone. The clear bottle of water goes on the other: the light passes through and the bottle glows."""
    y = 800; xa, xb = 520, 1400; k = ease(seg(u, .5, 1.5)); k2 = ease(seg(u, 1.7, 2.7)); fl = .92 + .08 * math.sin(t * 7)
    la = 1 - ease(seg(k, .55, 1.0)); lit = k2 >= 1
    if la > .02: glow(img, xa, y - 250, 420, 170 * la)
    glow(img, xb, y - 330, 420 if not lit else 760, (170 if not lit else 225) * fl)
    torch(cv, xa, y); torch(cv, xb, y)
    def rays(x, cy, r0, r1, al, full):
        for q in (range(12) if full else range(-3, 4)):
            a = (q * math.pi / 6 + .2) if full else (-1.57 + q * .3); rr = r1 + 36 * math.sin(t * 3 + q); cv.line([(x + r0 * math.cos(a), cy + r0 * 1.1 * math.sin(a)), (x + rr * math.cos(a), cy + rr * 1.1 * math.sin(a))], (255, 240, 160, int(235 * al)), 9)
    if la > .02: rays(xa, y - 240, 70, 300, la, False)
    ty = 240 + (y - 250 - 240) * k; cv.poly([(xa - 110, ty), (xa + 110, ty), (xa + 110, ty + 250), (xa - 110, ty + 250)], (150, 160, 170, 255), INK, 6); cv.ell(xa, ty, 110, 22, (176, 186, 194, 255), INK, 6)
    for yy in (60, 120, 180): cv.line([(xa - 108, ty + yy), (xa + 108, ty + yy)], (110, 120, 130, 255), 4)
    cv.line([(xa - 80, ty + 24), (xa - 80, ty + 230)], (224, 230, 236, 255), 8)
    if not lit: rays(xb, y - 240, 70, 300, 1, False)
    by = 230 + (y - 222 - 230) * k2; wbottle(cv, xb, by, 1.25, lit)
    if lit: rays(xb, y - 400, 200, 330, 1, True)
    cv.line([(960, 220), (960, 820)], (255, 255, 255, 150), 5)
    if k >= 1: tag(cv, xa, 170, "METAL: opaque")
    if lit: tag(cv, xb, 170, "CLEAR PLASTIC: transparent")

def ins_tarp(cv, u, dur, t, geo):
    """n09 'spread the plastic sheet. It is waterproof. It will not soak it up': the rain stays on top of the sheet, runs down it and off its low
    edge into the bucket. geo = (top of the run, its low end, the bucket's mouth) on the frame."""
    (ax, ay), (bx, by), (kx, ky) = geo; r = random.Random(2)
    for i in range(14):
        f0 = r.random() * .8; per = r.uniform(1.6, 2.4); ph = (t / per + r.random()) % 1; f = f0 + (1 - f0) * ph ** 1.5; off = r.uniform(-70, 50) * (1 - f)
        x = ax + (bx - ax) * f; y = ay + (by - ay) * f + off; rr = 10 + 6 * r.random(); cv.ell(x, y, rr, rr * 1.1, (190, 226, 246, 240), (40, 90, 130, 255), 3); cv.ell(x - rr * .3, y - rr * .3, rr * .25, rr * .25, (255, 255, 255, 240), None)
    for k in range(4): ph = (t * 1.3 + k * .25) % 1; drop(cv, bx + (kx - bx) * ph, by + (ky - by) * ph * ph)
    ph = (t * 1.3) % 1; rr = 26 + 26 * ph; cv.ell(kx, ky, rr, rr * .3, None, (236, 248, 250, int(230 * (1 - ph))), 4)
    if u > 1.2: arrow(cv, (ax + 40, ay + 70), (bx - 30, by + 60), 8)

def ins_recap(cv, u, dur, t, B, cues):
    """e01 the four wrong rules, one picture each, lit as it is said"""
    cells = [(480, 280), (1440, 280), (480, 640), (1440, 640)]; words = ["Shiny isn't strong.", "Heavy isn't sinking.", "Thick isn't waterproof.", "Clear isn't clean."]
    for i, (cx, cy) in enumerate(cells):
        on = u >= cues[i]; cv.rrect(cx - 440, cy - 165, cx + 440, cy + 165, 30, (12, 22, 36, 205 if on else 235), (255, 214, 80, 255) if on else (90, 100, 116, 255), 6)
        if not on: continue
        if i == 0:
            class S_:
                def __call__(self, p): return ((cx - 390 + p[0] * 1.5) * SS, (cy + 110 + p[1] * 1.5) * SS)
            S = S_(); S.k = 1.5 * SS; S.lw = 5
            for j in (0, 1): B._bottle(cv.d, S, 20 + j * 48, 0)
            B._bottle(cv.d, S, 116, 0, 0.0, cut=20)
            for n_, (sx, sy, a) in enumerate(((150, -6, .3), (176, 4, 1.4), (198, -10, 2.2), (222, 2, .9))):
                q = [(cx - 390 + (sx + 16 * math.cos(a + m * 2.1)) * 1.5, cy + 110 + (sy + 9 * math.sin(a + m * 2.1)) * 1.5) for m in range(3)]; cv.poly(q, (206, 240, 228, 225), (34, 78, 72, 255), 3)
            if math.sin(t * 4) > .5: cv.line([(cx - 160, cy + 70), (cx - 130, cy + 70)], WHITE, 4); cv.line([(cx - 145, cy + 55), (cx - 145, cy + 85)], WHITE, 4)
        if i == 1:
            y = cy - 30 + 5 * math.sin(t * 2); cv.poly([(cx - 380, y - 26), (cx - 130, y - 26), (cx - 130, y + 26), (cx - 380, y + 26)], (140, 96, 58, 255), INK, 5); cv.line([(cx - 420, y + 14 + 0), (cx - 90, y + 14)], (236, 248, 250, 235), 5)
            ky = cy + 96; cv.ell(cx - 270, ky, 12, 12, (214, 180, 70, 255), INK, 4); cv.line([(cx - 258, ky), (cx - 216, ky)], INK, 11); cv.line([(cx - 258, ky), (cx - 218, ky)], (214, 180, 70, 255), 6)
        if i == 2:
            weave(cv, cx - 390, cy - 50, cx - 150, cy + 125, (196, 84, 80, 255), (150, 56, 56, 255)); g = .75 + .25 * math.sin(t * 2); cv.ell(cx - 270, cy + 40, 80 * g, 46 * g, (118, 36, 44, 180), None); drops(cv, cx - 360, cx - 180, cy - 150, cy - 40, t, 4, 4)
        if i == 3: lens(cv, cx - 290, cy - 15, 100, t, (160, 214, 226, 240))
        cv.text(cx + 150, cy, words[i], 42, (255, 230, 90, 255), stroke=5)


# ------------------------------------------------------------------ the crate of drinking water (teacher, 2 Jan 2027: "before this, show the water
# drop and sank to the bottom of the ocean"). ONE drawing of the crate is used on the deck (build3.dress_fx, from the first deck shot), in the shot
# where it goes over the side and in the shot under water, so it is the same thing every time. Physics: it falls, it splashes, the heavy metal
# cover it is tied to takes it down at a steady speed (water slows it), bubbles rise, it settles on the sand and stays there.
class Map(Cv):
    """the same pen in another coordinate system: f maps a point, k scales a line width (used to draw the crate into the deck set)"""
    def __init__(s, d, f, k): s.d, s.f, s.k = d, f, k
    def P(s, pts): return [s.f(p) for p in pts]
    def line(s, pts, fill, w): s.d.line(s.P(pts), fill=fill, width=max(1, int(round(w * s.k))), joint="curve")
class Lay(Cv):
    """a clear layer the size of the canvas (for a thing that is cut at the water line)"""
    def __init__(s): s.im = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0)); s.d = ImageDraw.Draw(s.im, "RGBA")
def circ(cx, cy, r, n=20): return [(cx + r * math.cos(6.2832 * k / n), cy + r * math.sin(6.2832 * k / n)) for k in range(n)]
CRATE_C, CRATE_D, BOT_C, CAP_C = (226, 120, 52, 255), (176, 84, 36, 255), (190, 226, 244, 235), (44, 112, 206, 255)
def crate(cv, cx, cy, s=1.0, a=0.0, cover=False):
    """an open plastic crate with four big bottles of drinking water (clear, blue caps); (cx, cy) = the middle of its foot. cover = it stands
    on the metal hatch cover, tied down with rope"""
    T = lambda pts: rot([(cx + x * s, cy + y * s) for x, y in pts], (cx, cy), a); lw = 4.5 * s
    if cover:
        cv.poly(T([(-165, 0), (165, 0), (165, 24), (-165, 24)]), (150, 160, 170, 255), INK, lw); cv.line(T([(-140, 8), (40, 8)]), (214, 222, 228, 255), 4 * s)
        for f in (-148, 148): cv.poly(T(circ(f, 12, 5, 10)), (96, 104, 114, 255), INK, 2 * s)
    for i in range(4):                                                   # the bottles stand in the crate: bodies, shoulders, necks, caps
        bx = -69 + i * 46; b = [(bx - 18, -6), (bx - 18, -98), (bx - 8, -116), (bx - 8, -128), (bx + 8, -128), (bx + 8, -116), (bx + 18, -98), (bx + 18, -6)]
        cv.poly(T(b), BOT_C, INK, lw * .8); cv.line(T([(bx - 11, -30), (bx - 11, -92)]), (255, 255, 255, 220), 4 * s)
        cv.poly(T([(bx - 10, -128), (bx - 10, -142), (bx + 10, -142), (bx + 10, -128)]), CAP_C, INK, lw * .8)
    cv.poly(T([(-100, 0), (-100, -76), (100, -76), (100, 0)]), CRATE_C, INK, lw)                                     # the crate's front wall
    cv.poly(T([(-106, -76), (-106, -88), (106, -88), (106, -76)]), CRATE_D, INK, lw)                                 # its rim
    for x0 in (-84, 40): cv.poly(T([(x0, -58), (x0 + 44, -58), (x0 + 44, -42), (x0, -42)]), (120, 56, 28, 255), INK, lw * .6)   # the hand slots
    cv.poly(T(circ(0, -36, 24, 24)), (255, 255, 255, 255), INK, lw * .7)                                              # the label: a drop of water
    cv.poly(T([(0, -56), (11, -34), (8, -24), (0, -20), (-8, -24), (-11, -34)]), (52, 140, 222, 255), None)
    if cover:
        for f in (-62, 62): rope(cv, dense(T([(f, 2), (f, -88), (f * .45, -150), (0, -160)]), 5 * s), 9 * s, cap=False)
        cv.poly(T(circ(0, -160, 10, 14)), ROPE_L, ROPE_D, 3 * s)
_SINK = {}
def ins_sink_top(cv, u, dur, t):
    """no line: the hatch cover with the water crate tied on it drops into the sea by the boat, a crown of spray goes up and falls back, and it
    goes under (metal sinks and takes the crate with it). The sea is the painted sea; the thing is cut at the water line as it goes down."""
    ti = .50; cx = 960; yw = 660; s = 2.3
    y = -230 + 700 * u + 2200 * u * u if u < ti else yw + 40 + 330 * (u - ti) - 70 * (1 - math.exp(-(u - ti) * 4))
    a = .10 - .05 * u if u < ti else .10 * math.exp(-(u - ti) * 3) * math.cos((u - ti) * 9)
    lay = Lay(); crate(lay, cx, y, s, a, cover=True)
    if u >= ti:                                                            # under the water line nothing is seen (a wavy cut)
        m = Image.new("L", lay.im.size, 0); top = [(x, yw + 7 * math.sin(x / 60 + t * 5) + 4 * math.sin(x / 23 - t * 7)) for x in range(0, W + 1, 12)]
        ImageDraw.Draw(m).polygon(lay.P(top + [(W, H), (0, H)]), fill=255); lay.im.paste((0, 0, 0, 0), (0, 0), m)
    cv.im.paste(lay.im, (0, 0), lay.im)
    if u >= ti:
        v = u - ti; r = random.Random(3)
        for k in range(3):                                                 # rings run out from where it went in
            q = v - k * .22
            if q > 0: al = int(230 * max(0, 1 - q / 1.3)); rx = 260 + 520 * q; cv.d.ellipse(((cx - rx) * SS, (yw - rx * .26) * SS, (cx + rx) * SS, (yw + rx * .26) * SS), outline=(240, 250, 252, al), width=int((9 - 3 * min(1, q)) * SS))
        f = max(0, 1 - v / .9)                                             # the foam where it broke the water
        if f > 0: cv.d.ellipse(((cx - 400 * (1.2 - f * .3)) * SS, (yw - 60 * f) * SS, (cx + 400 * (1.2 - f * .3)) * SS, (yw + 56) * SS), fill=(240, 250, 252, int(215 * f)))
        for k in range(38):                                                # the crown of spray: thrown up and out, pulled back down by gravity
            vx = r.uniform(-1, 1) * 700; vy = -r.uniform(600, 1400); x = cx + r.uniform(-240, 240) + vx * v; yy = yw - 10 + vy * v + 1500 * v * v; sz = r.uniform(1.1, 2.3)
            if yy < yw + 6: ang = math.atan2(vy + 3000 * v, vx); cv.poly(rot([(x - 15 * sz, yy), (x, yy - 8 * sz), (x + 12 * sz, yy), (x, yy + 8 * sz)], (x, yy), ang), (236, 248, 252, 245), (60, 110, 140, 255), 2.5)
        if v > .55: bubbles(cv, cx, yw + 4, yw - 26, t, 9, 4)
def ins_sink_deep(cv, u, dur, t):
    """no line: under the water. Blue light from above, the crate on its cover comes down (bubbles run up from it), touches the sand, a puff of
    sand rises, it settles a little tilted and lies still; only the bubbles, the weed and the light keep moving."""
    if "bg" not in _SINK:
        g = Image.new("RGB", (1, 256)); g.putdata([(int(96 - 78 * (k / 255) ** .8), int(176 - 118 * (k / 255) ** .8), int(206 - 112 * (k / 255) ** .8)) for k in range(256)]); _SINK["bg"] = g.resize((W * SS, H * SS), Image.BILINEAR)
    cv.im.paste(_SINK["bg"]); d = cv.d; r = random.Random(11)
    top = [(x, 34 + 14 * math.sin(x / 110 + t * 1.3) + 8 * math.sin(x / 47 - t * 2.1)) for x in range(0, W + 1, 24)]                    # the surface, from below
    d.polygon(cv.P([(0, 0)] + top + [(W, 0)]), fill=(206, 236, 240, 255)); cv.line(top, (244, 252, 252, 255), 5)
    for k in range(6):                                                    # shafts of light
        x = 140 + k * 330 + 40 * math.sin(t * .5 + k); wd = 90 + 30 * math.sin(t * .8 + k * 2); al = int(26 + 14 * math.sin(t * 1.1 + k * 1.7))
        d.polygon(cv.P([(x, 30), (x + wd, 30), (x + wd - 260, 900), (x - 330, 900)]), fill=(220, 244, 240, al))
    bed = [(x, 905 + 16 * math.sin(x / 210 + 1) + 7 * math.sin(x / 61)) for x in range(0, W + 1, 24)]
    for (rx_, ry_, rw, rh) in ((250, 905, 150, 80), (1650, 915, 200, 110), (1330, 925, 90, 46)):                                       # rocks
        cv.poly([(rx_ - rw, ry_ + 20), (rx_ - rw * .8, ry_ - rh * .6), (rx_ - rw * .2, ry_ - rh), (rx_ + rw * .5, ry_ - rh * .8), (rx_ + rw, ry_ + 20)], (56, 84, 98, 255), INK, 5)
    for k, (wx, wh) in enumerate(((150, 250), (420, 170), (1560, 230), (1800, 190))):                                                  # weed, swaying
        pts = [(wx + (24 * math.sin(t * 1.3 + k * 1.9 + q * .5) + 10 * math.sin(t * 2.3 + q)) * (q / 8) ** 1.3, 925 - wh * q / 8) for q in range(9)]
        cv.line(pts, INK, 19); cv.line(pts, (38, 128, 104, 255), 11)
    d.polygon(cv.P(bed + [(W, H), (0, H)]), fill=(150, 166, 140, 255)); cv.line(bed, INK, 5)
    for k in range(14): x = r.uniform(40, W - 40); yy = r.uniform(940, 1060); cv.line([(x - 16, yy), (x + 16, yy)], (116, 134, 116, 255), 4)          # ripples in the sand
    tl = 2.9; x_ = min(1, u / tl); yl = 918; y = -60 + (yl + 60) * (1 - (1 - x_) ** 1.35) if x_ < 1 else yl
    a = .17 * math.sin(u * 2.4) * (1 - x_) if x_ < 1 else -.045 * (1 - math.exp(-(u - tl) * 5)); cx = 960 + 46 * math.sin(u * 1.5 + .6) * (1 - x_)
    def ypos(q): xq = min(1, q / tl); return -60 + (yl + 60) * (1 - (1 - xq) ** 1.35)
    d.ellipse(((cx - 340) * SS, (yl + 6) * SS, (cx + 340) * SS, (yl + 36) * SS), fill=(20, 40, 50, int(90 * x_ ** 3)))                     # its shadow on the sand grows as it nears
    crate(cv, cx, y - 48, 2.0, a, cover=True)
    d.rectangle((0, 0, W * SS, H * SS), fill=(24, 84, 120, 44))                                                                         # everything is seen through the water
    if u > tl:                                                            # the puff of sand where it lands
        v = u - tl
        for k in range(9):
            ph = r.uniform(0, 3.14); sp = r.uniform(60, 190); xx = cx + (r.uniform(-320, 320)) + math.cos(ph) * sp * (1 - math.exp(-v * 2)) * (1 if k % 2 else -1); yy = yl + 22 - r.uniform(20, 110) * (1 - math.exp(-v * 2.2)); rr = r.uniform(28, 60) * (1 + v * .9); al = int(170 * max(0, 1 - v / 1.4))
            if al > 0: d.ellipse(((xx - rr) * SS, (yy - rr * .6) * SS, (xx + rr) * SS, (yy + rr * .6) * SS), fill=(176, 184, 150, al))
    for k in range(70):                                                   # specks drifting in the water
        x = (r.uniform(0, W) + 14 * math.sin(t * .7 + k)) % W; yy = (r.uniform(60, 900) - t * r.uniform(6, 18)) % 840 + 60; rr = r.uniform(1.5, 3.5); d.ellipse(((x - rr) * SS, (yy - rr) * SS, (x + rr) * SS, (yy + rr) * SS), fill=(220, 240, 240, 110))
    k = 0; b = .03
    while b < u:                                                          # bubbles are let go all the way down (and a few after it has landed); each one rises
        rk = random.Random(100 + k); bx = 960 + 46 * math.sin(b * 1.5 + .6) * (1 - min(1, b / tl)) + rk.uniform(-170, 170); by = ypos(b) - rk.uniform(230, 340) - (250 + rk.uniform(-40, 60)) * (u - b); rr = rk.uniform(6, 15) * (1 + .25 * (u - b))
        if by > 46: bx += 10 * math.sin(t * 4 + k); cv.ell(bx, by, rr, rr, (255, 255, 255, 50), (236, 250, 252, 235), 3); d.ellipse(((bx - rr * .5) * SS, (by - rr * .55) * SS, (bx - rr * .1) * SS, (by - rr * .15) * SS), fill=(255, 255, 255, 220))
        b += .075 if b < tl else .34; k += 1

def draw(name, img, u, dur, t, B, o, pl, sh):
    cv = Cv(img)
    if name == "island": pass      # the painted island itself is the picture (rain and sea motion come from the set)
    elif name == "knot": ins_knot(cv, u, dur, t)
    elif name == "pull": ins_pull(cv, u, dur, t)
    elif name == "knot_bottles":
        a08 = [x for x in pl["lines"] if x["id"] == "a08"][0]; ins_knot_bottles(cv, u, dur, t, B, a08["a"] - sh["a"] - .35, o.get("frame", (560, 640, 2.6)))
    elif name == "sink_top": ins_sink_top(cv, u, dur, t)
    elif name == "sink_deep": ins_sink_deep(cv, u, dur, t)
    elif name == "woodmetal": ins_woodmetal(cv, u, dur, t)
    elif name == "four": ins_four(cv, u, dur, t)
    elif name == "crack": ins_crack(cv, u, dur, t)
    elif name == "floaters": ins_floaters(cv, u, dur, t)
    elif name == "soak": ins_soak(cv, u, dur, t)
    elif name == "absorb": ins_absorb(cv, u, dur, t)
    elif name == "bacteria": ins_bacteria(cv, u, dur, t)
    elif name == "compare_wp": ins_compare_wp(cv, u, dur, t)
    elif name == "light": ins_light(cv, u, dur, t, img)
    elif name == "pool": ins_pool(cv, u, dur, t)
    elif name == "tarp": ins_tarp(cv, u, dur, t, o["geo"])
    elif name == "recap":
        e01 = [x for x in pl["lines"] if x["id"] == "e01"][0]; ins_recap(cv, u, dur, t, B, [e01["a"] + e01["words"][min(len(e01["words"]) - 1, k)]["a"] - sh["a"] - .15 for k in (0, 3, 6, 9)])
    else: raise SystemExit("no insert " + name)
    cv.onto(img)
NAMES = {"sink_top": "the water crate on the metal cover drops into the sea", "sink_deep": "under water: it sinks to the sea floor", "island": "the island across the sea", "knot": "rope: an overhand knot forms and pulls tight", "pull": "rope pulled from both ends", "knot_bottles": "rope round bottles, smash",
         "woodmetal": "wood floats, metal sinks", "four": "plank, closed jug, metal cover, cracked jug", "crack": "cracked jug fills and sinks", "floaters": "jugs, cooler and plank afloat",
         "soak": "thick fabric soaks up rain", "absorb": "towel from the side: water passes through", "bacteria": "a drop of water, bacteria seen bigger", "compare_wp": "fabric and plastic under rain",
         "light": "metal tin and clear bottle over a torch", "pool": "rock pool water, bacteria seen bigger", "tarp": "rain runs off the plastic sheet into the bucket", "recap": "the four wrong rules"}
