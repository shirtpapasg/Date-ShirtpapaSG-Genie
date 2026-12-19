"""fix_a311.py (S1 EP6 QA round 1): Momo's "The pump! Pip's in the pull!" was heard as "...pool". The words are unchanged. Kokoro already
says the short vowel of "pull" (measured: F1 about 740 Hz, F2 about 1180 Hz, against F1 about 500 Hz for the same recipe saying "pool"),
but it holds the vowel as long as a long vowel. This takes the line's first recording (kept as voice/a311_take1.wav), shortens the voiced
part of "pull" to 68 % (Praat overlap-add, pitch kept), lifts that word 1.5 dB, and pads the end with silence so the clip keeps its
length EXACTLY (the timeline does not move). The word times and the mouth track are made again.
  /home/user/heart-tts/venv/bin/python fix_a311.py"""
import os, sys, json, numpy as np, soundfile as sf, parselmouth
from parselmouth.praat import call
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, "..", "characters", "sprites")); import talk_voice as tv
V = os.path.join(H, "voice"); src = os.path.join(V, "a311_take1.wav"); js = os.path.join(V, "a311_take1.json")
if not os.path.exists(src): os.replace(os.path.join(V, "a311.wav"), src); os.replace(os.path.join(V, "a311.json"), js)
x, sr = sf.read(src); J = json.load(open(js)); n0 = len(x); W = J["words"]; a, b = W[-1]["a"], W[-1]["b"]
snd = parselmouth.Sound(x.astype(np.float64), sr); pit = snd.to_pitch(time_step=.005, pitch_floor=150, pitch_ceiling=700); f0 = pit.selected_array["frequency"]; ts = pit.xs()
v = [t for t, f in zip(ts, f0) if f > 0 and a + .04 <= t <= b + .12]; v0, v1 = v[0] + .02, v[-1]   # the voiced part of the last word (after the p)
K = .68; mm = call(snd, "To Manipulation", .01, 150, 700); dt = call("Create DurationTier", "d", 0, snd.duration)
for t, k in ((v0 - .012, 1), (v0, K), (v1, K), (v1 + .012, 1)): call(dt, "Add point", t, k)
call([dt, mm], "Replace duration tier"); y = call(mm, "Get resynthesis (overlap-add)").values[0]; cut = (v1 - v0) * (1 - K)
i0 = int((a - .02) * sr); g = np.ones(len(y)); r = int(.02 * sr); G = 10 ** (1.5 / 20); g[i0:] = G; g[i0 - r:i0] = np.linspace(1, G, r); y = np.clip(y * g, -.98, .98)
y = np.concatenate([y, np.zeros(max(0, n0 - len(y)))])[:n0]; sf.write(os.path.join(V, "a311.wav"), y.astype(np.float32), sr, subtype="PCM_16")
W[-1]["b"] = round(W[-1]["b"] - cut, 3); op, lv = tv.envelope(y, sr); lvl = tv.level(y, sr, op)
J.update({"words": W, "open": [round(float(q), 2) for q in op], "mouth": tv.mouth_track(lvl), "stress": tv.stresses(lv), "dur": round(n0 / sr, 3), "fix": "QA round 1: the vowel of 'pull' shortened to 68 %, +1.5 dB (fix_a311.py)"})
json.dump(J, open(os.path.join(V, "a311.json"), "w")); print("a311: voiced part of 'pull'", round(v0, 3), "-", round(v1, 3), "s cut by", round(cut, 3), "s; dur", J["dur"], "frames open", len(J["open"]))
