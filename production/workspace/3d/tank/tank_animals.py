"""The tank animals of Adventure S1 EP4, built here from shapes (no credits): frog, fish, mudskipper, terrapin, sea star.
Each is faceless with EYE STICKERS ONLY and has a skeleton. Uses shapekit.py (same folder).
Usage: python3 -I tank_animals.py OUTDIR [names...]      e.g. ... OUT Frog Fish"""
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shapekit import *
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("tank_animals.py")); OUT = sys.argv[i0 + 1]; WANT = sys.argv[i0 + 2:]; os.makedirs(OUT, exist_ok=True)
def blobf(P, c, r): return np.sqrt((((P - np.array(c)) / np.array(r)) ** 2).sum(1))
def mixc(col, target, m): return col * (1 - m[:, None]) + np.array(target) * m[:, None]
def finish(name, body, parts, bones, eyes, iris, pupil="round", line=(20, 18, 22), tgt=(0, 0, 0.15), dist=4.0, extra_shots=()):
    rig, pj, unw = skeleton(name, body, bones, parts); d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True); states, put, nf, frames = eye_stickers(name, body, eyes, d, iris, pupil, line)
    Q = np.array([v.co[:] for v in body.data.vertices]); print("%s: body %d points (%d with no bone); %s rigid parts object; %d bones; %d eyes over %d faces; size x %.0f y %.0f z %.0f mm" % (name, len(Q), unw, "1" if pj else "no", len(rig.data.bones), len(eyes), nf, *((Q.max(0) - Q.min(0)) * 1000)))
    shot, objs = stage(); shot(os.path.join(d, "quarter.png"), 38, tgt, dist, 0.45); shot(os.path.join(d, "side.png"), 90, tgt, dist, 0.15); shot(os.path.join(d, "top.png"), 20, tgt, dist, 1.6)
    put("closed"); shot(os.path.join(d, "quarter_closed.png"), 38, tgt, dist, 0.45); put("happy"); shot(os.path.join(d, "quarter_happy.png"), 38, tgt, dist, 0.45); put("open")
    for o in objs: bpy.data.objects.remove(o)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + "_v1_eyes.blend"), compress=True)
def legs_bones(prefix, pts, names, parent, end):
    return [(prefix + names[0], pts[0], pts[1], parent, False), (prefix + names[1], pts[1], pts[2], prefix + names[0], True), (prefix + names[2], pts[2], end, prefix + names[1], True)]
# ---------------------------------------------------------------- FROG
def frog():
    reset(); S = []; A = S.append
    A(ell((0, 0.05, 0.20), (0.20, 0.24, 0.15))); A(ell((0, -0.16, 0.25), (0.19, 0.16, 0.12))); A(ell((0, -0.12, 0.14), (0.15, 0.14, 0.09)))
    bones = [("Hips", (0, 0.20, 0.16), (0, 0.02, 0.20), None, False), ("Spine", (0, 0.02, 0.20), (0, -0.12, 0.22), "Hips", True), ("Head", (0, -0.12, 0.22), (0, -0.34, 0.26), "Spine", True)]
    for n, s in (("Left", 1), ("Right", -1)):
        A(ell((s * 0.105, -0.17, 0.36), 0.078))                                                     # the bulging eye bump on top of the head
        hind = [(s * 0.15, 0.20, 0.14), (s * 0.30, 0.02, 0.16), (s * 0.26, 0.24, 0.05)]; fore = [(s * 0.15, -0.14, 0.14), (s * 0.22, -0.16, 0.08), (s * 0.20, -0.26, 0.03)]
        for c, r in chain(hind, [0.085, 0.07, 0.05], 4): A(ell(c, r))
        for c, r in chain(fore, [0.055, 0.045, 0.04], 4): A(ell(c, r))
        A(ell((s * 0.30, 0.10, 0.03), (0.07, 0.15, 0.025))); A(ell((s * 0.21, -0.30, 0.025), (0.06, 0.07, 0.02)))      # long webbed hind foot, small front foot
        bones += legs_bones(n, hind, ("UpLeg", "Leg", "Foot"), "Hips", (s * 0.30, -0.04, 0.03)) + legs_bones(n, fore, ("Arm", "ForeArm", "Hand"), "Spine", (s * 0.21, -0.38, 0.02))
    body = skin("Frog", S)
    def col(P, N):
        c = np.tile([0.09, 0.28, 0.05], (len(P), 1)); spots = (np.sin(P[:, 0] * 46) * np.sin(P[:, 1] * 40 + 1.0) > 0.55) * ss(0.2, 0.7, N[:, 2]); c = mixc(c, (0.035, 0.13, 0.025), spots.astype(float))
        return mixc(c, (0.70, 0.68, 0.42), ss(0.15, 0.7, -N[:, 2]))
    paint(body, col, 0.35); finish("Frog", body, [], bones, [((s * 0.135, -0.235, 0.375), 0.052) for s in (-1, 1)], (235, 190, 40), "wide", tgt=(0, 0, 0.17), dist=3.0)
# ---------------------------------------------------------------- FISH
def fish():
    reset(); S = []; A = S.append; Z = 0.5
    A(ell((0, 0, Z), (0.11, 0.38, 0.20))); A(ell((0, -0.34, Z - 0.01), (0.07, 0.09, 0.09)))
    for c, r in chain([(0, 0.25, Z), (0, 0.52, Z)], [0.10, 0.045], 6): A(ell(c, (r * 0.6, r, r * 1.3)))
    body = skin("Fish", S)
    def col(P, N):
        c = np.tile([0.50, 0.56, 0.60], (len(P), 1)); c = mixc(c, (0.10, 0.16, 0.24), ss(Z + 0.02, Z + 0.17, P[:, 2])); c = mixc(c, (0.80, 0.82, 0.80), ss(Z - 0.02, Z - 0.17, P[:, 2]))
        gill = (np.abs((P[:, 1] + 0.27) ** 2 + ((P[:, 2] - Z) * 0.85) ** 2 - 0.135 ** 2) < 0.0045) * (P[:, 1] > -0.22) * (np.abs(P[:, 0]) > 0.03); return mixc(c, (0.30, 0.07, 0.07), gill.astype(float))       # the gill cover's edge
    paint(body, col, 0.3, ("scales", 150, 0.18)); parts = []; FIN = mat("Fin", (0.20, 0.27, 0.34), 0.5)
    for dz, rot in ((0.10, 24), (-0.10, -24)): part(ell((0, 0.67, Z + dz), (0.012, 0.17, 0.085), (rot, 0, 0)), FIN, "R_TailFin", parts)
    part(ell((0, 0.03, Z + 0.21), (0.010, 0.24, 0.075)), FIN, "R_Dorsal", parts); part(ell((0, 0.20, Z - 0.19), (0.010, 0.12, 0.05)), FIN, "Tail1", parts)
    for n, s in (("L", 1), ("R", -1)): part(ell((s * 0.13, -0.10, Z - 0.07), (0.012, 0.10, 0.055), (0, -s * 25, -s * 30)), FIN, "R_Pec" + n, parts)
    bones = [("Body", (0, -0.36, Z), (0, 0.05, Z), None, False), ("Tail1", (0, 0.05, Z), (0, 0.30, Z), "Body", True), ("Tail2", (0, 0.30, Z), (0, 0.52, Z), "Tail1", True), ("R_TailFin", (0, 0.52, Z), (0, 0.82, Z), "Tail2", True), ("R_Dorsal", (0, 0.0, Z + 0.15), (0, 0.0, Z + 0.30), "Body", False)]
    bones += [("R_Pec" + n, (s * 0.11, -0.16, Z - 0.05), (s * 0.20, -0.02, Z - 0.10), "Body", False) for n, s in (("L", 1), ("R", -1))]
    finish("Fish", body, parts, bones, [((s * 0.10, -0.27, Z + 0.05), 0.046) for s in (-1, 1)], (238, 228, 200), tgt=(0, 0.1, Z), dist=4.0)
# ---------------------------------------------------------------- MUDSKIPPER
def mudskipper():
    reset(); S = []; A = S.append
    A(ell((0, -0.30, 0.17), (0.12, 0.14, 0.12)))
    for c, r in chain([(0, -0.18, 0.15), (0, 0.15, 0.12), (0, 0.42, 0.08), (0, 0.62, 0.06)], [0.115, 0.10, 0.07, 0.04], 6): A(ell(c, r))
    bones = [("Body", (0, -0.14, 0.15), (0, 0.15, 0.12), None, False), ("Head", (0, -0.14, 0.15), (0, -0.44, 0.17), "Body", False), ("Tail1", (0, 0.15, 0.12), (0, 0.42, 0.08), "Body", True), ("Tail2", (0, 0.42, 0.08), (0, 0.62, 0.06), "Tail1", True), ("R_TailFin", (0, 0.62, 0.06), (0, 0.88, 0.07), "Tail2", True), ("R_Dorsal", (0, 0.0, 0.20), (0, 0.0, 0.40), "Body", False)]
    for n, s in (("Left", 1), ("Right", -1)):
        A(ell((s * 0.058, -0.31, 0.30), 0.064))                                                     # eyes bulge on top of the head, close together
        for c, r in chain([(s * 0.11, -0.16, 0.12), (s * 0.24, -0.20, 0.05)], [0.052, 0.042], 4): A(ell(c, r))      # the strong front fins it walks on
        A(ell((s * 0.27, -0.26, 0.03), (0.07, 0.09, 0.02))); bones += [(n + "Fin", (s * 0.11, -0.16, 0.12), (s * 0.24, -0.20, 0.05), "Body", False), (n + "FinHand", (s * 0.24, -0.20, 0.05), (s * 0.29, -0.36, 0.03), n + "Fin", True)]
    body = skin("Mudskipper", S)
    def col(P, N):
        c = np.tile([0.20, 0.16, 0.11], (len(P), 1)); bars = (np.sin(P[:, 1] * 26 + 0.6) > 0.6) * ss(0.0, 0.5, N[:, 2]) * (P[:, 1] > -0.1); c = mixc(c, (0.09, 0.07, 0.05), bars.astype(float))
        blue = (np.sin(P[:, 1] * 95) * np.sin(P[:, 2] * 110 + P[:, 0] * 60) > 0.80) * (np.abs(N[:, 0]) > 0.3); c = mixc(c, (0.20, 0.50, 0.72), blue.astype(float)); return mixc(c, (0.62, 0.56, 0.42), ss(0.2, 0.75, -N[:, 2]))
    paint(body, col, 0.3); parts = []; FIN = mat("MudFin", (0.16, 0.20, 0.24), 0.5)
    part(ell((0, -0.02, 0.30), (0.008, 0.15, 0.10)), FIN, "R_Dorsal", parts); part(ell((0, 0.32, 0.20), (0.006, 0.12, 0.06)), FIN, "Tail1", parts); part(ell((0, 0.74, 0.07), (0.008, 0.13, 0.08)), FIN, "R_TailFin", parts)
    finish("Mudskipper", body, parts, bones, [((s * 0.085, -0.355, 0.315), 0.042) for s in (-1, 1)], (230, 200, 120), tgt=(0, 0.1, 0.14), dist=3.6)
# ---------------------------------------------------------------- TERRAPIN
def terrapin():
    reset(); S = []; A = S.append
    A(ell((0, 0.05, 0.20), (0.30, 0.36, 0.15))); A(ell((0, 0.05, 0.12), (0.27, 0.33, 0.08)))
    for c, r in chain([(0, -0.34, 0.18), (0, -0.50, 0.22)], [0.078, 0.07], 4): A(ell(c, r))
    A(ell((0, -0.58, 0.24), (0.085, 0.10, 0.075)))
    for c, r in chain([(0, 0.40, 0.12), (0, 0.56, 0.07)], [0.04, 0.015], 4): A(ell(c, r))
    bones = [("Shell", (0, 0.30, 0.16), (0, -0.30, 0.18), None, False), ("Neck", (0, -0.34, 0.18), (0, -0.50, 0.22), "Shell", False), ("Head", (0, -0.50, 0.22), (0, -0.70, 0.25), "Neck", True), ("Tail", (0, 0.40, 0.12), (0, 0.58, 0.07), "Shell", False)]
    for n, s in (("Left", 1), ("Right", -1)):
        for key, a, b, f in (("Arm", (s * 0.26, -0.24, 0.10), (s * 0.36, -0.32, 0.04), (s * 0.38, -0.38, 0.03)), ("UpLeg", (s * 0.25, 0.30, 0.10), (s * 0.34, 0.40, 0.04), (s * 0.36, 0.46, 0.03))):
            for c, r in chain([a, b], [0.07, 0.06], 4): A(ell(c, r))
            A(ell(f, (0.075, 0.09, 0.022))); bones += [(n + key, a, b, "Shell", False), (n + ("Hand" if key == "Arm" else "Foot"), b, (f[0] + s * 0.03, f[1] + (-0.08 if key == "Arm" else 0.08), 0.02), n + key, True)]
    body = skin("Terrapin", S)
    def col(P, N):
        shell = 1 - ss(0.96, 1.04, blobf(P, (0, 0.05, 0.18), (0.31, 0.37, 0.17))); c = np.tile([0.12, 0.22, 0.07], (len(P), 1)); stripes = (np.abs(np.sin(P[:, 2] * 85 + np.abs(P[:, 0]) * 30)) < 0.30) * (1 - shell); c = mixc(c, (0.70, 0.64, 0.14), stripes.astype(float))
        ear = np.maximum.reduce([1 - ss(0.6, 1.0, blobf(P, (s * 0.075, -0.555, 0.262), (0.03, 0.045, 0.022))) for s in (-1, 1)]); c = mixc(c, (0.78, 0.08, 0.04), ear)                                   # the red patch behind each eye
        top = shell * ss(0.0, 0.3, N[:, 2]); lines = ((np.abs(np.sin(P[:, 0] * 15.5)) < 0.10) | (np.abs(np.sin(P[:, 1] * 13.0 + 0.4)) < 0.10)).astype(float); c = mixc(c, (0.05, 0.11, 0.045), top); c = mixc(c, (0.36, 0.40, 0.10), top * lines)      # shell plates
        return mixc(c, (0.72, 0.62, 0.22), shell * ss(0.1, 0.6, -N[:, 2]))                                                                                                                        # the yellow underside of the shell
    paint(body, col, 0.4); finish("Terrapin", body, [], bones, [((s * 0.072, -0.635, 0.268), 0.034) for s in (-1, 1)], (225, 215, 95), tgt=(0, 0.0, 0.15), dist=4.0)
# ---------------------------------------------------------------- SEA STAR
def sea_star():
    reset(); S = []; A = S.append; A(ell((0, 0, 0.07), (0.15, 0.15, 0.075))); bones = [("Centre", (0, 0, 0.02), (0, 0, 0.14), None, False)]
    for k in range(5):
        a = math.radians(90 + 72 * k); d = Vector((math.cos(a), math.sin(a), 0)); pts = [tuple(d * r_ + Vector((0, 0, z_))) for r_, z_ in ((0.10, 0.065), (0.27, 0.05), (0.44, 0.03))]
        for c, r in chain(pts, [0.090, 0.060, 0.028], 6): A(ell(c, (r, r, r * 0.62)))
        for j in range(4): A(ell(tuple(d * (0.14 + 0.075 * j) + Vector((0, 0, 0.105 - 0.018 * j))), 0.020 - 0.003 * j))          # the row of bumps along each arm
        bones += [("Arm%da" % (k + 1), pts[0], pts[1], "Centre", False), ("Arm%db" % (k + 1), pts[1], pts[2], "Arm%da" % (k + 1), True)]
    body = skin("SeaStar", S, voxel=0.008)
    def col(P, N):
        c = np.tile([0.62, 0.15, 0.02], (len(P), 1)); r = np.hypot(P[:, 0], P[:, 1]); c = mixc(c, (0.85, 0.40, 0.08), ss(0.30, 0.46, r) * 0.6); c = mixc(c, (0.98, 0.62, 0.22), ss(0.55, 0.95, np.sin(r * 84.0)) * ss(0.5, 0.95, N[:, 2]) * (np.abs(np.arctan2(P[:, 1], P[:, 0]) % (2 * math.pi / 5) - math.pi / 5 + 0.0) > 0.0) * 0.6)          # paler rings where the bumps are
        return mixc(c, (0.92, 0.78, 0.55), ss(0.2, 0.7, -N[:, 2]))
    paint(body, col, 0.55, ("noise", 60, 0.25)); finish("SeaStar", body, [], bones, [((s * 0.055, -0.035, 0.15), 0.034) for s in (-1, 1)], (255, 255, 255), line=(60, 20, 5), tgt=(0, 0, 0.05), dist=3.0)
ALL = {"Frog": frog, "Fish": fish, "Mudskipper": mudskipper, "Terrapin": terrapin, "SeaStar": sea_star}
for n, fn in ALL.items():
    if not WANT or n in WANT: fn()
print("DONE")
