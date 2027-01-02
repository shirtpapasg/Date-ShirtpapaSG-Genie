"""fixbub.py: after ../kit/bubble_layout.js, hand chosen bubble pages back to the scene's own spot (the say() x, y in the shot list).
Used where a shot is composed with its bubble place already chosen (a drop crossing the whole frame, the words card)."""
import json, re
KEEP_SCENE_SPOT = ["m1s#0", "m2s#0", "m3s#0", "m4s#0", "n102#0", "n102b#0"]   # P5 EP9: four cards (Pip, Basil, Basil, Momo), each "Say it with me!" above the reader in the disc; Basil's easel close keeps its bubbles. P5 EP8: two cards (Basil, Pip), each "Say it with me!" above the reader in the disc; Momo's easel close keeps its bubbles. P5 EP7: two cards (Momo, Basil), each "Say it with me!" above the reader in the disc; Pip's easel close keeps its bubbles. P5 EP6: three cards, Momo reads; P5 EP5: four cards, Pip reads; P5 EP4: three cards, Basil reads (as P5 EP1); P5 EP1 (n104 is Heart: no bubble); P4 EP2 (as EP1, EP20-22): each Mark Sentence card's "Say it with me!" bubble stays above Basil in the disc (the scene's spot)
s = open("bubplace_p1.js").read(); m = re.search(r"window\.BUBPLACE\s*=\s*(\{.*\})\s*;?\s*$", s, re.S); B = json.loads(m.group(1))
for k in KEEP_SCENE_SPOT: B.pop(k, None)
open("bubplace_p1.js", "w").write("window.BUBPLACE = " + json.dumps(B) + ";\n"); print("scene spots kept for", KEEP_SCENE_SPOT)
