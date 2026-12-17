"""ep28xmas/amb25.py: EP25's (Christmas) sound layer, made from the timeline (SCRIPT_v2_socratic.md "Look and sound").
  python ep28xmas/amb25.py mix ep28x|short1|short2    adds a STEREO layer to ep28xmas/<V>_sfx.wav (made by build_tl28.py; it becomes
  stereo, 48 kHz). The word sounds build_tl28.py placed are kept (a mono copy is kept beside the track, so a second run starts clean).
  The BE THE THING journey (no music there): the Sun's deep roar and crackle as we burst out; the hum of space with golden streaks
  whooshing past; the rush of air as our beam falls through the sky; Singapore at noon (birds, insects, far traffic); New York's cold
  gusting wind with a thin whistle; space again for the tilt and the orbit (slow swishes as the Earth travels round); Singapore through a
  year; then Orchard Road at night (traffic, a crowd's murmur). A short sparkle chime on each "aha" line. Around the world: wind outside
  the fir tree's window and over the frozen ground, the tundra's wind, whooshes as the camera flies between the four Christmas tables, the
  sea at Sydney's table, space for the spinning Earth, the power station's hum and the Sun's roar for the Think-about-it.
  Every bed ducks 6 dB under the voices (<V>_voice.wav). Same output every run (seeded). Run from workspace/sau with the heart-tts venv."""
import sys, os, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
rng = np.random.default_rng(25)

def noise(n, color="white"):
    x = rng.standard_normal(n)
    if color == "white": return x
    X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); f[0] = f[1]
    X = X / (np.sqrt(f) if color == "pink" else f); y = np.fft.irfft(X, n); return y / (np.std(y) + 1e-9)
def band(x, lo=None, hi=None):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); m = np.ones_like(f)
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
def pan(x, p): a = (np.asarray(p) + 1) * np.pi / 4; return np.stack([x * np.cos(a), x * np.sin(a)], 1)
def st(xl, xr): return np.stack([xl, xr], 1)

# ---------------- one-shots ----------------
def whoosh(d=.9, up=True, p0=-.8, p1=.8):
    n = int(d * SR); t = tt(n); x = noise(n, "pink"); env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5
    lo = band(x, 300, 900); hi = band(x, 1200, 4000); k = t / d if up else 1 - t / d
    return pan((lo * (1 - k) + hi * k) * env * .55, np.linspace(p0, p1, n))
def aha():
    n = int(1.4 * SR); t = tt(n); y = np.zeros(n)
    for i, f in enumerate([1568, 1976, 2349, 3136]):
        s = int(i * .06 * SR); t2 = t[:n - s]; y[s:] += (np.sin(2 * np.pi * f * t2) + .3 * np.sin(2 * np.pi * f * 2.01 * t2)) * np.exp(-t2 * 4.5) * .16
    sh = band(noise(n), 6000, 12000) * np.exp(-t * 5) * .05; return st(y + sh, np.roll(y, int(.012 * SR)) + sh)
def chirp():   # one small bird call: 2-5 quick rising/falling notes
    k = rng.integers(2, 6); f0 = rng.uniform(2600, 4600); out = []
    for i in range(k):
        d = rng.uniform(.05, .11); n = int(d * SR); t = tt(n); f = f0 * (1 + rng.choice([-1, 1]) * .35 * t / d)
        out.append(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 2); out.append(np.zeros(int(rng.uniform(.03, .09) * SR)))
    return np.concatenate(out) * .5
def creak():   # ice tightening: a short low crackle
    n = int(.9 * SR); t = tt(n); c = np.zeros(n); idx = rng.integers(0, n, 60); c[idx] = rng.uniform(.3, 1, 60)
    y = band(c, 300, 2500) * np.exp(-t * 3) * .5 + np.sin(2 * np.pi * (180 - 60 * t) * t) * np.exp(-t * 6) * .3; return st(y, np.roll(y, 300))

# ---------------- the beds (each returns stereo of n samples) ----------------
def solar(n, k=1.0):   # the Sun close up: a deep rolling roar and a fizzing crackle
    t = tt(n); sw = .6 + .4 * lfo(n, .3, 3); L = band(noise(n, "brown"), 25, 220) * sw; R = band(noise(n, "brown"), 25, 220) * np.roll(sw, SR // 2)
    c = np.zeros(n); idx = rng.integers(0, n, int(n / SR * 140)); c[idx] = rng.uniform(.2, 1, len(idx)); c = band(c, 1500, 6000) * .18
    return st(L + c, R + np.roll(c, 777)) * k
def space(n, k=1.0):   # the quiet of space: a soft low chord that breathes, a faint airy shimmer
    t = tt(n); y = np.zeros(n)
    for f, a in [(55, .5), (82.41, .32), (110, .25), (164.8, .12)]: y += a * np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * .07 * t))
    y *= .7 + .3 * lfo(n, .08, 6); sh = band(noise(n, "pink"), 3000, 9000) * .05 * lfo(n, .12, 7)
    return st(y * .6 + sh, np.roll(y, int(.021 * SR)) * .6 + np.roll(sh, 999)) * k
def wind(n, k=1.0, seed=1, lo=250, hi=1400, rate=.25, whistle=0.0):
    g = lfo(n, rate, seed, .85) ** 2; p = 2 * lfo(n, rate * .6, seed + 9, 1) - 1; w = band(noise(n, "pink"), lo, hi) * g
    if whistle: t = tt(n); w = w + whistle * np.sin(2 * np.pi * np.cumsum(820 + 260 * lfo(n, .2, seed + 3)) / SR) * g ** 2
    return pan(w, .85 * p) * k
def birds(n, k=1.0):
    y = np.zeros((n, 2)); t0 = rng.uniform(.2, 1.0)
    while t0 < n / SR - .8:
        c = chirp(); s = int(t0 * SR); m = min(len(c), n - s); y[s:s + m] += pan(c[:m], rng.uniform(-.9, .9)) * rng.uniform(.3, 1); t0 += rng.uniform(.6, 2.2)
    return y * k
def insects(n, k=1.0):   # cicadas in the heat: a buzzing hiss that swells and fades
    t = tt(n); b = band(noise(n), 4200, 7200) * (.55 + .45 * np.sin(2 * np.pi * 48 * t)) * lfo(n, .15, 11, .9) ** 2
    return st(b, np.roll(b, 1234)) * .35 * k
def traffic(n, k=1.0):
    y = st(band(noise(n, "brown"), 50, 450), band(noise(n, "brown"), 50, 450)) * .5 * lfo(n, .07, 12, .5)[:, None]; t0 = rng.uniform(.5, 3)
    while t0 < n / SR - 3.5:   # a car passing by, left to right or right to left (FIX 17 Dec: the last car ends inside the bed)
        d = rng.uniform(2.2, 3.4); m = int(d * SR); s = int(t0 * SR); e = np.sin(np.pi * tt(m) / d) ** 2; dr = rng.choice([-1, 1])
        y[s:s + m] += pan(band(noise(m, "pink"), 120, 1500) * e * .5, np.linspace(-.9 * dr, .9 * dr, m)); t0 += rng.uniform(3, 7)
    return y * k
def crowd(n, k=1.0):   # people talking along the street, too far off to hear words
    y = np.zeros(n)
    for v in range(6): y += band(noise(n), 250 + 60 * v, 1100 + 80 * v) * (lfo(n, 3 + v * .4, 30 + v, 1) ** 3)
    y = y / 6; return st(y, np.roll(y, int(.017 * SR))) * .9 * k
def sea(n, k=1.0):
    t = tt(n); sw = .55 + .45 * np.sin(2 * np.pi * t / 5.6) ** 2
    L = band(noise(n, "brown"), 60, 700) * .7 + band(noise(n), 700, 3500) * .25 * sw; R = band(noise(n, "brown"), 60, 700) * .7 + band(noise(n), 700, 3500) * .25 * np.roll(sw, int(1.3 * SR))
    return st(L * sw, R * np.roll(sw, int(1.3 * SR))) * k
def hum(n, k=1.0):
    t = tt(n); y = .5 * np.sin(2 * np.pi * 50 * t) + .3 * np.sin(2 * np.pi * 100 * t) + .15 * np.sin(2 * np.pi * 150 * t)
    y = y * (1 + .1 * np.sin(2 * np.pi * 1.3 * t)) + band(noise(n, "brown"), 30, 200) * .15; return st(y, y) * k
def room(n, k=1.0):   # a warm room: a soft air tone and now and then a fork on a plate
    y = st(band(noise(n, "pink"), 120, 900), band(noise(n, "pink"), 120, 900)) * .15; t0 = rng.uniform(.4, 1.5)
    while t0 < n / SR - .5:
        m = int(.25 * SR); s = int(t0 * SR); f = rng.uniform(2400, 4200); c = np.sin(2 * np.pi * f * tt(m)) * np.exp(-tt(m) * 28) * .25
        y[s:s + m] += pan(c, rng.uniform(-.7, .7)); t0 += rng.uniform(.8, 2.4)
    return y * k

def place(out, x, t0, gain_db=0.0):
    if t0 is None: return
    s = int(round(t0 * SR))
    if s >= len(out): return
    if x.ndim == 1: x = st(x, x)
    a = max(0, s); b = min(len(out), s + len(x))
    if b > a: out[a:b] += db(x[a - s:b - s], gain_db)
def bed(out, a, b, fn, gain_db, fi=.8, fo=.8, **kw):
    if a is None or b is None or b <= a: return
    n = int((b - a) * SR); x = fn(n, **kw) * fade(n, min(fi, (b - a) / 2), min(fo, (b - a) / 2))[:, None]; place(out, x, a, gain_db)

def mix(V):
    tl = json.load(open(os.path.join(HERE, f"{V}_tl.json"))); END = tl["END"]; N = int(END * SR) + SR; out = np.zeros((N, 2))
    SC = {s["scene"]: s for s in tl["scenes"]}; SG = {s["id"]: s for s in tl["segs"]}; C = tl["cues"]
    def cue(i, w, f=.5):
        if i in C and w in C[i]: return C[i][w]
        s = SG.get(i); return s["t0"] + (s["t1"] - s["t0"]) * f if s else None
    T0 = lambda i: SG[i]["t0"] if i in SG else None
    t0s = lambda k: SC[k]["t0"] if k in SC else None
    def t1s(k):   # a scene ends where the next one starts
        if k not in SC: return None
        later = sorted(s["t0"] for s in tl["scenes"] if s["t0"] > SC[k]["t0"]); return later[0] if later else END
    # ---- the journey ----
    if "mxDive" in SC:   # out of the Sun: its roar, fading as we race into space
        a = t0s("mxDive"); bed(out, a - .3, t1s("mxDive") + 3.0, solar, -15, .3, 3.0)
    if "mxSpace" in SC:
        a, b = t0s("mxSpace"), t1s("mxSpace"); bed(out, a - .5, b + .4, space, -16, 1.5, .5)
        x = a + .6
        while x < b - 2:   # golden streaks of light whooshing past us
            p = rng.uniform(-1, 1); place(out, whoosh(rng.uniform(.4, .7), True, p, -p), x, rng.uniform(-20, -14)); x += rng.uniform(1.2, 2.6)
        place(out, whoosh(1.2), cue("j1c", "find", .3) - .4, -10); place(out, whoosh(1.0), b - .5, -6)
    if "mxSG" in SC:     # down through the air to Singapore at noon
        a, b = t0s("mxSG"), t1s("mxSG"); tg = cue("j3a", "whee", .1) or a + 2.5
        bed(out, a - .2, tg + 1.5, wind, -16, .3, 1.2, seed=4, lo=300, hi=2600, rate=.6)
        bed(out, tg, b + .3, birds, -15, 1.2, .5); bed(out, tg, b + .3, insects, -26, 1.5, .5); bed(out, tg, b + .3, traffic, -27, 1.5, .5)
    if "mxNY" in SC:     # round the world to New York: cold gusts and a thin whistle
        a, b = t0s("mxNY"), t1s("mxNY"); place(out, whoosh(1.1), a - .5, -5); place(out, whoosh(2.6, True, -.6, .6), a + .1, -12)   # the flight over the map
        bed(out, a + .5, b + .3, wind, -15, 1.8, .5, seed=8, lo=350, hi=3200, rate=.4, whistle=.12); bed(out, a + 2, b + .3, traffic, -31, 2, .5)
    for k in ("mxTilt", "mxOrbit"):   # out in space for the tilt and the orbit
        if k in SC: bed(out, t0s(k) - .3, t1s(k) + .3, space, -15, .8, .6)
    if "mxTilt" in SC: place(out, whoosh(1.4, False), t0s("mxTilt") - .5, -6)
    if "mxOrbit" in SC:
        a, b = t0s("mxOrbit"), t1s("mxOrbit"); place(out, whoosh(1.4, False), a - .5, -7); x = a + 2.5
        while x < b - 3: place(out, whoosh(2.2, True, -.6, .6), x, -18); x += rng.uniform(3.5, 5.0)   # the Earth sweeping round
    if "mxEq" in SC:     # back down: Singapore through a whole year
        a, b = t0s("mxEq"), t1s("mxEq"); place(out, whoosh(1.1), a - .5, -6)
        bed(out, a + .5, b + .3, birds, -17, 1.0, .5); bed(out, a + .5, b + .3, insects, -27, 1.0, .5); bed(out, a + .5, b + .3, traffic, -31, 1.0, .5)
    if "mxPop" in SC:    # pop! Orchard Road at night, on into the Orchard Road scenes
        a = t0s("mxPop"); b = (cue("sg1", "christmas#2", .8) or t1s("mxPop")) + .3
        bed(out, a + .3, b, traffic, -22, .6, 1.2); bed(out, a + .3, b, crowd, -24, .8, 1.2)
    for i, w, f in [("j1d", "distance", .7), ("j3c", "spot", .9), ("j5d", "colder", .95), ("j7b", "leaning", .3), ("j7d", "summer", .9),
                    ("j9d", "swap", .9), ("j9f", "reason", .9), ("j9g", "once", .95), ("j11c", "year", .9), ("j11d", "tilt", .95)]:
        if i in SG: place(out, aha(), cue(i, w, f), -9)
    # ---- around the world (the episode) ----
    if "fir" in SC:
        a, b = cue("fir1", "look", .4), T0("fir3"); bed(out, a, b, wind, -24, 1.0, .6, seed=14, lo=300, hi=2200, rate=.35)
        a, b = T0("fir4"), t1s("fir"); bed(out, a, b, wind, -25, .8, .6, seed=15, lo=350, hi=2800, rate=.45, whistle=.08); place(out, creak(), cue("fir4", "freezes", .3), -12)
    if "reindeer" in SC:
        bed(out, cue("rein1", "are", .3), cue("rein1", "hair", .45), wind, -22, .6, .6, seed=16, lo=300, hi=2600, rate=.4)
        bed(out, cue("rein4", "wide", .3), t1s("reindeer"), wind, -27, .6, .6, seed=17)
    if "feast" in SC:
        a, b = t0s("feast"), t1s("feast"); bed(out, a, b, room, -20, .6, .6)
        mv = [cue("feast2", "singapore", .3), cue("feast2", "kerala", .6), cue("feast3", "usa", .2), cue("feast4", "sydney", .2), cue("feast4", "summer", .9)]
        for i, m in enumerate(mv):
            if m: place(out, whoosh(.9, i < 4, -.6 + .3 * i, .6 - .3 * i), m - .5, -9)
        bed(out, mv[3], b, sea, -21, .8, .6)
    if "spin" in SC: bed(out, t0s("spin") - .2, t1s("spin") + .2, space, -17, .6, .6)
    if "think" in SC:
        tp, ts = cue("think", "power", .3), cue("think", "sun", .55); bed(out, tp, ts, hum, -24, .4, .5); bed(out, ts - .3, t1s("think") + .2, solar, -21, .6, .8)
    if "newYork" in SC:   # FIX 17 Dec: dusk on a New York street: cars far off under the wind
        bed(out, t0s("newYork"), t1s("newYork") + .2, traffic, -29, .8, .6)
    if V == "ep28x":   # FIX 17 Dec (checker): the NEXT TIME card holds 4 s and more: a soft bed under it, one chime as it settles
        te = max(s["t1"] for s in tl["segs"]) + 2.4; bed(out, te - .5, END, space, -21, .8, 1.2); place(out, aha(), te + .45, -13)
    # ---- duck the beds under the voices (6 dB), smoothly
    vf = os.path.join(HERE, f"{V}_voice.wav"); v, vsr = sf.read(vf); v = v if v.ndim == 1 else v.mean(1)
    hop = vsr // 50; e = np.array([np.sqrt(np.mean(v[i:i + hop] ** 2)) for i in range(0, len(v), hop)]); act = (e > .01).astype(float)
    k = np.ones(25) / 25; act = np.clip(np.convolve(act, k, "same") * 2, 0, 1); g = 10 ** (-6 * act / 20)
    gg = np.interp(tt(N), np.arange(len(g)) / 50, g); out *= gg[:, None]
    out = .95 * np.tanh(db(out, 2) / .95)   # peaks rounded off softly
    # ---- merge with the word sounds (the mono track build_tl28.py wrote; kept beside it so a re-run starts clean)
    sfx_f = os.path.join(HERE, f"{V}_sfx.wav"); base = os.path.join(os.path.dirname(os.path.realpath(sfx_f)), f"{V}_sfx_words.wav")
    s, ssr = sf.read(sfx_f)
    if s.ndim == 1: sf.write(base, s, ssr)
    else: s, ssr = sf.read(base)
    s48 = np.interp(np.arange(int(len(s) * SR / ssr)) / SR, np.arange(len(s)) / ssr, s); L = max(len(s48), N); mixd = np.zeros((L, 2))
    mixd[:len(s48)] += s48[:, None]; mixd[:N] += out; mixd = np.clip(mixd[:int(END * SR)], -.98, .98)
    sf.write(sfx_f, mixd.astype(np.float32), SR, subtype="PCM_16"); print("sound layer mixed into", os.path.realpath(sfx_f), round(END, 2), "s")

if __name__ == "__main__":
    mix(sys.argv[2])
