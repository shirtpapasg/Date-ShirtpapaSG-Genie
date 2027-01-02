"""camera_check8.py <video.mp4> [--t0 story_seconds_offset]: the kit's camera_motion_check.py (unchanged, run as it is), with EP8's one exception
reported apart: the CABIN set rocks as a whole at the teacher's request (2 Jan 2027: "Rock the inner boat scene a bit as the ocean during raining
days will be really bumpy"). Every moving span the kit finds is matched to the plan: spans inside a cabin shot are listed as ROCKING SET; every
other moving span counts against the episode's 2 allowed camera moves (K0 and K14, the Kling clips).
  --story : the video is the story without the series intro (a proxy or a span); default: the final file (intro of 18 s at plan intro_at)
  --off S : the video starts at story second S (a span made by span.py)"""
import sys, json, re, subprocess, build3 as B
v = sys.argv[1]; story = "--story" in sys.argv; off = float(sys.argv[sys.argv.index("--off") + 1]) if "--off" in sys.argv else 0.0
pl = json.load(open(B.OUT + "plan.json")); IA = pl["intro_at"]
r = subprocess.run([sys.executable, "/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/qa/camera_motion_check.py", v, "--max", "99"], capture_output=True, text=True); print(r.stdout.strip())
def st(t): t += off; return t if (story or off or t < IA) else t - 18        # video time -> story time
rock = [(s["a"], s["b"], "/".join(s["ids"])) for s in pl["shots"] if s["spec"][0] == "talk" and s["spec"][1] in B.ROCK_SETS]
mv = [(float(a), float(b), float(c)) for a, b, c in re.findall(r"^\s+([\d.]+) - \s*([\d.]+)\s+travel up to\s+([\d.]+) px", r.stdout, re.M)]; rk = []; cam = []
for a, b, px in mv:
    hit = [n for x, y, n in rock if st(a) < y - .05 and st(b) > x + .05 and min(st(b), y) - max(st(a), x) > .6 * (b - a)]
    (rk if hit else cam).append((a, b, px, hit))
print("ROCKING SET (teacher's exception, cabin shots %s): %d moving spans" % (", ".join(n for _, _, n in rock), len(rk)))
for a, b, px, hit in rk: print("  %7.2f - %7.2f  travel up to %4.0f px  (cabin: %s)" % (a, b, px, ", ".join(hit)))
print("CAMERA MOVES outside the rocking set: %d (allowed: 2)" % len(cam))
for a, b, px, _ in cam: print("  %7.2f - %7.2f  travel up to %4.0f px" % (a, b, px))
print("RESULT:", "PASS" if len(cam) <= 2 else "FAIL"); sys.exit(0 if len(cam) <= 2 else 1)
