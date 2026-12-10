"""Pose GLITCH's skeleton in a few test poses, measure how much the skin stretches and whether a turned wheel stays
where it was, and render each pose. Usage: python3 -I glitch_pose_test.py IN.blend OUTDIR"""
import bpy, sys, math, os, numpy as np
from mathutils import Vector, Matrix
src, out = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(out, exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = next(o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()); rig.hide_render = True; MWi = rig.matrix_world.inverted()
def upd(): bpy.context.view_layer.update()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ rig.matrix_world.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def aim(name, d):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (rig.matrix_world.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R = (MWi.to_3x3() @ q.to_matrix() @ rig.matrix_world.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def wave(): aim("UpperArm.R", (-0.8, -0.1, 0.5)); aim("ForeArm.R", (-0.25, -0.1, 1)); aim("Claw.R", (-0.1, 0, 1))
def both_up(): [(aim("UpperArm." + n, (s * 0.7, -0.1, 0.7)), aim("ForeArm." + n, (s * 0.35, -0.1, 1)), aim("Claw." + n, (s * 0.2, 0, 1))) for n, s in (("L", 1), ("R", -1))]
def reach(): [(aim("UpperArm." + n, (s * 0.25, -1, -0.15)), aim("ForeArm." + n, (s * 0.05, -1, 0.1)), aim("Claw." + n, (0, -1, 0.1))) for n, s in (("L", 1), ("R", -1))]
def roll(): turn("Wheel.L", fx=70); turn("Wheel.R", fx=70); turn("Body", fx=-8); turn("Antenna", fx=18)
def droop(): turn("Body", fx=10); turn("Antenna", fx=-25, ry=15); aim("UpperArm.L", (0.15, -0.2, -1)); aim("UpperArm.R", (-0.15, -0.2, -1))
POSES = {"rest": lambda: None, "wave": wave, "both_up": both_up, "reach": reach, "roll": roll, "droop": droop}
me0 = body.data; E = np.array([e.vertices[:] for e in me0.edges]); P0 = np.array([v.co[:] for v in me0.vertices]); L0 = np.linalg.norm(P0[E[:, 0]] - P0[E[:, 1]], axis=1); gi = {g.index: g.name for g in body.vertex_groups}
wl = np.array([any(gi[g.group] == "Wheel.L" and g.weight > 0.5 for g in v.groups) for v in me0.vertices])
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 640; scn.render.resolution_y = 700; t = Vector((0, 0, 0.95))
for nm, fn in POSES.items():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd(); fn(); upd(); dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m_ = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in m_.vertices]); ev.to_mesh_clear()
    r = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) / np.maximum(L0, 1e-9); ex = ""
    if nm == "roll":
        c0 = P0[wl].mean(0); c1 = P[wl].mean(0); r0 = np.linalg.norm(P0[wl][:, 1:] - c0[1:], axis=1).max(); r1 = np.linalg.norm(P[wl][:, 1:] - c1[1:], axis=1).max(); ex = " | turned wheel: centre moved %.1f mm, radius %.3f -> %.3f, lowest point %.1f mm" % (np.linalg.norm(c1 - c0) * 1000, r0, r1, P[wl][:, 2].min() * 1000)
    print("POSE %-8s: skin edges stretched over 1.5 times: %.1f%% | squashed under 0.5: %.1f%% | lowest point %.0f mm%s" % (nm, 100 * (r > 1.5).mean(), 100 * (r < 0.5).mean(), P[:, 2].min() * 1000, ex))
    for vn, ang in (("q", 30), ("s", 90)):
        a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.1)) * 6.2; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, "%s_%s.png" % (nm, vn)); bpy.ops.render.render(write_still=True)
print("DONE")
