"""Line up a teacher's marked screenshot with the original render it was taken from, and return the marked (yellow)
region in the render's own pixels. Matching is normalised cross-correlation of an unmarked patch over a range of scales.
Usage: python3 -I yellow_register.py TEACHER.jpg OUTDIR name1=RENDER1.png name2=RENDER2.png   (tiles from top to bottom)"""
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.signal import fftconvolve
def ncc(big, patch):
    p = patch - patch.mean(); pn = np.sqrt((p * p).sum()); num = fftconvolve(big, p[::-1, ::-1], mode="valid")
    ones = np.ones_like(patch); s1 = fftconvolve(big, ones, mode="valid"); s2 = fftconvolve(big * big, ones, mode="valid"); var = np.maximum(s2 - s1 * s1 / patch.size, 1e-9)
    return num / (np.sqrt(var) * pn)
tp, out = sys.argv[-2 - (len(sys.argv) - 3 - 1) + 0], None
args = [a for a in sys.argv[1:] if not a.endswith("yellow_register.py") and a != "-I"]; tp, out, pairs = args[0], args[1], [a.split("=") for a in args[2:]]
T = np.asarray(Image.open(tp).convert("RGB")).astype(np.float32) / 255; yel = (T[..., 0] > 0.85) & (T[..., 1] > 0.8) & (T[..., 2] < 0.35)
wr = np.where((T.mean(2) > 0.97).mean(1) > 0.6)[0]; cuts = [(0, int(wr.min())), (int(wr.max()) + 1, T.shape[0])] if len(wr) else [(0, T.shape[0])]
print("teacher picture %d x %d, yellow pixels %d, tiles %s" % (T.shape[1], T.shape[0], int(yel.sum()), cuts)); reg = {}
for (name, src), (r0, r1) in zip(pairs, cuts):
    tile = T[r0:r1].mean(2); R3 = np.asarray(Image.open(src).convert("RGB")).astype(np.float32) / 255; R = R3.mean(2); ph, pw = tile.shape
    y0, y1, x0, x1 = int(ph * 0.06), int(ph * 0.44), int(pw * 0.18), int(pw * 0.82); assert not yel[r0:r1][y0:y1, x0:x1].any()
    best = None
    for rng, step, ds in ((np.arange(1.1, 2.8, 0.04), 0.04, 4), (None, 0.005, 2)):
        if rng is None: rng = np.arange(best[1] - 0.05, best[1] + 0.05, step)
        for s in rng:
            big = np.asarray(Image.fromarray((R * 255).astype(np.uint8)).resize((int(round(R.shape[1] * s / ds)), int(round(R.shape[0] * s / ds))), Image.BILINEAR)).astype(np.float32) / 255
            patch = np.asarray(Image.fromarray((tile[y0:y1, x0:x1] * 255).astype(np.uint8)).resize(((x1 - x0) // ds, (y1 - y0) // ds), Image.BILINEAR)).astype(np.float32) / 255
            if big.shape[0] <= patch.shape[0] or big.shape[1] <= patch.shape[1]: continue
            c = ncc(big, patch); iy, ix = np.unravel_index(np.argmax(c), c.shape)
            if best is None or c[iy, ix] > best[0]: best = (float(c[iy, ix]), float(s), ix * ds - x0, iy * ds - y0)
    mx, s, ox, oy = best; ys, xs = np.where(yel[r0:r1]); rx = (xs + ox + 0.5) / s; ry = (ys + oy + 0.5) / s
    m = np.zeros(R.shape, bool); ok = (rx >= 0) & (rx < R.shape[1]) & (ry >= 0) & (ry < R.shape[0]); m[ry[ok].astype(int), rx[ok].astype(int)] = True; m = ndi.binary_closing(m, iterations=2)
    Image.fromarray((m * 255).astype(np.uint8)).save(f"{out}/mask_{name}.png"); yy, xx = np.where(m); pale = (R3[..., 0] > 0.72) & (R3[..., 2] > 0.6) & m
    print("%s: match %.4f at scale %.3f, offset %d,%d | yellow region in the render: %d px, x %d-%d, y %d-%d (%d px long, up to %d px tall) | %d px (%.0f%%) of it were pale in the picture that was marked" % (name, mx, s, ox, oy, m.sum(), xx.min(), xx.max(), yy.min(), yy.max(), xx.max() - xx.min() + 1, int(m.sum(0).max()), pale.sum(), 100 * pale.sum() / m.sum()))
    ov = (R3 * 255).astype(np.uint8).copy(); ov[m ^ ndi.binary_erosion(m, iterations=1)] = (255, 230, 0); Image.fromarray(ov).save(f"{out}/overlay_before_{name}.png"); reg[name] = dict(scale=s, ox=int(ox), oy=int(oy), match=mx, render=src)
json.dump(reg, open(f"{out}/registration.json", "w"), indent=1)
