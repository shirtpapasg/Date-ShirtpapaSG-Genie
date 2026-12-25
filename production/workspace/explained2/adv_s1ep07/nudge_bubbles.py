"""nudge_bubbles.py: after kit/bubble_layout.js, move the few bubble pages that the shot check finds a few px over the frame edge (run after every layout)."""
import json, re
s = open("bubplace_p1.js").read(); i = s.index("window.BUBPLACE = ") + len("window.BUBPLACE = "); d, n = json.JSONDecoder().raw_decode(s[i:])
for k, dx in {"c21#1": 24, "e04#1": 22, "e04#2": 22, "x16#1": -18, "d02#1": 30, "x14#1": 8, "z05#1": -12}.items():
    if k in d: d[k]["x"] = round(d[k]["x"] + dx, 1)
open("bubplace_p1.js", "w").write(s[:i] + json.dumps(d, separators=(",", ":")) + s[i + n:])
# stills pass: bubbles lifted off the thing the line is about (the needle, the treeshrew)
s = open("bubplace_p1.js").read(); i = s.index("window.BUBPLACE = ") + len("window.BUBPLACE = "); d, n = json.JSONDecoder().raw_decode(s[i:])
for k, y in {"a08#0": 430, "a08#1": 430, "a08#2": 430, "z08#0": 300}.items():
    if k in d: d[k]["y"] = y
open("bubplace_p1.js", "w").write(s[:i] + json.dumps(d, separators=(",", ":")) + s[i + n:])
# the seat carry: Ayu's bubble goes above all three heads on one line, not squeezed between the carriers' heads
s = open("bubplace_p1.js").read(); i = s.index("window.BUBPLACE = ") + len("window.BUBPLACE = "); d, n = json.JSONDecoder().raw_decode(s[i:])
if "x28#0" in d: d["x28#0"]["y"] = min(d["x28#0"]["y"], 200)
open("bubplace_p1.js", "w").write(s[:i] + json.dumps(d, separators=(",", ":")) + s[i + n:])
s = open("bubplace_p1.js").read(); i = s.index("window.BUBPLACE = ") + len("window.BUBPLACE = "); d, n = json.JSONDecoder().raw_decode(s[i:])
if "r12#2" in d: d["r12#2"]["x"] = round(d["r12#2"]["x"] - 30, 1)
open("bubplace_p1.js", "w").write(s[:i] + json.dumps(d, separators=(",", ":")) + s[i + n:])
# stills gate, round 2: no bubble page closer than 96 px to the top edge (the tail keeps pointing at the same spot)
s = open("bubplace_p1.js").read(); i = s.index("window.BUBPLACE = ") + len("window.BUBPLACE = "); d, n = json.JSONDecoder().raw_decode(s[i:])
for k, b in d.items():
    dy = (66 if k.split("#")[0] in ("r12", "c17", "x10") else 96) + b["h"] / 2 - b["y"]   # r12, c17, x10: 96 would put the bubble on the speaker
    if dy > 0:
        b["y"] = round(b["y"] + dy, 1)
        if "tip" in b: b["tip"][1] = round(b["tip"][1] - dy, 1)
open("bubplace_p1.js", "w").write(s[:i] + json.dumps(d, separators=(",", ":")) + s[i + n:])
