"""make_heart8.py: one Heart (narrator) line re-made for EP8 v3 with the episode's own free local recipe: make_voice.py's heart() (Kokoro af_heart,
speed .90, pitch swing x1.6, -21.7 dB RMS, .5 s between sentences, 48 kHz) and its aligner for the word times. Nothing is sent anywhere.
  cd adv_s1ep08 && /home/user/heart-tts/venv/bin/python /home/user/ep8work/v3/make_heart8.py z01 "Eight people. All safe. ..."   -> /home/user/ep8work/voice/<id>.wav + .json"""
import os, sys, json
E = "/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/adv_s1ep08"; os.chdir(E); sys.path.insert(0, E)
src = open(E + "/make_voice.py").read(); src = src[:src.index("\nbad = []\nfor it in SEQ:")]          # the recipes and the aligner, not the loop over the script
id, text = sys.argv[1], sys.argv[2]; sys.argv = ["make_voice.py"]; g = {"__name__": "mv", "__file__": E + "/make_voice.py"}; exec(compile(src, "make_voice.py", "exec"), g)
V = "/home/user/ep8work/voice"; f = f"{V}/{id}.wav"
x, sr = g["heart"](text); x = g["up48"](g["np"].asarray(x, g["np"].float64), sr); g["sf"].write(f, x.astype(g["np"].float32), 48000, subtype="PCM_16")
words, ok = g["align"](text, f); tv = g["tv"]; op, lv = tv.envelope(x, 48000); lvl = tv.level(x, 48000, op)
json.dump({"who": "heart", "text": text, "vo": {}, "dur": round(len(x) / 48000, 3), "words": words, "aligned": ok, "fps": 30, "open": [round(float(v), 2) for v in op], "mouth": tv.mouth_track(lvl), "stress": tv.stresses(lv)}, open(f"{V}/{id}.json", "w"))
print(id, round(len(x) / 48000, 2), "aligned" if ok else "PROPORTIONAL")
