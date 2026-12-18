#!/usr/bin/env python3
"""sound.py: the 7.0 s flood-opening sound track, synthesised with numpy only (the pipeline has ambiences only, no disaster sounds).
Writes sound_raw.wav (48 kHz stereo float, un-normalised) -> make.sh normalises to -16 LUFS / TP <= -1 dBTP. Times match layout.js / scene.js."""
import numpy as np, json, re, wave, sys
SR = 48000; DUR = 7.0; CUT = 6.9; N = int(SR * DUR)
L = json.loads(re.search(r'LAYOUT = (\{.*\});', open('layout.js').read()).group(1))
rng = np.random.default_rng(20261218)
t = np.arange(N) / SR
def noise(): return rng.standard_normal(N)
def filt(x, lo=None, hi=None, order=2):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9; H = np.ones_like(f)
    if hi: H *= 1 / np.sqrt(1 + (f / hi) ** (2 * order))
    if lo: H *= 1 / np.sqrt(1 + (lo / f) ** (2 * order))
    return np.fft.irfft(X * H, len(x))
def env(t0, a, d, amp=1.0, curve=3):  # attack a, decay d (exp-like)
    e = np.zeros(N); i0 = int(t0 * SR)
    if i0 >= N: return e
    tt = t[i0:] - t0; e[i0:] = np.where(tt < a, tt / max(a, 1e-4), np.exp(-(tt - a) / d * curve)) * amp; return e
def ramp(t0, t1, a=0, b=1): return np.clip((t - t0) / (t1 - t0), 0, 1) * (b - a) + a
def stereo(x, pan=0.0): return np.stack([x * np.sqrt((1 - pan) / 2), x * np.sqrt((1 + pan) / 2)])
def wide(x_hi, lo=None, hi=None): a, b = filt(noise(), lo, hi), filt(noise(), lo, hi); return np.stack([a, b])
out = np.zeros((2, N))
def add(x, g=1.0, pan=0.0):
    global out; out += (stereo(x, pan) if x.ndim == 1 else x) * g
# ---- rain: muffled inside (0-1.6), loud outside
rain = wide(None, 1200, 9000) ; rain_env = np.where(t < 1.55, .10, ramp(1.55, 1.9, .10, 1.0) * 1.0) * (1 + .15 * np.sin(t * 40))
out += rain * rain_env * .06 / np.std(rain)
# ---- low drone, swelling
dr = np.sin(2 * np.pi * 38 * t + 3 * np.sin(2 * np.pi * .7 * t)) + .5 * np.sin(2 * np.pi * 57 * t); add(dr * ramp(0, 3.2, .15, .5) * .12)
# ---- thunder
def thunder(t0, g, long=1.6):
    n = filt(noise(), 25, 220, 3); r = filt(noise(), 60, 1800, 2); crack = env(t0, .002, .12, 1, 4) * filt(noise(), 800, 7000, 2)
    add(n * env(t0 + .03, .05, long, 1, 3) * g * 1.4 + r * env(t0 + .02, .04, long * .5, 1, 3) * g * .5 + crack * g * .7)
for t0, g in [(.4, .5), (1.88, .9), (2.34, .5), (2.98, .8), (4.1, .7), (5.2, .8), (6.1, .8)]: thunder(t0, g, .9 if g < .6 else 1.5)
# ---- alarm (two-tone), 0 - 1.46 loud, then faint outside
sir = np.where(((t * 2.7) % 1) < .58, 1, 0) * (np.where(((t * 5.4) % 1) < .5, 880, 660) * 0 + 1)
ph = 2 * np.pi * np.cumsum(np.where(((t * 2.7) % 1) < .5, 880, 660)) / SR
alarm = np.sign(np.sin(ph)) * .5 + np.sin(ph) * .5 + .25 * np.sin(2 * ph); alarm = filt(alarm, 300, 5000, 2) * (((t * 2.7) % 1) < .58)
a_env = np.where(t < 1.46, 1.0, np.where(t < 3.0, .12, 0.0)); add(alarm * a_env * .22, pan=.15)
# ---- pump motor hum, rising strain, then grind down and seize
f0 = np.where(t < 1.1, 60 + 25 * ramp(0, 1.1), 85 * np.maximum(0, 1 - (t - 1.1) / .36) ** 1.5 + 6)
motor_ph = 2 * np.pi * np.cumsum(f0) / SR; motor = (np.sin(motor_ph) + .5 * np.sin(2 * motor_ph) + .35 * np.sign(np.sin(3 * motor_ph))); motor = filt(motor, 40, 900, 2)
m_env = np.where(t < 1.45, 1, 0) * ramp(0, .8, .4, 1) * ramp(1.35, 1.45, 1, 0.0) ** 0 
m_env = np.where(t < 1.42, ramp(0, .8, .5, 1), 0.0) * (t < 1.42)
grind = filt(noise(), 400, 3500, 2) * (1 + np.sin(2 * np.pi * np.where(t < 1.1, 40, 40 * np.maximum(.1, 1 - (t - 1.1) / .36)) * t)) * ((t > .9) & (t < 1.42)) * ramp(.9, 1.25, 0, 1)
add(motor * m_env * .45, pan=-.2); add(grind * .35, pan=-.2)
# seize clunk + clang at 1.43
add(np.sin(2 * np.pi * (70 * np.exp(-(t - 1.43).clip(0) * 14) + 30) * (t - 1.43).clip(0)) * env(1.43, .002, .35, 1, 4) * .9 * (t >= 1.43))
for fr, dc, g in [(310, .5, .5), (770, .35, .4), (1390, .25, .3), (2230, .18, .2)]: add(np.sin(2 * np.pi * fr * t) * env(1.43, .001, dc, g, 5) * (t >= 1.43) * .3, pan=-.1)
# gauge slam: ping + thud at 0.8
add(np.sin(2 * np.pi * 1850 * t) * env(.8, .001, .5, 1, 5) * .25 * (t >= .8) + np.sin(2 * np.pi * 95 * t) * env(.8, .002, .2, 1, 5) * .4 * (t >= .8))
# electrical sparks: crackle 1.15 - 1.45 + zap
sp = np.zeros(N)
for k in range(220):
    c = rng.uniform(1.15, 1.46) if k < 150 else rng.uniform(1.0, 1.15)
    sp += env(c, .0003, rng.uniform(.004, .02), rng.uniform(.2, 1), 4) * (filt(noise(), 2000, 12000, 1))
zap = np.sign(np.sin(2 * np.pi * 120 * t)) * env(1.15, .002, .22, 1, 4) * (t >= 1.15); add(filt(zap, 100, 4000) * .5 + sp * 1.2, pan=.45)
# water hiss from the flange leak
add(filt(noise(), 1500, 9000) * ((t > .98) & (t < 1.5)) * ramp(.98, 1.2, 0, 1) * .08, pan=.1)
# ---- concrete cracking + groaning
for c in L['cracks']:
    for j in range(6):
        d = c + j * .045 + rng.uniform(0, .02); add(filt(noise(), 500, 4500, 2) * env(d, .001, rng.uniform(.015, .06), rng.uniform(.4, 1), 4) * .7, pan=rng.uniform(-.4, .4))
    add(filt(noise(), 100, 700, 2) * env(c, .01, .18, 1, 3) * .5)
groan = np.sin(2 * np.pi * np.cumsum(55 + 25 * ramp(1.7, 3.2) + 8 * np.sin(t * 9)) / SR) + .6 * np.sin(2 * np.pi * np.cumsum(83 + 30 * ramp(1.7, 3.2) + 6 * np.sin(t * 13)) / SR)
groan = filt(groan + .5 * filt(noise(), 80, 400, 2), 40, 450, 2) * ramp(1.65, 3.18, 0, 1) ** 1.5 * ((t > 1.65) & (t < 3.2)); add(groan * .55)
jet = filt(noise(), 1800, 8000, 2) * ramp(2.1, 3.2, 0, 1) ** 1.3 * ((t > 2.1) & (t < 3.2)); add(wide(None, 1800, 8000) * (ramp(2.1, 3.2, 0, 1) ** 1.3 * ((t > 2.1) & (t < 3.2))) * .035 / 1)
# ---- the burst at 3.2: boom, crack, slabs
B = 3.2; tb = (t - B).clip(0)
boom = np.sin(2 * np.pi * (28 + 90 * np.exp(-tb * 5)) * tb) * env(B, .003, 1.3, 1, 3.5) * (t >= B); add(boom * 1.3)
add(filt(noise(), 30, 500, 2) * env(B, .004, .9, 1, 3) * 1.0)
add(filt(noise(), 500, 9000, 1) * env(B, .001, .22, 1, 5) * .9)
for k in range(14): d = B + rng.uniform(0, .5); add(filt(noise(), 150, 2500, 2) * env(d, .002, rng.uniform(.05, .2), rng.uniform(.4, 1), 4) * .7, pan=rng.uniform(-.7, .7))
# ---- the roaring flood rush, 3.2 -> cut
rush = wide(None, 60, 1400) ; rmod = (1 + .25 * np.sin(t * 7) + .15 * np.sin(t * 13 + 1)); rush_env = ramp(3.2, 4.4, .25, 1) * (t > 3.15) * rmod
out += rush * rush_env * 1.6 / np.std(rush)
hiss = wide(None, 1500, 7000) * ramp(3.3, 4.6, .1, 1) * (t > 3.2) * rmod * .9; out += hiss / np.std(hiss) * .35 * ramp(3.3, 4.6, .2, 1) * (t > 3.2)
# ---- crashes: houses, cars, lamps, trees
def crunch(t0, g, pan, metal=True, long=.35):
    add(filt(noise(), 200, 4000, 2) * env(t0, .001, long, 1, 4) * .9 * g, pan=pan)
    for k in range(5): d = t0 + rng.uniform(0, .12); add(filt(noise(), 400, 6000, 1) * env(d, .001, rng.uniform(.02, .08), rng.uniform(.4, 1), 5) * .6 * g, pan=pan)
    add(np.sin(2 * np.pi * 55 * t) * env(t0, .002, .25, 1, 4) * g * .7, pan=pan)
    if metal:
        for fr in rng.uniform(250, 1800, 4): add(np.sin(2 * np.pi * fr * t) * env(t0, .001, rng.uniform(.08, .3), 1, 5) * .12 * g, pan=pan)
th = lambda x: L['T0'] + (x - L['x0']) / L['v']
def pan_for(x, t0): return float(np.clip(((x - (L['x0'] + L['v'] * (t0 - L['T0']))) + 900) / 900 - .2, -.8, .8))
for x in L['houses']:
    t0 = th(x - 100) + .18; crunch(t0, 1.1, rng.uniform(-.4, .4), False, .6)
    add(filt(noise(), 30, 300, 2) * env(t0, .02, .9, 1, 3) * 1.0)
    for k in range(8): d = t0 + rng.uniform(.05, .6); add(filt(noise(), 700, 5000, 1) * env(d, .001, .03, 1, 5) * .5, pan=rng.uniform(-.6, .6))
for c in L['cars']: t0 = th(c['x'] - 60) + .1; crunch(t0, .95, rng.uniform(-.5, .5), True, .3)
for l in L['lamps']:
    t0 = th(l['x'] - 20) + .1; add(np.sin(2 * np.pi * 420 * t) * env(t0, .001, .35, 1, 5) * .15, pan=rng.uniform(-.4, .4)); crunch(t0 + .4, .4, rng.uniform(-.4, .4), True, .2)
    add(filt(noise(), 2000, 9000, 1) * env(t0 + .15, .001, .08, 1, 5) * .5)  # sparks pop
for x in L['trees']: t0 = th(x - 40) + .2; add(filt(noise(), 150, 2500, 2) * env(t0, .05, .5, 1, 3) * .6, pan=rng.uniform(-.4, .4))
# ---- the cut: hard silence from 6.9
out *= (t < CUT) * np.minimum(1, (CUT - t) / .006)
out[:, 0] = np.nan_to_num(out[:, 0]); 
w = out / (np.max(np.abs(out)) + 1e-9) * .8
pcm = (np.clip(w.T, -1, 1) * 32767).astype('<i2')
with wave.open('/dev/shm/fo_raw.wav', 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(pcm.tobytes())
print('wrote /dev/shm/fo_raw.wav', w.shape)
