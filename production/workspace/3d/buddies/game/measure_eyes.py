"""Measure a buddy's eyes on a picture: whole eye (outline included), iris and pupil, each as centre and size.
An eye is everything around a dark pupil that is not skin colour. Sizes come from the area of each part
(diameter = 2 * sqrt(area / pi)) and from its box, so a highlight or a soft edge does not throw them off.
Usage as a module: eyes(rgb_float_array, skin_rgb, search_box) -> list of two dicts, left then right."""
import numpy as np
from scipy import ndimage as ndi
def eyes(a, skin, box=None, skin_tol=0.13, dark_lum=0.17, open_it=7):
    H, W, _ = a.shape; lum = a.mean(2); x0, y0, x1, y1 = box or (0, 0, W, H)
    notskin = np.abs(a - np.array(skin)).max(2) > skin_tol; region = np.zeros((H, W), bool); region[y0:y1, x0:x1] = True
    dark = (lum < dark_lum) & region; core = ndi.binary_opening(dark, iterations=open_it); lab, n = ndi.label(core); sz = ndi.sum(core, lab, range(1, n + 1)); two = np.argsort(sz)[-2:] + 1
    out = []
    for t in two:
        seed = lab == t; cy, cx = ndi.center_of_mass(seed)
        whole = notskin & region; wl, _ = ndi.label(whole); whole = wl == wl[int(cy), int(cx)]; whole = ndi.binary_fill_holes(whole)
        whole = ndi.binary_opening(whole, iterations=3); wl, _ = ndi.label(whole); whole = wl == wl[int(cy), int(cx)]            # drop thin lines that touch the eye (lash, brow shadow)
        ys, xs = np.where(whole)
        sub = a * whole[..., None]; r, g, b = a[..., 0], a[..., 1], a[..., 2]
        pupil = ndi.binary_dilation(seed, iterations=7) & dark & whole; pl, _ = ndi.label(pupil); pupil = pl == pl[int(cy), int(cx)]
        hl = (lum > 0.8) & whole & ndi.binary_dilation(ndi.binary_fill_holes(pupil | ndi.binary_dilation(pupil, iterations=3)), iterations=1)   # the white highlight sits on the pupil
        pupil = ndi.binary_fill_holes(pupil | hl)
        iris_c = (g > r * 1.5) & (g > 0.22) & (lum > dark_lum) & (lum < 0.62) & whole; iris = ndi.binary_fill_holes(iris_c | pupil); il, _ = ndi.label(iris); iris = il == il[int(cy), int(cx)]
        d = lambda m: 2 * np.sqrt(m.sum() / np.pi); c = lambda m: ndi.center_of_mass(m)[::-1]
        bx = lambda m: (np.where(m.any(0))[0], np.where(m.any(1))[0])
        ex, ey = bx(whole); px, py = bx(pupil); ix, iy = bx(iris)
        out.append(dict(eye_c=((ex.min() + ex.max() + 1) / 2, (ey.min() + ey.max() + 1) / 2), eye_w=ex.max() - ex.min() + 1, eye_h=ey.max() - ey.min() + 1, eye_d=d(whole),
                        pupil_c=c(pupil), pupil_d=d(pupil), pupil_w=px.max() - px.min() + 1, pupil_h=py.max() - py.min() + 1, iris_c=c(iris), iris_d=d(iris), iris_w=ix.max() - ix.min() + 1, iris_h=iy.max() - iy.min() + 1,
                        masks=(whole, iris, pupil)))
    out.sort(key=lambda e: e["eye_c"][0]); return out
