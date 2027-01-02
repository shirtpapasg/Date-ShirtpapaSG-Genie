"""ep25/amb25.py: EP26 v2's sound layer ("How does the Sun make its energy?"; SCRIPT_v2_socratic.md "Look and sound"), made from the
timeline, as ep23/amb23.py (whose beds it borrows, with ep22/amb22.py's noise / filter / placing helpers).
  python ep25/amb25.py lib           makes the kit sounds the segments name that the shared library (sau/sfx) lacks: ep09_slap (Pip's paw
                                     on the binoculars), ep09_wings (a small mosquito's whine). Never overwrites a file.
  python ep25/amb25.py mix <V>       adds the STEREO layer to ep25/<V>_sfx.wav (made by build_tl25.py; it becomes stereo, 48 kHz):
    the micro-journey: in the core a deep roar with crackle and protons zooming past (whooshes), the squeeze (a rumble); the slow-motion
    crash (a slowed swoop) and each fusion flash (a deep boom), a little plink as the third and fourth nuclei join; the weighing (a beep)
    and the mass that becomes light (a boom and a shimmer); the light's maze (soft boings, the calendar's page flips); the surface (a
    porridge bubbling, no fire sounds); space (a hum, sparkle, the clock ticking until Pip stops it with a ding); Earth (birds, a breeze).
    A sparkle chime on each buddy's "aha". Outside the journey: a quiet room bed under lastQ with the candle's flicker, a soft boom on each
    joining flash; the countdown's beeps; the playground's birds; space hum under the space panels; the flare's swell; fission / fusion
    flashes (boom); the lab's hum, ITER's plasma whirr, NIF's laser volley and flash; the desert wind at the pyramid; the night crickets
    under the mosquito; a warm pad under the end card. No music.
    The layer ducks 6 dB under the voices. Idempotent: the word sounds are kept as <V>_sfx_base.wav and the layer is mixed onto them.
    18 Dec 2026 (checker, round 2: silences of .6-.75 s at six cuts): every scene's bed now reaches into the cuts on either side, so each cut
    is a crossfade (the journey's beds too: it has natural sound only, no music); the music beds (build_tl25.py's <V>_music.wav, outside the
    journey and the turn) are added here, 10 dB up and ducked 8 dB under the voices, so they run through the cuts and stay as soft as before
    under the words; a cut that is still quiet is printed as a WARNING.
  Run from workspace/sau with the heart-tts venv python (numpy, soundfile). build.sh runs both."""
import sys, os, json, importlib.util, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(HERE)
def _load(name, rel):
    sp = importlib.util.spec_from_file_location(name, os.path.join(SAU, rel)); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
A = _load("amb22", "ep22/amb22.py"); B = _load("amb23", "ep23/amb23.py")
SR = A.SR; rng = np.random.default_rng(26)
noise, band, tt, lfo, fade, db, pan, st, echo, whoosh, aha, boom, rumble, sweep, place_, bed = (A.noise, A.band, A.tt, A.lfo, A.fade, A.db, A.pan, A.st, A.echo, A.whoosh, A.aha, A.boom, A.rumble, A.sweep, A.place, A.bed)
spacehum, shimmer, roar, crackle, zip_, pssh, ding2, splat = A.spacehum, A.shimmer, A.roar, A.crackle, A.zip_, A.pssh, A.ding2, A.splat
wind, deep, bubbles, tinkles, plink, clink, beep, swoop, pad_tail = B.wind, B.deep, B.bubbles, B.tinkles, B.plink, B.clink, B.beep, B.swoop, B.pad_tail

# ---------------- beds (stereo, n samples) ----------------
def room(n, k=1.0):   # a quiet indoor air tone
    a = band(noise(n, "pink"), 70, 500) * lfo(n, .08, 61, .3); return st(a, np.roll(a, 1777)) * .35 * k
def labhum(n, k=1.0):   # the lab: mains hum and a fan
    t = tt(n); h = (np.sin(2 * np.pi * 100 * t) * .3 + np.sin(2 * np.pi * 200 * t) * .1 + np.sin(2 * np.pi * 300 * t) * .05)
    f = band(noise(n, "pink"), 200, 1600) * lfo(n, .2, 62, .3) * .5; return st(h + f, h + np.roll(f, 2222)) * .5 * k
def plasma(n, k=1.0):   # ITER's plasma: a whirring tone that rises as it heats
    t = tt(n); f = 110 + 90 * t / max(t[-1], 1e-6); ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) * .4 + np.sin(2.02 * ph) * .2 + np.sin(3.01 * ph) * .1) * (1 + .3 * np.sin(2 * np.pi * 7 * t))
    w = band(noise(n), 900, 4000) * lfo(n, .5, 63, .6) * .25; return st(y + w, np.roll(y, 300) + np.roll(w, 1500)) * .5 * k
def crickets(n, k=1.0):   # night: soft cricket chirps, left and right
    out = np.zeros((n, 2)); t0 = rng.uniform(0, .5)
    while t0 < n / SR - .4:
        m = int(.045 * SR); u = tt(m); y = np.sin(2 * np.pi * 4300 * u) * np.sin(np.pi * u / .045) ** 2 * .18
        for j in range(3):
            s = int((t0 + j * .07) * SR)
            if s + m < n: out[s:s + m] += pan(y, rng.choice([-.6, .6]))
        t0 += rng.uniform(.5, 1.3)
    return out * k
_BIRDS = None
def birds(n, k=1.0):   # the shared library's birdsong, looped
    global _BIRDS
    if _BIRDS is None:
        y, r = sf.read(os.path.join(SAU, "sfx", "ep08_birds.wav")); y = y if y.ndim == 1 else y.mean(1); _BIRDS = np.interp(np.arange(int(len(y) * SR / r)) / SR, np.arange(len(y)) / r, y)
    y = np.resize(_BIRDS, n); return st(y, np.roll(y, int(.37 * SR))) * .6 * k
def ticks(n, k=1.0, rate=2.0):   # a clock ticking
    out = np.zeros((n, 2)); m = int(.03 * SR); u = tt(m); y = band(noise(m), 2500, 7000) * np.exp(-u * 160) * .7 + np.sin(2 * np.pi * 2900 * u) * np.exp(-u * 120) * .3
    for j in range(int(n / SR * rate)):
        s = int(j / rate * SR)
        if s + m < n: out[s:s + m] += pan(y * (1 if j % 2 else .7), .2)
    return out * k
def porridge(n, k=1.0):   # the Sun's surface: slow, deep blups (convection), never a fire's crackle
    out = np.zeros((n, 2)); t0 = rng.uniform(0, .3)
    while t0 < n / SR - .5:
        d = rng.uniform(.18, .32); m = int(d * SR); u = tt(m); f = rng.uniform(120, 260) * (1 + .9 * u / d)
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * u / d) ** 2 * rng.uniform(.25, .5); s = int(t0 * SR); out[s:s + m] += pan(y, rng.uniform(-.7, .7)); t0 += rng.uniform(.15, .45)
    lo = band(noise(n, "brown"), 30, 200) * lfo(n, .2, 64, .5); return (out + st(lo, np.roll(lo, 999)) * .5) * k
def zoomers(n, k=1.0, rate=1.6):   # protons zooming past: quick whooshes left and right
    out = np.zeros((n, 2)); t0 = rng.uniform(0, .4)
    while t0 < n / SR - .8:
        x = whoosh(rng.uniform(.35, .7), bool(rng.integers(0, 2))) * rng.uniform(.5, 1); s = int(t0 * SR); m = min(len(x), n - s); out[s:s + m] += x[:m]; t0 += rng.exponential(1 / rate) + .15
    return out * k
def boings(n, k=1.0, rate=2.4):   # light bouncing through the crowd: soft little boings
    out = np.zeros((n, 2)); t0 = rng.uniform(0, .3)
    while t0 < n / SR - .5:
        x = plink(rng.uniform(700, 1500), .25); x = pan(x, rng.uniform(-.8, .8)); s = int(t0 * SR); m = min(len(x), n - s); out[s:s + m] += x[:m] * rng.uniform(.4, .9); t0 += rng.exponential(1 / rate) + .08
    return out * k

# ---------------- one-shots ----------------
def slap(d=.5):   # a paw coming down on the binoculars: a dull thump and a little rattle
    n = int(d * SR); t = tt(n); y = np.sin(2 * np.pi * (170 - 60 * np.clip(t / .08, 0, 1)) * t) * np.exp(-t * 26) * .9 + band(noise(n), 900, 5000) * np.exp(-t * 45) * .5
    return y + band(noise(n), 2500, 7000) * np.exp(-((t - .07) * 60) ** 2) * .15
def wings(d=1.8):   # a small mosquito's whine, drifting
    n = int(d * SR); t = tt(n); f = 600 * (1 + .03 * np.sin(2 * np.pi * 3.3 * t) + .02 * np.sin(2 * np.pi * 7.1 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) * .5 + np.sin(2 * ph) * .3 + np.sin(3 * ph) * .15) * (.7 + .3 * np.sin(2 * np.pi * 11 * t)); return y * np.sin(np.pi * t / d) ** .8 * .5
def volley(d=1.3):   # NIF: many beams firing at once, converging (a bright zap cluster that narrows)
    n = int(d * SR); t = tt(n); y = np.zeros(n)
    for j in range(9):
        f0 = 2600 + 140 * j; s = int(j * .035 * SR); m = n - s; u = tt(m); f = f0 * (1 - .55 * np.clip(u / .5, 0, 1)); y[s:] += np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 4.5) * .09
    return pan(y + band(noise(n), 3000, 9000) * np.exp(-t * 6) * .12, np.linspace(-.8, .1, n))
def blip(f=1046): n = int(.12 * SR); t = tt(n); return np.sin(2 * np.pi * f * t) * np.sin(np.pi * t / .12) ** .5 * .4
def jingle(notes=(1047, 1319, 1568, 2093), gap=.11, ring=.7):   # 18 Dec 2026: a bright little "ta-da" (plinks up a chord), stereo
    n = int((gap * len(notes) + ring) * SR); out = np.zeros((n, 2))
    for j, f in enumerate(notes):
        x = plink(f, ring); x = np.asarray(x); x = x.mean(1) if x.ndim == 2 else x; s0 = int(j * gap * SR); m = min(len(x), n - s0)
        out[s0:s0 + m] += pan(x[:m], -.5 + j / max(1, len(notes) - 1))
    return out
_LIB = {}
def libsfx(name):   # a sound from the shared library (sau/sfx), mono at SR
    if name not in _LIB:
        y, r = sf.read(os.path.join(SAU, "sfx", name + ".wav")); y = y if y.ndim == 1 else y.mean(1); _LIB[name] = np.interp(np.arange(int(len(y) * SR / r)) / SR, np.arange(len(y)) / r, y)
    return _LIB[name]

def lib():
    """the kit sounds the segments name that the shared library lacks (mono, 48 kHz; build_tl25 resamples); never overwrites a file"""
    D = os.path.join(SAU, "sfx"); os.makedirs(D, exist_ok=True)
    for name, y in (("ep09_slap", slap()), ("ep09_wings", wings())):
        f = os.path.join(D, name + ".wav")
        if not os.path.exists(f): y = np.asarray(y); y = y.mean(1) if y.ndim == 2 else y; sf.write(f, (y / (np.max(np.abs(y)) + 1e-9) * .7).astype(np.float32), SR); print("made", name)

def mix(V):
    tl = json.load(open(os.path.join(HERE, f"{V}_tl.json"))); END = tl["END"]; N = int(END * SR) + SR; out = np.zeros((N, 2))
    SC = {s["scene"]: s for s in tl["scenes"]}; SG = {s["id"]: s for s in tl["segs"]}; C = tl["cues"]
    def cue(i, w, f=.5):
        if i in C and w in C[i]: return C[i][w]
        s = SG.get(i); return s["t0"] + (s["t1"] - s["t0"]) * f if (s and f is not None) else None
    T0 = lambda i: SG[i]["t0"] if i in SG else None
    T1 = lambda i: SG[i]["t1"] if i in SG else None
    def place(o, x, t, g):
        if t is not None: place_(o, x, t, g)
    SCL = tl["scenes"]; KS = {s["scene"]: k for k, s in enumerate(SCL)}
    def xa(name, d=.6):   # 18 Dec 2026 (round 2): a scene's bed starts d before the middle of the cut into it ...
        k = KS[name]; return (SCL[k - 1]["t1"] + SCL[k]["t0"]) / 2 - d if k else SCL[k]["t0"]
    def xb(name, d=.6):   # ... and ends d after the middle of the cut out of it: with fades of about .7 s (squared), every cut is a crossfade that barely dips
        k = KS[name]; return (SCL[k]["t1"] + SCL[k + 1]["t0"]) / 2 + d if k + 1 < len(SCL) else SCL[k]["t1"]
    def bedS(name, fn, g, fi=.8, fo=.8, a=None, b=None, **kw):   # a bed over a whole scene and into the cuts on either side, if the scene is in this video
        if name in SC: bed(out, min(xa(name), SC[name]["t0"] + (a or 0)), max(xb(name), SC[name]["t1"] + (b or 0)), fn, g, fi, fo, **kw)
    def mono(x): return st(x, x)
    # ================= the micro-journey =================
    if "povDive" in SC: place(out, whoosh(2.2, False), SC["povDive"]["t0"] + .3, -9)
    if "jG" in SG: place(out, whoosh(1.2), T0("jG") - .35, -8); place(out, jingle(), T0("jG") + .5, -2)   # 18 Dec 2026: the pop back home is heard
    if "mwCore" in SC:   # the core: a deep roar, crackle, protons zooming past; the squeeze
        c = SC["mwCore"]; bed(out, c["t0"] - .4, xb("mwCore"), roar, -21, 1.2, .7); bed(out, c["t0"], c["t1"], crackle, -24, 1, .6, dens=55)
        bed(out, c["t0"], xb("mwCore"), deep, -19, 1, .7, f0=46); bed(out, c["t0"] + .6, c["t1"] - .2, zoomers, -17, .5, .5)
        place(out, rumble(2.0), cue("j1d", "squeezed", .7), -12); place(out, mono(blip(1568)), cue("j1b", "fifteen", .1), -16)
    if "mwFuse" in SC:   # the crash in slow motion; each fusion flash a deep boom
        c = SC["mwFuse"]; bed(out, xa("mwFuse"), xb("mwFuse"), roar, -24, .7, .7); bed(out, xa("mwFuse"), xb("mwFuse"), deep, -20, .7, .7, f0=46)
        bed(out, c["t0"], c["t1"], crackle, -28, .6, .6, dens=40)
        j2, j2f = SG.get("j2"), SG.get("j2f")
        if j2:
            T1_ = j2["t0"] + (j2["t1"] - j2["t0"]) * .6; place(out, swoop(1.4), j2["t0"] + .2, -12); place(out, boom(2.8), T1_ - .05, -8); place(out, mono(blip(784)), j2["t0"] + .3, -18)
        if j2f:
            f0, fd = j2f["t0"], j2f["t1"] - j2f["t0"]
            for x in (.2, .46): place(out, plink(1760 if x < .3 else 2093, .4), f0 + fd * x, -12)
            place(out, boom(2.8), f0 + fd * .72 - .05, -8)
        for i, w_ in (("j2e", "count"), ("s2e", "count")): place(out, mono(blip(1175)), cue(i, w_, None) if i in C and w_ in C[i] else None, -18)
    if "mwMass" in SC:   # the weighing; the missing mass becomes light
        c = SC["mwMass"]; bed(out, xa("mwMass"), xb("mwMass", .8), roar, -27, .7, 1.2); bed(out, xa("mwMass"), xb("mwMass"), deep, -22, .7, .7, f0=46)   # the roar fades as the light leaves
        for i in ("j3a", "s3a"): place(out, mono(beep(1320)), cue(i, "weigh", None) if i in C and "weigh" in C[i] else None, -15)
        for i in ("j3c", "s3c"): place(out, zip_(.8), cue(i, "look", None) if i in C and "look" in C[i] else None, -18)
        for i in ("j3e", "s3e"):
            te = cue(i, "energy", None) if i in C and "energy" in C[i] else None
            if te: place(out, boom(3.0), te - .05, -9); bed(out, te + .2, c["t1"] + .3, shimmer, -18, .4, .8)
    if "mwOut" in SC:   # the maze: soft boings; the calendar's pages
        c = SC["mwOut"]; place(out, whoosh(1.2), c["t0"] - .4, -10); bed(out, c["t0"], c["t1"], boings, -19, .5, .8); bed(out, xa("mwOut"), xb("mwOut"), deep, -24, .7, .7, f0=52)
        for w_ in ("bump", "bounce"): place(out, plink(980 if w_ == "bump" else 1320, .35), cue("j4b", w_, None) if "j4b" in C and w_ in C["j4b"] else None, -11)
        for w_ in ("thousand", "ten", "hundred"): place(out, pssh(.45), cue("j4d", w_, None) if "j4d" in C and w_ in C["j4d"] else None, -10)
    if "mwSurf" in SC:   # the surface: porridge-like bubbling, a low churn (no flames, no crackle)
        c = SC["mwSurf"]; place(out, whoosh(1.6, True), c["t0"] - .3, -9); bed(out, xa("mwSurf"), xb("mwSurf"), porridge, -16, .7, .7); bed(out, xa("mwSurf"), xb("mwSurf"), deep, -24, .7, .7, f0=40)
    if "mwSpace" in SC:   # space: hum and sparkle; the clock ticks from "Start the clock" to "Stop the clock"; planets whoosh by
        c = SC["mwSpace"]; place(out, whoosh(1.8, True), c["t0"] - .3, -8); bed(out, xa("mwSpace"), xb("mwSpace", .9), spacehum, -20, .7, 1.2); bed(out, c["t0"], c["t1"], shimmer, -21, 1, .8)   # space fades as the clouds part
        ts, tp = cue("j6a", "start", None) if "j6a" in C and "start" in C["j6a"] else None, cue("j6c", "stop", None) if "j6c" in C and "stop" in C["j6c"] else None
        if ts and tp and tp > ts: bed(out, ts + .3, tp + .2, ticks, -17, .1, .1)
        if tp: place(out, ding2(1568), tp + .1, -9)
        for w_ in ("mercury", "venus"): place(out, whoosh(.9), cue("j6b", w_, None) if "j6b" in C and w_ in C["j6b"] else None, -9)
    if "mwEarth" in SC:   # Earth: a breeze and birds
        c = SC["mwEarth"]; place(out, whoosh(1.6, False), c["t0"] - .4, -9); e1 = xb("povPop") if "povPop" in KS else c["t1"] + 1.1   # the birds and breeze carry on through the pop home
        bed(out, xa("mwEarth"), e1, birds, -20, .7, .8); bed(out, xa("mwEarth"), e1, wind, -26, .7, .8)
        place(out, mono(plink(1568)), cue("j7c", "leaf", None) if "j7c" in C and "leaf" in C["j7c"] else None, -14); place(out, zip_(1.0), cue("j7d", "panel", None) if "j7d" in C and "panel" in C["j7d"] else None, -17)
        bed(out, *(lambda x: (x, x + 2.4) if x else (0, 0))(cue("j7b", "warms", None) if "j7b" in C and "warms" in C["j7b"] else None), shimmer, -19, .4, .8)
    # "aha": a sparkle chime as a buddy works it out
    for i, w_ in (("j2b", "stuck"), ("s2b", "stuck"), ("j2d", "join"), ("j2g", "one"), ("s2g", "one"), ("j3c", "missing"), ("s3c", "missing"), ("j3e", "shines"), ("s3e", "shines"),
                  ("j4b", "maze"), ("j5b", "glows"), ("j6c", "eight"), ("j7d", "electricity"), ("momoA", "maybe"), ("vs2", "hydrogen"), ("labB", "heat"), ("turnB", "pyramids"), ("tryM", "heat"), ("safeM", "burn")):
        place(out, aha(), cue(i, w_, None) if i in C and w_ in C[i] else None, -13)
    # ================= the rest of the episode =================
    if "coldOpen" in SC:   # 18 Dec 2026: the playground is never silent between the lines (birds and a breeze); space hums under the two questions
        bedS("coldOpen", birds, -23, .6, .6, b=.4); bedS("coldOpen", wind, -29, .6, .6, b=.4); tq = T0("hookQ")
        if tq: bed(out, tq - .3, T1("hookQ") + .4, spacehum, -23, .4, .6)
    if "lastQ" in SC:   # a quiet room; the candle's soft flicker until it goes out; a soft boom on each joining flash, a crack on each split
        bedS("lastQ", room, -24, .6, .6); tA, tO = T0("pipA"), cue("pipA", "out", None) if "pipA" in C and "out" in C["pipA"] else None
        if tA and tO: bed(out, tA - .3, tO + .3, crackle, -27, .3, .3, dens=18)
        ts = cue("basilB", "splits", None) if "splits" in C.get("basilB", {}) else None
        if ts: place(out, splat(), ts + .45, -18)
        tj, tj2 = (cue("momoA", "joining", None) if "joining" in C.get("momoA", {}) else None), (cue("momoA", "join", None) if "join" in C.get("momoA", {}) else None)
        if tj: place(out, boom(2.0), tj + 1.1, -15)
        if tj2: place(out, boom(2.0), tj2 + .5, -15)
    if "countdown" in SC:
        for w_, f_ in (("three", 880), ("two", 988), ("one", 1175)): place(out, mono(beep(f_)), cue("ready", w_, None) if w_ in C.get("ready", {}) else None, -12)
        place(out, whoosh(1.0), cue("ready", "go", None) if "go" in C.get("ready", {}) else None, -9)
    if "playground" in SC: bedS("playground", birds, -24, .6, .6); bedS("playground", wind, -30, .6, .6)
    if "eyes" in SC:
        bedS("eyes", birds, -27, .6, .6); bedS("eyes", wind, -30, .6, .6); tw = cue("safeM", "warm", None) if "warm" in C.get("safeM", {}) else None
        if tw: bed(out, tw, tw + 2.0, shimmer, -18, .3, .8)
        tb = cue("safeM", "burn", None) if "burn" in C.get("safeM", {}) else None
        if tb: bed(out, tb, tb + 1.4, A.fizz, -16, .1, .6)
        tg = cue("safeM", "gather", None) if "gather" in C.get("safeM", {}) else None
        if tg: place(out, zip_(.9), tg - .1, -16)
    for nm, seg in (("worldUS", ("us2", "us2s")), ("worldIN", ("in2",))):
        if nm in SC:
            s0 = next((T0(i) for i in seg if T0(i)), None)
            if s0: bed(out, s0 - .3, xb(nm), spacehum, -24, .6, .7)
            bed(out, xa(nm), (s0 or SC[nm]["t1"]) + .3, room, -26, .7, .6)   # 18 Dec 2026 (round 2): a soft air under the map, from the cut (it was silent before space)
    if "worldUS" in SC:
        for i in ("us2", "us2s"):
            tf_ = cue(i, "flew", None) if "flew" in C.get(i, {}) else None
            if tf_: place(out, whoosh(1.6, False), tf_ - .2, -12)
    if "worldIN" in SC:
        tbu = cue("in2", "bursts", None) if "bursts" in C.get("in2", {}) else None
        if tbu: env_n = int(2.4 * SR); e = np.sin(np.pi * np.clip(tt(env_n) / 2.4, 0, 1)) ** 1.5; place(out, roar(env_n, 1.0, e), tbu - .1, -17)
        tt_ = cue("in2", "tiny", None) if "tiny" in C.get("in2", {}) else None
        if tt_: bed(out, tt_, tt_ + 1.8, tinkles, -18, .1, .4, dens=5)
    if "versus" in SC:
        bedS("versus", room, -26, .6, .6); bedS("versus", spacehum, -30, .8, .8)
        te = cue("vs5", "energy", None) if "energy" in C.get("vs5", {}) else None
        if te: place(out, boom(2.6), te + .1, -11)
        tsp, tjo = (cue("vs2", "splits", None) if "splits" in C.get("vs2", {}) else None), (cue("vs2", "joins", None) if "joins" in C.get("vs2", {}) else None)
        if tsp: place(out, whoosh(.8), tsp - .3, -14)
        if tjo: place(out, whoosh(.8, False), tjo - .3, -14)
    if "lab" in SC:
        bedS("lab", labhum, -29, .8, .8); t4, tq = T0("lab4"), T0("labQ")
        if t4 and tq: bed(out, t4 + 1, tq + 1, plasma, -24, 1.2, 1.0)
        tl_, tf_ = (cue("lab7", "lasers", None) if "lasers" in C.get("lab7", {}) else None), (cue("lab7", "first", None) if "first" in C.get("lab7", {}) else None)
        if tl_: place(out, volley(1.4), tl_ - .05, -13)
        if tf_: place(out, boom(2.4), tf_, -11)
        tp = cue("lab8", "plug", None) if "plug" in C.get("lab8", {}) else None
        if tp: place(out, mono(B.clink()), tp + .3, -16)
    if "turn" in SC:
        tp, tb = T0("turnP"), T0("turnB")
        if tp: bed(out, tp - .3, (tb or SC["turn"]["t1"]) + .2, spacehum, -23, .6, .6)
        bed(out, xa("turn"), (tp or SC["turn"]["t1"]) + .3, wind, -27, .7, .6)   # 18 Dec 2026 (round 2): a breeze under "the sunshine on my face", from the cut
        if tp: place(out, zip_(1.2), (cue("turnP", "eight", None) if "eight" in C.get("turnP", {}) else tp) + .1, -17)
        tbo = cue("turnP", "bouncing", None) if "bouncing" in C.get("turnP", {}) else None
        if tbo: bed(out, tbo - .6, tbo + 1.2, boings, -20, .2, .4, rate=5)
        if tb: bed(out, tb - .2, SC["turn"]["t1"] + .3, wind, -22, .4, .6)
    if "recap" in SC: bedS("recap", room, -29, .6, .6)
    if "try" in SC: bedS("try", birds, -29, .6, .6); bedS("try", room, -30, .6, .6)
    if "think" in SC: bedS("think", crickets, -20, 1, 1, b=.9); bedS("think", room, -27, 1, 1, b=.9)   # 18 Dec 2026 (round 2): the room 3 dB up (was -30)
    if "close" in SC:   # 18 Dec 2026: a quiet room under the summary (no dead air between the lines), and a soft rise into "Now you know!"
        bedS("close", room, -24, .6, .6, a=-.6, b=.6); place(out, whoosh(1.3), SC["close"]["t0"] - .95, -13)   # 18 Dec 2026 (round 2): the rise fills the cut (was 1.0 s at -.55)
        tj = cue("closeP", "just", None) if "just" in C.get("closeP", {}) else None
        if tj: bed(out, tj - .2, SC["close"]["t1"] + .3, birds, -24, .6, .6)
    if "nyk" in SG:   # the line before "Now you know!" (closeP, or a Short's "watch") rises into it: no dead air
        ids = [x["id"] for x in tl["segs"]]; k = ids.index("nyk"); pv = tl["segs"][k - 1]["t1"] if k else None
        if pv and T0("nyk") - pv > .3: bed(out, pv - .3, T0("nyk") + .4, shimmer, -18, .3, .4); place(out, whoosh(1.2, True), T0("nyk") - 1.2, -12)
    if "qcard" in SC: bedS("qcard", shimmer, -21, .3, .5, b=.6); bedS("qcard", spacehum, -25, .4, .6)   # a Short's opening question card; 18 Dec 2026 (round 2): space hums under it, as under the episode's questions
    if "watchS" in SC: bedS("watchS", spacehum, -26, .6, .6)   # 18 Dec 2026 (round 2): a Short's "watch the full episode" card is never silent
    if "povDive" in SC: place(out, whoosh(1.0, True), SC["povDive"]["t0"] - .75, -13)   # a rise into the dive
    if "sub" in SG: bed(out, SG["sub"]["t1"] - .3, END - .05, pad_tail, -15, .9, 1.8)
    # 18 Dec 2026: no dead air between the turn and the Textbook links, Try this and Think about it, "Now you know!" and the subscribe card
    for a_, b_ in (("turnB", "tb"), ("tryM", "think"), ("nyk", "sub")):
        ta, tb_ = T1(a_), T0(b_)
        if ta is None or tb_ is None or tb_ - ta < .3: continue
        if a_ == "turnB": bed(out, ta - .2, tb_ + .4, shimmer, -19, .3, .5); place(out, whoosh(1.0), ta + .05, -12); place(out, jingle((1319, 1568, 2093), .1, .6), tb_ - .45, -11)
        if a_ == "tryM": bed(out, ta - .3, tb_ + .2, crickets, -18, .5, .3); place(out, whoosh(1.2, False), ta + .05, -12); place(out, mono(libsfx("ep09_wings")[:int(1.2 * SR)]), ta + .4, -16)
        if a_ == "nyk": place(out, jingle((1047, 1319, 1568, 2093, 2637), .09, .8), T0("nyk") + .15, -8); bed(out, ta, tb_ + .5, tinkles, -12, .1, .5, dens=7); place(out, mono(libsfx("ep05_kids")[:int(2.2 * SR)]), ta + .1, -13)
    # ---- duck the layer under the voices (6 dB), smoothly
    vf = os.path.join(HERE, f"{V}_voice.wav"); v, vsr = sf.read(vf); v = v if v.ndim == 1 else v.mean(1)
    hop = vsr // 50; e = np.array([np.sqrt(np.mean(v[i:i + hop] ** 2)) for i in range(0, len(v), hop)]); vo = (e > .01).astype(float)
    kk = np.ones(25) / 25; act = np.clip(np.convolve(vo, kk, "same") * 2, 0, 1); g = 10 ** (-6 * act / 20)
    gg = np.interp(tt(N), np.arange(len(g)) / 50, g); out *= gg[:, None]
    out = .95 * np.tanh(db(out, 2) / .95)
    # ---- 18 Dec 2026 (checker, round 2): the music beds (<V>_music.wav from build_tl25.py), 10 dB up and ducked 8 dB under the voices. The duck
    #      holds through the short pauses (voice within .2 s either side) and lifts in the longer ones, so the music runs through the cuts
    #      (mixed in flat it sat about 28 dB under the voices, and the cuts read as silence) and stays about as soft as before under the words
    mf = os.path.join(HERE, f"{V}_music.wav"); mus = np.zeros(0)
    if os.path.exists(mf):
        m, msr = sf.read(mf); m = m if m.ndim == 1 else m.mean(1); m = np.interp(np.arange(min(N, int(len(m) * SR / msr))) / SR, np.arange(len(m)) / msr, m)
        hold = (np.convolve(vo, np.ones(21), "same") > 0).astype(float); dk = np.convolve(hold, np.ones(13) / 13, "same")   # .42 s hold, a .26 s ramp
        gm = 10 ** ((10 - 8 * dk) / 20); mus = m * np.interp(tt(len(m)), np.arange(len(gm)) / 50, gm)
    # ---- onto the word sounds (kept as <V>_sfx_base.wav, so running this again gives the same file)
    sfx_f = os.path.join(HERE, f"{V}_sfx.wav"); real = os.path.realpath(sfx_f); base = real[:-4] + "_base.wav"
    info = sf.info(real)
    if info.channels == 1 and (not os.path.exists(base) or os.path.getmtime(real) > os.path.getmtime(base)): import shutil; shutil.copyfile(real, base)
    s, ssr = sf.read(base); s = s if s.ndim == 1 else s.mean(1)
    s48 = np.interp(np.arange(int(len(s) * SR / ssr)) / SR, np.arange(len(s)) / ssr, s); L = max(len(s48), N); mixd = np.zeros((L, 2))
    mixd[:len(s48)] += s48[:, None]; mixd[:N] += out; mixd[:len(mus)] += mus[:, None]; mixd = np.clip(mixd[:int(END * SR)], -.98, .98)
    sf.write(real, mixd.astype(np.float32), SR, subtype="PCM_16"); print("sound layer mixed into", real, round(END, 2), "s", "with the music track" if len(mus) and np.any(mus) else "")
    # ---- 18 Dec 2026 (round 2): every cut between two scenes should carry some sound (render25.sh plays this track 6 dB down): flag a cut
    #      with .4 s or more under -45 dBFS here (about -51 dB in the final mix); check.sh lists the final files' silences
    w = int(.05 * SR)
    for k in range(1, len(SCL)):
        a_, b_ = SCL[k - 1]["t1"], SCL[k]["t0"]
        if b_ - a_ < .3: continue
        x = mixd[int(a_ * SR):int(b_ * SR)].mean(1); q = [20 * np.log10(np.sqrt(np.mean(x[i:i + w] ** 2)) + 1e-9) < -45 for i in range(0, len(x) - w + 1, w)]
        run = max((len(r) for r in "".join("1" if z else "0" for z in q).split("0")), default=0) * .05
        if run >= .4: print(f"WARNING quiet cut {SCL[k - 1]['scene']} -> {SCL[k]['scene']} at {a_:.2f}-{b_:.2f} s: {run:.2f} s under -45 dBFS")

if __name__ == "__main__":
    lib() if sys.argv[1] == "lib" else mix(sys.argv[2])
