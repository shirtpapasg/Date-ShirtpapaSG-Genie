"""ep26/amb26.py: EP27 v2's sound layer ("How does a mosquito find you?"; SCRIPT_v2_socratic.md "Look and sound"), made from the
timeline, as ep25/amb25.py (it borrows ep22/amb22.py's noise / filter / placing helpers and ep23/amb23.py's water beds).
  python ep26/amb26.py lib           makes the kit sounds the segments name that the shared library (sau/sfx) lacks, with the kits' own
                                     code and seeds: ep09_buzz and ep09_swarm (ep09/sfx_ep09.py), ep06_slurp (ep06/sfx_ep06.py), ep07_sniff
                                     and ep07_exhale (ep07/sfx_ep07.py). Never overwrites a file.
  python ep26/amb26.py mix <V>       adds the STEREO layer to ep26/<V>_sfx.wav (made by build_tl26.py; it becomes stereo, 48 kHz):
    the journey: the dive (a deep swell); the flowerpot plate (water lapping, slow drips echoing round a giant world); the splash (a rumble,
    then bubbles); under the water (a murky low hum and bubbles, a wriggle swish); the emergence in slow motion (a slowed swoop, a soft boom,
    then the mosquito's own whine); outside (a breeze, birds, our whine); the hunt (slow giant breaths under the blue curls); the arm (a
    heartbeat, a warm shimmer, a rumble as the skin fills the screen); the pop back to normal size. A sparkle chime on each buddy's "aha".
    Outside the journey: the afternoon corridor (birds, a room tone), last time's night (crickets), the countdown's beeps, the maps' soft hum,
    a little traffic under the ERP question, a warm pad under the end card. No music under the NEA cards (the segments' beds handle music).
    The layer ducks 6 dB under the voices. Idempotent: the word sounds are kept as <V>_sfx_base.wav and the layer is mixed onto them.
  Run from workspace/sau with the heart-tts venv python (numpy, soundfile). build.sh runs both."""
import sys, os, json, wave, importlib.util, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(HERE)
def _load(name, rel):
    sp = importlib.util.spec_from_file_location(name, os.path.join(SAU, rel)); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
A = _load("amb22", "ep22/amb22.py"); B = _load("amb23", "ep23/amb23.py")
SR = A.SR; rng = np.random.default_rng(27)
noise, band, tt, lfo, fade, db, pan, st, echo, whoosh, aha, boom, rumble, place_, bed = (A.noise, A.band, A.tt, A.lfo, A.fade, A.db, A.pan, A.st, A.echo, A.whoosh, A.aha, A.boom, A.rumble, A.place, A.bed)
spacehum, shimmer, zip_, pssh, ding2 = A.spacehum, A.shimmer, A.zip_, A.pssh, A.ding2
wind, lap, deep, bubbles, plink, beep, swoop, splash, pad_tail = B.wind, B.lap, B.deep, B.bubbles, B.plink, B.beep, B.swoop, B.splash, B.pad_tail

# ---------------- beds (stereo, n samples) ----------------
def room(n, k=1.0):   # a quiet indoor air tone
    a = band(noise(n, "pink"), 70, 500) * lfo(n, .08, 61, .3); return st(a, np.roll(a, 1777)) * .35 * k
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
def whine(n, k=1.0, f0=610, drift=.6):   # one mosquito's wings, close by: a thin whine that wanders left and right (wing beat ~600 Hz)
    t = tt(n); w = lfo(n, .35, 71, 1.0); f = f0 * (1 + .035 * np.sin(2 * np.pi * 3.1 * t) + .025 * (w - .5) * 2); ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) * .5 + np.sin(2 * ph) * .28 + np.sin(3 * ph) * .14 + np.sin(4 * ph) * .06) * (.75 + .25 * np.sin(2 * np.pi * 9 * t))
    y = y * (.55 + .45 * lfo(n, .25, 72, 1.0)); p = np.sin(2 * np.pi * .11 * t + 1.3) * drift; return pan(y * .5, p) * k
def murk(n, k=1.0):   # under the water: a muffled low hum, slow and heavy
    t = tt(n); lo = band(noise(n, "brown"), 25, 220) * lfo(n, .09, 73, .7); h = np.sin(2 * np.pi * 52 * t) * .25 * lfo(n, .05, 74, .5)
    hi = band(noise(n, "pink"), 300, 900) * .06 * lfo(n, .2, 75, .8); return st(lo + h + hi, np.roll(lo, 1500) + h + np.roll(hi, 700)) * .6 * k
def drips(n, k=1.0, rate=.8):   # big slow drops echoing round a giant world
    out = np.zeros((n, 2)); t0 = rng.uniform(.2, .8)
    while t0 < n / SR - 1.0:
        y = echo(plink(rng.uniform(850, 1500), .45), .21, .35, 4) * rng.uniform(.5, 1); s = int(t0 * SR); m = min(len(y), n - s)
        out[s:s + m] += pan(y[:m], rng.uniform(-.7, .7)); t0 += rng.exponential(1 / rate) + .5
    return out * k
def breaths(n, k=1.0, period=3.8):   # a giant someone breathing slowly: a soft in, a stronger out (the blue curls)
    t = tt(n); ph = (t % period) / period; inh = np.clip(np.sin(np.pi * np.clip(ph / .42, 0, 1)), 0, 1) ** 2 * (ph < .42)
    exh = np.clip(np.sin(np.pi * np.clip((ph - .45) / .5, 0, 1)), 0, 1) ** 1.5 * (ph >= .45)
    a = band(noise(n, "pink"), 350, 1900) * inh * .5 + band(noise(n, "pink"), 180, 1200) * exh * .9 + band(noise(n, "brown"), 60, 300) * exh * .5
    return st(a, np.roll(a, 900)) * .7 * k
def heartbeat(n, k=1.0, bpm=78):   # inside the warm arm: lub-dub, felt more than heard
    out = np.zeros(n); per = 60 / bpm; m = int(.25 * SR); u = tt(m)
    th = lambda f, a: np.sin(2 * np.pi * f * u * (1 - .3 * u / .25)) * np.exp(-u * 18) * a
    for j in range(int(n / SR / per) + 1):
        for off, a in ((0, 1.0), (.26, .7)):
            s = int((j * per + off) * SR)
            if s + m < n: out[s:s + m] += th(58, a) + th(95, a * .3)
    return st(out, out) * .9 * k
def traffic(n, k=1.0):   # a road in the distance: a soft rolling hum with slow swells
    a = band(noise(n, "brown"), 40, 650) * (.4 + .6 * lfo(n, .15, 76, 1.0)); b = band(noise(n, "pink"), 600, 2400) * .12 * lfo(n, .3, 77, 1.0)
    return st(a + b, np.roll(a, 2500) + np.roll(b, 900)) * .55 * k

def ticks(n, k=1.0, rate=1.0):   # a wall clock ticking
    out = np.zeros((n, 2)); m = int(.03 * SR); u = tt(m); y = band(noise(m), 2500, 7000) * np.exp(-u * 160) * .7 + np.sin(2 * np.pi * 2900 * u) * np.exp(-u * 120) * .3
    for j in range(int(n / SR * rate)):
        s = int(j / rate * SR)
        if s + m < n: out[s:s + m] += pan(y * (1 if j % 2 else .7), .2)
    return out * k

# ---------------- one-shots ----------------
def swish(d=.5):   # a larva's wriggle through water
    n = int(d * SR); t = tt(n); y = band(noise(n, "pink"), 250, 1400) * np.sin(np.pi * t / d) ** 2 * (1 + .6 * np.sin(2 * np.pi * 7 * t)) * .5; return pan(y, np.linspace(-.5, .5, n))
def flyby(d=1.6):   # a mosquito zooming past: the whine rises as it comes and falls as it goes (Doppler), left to right
    n = int(d * SR); t = tt(n); f = 640 * (1 + .12 * np.tanh((d / 2 - t) * 4)); ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) * .5 + np.sin(2 * ph) * .3 + np.sin(3 * ph) * .12) * np.exp(-((t - d / 2) / (d / 4)) ** 2) * .6; return pan(y, np.linspace(-.9, .9, n))

def lib():
    """the kit sounds the segments name that the shared library lacks, made by the kits' own functions with the seeds their own __main__ uses
    (mono, 44.1 kHz int16, like the originals); never overwrites a file"""
    D = os.path.join(SAU, "sfx"); os.makedirs(D, exist_ok=True)
    def wr(name, y, sr):
        f = os.path.join(D, name + ".wav")
        if os.path.exists(f): return
        with wave.open(f, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())
        print("made", name)
    k9 = _load("sfx_ep09", "ep09/sfx_ep09.py"); names9 = list(k9.ALL)
    for nm in ("buzz", "swarm"): wr("ep09_" + nm, k9.ALL[nm](np.random.default_rng(900 + names9.index(nm))), k9.SR)
    k6 = _load("sfx_ep06", "ep06/sfx_ep06.py"); order6 = ("clink", "chomp", "squish", "gurgle", "slurp", "plop", "flush")
    wr("ep06_slurp", k6.slurp(np.random.default_rng(600 + order6.index("slurp"))), k6.SR)
    k7 = _load("sfx_ep07", "ep07/sfx_ep07.py")
    for nm in ("sniff", "exhale"): wr("ep07_" + nm, k7.SOUNDS[nm](np.random.default_rng(sum(map(ord, nm)) + 7)), k7.SR)

def mix(V):
    tl = json.load(open(os.path.join(HERE, f"{V}_tl.json"))); END = tl["END"]; N = int(END * SR) + SR; out = np.zeros((N, 2))
    SC = {s["scene"]: s for s in tl["scenes"]}; SG = {s["id"]: s for s in tl["segs"]}; C = tl["cues"]
    def cw(i, w):   # the time of a cue word, or None
        return C[i][w] if (i in C and w in C[i]) else None
    T0 = lambda i: SG[i]["t0"] if i in SG else None
    T1 = lambda i: SG[i]["t1"] if i in SG else None
    def place(o, x, t, g):
        if t is not None: place_(o, x, t, g)
    def bedS(name, fn, g, fi=.8, fo=.8, a=0.0, b=0.0, **kw):   # a bed over a whole scene, if the scene is in this video
        if name in SC: bed(out, SC[name]["t0"] + a, SC[name]["t1"] + b, fn, g, fi, fo, **kw)
    def bedT(t0, t1, fn, g, fi=.6, fo=.6, **kw):
        if t0 is not None and t1 is not None and t1 > t0: bed(out, t0, t1, fn, g, fi, fo, **kw)
    def mono(x): return st(x, x)
    # ================= the journey =================
    if "povDive" in SC:   # shrinking: a deep swell under the whoosh
        c = SC["povDive"]; bed(out, c["t0"] + .3, c["t1"] + .4, deep, -22, 1.0, .5, f0=48)
    if "povEgg" in SC:   # the flowerpot plate: lapping water, slow echoing drips, a giant room far away
        c = SC["povEgg"]; bedS("povEgg", lap, -21, .8, .4); bedS("povEgg", drips, -17, .5, .4); bedS("povEgg", room, -27, .6, .4)
    if "povSplash" in SC:   # the splash: a rumble as the water comes, then it closes over us
        c = SC["povSplash"]; place(out, rumble(1.8), c["t0"], -13); bed(out, c["t0"] + .8, c["t1"] + .2, bubbles, -15, .3, .3, dens=6)
    for nm in ("povHatch", "povPupa"):   # under the water: murk and bubbles
        if nm in SC:
            c = SC[nm]; bedS(nm, murk, -17, .5, .5); bedS(nm, bubbles, -20, .5, .5, dens=1.8); bedS(nm, deep, -26, .5, .5, f0=46)
    for i in ("j3",):   # the wriggler wriggles
        tw = cw(i, "wriggle")
        if tw: place(out, swish(.5), tw - .05, -12); place(out, swish(.45), tw + .45, -15)
    tt3 = cw("j3m", "tube")
    if tt3: place(out, mono(B.plop(700, .3)), tt3 + .1, -16)
    if "povEmerge" in SC:   # the pupa splits in slow motion: a slowed swoop, a soft boom; then our own wings
        c = SC["povEmerge"]; bed(out, c["t0"], c["t0"] + 2.0, murk, -20, .3, .8)
        place(out, swoop(1.6, True), c["t0"] + .3, -12); place(out, boom(2.6), c["t0"] + 1.45, -13)
        tf = cw("j7m", "flies") or cw("j7", "fly") or (c["t0"] + 2.0)   # 18 Dec: the wings start on Momo's "flies" (until then she stands on the water)
        bedT(tf - .3, c["t1"] + .3, whine, -25, .8, .6); bedT(tf, c["t1"] + .3, wind, -28, .8, .6)
    if "povNeed" in SC:   # outside: a breeze, birds, the whine of our mosquito
        bedS("povNeed", wind, -25, .6, .6); bedS("povNeed", birds, -27, .6, .6); bedS("povNeed", whine, -25, .4, .4)
        for i in ("j8", "j8a", "j8s"):   # 18 Dec: Basil now says "flies straight past" (j8a)
            tp = cw(i, "past")
            if tp: place(out, flyby(1.4), tp - .5, -14)
    if "povHunt" in SC:   # the hunt: someone's slow, giant breaths under the blue curls; our whine
        bedS("povHunt", breaths, -16, 1.0, .6); bedS("povHunt", whine, -24, .4, .4); bedS("povHunt", wind, -30, .6, .6)
        for i in ("j10m", "j10ms"):
            tf = cw(i, "follow")
            if tf: bedT(tf, tf + 2.2, shimmer, -22, .3, .8)
    if "povClose" in SC:   # the arm: a heartbeat, a warm shimmer, a rumble as the skin fills the screen
        c = SC["povClose"]; place(out, rumble(2.0), c["t0"] + .2, -14); bedS("povClose", heartbeat, -14, 1.2, .6); bedS("povClose", whine, -26, .4, .4)
        tw = cw("j12b", "warm") or cw("j12b", "warmth")
        if tw: bedT(tw - .2, c["t1"] + .2, shimmer, -20, .6, .6)
        ts = cw("j12b", "smell")
        if ts: bedT(ts - .2, ts + 2.4, A.fizz, -24, .4, .8)
    if "povPop" in SC:   # back to normal size
        c = SC["povPop"]; place(out, whoosh(1.2, True), c["t0"] - .2, -10)
    # "aha": a sparkle chime as a buddy works it out (words that carry no chime, ding or sparkle already)
    for i, w_ in (("j1p", "above"), ("j2b", "right"), ("j3m", "air"), ("j5m", "eat"), ("j7b", "stages"), ("j8p", "blood"), ("j10p", "metres"),
                  ("j12b", "feel"), ("j12m", "warmth"), ("j12ms", "warmth"), ("basilT", "hatching"), ("momo1", "stop"), ("sg3", "bite"),
                  ("momoW", "fewer"), ("tryP", "three"), ("basilC", "mosquito")):
        place(out, aha(), cw(i, w_), -13)
    # ================= the rest of the episode =================
    if "coldOpen" in SC:   # a sunny afternoon corridor: birds and a room tone; the clock ticks once the clock is named
        bedS("coldOpen", birds, -27, .8, .6); bedS("coldOpen", room, -29, .8, .6)
        tcl = cw("heartC", "clock")
        if tcl: bedT(tcl, tcl + 3.0, ticks, -24, .05, .4)
    if "lastQ" in SC:   # last time's night: crickets, a quiet room
        bedS("lastQ", crickets, -21, .6, .6); bedS("lastQ", room, -27, .6, .6)
    if "countdown" in SC:
        for w_, f_ in (("three", 880), ("two", 988), ("one", 1175)): place(out, mono(beep(f_)), cw("ready", w_), -12)
        place(out, whoosh(1.0), cw("ready", "go"), -9)
    if "corridor" in SC: bedS("corridor", birds, -27, .6, .6); bedS("corridor", room, -29, .6, .6)
    if "turn" in SC: bedS("turn", room, -29, .6, .6)
    if "wipeout" in SC: bedS("wipeout", room, -30, .6, .6)
    if "wolbachia" in SC:
        bedS("wolbachia", room, -30, .6, .6)
        for i, w_ in (("sgM", "meet"),):
            tm = cw(i, w_)
            if tm: place(out, flyby(1.2), tm - .3, -18)
    for nm in ("worldIN", "worldUS"):   # the maps: a soft hum, a whoosh to each country
        if nm in SC: bedS(nm, spacehum, -27, .6, .6)
    if "recap" in SC: bedS("recap", room, -29, .6, .6)
    if "try" in SC: bedS("try", birds, -29, .6, .6); bedS("try", room, -30, .6, .6)
    if "think" in SC: bedS("think", traffic, -24, 1, 1)
    if "close" in SC:
        tj = T0("closeP")
        if tj: bed(out, tj - .2, SC["close"]["t1"] + .3, birds, -25, .6, .6)
    if "qcard" in SC and V != "ep26":   # the Shorts' question card: a mosquito drifts past
        c = SC["qcard"]; place(out, flyby(1.6), c["t0"] + .4, -16)
    if "sub" in SG: bed(out, SG["sub"]["t1"] - .3, END - .05, pad_tail, -15, .9, 1.8)
    # ---- duck the layer under the voices (6 dB), smoothly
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
    sf.write(real, mixd.astype(np.float32), SR, subtype="PCM_16"); print("sound layer mixed into", real, round(END, 2), "s")

if __name__ == "__main__":
    lib() if sys.argv[1] == "lib" else mix(sys.argv[2])
