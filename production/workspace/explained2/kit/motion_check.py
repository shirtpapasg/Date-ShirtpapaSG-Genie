#!/usr/bin/env python3
"""kit/motion_check.py <epdir> <camprobe_final.json> [--max 2] [--px 2]: CAMERA MOTION INSIDE EVERY SHOT (the cut-based director; teacher,
28 Nov 2026: "at most, 2 scene doing the panning camera shots"). Reads the final picture's camera frame by frame (kit/camprobe.js final=1:
the director camera and the base staging's camera values as they are applied, after the freeze) and the shot list (director_p1.js). In
each shot it maps two reference points of the frame through the whole camera (director x base) on every frame and measures how far they
travel from where they were on the shot's first frame. A shot MOVES when they travel more than --px (2) px. Fails (exit 1) when more than
--max (2) shots move, or when a moving shot is not one of the episode's listed MOVES (flags 1). A camera shake (lib.js jolt) is not a camera
value and is not counted; qa/camera_motion_check.py measures the video itself (pans drawn without the camera, e.g. a scrolling world)."""
import json, sys, os, re, argparse, math
sys.dont_write_bytecode = True
ap = argparse.ArgumentParser(); ap.add_argument('epdir'); ap.add_argument('probe'); ap.add_argument('--max', type=int, default=2); ap.add_argument('--px', type=float, default=2.0)
a = ap.parse_args()
P = json.load(open(a.probe)); F = P['frames']; fps = P['fps']
src = open(os.path.join(a.epdir, 'director_p1.js')).read()
SH = json.loads(re.search(r'window\.DIRSHOTS = (\[.*?\]);\n', src, re.S).group(1)); LB = json.loads(re.search(r'window\.DIRLABELS = (\[.*?\]);\n', src, re.S).group(1))
REF = ((480, 270), (1440, 810))
def screen(dirc, cam, p):
    x, y = p
    if cam: z, cx, cy = cam; x, y = z * x - (z - 1) * cx, z * y - (z - 1) * cy
    if dirc: z, cx, cy = dirc; x, y = z * (x - cx) + 960, z * (y - cy) + 540
    return x, y
def pts(f):
    _, dirc, cams = f; out = []
    for k in range(max(1, len(cams))):
        cam = cams[k] if cams else None; out.append([screen(dirc, cam, p) for p in REF])
    return out
moving = []; rows = []
for i, S in enumerate(SH):
    a0, a1 = math.ceil(S[0] * fps - 1e-6), math.ceil(S[1] * fps - 1e-6); fr = F[a0:min(a1, len(F))]   # the frames whose time is inside the shot
    if len(fr) < 2: continue
    base = pts(fr[0]); mx = 0; at = S[0]
    for j, f in enumerate(fr[1:], 1):
        q = pts(f)
        if len(q) != len(base): continue
        d = max(max(abs(u[0] - v[0]), abs(u[1] - v[1])) for A, B in zip(base, q) for u, v in zip(A, B))
        if d > mx: mx, at = d, S[0] + j / fps
    mv = mx > a.px; listed = bool((S[8] if len(S) > 8 else 0) & 1)
    rows.append((S[0], S[1], mx, mv, listed, LB[i][0] if i < len(LB) else ''))
    if mv: moving.append(rows[-1])
print(f'{a.probe}: {len(rows)} shots; camera travel inside a shot > {a.px:g} px = a MOVING shot')
print(f'moving shots: {len(moving)} (allowed: {a.max}, each one of the listed MOVES)')
for r in moving: print(f'  {r[0]:7.2f} - {r[1]:7.2f}  travel {r[2]:6.1f} px  {"listed MOVE" if r[4] else "NOT LISTED"}  {r[5]}')
still = [r for r in rows if not r[3]]
print(f'still shots: {len(still)}; the largest travel in a still shot: {max([r[2] for r in still] or [0]):.2f} px')
bad = len(moving) > a.max or any(not r[4] for r in moving)
print('RESULT:', 'FAIL' if bad else 'PASS'); sys.exit(1 if bad else 0)
