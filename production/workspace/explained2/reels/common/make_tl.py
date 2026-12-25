"""make_tl.py <reel number>: reel N's timeline -> reels/reelN/tl.js (window.TL) and tl.json, from reels/reelN/timing.json
{"start": {line id: start s}, "beats": {...}, "note": "..."} and the voice files' lengths, sentence spans and 30 fps mouth tracks
(/home/user/render_store/reels/reelN/voice/<id>.json, made by make_voice.py). Reel 1's make_tl.py, made shared."""
import json, os, sys
N = int(sys.argv[1]); H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", f"reel{N}")
V = os.environ.get("VOICE", f"/home/user/render_store/reels/reel{N}/voice"); T = json.load(open(f"{H}/timing.json"))
TL = {"beats": T["beats"], "note": T.get("note", ""), "lines": {}}
for id, t0 in T["start"].items():
    d = json.load(open(f"{V}/{id}.json"))
    TL["lines"][id] = {"who": d["who"], "text": d["text"], "t": t0, "end": round(t0 + d["dur"], 3), "dur": d["dur"], "sents": [[round(t0 + a, 3), round(t0 + b, 3)] for a, b in d["sents"]], "mouth": d["mouth"]}
json.dump(TL, open(f"{H}/tl.json", "w"), indent=0); open(f"{H}/tl.js", "w").write("window.TL = " + json.dumps(TL) + ";\n")
prev = None
for id, L in sorted(TL["lines"].items(), key=lambda kv: kv[1]["t"]):
    gap = "" if prev is None else f"  (gap {L['t'] - prev:+.2f})"; prev = L["end"]
    print(N, id, L["who"], L["t"], "->", L["end"], gap)
if prev > T["beats"]["teaser"] - .1: print("WARNING: the last line runs into the teaser")
