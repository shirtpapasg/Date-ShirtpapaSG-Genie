"""The snake and the far-off crocodile of Adventure S1 EP4, built here from shapes (no credits).
Faceless with EYE STICKERS ONLY, each with a skeleton. Uses ../tank/shapekit.py.
Usage: python3 -I reptile_animals.py OUTDIR [names...]"""
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tank"))
from shapekit import *
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("reptile_animals.py")); OUT = sys.argv[i0 + 1]; WANT = sys.argv[i0 + 2:]; os.makedirs(OUT, exist_ok=True)
def blobf(P, c, r): return np.sqrt((((P - np.array(c)) / np.array(r)) ** 2).sum(1))
def mixc(col, target, m): return col * (1 - m[:, None]) + np.array(target) * m[:, None]
def cone(a, b, r0, r1):
    a, b = Vector(a), Vector(b); d = b - a; bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=r0, radius2=r1, depth=d.length, location=(a + b) / 2); o = bpy.context.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); return o
def finish(name, body, parts, bones, eyes, iris, tgt, dist, extra=""):
    rig, pj, unw = skeleton(name, body, bones, parts); d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True); states, put, nf, frames = eye_stickers(name, body, eyes, d, iris)
    Q = np.array([v.co[:] for v in body.data.vertices]); print("%s: body %d points (%d with no bone); %d bones; %d eyes over %d faces; size x %.0f y %.0f z %.0f mm%s" % (name, len(Q), unw, len(rig.data.bones), len(eyes), nf, *((Q.max(0) - Q.min(0)) * 1000), extra))
    shot, objs = stage(res=(1000, 600)); shot(os.path.join(d, "quarter.png"), 38, tgt, dist, 0.32); shot(os.path.join(d, "side.png"), 90, tgt, dist, 0.10); shot(os.path.join(d, "top.png"), 0, tgt, dist / 3.0, 3.0)
    put("closed"); shot(os.path.join(d, "quarter_closed.png"), 38, tgt, dist, 0.32); put("open")
    for o in objs: bpy.data.objects.remove(o)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + "_v1_eyes.blend"), compress=True)
# ---------------------------------------------------------------- SNAKE
def snake():
    reset(); S = []; A = S.append; K = 2 * math.pi / 1.15; ys = np.linspace(-1.0, 1.3, 70)
    def pt(y): return Vector((0.26 * math.cos(K * (y + 1.0)) - 0.10, y, float(np.interp((y + 1.0) / 2.3, [0, 0.25, 0.6, 1], [0.042, 0.066, 0.060, 0.024])) + 0.20 * float(ss(-0.72, -1.0, y))))
    for y in ys: A(ell(pt(y), float(np.interp((y + 1.0) / 2.3, [0, 0.25, 0.6, 1], [0.042, 0.066, 0.060, 0.024]))))
    H = pt(-1.0) + Vector((0, -0.10, 0.012)); A(ell(H, (0.068, 0.115, 0.048))); A(ell(pt(1.3) + Vector((0, 0.03, -0.004)), (0.016, 0.05, 0.016)))                                                    # the head, a little wider than the neck
    body = skin("Snake", S, voxel=0.008, smooth=5, ratio=0.5)
    def col(P, N):
        c = np.tile([0.30, 0.22, 0.07], (len(P), 1)); top = ss(0.1, 0.5, N[:, 2]); c = mixc(c, (0.07, 0.05, 0.03), (np.sin(P[:, 1] * 2 * math.pi / 0.19) > 0.35).astype(float) * top * (P[:, 1] > -1.0))   # dark saddles along the back
        c = mixc(c, (0.55, 0.42, 0.14), (np.sin(P[:, 1] * 2 * math.pi / 0.19) < -0.75).astype(float) * top * 0.6); return mixc(c, (0.70, 0.64, 0.42), ss(0.15, 0.6, -N[:, 2]))                       # golden flecks, pale belly
    paint(body, col, 0.35, ("scales", 220, 0.25)); parts = []; TG = mat("Tongue", (0.55, 0.05, 0.10), 0.5)
    t0 = H + Vector((0, 0.03, -0.012)); t1 = H + Vector((0, -0.075, -0.012)); part(cone(t0, t1, 0.007, 0.006), TG, "R_Tongue", parts)        # forked tongue, resting INSIDE the head; its bone slides it out
    for s in (-1, 1): part(cone(t1, t1 + Vector((s * 0.018, -0.035, 0)), 0.006, 0.002), TG, "R_Tongue", parts)
    sp = [pt(y) for y in np.linspace(-1.0, 1.3, 13)]; bones = [("Spine1", sp[0], sp[1], None, False)] + [("Spine%d" % (k + 1), sp[k], sp[k + 1], "Spine%d" % k, True) for k in range(1, 12)]
    bones += [("Head", sp[0], H + Vector((0, -0.11, 0)), "Spine1", False), ("R_Tongue", t0, t1, "Head", False)]
    finish("Snake", body, parts, bones, [((H.x + s * 0.058, H.y - 0.035, H.z + 0.018), 0.022) for s in (-1, 1)], (235, 190, 40), (-0.05, 0.15, 0.10), 5.0, "; tongue rests inside, slide R_Tongue 140 mm forward to show it"); 
    bpy.data.objects["Snake_Body"]["tongue_out"] = 0.14
# ---------------------------------------------------------------- CROCODILE
def crocodile():
    reset(); S = []; A = S.append
    A(ell((0, 0.10, 0.27), (0.27, 0.58, 0.17))); A(ell((0, -0.50, 0.26), (0.20, 0.24, 0.13))); A(ell((0, -0.74, 0.26), (0.18, 0.20, 0.115)))                # barrel, neck, back of the head
    for c, r in chain([(0, -0.90, 0.235), (0, -1.42, 0.215)], [0.115, 0.080], 8): A(ell(c, (r * 1.25, r, r * 0.62)))                                         # long flat snout
    A(ell((0, -1.45, 0.255), (0.055, 0.05, 0.035)))                                                                                                         # the bump of the nostrils
    tail = [(0, 0.62, 0.25), (0, 1.00, 0.20), (0, 1.40, 0.15), (0, 1.80, 0.10), (0, 2.15, 0.06)]
    for c, r in chain(tail, [0.19, 0.14, 0.10, 0.065, 0.025], 7): A(ell(c, (r * 0.8, r, r)))                                                                  # tail, taller than it is wide
    bones = [("Hips", (0, 0.62, 0.27), (0, 0.10, 0.28), None, False), ("Spine", (0, 0.10, 0.28), (0, -0.42, 0.27), "Hips", True), ("Neck", (0, -0.42, 0.27), (0, -0.70, 0.26), "Spine", True), ("Head", (0, -0.70, 0.26), (0, -1.46, 0.22), "Neck", True)]
    bones += [("Tail%d" % (k + 1), tail[k], tail[k + 1], "Hips" if k == 0 else "Tail%d" % k, k > 0) for k in range(4)]
    for n, s in (("Left", 1), ("Right", -1)):
        A(ell((s * 0.105, -0.72, 0.365), (0.058, 0.07, 0.055)))                                                                                             # raised eye bump
        fore = [(s * 0.24, -0.30, 0.22), (s * 0.40, -0.36, 0.13), (s * 0.45, -0.46, 0.035)]; hind = [(s * 0.25, 0.50, 0.22), (s * 0.44, 0.58, 0.14), (s * 0.48, 0.46, 0.035)]
        for c, r in chain(fore, [0.085, 0.060, 0.050], 5): A(ell(c, r))
        for c, r in chain(hind, [0.105, 0.070, 0.055], 5): A(ell(c, r))
        A(ell((s * 0.46, -0.52, 0.03), (0.065, 0.085, 0.028))); A(ell((s * 0.49, 0.38, 0.03), (0.075, 0.10, 0.028)))                                         # flat feet
        bones += [(n + "Arm", fore[0], fore[1], "Spine", False), (n + "ForeArm", fore[1], fore[2], n + "Arm", True), (n + "UpLeg", hind[0], hind[1], "Hips", False), (n + "Leg", hind[1], hind[2], n + "UpLeg", True)]
    body = skin("Crocodile", S, voxel=0.012, smooth=8, ratio=0.4)
    def col(P, N):
        c = np.tile([0.16, 0.20, 0.07], (len(P), 1)); c = mixc(c, (0.07, 0.09, 0.04), (np.sin(P[:, 1] * 2 * math.pi / 0.34) > 0.45).astype(float) * ss(0.0, 0.4, N[:, 2]) * 0.8)      # darker bands across the back and tail
        return mixc(c, (0.66, 0.62, 0.36), ss(0.2, 0.7, -N[:, 2]) * ss(0.30, 0.20, P[:, 2]))                                                                                       # pale yellow belly
    paint(body, col, 0.55, ("scales", 90, 0.5)); parts = []; SC = mat("Scute", (0.09, 0.11, 0.045), 0.6); TH = mat("Tooth", (0.88, 0.86, 0.76), 0.4)
    for k in range(11):                                                                                                                                      # two rows of bony plates along the back
        y = -0.36 + 0.095 * k
        for s in (-1, 1): part(cone((s * 0.085, y, 0.415 - 0.10 * (abs(y - 0.10) / 0.6) ** 2), (s * 0.085, y + 0.03, 0.475 - 0.10 * (abs(y - 0.10) / 0.6) ** 2), 0.038, 0.006), SC, "Spine" if y < 0.10 else "Hips", parts)
    for k in range(13):                                                                                                                                      # one row of plates along the top of the tail
        y = 0.72 + 0.108 * k; kk = min(3, int((y - 0.62) / 0.385)); a, b = Vector(tail[kk]), Vector(tail[kk + 1]); t = (y - a.y) / (b.y - a.y); r = float(np.interp(y, [0.62, 1.0, 1.4, 1.8, 2.15], [0.19, 0.14, 0.10, 0.065, 0.025])); z = a.z + (b.z - a.z) * t + r * 0.9
        part(cone((0, y, z), (0, y + 0.03, z + 0.03 + r * 0.45), 0.03 + r * 0.12, 0.005), SC, "Tail%d" % (kk + 1), parts)
    for k in range(8):                                                                                                                                       # teeth showing along the closed jaws
        y = -0.92 - 0.062 * k; w = float(np.interp(y, [-1.42, -0.90], [0.080, 0.115])) * 1.25 * 0.93
        for s in (-1, 1): part(cone((s * w, y, 0.215), (s * w * 1.02, y, 0.175), 0.011, 0.002), TH, "Head", parts)
    finish("Crocodile", body, parts, bones, [((s * 0.155, -0.73, 0.375), 0.036) for s in (-1, 1)], (200, 205, 60), (0, 0.30, 0.20), 7.4)
ALL = {"Snake": snake, "Crocodile": crocodile}
for n, fn in ALL.items():
    if not WANT or n in WANT: fn()
print("DONE")
