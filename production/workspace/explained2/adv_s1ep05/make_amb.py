#!/usr/bin/env python3
"""make_amb.py [outdir=/dev/shm/adv_s1ep05/sfx] (Adventure S1 EP5, 17 Dec 2026): two more ambience loops made in code (numpy only), beside
../kit/synth_sfx.py's (which this build runs first into the same folder): rain.wav (steady rain: band-passed noise with a slow swell and
sparse drops) and sea.wav (slow waves against a jetty: low-passed noise swelling every 5-7 s, a soft hiss on each crest). 24 s, 48 kHz
16-bit stereo, 0.2 s fades, so song.js's loop() repeats them without a click; song.js sets the levels (rain .09, sea .06).
    python3 ../kit/synth_sfx.py /dev/shm/adv_s1ep05/sfx && python3 make_amb.py && SFX_DIR=/dev/shm/adv_s1ep05/sfx node song.js 1"""
import sys, os, wave
import numpy as np
SR = 48000; OUT = sys.argv[1] if len(sys.argv) > 1 else '/dev/shm/adv_s1ep05/sfx'; os.makedirs(OUT, exist_ok=True); rng = np.random.default_rng(20261217)
def noise(n, lo, hi):
    X = rng.standard_normal(n // 2 + 1) + 1j * rng.standard_normal(n // 2 + 1); f = np.fft.rfftfreq(n, 1 / SR)
    X *= (1 / (1 + (lo / np.maximum(f, 1)) ** 4)) * (1 / (1 + (f / hi) ** 4)); x = np.fft.irfft(X, n); return x / (np.abs(x).max() + 1e-9)
def save(name, L, R):
    n = len(L); fade = np.minimum(1, np.minimum(np.arange(n), n - 1 - np.arange(n)) / (.2 * SR)); pk = max(np.abs(L).max(), np.abs(R).max()) + 1e-9
    d = np.stack([L * fade, R * fade], 1) / pk * .5; w = wave.open(os.path.join(OUT, name), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((d * 32767).astype('<i2').tobytes()); w.close()
n = 24 * SR; t = np.arange(n) / SR
# rain
sw = .8 + .2 * np.sin(2 * np.pi * t / 7.3); L = noise(n, 900, 7000) * sw; R = noise(n, 900, 7000) * sw
for _ in range(260):
    i = rng.integers(0, n - 2400); d = np.exp(-np.arange(2400) / 300.) * np.sin(2 * np.pi * rng.uniform(1800, 4200) * np.arange(2400) / SR) * rng.uniform(.15, .5); p = rng.uniform(.2, .8); L[i:i + 2400] += d * (1 - p); R[i:i + 2400] += d * p
save('rain.wav', L, R)
# sea
env = np.zeros(n); c = 0.0
while c < 24:
    d = rng.uniform(5, 7); u = (t - c) / d; m = (u >= 0) & (u < 1); env[m] += np.sin(np.pi * u[m]) ** 3; c += d * .8
env = .25 + .75 * env / env.max(); L = noise(n, 60, 900) * env + .25 * noise(n, 2000, 6000) * env ** 3; R = noise(n, 60, 900) * env + .25 * noise(n, 2000, 6000) * env ** 3
save('sea.wav', L, R); print('wrote rain.wav, sea.wav to', OUT)
