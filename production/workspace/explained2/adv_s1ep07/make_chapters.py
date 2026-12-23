"""make_chapters.py [intro seconds = 18] -> out/chapters.txt: the chapter list in FULL-FILE times (intro + body), from the built timeline
(each chapter starts at the cut that opens its first shot: a mark, or a line's start less the usual lead)."""
import json, sys
intro = float(sys.argv[1]) if len(sys.argv) > 1 else 18.0
tl = json.load(open("tl_p1.json")); L, M, order = tl["lines"], tl["marks"], tl["order"]
def cut(k):
    if k in M: return M[k]
    i = order.index(k); a = L[k]["t"]
    return a - .08 if i == 0 else a - min(.35, (a - L[order[i - 1]]["end"]) * .5)
CH = [("Laban Rata, 2 a.m.", None), ("The trade", "flashin"), ("Act 1: No compass", "a01"), ("The needle turns", "r01"), ("Act 2: The crack", "b01"),
      ("Act 3: Two groups", "e01"), ("The edge", "f01"), ("Dawn", "dawn"), ("What we learned", "z13")]
out = ["0:00 Intro"]
for name, k in CH:
    t = int(intro + (0 if k is None else cut(k)) + .5); out.append(f"{t // 60}:{t % 60:02d} {name}")
open("out/chapters.txt", "w").write("\n".join(out) + "\n"); print("\n".join(out))
