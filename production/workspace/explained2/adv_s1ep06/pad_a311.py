"""pad_a311.py (S1 EP6 round 4, 18 Dec 2026): a311 is re-recorded as "The pump's pulling Pip in!" (1.475 s; the old take, "The pump! Pip's in the pull!", was
2.072 s). The clip is padded with silence to the old 2.072 s so the timeline, the music and every cue after it stay exactly where they were; the
mouth tracks are padded with closed-mouth frames. Run once after make_voice.py:  python3 pad_a311.py"""
import json, numpy as np, soundfile as sf
V = "/dev/shm/adv_s1ep06/voice/a311"; OLD = 2.072
x, sr = sf.read(V + ".wav"); n = int(round(OLD * sr))
if len(x) < n:
    sf.write(V + ".wav", np.concatenate([x, np.zeros(n - len(x))]), sr)
    j = json.load(open(V + ".json")); j["dur"] = OLD; nf = int(round(OLD * j["fps"]))
    for k in ("mouth", "open"):
        if len(j[k]) < nf: j[k] = j[k] + [0] * (nf - len(j[k]))
    json.dump(j, open(V + ".json", "w")); print("padded", len(x) / sr, "->", OLD)
