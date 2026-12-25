"""ep21m/amb21m.py: EP21 v2's sound for the micro-journey (SCRIPT_v2_socratic.md "Look and sound of the micro-world"), made from the timeline.
  python ep21m/amb21m.py lib           makes the kit sounds the episode names but the shared library (sau/sfx, made by sfx_lib.py) lacks
                                       (sea_wash, ep07_flow, ep08_lap, ep06_gurgle, ep09_tick, ep03_slide, ep03_stamp, drip, jiggle): sau/sfx/<name>.wav
  python ep21m/amb21m.py mix ep21m     adds the journey's STEREO layer to ep21m/ep21m_sfx.wav (made by build_tl21m.py; it becomes stereo, 48 kHz):
    one layered bed per place: the sea (swells, decorrelated left/right), gusting wind panned left and right, the vapour fizz, the surge's roar
    and spray, the rising wind and cloud hiss, the rain roar, the drain gurgle with its echo, the canal rush, the calm reservoir, the barrage's
    rain, the pump hum and the gate spill; whooshes on camera moves; a soft plink on every merge (mw21m.js uses the same times); a heavy
    splat; a short sparkle chime on each "aha" line. No music. The beds duck under the voices (ep21m_voice.wav). Same output every run (seeded).
  Run from workspace/sau with the heart-tts venv python (numpy, soundfile). build.sh runs both."""
import sys, os, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(HERE); SR = 48000
rng = np.random.default_rng(21)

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
def sea(n, k=1.0, fast=False):
    t = tt(n); sw = .55 + .45 * np.sin(2 * np.pi * t / (3.2 if fast else 5.6)) ** 2
    L = band(noise(n, "brown"), 60, 700) * .7 + band(noise(n), 700, 3500) * .25 * sw
    R = band(noise(n, "brown"), 60, 700) * .7 + band(noise(n), 700, 3500) * .25 * np.roll(sw, int(1.3 * SR))
    return st(L * sw, R * np.roll(sw, int(1.3 * SR))) * k
def wind(n, k=1.0, seed=1, lo=250, hi=1400, rate=.25):
    g = lfo(n, rate, seed, .85) ** 2; p = 2 * lfo(n, rate * .6, seed + 9, 1) - 1
    w = band(noise(n, "pink"), lo, hi) * g; return pan(w, .85 * p) * k
def hiss(n, k=1.0): return st(band(noise(n, "pink"), 2500, 9000), band(noise(n, "pink"), 2500, 9000)) * .35 * k * lfo(n, .1, 5, .3)[:, None]
def rainroar(n, k=1.0):
    a = band(noise(n), 900, 8000) * .5; b = band(noise(n), 900, 8000) * .5; d = np.zeros(n); idx = rng.integers(0, n, int(n / SR * 260)); d[idx] = rng.uniform(.3, 1, len(idx))
    d = band(d, 1500, 7000) * .25; return st(a + d, b + np.roll(d, 911)) * k
def gurgle(n, k=1.0):
    y = np.zeros(n); t0 = 0
    while t0 < n / SR - .3:
        d = rng.uniform(.05, .16); m = int(d * SR); s = int(t0 * SR); tt2 = tt(m); f = rng.uniform(180, 520) * (1 + 1.5 * tt2 / d)
        y[s:s + m] += np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt2 / d) * rng.uniform(.2, .6); t0 += rng.uniform(.04, .22)
    y = echo(band(y, 120, 1800), .17, .5, 7) * .5 + band(noise(n, "brown"), 40, 300) * .35; return st(y, np.roll(y, int(.031 * SR))) * k
def rush(n, k=1.0, lo=200, hi=2200):
    return st(band(noise(n, "pink"), lo, hi), band(noise(n, "pink"), lo, hi)) * .6 * k * lfo(n, .3, 8, .25)[:, None]
def lap(n, k=1.0):
    y = np.zeros(n); t0 = 0.2
    while t0 < n / SR - 1:
        m = int(rng.uniform(.5, .9) * SR); s = int(t0 * SR); e = np.sin(np.pi * np.arange(m) / m) ** 2; y[s:s + m] += band(noise(m), 200, 1400) * e * rng.uniform(.3, .7); t0 += rng.uniform(.6, 1.4)
    return st(y, np.roll(y, int(.4 * SR))) * .6 * k
def hum(n, k=1.0):
    t = tt(n); y = .5 * np.sin(2 * np.pi * 55 * t) + .3 * np.sin(2 * np.pi * 110 * t) + .15 * np.sin(2 * np.pi * 165 * t) + .06 * np.sin(2 * np.pi * 440 * t + 3 * np.sin(2 * np.pi * 2 * t))
    y = y * (1 + .1 * np.sin(2 * np.pi * 1.3 * t)) + band(noise(n, "brown"), 30, 200) * .15; return st(y, y) * k

def place(out, x, t0, gain_db=0.0):
    s = int(round(t0 * SR));
    if s >= len(out): return
    if x.ndim == 1: x = st(x, x)
    a = max(0, s); b = min(len(out), s + len(x)); out[a:b] += db(x[a - s:b - s], gain_db)
def bed(out, a, b, fn, gain_db, fi=.8, fo=.8, **kw):
    if b <= a: return
    n = int((b - a) * SR); x = fn(n, **kw) * fade(n, min(fi, (b - a) / 2), min(fo, (b - a) / 2))[:, None]; place(out, x, a, gain_db)

def lib():
    """the kit sounds this episode names that the shared library lacks (mono, 44.1 kHz, as sfx_lib.py's)"""
    global SR
    keep = SR; SR = 44100; D = os.path.join(SAU, "sfx"); os.makedirs(D, exist_ok=True)
    def w(name, y):
        f = os.path.join(D, name + ".wav")
        if not os.path.exists(f): y = np.asarray(y); y = y.mean(1) if y.ndim == 2 else y; sf.write(f, (y / (np.max(np.abs(y)) + 1e-9) * .7).astype(np.float32), SR)
    n = int(5 * SR); w("sea_wash", sea(n, 1)[:, 0] * fade(n, .8, 1.2))
    n = int(4 * SR); w("ep07_flow", rush(n, 1, 250, 2000)[:, 0] * fade(n, .6, 1))
    n = int(3 * SR); w("ep08_lap", lap(n, 1)[:, 0] * fade(n, .2, .6))
    n = int(2.5 * SR); w("ep06_gurgle", gurgle(n, 1)[:, 0] * fade(n, .1, .5))
    n = int(.08 * SR); t = tt(n); w("ep09_tick", np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 90))
    n = int(.5 * SR); t = tt(n); w("ep03_slide", band(noise(n), 600, 3000) * np.sin(np.pi * t / .5) ** 2 * (0.5 + t))
    n = int(.4 * SR); t = tt(n); w("ep03_stamp", np.sin(2 * np.pi * 140 * t) * np.exp(-t * 18) + band(noise(n), 300, 2500) * np.exp(-t * 30) * .5)
    n = int(.35 * SR); t = tt(n); w("drip", np.sin(2 * np.pi * np.cumsum(900 + 1400 * t / .35) / SR) * np.exp(-t * 16))
    n = int(.7 * SR); t = tt(n); w("jiggle", np.sin(2 * np.pi * (520 + 120 * np.sin(2 * np.pi * 9 * t)) * t) * np.exp(-t * 4) * .6)
    SR = keep; print("sound library: done")

def mix(V):
    tl = json.load(open(os.path.join(HERE, f"{V}_tl.json"))); END = tl["END"]; N = int(END * SR) + SR; out = np.zeros((N, 2))
    SC = {s["scene"]: s for s in tl["scenes"]}; SG = {s["id"]: s for s in tl["segs"]}; C = tl["cues"]
    def cue(i, w, f=.5):
        if i in C and w in C[i]: return C[i][w]
        s = SG.get(i); return s["t0"] + (s["t1"] - s["t0"]) * f if s else None
    T0 = lambda i: SG[i]["t0"] if i in SG else None
    if "mwSea" not in SC: print("no micro-journey in", V); return
    sea_, sur, ris, fal, dra, bar = (SC[k] for k in ("mwSea", "mwSurge", "mwRise", "mwFall", "mwDrain", "mwBarrage"))
    # ---- the sea (j1): swells + gusting wind (L/R) from "wind"; the fizz of vapour from Pip's line
    tw = cue("j1a", "wind", .4)
    bed(out, sea_["t0"] - .6, sur["t0"] + .4, sea, -17, 1.0, .8)
    bed(out, sea_["t0"], tw, wind, -30, .8, .5, seed=2)
    bed(out, tw - .3, sur["t0"] + .4, wind, -20, 1.2, .8, seed=3)
    place(out, fizz(sur["t0"] - T0("j1d")) * fade(int((sur["t0"] - T0("j1d")) * SR), 1.5, .8)[:, None], T0("j1d"), -4)
    place(out, whoosh(1.1), cue("j1b", "giant", .6) - .6, -8)
    # ---- the surge (j2, j3): fast sea, roaring gusts both sides, spray hiss; a whoosh as the map card comes
    bed(out, sur["t0"] - .3, ris["t0"] + .3, sea, -16, .4, 1.0, fast=True)
    bed(out, sur["t0"] - .3, ris["t0"] + .3, wind, -15, .4, 1.0, seed=5, lo=200, hi=1800, rate=.45)
    bed(out, sur["t0"] - .3, ris["t0"] + .3, hiss, -24, .4, 1.0)
    place(out, whoosh(1.0), sur["t0"] - .5, -4); place(out, whoosh(.8, False), cue("j3b", "map", .4) - .4, -10)
    # ---- the rise (j4, j5): wind rising, then the cloud's hiss; frost tinkles on "cold"; whoosh on the pull back
    tup = cue("j5a", "up", .3); bed(out, ris["t0"] - .3, tup + 3, wind, -19, .5, 2.5, seed=7, lo=350, hi=2400, rate=.35)
    bed(out, ris["t0"] + 1, fal["t0"] + .4, hiss, -27, 2.0, .8); place(out, whoosh(1.4), ris["t0"] - .4, -5); place(out, whoosh(1.2), tup - .5, -8)
    place(out, aha() * .6, cue("j5a", "cold", .3), -10); place(out, whoosh(1.6, False), cue("j5e", "thousands", .3), -8)
    # ---- the cloud and the fall (j6, j7): hiss and a low rumble; plinks on the merges; rain roar on "fall"
    bed(out, fal["t0"] - .3, dra["t0"] + .3, hiss, -26, .5, .4); bed(out, fal["t0"], cue("j7c", "fall", .3) + .5, lambda n: st(band(noise(n, "brown"), 30, 160), band(noise(n, "brown"), 30, 160)) * .6, -24, 1, .6)
    tF = cue("j7c", "fall", .3); bed(out, tF - .3, dra["t0"] + .5, rainroar, -17, .8, .3); place(out, whoosh(1.3), tF - .4, -4)
    tA, tH, tQ, sm1 = T0("j7a"), cue("j7a", "heavier", .4), T0("j7b"), fal["t0"] + .7
    for i, at in enumerate([sm1 + .45, tA + .3, tA + 1.3, tA + 2.2, tH - .2, tQ + .1, tQ + 1.0, tQ + 1.8, tQ + 2.4]):
        place(out, plink(700, 1.1, True) if i == 0 else plink(1100 + 160 * (i % 3)), at, -10 if i == 0 else -13)
    # ---- the drain (j8, j9): SPLAT (slow motion), the pipe, the gurgle with echo, the canal rush widening, the calm reservoir
    a8 = T0("j8"); tI = a8 + .35; place(out, splat(), tI, -2)
    n = int(1.8 * SR); slow = band(noise(n), 300, 3000) * np.exp(-tt(n) * 1.6) * .4; place(out, st(slow, np.roll(slow, 500)), tI + .2, -12)
    place(out, whoosh(.8), a8 + 2.05, -6); bed(out, a8 + 2.2, a8 + 3.1, lambda n: rush(n, 1, 150, 900), -14, .1, .2)
    bed(out, a8 + 2.9, cue("j9c", "pelton", .3), gurgle, -17, .2, 1.2); bed(out, a8 + 2.9, cue("j9d", "downhill", .2) + .8, rush, -22, .6, 1.2)
    tP, tK = cue("j9c", "pelton", .3), cue("j9c", "kallang", .3); place(out, whoosh(.9), tP - .9, -9); place(out, whoosh(.9), tK - .9, -9)
    bed(out, tP - .3, cue("j9d", "downhill", .2) + .8, lambda n: rush(n, 1, 120, 1400), -21, 1.2, 1.2)
    tR = cue("j9d", "downhill", .2); bed(out, tR - .2, bar["t0"] + .4, lap, -16, 1.0, .6); bed(out, tR, bar["t0"] + .4, wind, -30, 1.5, .6, seed=11)
    # ---- the barrage (j10, j11): lapping, then outside: rain, the pump hum, the gate spill; calm again
    tW = cue("j11a", "wall", .2) - .2; tBk = T0("j11f") - .2; tPu = cue("j11c", "pumps", .4); tGt = cue("j11d", "gates", .4); tFl = cue("j11d", "flow", .4)
    bed(out, bar["t0"] - .3, tW + .4, lap, -16, .4, .4); bed(out, tBk - .2, bar["t1"] + 1.4, lap, -18, .8, 1.2); bed(out, tBk, bar["t1"] + 1.4, wind, -31, 1.5, 1.2, seed=13)
    bed(out, tW, tBk + .3, lambda n: sea(n, .6), -24, .5, .5); bed(out, T0("j11b"), tGt + 1, rainroar, -23, .6, 1.0)
    bed(out, tPu - .3, cue("j11d", "low", .4) + .8, hum, -17, 1.0, 1.0); bed(out, tGt + .4, tBk + .3, lambda n: rush(n, 1, 150, 2500), -17, .8, .6)
    place(out, whoosh(.9), tW - .3, -6); place(out, whoosh(.9, False), tBk - .3, -8); place(out, whoosh(1.0), bar["t0"] - .4, -6)
    # ---- the "aha" chimes
    for i, w, f in [("j1f", "gas", .1), ("j5d", "drops", .2), ("j5e", "condensation", .3), ("j7c", "rain", .5), ("j9d", "downhill", .2), ("j11c", "pumps", .4), ("j11f", "drinking", .3)]:
        a = cue(i, w, f)
        if a: place(out, aha(), a, -9)
    # ---- duck the beds under the voices (6 dB), smoothly
    vf = os.path.join(HERE, f"{V}_voice.wav"); v, vsr = sf.read(vf); v = v if v.ndim == 1 else v.mean(1)
    hop = vsr // 50; e = np.array([np.sqrt(np.mean(v[i:i + hop] ** 2)) for i in range(0, len(v), hop)]); act = (e > .01).astype(float)
    k = np.ones(25) / 25; act = np.clip(np.convolve(act, k, "same") * 2, 0, 1); g = 10 ** (-6 * act / 20)
    gg = np.interp(tt(N), np.arange(len(g)) / 50, g); out *= gg[:, None]
    # ---- level: the journey's beds about -26 LUFS-ish before the render's 0.5 mix (peak-safe), then merge with the word sounds
    out = .95 * np.tanh(db(out, 2) / .95)   # 17 Dec: +2 dB (the beds sat 18 LU under the voices), peaks rounded off softly
    sfx_f = os.path.join(HERE, f"{V}_sfx.wav"); s, ssr = sf.read(sfx_f); s = s if s.ndim == 1 else s.mean(1)
    s48 = np.interp(np.arange(int(len(s) * SR / ssr)) / SR, np.arange(len(s)) / ssr, s); L = max(len(s48), N); mixd = np.zeros((L, 2))
    mixd[:len(s48)] += s48[:, None]; mixd[:N] += out; mixd = np.clip(mixd[:int(END * SR)], -.98, .98)
    sf.write(sfx_f, mixd.astype(np.float32), SR, subtype="PCM_16"); print("journey sound layer mixed into", os.path.realpath(sfx_f), round(END, 2), "s")

if __name__ == "__main__":
    lib() if sys.argv[1] == "lib" else mix(sys.argv[2])
