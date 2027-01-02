#!/usr/bin/env python3
"""synth_sfx.py [outdir=/dev/shm/advsfx]: the sau sfx library's ambiences and samples, made in code (numpy only), for machines where
../../sau/sfx is missing (Adventure S1, 3 Dec 2026: the teacher heard the silent ambiences). song.js reads them when SFX_DIR points here:
  python3 ../kit/synth_sfx.py && SFX_DIR=/dev/shm/advsfx node song.js 1
Every file is a 48 kHz 16-bit stereo WAV with the library's name. The loops (wind, birds, kids) are 24 s and fade in / out over 0.2 s, so
song.js's loop() repeats them without a click. Levels are set by song.js (the same gains as the library files), so these are made at a
healthy level (peak about -6 dBFS) and stay soft under the dialogue because song.js plays them at 3-7 %.
The sounds: soft wind (pink noise, low-passed, slow gusts); sparse light bird chirps (short FM sweeps, 2-3 per call, panned); a gentle
distant playground murmur (babble-like band-passed noise with syllable-rate wobble, a far shout now and then); a lift chime; a short
sparkle (high bells); a soft friendly chuckle (heh-heh-heh, voiced pulses through two formants); a pant (breathy hah-hah); and simple
stand-ins for the rest (sizzle, run, hum, rewind, peck, slurp, squish, clatter, roll, splash, riser), all deterministic (fixed seed)."""
import sys, os, wave
import numpy as np

SR = 48000
OUT = sys.argv[1] if len(sys.argv) > 1 else '/dev/shm/advsfx'
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(20261203)


def spec_noise(n, shape):
    """noise with a spectral magnitude shape(f) (f in Hz), made in the frequency domain"""
    X = rng.standard_normal(n // 2 + 1) + 1j * rng.standard_normal(n // 2 + 1)
    f = np.fft.rfftfreq(n, 1 / SR)
    x = np.fft.irfft(X * shape(f), n)
    return x / (np.max(np.abs(x)) + 1e-9)


def bandpass(x, lo, hi, soft=1.0):
    n = len(x); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    g = 1 / (1 + (lo / np.maximum(f, 1)) ** (2 * soft)) / (1 + (f / hi) ** (2 * soft))
    return np.fft.irfft(X * g, n)


def env_ad(n, a, d):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / max(d, 1e-4)); return e


def fades(x, f=.2):
    k = int(f * SR); w = np.ones(len(x)); w[:k] = np.linspace(0, 1, k); w[-k:] = np.linspace(1, 0, k); return x * w


def smooth_rand(n, rate, lo=0., hi=1.):
    """a slowly wandering control signal (rate Hz)"""
    m = max(2, int(n / SR * rate) + 2); pts = rng.uniform(lo, hi, m)
    return np.interp(np.linspace(0, m - 1, n), np.arange(m), pts)


def save(name, L, R=None, peak=.5):
    R = L if R is None else R
    S = np.stack([L, R], 1); S = S / (np.max(np.abs(S)) + 1e-9) * peak
    with wave.open(os.path.join(OUT, name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((S * 32767).astype('<i2').tobytes())


def place(buf, x, at, g=1., pan=0.):
    i = int(at * SR); j = min(len(buf[0]), i + len(x))
    if j <= i: return
    buf[0][i:j] += x[:j - i] * g * (1 - pan) / 2 * 2 ** .5; buf[1][i:j] += x[:j - i] * g * (1 + pan) / 2 * 2 ** .5


def tone(f0, f1, d, fm=0., fmr=0., a=.005):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d + fm * np.sin(2 * np.pi * fmr * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(n, a, d / 3) * np.sin(np.pi * np.minimum(1, t / d))


def bell(f, d=1.2):
    n = int(d * SR); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, a, k in [(1, 1, 3), (2.76, .4, 6), (5.4, .2, 9), (8.9, .1, 14)])


LOOP = 24.0
NL = int(LOOP * SR)

# ---- wind: pink noise under 700 Hz, slow gusts, a little stereo spread
def wind():
    sh = lambda f: 1 / np.sqrt(np.maximum(f, 20)) / (1 + (f / 650) ** 2)
    L = spec_noise(NL, sh); R = spec_noise(NL, sh)
    g = .35 + .65 * smooth_rand(NL, .25) ** 1.5
    save('wind.wav', fades(L * g), fades(R * g), .45)


# ---- birds: sparse calls of 2-3 short FM chirps, 2-5 kHz, panned; two different "species" mixes for the two names
def birds(name, seedoff, density):
    b = [np.zeros(NL), np.zeros(NL)]
    t = rng.uniform(.3, 1.5)
    while t < LOOP - 1.5:
        kind = rng.integers(0, 3); pan = rng.uniform(-.8, .8); g = rng.uniform(.35, 1.0)
        for k in range(int(rng.integers(2, 4))):
            if kind == 0: x = tone(3200 + 300 * k, 4200, .08, 300, 40)                      # rising tweet
            elif kind == 1: x = tone(4600, 2800, .11, 200, 55)                              # falling whistle
            else: x = tone(2600, 3000, .06, 600, 90) * .8                                   # trill note
            place(b, x, t + k * rng.uniform(.11, .2), g, pan)
        t += rng.exponential(density) + .6
    # a faint leaf rustle bed so the loop is never dead silent
    bed = bandpass(rng.standard_normal(NL), 1500, 6000) * .02
    save(name, fades(b[0] + bed), fades(b[1] + bed[::-1]), .4)


# ---- the playground far off: babble-like band-passed noise, syllable-rate wobble, a far shout or laugh now and then
def kids():
    def voice_layer():
        x = bandpass(rng.standard_normal(NL), 300, 1600)
        syl = np.clip(smooth_rand(NL, 5.0, -.6, 1.0), 0, None)                             # syllables ~5 per second
        phr = np.clip(smooth_rand(NL, .5, -.2, 1.0), 0, None)                              # phrases
        return x * syl * phr
    L = sum(voice_layer() for _ in range(3)); R = sum(voice_layer() for _ in range(3))
    b = [L, R]
    t = 2.0
    while t < LOOP - 2:                                                                   # a far "wheee" / shout: a soft formant glide
        n = int(.5 * SR); tt = np.arange(n) / SR; f0 = rng.uniform(380, 520)
        src = np.sign(np.sin(2 * np.pi * np.cumsum(f0 * (1 + .25 * np.sin(np.pi * tt / .5))) / SR))
        x = bandpass(src, 700, 2200) * np.sin(np.pi * tt / .5) ** 2 * .35
        place(b, x, t, 1, rng.uniform(-.6, .6)); t += rng.uniform(5, 9)
    L, R = bandpass(b[0], 250, 2500), bandpass(b[1], 250, 2500)                           # distance: no lows, no highs
    save('ep05_kids.wav', fades(L), fades(R), .4)


def chime():                                                                              # the lift chime: ding-dong, soft
    b = [np.zeros(int(2.2 * SR)), np.zeros(int(2.2 * SR))]
    place(b, bell(659.3, 1.6), 0); place(b, bell(523.3, 1.8), .45)
    save('chime.wav', b[0], b[1], .5)


def sparkle():                                                                            # a short sparkle: high bells, quick run up
    b = [np.zeros(int(1.2 * SR)), np.zeros(int(1.2 * SR))]
    for k, f in enumerate([2093, 2637, 3136, 3951, 4186, 5274]):
        place(b, bell(f, .6) * .6, k * .045, 1, -.6 + .24 * k)
    save('sparkle.wav', b[0], b[1], .5)


def chuckle():                                                                            # heh-heh-heh: voiced pulses through two formants
    b = [np.zeros(int(1.1 * SR)), np.zeros(int(1.1 * SR))]
    for k in range(4):
        d = .12; n = int(d * SR); t = np.arange(n) / SR; f0 = 230 - 12 * k
        src = (np.sin(2 * np.pi * f0 * t) > .3).astype(float) - .3 + .15 * rng.standard_normal(n)
        x = bandpass(src, 450, 650, 2) + .6 * bandpass(src, 1600, 2000, 2) + .25 * bandpass(rng.standard_normal(n), 1500, 4000)
        place(b, x * np.sin(np.pi * t / d) ** 1.5 * (1 - .15 * k), .02 + k * .17)
    save('ep05_laugh.wav', b[0], b[1], .5)


def pant():                                                                               # hah-hah-hah: breathy noise pulses
    b = [np.zeros(int(1.4 * SR)), np.zeros(int(1.4 * SR))]
    for k in range(4):
        d = .18 if k % 2 == 0 else .14; n = int(d * SR); t = np.arange(n) / SR
        x = bandpass(rng.standard_normal(n), 700, 2600) * np.sin(np.pi * t / d) ** 2 * (1 if k % 2 == 0 else .6)
        place(b, x, k * .3)
    save('ep07_pant.wav', b[0], b[1], .45)


def simple():                                                                             # stand-ins for the rest of the library's names
    def n_(d): return rng.standard_normal(int(d * SR))
    def T(d): return np.arange(int(d * SR)) / SR
    d = 2.0; save('ep05_sizzle.wav', bandpass(n_(d), 3000, 9000) * (1 - T(d) / d) * (.6 + .4 * (rng.random(len(T(d))) > .97)), peak=.3)
    b = [np.zeros(int(1.2 * SR))] * 2; b = [b[0].copy(), b[1].copy()]
    for k in range(6): place(b, bandpass(n_(.06), 150, 1200) * env_ad(int(.06 * SR), .003, .02), k * .16)
    save('ep05_run.wav', b[0], b[1], .5)
    t = T(3.0); save('hum.wav', np.sin(2 * np.pi * 100 * t) * .5 + np.sin(2 * np.pi * 200 * t) * .2 + bandpass(n_(3.0), 80, 400) * .2, peak=.3)
    t = T(.8); save('ep08_rewind.wav', np.sin(2 * np.pi * np.cumsum(1800 - 1400 * t / .8 + 300 * np.sin(2 * np.pi * 18 * t)) / SR) * np.sin(np.pi * t / .8), peak=.4)
    t = T(.05); save('ep05_peck.wav', bandpass(n_(.05), 1500, 5000) * env_ad(len(t), .001, .008), peak=.5)
    t = T(.6); save('ep06_slurp.wav', bandpass(n_(.6), 400, 2500) * np.sin(np.pi * t / .6) * (.6 + .4 * np.sin(2 * np.pi * 14 * t)), peak=.4)
    for nm, dd in (('ep06_squish.wav', .35), ('ep07_squish.wav', .6)):
        t = T(dd); save(nm, bandpass(n_(dd), 200, 1400) * np.sin(np.pi * t / dd) * (.5 + .5 * np.sin(2 * np.pi * 9 * t)), peak=.4)
    b = [np.zeros(int(1.0 * SR)), np.zeros(int(1.0 * SR))]
    for k in range(7): place(b, bell(900 + 260 * k, .25) * .5 + bandpass(n_(.25), 1000, 5000) * env_ad(int(.25 * SR), .001, .03), k * .09, 1, rng.uniform(-.5, .5))
    save('ep03_clatter.wav', b[0], b[1], .5)
    t = T(1.5); save('ep03_roll.wav', bandpass(n_(1.5), 150, 900) * (.5 + .5 * np.sin(2 * np.pi * 7 * t)) * np.sin(np.pi * t / 1.5), peak=.35)
    t = T(1.0); save('splash.wav', bandpass(n_(1.0), 500, 6000) * env_ad(len(t), .01, .25), peak=.5)
    t = T(2.0); save('riser.wav', bandpass(n_(2.0), 300, 6000) * (t / 2.0) ** 2, peak=.4)


if __name__ == '__main__':
    wind(); birds('ep07_birds.wav', 0, 1.6); birds('ep08_birds.wav', 1, 2.2); kids(); chime(); sparkle(); chuckle(); pant(); simple()
    print('wrote', len(os.listdir(OUT)), 'files to', OUT)
