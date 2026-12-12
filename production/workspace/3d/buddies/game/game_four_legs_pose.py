"""Test whether an upright buddy can stand on four legs. The hips are tipped forward, the thighs turned back so the legs
stay upright, the arms turned down as front legs, and the neck and head lifted so the face looks ahead. The forward tip
is searched (bisection) until the lowest hand point and the lowest foot point are at the same height; the hips are then
moved so both rest on the ground. Reports the tip angle, the slope of the back, and how far the skin is stretched
(edge lengths against the standing model). Saves the posed file and renders it from the side and the front quarter.
Usage: python3 -I game_four_legs_pose.py BUDDY.blend OUT.blend OUT_PREFIX"""
import bpy, sys, math, numpy as np
from mathutils import Matrix, Vector
src, out, pre = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); meshes = [o for o in bpy.data.objects if o.type == 'MESH']
G = lambda *keys: {g.index for g in body.vertex_groups if any(k in g.name for k in keys)}; wsum = lambda S_: np.array([sum(g.weight for g in v.groups if g.group in S_) for v in body.data.vertices])
hands = np.where(wsum(G("Hand")) > 0.6)[0]; feet = np.where(wsum(G("Foot", "Toe")) > 0.6)[0]; dg = bpy.context.evaluated_depsgraph_get()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rw @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
def pose(tip):
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update(); turn("Hips", fx=tip); turn("LeftUpLeg", fx=-tip); turn("RightUpLeg", fx=-tip)
    turn("LeftArm", ry=90); turn("RightArm", ry=-90); turn("neck", fx=-tip * 0.45); turn("Head", fx=-tip * 0.45)
def lows():
    dg.update(); ev = body.evaluated_get(dg); me = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in me.vertices]); ev.to_mesh_clear(); return P
lo, hi = 20.0, 100.0
for _ in range(14):
    mid = (lo + hi) / 2; pose(mid); P = lows(); d = P[hands][:, 2].min() - P[feet][:, 2].min()
    if d > 0: lo = mid
    else: hi = mid
tip = (lo + hi) / 2; pose(tip); P = lows(); c = -min(P[hands][:, 2].min(), P[feet][:, 2].min())
hb = rig.data.bones["Hips"]; rig.pose.bones["Hips"].location = rig.pose.bones["Hips"].location + (rig.matrix_world.to_3x3() @ hb.matrix_local.to_3x3()).inverted() @ Vector((0, 0, c)); bpy.context.view_layer.update(); P = lows()
M = rig.matrix_world; hip = M @ rig.pose.bones["Hips"].head; sh = (M @ rig.pose.bones["LeftArm"].head + M @ rig.pose.bones["RightArm"].head) / 2; slope = math.degrees(math.atan2(sh.z - hip.z, abs(sh.y - hip.y)))
rest = np.array([(body.matrix_world @ v.co)[:] for v in body.data.vertices]); E = np.array([e.vertices[:] for e in body.data.edges]); st = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) / (np.linalg.norm(rest[E[:, 0]] - rest[E[:, 1]], axis=1) + 1e-9)
print("FOUR LEGS %s: tipped %.0f degrees forward | hands lowest %.0f mm, feet lowest %.0f mm from the ground | hips %.2f high, shoulders %.2f high: the back slopes %.0f degrees %s | head top %.2f high | skin edges stretched more than 1.5 times: %d of %d (%.1f%%), more than 2 times: %d; squeezed under half: %d" % (src.split("/")[-1].split("_")[0], tip, P[hands][:, 2].min() * 1000, P[feet][:, 2].min() * 1000, hip.z, sh.z, abs(slope), "up to the shoulders" if slope > 0 else "down to the shoulders", P[:, 2].max(), int((st > 1.5).sum()), len(st), 100 * (st > 1.5).mean(), int((st > 2).sum()), int((st < 0.5).sum())))
for pb in rig.pose.bones: pb.keyframe_insert("rotation_quaternion", frame=1); pb.keyframe_insert("location", frame=1)
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True)
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
    elif o.type == 'ARMATURE': o.hide_render = True
gme = bpy.data.meshes.new('Ground'); gme.from_pydata([(-15, -15, -0.005), (15, -15, -0.005), (15, 15, -0.005), (-15, 15, -0.005)], [], [(0, 1, 2, 3)]); g = bpy.data.objects.new('Ground', gme); scn.collection.objects.link(g); gm = bpy.data.materials.new("G"); gm.use_nodes = True; gm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.42, 0.62, 0.36, 1); g.data.materials.append(gm)
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 55; sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(-30)); sun.data.energy = 3
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.8
scn.render.engine = 'CYCLES'; scn.cycles.samples = 16; scn.cycles.use_denoising = False; scn.render.resolution_x = 760; scn.render.resolution_y = 620; t = Vector((float(P[:, 0].mean()), float(P[:, 1].mean()), float(P[:, 2].max()) / 2))
for nm, ang in (("side", 90), ("quarter", 35), ("back", 150)):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.22)) * 5.0; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = pre + "_" + nm + ".png"; bpy.ops.render.render(write_still=True)
print("DONE")
