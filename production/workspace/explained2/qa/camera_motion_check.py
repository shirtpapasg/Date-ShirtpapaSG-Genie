#!/usr/bin/env python3
"""camera_motion_check.py <video.mp4> [--fps 4] [--max 2] [--px 24] [--csv out.csv]

The cut-based camera rule, measured on the VIDEO itself (teacher, 28 Nov 2026: "I do not like the panning camera shots. They are
terrible. ... at most, 2 scene doing the panning camera shots"): every shot must be a still framing; at most --max shots in the whole
episode may move (the episode's listed MOVES). The engine's own check (kit/motion_check.py) reads the camera values; this one catches
anything else that slides the whole picture (a world scrolled by hand, a full-frame insert pushed in), with no knowledge of the code.

How it measures: frames at --fps, shrunk to 320x180 grey. A CUT is where the picture jumps (more than 35 % of the pixels change by more
than 18 grey levels from the frame before). Inside every shot each frame is compared with the shot's FIRST frame: the picture is cut into
3x3 tiles, each tile's shift is found by phase correlation (on the edges, so flat colours do not matter), and a camera model (a pan + a
zoom about the centre) is fitted to the tiles that agree (at least 6 of the 9: a character or an animated prop in a few tiles does not count). The camera's travel is
how far the frame corners move (in 1080p pixels). A shot MOVES when that travel is over --px (24, about 1.2 % of the width) on at least
3 frames in a row (a 0.5 s camera shake on a comic hit does not count). Prints every moving shot; exit 1 when more than --max move.
"""
import sys, subprocess, argparse
import numpy as np

ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('--fps', type=float, default=4); ap.add_argument('--max', type=int, default=2)
ap.add_argument('--px', type=float, default=24); ap.add_argument('--csv'); ap.add_argument('--t0', type=float, default=0); ap.add_argument('--t1', type=float, default=1e9)
a = ap.parse_args()
W, H = 320, 180; K = 1920 / W
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', f'fps={a.fps},scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32); n = len(F); ts = np.arange(n) / a.fps
def edges(f):
    gx = np.zeros_like(f); gy = np.zeros_like(f); gx[:, 1:-1] = f[:, 2:] - f[:, :-2]; gy[1:-1] = f[2:] - f[:-2]; return np.hypot(gx, gy)
E = [edges(f) for f in F]
TW, TH = W // 3, H // 3
han = np.outer(np.hanning(TH), np.hanning(TW)).astype(np.float32)
def tiles(e): return [(e[r * TH:(r + 1) * TH, c * TW:(c + 1) * TW], ((c + .5) * TW - W / 2, (r + .5) * TH - H / 2)) for r in range(3) for c in range(3)]
FT = []
for e in E:
    T = []
    for t, p in tiles(e):
        t = (t - t.mean()) * han; T.append((np.fft.fft2(t), p, float(np.abs(t).sum())))
    FT.append(T)
def shift(A, B):
    R = A * np.conj(B); R /= np.abs(R) + 1e-6; r = np.real(np.fft.ifft2(R)); i = np.argmax(r); y, x = divmod(i, r.shape[1])
    pk = r.flat[i]; y = y - r.shape[0] if y > r.shape[0] // 2 else y; x = x - r.shape[1] if x > r.shape[1] // 2 else x
    return -x, -y, pk
def motion(i, j):
    """camera travel (1080p px) of frame j relative to frame i, or None when the tiles do not agree on any camera"""
    S = []
    for (A, p, en), (B, _, en2) in zip(FT[i], FT[j]):
        if en < 200 or en2 < 200: continue
        dx, dy, pk = shift(B, A)
        if pk > .08: S.append((dx, dy, p))
    if len(S) < 6: return 0.0
    best = None
    for _ in range(1):   # least squares: [dx, dy] = t + (s - 1) * p, then refit on the inliers
        X = []; Y = []
        for dx, dy, p in S: X += [[1, 0, p[0]], [0, 1, p[1]]]; Y += [dx, dy]
        X = np.array(X, float); Y = np.array(Y, float); sol, *_ = np.linalg.lstsq(X, Y, rcond=None)
        res = np.abs(X @ sol - Y).reshape(-1, 2).max(axis=1); inl = res < 2.5
        if inl.sum() >= 6:
            X2 = X.reshape(-1, 2, 3)[inl].reshape(-1, 3); Y2 = Y.reshape(-1, 2)[inl].reshape(-1); sol, *_ = np.linalg.lstsq(X2, Y2, rcond=None)
        else: return 0.0   # no camera model fits: the picture changed (a character, an animation), not the camera
        best = sol
    tx, ty, ds = best
    return float(max(abs(tx + ds * cx) + abs(ty + ds * cy) for cx in (-W / 2, W / 2) for cy in (-H / 2, H / 2)) * K)
# cuts
cuts = [0]
for i in range(1, n):
    if np.mean(np.abs(F[i] - F[i - 1]) > 18) > .35: cuts.append(i)
cuts.append(n)
rows = []; moving = []
for k in range(len(cuts) - 1):
    i0, i1 = cuts[k], cuts[k + 1]
    if ts[i0] > a.t1 or (i1 - 1 < n and ts[min(i1, n) - 1] < a.t0): continue
    tr = [motion(i0, j) for j in range(i0 + 1, i1)]; run = best = 0; mx = 0.0
    for v in tr:
        run = run + 1 if v > a.px else 0; best = max(best, run); mx = max(mx, v)
    mv = best >= 3; rows.append((ts[i0], ts[i1 - 1] + 1 / a.fps, mx, mv))
    if mv: moving.append(rows[-1])
print(f'{a.video}: {n} frames at {a.fps:g} fps; {len(rows)} shots (cuts found in the picture)')
print(f'moving shots (camera travel > {a.px:g} px on 3+ frames in a row): {len(moving)} (allowed: {a.max})')
for r in moving: print(f'  {r[0]:7.2f} - {r[1]:7.2f}  travel up to {r[2]:6.0f} px')
st = [r[2] for r in rows if not r[3]]
print(f'still shots: {len(st)}; the largest travel in a still shot: {max(st or [0]):.0f} px (single frames: shakes, animation)')
if a.csv:
    open(a.csv, 'w').write('t0,t1,travel,moving\n' + ''.join(f'{x:.2f},{y:.2f},{m:.1f},{int(v)}\n' for x, y, m, v in rows))
print('RESULT:', 'FAIL' if len(moving) > a.max else 'PASS'); sys.exit(1 if len(moving) > a.max else 0)
