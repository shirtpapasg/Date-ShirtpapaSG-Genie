"""Measure a cat buddy's mouth, nose and cheeks on a front picture, in units of the distance between the two pink cheek
centres (the one thing both the teacher's sheet and the model have). Finds the two pink cheek blobs, then the dark mouth
line between and below them, then the pink nose on the centre line.
Usage as a module: mouth(rgb_float_array, box=None) -> dict ; or: python3 -I measure_mouth.py PICTURE [x0 y0 x1 y1]"""
import sys, numpy as np
from scipy import ndimage as ndi
def mouth(a, box=None):
    x0, y0, x1, y1 = box or (0, 0, a.shape[1], a.shape[0]); f = a[y0:y1, x0:x1, :3]; r, g, b = f[..., 0], f[..., 1], f[..., 2]; lum = f.mean(2)
    pk = (r > 0.55) & (r - g > 0.18) & (b - g > 0.03) & (b > 0.35); pk = ndi.binary_opening(pk, iterations=3); lab, n = ndi.label(pk); sz = ndi.sum(pk, lab, range(1, n + 1))
    bl = [(ndi.center_of_mass(lab == t)[::-1], sz[t - 1], ndi.find_objects((lab == t).astype(int))[0]) for t in np.argsort(sz)[-8:] + 1]
    bl = [q for q in bl if (q[2][1].stop - q[2][1].start) > 0.88 * (q[2][0].stop - q[2][0].start)]          # cheeks are round or wider than tall; ear insides are much taller than wide
    best = None                                                       # the pair of blobs of similar size at the same height, furthest apart
    for i in range(len(bl)):
        for j in range(len(bl)):
            (ci, si, _), (cj, sj, _) = bl[i], bl[j]
            if cj[0] - ci[0] > 0.1 * f.shape[1] and abs(ci[1] - cj[1]) < 0.04 * f.shape[0] and 0.5 < si / sj < 2 and min(si, sj) > 0.0008 * f.size / 3:
                if best is None or si + sj > best[0]: best = (si + sj, i, j)
    L, R = bl[best[1]], bl[best[2]]; cs = R[0][0] - L[0][0]; mx = (L[0][0] + R[0][0]) / 2; cy = (L[0][1] + R[0][1]) / 2
    Y, X = np.mgrid[0:f.shape[0], 0:f.shape[1]]; zone = (np.abs(X - mx) < 0.42 * cs) & (Y > cy - 0.02 * cs) & (Y < cy + 0.55 * cs)
    dk = (lum < 0.22) & (r - b < 0.12) & zone; lab2, n2 = ndi.label(ndi.binary_dilation(dk, iterations=2)); s2 = ndi.sum(dk, lab2, range(1, n2 + 1)); m = (lab2 == (1 + int(np.argmax(s2)))) & dk; ys, xs = np.where(m)
    th = float(np.median(ndi.sum(m, None) / max(1, np.count_nonzero(m.any(0)))))                 # rough stroke thickness: dark pixels per covered column
    nz = (np.abs(X - mx) < 0.22 * cs) & (Y > cy - 0.35 * cs) & (Y < ys.min() + 2); npk = (r > 0.50) & (r - g > 0.15) & (b - g > 0.02) & (b > 0.30) & nz; npk = ndi.binary_opening(npk, iterations=2); l3, n3 = ndi.label(npk); s3 = ndi.sum(npk, l3, range(1, n3 + 1)); nm = (l3 == (1 + int(np.argmax(s3)))) if n3 else np.zeros_like(npk); ny, nx = np.where(nm) if n3 else (np.array([0, 0]), np.array([0, 0]))
    return dict(cheek_L_x=float(L[0][0]), cheek_R_x=float(R[0][0]), cheek_y=float(cy), mouth_top_px=float(ys.min()), mouth_n=float(m.sum()), cheek_sep_px=float(cs), cheek_w=float(np.mean([L[2][1].stop - L[2][1].start, R[2][1].stop - R[2][1].start]) / cs), cheek_h=float(np.mean([L[2][0].stop - L[2][0].start, R[2][0].stop - R[2][0].start]) / cs),
                mouth_w=float((xs.max() - xs.min() + 1) / cs), mouth_h=float((ys.max() - ys.min() + 1) / cs), mouth_top_below_cheeks=float((ys.min() - cy) / cs), mouth_bottom_below_cheeks=float((ys.max() - cy) / cs),
                mouth_centre_off=float(((xs.max() + xs.min()) / 2 - mx) / cs), stroke=float(th / cs),
                nose_w=float((nx.max() - nx.min() + 1) / cs), nose_h=float((ny.max() - ny.min() + 1) / cs), nose_centre_below_cheeks=float(((ny.max() + ny.min()) / 2 - cy) / cs), nose_bottom_below_cheeks=float((ny.max() - cy) / cs), nose_centre_off=float(((nx.max() + nx.min()) / 2 - mx) / cs))
if __name__ == "__main__":
    from PIL import Image
    a = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(np.float32) / 255; bx = tuple(int(v) for v in sys.argv[2:6]) if len(sys.argv) > 5 else None
    for k, v in mouth(a, bx).items(): print("  %-28s %.3f" % (k, v))
