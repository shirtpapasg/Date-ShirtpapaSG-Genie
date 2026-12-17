"""Uncle Lim's eyes and brows, redrawn after the teacher's eye sheet (buddies/UncleLim/ref/lim_eye_sheet.jpg) as a picture
with a clear background for the 3D face (his real 3D glasses sit in front of it). Sizes are in units of the glasses'
radius R, measured from the sheet: eye white 0.54 x 0.60, pupil 0.27, brow 1.2 above the eye centre.
states: open | half | closed | happy | surprised | sad | determined | left | right;  blink 0..1 closes any open state.
eyes_image(...) returns a PIL RGBA picture;  set_eyes(...) (inside Blender) puts it on the loaded Uncle Lim."""
import math
from PIL import Image, ImageDraw, ImageChops
K = 160                                         # pixels per R
EXR, X0, Z0, Z1 = 1.309, 2.91, -0.80, 1.60      # eye centre = +-EXR from the middle; the picture spans x +-X0, z Z0..Z1 (all in R)
W, H = int(2 * X0 * K), int((Z1 - Z0) * K)
INK, WHITE, BROW = (61, 41, 28, 255), (255, 255, 255, 255), (64, 46, 36, 255)
STATES = ["open", "half", "closed", "happy", "surprised", "sad", "determined", "left", "right"]
def eyes_image(state="open", blink=0.0):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    if blink > 0.5 and state not in ("closed", "happy"): state = "closed"
    for s in (-1, 1):                            # s = -1: the eye at the picture's left; 'inner' is towards the nose
        P = lambda x, z: ((X0 + s * EXR + x) * K, (Z1 - z) * K)
        def curve(p0, c, p1, w, col, lay):
            d = ImageDraw.Draw(lay)
            for i in range(161):
                t = i / 160; x, y = P((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1])
                d.ellipse((x - w * K / 2, y - w * K / 2, x + w * K / 2, y + w * K / 2), fill=col)
        inn = -s                                 # x direction towards the nose for this eye
        if state == "closed": curve((-0.40, 0.04), (0, -0.30), (0.40, 0.04), 0.085, INK, im)
        elif state == "happy": curve((-0.40, -0.14), (0, 0.44), (0.40, -0.14), 0.10, INK, im)
        else:
            rx, rz = (0.62, 0.68) if state == "surprised" else (0.58, 0.44) if state in ("left", "right") else (0.54, 0.60)
            pr = 0.17 if state == "surprised" else 0.27; px = {"left": -0.20, "right": 0.20}.get(state, 0.04 * inn); pz = -0.14 if state == "half" else -0.06 if state in ("sad", "determined") else 0.0
            lid = None                           # the lid: a straight edge; everything above it is hidden
            if state == "half": lid = ((-1, 0.06), (1, 0.06))
            if state == "sad": lid = ((-inn * 0.7, -0.02), (inn * 0.7, 0.42))            # high at the nose side, low outside
            if state == "determined": lid = ((-inn * 0.7, 0.40), (inn * 0.7, 0.00))      # low at the nose side
            mask = Image.new("L", (W, H), 0); dm = ImageDraw.Draw(mask); x0, y0 = P(-rx, rz); x1, y1 = P(rx, -rz); dm.ellipse((min(x0, x1), y0, max(x0, x1), y1), fill=255)
            if lid:
                (ax, az), (bx, bz) = lid; dm.polygon([P(ax * 2, az + (az - bz)), P(bx * 2, bz + (bz - az)), P(bx * 2, 3), P(ax * 2, 3)], fill=0)
            lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dl = ImageDraw.Draw(lay); dl.ellipse((min(x0, x1), y0, max(x0, x1), y1), fill=WHITE, outline=INK, width=int(0.07 * K))
            cx, cy = P(px, pz); dl.ellipse((cx - pr * K, cy - pr * K, cx + pr * K, cy + pr * K), fill=INK); hx, hy = P(px - 0.09, pz + 0.10); dl.ellipse((hx - 0.075 * K, hy - 0.075 * K, hx + 0.075 * K, hy + 0.075 * K), fill=WHITE)
            lay.putalpha(ImageChops.multiply(lay.getchannel("A"), mask)); im.alpha_composite(lay)
            if lid: (ax, az), (bx, bz) = lid; curve((ax * 0.80, az + (bz - az) * 0.10), ((ax + bx) / 2, (az + bz) / 2), (bx * 0.80, bz - (bz - az) * 0.10), 0.075, INK, im)
        # the brow
        bz_, tin, tout, arch = 1.22, 0.0, 0.0, 0.07
        if state == "surprised": bz_, arch = 1.34, 0.14
        if state == "sad": tin, tout = 0.20, -0.12
        if state == "determined": bz_, tin, tout, arch = 1.12, -0.30, 0.14, 0.0
        if state == "happy": arch = 0.12
        curve((inn * 0.62, bz_ + tin - arch), (0, bz_ + (tin + tout) / 2 + arch), (-inn * 0.62, bz_ + tout - arch), 0.17, BROW, im)
    return im
def set_eyes(state="open", blink=0.0, image_name="LimEyes"):
    import bpy, numpy as np
    im = eyes_image(state, blink).transpose(Image.FLIP_TOP_BOTTOM); img = bpy.data.images[image_name]
    if tuple(img.size) != im.size: img.scale(*im.size)
    img.pixels.foreach_set((np.asarray(im, dtype=np.float32) / 255.0).ravel()); img.update()
if __name__ == "__main__":
    import sys
    sh = Image.new("RGB", (W * 3 // 2 + 20, H * 3 // 2 + 20), (245, 198, 150))
    for i, st in enumerate(STATES):
        c = Image.new("RGBA", (W, H), (245, 198, 150, 255)); c.alpha_composite(eyes_image(st)); sh.paste(c.resize((W // 2, H // 2), Image.LANCZOS).convert("RGB"), (5 + (i % 3) * (W // 2 + 5), 5 + (i // 3) * (H // 2 + 5)))
    sh.save(sys.argv[1], quality=92)
