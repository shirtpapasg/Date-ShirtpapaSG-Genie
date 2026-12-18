"""ep24/amb24.py: EP24 v2's sound for the micro-journey (SCRIPT_v2_socratic.md "Look and sound"), made from the timeline (as ep23/amb23.py,
whose beds and one-shots it borrows, and ep22/amb22.py's noise / filter / placing helpers).
  python ep24/amb24.py lib           makes the kit sounds the shared library (sau/sfx) lacks (never overwrites)
  python ep24/amb24.py mix <V>       adds the journey's STEREO layer to ep24/<V>_sfx.wav (made by build_tl24.py; it becomes stereo, 48 kHz):
    the reactor: a deep hum and slow bubbles; the model of atoms: a soft airy pad, a "zip" for each neutron, a low thump and a warm swell
    for each split, a quick run of thumps as the chain grows; the plant: boiling, a steam hiss, the turbine's rising whir, the generator's
    hum; five years later: the crane's motor, a tick for each square Pip counts, a dull "gulp" each time a leftover bit swallows a neutron,
    a small crackling fire; the pool: a deep watery hum, bubbles, the radiation meter (fast clicks down by the fuel, a few slow clicks at
    the top: the same meter, so the difference is what the buddies hear); the cask: wind and birds outside, the crane's motor, a heavy
    steel thud as the lid shuts, slow clicks. Whooshes on every camera move and a sparkle chime on each "aha" line. No music.
    Quiet beds under the full-size scenes that have no music, and a soft chord under the end card.
    The beds duck 6 dB under the voices. Idempotent: the word sounds are kept as <V>_sfx_base.wav and the layer is always mixed onto them.
  Run from workspace/sau with the heart-tts venv python (numpy, soundfile). build.sh runs both."""
import sys, os, json, importlib.util, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(HERE)
def _load(n, p):
    sp = importlib.util.spec_from_file_location(n, os.path.join(SAU, *p)); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
B = _load("amb23", ("ep23", "amb23.py")); A = B.A
SR = A.SR; rng = np.random.default_rng(24)
noise, band, tt, lfo, fade, db, pan, st, echo, whoosh, aha, boom, rumble, sweep, place_, bed = (A.noise, A.band, A.tt, A.lfo, A.fade, A.db, A.pan, A.st, A.echo, A.whoosh, A.aha, A.boom, A.rumble, A.sweep, A.place, A.bed)
wind, deep, bubbles, plop, plink, beep, pad_tail, splash, lap = B.wind, B.deep, B.bubbles, B.plop, B.plink, B.beep, B.pad_tail, B.splash, B.lap

# ---------------- beds ----------------
def clicks(n, k=1.0, rate=30.0):   # a radiation meter: dry random clicks, "rate" a second (random gaps, as the real thing)
    x = np.zeros(n); m = max(1, int(n / SR * rate)); idx = rng.integers(0, n, m); x[idx] = rng.uniform(.6, 1, m)
    y = band(x, 1500, 6500) * 9; return pan(y, .35) * .5 * k
def air(n, k=1.0):   # a soft airy pad for the model of atoms
    t = tt(n); y = sum(np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * .17 * t + f)) * g for f, g in ((110, .5), (164.8, .35), (220, .25), (329.6, .12))) * lfo(n, .08, 3, .5) * .3
    h = band(noise(n, "pink"), 900, 2600) * lfo(n, .1, 5, .8) * .12; return st(y + h, np.roll(y, 500) + np.roll(h, 1300)) * k
def steam(n, k=1.0):
    y = band(noise(n), 2200, 9000) * lfo(n, .3, 4, .35) * .35; return st(y, np.roll(y, 700)) * k
def whir(n, k=1.0, up=3.0):   # the turbine: a whir that runs up to speed, then holds, with a blade flutter
    t = tt(n); r = np.clip(t / up, 0, 1) ** .7; f = 60 + 240 * r; ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) * .4 + np.sin(ph * 2.01) * .2 + band(noise(n, "pink"), 300, 2400) * .25 * r) * (.75 + .25 * np.sin(ph / 6)); return st(y, np.roll(y, 300)) * .5 * k
def genhum(n, k=1.0):
    t = tt(n); y = (np.sin(2 * np.pi * 100 * t) * .5 + np.sin(2 * np.pi * 200 * t + 1) * .25 + np.sin(2 * np.pi * 300 * t) * .1) * lfo(n, .2, 6, .2); return st(y, np.roll(y, 240)) * .4 * k
def motor(n, k=1.0):   # the crane: an electric motor with a little whine
    t = tt(n); y = (np.sign(np.sin(2 * np.pi * 74 * t)) * .12 + np.sin(2 * np.pi * 148 * t) * .3 + np.sin(2 * np.pi * 592 * t + np.sin(2 * np.pi * 5 * t)) * .08) * (.8 + .2 * np.sin(2 * np.pi * 9 * t)); y = band(y, 60, 1800); return st(y, np.roll(y, 350)) * .5 * k
def fire(n, k=1.0):
    x = np.zeros(n); idx = rng.integers(0, n, int(n / SR * 22)); x[idx] = rng.uniform(.3, 1, len(idx)) * rng.choice([-1, 1], len(idx)); y = band(x, 900, 6000) * 5 + band(noise(n, "brown"), 80, 500) * lfo(n, .4, 2, .5) * .5; return st(y, np.roll(y, 900)) * .3 * k
def birds(n, k=1.0):
    out = np.zeros((n, 2)); a = 0.6
    while a < n / SR - .5:
        m = int(.13 * SR); t = tt(m); f0 = rng.uniform(2600, 4200)
        for j in range(rng.integers(2, 5)):
            y = np.sin(2 * np.pi * np.cumsum(f0 * (1 + .25 * np.sin(2 * np.pi * 9 * t))) / SR) * np.sin(np.pi * t / .13) ** 2 * .12; s = int((a + j * .16) * SR)
            if s + m < n: out[s:s + m] += pan(y, rng.uniform(-.9, .9))
        a += rng.uniform(1.6, 3.6)
    return out * k
# ---------------- one-shots ----------------
def zip_(d=.5, up=True):
    n = int(d * SR); t = tt(n); k = t / d if up else 1 - t / d; y = np.sin(2 * np.pi * np.cumsum(700 + 1900 * k) / SR) * np.sin(np.pi * t / d) ** 2 * .3; return pan(y, np.linspace(-.8, .3, n))
def split():   # an atom splits: a low soft thump and a warm swell (not an explosion)
    n = int(1.3 * SR); t = tt(n); y = np.sin(2 * np.pi * np.cumsum(120 * np.exp(-t * 5) + 46) / SR) * np.exp(-t * 6) * .8 + band(noise(n, "pink"), 200, 1400) * np.sin(np.pi * np.clip(t / 1.3, 0, 1)) ** 2 * .22; return st(y, np.roll(y, 260))
def gulp():
    n = int(.34 * SR); t = tt(n); f = 420 * np.exp(-t * 7) + 90; y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .34) ** 1.5 * .6; return st(y, y)
def thud():   # the cask's lid: heavy steel on steel
    n = int(1.6 * SR); t = tt(n); y = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 3) + 38) / SR) * np.exp(-t * 4.5) + sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d_) * g for f, d_, g in ((412, 7, .22), (733, 10, .14), (1180, 14, .08))) + band(noise(n), 500, 4000) * np.exp(-t * 40) * .3
    y = echo(y, .11, .3, 3); return st(y, np.roll(y, 420)) * .8
def tick(f=1568): return st(plink(f, .22), plink(f, .22))

def lib():
    B.lib()

def mix(V):
    tl = json.load(open(os.path.join(HERE, f"{V}_tl.json"))); END = tl["END"]; N = int(END * SR) + SR; out = np.zeros((N, 2))
    SC = {s["scene"]: s for s in tl["scenes"]}; SG = {s["id"]: s for s in tl["segs"]}; C = tl["cues"]
    def cue(i, w, f=.5):
        if i in C and w in C[i]: return C[i][w]
        s = SG.get(i); return s["t0"] + (s["t1"] - s["t0"]) * f if s else None
    T0 = lambda i: SG[i]["t0"] if i in SG else None
    def place(o, x, t, g):
        if t is not None and t > 0: place_(o, x, t, g)
    def ahas(L, g=-11):
        for i, w_, f in L: place(out, aha(), cue(i, w_, f), g)
    if "povDive" in SC: place(out, whoosh(2.4, False), SC["povDive"]["t0"] + .2, -6)
    if "mwRod" in SC:   # ---- inside the reactor: a deep hum, slow bubbles
        s = SC["mwRod"]; bed(out, s["t0"] - .5, s["t1"] + .4, deep, -17, .8, .6, f0=52); bed(out, s["t0"], s["t1"], bubbles, -21, .6, .6, dens=1.6)
        place(out, tick(1319), cue("j1b", "solid", .2), -15); [place(out, tick(1760 + 60 * k), (cue("j1c", "hundreds", .6) or 0) + k * .11, -19) for k in range(6)]
        ahas((("j1b", "solid", .2), ("j1c", "rods", .5)))
    if "mwAtom" in SC:   # ---- the model: airy pad; a zip for the neutron, a thump for each split, the chain
        s = SC["mwAtom"]; place(out, whoosh(1.8), s["t0"] - .4, -7); bed(out, s["t0"] - .3, s["t1"] + .4, air, -17, 1.0, .8)
        th = cue("j2a", "hits", .96); place(out, zip_(.7), th - .7, -11); ts = cue("j2b", "splits", .4); place(out, split(), ts - .1, -8); place(out, boom(1.6), ts - .05, -17)
        tc = cue("j2c", "splitting", .6)
        for k in range(3): place(out, zip_(.35), tc - .5 + k * .12, -15); place(out, split(), tc + k * .3, -11 - k)
        td = cue("j2e", "dominoes", .1)
        for k in range(7): place(out, split(), td + .4 + k * .28, -14); place(out, tick(1175 + 110 * k), td + .4 + k * .28, -18)
        ahas((("j2b", "splits", .5), ("j2c", "splitting", .7), ("j2e", "chain", .9)))
    if "mwPlant" in SC:   # ---- the plant: boiling, steam, the turbine runs up, the generator hums
        s = SC["mwPlant"]; place(out, whoosh(1.6), s["t0"] - .5, -7); bed(out, s["t0"], s["t1"] + .3, deep, -22, .8, .6)
        tb = cue("j3b", "water", .1); bed(out, tb, s["t1"], bubbles, -15, .8, .8, dens=7); bed(out, cue("j3b", "boils", .7) - .2, s["t1"] + .2, steam, -22, .8, .8)
        tt_ = cue("j3c", "turbine", .4); bed(out, tt_ - .3, s["t1"] + .3, whir, -17, .3, .7); tg = cue("j3d", "generator", .3); bed(out, tg, s["t1"] + .3, genhum, -21, .5, .6)
        te = cue("j3d", "electricity", .55); [place(out, tick(1568 + 196 * k), te + k * .14, -16) for k in range(4)]
        ahas((("j3b", "steam", .9), ("j3c", "pinwheel", .9), ("j3d", "heat", .9)))
    if "mwUsed" in SC:   # ---- five years later: the crane; Pip's count; the swallowed neutrons; a small fire
        s = SC["mwUsed"]; place(out, whoosh(1.6, False), s["t0"] - .4, -7); bed(out, s["t0"] - .2, s["t1"] + .3, deep, -22, .8, .6, f0=64)
        ta = T0("j4a"); bed(out, s["t0"], (ta or s["t0"] + 2) + .4, motor, -18, .3, .5)
        if "j4" in SG:
            for k in range(4): place(out, tick(880), SG["j4"]["t0"] + .3 + k * (SG["j4"]["t1"] - SG["j4"]["t0"] - .3) / 4, -18)
        place(out, whoosh(.9), cue("j4a", "squares", .55) - .5, -12)
        for k, w_ in enumerate(("one", "two", "three", "four")): place(out, tick(1047 * 2 ** (k * 2 / 12)), cue("j4b", w_, .05 + k * .12), -12)
        tm = cue("j4c", "meter", .45); place(out, A.sweep(1.3) if False else zip_(1.2), tm, -15)
        td = T0("j4d")
        if td: place(out, whoosh(1.4), td - .7, -8); bed(out, td - .3, s["t1"] + .3, air, -19, .6, .6)
        tw = cue("j4d", "watch", .55); place(out, zip_(.8, False), tw - .2, -14)
        for c_ in (cue("j4e", "gulp", .35), cue("j4f", "way", .3), (cue("j4f", "ash", .45) or 0) + .6, cue("j4f", "chain", .6), (cue("j4f", "chain", .6) or 0) + 1.4): place(out, gulp(), c_, -9)
        tf_ = cue("j4f", "ash", .45); bed(out, tf_ - .1, s["t1"] + .2, fire, -17, .3, .5)
        ahas((("j4b", "hundred", .9), ("j4c", "ninety", .7), ("j4e", "swallowed", .7), ("j4f", "right", .97)))
    if "mwPool" in SC:   # ---- the pool: deep water; the meter: fast down here, slow at the top
        s = SC["mwPool"]; place(out, whoosh(1.8, False), s["t0"] - .5, -7); place(out, splash(), s["t0"] + .1, -13)
        bed(out, s["t0"] - .3, s["t1"] + .4, deep, -15, .8, .8, f0=47); bed(out, s["t0"], s["t1"], bubbles, -19, .6, .6, dens=2.2); bed(out, s["t0"], (T0("j5a") or s["t0"] + 2) + 1.5, motor, -22, .3, 1.0)
        tm, tu, tn = cue("j5c", "meter", .5), cue("j5c", "up", .72), cue("j5c", "notice", .95); td, tu2, ts = cue("j5d", "down", .02), cue("j5d", "up", .35), cue("j5d", "something", .65)
        if tm:
            bed(out, tm - .1, tu + .2, clicks, -13, .15, .5, rate=34); place(out, whoosh(1.2), tu - .4, -11); bed(out, tu + .4, tn + .3, clicks, -15, .2, .3, rate=1.6)
            bed(out, tn + .4, tu2 - .2, clicks, -13, .4, .5, rate=34); place(out, whoosh(1.2), tu2 - .4, -11); bed(out, tu2 + .4, ts + .2, clicks, -15, .2, .3, rate=1.6); bed(out, ts + .3, s["t1"], clicks, -22, .5, .5, rate=14)
        place(out, tick(988), cue("j5a", "thermometer", .65), -15); place(out, st(plink(660, .5), plink(660, .5)), cue("j5e", "sign", .45) - .25, -14)
        ahas((("j5b", "cool", .85), ("j5d", "blocks", .95), ("j5f", "safe", .95)))
    if "mwCask" in SC:   # ---- the cask: outside; the crane, the lid's thud, slow clicks
        s = SC["mwCask"]; place(out, whoosh(1.6), s["t0"] - .5, -7); bed(out, s["t0"] - .3, s["t1"] + .4, wind, -23, .6, .8); bed(out, s["t0"] + .5, s["t1"], birds, -21, 1, 1)
        ta = T0("j6a") or s["t0"] + 2.5; bed(out, s["t0"] + .1, ta - .3, motor, -15, .3, .4); place(out, thud(), ta - .5, -12); place(out, thud(), ta + 1.3, -8)
        tair = cue("j6c", "air", .08); bed(out, tair, cue("j6e", "energy", .3), steam, -30, .6, .8); tme = cue("j6c", "meter", .8); bed(out, tme - .5, s["t1"], clicks, -15, .3, .5, rate=1.4)
        place(out, tick(784), cue("j6b", "steel", .15), -15); place(out, tick(659), cue("j6b", "concrete", .4), -15)
        ahas((("j6b", "block", .6), ("j6c", "quiet", .95), ("j6e", "again", .8)))
    if "povPop" in SC: place(out, whoosh(1.2), SC["povPop"]["t0"] - .1, -6); place(out, st(plop(600, .25), plop(600, .25)), SC["povPop"]["t0"] + .5, -9)
    # ---- no dead silence outside the journey either: a quiet bed under the full-size scenes that have no music
    def span(a, b): return (SC[a]["t0"], SC[b]["t1"]) if a in SC and b in SC else None
    for a_, b_, f0 in (("lastQ", "lastQ", 82), ("bin", "bin", 70), ("problems", "scale", 62), ("recap", "think", 74)):
        sp = span(a_, b_)
        if sp: bed(out, sp[0] - .2, sp[1] + .2, air, -27, .8, .8); bed(out, sp[0], sp[1], deep, -30, 1, 1, f0=f0)
    ahas((("pipA", "can't", .75), ("momoA", "waste", .9), ("pip1", "waste", .3), ("conB", "costs", .65), ("conP", "guarded", .92), ("conM", "all", .75), ("openM", "reasons", .4), ("tbP", "electrical", .85),
          ("frP", "new", .5), ("inB", "thorium", .8), ("con2B", "plutonium", .8), ("sgB", "nope", .5), ("tbM", "converted", .6)), -13)   # v3: the buddies' own finds
    if "try" in SC and "try" in SG:
        tp = cue("try", "push", .6)
        for k in range(9): place(out, st(plink(900 - 30 * k, .12), plink(900 - 30 * k, .12)), tp + .25 + k * .3, -15)
    if "think" in SC: s = SC["think"]; bed(out, cue("think", "new", .55), s["t1"], wind, -24, .5, .5, cold=1.0); bed(out, cue("think", "singapore", .3), cue("think", "new", .55) + .5, birds, -22, .4, .6)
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
