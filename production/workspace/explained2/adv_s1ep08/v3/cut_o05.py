"""cut_o05.py: the teacher's free fix for Kuya Jun's o05 (2 Jan 2027, "Cut it for free"): the words "Twelve people" are cut out of his own recording,
so he says "...Boat Tala sank on a reef. Safe on a small island...". Nothing is re-voiced and nothing is sent anywhere.
The cut runs from inside the silence after "reef." (3.78 s) to the start of the "s" of "safe" (4.505 s, read off the sound: the hiss starts there),
with a 6 ms fade each side, so there is no click and his pause after "reef." stays. The first take is kept as o05_twelve.wav / .json.
  /home/user/heart-tts/venv/bin/python cut_o05.py        -> /home/user/ep8work/voice/o05.wav + .json"""
import os, sys, json, shutil, numpy as np, soundfile as sf
E = "/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2"; sys.path.insert(0, E + "/characters/sprites")
import talk_voice as tv
V = "/home/user/ep8work/voice"; A, Bc = 3.78, 4.505
if not os.path.exists(V + "/o05_twelve.wav"): shutil.copy(V + "/o05.wav", V + "/o05_twelve.wav"); shutil.copy(V + "/o05.json", V + "/o05_twelve.json")
x, sr = sf.read(V + "/o05_twelve.wav"); J = json.load(open(V + "/o05_twelve.json")); f = int(.006 * sr)
a = x[:int(A * sr)].copy(); b = x[int(Bc * sr):].copy(); a[-f:] *= np.linspace(1, 0, f); b[:f] *= np.linspace(0, 1, f); y = np.concatenate([a, b])
sf.write(V + "/o05.wav", y.astype(np.float32), sr, subtype="PCM_16"); cut = Bc - A; words = []
for w in J["words"]:
    if w["w"] in ("Twelve", "people"): continue
    if w["a"] > A: w = {"w": w["w"].capitalize() if w["w"] == "safe" else w["w"], "a": round(max(A + .01, w["a"] - cut), 3), "b": round(w["b"] - cut, 3)}
    words.append(w)
op, lv = tv.envelope(y, sr); lvl = tv.level(y, sr, op)
J.update(text="Coast Guard, Coast Guard. SOS. Boat Tala sank on a reef. Safe on a small island...", dur=round(len(y) / sr, 3), words=words, open=[round(float(v), 2) for v in op], mouth=tv.mouth_track(lvl), stress=tv.stresses(lv))
json.dump(J, open(V + "/o05.json", "w")); print("o05", J["dur"], "s;", " ".join(w["w"] for w in words))
