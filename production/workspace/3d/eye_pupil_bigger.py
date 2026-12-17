"""Make the iris and pupil bigger in every state of a buddy's 3 x 3 eye sheet except the first ('open'), by a gentle
magnifying warp centred on each pupil (teacher, 5 Dec 2026: "about 15% bigger ... too small, frightening for a young audience").
The teacher's own sheet is not changed; a new sheet is written.   Usage: python3 eye_pupil_bigger.py IN.jpg OUT.jpg [factor=1.15]
Prints what it measured for every eye."""
import sys, numpy as np
from PIL import Image
from scipy import ndimage
src, dst = sys.argv[1], sys.argv[2]; K = float(sys.argv[3]) if len(sys.argv) > 3 else 1.15
STATES = ["open", "half", "closed", "happy", "surprised", "sad", "determined", "left", "right"]
im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32); out = im.copy(); cs = im.shape[0] / 3.0
def cellbox(i): r, c = divmod(i, 3); return int(r * cs + 8), int((r + 1) * cs - 8), int(c * cs + 8), int((c + 1) * cs - 8)
def eyes_of(arr):
    edge = np.concatenate([arr[:6].reshape(-1, 3), arr[-6:].reshape(-1, 3), arr[:, :6].reshape(-1, 3), arr[:, -6:].reshape(-1, 3)]); bg = np.median(edge, 0)
    m = np.sqrt(((arr - bg) ** 2).sum(2)) > 30; lab, n = ndimage.label(ndimage.binary_closing(m, iterations=3)); obs = ndimage.find_objects(lab)
    big = sorted(range(n), key=lambda k: -int((lab[obs[k]] == k + 1).sum()))[:2]
    return sorted([(obs[k][1].start, obs[k][0].start, obs[k][1].stop, obs[k][0].stop) for k in big])
y0, y1, x0, x1 = cellbox(0); REF = eyes_of(im[y0:y1, x0:x1])                 # where the two eyes are (from the first cell)
for i, st in enumerate(STATES):
    if st in ("open", "closed", "happy"): continue                           # open stays as painted; closed and happy have no pupil
    y0, y1, x0, x1 = cellbox(i); arr = im[y0:y1, x0:x1]; res = arr.copy(); lum = arr.mean(2)
    for k, b in enumerate(REF):
        bw, bh = b[2] - b[0], b[3] - b[1]; ex0, ex1, ey0, ey1 = max(0, int(b[0] - 0.2 * bw)), int(b[2] + 0.2 * bw), max(0, int(b[1] - 0.2 * bh)), int(b[3] + 0.2 * bh)
        sub = arr[ey0:ey1, ex0:ex1]; reg = lum[ey0:ey1, ex0:ex1]; sat = sub.max(2) - sub.min(2); bgc = np.median(np.concatenate([arr[:6].reshape(-1, 3), arr[-6:].reshape(-1, 3)]), 0)
        white = (reg > 200) & (sat < 60); isbg = np.sqrt(((sub - bgc) ** 2).sum(2)) < 34                     # the iris and pupil = not the white of the eye, not the fur colour;
        dark = ndimage.binary_opening(~white & ~isbg, iterations=9); lab, n = ndimage.label(dark)               # opening removes the thin outline and lashes
        if n == 0: print(st, k, "no pupil found"); continue
        sizes = ndimage.sum(dark, lab, range(1, n + 1)); q = int(np.argmax(sizes)) + 1; comp = lab == q
        cy, cx = ndimage.center_of_mass(comp); sl = ndimage.find_objects(lab)[q - 1]; R = float(np.sqrt(comp.sum() / np.pi)) + 4                                # radius of a disc with the same area
        R = min(R, 0.5 * max(bw, bh)); cy += ey0; cx += ex0; RO = 1.9 * R
        yy, xx = np.mgrid[0:arr.shape[0], 0:arr.shape[1]].astype(np.float32); dx, dy = xx - cx, yy - cy; d = np.sqrt(dx * dx + dy * dy) + 1e-6
        sd = np.where(d <= K * R, d / K, np.where(d < RO, R + (d - K * R) * (RO - R) / (RO - K * R), d))     # where each new pixel comes from
        sx, sy = cx + dx * sd / d, cy + dy * sd / d; inside = d < RO
        for c in range(3):
            w = ndimage.map_coordinates(res[:, :, c], [sy, sx], order=1, mode='nearest'); res[:, :, c] = np.where(inside, w, res[:, :, c])
        print(f"{st:10s} eye {k}: pupil centre ({cx:.0f}, {cy:.0f}) dark-part radius {R:.1f} px -> {K * R:.1f} px")
    out[y0:y1, x0:x1] = res
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(dst, quality=95)
