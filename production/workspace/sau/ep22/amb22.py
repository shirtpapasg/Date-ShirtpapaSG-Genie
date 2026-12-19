"""ep22/amb22.py: EP22 v2's sound for the micro-journey (SCRIPT_v2_socratic.md "Look and sound"), made from the timeline (as ep21m/amb21m.py).
  python ep22/amb22.py lib           makes the kit sounds the episode names but the shared library (sau/sfx) lacks: sau/sfx/<name>.wav
                                     (sea_wash, ep09_tick, ep03_stamp, ep03_slide, ep08_hop, ep03_clank, ep03_clink, ep09_zip; never overwrites)
  python ep22/amb22.py mix ep22      adds the journey's STEREO layer to ep22/ep22_sfx.wav (made by build_tl22.py; it becomes stereo, 48 kHz):
    deep space: a low hum that swells and a soft shimmer of far-off tinkles (no music); whooshes on every camera move; a deep rumble as
    Phaethon looms; a crumble as a crumb breaks off; the orbit map: a sweep round as Earth laps the Sun; the dive: the hum rising as Earth
    grows, a zip as the grain crosses Singapore in 1.4 s; the hit: a slowed boom (slow motion), then the roar and hiss of squashed air
    rising with the glow (mw22.js's own `hot` curve), crackle; the pump: a pssh on every push; the burn: roar, crackle and the fizz of hot
    gas, fading to quiet; far away: the streak is silent (rule 9), only the soft space hum. A sparkle chime on each "aha" line.
    The beds duck 6 dB under the voices. Idempotent: the word sounds are kept as <V>_sfx_base.wav and the layer is always mixed onto them.
  Run from workspace/sau with the heart-tts venv python (numpy, soundfile). build.sh runs both."""
import sys, os, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(HERE); SR = 48000
rng = np.random.default_rng(22)

def noise(n, color="white"):
    x = rng.standard_normal(n)
    if color == "white": return x
    X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); f[0] = f[1]
    X = X / (np.sqrt(f) if color == "pink" else f); y = np.fft.irfft(X, n); return y / (np.std(y) + 1e-9)
def band(x, lo=None, hi=None, sr=SR):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / sr); m = np.ones_like(f)
    if lo: m *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4)
    if hi: m *= 1 / (1 + (f / hi) ** 4)
    y = np.fft.irfft(X * m, len(x)); return y / (np.std(y) + 1e-9)
def tt(n): return np.arange(n) / SR
def lfo(n, rate, seed, depth=1.0):   # a smooth random wobble 0..1
    t = tt(n); r = np.random.default_rng(seed); v = np.zeros(n)
    for k in range(4): v += np.sin(2 * np.pi * rate * (0.6 + r.random() * 0.9) * (k + 1) ** .7 * t + r.random() * 6.28) / (k + 1)
    v = (v - v.min()) / (np.ptp(v) + 1e-9); return 1 - depth + depth * v
def fade(n, a, b):
    e = np.ones(n); ia, ib = int(a * SR), int(b * SR)
    if ia: e[:ia] = np.linspace(0, 1, ia) ** 2
    if ib: e[n - ib:] = np.linspace(1, 0, ib) ** 2
    return e
def db(x, d): return x * 10 ** (d / 20)
def pan(x, p):   # p -1 left .. +1 right (constant power); p may be an array
    a = (np.asarray(p) + 1) * np.pi / 4; return np.stack([x * np.cos(a), x * np.sin(a)], 1)
def st(xl, xr): return np.stack([xl, xr], 1)
def echo(x, d=.19, fb=.45, n=6):
    y = x.copy()
    for k in range(1, n + 1):
        s = int(d * k * SR)
        if s < len(x): y[s:] += x[:len(x) - s] * fb ** k
    return y

# ---------------- one-shots ----------------
def whoosh(d=.9, up=True):
    n = int(d * SR); t = tt(n); x = noise(n, "pink"); f = np.fft.rfftfreq(n, 1 / SR)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5
    lo = band(x, 300, 900); hi = band(x, 1200, 4000); k = t / d if up else 1 - t / d
    y = (lo * (1 - k) + hi * k) * env; return pan(y * .55, np.linspace(-.8, .8, n))
def plink(f0=1250, d=.45, slow=False):
    n = int(d * SR); t = tt(n); f = f0 * (1 - .35 * np.clip(t / .12, 0, 1)); ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) * np.exp(-t * (7 if slow else 14)) * .5 + np.sin(2 * ph) * np.exp(-t * 25) * .12
    b = np.sin(2 * np.pi * np.cumsum(400 + 900 * t / d) / SR) * np.exp(-t * 30) * .15; return pan(y + b, rng.uniform(-.4, .4))
def splat():
    n = int(1.6 * SR); t = tt(n); thump = np.sin(2 * np.pi * (95 - 40 * np.clip(t / .25, 0, 1)) * t) * np.exp(-t * 9) * .9
    burst = band(noise(n), 400, 5000) * np.exp(-t * 7) * .55; low = band(noise(n, "brown"), 30, 220) * np.exp(-t * 4) * .6
    y = thump + burst + low; y = st(y + band(noise(n), 2000, 9000) * np.exp(-t * 3) * .08, y + band(noise(n), 2000, 9000) * np.exp(-t * 3) * .08); return y
def aha():
    n = int(1.4 * SR); t = tt(n); y = np.zeros(n)
    for i, f in enumerate([1568, 1976, 2349, 3136]):
        s = int(i * .06 * SR); tt2 = t[:n - s]; y[s:] += (np.sin(2 * np.pi * f * tt2) + .3 * np.sin(2 * np.pi * f * 2.01 * tt2)) * np.exp(-tt2 * 4.5) * .16
    sh = band(noise(n), 6000, 12000) * np.exp(-t * 5) * .05; return st(y + sh, np.roll(y, int(.012 * SR)) + sh)
def fizz(d):
    n = int(d * SR); x = band(noise(n), 5000, 11000) * .06; c = np.zeros(n); idx = rng.integers(0, n, int(d * 90)); c[idx] = rng.uniform(.2, .6, len(idx))
    c = band(c, 3000, 10000) * .05; return st(x + c, np.roll(x, 777) + np.roll(c, 333))


# ---------------- the beds (each returns stereo of n samples) ----------------
def spacehum(n, k=1.0, rise=0.0):
    t = tt(n); f = 42 * (1 + rise * t / max(t[-1], 1e-6) * .6)
    ph = 2 * np.pi * np.cumsum(f) / SR; y = .5 * np.sin(ph) + .28 * np.sin(1.503 * ph + .5 * np.sin(2 * np.pi * .07 * t)) + .16 * np.sin(2.01 * ph)
    y = y * lfo(n, .06, 31, .5) + band(noise(n, "brown"), 25, 160) * .35 * lfo(n, .09, 32, .6)
    return st(y, np.roll(y, int(.021 * SR))) * k
def shimmer(n, k=1.0, dens=1.3):
    L = np.zeros(n); R = np.zeros(n); t0 = rng.uniform(.1, .6)
    while t0 < n / SR - .2:
        f = rng.choice([1760, 2093, 2349, 2637, 3136, 3520]) * rng.uniform(.995, 1.005); d = rng.uniform(1.2, 2.2); m = min(int(d * SR), n - int(t0 * SR)); s = int(t0 * SR); u = tt(m)
        y = (np.sin(2 * np.pi * f * u) + .25 * np.sin(2 * np.pi * f * 2.76 * u)) * np.exp(-u * rng.uniform(2.5, 4)) * (1 - np.exp(-u * 300)) * rng.uniform(.06, .14)
        p = rng.uniform(-.9, .9); L[s:s + m] += y * np.cos((p + 1) * np.pi / 4); R[s:s + m] += y * np.sin((p + 1) * np.pi / 4); t0 += rng.exponential(1 / dens)
    air = band(noise(n, "pink"), 4000, 11000) * .02
    return st(L + air, R + np.roll(air, 999)) * k
def roar(n, k=1.0, env=None):
    e = np.ones(n) if env is None else env
    a = band(noise(n, "pink"), 150, 2600) * .55; b = band(noise(n, "pink"), 150, 2600) * .55; lo = band(noise(n, "brown"), 28, 180) * .7
    h = band(noise(n), 2500, 9000) * .18 * lfo(n, .4, 41, .4)
    return st((a + lo + h) * e, (b + lo + np.roll(h, 777)) * e) * k
def crackle(n, k=1.0, dens=70, env=None):
    c = np.zeros(n); idx = rng.integers(0, n, int(n / SR * dens)); c[idx] = rng.uniform(.3, 1, len(idx)) * rng.choice([-1, 1], len(idx))
    c = band(c, 900, 7000) * .4; e = np.ones(n) if env is None else env; return st(c * e, np.roll(c, 1234) * e) * k
def fizz(n, k=1.0):
    x = band(noise(n), 5000, 11000) * .09; c = np.zeros(n); idx = rng.integers(0, n, int(n / SR * 120)); c[idx] = rng.uniform(.2, .6, len(idx))
    c = band(c, 3000, 10000) * .08; return st(x + c, np.roll(x, 777) + np.roll(c, 333)) * k

# ---------------- one-shots ----------------
def boom(d=3.2):   # the hit, slowed: a deep thump that falls, a long swell of noise
    n = int(d * SR); t = tt(n); f = 70 - 38 * np.clip(t / .9, 0, 1); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6) * .9
    sw = band(noise(n, "pink"), 120, 1800) * (np.clip(t / .35, 0, 1) * np.exp(-t * 1.1)) * .55; y = y + sw
    return st(y, np.roll(y, int(.017 * SR)))
def rumble(d=2.2):
    n = int(d * SR); y = band(noise(n, "brown"), 25, 140) * np.sin(np.pi * tt(n) / d) ** 2; return st(y, np.roll(y, 555)) * .8
def crumble():
    n = int(.9 * SR); t = tt(n); y = np.sin(2 * np.pi * 85 * t) * np.exp(-t * 14) * .6; c = np.zeros(n)
    for i in range(14): s = int(rng.uniform(0, .45) * SR); m = int(.03 * SR); c[s:s + m] += band(noise(m), 800, 5000)[:m] * np.exp(-tt(m) * 90) * rng.uniform(.3, .9)
    y = y + c; return pan(y, .5)
def sweep(d=3.0):   # Earth's lap round the Sun: a soft whoosh that circles left -> right -> left
    n = int(d * SR); t = tt(n); x = band(noise(n, "pink"), 400, 3000) * np.sin(np.pi * t / d) ** 1.5 * .5; return pan(x, np.sin(2 * np.pi * t / d) * .9)
def zip_(d=1.4):
    n = int(d * SR); t = tt(n); f = 600 + 2400 * t / d; y = np.sin(2 * np.pi * np.cumsum(f) / SR) * .15 + band(noise(n), 1500, 7000) * .35
    y = y * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .6; return pan(y, np.linspace(-.9, .9, n))
def pssh(d=.42):
    n = int(d * SR); t = tt(n); y = band(noise(n), 900, 6000) * np.sin(np.pi * t / d) ** 2 * .5 + np.sin(2 * np.pi * 180 * t) * np.exp(-t * 30) * .2; return pan(y, .55)
def ding2(f=1320):
    n = int(1.0 * SR); t = tt(n); y = (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2.4 * t)) * np.exp(-t * 5) * .35; return pan(y, .4)

def place(out, x, t0, gain_db=0.0):
    s = int(round(t0 * SR));
    if s >= len(out): return
    if x.ndim == 1: x = st(x, x)
    a = max(0, s); b = min(len(out), s + len(x)); out[a:b] += db(x[a - s:b - s], gain_db)
def bed(out, a, b, fn, gain_db, fi=.8, fo=.8, **kw):
    if b <= a: return
    n = int((b - a) * SR); x = fn(n, **kw) * fade(n, min(fi, (b - a) / 2), min(fo, (b - a) / 2))[:, None]; place(out, x, a, gain_db)


def lib():
    """the kit sounds this episode names that the shared library lacks (mono, 44.1 kHz, as sfx_lib.py's); never overwrites a file"""
    global SR
    keep = SR; SR = 44100; D = os.path.join(SAU, "sfx"); os.makedirs(D, exist_ok=True)
    def w(name, y):
        f = os.path.join(D, name + ".wav")
        if not os.path.exists(f): y = np.asarray(y); y = y.mean(1) if y.ndim == 2 else y; sf.write(f, (y / (np.max(np.abs(y)) + 1e-9) * .7).astype(np.float32), SR); print("made", name)
    def sea1(n):
        t = tt(n); sw = .55 + .45 * np.sin(2 * np.pi * t / 5.6) ** 2; return (band(noise(n, "brown"), 60, 700) * .7 + band(noise(n), 700, 3500) * .25 * sw) * sw
    n = int(5 * SR); w("sea_wash", sea1(n) * fade(n, .8, 1.2))
    n = int(.08 * SR); t = tt(n); w("ep09_tick", np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 90))
    n = int(.5 * SR); t = tt(n); w("ep03_slide", band(noise(n), 600, 3000) * np.sin(np.pi * t / .5) ** 2 * (0.5 + t))
    n = int(.4 * SR); t = tt(n); w("ep03_stamp", np.sin(2 * np.pi * 140 * t) * np.exp(-t * 18) + band(noise(n), 300, 2500) * np.exp(-t * 30) * .5)
    n = int(.5 * SR); t = tt(n); w("ep08_hop", np.sin(2 * np.pi * np.cumsum(220 + 700 * np.clip(t / .18, 0, 1)) / SR) * np.exp(-t * 8))
    n = int(.9 * SR); t = tt(n); w("ep03_clank", sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * a for f, d, a in [(523, 6, .5), (1393, 9, .35), (2161, 12, .25), (3307, 16, .15)]) + band(noise(n), 1000, 6000) * np.exp(-t * 60) * .4)
    n = int(.7 * SR); t = tt(n); w("ep03_clink", sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * a for f, d, a in [(2637, 9, .5), (3951, 12, .3), (5274, 16, .2)]))
    n = int(.5 * SR); t = tt(n); w("ep09_zip", band(noise(n), 1500, 7000) * np.sin(np.pi * t / .5) * (0.3 + t * 2) + np.sin(2 * np.pi * np.cumsum(700 + 2600 * t / .5) / SR) * .2)
    SR = keep; print("sound library: done")

def mix(V):
    tl = json.load(open(os.path.join(HERE, f"{V}_tl.json"))); END = tl["END"]; N = int(END * SR) + SR; out = np.zeros((N, 2))
    SC = {s["scene"]: s for s in tl["scenes"]}; SG = {s["id"]: s for s in tl["segs"]}; C = tl["cues"]
    al = lambda i: i if i in SG or i + "s" not in SG else i + "s"   # 17 Dec: a Short's own cut of a line ("j7as" for "j7a")
    def cue(i, w, f=.5):
        i = al(i)
        if i in C and w in C[i]: return C[i][w]
        s = SG.get(i); return s["t0"] + (s["t1"] - s["t0"]) * f if s and not V.startswith("short") else None
    T0 = lambda i: SG[al(i)]["t0"] if al(i) in SG else None
    T1 = lambda i: SG[al(i)]["t1"] if al(i) in SG else None
    if "mwTrail" not in SC: print("no micro-journey in", V); return
    # 17 Dec: a Short (Short 1) has only some of the journey's scenes and lines: each part plays only if its scene and words are there
    tr, orb, app, ent, brn, stk = (SC.get(k) for k in ("mwTrail", "mwOrbit", "mwApproach", "mwEntry", "mwBurn", "mwStreak"))
    gro = SC.get("povGrow", {"t0": (stk or ent or tr)["t1"] + (1.3 if "povGrow" in SC or not V.startswith("short") else 0)})
    R = lambda t, a, b: np.clip((t - a) / (b - a), 0, 1)
    _place = globals()["place"]
    def place(o, x, t, g):
        if t is not None: _place(o, x, t, g)
    # ---- deep space (j1): the hum and the shimmer all the way to the air; a whoosh as we turn to the rock; a rumble as it looms; a crumble
    bed(out, tr["t0"] - .8, (app or ent or tr)["t0" if app or ent else "t1"] + .6, spacehum, -21, 1.5, 1.0)
    bed(out, tr["t0"] - .4, (ent or tr)["t0" if ent else "t1"] + .2, shimmer, -17, 1.5, .8)
    sub = lambda a, d: a - d if a is not None else None
    tLook, tGi, tBr = cue("j1d", "look", .62), cue("j1d", "giant", .7), cue("j1f", "broke", .5)
    place(out, whoosh(1.3), sub(tLook, .5), -8); place(out, rumble(2.4), sub(tGi, .3), -12); place(out, crumble(), sub(tBr, .1), -9)
    # ---- the orbit map (j2-j4): a long whoosh out; Earth's lap; a ping where the paths meet; a whoosh back in as Earth comes
    if orb:
        place(out, whoosh(2.2, False), orb["t0"] - .3, -6); place(out, sweep(3.0), cue("j3b", "goes", .4), -10)
        place(out, ding2(1568), cue("j3a", "meet", .8), -12); place(out, whoosh(1.6), T0("j4") + .3, -6)
    # ---- the approach (j5): the hum rises as Earth grows; the zip across Singapore (1.4 s) and its ding; the air
    if app:
        bed(out, app["t0"] - .3, ent["t0"] + .6, lambda n: spacehum(n, 1, rise=1), -19, .5, .5)
        tTwo = cue("j5b", "two", .25) - .1; place(out, zip_(1.4), tTwo, -12); place(out, ding2(1760), tTwo + 1.4, -14)
    # ---- the entry (j6, j7): a whoosh, the slowed boom of the hit, then the roar of squashed air rising with the glow (mw22.js's `hot`)
    t0 = ent["t0"]; tHit = t0 + .9; tWh, tFr = cue("j7a", "hot", .3), cue("j7b", "front", .6); tSqg, tHe, tGl = cue("j7e", "squashing", .3), cue("j7e", "heats", .6), cue("j7e", "glows", .9)
    if tFr is None: tFr = tWh + 2.5   # as mw22.js
    place(out, whoosh(1.2), tHit - 1.0, -5); place(out, boom(3.4), tHit, -3)
    a, b = tHit - .2, (brn["t0"] if brn else ent["t1"]) + .3; n = int((b - a) * SR); tg = a + tt(n)
    hot = np.clip(.25 * R(tg, tHit, tHit + 2.2) + .3 * R(tg, tWh - .5, tFr) + .2 * R(tg, tSqg - .3, tHe) + .25 * R(tg, tGl - .4, tGl + 1.6), 0, 1)
    env = (.25 + .75 * hot) * fade(n, .4, .3); place(out, roar(n, 1, env), a, -17); place(out, crackle(n, 1, 50, hot * fade(n, .4, .3)), a, -21)
    # the pump inset: a pssh on every push (the handle goes down every 1/1.2 s from "pump")
    tPu = cue("j7c", "pump", .4); tEnd = T1("j7d") + .9; k = 0
    while tPu + k / 1.2 < tEnd: place(out, pssh(), tPu + k / 1.2, -15); k += 1
    # ---- the burn (j8, j9): roar, crackle and the fizz of hot gas, fading to quiet over j9; a whoosh as the camera moves in
    if brn:
        tq = T0("j9") if T0("j9") else brn["t1"] - 2; a, b = brn["t0"] - .3, tq + 2.4; n = int((b - a) * SR); tg = a + tt(n); env = (1 - R(tg, tq - .2, tq + 2.1)) * fade(n, .3, .2)
        place(out, roar(n, 1, env), a, -16); place(out, crackle(n, 1, 90, env), a, -19); place(out, fizz(n, 1) * env[:, None], a, -15)
        place(out, whoosh(1.0), T0("j8b") - .3, -9); bed(out, tq, stk["t0"] + .6, spacehum, -24, 1.5, .5)
    # ---- far away (j10, j11): the streak is silent; only the soft hum and shimmer; whooshes on the pull-out and the cut to the side view
    if stk:
        bed(out, stk["t0"] - .2, gro["t0"] + .3, spacehum, -23, 1.0, .8); bed(out, stk["t0"] + 1, gro["t0"] + .3, lambda n: shimmer(n, 1, .8), -19, 1.5, .8)
        place(out, whoosh(2.0, False), stk["t0"] - .2, -6); place(out, whoosh(.9), sub(cue("j11d", "how", .5), .45), -8)
    # ---- the "aha" chimes
    for i, w, f in [("j1f", "dust", .9), ("j3e", "december", .9), ("j5b", "seconds", .4), ("j7d", "squashed", .8), ("j7e", "glows", .9), ("j8d", "gone", .3), ("j11c", "air", .85), ("j11e", "hundred", .3)]:
        a = cue(i, w, f)
        if a: place(out, aha(), a, -9)
    # ---- duck the beds under the voices (6 dB), smoothly
    vf = os.path.join(HERE, f"{V}_voice.wav"); v, vsr = sf.read(vf); v = v if v.ndim == 1 else v.mean(1)
    hop = vsr // 50; e = np.array([np.sqrt(np.mean(v[i:i + hop] ** 2)) for i in range(0, len(v), hop)]); act = (e > .01).astype(float)
    kk = np.ones(25) / 25; act = np.clip(np.convolve(act, kk, "same") * 2, 0, 1); g = 10 ** (-6 * act / 20)
    gg = np.interp(tt(N), np.arange(len(g)) / 50, g); out *= gg[:, None]
    out = .95 * np.tanh(db(out, 2) / .95)
    # ---- onto the word sounds (kept as <V>_sfx_base.wav, so running this again gives the same file)
    sfx_f = os.path.join(HERE, f"{V}_sfx.wav"); real = os.path.realpath(sfx_f); base = real[:-4] + "_base.wav"
    info = sf.info(real)
    if info.channels == 1 and (not os.path.exists(base) or os.path.getmtime(real) > os.path.getmtime(base)): import shutil; shutil.copyfile(real, base)
    s, ssr = sf.read(base); s = s if s.ndim == 1 else s.mean(1)
    s48 = np.interp(np.arange(int(len(s) * SR / ssr)) / SR, np.arange(len(s)) / ssr, s); L = max(len(s48), N); mixd = np.zeros((L, 2))
    mixd[:len(s48)] += s48[:, None]; mixd[:N] += out; mixd = np.clip(mixd[:int(END * SR)], -.98, .98)
    sf.write(real, mixd.astype(np.float32), SR, subtype="PCM_16"); print("journey sound layer mixed into", real, round(END, 2), "s")

if __name__ == "__main__":
    lib() if sys.argv[1] == "lib" else mix(sys.argv[2])
