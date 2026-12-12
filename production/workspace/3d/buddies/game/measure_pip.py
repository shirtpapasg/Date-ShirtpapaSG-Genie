"""Measure Pip's muzzle and nose on the teacher's turnaround sheet, and trace his tail (centre line and thickness) on the
T-pose side view. Everything is given as a share of his height. Writes Pip_reference_measurements.json.
Usage (from production/workspace/3d): python3 -I buddies/game/measure_pip.py OUT_TRACE.jpg"""
import numpy as np, json, sys
from PIL import Image
from scipy import ndimage as ndi
out = {}
a = np.asarray(Image.open('refs/pip_turnaround_sheet.png').convert('RGB')).astype(np.float32) / 255; H, W, _ = a.shape
def fig(x0, x1):
    s = (a[:, x0:x1].sum(2) < 2.82); s = ndi.binary_opening(s, iterations=2); lab, n = ndi.label(ndi.binary_fill_holes(s)); return lab == (np.argmax(ndi.sum(s, lab, range(1, n + 1))) + 1)
S = fig(W // 3, 2 * W // 3); ys, xs = np.where(S); top, bot = ys.min(), ys.max(); h = bot - top; sl = a[:, W // 3:2 * W // 3].mean(2)
dark = (sl < 0.33) & S; dark[:int(top + 0.2 * h)] = False; dark[int(top + 0.5 * h):] = False; core = ndi.binary_opening(dark, iterations=4); lab, n = ndi.label(core); ey, ex = ndi.center_of_mass(lab == (np.argmax(ndi.sum(core, lab, range(1, n + 1))) + 1))
r0 = int(top + 0.2 * h); hr = S[r0:int(top + 0.6 * h)]; nose_x = np.where(hr.any(0))[0].max(); nose_y = r0 + int(np.mean(np.where(hr[:, nose_x])[0])); face_x = np.where(S[int(ey)])[0].max()
under = min(np.where(S[y])[0].max() for y in range(nose_y, int(nose_y + 0.12 * h)))
out['muzzle'] = dict(protrusion=float((nose_x - face_x) / h), nose_below_eye=float((nose_y - ey) / h), eye_back_from_nose=float((nose_x - ex) / h), nose_ahead_of_chin=float((nose_x - under) / h))
print('SHEET side view: figure %d px tall | eye at (%.0f, %.0f) | nose tip at (%d, %d) | face at eye height reaches x %d | nose is %.3f of his height in front of the face at eye level, %.3f below the eye, %.3f in front of the hollow under the muzzle' % (h, ex, ey, nose_x, nose_y, face_x, out['muzzle']['protrusion'], out['muzzle']['nose_below_eye'], out['muzzle']['nose_ahead_of_chin']))
F = fig(0, W // 3); ys, xs = np.where(F); ft, fb = ys.min(), ys.max(); fh = fb - ft; fa = a[:, :W // 3]
pink = (fa[..., 0] > 0.7) & (fa[..., 0] - fa[..., 1] > 0.1) & (fa[..., 0] - fa[..., 2] > 0.03) & F; pink[:int(ft + 0.3 * fh)] = False; pink[int(ft + 0.55 * fh):] = False
lab, n = ndi.label(ndi.binary_opening(pink, iterations=1)); k = np.argmax(ndi.sum(pink, lab, range(1, n + 1))) + 1; py, px_ = np.where(lab == k); col = np.median(fa[lab == k], axis=0)
out['nose'] = dict(width=float((px_.max() - px_.min() + 1) / fh), height=float((py.max() - py.min() + 1) / fh), colour=[float(c) for c in col])
print('SHEET front view: figure %d px tall | nose %d x %d px = %.3f wide, %.3f tall (of his height) | colour %s' % (fh, px_.max() - px_.min() + 1, py.max() - py.min() + 1, out['nose']['width'], out['nose']['height'], [round(float(c), 2) for c in col]))
b = np.asarray(Image.open('buddies/tpose/Pip_tpose3_side_v5_no_arm.png').convert('RGB')).astype(np.float32) / 255; Hh, Ww, _ = b.shape
s = (b.sum(2) < 2.82); s = ndi.binary_opening(s, iterations=2); s = ndi.binary_fill_holes(s); lab, n = ndi.label(s); s = lab == (np.argmax(ndi.sum(s, lab, range(1, n + 1))) + 1); ys, xs = np.where(s); t2, b2 = ys.min(), ys.max(); h2 = b2 - t2
tail = np.zeros_like(s); back = []
for y in range(t2, b2 + 1):
    r = np.where(s[y])[0]
    if not len(r): continue
    runs = np.split(r, np.where(np.diff(r) > 3)[0] + 1)
    if len(runs) >= 2: tail[y, runs[0][0]:runs[-2][-1] + 1] = s[y, runs[0][0]:runs[-2][-1] + 1]; back.append((y, runs[-1][0]))
back = np.array(back); yb, xb = back[:, 0], back[:, 1]; lo = yb.max(); fit = np.polyfit(yb[-40:], xb[-40:], 1)
for y in range(lo + 1, b2 + 1):
    xcut = int(np.polyval(fit, y))
    if s[y, :xcut].any(): tail[y, :xcut] = s[y, :xcut]
tail = ndi.binary_opening(tail, iterations=2); lab, n = ndi.label(tail); tail = lab == (np.argmax(ndi.sum(tail, lab, range(1, n + 1))) + 1)
ty, tx = np.where(tail); low = ty > lo; i0 = np.argmax(np.where(low, tx, -1)); seed = (ty[i0], tx[i0])
dt = ndi.distance_transform_edt(tail); geo = np.full(tail.shape, -1, np.int32); geo[seed] = 0; fr = [seed]; d = 0
while fr:
    d += 1; nf = []
    for (y, x) in fr:
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                yy, xx = y + dy, x + dx
                if 0 <= yy < Hh and 0 <= xx < Ww and tail[yy, xx] and geo[yy, xx] < 0: geo[yy, xx] = d; nf.append((yy, xx))
    fr = nf
pts = []; band = 14
for g0 in range(0, geo.max(), band):
    m = (geo >= g0) & (geo < g0 + band)
    if m.sum() >= 20: cy, cx = ndi.center_of_mass(m); pts.append([float(cx), float(cy), float(dt[m].max())])
P = np.array(pts); bx = float(np.polyval(fit, P[0, 1])); nose2 = np.where(s[int(t2 + 0.2 * h2):int(t2 + 0.6 * h2)].any(0))[0].max()
out['tail'] = dict(points=[[float((bx - x) / h2), float((b2 - y) / h2), float(r / h2)] for x, y, r in P], figure_height_px=int(h2), body_depth=float((nose2 - bx) / h2), root_height=float((b2 - seed[0]) / h2))
print('T-POSE side view: figure %d px tall | tail traced as %d points from root to tip | root %.3f of his height above the ground | it reaches %.3f behind his back and %.3f up; thickest %.3f across | body from back to nose tip %.3f' % (h2, len(P), out['tail']['root_height'], max(p[0] for p in out['tail']['points']), max(p[1] for p in out['tail']['points']), 2 * max(p[2] for p in out['tail']['points']), out['tail']['body_depth']))
json.dump(out, open('buddies/game/Pip_reference_measurements.json', 'w'), indent=1)
ov = (b * 255).astype(np.uint8).copy(); ov[tail] = (ov[tail] * 0.5 + np.array([255, 120, 0]) * 0.5).astype(np.uint8)
for x, y, r in P: ov[int(y) - 4:int(y) + 5, int(x) - 4:int(x) + 5] = (0, 0, 255)
Image.fromarray(ov).resize((700, 700)).save(sys.argv[-1], quality=88)
