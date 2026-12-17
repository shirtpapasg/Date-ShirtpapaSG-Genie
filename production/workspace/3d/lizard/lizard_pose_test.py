"""Pose the monitor lizard with its skeleton, measure the body skin stretch, and render each pose.
The tongue rests inside the head; the Tongue bone slides it out (location Y = body["tongue_out"]).
Usage: python3 -I lizard_pose_test.py IN_faced.blend OUTDIR"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector, Matrix
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("lizard_pose_test.py")); src, out = sys.argv[i0 + 1:i0 + 3]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(out, exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = bpy.data.objects["Lizard_Body"]; rig.hide_render = True; MW = rig.matrix_world; MWi = MW.inverted(); K = body.get("size", 1.0); TO = body.get("tongue_out", 0.22)
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
def upd(): bpy.context.view_layer.update()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def tongue(f): rig.pose.bones["Tongue"].location = (0, TO * f, 0); upd()
def rest(): pass
def flick(): tongue(1.0)
def head_up(): turn("Neck", fx=-22); turn("Head", fx=-10); tongue(0.6)
def tail_swish(): [turn("Tail%d" % i, tz=a) for i, a in ((1, 10), (2, 16), (3, 18), (4, 16), (5, 12), (6, 8))]; turn("Spine1", tz=-5); turn("Neck", tz=8)
def step(): turn("LeftArm", tz=28); turn("RightUpLeg", tz=-26); turn("RightArm", tz=18); turn("LeftUpLeg", tz=-16); turn("Spine1", tz=6); turn("Spine2", tz=-6); [turn("Tail%d" % i, tz=-7) for i in range(1, 5)]      # diagonal legs move together, the body bends from side to side
def bask_cold(): turn("Neck", fx=10); turn("Head", fx=6); [turn(n + b, ry=s * 14) for n, s in (("Left", 1), ("Right", -1)) for b in ("Arm", "UpLeg")]; rig.location = (0, 0, -0.035 * K)       # flat on the ground, cold and still
POSES = {"rest_tongue_in": rest, "tongue_flick": flick, "head_up": head_up, "tail_swish": tail_swish, "walk_step": step, "flat_and_cold": bask_cold}
me = body.data; E = np.array([e.vertices[:] for e in me.edges]); P0 = np.array([(body.matrix_world @ v.co)[:] for v in me.vertices]); L0 = np.linalg.norm(P0[E[:, 0]] - P0[E[:, 1]], axis=1)
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.0; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.8
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0)); gm = bpy.data.materials.new("G"); gm.use_nodes = True; gm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.45, 0.55, 0.42, 1); bpy.context.object.data.materials.append(gm)
scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 900; scn.render.resolution_y = 560
def shot(name, ang, t, dist, el):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), el)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name + ".png"); bpy.ops.render.render(write_still=True)
for nm, fn in POSES.items():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    rig.location = (0, 0, 0); upd(); fn(); upd(); dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m_ = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in m_.vertices]); ev.to_mesh_clear(); r = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) / L0
    print("POSE %-15s: body skin edges stretched over 1.5 times: %.1f%% | squashed under 0.5: %.1f%% | lowest point %.0f mm" % (nm, 100 * (r > 1.5).mean(), 100 * (r < 0.5).mean(), P[:, 2].min() * 1000))
    if nm in ("rest_tongue_in", "tongue_flick"): shot(nm, 48, Vector((0, -0.98, 0.42)) * K, 3.4 * K, 0.14)
    else: shot(nm, 40 if nm != "tail_swish" else 20, Vector((0, 0.3, 0.2)) * K, 6.4 * K, 0.5 if nm in ("tail_swish", "walk_step") else 0.3)
print("DONE")
