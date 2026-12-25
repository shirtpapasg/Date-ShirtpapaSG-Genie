"""make_tl.py: the reel's timeline -> tl.js (window.TL) and tl.json. The beats follow the series' timing table
(Plans/videos/Instagram-Reels-S1.md); where a voiced line is longer than its slot the beat moves (see NOTE). Each line: start (s), its voice
file's length, its sentence spans and its 30 fps mouth track (voice/<id>.json, made by make_voice.py)."""
import json, os
V = os.environ.get("VOICE", "/home/user/render_store/reels/reel1/voice"); H = os.path.dirname(os.path.abspath(__file__))
START = {"dr1": 0.45, "p1": 8.6, "m1": 11.6, "p2": 13.75}
BEATS = {"cover": 0, "ask": 0.45, "many": 3.45, "cross": 6.5, "buddies": 8.5, "why": 11.6, "vapour": 13.75, "exam": 17.7, "teaser": 22.3, "END": 25.0}
NOTE = "table: hook 0-3, wrong 3-7, cross 7-9, buddies 9-17, exam 17-22, teaser 22-25; here cross 6.5, buddies 8.5-17.55, exam 17.7, teaser 22.3 (the three buddy lines need 8.6 s of voice + gaps)"
TL = {"beats": BEATS, "note": NOTE, "lines": {}}
for id, t0 in START.items():
    d = json.load(open(f"{V}/{id}.json"))
    TL["lines"][id] = {"who": d["who"], "text": d["text"], "t": t0, "end": round(t0 + d["dur"], 3), "dur": d["dur"], "sents": [[round(t0 + a, 3), round(t0 + b, 3)] for a, b in d["sents"]], "mouth": d["mouth"]}
json.dump(TL, open(f"{H}/tl.json", "w"), indent=0); open(f"{H}/tl.js", "w").write("window.TL = " + json.dumps(TL) + ";\n")
for id, L in TL["lines"].items(): print(id, L["who"], L["t"], "->", L["end"], L["sents"])
