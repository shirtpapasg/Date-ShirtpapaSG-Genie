"""The small animals of Adventure S1 EP4, built here from shapes (no credits): ant, bee, butterfly, dragonfly, beetle
(a ladybird) and a spider. The lesson is "six legs against eight", so the counts are exact:
  insect = 3 body parts (head, thorax, abdomen), 6 legs and 2 feelers, all legs and wings joined to the THORAX;
  spider = 2 body parts, 8 legs, no feelers, no wings.
Each is faceless with EYE STICKERS ONLY and has a skeleton. Built large (about 1 m) and resized afterwards with
buddies/game/game_resize.py. Uses ../tank/shapekit.py.   Usage: python3 -I insect_animals.py OUTDIR [names...]"""
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tank"))
from shapekit import *
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("insect_animals.py")); OUT = sys.argv[i0 + 1]; WANT = sys.argv[i0 + 2:]; os.makedirs(OUT, exist_ok=True)
def blobf(P, c, r): return np.sqrt((((P - np.array(c)) / np.array(r)) ** 2).sum(1))
def mixc(col, target, m): return col * (1 - m[:, None]) + np.array(target) * m[:, None]
def cone(a, b, r0, r1):
    a, b = Vector(a), Vector(b); d = b - a; bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=r0, radius2=r1, depth=d.length, location=(a + b) / 2); o = bpy.context.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); return o
def leg(parts, bones, nm, pts, m, r=0.020, parent="Thorax"):
    """A leg of straight pieces through pts (joined to the body at pts[0], foot at pts[-1]); one bone per piece."""
    for k in range(len(pts) - 1):
        bn = "R_%s%d" % (nm, k + 1); part(cone(pts[k], pts[k + 1], r * (1 - 0.22 * k), r * (0.8 - 0.22 * k)), m, bn, parts); part(ell(pts[k + 1], r * (0.95 - 0.22 * k)), m, bn, parts)
        bones.append((bn, pts[k], pts[k + 1], parent if k == 0 else "R_%s%d" % (nm, k), k > 0))
def wing(parts, root, length, width, sweep, rise, s, m, bone, thick=0.004, shrink=1.0, along=0.5):
    """A flat wing from root: sweep in degrees (+ = backwards), rise in degrees above level, s = side."""
    sw, ra = math.radians(sweep), math.radians(rise); d = Vector((s * math.cos(sw) * math.cos(ra), math.sin(sw) * math.cos(ra), math.sin(ra))); o = ell(Vector(root) + d * length * along, (length / 2 * shrink, width / 2 * shrink, thick)); o.rotation_euler = d.to_track_quat('X', 'Z').to_euler(); return part(o, m, bone, parts), d
def clear(name, rgb, alpha):
    m = mat(name, rgb, 0.25); m.node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = alpha; return m
def finish(name, body, parts, bones, eyes, iris=(245, 245, 238), tgt=(0, 0, 0.3), dist=5.0, legs=0):
    rig, pj, unw = skeleton(name, body, bones, parts); d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True); states, put, nf, frames = eye_stickers(name, body, eyes, d, iris)
    Q = np.array([v.co[:] for v in body.data.vertices]); A = Q if pj is None else np.r_[Q, np.array([v.co[:] for v in pj.data.vertices])]
    nleg = len({b.name[:-1] for b in rig.data.bones if "Leg" in b.name}); nfeel = len([b for b in rig.data.bones if "Feeler" in b.name]); nw = len([b for b in rig.data.bones if "Wing" in b.name])
    print("%s: body %d points (%d with no bone); %d bones; LEGS %d; feelers %d; wings %d; %d eyes over %d faces; whole size x %.0f y %.0f z %.0f mm" % (name, len(Q), unw, len(rig.data.bones), nleg, nfeel, nw, len(eyes), nf, *((A.max(0) - A.min(0)) * 1000)))
    assert nleg == legs, "wrong number of legs"
    shot, objs = stage(); shot(os.path.join(d, "quarter.png"), 38, tgt, dist, 0.38); shot(os.path.join(d, "top.png"), 0, tgt, dist / 3.0, 3.0); shot(os.path.join(d, "front.png"), 0, tgt, dist * 0.8, 0.16)
    put("closed"); shot(os.path.join(d, "quarter_closed.png"), 38, tgt, dist, 0.38); put("open")
    for o in objs: bpy.data.objects.remove(o)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + "_v1_eyes.blend"), compress=True)
def feelers(parts, bones, m, base_y, base_z, x=0.045, L=(0.16, 0.16), elbow=False, club=None):
    for n, s in (("L", 1), ("R", -1)):
        a = Vector((s * x, base_y, base_z)); b = a + Vector((s * 0.05, -L[0] * (0.35 if elbow else 0.7), L[0] * (0.95 if elbow else 0.7))); c = b + Vector((s * 0.05, -L[1] * 0.95, L[1] * (-0.15 if elbow else 0.35)))
        bn = "R_Feeler" + n; part(cone(a, b, 0.012, 0.010), m, bn, parts); part(ell(b, 0.011), m, bn, parts); part(cone(b, c, 0.010, 0.007), m, bn, parts)
        if club: part(ell(c, club), m, bn, parts)
        bones.append((bn, a, c, "Head", False))
def six_legs(parts, bones, m, ys, z, x0, reach, feet_y, knee_z, r=0.020):
    for n, s in (("L", 1), ("R", -1)):
        for k in range(3): leg(parts, bones, "Leg%d%s" % (k + 1, n), [(s * x0, ys[k], z), (s * (x0 + reach * 0.5), (ys[k] + feet_y[k]) / 2, knee_z), (s * (x0 + reach), feet_y[k], 0.012)], m, r)
# ---------------------------------------------------------------- ANT
def ant():
    reset(); S = []; A = S.append
    A(ell((0, -0.40, 0.31), (0.125, 0.135, 0.11))); A(ell((0, -0.12, 0.27), (0.085, 0.19, 0.085))); A(ell((0, 0.11, 0.25), 0.050)); A(ell((0, 0.36, 0.29), (0.15, 0.22, 0.14)))        # head, thorax, the narrow waist, abdomen
    body = skin("Ant", S, voxel=0.007, smooth=6, ratio=0.5)
    def col(P, N): c = np.tile([0.20, 0.045, 0.02], (len(P), 1)); c = mixc(c, (0.07, 0.02, 0.015), ss(0.20, 0.50, P[:, 1]) * 0.8); return mixc(c, (0.30, 0.09, 0.04), ss(0.3, 0.9, N[:, 2]) * 0.4)
    paint(body, col, 0.30); parts = []; D = mat("AntLegs", (0.10, 0.025, 0.012), 0.35)
    bones = [("Thorax", (0, 0.07, 0.27), (0, -0.28, 0.28), None, False), ("Head", (0, -0.28, 0.29), (0, -0.54, 0.32), "Thorax", True), ("Abdomen", (0, 0.11, 0.26), (0, 0.58, 0.30), "Thorax", False)]
    six_legs(parts, bones, D, (-0.24, -0.12, 0.0), 0.24, 0.07, 0.40, (-0.46, -0.06, 0.36), 0.40); feelers(parts, bones, D, -0.50, 0.37, 0.05, (0.17, 0.20), elbow=True)
    for s in (-1, 1): part(cone((s * 0.045, -0.515, 0.275), (s * 0.012, -0.60, 0.262), 0.020, 0.005), D, "Head", parts)                                                              # jaws
    finish("Ant", body, parts, bones, [((s * 0.085, -0.495, 0.335), 0.040) for s in (-1, 1)], tgt=(0, -0.02, 0.26), dist=5.2, legs=6)
# ---------------------------------------------------------------- BEE
def bee():
    reset(); S = []; A = S.append
    A(ell((0, -0.34, 0.33), (0.125, 0.10, 0.125))); A(ell((0, -0.13, 0.35), (0.15, 0.16, 0.14))); A(ell((0, 0.17, 0.32), (0.155, 0.25, 0.145)))                                      # head, furry thorax, striped abdomen
    body = skin("Bee", S, voxel=0.007, smooth=6, ratio=0.5)
    def col(P, N):
        c = np.tile([0.045, 0.035, 0.03], (len(P), 1)); th = 1 - ss(0.85, 1.1, blobf(P, (0, -0.13, 0.35), (0.15, 0.16, 0.14))); c = mixc(c, (0.62, 0.36, 0.03), th * 0.9)             # golden fur on the thorax
        ab = ss(0.0, 0.03, P[:, 1]); stripe = (np.sin((P[:, 1] - 0.02) * 2 * math.pi / 0.125) > 0.0) * ab; return mixc(c, (0.80, 0.50, 0.02), stripe.astype(float))                    # yellow bands on the abdomen
    paint(body, col, 0.8, ("noise", 260, 0.25)); parts = []; D = mat("BeeLegs", (0.03, 0.025, 0.02), 0.4); W = clear("BeeWing", (0.80, 0.88, 0.95), 0.45)
    bones = [("Thorax", (0, 0.02, 0.35), (0, -0.26, 0.35), None, False), ("Head", (0, -0.26, 0.34), (0, -0.45, 0.33), "Thorax", True), ("Abdomen", (0, 0.02, 0.33), (0, 0.42, 0.31), "Thorax", False)]
    six_legs(parts, bones, D, (-0.22, -0.13, -0.04), 0.27, 0.11, 0.26, (-0.34, -0.10, 0.20), 0.33, 0.018); feelers(parts, bones, D, -0.42, 0.42, 0.05, (0.10, 0.12), elbow=True)
    for n, s in (("L", 1), ("R", -1)):
        wing(parts, (s * 0.07, -0.17, 0.475), 0.46, 0.17, 38, 14, s, W, "R_ForeWing" + n); wing(parts, (s * 0.07, -0.09, 0.470), 0.32, 0.13, 58, 10, s, W, "R_HindWing" + n)
        bones += [("R_ForeWing" + n, (s * 0.07, -0.17, 0.475), (s * 0.34, 0.06, 0.56), "Thorax", False), ("R_HindWing" + n, (s * 0.07, -0.09, 0.47), (s * 0.22, 0.16, 0.52), "Thorax", False)]
    part(cone((0, 0.41, 0.31), (0, 0.48, 0.305), 0.014, 0.002), D, "Abdomen", parts)                                                                                              # sting
    finish("Bee", body, parts, bones, [((s * 0.075, -0.425, 0.355), 0.042) for s in (-1, 1)], tgt=(0, -0.02, 0.32), dist=4.8, legs=6)
# ---------------------------------------------------------------- BUTTERFLY
def butterfly():
    reset(); S = []; A = S.append
    A(ell((0, -0.27, 0.31), (0.085, 0.085, 0.085))); A(ell((0, -0.10, 0.30), (0.075, 0.13, 0.075)))                                                                              # head, thorax
    for c, r in chain([(0, 0.02, 0.30), (0, 0.42, 0.28)], [0.060, 0.038], 7): A(ell(c, r))                                                                                        # long thin abdomen
    body = skin("Butterfly", S, voxel=0.006, smooth=5, ratio=0.5)
    def col(P, N): c = np.tile([0.035, 0.03, 0.03], (len(P), 1)); return mixc(c, (0.45, 0.42, 0.36), ((np.sin(P[:, 1] * 2 * math.pi / 0.07) > 0.6) & (P[:, 1] > 0.03)).astype(float) * 0.5)
    paint(body, col, 0.7); parts = []; D = mat("BflyLegs", (0.03, 0.025, 0.02), 0.5); BK = mat("WingEdge", (0.02, 0.018, 0.018), 0.6); OR = mat("WingOrange", (0.85, 0.24, 0.02), 0.55); WH = mat("WingSpot", (0.9, 0.9, 0.85), 0.6)
    bones = [("Thorax", (0, 0.02, 0.30), (0, -0.21, 0.30), None, False), ("Head", (0, -0.21, 0.31), (0, -0.36, 0.31), "Thorax", True), ("Abdomen", (0, 0.02, 0.30), (0, 0.44, 0.28), "Thorax", False)]
    six_legs(parts, bones, D, (-0.17, -0.10, -0.03), 0.26, 0.05, 0.22, (-0.26, -0.08, 0.14), 0.33, 0.012); feelers(parts, bones, D, -0.32, 0.37, 0.03, (0.16, 0.14), club=0.020)
    for n, s in (("L", 1), ("R", -1)):
        for tag, root, L_, Wd, sw in (("Fore", (s * 0.05, -0.15, 0.345), 0.62, 0.40, -22), ("Hind", (s * 0.05, -0.03, 0.340), 0.46, 0.40, 38)):
            bn = "R_%sWing%s" % (tag, n); _, d = wing(parts, root, L_, Wd, sw, 32, s, BK, bn); wing(parts, root, L_, Wd, sw, 32, s, OR, bn, 0.0065, 0.80, 0.46)                    # black edge with an orange centre
            for f, g in ((0.86, 0.0), (0.78, 0.11), (0.78, -0.11)):
                side = d.cross(Vector((0, 0, 1))).normalized(); o = ell(Vector(root) + d * L_ * f + side * g, (0.020, 0.020, 0.0085)); o.rotation_euler = d.to_track_quat('X', 'Z').to_euler(); part(o, WH, bn, parts)   # white spots near the tip
            bones.append((bn, root, tuple(Vector(root) + d * L_ * 0.8), "Thorax", False))
    finish("Butterfly", body, parts, bones, [((s * 0.052, -0.33, 0.325), 0.032) for s in (-1, 1)], tgt=(0, 0.0, 0.42), dist=6.0, legs=6)
# ---------------------------------------------------------------- DRAGONFLY
def dragonfly():
    reset(); S = []; A = S.append
    A(ell((0, -0.40, 0.33), (0.125, 0.095, 0.105))); A(ell((0, -0.21, 0.32), (0.10, 0.16, 0.105)))                                                                                # wide head, thorax
    tail = [(0, -0.06, 0.32), (0, 0.30, 0.315), (0, 0.62, 0.31), (0, 0.90, 0.305)]
    for c, r in chain(tail, [0.062, 0.046, 0.040, 0.034], 7): A(ell(c, r))                                                                                                          # long thin abdomen
    body = skin("Dragonfly", S, voxel=0.006, smooth=5, ratio=0.5)
    def col(P, N): c = np.tile([0.03, 0.22, 0.32], (len(P), 1)); c = mixc(c, (0.03, 0.05, 0.07), ((np.sin(P[:, 1] * 2 * math.pi / 0.105) > 0.72) & (P[:, 1] > -0.04)).astype(float)); return mixc(c, (0.10, 0.36, 0.14), (1 - ss(0.85, 1.1, blobf(P, (0, -0.21, 0.32), (0.10, 0.16, 0.105)))) * 0.8)
    paint(body, col, 0.30); parts = []; D = mat("DflyLegs", (0.03, 0.03, 0.03), 0.4); W = clear("DflyWing", (0.78, 0.90, 0.97), 0.40)
    bones = [("Thorax", (0, -0.06, 0.32), (0, -0.33, 0.32), None, False), ("Head", (0, -0.33, 0.33), (0, -0.50, 0.33), "Thorax", True), ("Abdomen1", tail[0], tail[1], "Thorax", False), ("Abdomen2", tail[1], tail[2], "Abdomen1", True), ("Abdomen3", tail[2], tail[3], "Abdomen2", True)]
    six_legs(parts, bones, D, (-0.30, -0.22, -0.14), 0.25, 0.07, 0.24, (-0.40, -0.24, -0.06), 0.36, 0.013)
    for n, s in (("L", 1), ("R", -1)):
        part(cone((s * 0.035, -0.485, 0.36), (s * 0.05, -0.54, 0.39), 0.008, 0.004), D, "Head", parts)                                                                              # very short feelers, as on a real dragonfly
        bones.append(("R_Feeler" + n, (s * 0.035, -0.485, 0.36), (s * 0.05, -0.54, 0.39), "Head", False))
        for tag, root, L_, Wd, sw in (("Fore", (s * 0.06, -0.27, 0.415), 0.78, 0.17, -7), ("Hind", (s * 0.06, -0.14, 0.410), 0.74, 0.20, 9)):
            bn = "R_%sWing%s" % (tag, n); _, d = wing(parts, root, L_, Wd, sw, 4, s, W, bn); bones.append((bn, root, tuple(Vector(root) + d * L_ * 0.8), "Thorax", False))
            o = ell(Vector(root) + d * L_ * 0.86 + Vector((0, -Wd * 0.33, 0)), (0.035, 0.012, 0.006)); o.rotation_euler = d.to_track_quat('X', 'Z').to_euler(); part(o, D, bn, parts)   # the dark mark near each wing tip
    finish("Dragonfly", body, parts, bones, [((s * 0.075, -0.475, 0.345), 0.044) for s in (-1, 1)], iris=(150, 215, 140), tgt=(0, 0.15, 0.30), dist=6.8, legs=6)
# ---------------------------------------------------------------- BEETLE (a ladybird)
def beetle():
    reset(); S = []; A = S.append
    A(ell((0, -0.36, 0.20), (0.115, 0.09, 0.09))); A(ell((0, -0.24, 0.215), (0.17, 0.10, 0.11))); A(ell((0, 0.05, 0.22), (0.25, 0.29, 0.19)))                                       # head, thorax shield, domed abdomen under the wing cases
    body = skin("Beetle", S, voxel=0.007, smooth=5, ratio=0.5)
    SP = [(0.0, -0.07, 0.055), (0.13, 0.0, 0.05), (-0.13, 0.0, 0.05), (0.08, 0.17, 0.048), (-0.08, 0.17, 0.048), (0.17, 0.13, 0.036), (-0.17, 0.13, 0.036)]
    def col(P, N):
        c = np.tile([0.03, 0.025, 0.025], (len(P), 1)); case = ss(-0.165, -0.145, P[:, 1]) * ss(0.13, 0.17, P[:, 2]); c = mixc(c, (0.62, 0.02, 0.015), case)                           # red wing cases on top
        for x, y, r in SP: c = mixc(c, (0.02, 0.018, 0.018), (1 - ss(r * 0.85, r * 1.05, np.hypot(P[:, 0] - x, P[:, 1] - y))) * case)                                                 # seven black spots
        c = mixc(c, (0.02, 0.018, 0.018), (1 - ss(0.004, 0.009, np.abs(P[:, 0]))) * case); sh = 1 - ss(0.85, 1.1, blobf(P, (0, -0.24, 0.215), (0.17, 0.10, 0.11)))                       # the line where the two cases meet
        for s in (-1, 1): c = mixc(c, (0.85, 0.85, 0.80), (1 - ss(0.75, 1.0, blobf(P, (s * 0.115, -0.275, 0.26), (0.045, 0.05, 0.05)))) * sh)                                          # white marks on the shield
        return c
    paint(body, col, 0.18); parts = []; D = mat("BeetleLegs", (0.025, 0.02, 0.02), 0.35)
    bones = [("Thorax", (0, -0.15, 0.21), (0, -0.30, 0.21), None, False), ("Head", (0, -0.30, 0.20), (0, -0.46, 0.20), "Thorax", True), ("Abdomen", (0, -0.15, 0.22), (0, 0.34, 0.22), "Thorax", False)]
    six_legs(parts, bones, D, (-0.27, -0.20, -0.13), 0.12, 0.12, 0.22, (-0.36, -0.10, 0.16), 0.15, 0.018); feelers(parts, bones, D, -0.42, 0.25, 0.05, (0.08, 0.08), club=0.016)
    finish("Beetle", body, parts, bones, [((s * 0.062, -0.425, 0.225), 0.036) for s in (-1, 1)], tgt=(0, -0.03, 0.20), dist=4.6, legs=6)
# ---------------------------------------------------------------- SPIDER
def spider():
    reset(); S = []; A = S.append
    A(ell((0, -0.16, 0.30), (0.17, 0.19, 0.12))); A(ell((0, 0.23, 0.35), (0.22, 0.26, 0.20)))                                                                                    # two body parts only: the front part and the abdomen
    body = skin("Spider", S, voxel=0.007, smooth=6, ratio=0.5)
    def col(P, N):
        c = np.tile([0.14, 0.075, 0.035], (len(P), 1)); ab = ss(0.02, 0.08, P[:, 1]); c = mixc(c, (0.09, 0.05, 0.03), ab * 0.6)
        mark = (1 - ss(0.8, 1.05, blobf(P, (0, 0.22, 0.55), (0.05, 0.19, 0.2)))) + sum((1 - ss(0.8, 1.05, blobf(P, (0, y, 0.55), (0.14, 0.03, 0.2)))) for y in (0.14, 0.26)); return mixc(c, (0.72, 0.60, 0.36), np.clip(mark, 0, 1) * ab * ss(0.2, 0.6, N[:, 2]))   # pale cross on the abdomen
    paint(body, col, 0.7, ("noise", 240, 0.2)); parts = []; D = mat("SpiderLegs", (0.10, 0.05, 0.025), 0.5)
    bones = [("FrontBody", (0, 0.02, 0.30), (0, -0.34, 0.30), None, False), ("Abdomen", (0, 0.02, 0.33), (0, 0.48, 0.36), "FrontBody", False)]
    for n, s in (("L", 1), ("R", -1)):
        for k, ang in enumerate((-52, -20, 16, 48)):                                                                                                                              # four legs on each side, all joined to the front body part
            a = math.radians(ang); o = Vector((math.cos(a) * s, math.sin(a), 0)); A0 = Vector((s * 0.13, -0.27 + 0.075 * k, 0.30))
            leg(parts, bones, "Leg%d%s" % (k + 1, n), [A0, A0 + o * 0.22 + Vector((0, 0, 0.30)), A0 + o * 0.52 + Vector((0, 0, 0.10)), A0 + o * 0.68 + Vector((0, 0, -0.288))], D, 0.021, "FrontBody")
        part(cone((s * 0.05, -0.33, 0.27), (s * 0.045, -0.43, 0.20), 0.018, 0.010), D, "FrontBody", parts)                                                                          # the two short feeding arms (not legs, not feelers)
    finish("Spider", body, parts, bones, [((s * 0.065, -0.325, 0.345), 0.044) for s in (-1, 1)], tgt=(0, 0.02, 0.28), dist=6.6, legs=8)
ALL = {"Ant": ant, "Bee": bee, "Butterfly": butterfly, "Dragonfly": dragonfly, "Beetle": beetle, "Spider": spider}
for n, fn in ALL.items():
    if not WANT or n in WANT: fn()
print("DONE")
