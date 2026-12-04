"""Join a background plate and per-frame transparent buddy frames into a 1920x1080, 60 fps video,
with a slow push-in so the whole picture keeps moving.
Usage: python3 shots/compose.py BG.png FG_DIR OUT.mp4 [zoom_end]"""
import sys, os, glob, subprocess
from PIL import Image

bg_path, fg_dir, out = sys.argv[1:4]
zoom_end = float(sys.argv[4]) if len(sys.argv) > 4 else 1.07
bg = Image.open(bg_path).convert("RGBA")
frames = sorted(glob.glob(os.path.join(fg_dir, "f*.png")))
W, H = 1920, 1080
CXF, CYF = 0.5, 0.52            # the push-in aims at the buddies, a little below centre
ff = subprocess.Popen(
    ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "60",
     "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "medium", "-movflags", "+faststart", out],
    stdin=subprocess.PIPE)
n = len(frames)
for i, f in enumerate(frames):
    im = bg.copy(); im.alpha_composite(Image.open(f).convert("RGBA"))
    u = i / max(1, n - 1); e = u * u * (3 - 2 * u); z = 1 + (zoom_end - 1) * e
    cw, ch = im.width / z, im.height / z
    x0 = (im.width - cw) * CXF; y0 = (im.height - ch) * CYF
    im = im.convert("RGB").resize((W, H), Image.LANCZOS, box=(x0, y0, x0 + cw, y0 + ch))
    ff.stdin.write(im.tobytes())
ff.stdin.close(); ff.wait()
print("WROTE", out, n, "frames")
