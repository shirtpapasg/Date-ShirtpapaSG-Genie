"""span.py: render one span of the story (picture only) for a test:  python3 span.py <from s> <to s> out.mp4 [height 720] [fps 60]"""
import sys, json, subprocess, build3 as B
a, b, out = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3]; hgt = int(sys.argv[4]) if len(sys.argv) > 4 else 720; fps = int(sys.argv[5]) if len(sys.argv) > 5 else 60
pl = json.load(open(B.OUT + "plan.json")); B.PL[0] = pl; F = B.Frames(pl)
p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "%dx%d" % (B.W, B.H), "-r", str(fps), "-i", "-", "-vf", "scale=-2:%d" % hgt, "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
for k in range(int((b - a) * fps)): p.stdin.write(F.frame(a + k / fps).convert("RGB").tobytes())
p.stdin.close(); p.wait(); print(out)
