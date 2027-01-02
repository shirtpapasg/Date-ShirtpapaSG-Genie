"""grave_lib.py (S1 EP6, 18 Dec 2026, QA round 5): shared helpers for make_momo_grave.py / make_basil_grave.py, the SERIOUS-face repaints of Momo's
and Basil's paintings (as make_pip_grave.py did for Pip). Only the mouth is touched: the smile is flattened (Basil's lip line is warped
flat, Momo's ":3" is painted out and a flat line drawn), open mouths become a small round "o"."""
import numpy as np, cv2
from PIL import Image, ImageDraw

INK = (46, 48, 78, 255); IN = (112, 38, 52, 255); TG = (196, 98, 108, 255)

def load(path): return Image.open(path).convert("RGBA")

def lip_line(arr, xa, xb, ylo, yhi):
    """the y of the dark lip line in every column xa..xb (darkest pixel inside ylo..yhi), smoothed"""
    lum = arr[:, :, :3].astype(float).mean(2); ys = []
    for x in range(xa, xb + 1):
        col = lum[ylo:yhi, x]; ys.append(ylo + int(np.argmin(col)))
    ys = np.array(ys, float); pad = np.pad(ys, 3, mode="edge"); return np.convolve(pad, np.ones(7) / 7, mode="valid")

def warp_line(im, xa, xb, src_y, tgt_y, H1=14, H2=46, edge=12):
    """vertical warp: in every column the lip line at src_y moves to tgt_y; the shift fades out vertically (H1..H2 from the target) and at both ends"""
    arr = np.array(im); h, w = arr.shape[:2]
    dy = np.zeros(w); full = np.zeros(w); tgt = np.zeros(w)
    for i, x in enumerate(range(xa, xb + 1)):
        e = min(1, (x - xa) / edge, (xb - x) / edge)
        dy[x] = (tgt_y[i] - src_y[i]) * max(0, e); tgt[x] = tgt_y[i]; full[x] = 1
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.abs(yy - tgt[None, :]); wgt = np.clip((H2 - d) / (H2 - H1), 0, 1) * full[None, :]
    mapy = (yy - dy[None, :].astype(np.float32) * wgt.astype(np.float32)).astype(np.float32)
    return Image.fromarray(cv2.remap(arr, xx, mapy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE))

def open_o(im, cx, cy, rx, ry, k=4):
    """a small round open mouth (dark inside, tongue hint), supersampled"""
    pad = 6; W = int(2 * rx + 2 * pad); H = int(2 * ry + 2 * pad)
    L = Image.new("RGBA", (W * k, H * k), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.ellipse([pad * k, pad * k, (pad + 2 * rx) * k, (pad + 2 * ry) * k], fill=IN, outline=INK, width=int(3 * k))
    d.ellipse([(pad + rx * .55) * k, (pad + ry * 1.2) * k, (pad + rx * 1.45) * k, (pad + 2 * ry - 2) * k], fill=TG)
    L = L.resize((W, H), Image.LANCZOS); im.alpha_composite(L, (int(cx - L.width / 2), int(cy - L.height / 2))); return im

def flat_line(im, pts, w=3.2, k=4):
    """a flat serious mouth line through pts (full-image coordinates), supersampled"""
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]; x0, y0 = int(min(xs)) - 8, int(min(ys)) - 8; x1, y1 = int(max(xs)) + 8, int(max(ys)) + 8
    L = Image.new("RGBA", ((x1 - x0) * k, (y1 - y0) * k), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.line([((x - x0) * k, (y - y0) * k) for x, y in pts], fill=INK, width=int(w * k), joint="curve")
    for x, y in (pts[0], pts[-1]): r = w * k / 2; d.ellipse([(x - x0) * k - r, (y - y0) * k - r, (x - x0) * k + r, (y - y0) * k + r], fill=INK)
    im.alpha_composite(L.resize((x1 - x0, y1 - y0), Image.LANCZOS), (x0, y0)); return im

def erase(im, box, ink_thr=330, dil=9):
    """paint out the dark mouth marks inside box (x0,y0,x1,y1) by inpainting from the muzzle round them"""
    a = np.array(im)[:, :, :3].copy(); m = np.zeros(a.shape[:2], np.uint8)
    x0, y0, x1, y1 = box; sub = a[y0:y1, x0:x1].astype(int).sum(2) < ink_thr
    m[y0:y1, x0:x1] = sub.astype(np.uint8) * 255; m = cv2.dilate(m, np.ones((dil, dil), np.uint8))
    clean = cv2.inpaint(a, m, 6, cv2.INPAINT_TELEA); out = Image.fromarray(clean).convert("RGBA"); out.putalpha(im.getchannel("A")); return out
