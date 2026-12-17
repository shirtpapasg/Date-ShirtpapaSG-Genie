"""Measure cartoon eyes that are a dark outline, a white of the eye, and one coloured disc (iris with pupil), as on Momo's
sheets. For each eye: the whole eye box (outline included) and the coloured disc (centre and size). Reports where the
disc sits inside the eye: towards the nose (share of the eye's width), up or down (share of its height), and its size.
Usage as a module: disc_eyes(rgb_float_array, skin_rgb, centres=[(x, y), (x, y)], half=px) -> two dicts, left then right."""
import numpy as np
from scipy import ndimage as ndi
def one(a, skin, c, half):
    x0, y0 = int(c[0] - half), int(c[1] - half); f = a[max(y0, 0):y0 + 2 * int(half), max(x0, 0):x0 + 2 * int(half)]; lum = f.mean(2); r, g, b = f[..., 0], f[..., 1], f[..., 2]
    notskin = np.abs(f - np.array(skin)).max(2) > 0.16; cream = (r > 0.9) & (g > 0.8) & (b < 0.86) & (b > 0.5); white = (lum > 0.86) & ~cream
    k = max(2, int(round(0.05 * half))); core = ndi.binary_opening((lum < 0.62) & notskin & ~cream, iterations=k); lab, n = ndi.label(core); sz = ndi.sum(core, lab, range(1, n + 1)); disc = ndi.binary_fill_holes(lab == (1 + int(np.argmax(sz))))
    disc = ndi.binary_dilation(disc, iterations=1); whole = (notskin & ~cream) | white; whole = ndi.binary_opening(whole, iterations=2); wl, _ = ndi.label(whole); cy, cx = ndi.center_of_mass(disc); whole = ndi.binary_fill_holes(wl == wl[int(cy), int(cx)])
    ex = np.where(whole.any(0))[0]; ey = np.where(whole.any(1))[0]; dx = np.where(disc.any(0))[0]; dy = np.where(disc.any(1))[0]
    return dict(eye_c=((ex.min() + ex.max() + 1) / 2 + max(x0, 0), (ey.min() + ey.max() + 1) / 2 + max(y0, 0)), eye_w=float(ex.max() - ex.min() + 1), eye_h=float(ey.max() - ey.min() + 1),
                disc_c=(cx + max(x0, 0), cy + max(y0, 0)), disc_w=float(dx.max() - dx.min() + 1), disc_h=float(dy.max() - dy.min() + 1), disc_d=float(2 * np.sqrt(disc.sum() / np.pi)), round=float(disc.sum() / (np.pi * (dx.max() - dx.min() + 1) * (dy.max() - dy.min() + 1) / 4)), off=(max(x0, 0), max(y0, 0)), masks=(whole, disc))
def disc_eyes(a, skin, centres, half):
    E = [one(a, skin, c, half) for c in sorted(centres)]; return E
def summary(E):
    L, R = E; inw = [(L["disc_c"][0] - L["eye_c"][0]) / L["eye_w"], -(R["disc_c"][0] - R["eye_c"][0]) / R["eye_w"]]; dn = [(e["disc_c"][1] - e["eye_c"][1]) / e["eye_h"] for e in E]
    return dict(inward=float(np.mean(inw)), inward_LR=inw, down=float(np.mean(dn)), down_LR=dn, disc_over_eye_w=float(np.mean([e["disc_d"] / e["eye_w"] for e in E])), eye_h_over_w=float(np.mean([e["eye_h"] / e["eye_w"] for e in E])), eye_w_over_sep=float(np.mean([e["eye_w"] for e in E]) / (R["eye_c"][0] - L["eye_c"][0])), round=float(np.mean([e["round"] for e in E])))
