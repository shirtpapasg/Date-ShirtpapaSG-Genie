"""nudge_bubbles.py: after kit/bubble_layout.js, hand nudges for S1 EP8 (run after every layout).
No bubble page closer than 96 px to the top edge (the tail keeps pointing at the same spot)."""
import json
s = open("bubplace_p1.js").read(); i = s.index("window.BUBPLACE = ") + len("window.BUBPLACE = "); d, n = json.JSONDecoder().raw_decode(s[i:])
NUDGE_X = {"a13#0": 30, "b01#0": 400, "b01#1": 400, "b01#2": 400}   # b01: off Ms Lakshmi's hair and jasmine   # "id#page": dx
for k, dx in NUDGE_X.items():
    if k in d: d[k]["x"] = round(d[k]["x"] + dx, 1)
for k, b in d.items():
    dy = 96 + b["h"] / 2 - b["y"]
    if dy > 0:
        b["y"] = round(b["y"] + dy, 1)
        if "tip" in b: b["tip"][1] = round(b["tip"][1] - dy, 1)
open("bubplace_p1.js", "w").write(s[:i] + json.dumps(d, separators=(",", ":")) + s[i + n:])
