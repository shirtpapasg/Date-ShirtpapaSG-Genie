"""make_line8.py: one extra buddy line for EP8 v3, made with the same free local voice as that buddy's other EP8 lines (make_voice.py's buddy():
the Character Voice Kit recipe on Kokoro, 12% slower, -18 dB RMS, 48 kHz). Words are spread by length; the mouth track comes from the sound.
  /home/user/heart-tts/venv/bin/python make_line8.py o02b pip "Finally, clear sky!"     -> /home/user/ep8work/voice/<id>.wav + .json"""
import os, sys, json, numpy as np, soundfile as sf
E = "/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2"; sys.path.insert(0, E + "/characters/sprites")
import voice_maker as vm, talk_voice as tv
id, who, text = sys.argv[1:4]; D = "/home/user/heart-tts"; V = "/home/user/ep8work/voice"
k = vm.load(D + "/kokoro.onnx", D + "/voices.bin")
c = dict(vm.CHARACTERS[who]); c["speed"] = c["speed"] * c.pop("slow", .88)
x, sr = vm.speak(k, text, c, gap=.22, para_gap=0)
idx = np.where(np.abs(x) > .01)[0]; x = x[max(0, idx[0] - 240): idx[-1] + 2400].astype(np.float64)
sp = x[np.abs(x) > .003]; x = np.clip(x * (10 ** (-18 / 20) / np.sqrt(np.mean(sp ** 2))), -.98, .98)
n = int(len(x) * 48000 / sr); X = np.fft.rfft(x); Y = np.zeros(n // 2 + 1, complex); m = min(len(X), len(Y)); Y[:m] = X[:m]; x = np.fft.irfft(Y, n) * (n / len(x))
sf.write(f"{V}/{id}.wav", x.astype(np.float32), 48000, subtype="PCM_16"); Dn = len(x) / 48000
toks = text.split(); tot = sum(len(t) + 2 for t in toks); cur = .05; words = []
for t in toks: L = (Dn - .1) * (len(t) + 2) / tot; words.append({"w": t, "a": round(cur, 3), "b": round(cur + L * .85, 3)}); cur += L
op, lv = tv.envelope(x, 48000); lvl = tv.level(x, 48000, op)
json.dump({"who": who, "text": text, "vo": {}, "dur": round(Dn, 3), "words": words, "aligned": False, "fps": 30, "open": [round(float(v), 2) for v in op], "mouth": tv.mouth_track(lvl), "stress": tv.stresses(lv)}, open(f"{V}/{id}.json", "w"))
print(id, who, round(Dn, 2))
