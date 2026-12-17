"""Pose Uncle Lim's skeleton in his listed movements, measure how much the skin stretches in each, and render each one.
A bone is aimed by turning it about its own head until it points along a given direction (front is -y, his left is +x,
up is +z). Usage: python3 -I lim_pose_test.py IN.blend OUTDIR [pose,pose,...]"""
import bpy, sys, math, os, numpy as np
from mathutils import Vector, Matrix
a_ = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[-2:]; src, out = a_[0], a_[1]; only = a_[2].split(",") if len(a_) > 2 else None
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices))
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; MWi = rig.matrix_world.inverted()
def upd(): bpy.context.view_layer.update()
def aim(name, d):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (rig.matrix_world.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R = (MWi.to_3x3() @ q.to_matrix() @ rig.matrix_world.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ rig.matrix_world.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def arms_down(k=1.0):
    aim("LeftArm", (0.22, 0, -1)); aim("LeftForeArm", (0.16, -0.08, -1)); aim("LeftHand", (0.1, -0.05, -1)); aim("RightArm", (-0.22, 0, -1)); aim("RightForeArm", (-0.16, -0.08, -1)); aim("RightHand", (-0.1, -0.05, -1))
def stand(): arms_down()
def raise_hand():
    arms_down(); aim("RightArm", (-0.75, -0.1, 0.65)); aim("RightForeArm", (-0.12, -0.05, 1)); aim("RightHand", (-0.05, 0, 1)); turn("Head", tz=0)
def fold_arms():
    aim("LeftArm", (0.42, -0.30, -1)); aim("LeftForeArm", (-1, -0.42, 0.22)); aim("LeftHand", (-1, -0.1, 0.25)); aim("RightArm", (-0.42, -0.30, -1)); aim("RightForeArm", (1, -0.55, 0.02)); aim("RightHand", (1, -0.2, 0.1))
def turn_head(): arms_down(); turn("neck", tz=20); turn("Head", tz=35)
def run_pose():
    turn("Hips", fx=-12); aim("LeftUpLeg", (0.05, -0.75, -0.8)); aim("LeftLeg", (0.03, 0.25, -1)); aim("RightUpLeg", (-0.05, 0.45, -1)); aim("RightLeg", (-0.03, 1, -0.25)); aim("RightFoot", (0, 0.6, -1))
    aim("RightArm", (-0.25, -0.55, -0.85)); aim("RightForeArm", (-0.05, -0.75, 0.65)); aim("LeftArm", (0.25, 0.6, -0.8)); aim("LeftForeArm", (0.12, -0.35, -1)); turn("neck", fx=8)
    upd(); dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); me = ev.to_mesh(); zmin = min((ev.matrix_world @ v.co).z for v in me.vertices); ev.to_mesh_clear()
    hb = rig.pose.bones["Hips"]; hb.location = hb.location + (rig.matrix_world.to_3x3() @ rig.data.bones["Hips"].matrix_local.to_3x3()).inverted() @ Vector((0, 0, -zmin)); upd()
def sit_ride():          # seated riding posture, for the bicycle later
    turn("Hips", fx=-14); aim("LeftUpLeg", (0.12, -1, -0.45)); aim("LeftLeg", (0.02, 0.1, -1)); aim("RightUpLeg", (-0.12, -0.55, -1)); aim("RightLeg", (-0.02, 0.35, -1))
    aim("LeftArm", (0.3, -0.8, -0.75)); aim("LeftForeArm", (0.0, -1, -0.25)); aim("RightArm", (-0.3, -0.8, -0.75)); aim("RightForeArm", (0.0, -1, -0.25)); turn("neck", fx=10)
POSES = {"tpose": lambda: None, "stand": stand, "raise_hand": raise_hand, "fold_arms": fold_arms, "turn_head": turn_head, "run_pose": run_pose, "sit_ride": sit_ride}
me0 = body.data; E = np.array([e.vertices[:] for e in me0.edges]); P0 = np.array([(body.matrix_world @ v.co)[:] for v in me0.vertices]); L0 = np.linalg.norm(P0[E[:, 0]] - P0[E[:, 1]], axis=1)
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 1.0
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.render.resolution_x = 640; scn.render.resolution_y = 800; t = Vector((0, 0, 0.88))
for nm, fn in POSES.items():
    if only and nm not in only: continue
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd(); fn(); upd(); dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); me = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in me.vertices]); ev.to_mesh_clear()
    r = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) / np.maximum(L0, 1e-9)
    print("POSE %-10s: skin edges stretched over 1.5 times: %.1f%% | squashed under 0.5: %.1f%% | worst stretch %.1f times | lowest point %.0f mm, top %.0f mm" % (nm, 100 * (r > 1.5).mean(), 100 * (r < 0.5).mean(), np.percentile(r, 99.9), P[:, 2].min() * 1000, P[:, 2].max() * 1000))
    for vn, ang in (("q", 30), ("s", 90), ("b", 180)) if nm != "tpose" else (("q", 0), ("s", 90), ("b", 180)):
        a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.08)) * (5.6 if nm == "tpose" else 4.6); cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler()
        scn.render.filepath = os.path.join(out, "%s_%s.png" % (nm, vn)); bpy.ops.render.render(write_still=True)
print("DONE")
