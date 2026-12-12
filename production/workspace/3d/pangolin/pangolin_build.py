"""The pangolin of Adventure S1 EP4 (the animal in the ranger's crate), built here from shapes (no credits).
A mammal covered in scales: scaly back and tail, soft hairy belly and face. Faceless with EYE STICKERS ONLY, with a
skeleton whose spine and tail can curl it into a ball. Uses ../tank/shapekit.py.
Usage: python3 -I pangolin_build.py OUTDIR"""
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tank"))
from shapekit import *
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("pangolin_build.py")); OUT = sys.argv[i0 + 1]; os.makedirs(OUT, exist_ok=True)
def blobf(P, c, r): return np.sqrt((((P - np.array(c)) / np.array(r)) ** 2).sum(1))
def mixc(col, target, m): return col * (1 - m[:, None]) + np.array(target) * m[:, None]
def cone(a, b, r0, r1):
    a, b = Vector(a), Vector(b); d = b - a; bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=r0, radius2=r1, depth=d.length, location=(a + b) / 2); o = bpy.context.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); return o
reset(); S = []; A = S.append; name = "Pangolin"
A(ell((0, 0.02, 0.27), (0.175, 0.30, 0.175))); A(ell((0, -0.25, 0.25), (0.15, 0.17, 0.15)))                                                     # arched body, shoulders
head = [(0, -0.38, 0.23), (0, -0.52, 0.19), (0, -0.66, 0.155)]
for c, r in chain(head, [0.105, 0.075, 0.038], 6): A(ell(c, r))                                                                                  # neck and a long pointed head
tail = [(0, 0.26, 0.25), (0, 0.48, 0.19), (0, 0.70, 0.13), (0, 0.92, 0.085), (0, 1.12, 0.05)]
for c, r in chain(tail, [0.150, 0.125, 0.095, 0.065, 0.032], 6): A(ell(c, (r * 1.25, r, r * 0.72)))                                               # thick, broad tail
bones = [("Hips", (0, 0.26, 0.28), (0, 0.06, 0.30), None, False), ("Spine1", (0, 0.06, 0.30), (0, -0.14, 0.29), "Hips", True), ("Spine2", (0, -0.14, 0.29), (0, -0.34, 0.25), "Spine1", True), ("Neck", (0, -0.34, 0.25), (0, -0.48, 0.20), "Spine2", True), ("Head", (0, -0.48, 0.20), (0, -0.70, 0.15), "Neck", True)]
bones += [("Tail%d" % (k + 1), tail[k], tail[k + 1], "Hips" if k == 0 else "Tail%d" % k, k > 0) for k in range(4)]
legs = {}
for n, s in (("Left", 1), ("Right", -1)):
    A(ell((s * 0.062, -0.50, 0.245), (0.012, 0.022, 0.024)))                                                                                     # tiny ear
    fore = [(s * 0.13, -0.26, 0.20), (s * 0.165, -0.29, 0.10), (s * 0.165, -0.34, 0.035)]; hind = [(s * 0.14, 0.20, 0.20), (s * 0.18, 0.23, 0.10), (s * 0.18, 0.17, 0.035)]
    for c, r in chain(fore, [0.075, 0.058, 0.048], 5): A(ell(c, r))
    for c, r in chain(hind, [0.090, 0.064, 0.052], 5): A(ell(c, r))
    legs[n] = (fore, hind); bones += [(n + "Arm", fore[0], fore[1], "Spine2", False), (n + "ForeArm", fore[1], fore[2], n + "Arm", True), (n + "UpLeg", hind[0], hind[1], "Hips", False), (n + "Leg", hind[1], hind[2], n + "UpLeg", True)]
body = skin(name, S, voxel=0.008, smooth=7, ratio=0.5)
def col(P, N):
    K = 2 * math.pi / 0.105; u = (P[:, 1] + np.abs(P[:, 0]) * 0.9 + P[:, 2] * 0.5) * K; v = (P[:, 1] - np.abs(P[:, 0]) * 0.9 - P[:, 2] * 0.5) * K
    edge = np.maximum(np.cos(u), np.cos(v)); scale_zone = ss(-0.25, 0.10, N[:, 2]) * ss(-0.47, -0.40, P[:, 1]) * ss(0.05, 0.10, P[:, 2])       # scales on the back, sides and tail, not on the face, belly or feet
    c = np.tile([0.15, 0.09, 0.04], (len(P), 1)); c = mixc(c, (0.045, 0.028, 0.015), ss(0.70, 0.97, edge)); c = mixc(c, (0.25, 0.16, 0.075), ss(0.2, -0.6, edge) * 0.6)   # each scale: lighter middle, darker rim
    soft = np.tile([0.33, 0.25, 0.21], (len(P), 1)); c = soft * (1 - scale_zone[:, None]) + c * scale_zone[:, None]                               # soft pinkish-grey skin elsewhere
    return mixc(c, (0.20, 0.12, 0.10), 1 - ss(0.7, 1.1, blobf(P, (0, -0.695, 0.155), (0.022, 0.02, 0.018))))                                      # nose tip
paint(body, col, 0.55, ("scales", 46, 0.6)); parts = []; CL = mat("Claw", (0.82, 0.78, 0.66), 0.4)
for n, s in (("Left", 1), ("Right", -1)):
    fore, hind = legs[n]
    for dx in (-0.03, 0.0, 0.03): part(cone((fore[2][0] + dx, -0.37, 0.03), (fore[2][0] + dx, -0.44, 0.008), 0.014, 0.003), CL, n + "ForeArm", parts)    # long digging claws in front
    for dx in (-0.03, 0.0, 0.03): part(cone((hind[2][0] + dx, 0.13, 0.025), (hind[2][0] + dx, 0.09, 0.008), 0.012, 0.003), CL, n + "Leg", parts)
rig, pj, unw = skeleton(name, body, bones, parts); states, put, nf, frames = eye_stickers(name, body, [((s * 0.050, -0.555, 0.215), 0.019) for s in (-1, 1)], OUT, (40, 30, 26), line=(15, 12, 12))
Q = np.array([v.co[:] for v in body.data.vertices]); print("%s: body %d points (%d with no bone); %d bones; eyes over %d faces; size x %.0f y %.0f z %.0f mm" % (name, len(Q), unw, len(rig.data.bones), nf, *((Q.max(0) - Q.min(0)) * 1000)))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + "_v1_eyes.blend"), compress=True)
# ---- pose test: curl into a ball (the way a pangolin protects itself), measure the stretch, render both
rest = {tuple(sorted(e.vertices)): (Q[e.vertices[0]] - Q[e.vertices[1]]) for e in body.data.edges}; L0 = np.array([np.linalg.norm(v) for v in rest.values()])
def stretch():
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); me = ev.to_mesh(); P = np.array([v.co[:] for v in me.vertices]); E = np.array(list(rest.keys())); L = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1); ev.to_mesh_clear(); return 100 * (L > 1.5 * L0).mean(), P
shot, objs = stage(res=(900, 600)); T = (0, 0.20, 0.20)
shot(os.path.join(OUT, "quarter.png"), 38, T, 4.6, 0.30); shot(os.path.join(OUT, "side.png"), 90, T, 4.6, 0.10); shot(os.path.join(OUT, "top.png"), 0, T, 4.6 / 3, 3.0); put("closed"); shot(os.path.join(OUT, "quarter_closed.png"), 38, T, 4.6, 0.30); put("open")
def bend(nm, deg):
    pb = rig.pose.bones[nm]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (math.radians(deg), 0, 0)
for nm, d in (("Spine1", 40), ("Spine2", 45), ("Neck", 45), ("Head", 30), ("Tail1", -60), ("Tail2", -60), ("Tail3", -50), ("Tail4", -40)): bend(nm, d)
bpy.context.view_layer.update(); st, P = stretch(); rig.location.z -= P[:, 2].min(); bpy.context.view_layer.update(); st, P = stretch(); print("CURLED: skin edges stretched over 1.5 times: %.1f%%; size x %.0f y %.0f z %.0f mm; lowest point %.0f mm" % (st, *((P.max(0) - P.min(0)) * 1000), P[:, 2].min() * 1000))
put("closed"); shot(os.path.join(OUT, "curled_side.png"), 90, (0, 0.15, 0.25), 4.6, 0.10); shot(os.path.join(OUT, "curled_quarter.png"), 38, (0, 0.15, 0.25), 4.6, 0.30); print("DONE")
