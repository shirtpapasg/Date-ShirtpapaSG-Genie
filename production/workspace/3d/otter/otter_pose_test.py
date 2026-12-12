"""Pose the otter pup with its skeleton, measure the skin stretch in each pose, and render it.
Usage: python3 -I otter_pose_test.py IN.blend OUTDIR"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector, Matrix
src, out = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(out, exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = next(o for o in bpy.data.objects if o.name.endswith("_Body")); rig.hide_render = True; MW = rig.matrix_world; MWi = MW.inverted()
def upd(): bpy.context.view_layer.update()
def aim(name, d):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (MW.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R = (MWi.to_3x3() @ q.to_matrix() @ MW.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def wave(): aim("RightArm", (-0.7, -0.1, 0.7)); aim("RightForeArm", (-0.2, -0.1, 1)); aim("RightHand", (-0.1, 0, 1)); aim("LeftArm", (0.35, -0.1, -1)); aim("LeftForeArm", (0.2, -0.15, -1)); turn("Head", ry=-8)
def reach(): [(aim(n + "Arm", (s * 0.45, -0.5, 0.8)), aim(n + "ForeArm", (s * 0.2, -0.5, 1)), aim(n + "Hand", (s * 0.1, -0.5, 1))) for n, s in (("Left", 1), ("Right", -1))]; turn("Head", fx=-12)
def arms_down(): [(aim(n + "Arm", (s * 0.3, -0.1, -1)), aim(n + "ForeArm", (s * 0.15, -0.2, -1)), aim(n + "Hand", (s * 0.1, -0.3, -1))) for n, s in (("Left", 1), ("Right", -1))]
def head_turn(): arms_down(); turn("neck", tz=18); turn("Head", tz=22, ry=10)
def tail_wag(): arms_down(); [turn("Tail%d" % i, tz=16) for i in range(1, 6)]
def step(): arms_down(); turn("LeftUpLeg", fx=-35); turn("LeftLeg", fx=30); turn("RightUpLeg", fx=20); aim("LeftArm", (0.3, 0.3, -1)); aim("RightArm", (-0.3, -0.4, -1))
def curl(): [(aim(n + "Arm", (s * 0.2, -0.8, -0.3)), aim(n + "ForeArm", (-s * 0.5, -0.8, 0.2)), aim(n + "Hand", (-s * 0.8, -0.4, 0.2))) for n, s in (("Left", 1), ("Right", -1))]; turn("Spine01", fx=14); turn("Head", fx=14); [turn("Tail%d" % i, tz=-14, fx=4) for i in range(1, 6)]
POSES = {"rest": lambda: None, "wave": wave, "reach_up": reach, "head_turn": head_turn, "tail_wag": tail_wag, "step": step, "hug_and_curl": curl}
me = body.data; E = np.array([e.vertices[:] for e in me.edges]); P0 = np.array([(body.matrix_world @ v.co)[:] for v in me.vertices]); L0 = np.linalg.norm(P0[E[:, 0]] - P0[E[:, 1]], axis=1)
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 70
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.4; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, 0)); gm = bpy.data.materials.new("G"); gm.use_nodes = True; gm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.74, 0.8, 0.74, 1); bpy.context.object.data.materials.append(gm)
scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 640; scn.render.resolution_y = 700; t = Vector((0, 0.1, 0.5))
def shot(name, ang):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.12)) * 4.4; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name + ".png"); bpy.ops.render.render(write_still=True)
for nm, fn in POSES.items():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd(); fn(); upd(); dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m_ = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in m_.vertices]); ev.to_mesh_clear(); r = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) / L0
    print("POSE %-13s: skin edges stretched over 1.5 times: %.1f%% | squashed under 0.5: %.1f%% | lowest point %.0f mm" % (nm, 100 * (r > 1.5).mean(), 100 * (r < 0.5).mean(), P[:, 2].min() * 1000)); shot(nm, 28 if nm != "tail_wag" else 150)
print("DONE")
