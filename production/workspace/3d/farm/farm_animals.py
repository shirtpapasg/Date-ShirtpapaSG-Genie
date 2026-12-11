"""The farm animals of Adventure S1 EP4, built here from shapes (no credits): a hen and a goat.
Each is faceless with EYE STICKERS ONLY and has a skeleton. Uses ../tank/shapekit.py.
Usage: python3 -I farm_animals.py OUTDIR [names...]"""
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tank"))
from shapekit import *
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("farm_animals.py")); OUT = sys.argv[i0 + 1]; WANT = sys.argv[i0 + 2:]; os.makedirs(OUT, exist_ok=True)
def blobf(P, c, r): return np.sqrt((((P - np.array(c)) / np.array(r)) ** 2).sum(1))
def mixc(col, target, m): return col * (1 - m[:, None]) + np.array(target) * m[:, None]
def cone(a, b, r0, r1, flat=1.0):
    a, b = Vector(a), Vector(b); d = b - a; bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=r0, radius2=r1, depth=d.length, location=(a + b) / 2); o = bpy.context.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); o.scale = (flat, 1, 1); return o
def finish(name, body, parts, bones, eyes, iris, pupil="round", line=(20, 18, 22), tgt=(0, 0, 0.4), dist=5.0):
    rig, pj, unw = skeleton(name, body, bones, parts); d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True); states, put, nf, frames = eye_stickers(name, body, eyes, d, iris, pupil, line)
    Q = np.array([v.co[:] for v in body.data.vertices]); print("%s: body %d points (%d with no bone); %s rigid parts object; %d bones; %d eyes over %d faces; size x %.0f y %.0f z %.0f mm" % (name, len(Q), unw, "1" if pj else "no", len(rig.data.bones), len(eyes), nf, *((Q.max(0) - Q.min(0)) * 1000)))
    shot, objs = stage(); shot(os.path.join(d, "quarter.png"), 38, tgt, dist, 0.25); shot(os.path.join(d, "side.png"), 90, tgt, dist, 0.08); shot(os.path.join(d, "front.png"), 0, tgt, dist, 0.12)
    put("closed"); shot(os.path.join(d, "quarter_closed.png"), 38, tgt, dist, 0.25); put("happy"); shot(os.path.join(d, "quarter_happy.png"), 38, tgt, dist, 0.25); put("open")
    for o in objs: bpy.data.objects.remove(o)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + "_v1_eyes.blend"), compress=True)
# ---------------------------------------------------------------- HEN
def hen():
    reset(); S = []; A = S.append
    A(ell((0, 0.05, 0.42), (0.20, 0.27, 0.20))); A(ell((0, -0.14, 0.40), (0.17, 0.17, 0.17))); A(ell((0, 0.30, 0.52), (0.12, 0.14, 0.13)))            # body, breast, the rise of the tail
    for c, r in chain([(0, -0.20, 0.55), (0, -0.24, 0.70)], [0.105, 0.085], 5): A(ell(c, r))
    A(ell((0, -0.26, 0.78), (0.095, 0.105, 0.09)))
    for s in (-1, 1): A(ell((s * 0.19, 0.06, 0.45), (0.06, 0.21, 0.14))); A(ell((s * 0.09, 0.04, 0.27), 0.085))                                      # folded wing, feathered thigh
    body = skin("Hen", S)
    def col(P, N):
        c = np.tile([0.36, 0.13, 0.04], (len(P), 1)); c = mixc(c, (0.62, 0.36, 0.14), (1 - ss(0.8, 1.3, blobf(P, (0, -0.20, 0.40), (0.16, 0.14, 0.18)))) * ss(0.0, 0.5, -N[:, 1]) * 0.8)                # paler breast
        wn = np.maximum.reduce([1 - ss(0.85, 1.05, blobf(P, (s * 0.20, 0.06, 0.45), (0.07, 0.22, 0.15))) for s in (-1, 1)]); c = mixc(c, (0.24, 0.08, 0.025), wn * 0.8)                                 # darker wings
        edge = (np.sin(P[:, 1] * 70 + P[:, 2] * 40) > 0.75) * wn; c = mixc(c, (0.52, 0.28, 0.10), edge.astype(float) * 0.7); return mixc(c, (0.20, 0.07, 0.03), ss(0.30, 0.42, P[:, 1]) * 0.7)      # feather edges, darker tail end
    paint(body, col, 0.75, ("noise", 180, 0.12)); parts = []; RED = mat("Comb", (0.62, 0.02, 0.02), 0.5); YEL = mat("BeakLegs", (0.85, 0.55, 0.08), 0.5); TAILM = mat("TailFeather", (0.16, 0.05, 0.02), 0.7)
    for k, (y, h) in enumerate(((-0.305, 0.040), (-0.265, 0.052), (-0.225, 0.045), (-0.19, 0.032))): part(ell((0, y, 0.865 + h * 0.4), (0.016, 0.030, h)), RED, "Head", parts)           # the comb
    for s in (-1, 1): part(ell((s * 0.028, -0.335, 0.705), (0.018, 0.020, 0.038)), RED, "Head", parts)                                                                                    # the wattles
    part(cone((0, -0.345, 0.775), (0, -0.445, 0.760), 0.036, 0.004), YEL, "Head", parts)                                                                                                    # beak
    for k in range(5):
        a = math.radians(-24 + 12 * k); d = Vector((math.sin(a) * 0.35, 0.50 + 0.06 * abs(k - 2), 0.86)).normalized(); c = Vector((0, 0.35, 0.60)) + d * 0.15; o = ell(c, (0.014, 0.075, 0.17)); o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); part(o, TAILM, "R_Tail", parts)          # broad seen from the side, as a hen's tail is
    bones = [("Hips", (0, 0.20, 0.40), (0, 0.0, 0.44), None, False), ("Chest", (0, 0.0, 0.44), (0, -0.18, 0.52), "Hips", True), ("Neck", (0, -0.18, 0.52), (0, -0.24, 0.70), "Chest", True), ("Head", (0, -0.24, 0.70), (0, -0.28, 0.92), "Neck", True), ("R_Tail", (0, 0.30, 0.52), (0, 0.50, 0.80), "Hips", False)]
    for n, s in (("Left", 1), ("Right", -1)):
        hip, ank = (s * 0.09, 0.04, 0.22), (s * 0.09, 0.02, 0.035); part(cone(hip, ank, 0.020, 0.016), YEL, "R_" + n + "Leg", parts); part(ell(ank, 0.022), YEL, "R_" + n + "Foot", parts)
        for ang, L_ in ((-30, 0.10), (0, 0.115), (30, 0.10), (180, 0.055)):
            dd = Vector((math.sin(math.radians(ang)) * s if ang not in (0, 180) else 0, -math.cos(math.radians(ang)), 0)); o = ell(Vector(ank) + dd * L_ / 2 + Vector((0, 0, -0.018)), (0.011, L_ / 2, 0.010)); o.rotation_euler = (0, 0, math.atan2(-dd.x, -dd.y) if ang != 180 else 0); part(o, YEL, "R_" + n + "Foot", parts)
        bones += [("R_" + n + "Leg", hip, ank, "Hips", False), ("R_" + n + "Foot", ank, (s * 0.09, -0.10, 0.02), "R_" + n + "Leg", True)]
    finish("Hen", body, parts, bones, [((s * 0.088, -0.305, 0.80), 0.030) for s in (-1, 1)], (240, 150, 40), tgt=(0, 0.02, 0.45), dist=4.2)
# ---------------------------------------------------------------- GOAT
def goat():
    reset(); S = []; A = S.append
    A(ell((0, 0.05, 0.72), (0.22, 0.44, 0.24))); A(ell((0, -0.30, 0.74), (0.20, 0.22, 0.24))); A(ell((0, 0.38, 0.74), (0.20, 0.20, 0.22)))             # barrel, chest, rump
    for c, r in chain([(0, -0.44, 0.86), (0, -0.56, 1.08)], [0.135, 0.105], 6): A(ell(c, r))
    A(ell((0, -0.66, 1.16), (0.105, 0.15, 0.11))); A(ell((0, -0.82, 1.10), (0.075, 0.10, 0.07))); A(ell((0, -0.80, 1.00), (0.028, 0.034, 0.075)))        # head, muzzle, beard
    A(ell((0, 0.50, 0.88), (0.04, 0.05, 0.075), (-30, 0, 0))); A(ell((0, 0.24, 0.49), (0.085, 0.10, 0.065)))                                             # short upturned tail, udder
    bones = [("Hips", (0, 0.40, 0.80), (0, 0.10, 0.80), None, False), ("Spine", (0, 0.10, 0.80), (0, -0.28, 0.82), "Hips", True), ("Neck", (0, -0.28, 0.82), (0, -0.56, 1.08), "Spine", True), ("Head", (0, -0.56, 1.08), (0, -0.88, 1.14), "Neck", True), ("Tail", (0, 0.50, 0.84), (0, 0.56, 0.98), "Hips", False)]
    for n, s in (("Left", 1), ("Right", -1)):
        A(ell((s * 0.145, -0.60, 1.14), (0.075, 0.035, 0.032), (0, s * 28, 0)))                                                                        # drooping ear
        fore = [(s * 0.13, -0.30, 0.62), (s * 0.13, -0.31, 0.32), (s * 0.13, -0.30, 0.04)]; hind = [(s * 0.14, 0.36, 0.64), (s * 0.14, 0.43, 0.34), (s * 0.14, 0.38, 0.04)]
        for c, r in chain(fore, [0.078, 0.050, 0.042], 5): A(ell(c, r))
        for c, r in chain(hind, [0.090, 0.052, 0.042], 5): A(ell(c, r))
        bones += [(n + "Arm", fore[0], fore[1], "Spine", False), (n + "ForeArm", fore[1], fore[2], n + "Arm", True), (n + "UpLeg", hind[0], hind[1], "Hips", False), (n + "Leg", hind[1], hind[2], n + "UpLeg", True)]
    body = skin("Goat", S, voxel=0.011)
    def col(P, N):
        c = np.tile([0.62, 0.56, 0.44], (len(P), 1)); patch = ss(0.25, 0.55, np.sin(P[:, 1] * 5.2 + 0.9) * np.cos(P[:, 2] * 6.0 + P[:, 0] * 3.0)) * (P[:, 2] > 0.45); c = mixc(c, (0.22, 0.11, 0.05), patch)     # cream coat with brown patches
        c = mixc(c, (0.05, 0.04, 0.035), ss(0.085, 0.055, P[:, 2])); c = mixc(c, (0.55, 0.36, 0.33), 1 - ss(0.8, 1.2, blobf(P, (0, -0.895, 1.10), (0.05, 0.035, 0.045))))                                 # hooves, nose
        return mixc(c, (0.72, 0.45, 0.42), (1 - ss(0.85, 1.15, blobf(P, (0, 0.24, 0.47), (0.09, 0.10, 0.06)))) * ss(0.0, 0.5, -N[:, 2]))                                                                   # udder
    paint(body, col, 0.85, ("noise", 200, 0.16)); parts = []; HORN = mat("Horn", (0.30, 0.25, 0.18), 0.5)
    for s in (-1, 1):
        pts = [Vector((s * 0.05, -0.62, 1.255)), Vector((s * 0.065, -0.56, 1.36)), Vector((s * 0.085, -0.46, 1.41)), Vector((s * 0.10, -0.37, 1.40))]
        for k in range(3): part(cone(pts[k], pts[k + 1], 0.030 - 0.008 * k, 0.022 - 0.008 * k), HORN, "Head", parts)                                       # horns curving back
    finish("Goat", body, parts, bones, [((s * 0.100, -0.715, 1.195), 0.034) for s in (-1, 1)], (220, 180, 80), "wide", tgt=(0, 0.0, 0.70), dist=6.4)
ALL = {"Hen": hen, "Goat": goat}
for n, fn in ALL.items():
    if not WANT or n in WANT: fn()
print("DONE")
