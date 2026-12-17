"""Fit the FOLDED ARMS pose to a person's own body so the arms stay OUTSIDE it (teacher, 11 Dec 2026: "ensure the arms
is outwards while folded. if not will overlap into the model"). Nothing is judged by eye: after each try the script
measures how deep any forearm or hand point sits inside the chest, belly or the other arm, and pushes the elbows
forward and the forearms apart until the deepest point is clear by CLEAR mm.
Usage: python3 -I fold_arms_fit.py IN.blend OUTDIR NAME   (env CLEAR=8)  -> OUTDIR/NAME_fold.json and three pictures"""
import bpy, sys, os, math, json, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("fold_arms_fit.py")); src, out, NAME = sys.argv[i0 + 1:i0 + 4]; CLEAR = float(os.environ.get("CLEAR", 8)) / 1000; os.makedirs(out, exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices))
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
    elif o.type == 'MESH' and o is not body: o.hide_render = o.hide_render          # hats and glasses stay as they are
rig.hide_render = True; MWi = rig.matrix_world.inverted()
def upd(): bpy.context.view_layer.update()
def aim(name, d):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (rig.matrix_world.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R = (MWi.to_3x3() @ q.to_matrix() @ rig.matrix_world.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def fold(fwd, out_, split, lift=1.0, fy=0.10):
    """fwd: how far the elbows come forward; out_: how far they swing out sideways; split: how far apart the two forearms
    sit (one above the other); lift: 1 = upper arms hang, smaller = elbows raised; fy: how much the forearms angle forward
    around the body instead of lying flat across it."""
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd(); aim("LeftArm", (0.30 + out_, -fwd, -lift)); aim("RightArm", (-0.30 - out_, -fwd, -lift))
    aim("LeftForeArm", (-1, -fy, 0.18 + split)); aim("LeftHand", (-1, -fy + 0.25, 0.18 + split)); aim("RightForeArm", (1, -fy, 0.0 - split)); aim("RightHand", (1, -fy + 0.25, 0.0 - split)); upd()
me = body.data; gn = {g.index: g.name for g in body.vertex_groups}; top = []
for v in me.vertices: g = max(v.groups, key=lambda g: g.weight) if v.groups else None; top.append(gn[g.group] if g else "")
top = np.array(top); TORSO = np.isin(top, ["Hips", "Spine02", "Spine01", "Spine", "neck", "Head", "LeftShoulder", "RightShoulder", "LeftUpLeg", "RightUpLeg"])
SIDE = {"Left": np.isin(top, ["LeftForeArm", "LeftHand"]), "Right": np.isin(top, ["RightForeArm", "RightHand"])}; UP = {"Left": top == "LeftArm", "Right": top == "RightArm"}
polys = [tuple(p.vertices) for p in me.polygons]
def posed():
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m = ev.to_mesh(); P = [ev.matrix_world @ v.co for v in m.vertices]; ev.to_mesh_clear(); return P
def depth(P, pts, keep):
    """Deepest that any of the points pts sits inside the solid made of the faces whose points are all in keep (metres;
    + = inside, - = clear by that much). Inside is decided by casting a ray straight forward (-y) from the point and
    counting the surfaces it passes: an odd count means the point is inside. Depth is the distance to the front surface."""
    fs = [f for f in polys if all(keep[i] for i in f)]; bvh = BVHTree.FromPolygons(P, fs); worst = -1.0; n_in = 0; F = Vector((0, -1, 0))
    for i in np.nonzero(pts)[0]:
        o = P[i].copy(); hits = 0; first = None
        while hits < 12:
            loc, nor, idx, dist = bvh.ray_cast(o, F)
            if loc is None: break
            hits += 1; first = first if first is not None else (loc - P[i]).length; o = loc + F * 1e-4
        if hits % 2 == 1: n_in += 1; worst = max(worst, first)
        else:
            loc, nor, idx, dist = bvh.find_nearest(P[i]); worst = max(worst, -dist) if loc is not None else worst
    return worst, n_in
def measure():
    P = posed(); res = {}
    for s, o in (("Left", "Right"), ("Right", "Left")):
        res[s + " arm in body"] = depth(P, SIDE[s], TORSO | UP[o]); res[s + " arm in other arm"] = depth(P, SIDE[s], SIDE[o])
    return res
def worst_of(res): return max(v[0] for v in res.values())
fold(0.30, 0.12, 0.02); r0 = measure(); print("%s OLD POSE: " % NAME + "; ".join("%s %.0f mm deep (%d points)" % (k, max(v[0], 0) * 1000, v[1]) for k, v in r0.items()))
best = None; closest = None
for split in (0.16, 0.24):
    for lift in (1.0, 0.7, 0.45):
        for fwd in (0.5, 0.8, 1.1, 1.5):
            for out_ in (0.12, 0.32, 0.55):
                for fy in (0.10, 0.35, 0.65, 1.0, 1.4):
                    fold(fwd, out_, split, lift, fy); r = measure(); w = worst_of(r); cost = fy + 0.3 * fwd + 0.5 * out_ + 0.6 * (1 - lift) + split      # lower = looks more like folded arms
                    if closest is None or w < closest[0]: closest = (w, fwd, out_, split, lift, fy)
                    if w <= -CLEAR and (best is None or cost < best[0]): best = (cost, fwd, out_, split, lift, fy, r)
if best is None: print("%s: NO POSE FOUND that clears the body by %.0f mm; closest still %.0f mm deep at %s" % (NAME, CLEAR * 1000, closest[0] * 1000, closest[1:])); sys.exit(1)
cost, fwd, out_, split, lift, fy, r = best; fold(fwd, out_, split, lift, fy)

print("%s NEW POSE (elbows forward %.2f, out %.2f, forearms apart %.2f, lift %.2f, forearms forward %.2f): " % (NAME, fwd, out_, split, lift, fy) + "; ".join("%s: clear by %.0f mm (%d points inside)" % (k, -v[0] * 1000, v[1]) for k, v in r.items()))
E = np.array([e.vertices[:] for e in me.edges]); P0 = np.array([(body.matrix_world @ v.co)[:] for v in me.vertices]); P1 = np.array([p[:] for p in posed()]); rr = np.linalg.norm(P1[E[:, 0]] - P1[E[:, 1]], axis=1) / np.maximum(np.linalg.norm(P0[E[:, 0]] - P0[E[:, 1]], axis=1), 1e-9); print("%s skin edges stretched over 1.5 times: %.1f%%" % (NAME, 100 * (rr > 1.5).mean()))
json.dump({"elbows_forward": fwd, "elbows_out": out_, "forearms_apart": split, "lift": lift, "forearms_forward": fy, "clear_mm": {k: round(-v[0] * 1000, 1) for k, v in r.items()}, "old_pose_deep_mm": {k: round(max(v[0], 0) * 1000, 1) for k, v in r0.items()}}, open(os.path.join(out, NAME + "_fold.json"), "w"), indent=1)
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 1.0
scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.cycles.use_denoising = False; scn.render.resolution_x = 640; scn.render.resolution_y = 640; t = Vector((0, 0, 1.12))
def shots(tag):
    for vn, ang in (("front", 0), ("quarter", 35), ("side", 90)):
        a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.10)) * 3.0; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, "%s_%s_%s.png" % (NAME, tag, vn)); bpy.ops.render.render(write_still=True)
shots("new"); fold(0.30, 0.12, 0.02); shots("old"); print("DONE")
