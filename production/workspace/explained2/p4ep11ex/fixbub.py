"""fixbub.py: after ../kit/bubble_layout.js, hand chosen bubble pages back to the scene's own spot (the say() x, y in the shot list).
Used where a shot is composed with its bubble place already chosen (a drop crossing the whole frame, the words card)."""
import json, re
KEEP_SCENE_SPOT = ["m102m#0", "n102#0", "n106#0", "n104#0", "n104#1", "n104#2"]   # P4 EP11: Momo's "Say it with me!" bubble stays above her in the disc; her line 2 keeps its spot above the easel; Basil's mark sentence keeps its spot inside the frame (the layout pushed it to the left edge); Pip's n104 above the easel (the layout squeezed it onto the cylinder)
s = open("bubplace_p1.js").read(); m = re.search(r"window\.BUBPLACE\s*=\s*(\{.*\})\s*;?\s*$", s, re.S); B = json.loads(m.group(1))
for k in KEEP_SCENE_SPOT: B.pop(k, None)
open("bubplace_p1.js", "w").write("window.BUBPLACE = " + json.dumps(B) + ";\n"); print("scene spots kept for", KEEP_SCENE_SPOT)
