"""ep23/amb23.py: EP23 v2's sound for the micro-journey (SCRIPT_v2_socratic.md "Look and sound"), made from the timeline (as ep22/amb22.py,
whose noise / filter / placing helpers it borrows).
  python ep23/amb23.py lib           makes the kit sounds the episode names but the shared library (sau/sfx) lacks: ep06_plop, ep09_plink,
                                     ep06_clink (never overwrites)
  python ep23/amb23.py mix ep23      adds the journey's STEREO layer to ep23/ep23_sfx.wav (made by build_tl23.py; it becomes stereo, 48 kHz):
    the top of the lake: wind over open water and the lap of small waves, a muffled hum below the water line; the sink: a falling whoosh,
    the deep hum, bubbles; the turn-over: a slow sweep round and round; deep winter: a colder, whistling wind; the freeze (slow motion):
    crackle as the frost needles run, glassy tinkles as the bits lock into rings, a long creak; the lid: a rising swoosh and a plop as the
    ice floats, a long zing and a deep boom as the lid shuts, then the wind goes muffled; under the ice: a deep quiet hum, the far "pew"
    of lake ice singing, slow bubbles. Whooshes on every camera move, and a sparkle chime on each "aha" line. No music.
    After the journey: a beep for each weighing, a plop for each block dropped in the tank.
    The beds duck 6 dB under the voices. Idempotent: the word sounds are kept as <V>_sfx_base.wav and the layer is always mixed onto them.
  Run from workspace/sau with the heart-tts venv python (numpy, soundfile). build.sh runs both."""
import sys, os, json, importlib.util, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(HERE)
_sp = importlib.util.spec_from_file_location("amb22", os.path.join(SAU, "ep22", "amb22.py")); A = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(A)
SR = A.SR; rng = np.random.default_rng(23)
noise, band, tt, lfo, fade, db, pan, st, echo, whoosh, aha, boom, rumble, sweep, place_, bed = (A.noise, A.band, A.tt, A.lfo, A.fade, A.db, A.pan, A.st, A.echo, A.whoosh, A.aha, A.boom, A.rumble, A.sweep, A.place, A.bed)

# ---------------- beds (each returns stereo of n samples) ----------------
def wind(n, k=1.0, cold=0.0):
    a = band(noise(n, "pink"), 180, 900) * lfo(n, .12, 3, .7); b = band(noise(n, "pink"), 180, 900) * lfo(n, .12, 4, .7)
    wh = band(noise(n), 1400 + 500 * cold, 2600 + 900 * cold) * lfo(n, .09, 5, .95) ** 2 * (.12 + .3 * cold)
    return st(a * .5 + wh, b * .5 + np.roll(wh, 900)) * k
def lap(n, k=1.0):
    t = tt(n); sw = np.clip(np.sin(2 * np.pi * t / 3.1) * .6 + np.sin(2 * np.pi * t / 1.9 + 1) * .4, 0, 1) ** 2
    x = band(noise(n), 500, 3200) * sw; return st(x, np.roll(x, int(.21 * SR))) * .45 * k
def deep(n, k=1.0, f0=58):
    t = tt(n); h = (np.sin(2 * np.pi * f0 * t) * .5 + np.sin(2 * np.pi * f0 * 1.5 * t + 1) * .22) * lfo(n, .07, 8, .5)
    lo = band(noise(n, "brown"), 30, 260) * lfo(n, .1, 9, .6); return st(h + lo * .7, np.roll(h, 400) + np.roll(lo, 2000) * .7) * .5 * k
def bubbles(n, k=1.0, dens=2.2):
    out = np.zeros((n, 2)); m = int(n / SR * dens)
    for _ in range(m):
        d = rng.uniform(.06, .16); nn = int(d * SR); t = tt(nn); f = rng.uniform(380, 900); y = np.sin(2 * np.pi * np.cumsum(f * (1 + 1.2 * t / d)) / SR) * np.sin(np.pi * t / d) ** 2 * rng.uniform(.15, .4)
        s = rng.integers(0, max(1, n - nn)); out[s:s + nn] += pan(y, rng.uniform(-.8, .8))
    return out * k
def frost(n, k=1.0, dens=45, env=None):   # tiny dry clicks: frost needles running
    x = np.zeros(n); idx = rng.integers(0, n, int(n / SR * dens)); x[idx] = rng.uniform(.3, 1, len(idx)) * rng.choice([-1, 1], len(idx))
    y = band(x, 2500, 9000) * 6
    if env is not None: y = y * env
    return st(y, np.roll(y, int(.004 * SR))) * .35 * k
def tinkles(n, k=1.0, dens=3.0, env=None):   # glassy little bells as the bits click into rings
    out = np.zeros((n, 2)); t0s = np.sort(rng.uniform(0, n / SR - .7, int(n / SR * dens)))
    for a in t0s:
        if env is not None and rng.random() > env[int(a * SR)]: continue
        nn = int(.6 * SR); t = tt(nn); f = rng.choice([2093, 2349, 2637, 3136, 3520, 4186]); y = (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 11) * rng.uniform(.08, .2)
        s = int(a * SR); out[s:s + nn] += pan(y, rng.uniform(-.9, .9))[:max(0, min(nn, n - s))]
    return out * k
# ---------------- one-shots ----------------
def creak(d=2.6, f0=170):   # lake ice groaning: a low, slowly bending tone with grit
    n = int(d * SR); t = tt(n); f = f0 * (1 - .35 * t / d + .06 * np.sin(2 * np.pi * 3.1 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sign(np.sin(ph)) * .25 + np.sin(ph) * .6) * np.sin(np.pi * t / d) ** 1.5; y = band(y + band(noise(n), 200, 900) * .1 * np.sin(np.pi * t / d), 80, 1400); return st(y, np.roll(y, 700)) * .5
def pew(f1=2600, f2=420, d=.5):   # lake ice singing: a falling chirp with a long watery echo
    n = int(1.9 * SR); t = tt(n); m = int(d * SR); f = np.full(n, float(f2)); f[:m] = f1 * (f2 / f1) ** (t[:m] / d); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * .5
    y = echo(y, .23, .5, 5); p = rng.uniform(-.7, .7); return pan(y, p)
def zing(d=2.2):   # the crack that runs across as the lid shuts
    n = int(d * SR); t = tt(n); y = np.zeros(n)
    for k in range(7): s = int(k * d / 8 * SR); q = pew(3200 - k * 260, 500, .22)[:n - s, 0]; y[s:s + len(q)] += q * (.5 + .08 * k)
    cr = frost(n, 1, 120, np.sin(np.pi * t / d) ** .5)[:, 0]; y = y * .5 + cr; return pan(y, np.linspace(-.9, .9, n))
def plop(f0=520, d=.32):
    n = int(d * SR); t = tt(n); f = f0 * (1 + 1.6 * (t / d) ** 2); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11) * .7 + band(noise(n), 800, 5000) * np.exp(-t * 30) * .3; return y
def splash():
    n = int(.9 * SR); t = tt(n); y = band(noise(n), 700, 7000) * (np.clip(t / .02, 0, 1) * np.exp(-t * 6)) * .6; p = np.zeros(n); q = plop(300, .4); p[:len(q)] = q; return st(y + p, np.roll(y, 300) + p)
def plink(f0=1400, d=.4):
    n = int(d * SR); t = tt(n); return (np.sin(2 * np.pi * f0 * t) * np.exp(-t * 13) * .5 + np.sin(2 * np.pi * f0 * 2.4 * t) * np.exp(-t * 26) * .2)
def clink():
    n = int(.5 * SR); t = tt(n); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * (16 + i * 5)) * a for i, (f, a) in enumerate([(2400, .45), (3650, .3), (5200, .18)])) + band(noise(n), 3000, 9000) * np.exp(-t * 70) * .2
def beep(f=1320): n = int(.16 * SR); t = tt(n); return np.sin(2 * np.pi * f * t) * np.sin(np.pi * t / .16) ** .5 * .35
def swoop(d=1.1, up=False):   # "whee": a sliding whistle of water
    n = int(d * SR); t = tt(n); k = t / d if up else 1 - t / d; f = 300 + 900 * k; y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 2 * .25 + band(noise(n, "pink"), 300, 2500) * np.sin(np.pi * t / d) ** 2 * .3
    return pan(y, np.linspace(-.7, .5, n))

def pad_tail(n, k=1.0):   # 18 Dec: a soft, warm chord for the end card (no dead silence after "like and subscribe")
    t = tt(n); y = np.zeros(n)
    for f, g_ in ((261.63, 1.0), (329.63, .8), (392.0, .8), (587.33, .45), (130.81, .7)):
        y += g_ * np.sin(2 * np.pi * f * t + .6 * np.sin(2 * np.pi * .23 * t + f)) * (1 + .15 * np.sin(2 * np.pi * (.31 + f / 4000) * t))
    y = y / 3.8 * k; return np.stack([y, np.roll(y, int(.011 * SR))], 1)
def lib():
    """the kit sounds this episode names that the shared library lacks (mono, 44.1 kHz, as sfx_lib.py's); never overwrites a file"""
    global SR
    keep = SR; SR = A.SR = 44100; D = os.path.join(SAU, "sfx"); os.makedirs(D, exist_ok=True)
    def w(name, y):
        f = os.path.join(D, name + ".wav")
        if not os.path.exists(f): y = np.asarray(y); y = y.mean(1) if y.ndim == 2 else y; sf.write(f, (y / (np.max(np.abs(y)) + 1e-9) * .7).astype(np.float32), SR); print("made", name)
    w("ep06_plop", plop()); w("ep09_plink", plink()); w("ep06_clink", clink()); SR = A.SR = keep

def mix(V):
    tl = json.load(open(os.path.join(HERE, f"{V}_tl.json"))); END = tl["END"]; N = int(END * SR) + SR; out = np.zeros((N, 2))
    SC = {s["scene"]: s for s in tl["scenes"]}; SG = {s["id"]: s for s in tl["segs"]}; C = tl["cues"]
    if "mwTop" not in SC: print("no micro-journey in", V); return
    def cue(i, w, f=.5):
        if i in C and w in C[i]: return C[i][w]
        s = SG.get(i); return s["t0"] + (s["t1"] - s["t0"]) * f if s else None
    T0 = lambda i: SG[i]["t0"] if i in SG else None
    def place(o, x, t, g):
        if t is not None: place_(o, x, t, g)
    top, snk, trn, cold, frz, lid, und = (SC[k] for k in ("mwTop", "mwSink", "mwTurn", "mwCold", "mwFreeze", "mwLid", "mwUnder"))
    # ---- the dive in, the top of the lake: wind, lapping, the hum below; heat leaving: a soft hiss
    if "povDive" in SC: place(out, whoosh(2.4, False), SC["povDive"]["t0"] + .2, -6); place(out, splash(), SC["povDive"]["t1"] - .5, -10)
    bed(out, top["t0"] - .6, top["t1"] + .4, wind, -22, 1.0, .6); bed(out, top["t0"] - .4, top["t1"], lap, -19, 1.0, .5); bed(out, top["t0"], top["t1"] + .5, deep, -23, 1.2, .5)
    bed(out, top["t0"] + 1, top["t1"], bubbles, -22, 1, 1, dens=1.2)
    tSk = cue("j1e", "sink", .9); place(out, whoosh(1.8, False), tSk - .2, -6)
    # ---- the sink: deep hum, bubbles, Basil's "whee"
    bed(out, snk["t0"] - .5, snk["t1"] + .4, deep, -17, .6, .6); bed(out, snk["t0"], snk["t1"], bubbles, -17, .5, .5, dens=4)
    place(out, swoop(1.2), snk["t0"] - .1, -11); place(out, swoop(1.0, True), cue("j2c", "rises", .65), -15)
    # ---- the turn-over: outside, a slow sweep round and round
    place(out, whoosh(1.4), trn["t0"] - .5, -7); bed(out, trn["t0"], trn["t1"] + .3, wind, -25, .8, .6)
    for k in range(3): place(out, sweep(3.2), trn["t0"] + .3 + k * 3.3, -13)
    place(out, db(st(beep(1568), beep(1568)), 0), cue("j3b", "four", .45), -14)
    # ---- deep winter at the top: a colder wind, snow hush
    place(out, whoosh(1.3, False), cold["t0"] - .5, -8); bed(out, cold["t0"] - .3, cold["t1"] + .6, wind, -19, 1.0, .8, cold=1.0); bed(out, cold["t0"], cold["t1"] + .5, deep, -24, 1, .5)
    bed(out, cold["t0"], cold["t1"], lap, -24, 1, 1)
    for w_, f_ in (("three", 880), ("two", 784), ("one", 698)): place(out, st(beep(f_), beep(f_)), cue("j4a", w_, .5), -14)
    place(out, swoop(.5), cue("j4b", "ready", .5) - .3, -14); place(out, swoop(.5, True), cue("j4b", "huh", .65) - .2, -14)
    # ---- the freeze, in slow motion: frost crackle, tinkles as the rings lock, a long creak; the push-in: a soft low boom
    a, b = frz["t0"] - .2, frz["t1"] + .3; n = int((b - a) * SR); t = tt(n) + a; R = lambda x, p, q: np.clip((x - p) / (q - p), 0, 1)
    env = R(t, frz["t0"], frz["t0"] + .8) * (1 - .8 * R(t, frz["t0"] + 3.2, frz["t0"] + 5)); place(out, frost(n, 1, 70, env), a, -12); place(out, tinkles(n, 1, 4.5, env), a, -12)
    bed(out, a, b, wind, -26, .5, .8, cold=1.0); bed(out, frz["t0"] + 3, b, tinkles, -24, 1, 1, dens=.7)
    place(out, creak(2.8), frz["t0"] + .9, -13); tLook = cue("j5a", "look", .6); place(out, whoosh(1.8), tLook - .5, -8); place(out, rumble(2.0), tLook - .2, -15)
    place(out, st(plink(2093), plink(2093)), cue("j5b", "six", .2), -14); place(out, st(plop(260, .5), plop(260, .5)), cue("j5e", "sinks", .9) - .2, -14)
    # ---- the lid: wind; the block rises and floats (swoosh, plop); the lid shuts: a long zing, a deep boom; then the wind is muffled
    place(out, whoosh(1.5), lid["t0"] - .5, -7); bed(out, lid["t0"], lid["t1"] + .4, wind, -22, .6, .6, cold=.8)
    tFl = cue("j6b", "float", .4); place(out, swoop(1.1, True), tFl - .9, -12); place(out, splash(), tFl + .45, -12)
    tLid = cue("j6b", "lid", .3); place(out, zing(2.4), tLid - .7, -11); place(out, boom(2.6), tLid + 1.7, -11); place(out, creak(2.2, 130), tLid + 2.2, -17)
    # ---- under the ice: a deep quiet hum, the lake ice singing far off, slow bubbles
    place(out, whoosh(1.8, False), und["t0"] - .6, -7); bed(out, und["t0"] - .4, und["t1"] + .5, deep, -16, 1.0, .8, f0=49); bed(out, und["t0"], und["t1"], bubbles, -22, 1, 1, dens=1.0)
    k = und["t0"] + 1.2
    while k < und["t1"] - 2: place(out, pew(rng.uniform(1800, 3000), rng.uniform(300, 520), rng.uniform(.3, .6)), k, rng.uniform(-22, -17)); k += rng.uniform(2.4, 4.6)
    place(out, creak(3.0, 110), und["t0"] + 6, -20); place(out, creak(2.6, 95), und["t0"] + 17, -21)
    if "povGrow" in SC: place(out, whoosh(2.0), SC["povGrow"]["t0"] - .1, -6)
    # ---- "aha": a sparkle chime as a buddy gets the idea
    for i, w_, f in (("j1e", "heavier", .1), ("j2c", "colder", .8), ("j3b", "round", .3), ("j4d", "lighter", .3), ("j5c", "expands", .9), ("j5g", "unusual", .9), ("j6b", "float", .3), ("j6e", "blanket", .4), ("j7d", "four", .2), ("j7f", "slowly", .5), ("j7g", "cold-blooded", .4)):
        place(out, aha(), cue(i, w_, f), -11)
    # ---- after the journey: the buddies' fair test: a beep for each weighing, a splash for each block dropped in; chimes for the idea
    for w_ in ("wood", "ice", "water", "steel"):
        c = cue("k6", w_, None) if "k6" in C and w_ in C["k6"] else None
        if c: place(out, st(beep(), beep()), c + .45, -15)
    td = cue("k7", "drop", .2)
    if td:
        for j in range(3): place(out, splash(), td + j * .55 + .42, -9 - j)
        place(out, st(plop(180, .5), plop(180, .5)), td + 1.1 + .42 + 1.5, -12)   # the steel block touches the bottom
    for i, w_, f in (("k8", "oh", .5), ("k10", "less", .3), ("k11", "densest", .5), ("tryM", "less", .7)): place(out, aha(), cue(i, w_, f), -12)
    # ---- v2b: no dead silence outside the journey either: a quiet bed under the full-size scenes that have no music
    def span(a, b): return (SC[a]["t0"], SC[b]["t1"]) if a in SC and b in SC else None
    sp = span("lastQ", "lastQ")
    if sp: bed(out, sp[0] - .2, sp[1] + .2, wind, -25, .6, .6, cold=.6); bed(out, sp[0], sp[1], lap, -27, 1, 1)
    sp = span("fair", "blocks")
    if sp:
        bed(out, sp[0] - .2, sp[1] + .2, wind, -27, .6, .6); bed(out, sp[0], sp[1], deep, -30, 1, 1)
        if td: bed(out, td + .4, sp[1] + .2, lap, -22, .4, .6); bed(out, td + .6, sp[1], bubbles, -25, .5, .5, dens=1.5)
        for j, w_ in enumerate(("wood", "ice", "water", "steel")):
            c = cue("k5", w_, None) if "k5" in C and w_ in C["k5"] else None
            if c: place(out, st(plink(1320 + 180 * j, .25), plink(1320 + 180 * j, .25)), c, -20)
    sp = span("whatIf", "lakeBack")
    if sp: bed(out, sp[0] - .2, sp[1] + .2, wind, -22, .6, .6, cold=.9); bed(out, sp[0], sp[1], deep, -26, 1, 1); bed(out, SC["lakeBack"]["t0"], sp[1], lap, -24, .4, .6)
    sp = span("try", "try")
    if sp:
        bed(out, sp[0] - .2, sp[1] + .2, wind, -28, .6, .6); bed(out, sp[0], sp[1], deep, -30, 1, 1)
        tp = cue("try", "pour", None) if "try" in C and "pour" in C["try"] else None
        if tp: bed(out, tp, tp + 2.2, bubbles, -20, .2, .4, dens=6); bed(out, tp, tp + 2.2, lap, -20, .2, .4)
        tn = cue("try", "what", .1)
        if tn: bed(out, tn - .2, sp[1], tinkles, -24, .5, .8, dens=1.2); bed(out, tn - .2, sp[1], lap, -27, .5, .8)
        for i, w_, f_ in (("tryB", "above", 1760), ("tryP", "scale", 1568), ("tryM", "more", 1976)):
            c = cue(i, w_, .4)
            if c: place(out, st(plink(f_), plink(f_)), c, -16)
    if "sub" in SG: bed(out, SG["sub"]["t1"] - .3, END - .05, pad_tail, -15, .9, 1.8)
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
