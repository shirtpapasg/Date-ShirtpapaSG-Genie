"""ep29/sfx29.py: EP29's own sounds -> ep29/sfx29/<name>.wav (44.1 kHz mono), used by ep29/build_tl29.py before the shared library
(sfx_lib.py is not edited). Rule 3: every firework sound is far away and gentle: the booms are deep and ROUNDED (slow attack, low-passed,
no sharp crack), peaks well below full scale, so a bang never startles; the crowd is a soft far "Ooooh". Deterministic (fixed seeds).
  water_lap     3.5 s  small waves lapping at the promenade wall
  crowd_murmur  4.0 s  a far crowd talking softly (New Year's Eve)
  crowd_ooh     2.2 s  a far crowd's soft "Ooooh" (many voices, a gliding vowel)
  fw_launch     1.0 s  a far, soft launch whoosh rising
  fw_tick       0.15 s a soft wooden tick (the 1, 2, 3 counter)
  fw_boom       2.4 s  a far firework BOOM: deep, rounded, a long soft tail (echo off the buildings)
  fw_boom_near  2.6 s  the burst from very close (the journey): deep and full, still rounded, never a crack
  fw_pop        1.4 s  a small far pop with a soft crackle (a show in the distance)
  fw_crackle    2.4 s  gentle crackling sparks, soft
  lift_thump    0.9 s  the lift charge: a deep thump from below
  fuse_hiss     2.0 s  a thin fuse hissing like a timer
  lid_clang     1.6 s  two pot lids meeting once (a bright metal clang with a ringing tail)
    /home/user/heart-tts/venv/bin/python ep29/sfx29.py      (from workspace/sau)"""
import os, numpy as np, soundfile as sf
SR = 44100; H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, 'sfx29'); os.makedirs(OUT, exist_ok=True)
T = lambda d: np.arange(int(SR * d)) / SR
def lp(x, f):   # one-pole low-pass, run twice
    a = np.exp(-2 * np.pi * f / SR); y = np.zeros_like(x); s = 0.
    for _ in range(2):
        for i in range(len(x)): s = a * s + (1 - a) * x[i]; y[i] = s
        x = y.copy(); s = 0.
    return y
def lpf(x, f):  # fast FFT low-pass with a soft edge
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (fr / f) ** 4); return np.fft.irfft(X, len(x))
def bpf(x, lo, hi):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); X *= (1 / (1 + (lo / np.maximum(fr, 1)) ** 4)) * (1 / (1 + (fr / hi) ** 4)); return np.fft.irfft(X, len(x))
def env(t, a, d):   # attack a s, then an exponential decay with time constant d
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
def norm(x, peak): return x / (np.max(np.abs(x)) + 1e-9) * peak
def fade(x, fi=.01, fo=.05):
    n1, n2 = int(SR * fi), int(SR * fo); x = x.copy(); x[:n1] *= np.linspace(0, 1, n1); x[-n2:] *= np.linspace(1, 0, n2); return x
def save(n, x): sf.write(os.path.join(OUT, n + '.wav'), fade(x).astype(np.float32), SR); print(n, round(len(x) / SR, 2), 's')
R = np.random.default_rng(29)

t = T(3.5); w = lpf(R.standard_normal(len(t)), 900) * (.5 + .5 * np.sin(2 * np.pi * .7 * t) ** 2) * (.6 + .4 * np.sin(2 * np.pi * .23 * t + 1))
w += .4 * bpf(R.standard_normal(len(t)), 1500, 4000) * np.maximum(0, np.sin(2 * np.pi * .7 * t)) ** 6
save('water_lap', norm(w, .35) * np.minimum(1, t / .5) * np.minimum(1, (3.5 - t) / .6))

t = T(4.0); m = np.zeros(len(t))
for k in range(14):
    f0 = 140 + 120 * R.random(); ph = R.random() * 9; am = np.maximum(0, np.sin(2 * np.pi * (2 + 2 * R.random()) * t + ph)) ** 2 * (np.sin(2 * np.pi * .3 * t + ph) > -.2)
    m += am * bpf(R.standard_normal(len(t)), f0 * 2, f0 * 9)
save('crowd_murmur', norm(lpf(m, 2500), .22) * np.minimum(1, t / .8) * np.minimum(1, (4 - t) / .8))

t = T(2.2); o = np.zeros(len(t))
for k in range(18):   # many voices: a glottal buzz through two gliding formants (an "oo" rising a little, then falling)
    f0 = 170 + 110 * R.random(); jit = 1 + .01 * np.sin(2 * np.pi * (4 + 2 * R.random()) * t)
    ph = np.cumsum(2 * np.pi * f0 * jit * (1 + .06 * np.sin(np.pi * t / 2.2)) / SR); src = sum(np.sin(h * ph) / h for h in range(1, 12))
    o += np.roll(bpf(src, 260, 900) + .4 * bpf(src, 700, 1200), int(R.random() * SR * .18))
save('crowd_ooh', norm(lpf(o, 1800), .3) * env(t, .45, 1.1))

t = T(1.0); x = bpf(R.standard_normal(len(t)), 600, 2600) * np.minimum(1, t / .7) * np.exp(-np.maximum(0, t - .7) / .1)
save('fw_launch', norm(x, .25))

t = T(.15); save('fw_tick', norm(np.sin(2 * np.pi * 1700 * t) * np.exp(-t / .012) + .5 * np.sin(2 * np.pi * 2600 * t) * np.exp(-t / .008), .35))

def boom(d, near):
    t = T(d); n = R.standard_normal(len(t))
    body = lpf(n, 110 if not near else 160) * env(t, .045 if not near else .03, .35 if not near else .45)
    sub = np.sin(2 * np.pi * (52 - 14 * np.minimum(1, t / .6)) * t) * env(t, .04, .4)
    tail = lpf(n, 350) * env(t, .25, .9) * .35            # the echo rolling round the bay
    rum = sum(lpf(np.roll(n, int(SR * dl)), 200) * env(np.maximum(0, t - dl), .05, .5) * g for dl, g in ((.42, .35), (.81, .22), (1.3, .14)))
    x = body * 1.0 + sub * .9 + tail + rum
    if near: x += .25 * bpf(n, 300, 1400) * env(t, .02, .25)   # a little more body up close, still no crack (nothing above ~1.4 kHz)
    return norm(lpf(x, 900 if near else 500), .62 if near else .55)
save('fw_boom', boom(2.4, False)); save('fw_boom_near', boom(2.6, True))

def crackle(d, dens, seed):
    r = np.random.default_rng(seed); t = T(d); x = np.zeros(len(t))
    for _ in range(int(dens * d)):
        i = int(r.random() * (len(t) - 800)); L = int(SR * (.004 + .01 * r.random())); x[i:i + L] += r.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * (.4 + .6 * r.random())
    return bpf(x, 1200, 7000)
t = T(1.4); p = lpf(R.standard_normal(len(t)), 260) * env(t, .02, .12) * 1.4 + .35 * crackle(1.4, 60, 3) * env(t, .25, .45)
save('fw_pop', norm(p, .3))
t = T(2.4); save('fw_crackle', norm(crackle(2.4, 110, 5) * np.minimum(1, t / .3) * np.minimum(1, (2.4 - t) / .8), .22))

t = T(.9); x = lpf(R.standard_normal(len(t)), 120) * env(t, .012, .12) + .8 * np.sin(2 * np.pi * (70 - 30 * t) * t) * env(t, .01, .14)
save('lift_thump', norm(x, .6))

t = T(2.0); x = bpf(R.standard_normal(len(t)), 3500, 9000) * (.7 + .3 * np.sin(2 * np.pi * 11 * t) ** 2) + .25 * crackle(2.0, 30, 7)
save('fuse_hiss', norm(x, .18) * np.minimum(1, t / .2))

t = T(1.6); x = np.zeros(len(t))
for f, g, d in ((523, 1, .5), (1187, .7, .35), (1903, .55, .25), (2731, .4, .18), (3460, .3, .12), (4320, .2, .08)):
    x += g * np.sin(2 * np.pi * f * t + 1.3 * g) * np.exp(-t / d)
x += .6 * bpf(R.standard_normal(len(t)), 2000, 8000) * np.exp(-t / .015)
save('lid_clang', norm(x, .45))
