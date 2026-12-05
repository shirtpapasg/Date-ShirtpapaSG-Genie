"""fixbub.py: after ../kit/bubble_layout.js, hand chosen bubble pages back to the scene's own spot (the say() x, y in the shot list).
Used where a shot is composed with its bubble place already chosen (a drop crossing the whole frame, the words card)."""
import json, re
KEEP_SCENE_SPOT = ["m102#0", "m102m#0", "m102b#0", "m102p#0", "p102#0", "p102#1", "p103#0", "p103#1", "z112#0", "a105#0"]   # P4 EP9: the "Say it with me!" bubbles stay above the reader in the disc (the layout slid one onto the card); Momo's and Pip's picks keep their spot beside the head (the layout squeezed them into the top)
s = open("bubplace_p1.js").read(); m = re.search(r"window\.BUBPLACE\s*=\s*(\{.*\})\s*;?\s*$", s, re.S); B = json.loads(m.group(1))
for k in KEEP_SCENE_SPOT: B.pop(k, None)
open("bubplace_p1.js", "w").write("window.BUBPLACE = " + json.dumps(B) + ";\n"); print("scene spots kept for", KEEP_SCENE_SPOT)
