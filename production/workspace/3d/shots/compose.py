"""Join a background plate and per-frame transparent buddy frames into a 1920x1080, 60 fps video,
with a slow push-in so the whole picture keeps moving.
The 3D frames may be rendered at 30 fps (every 2nd frame number): each is then shown twice in the 60 fps video, while the
push-in (and any flat overlay drawn here) still moves on every one of the 60 frames a second.
Usage: python3 shots/compose.py BG.png FG_DIR OUT.mp4 [zoom_end]"""
import sys, os, glob, subprocess
from PIL import Image

bg_path, fg_dir, out = sys.argv[1:4]
zoom_end = float(sys.argv[4]) if len(sys.argv) > 4 else 1.07
import numpy as np
BG = np.asarray(Image.open(bg_path).convert("RGB")).astype(np.float32) / 255
a0p = os.path.join(fg_dir, "a0.png")
A0 = np.minimum(np.asarray(Image.open(a0p).convert("RGBA")).astype(np.float32)[:, :, 3:4] / 255, 0.95) if os.path.exists(a0p) else 0.0
frames = sorted(glob.glob(os.path.join(fg_dir, "f*.png")))
W, H = 1920, 1080
CXF, CYF = 0.5, 0.52            # the push-in aims at the buddies, a little below centre
ff = subprocess.Popen(
    ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "60",
     "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "medium", "-movflags", "+faststart", out],
    stdin=subprocess.PIPE)
import re
nums = [int(re.search(r'f(\d+)\.png$', f).group(1)) for f in frames]
DUP = (nums[1] - nums[0]) if len(nums) > 1 else 1          # 2 when the 3D picture was rendered at 30 fps
n = len(frames) * DUP; last = None
for i in range(n):
    f = frames[i // DUP]
    if f != last:
        fg = np.asarray(Image.open(f).convert("RGBA")).astype(np.float32) / 255; last = f
    al = fg[:, :, 3:4]
    # buddies go over the plate; the plate is darkened only by the extra shadow the buddies add
    # beyond what the empty stage already shows in this pass (A0), so no band appears on the floor
    px = fg[:, :, :3] * al + BG * np.clip((1 - al) / (1 - A0), 0, 1)
    im = Image.fromarray((np.clip(px, 0, 1) * 255 + 0.5).astype(np.uint8))
    u = i / max(1, n - 1); e = u * u * (3 - 2 * u); z = 1 + (zoom_end - 1) * e
    cw, ch = im.width / z, im.height / z
    x0 = (im.width - cw) * CXF; y0 = (im.height - ch) * CYF
    im = im.resize((W, H), Image.LANCZOS, box=(x0, y0, x0 + cw, y0 + ch))
    ff.stdin.write(im.tobytes())
ff.stdin.close(); ff.wait()
print("WROTE", out, n, "frames")
