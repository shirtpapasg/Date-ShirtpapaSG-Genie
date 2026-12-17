"""Find a buddy's true left-right mirror plane by measurement and put the model's own centre point and X axis on it,
so that the X mirror in Sculpt Mode works. The model does not move or change shape; shape keys are kept.
Usage: python3 -I buddy_centre_symmetry.py IN.blend OUT.blend"""
import bpy, sys, math, numpy as np
from mathutils import Matrix, Vector
from scipy.spatial import cKDTree
from scipy.optimize import minimize
src, out = sys.argv[-2:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
body = bpy.data.objects.get("Body") or bpy.data.objects["Mesh_0"]; me = body.data; bw = body.matrix_world.copy()
P = np.array([list(bw @ v.co) for v in me.vertices]); zc = P[:, 2]; top = P[zc > np.percentile(zc, 55)]          # the head and shoulders decide the plane
rng = np.random.default_rng(0); S = top[rng.choice(len(top), min(4000, len(top)), replace=False)]; tree = cKDTree(top)
def cost(p):
    x0, yaw = p; n = np.array([math.cos(yaw), math.sin(yaw), 0.0]); c = np.array([x0, 0.0, 0.0])      # plane through (x0, 0, *) with normal turned by yaw
    d = (S - c) @ n; M = S - 2 * d[:, None] * n; return float(np.mean(np.minimum(tree.query(M)[0], 0.05)))
best = None
for x0 in np.linspace(P[:, 0].min(), P[:, 0].max(), 15):
    for yaw in np.radians([-20, -10, 0, 10, 20]):
        r = minimize(cost, [x0, yaw], method="Nelder-Mead", options={"xatol": 1e-4, "fatol": 1e-6})
        if best is None or r.fun < best.fun: best = r
x0, yaw = best.x; n = np.array([math.cos(yaw), math.sin(yaw), 0.0]); c = np.array([x0, 0.0, 0.0])
org = np.array(list(bw.translation)); off = float((org - c) @ n); xl = np.array(list((bw.to_3x3() @ Vector((1, 0, 0))).normalized())); turn = math.degrees(math.atan2(n[1], n[0]) - math.atan2(xl[1], xl[0]))
print("MIRROR PLANE: mean mismatch %.2f mm; the model's centre point is %.1f mm to one side of it; the model is turned %.1f degrees from it" % (best.fun * 1000, off * 1000, turn))
# new object frame: origin on the plane (the old origin dropped onto it), X axis = the plane's normal, Z up
o_new = org - off * n; X = Vector(n.tolist()); Z = Vector((0, 0, 1)); Y = Z.cross(X).normalized(); R = Matrix((X, Y, Z)).transposed().to_4x4(); R.translation = Vector(o_new.tolist())
S_ = bw.to_scale(); new_world = R @ Matrix.Diagonal((S_.x, S_.y, S_.z, 1.0))
fix = new_world.inverted() @ bw                                    # mesh data is re-expressed in the new frame, so nothing moves on screen
me.transform(fix, shape_keys=True); me.update()
par_inv_keep = body.matrix_parent_inverse.copy(); pw = body.parent.matrix_world.copy() if body.parent else Matrix()
body.matrix_world = new_world; bpy.context.view_layer.update()
P2 = np.array([list(body.matrix_world @ v.co) for v in me.vertices]); print("CHECK: largest change in any point's position %.3f mm (should be 0)" % (np.abs(P2 - P).max() * 1000))
L = np.array([list(v.co) for v in me.vertices]); t2 = cKDTree(L); Ls = L[rng.choice(len(L), 3000, replace=False)]; Mi = Ls * [-1, 1, 1]
print("CHECK: after the fix, mirroring about the model's own X gives a mean mismatch of %.2f mm in its own units x scale" % (float(np.mean(np.minimum(t2.query(Mi)[0], 0.05))) * 1000 * S_.x))
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
