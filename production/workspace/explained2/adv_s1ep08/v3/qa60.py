"""qa60.py: REAL frames per second. For every shot span of the plan (or the whole file with --whole) count the frames of the 60 fps file that
differ from the frame before (any pixel of the 1280x720 grey picture changed by 2 or more) and report unique frames per second, lowest first.
A 24 fps clip padded to 60 shows about 24; code motion drawn per frame shows about 60. Cards (still text pages) are listed apart.
  python3 qa60.py final.mp4 [--whole]      (video time = story time, + 18 s after the series intro)"""
import sys, json, subprocess, numpy as np
f = sys.argv[1]; Wd, Hd = 1280, 720
p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", f, "-vf", "scale=%d:%d,format=gray" % (Wd, Hd), "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
ch = []; prev = None
while True:
    b = p.stdout.read(Wd * Hd)
    if len(b) < Wd * Hd: break
    a = np.frombuffer(b, np.uint8).astype(np.int16); ch.append(0 if prev is None else int(np.abs(a - prev).max() >= 2)); prev = a
ch = np.array(ch); n = len(ch); fps = 60.0
if "--whole" in sys.argv: print("%s: %d frames, %.1f unique frames per second" % (f, n, ch[1:].sum() / (n - 1) * fps)); sys.exit()
import build3 as B
pl = json.load(open(B.OUT + "plan.json")); IA = pl["intro_at"]; rows = [("series intro", IA, IA + 18, "intro")]
for s in pl["shots"]:
    a, b = s["a"], s["b"]
    if a < IA < b: b = IA        # (the intro sits between shots)
    vt = lambda t: t + 18 if t >= IA - 1e-6 else t
    rows.append((" ".join(s["ids"]) or s["spec"][1], vt(a), vt(a) + (b - a), s["spec"][0]))
out = []
for name, a, b, kind in rows:
    i, j = int(a * fps) + 2, min(n, int(b * fps) - 1)
    if j - i < 6: continue
    out.append((ch[i:j].sum() / (j - i) * fps, name, a, b, kind))
mv = sorted(o for o in out if o[4] != "card"); cards = [o for o in out if o[4] == "card"]
print("%s: %d frames; %d shot spans measured" % (f, n, len(out)))
print("lowest unique frames per second (moving shots):"); [print("  %5.1f  %-14s %7.2f - %7.2f  %s" % o) for o in mv[:8]]
print("cards (still pages):", ", ".join("%s %.1f" % (o[1], o[0]) for o in cards))
print("RESULT:", "PASS: every moving shot has at least 55 unique frames per second" if mv[0][0] >= 55 else "FAIL: %d shots under 55" % sum(1 for o in mv if o[0] < 55))
