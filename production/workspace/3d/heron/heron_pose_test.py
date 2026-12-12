"""Pose the heron with its skeleton, measure the body skin stretch, and render each pose.
Usage: python3 -I heron_pose_test.py IN_faced.blend OUTDIR"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector, Matrix
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("heron_pose_test.py")); src, out = sys.argv[i0 + 1:i0 + 3]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(out, exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = bpy.data.objects["Heron_Body"]; wings = bpy.data.objects["Heron_Wings"]; rig.hide_render = True; MW = rig.matrix_world; MWi = MW.inverted()
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
def upd(): bpy.context.view_layer.update()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def show(w): wings.hide_render = not w; wings.hide_viewport = not w
def flap(up):          # degrees: + lifts the wing tips, - lowers them
    for n, s in (("Left", 1), ("Right", -1)): turn(n + "Wing1", ry=-s * up); turn(n + "Wing2", ry=-s * up * 0.6)
def stand(): show(False)
def look_down(): show(False); [turn("Neck%d" % i, fx=a) for i, a in ((2, 18), (3, 18), (4, 16))]; turn("Head", fx=22)                      # hunting look into the water
def neck_tall(): show(False); [turn("Neck%d" % i, fx=a) for i, a in ((1, 12), (2, 22), (3, -6), (4, -18), (5, -8))]; turn("Jaw", fx=16)      # neck stretched up, calling
def head_turn(): show(False); turn("Neck4", tz=20); turn("Neck5", tz=20); turn("Head", tz=25)
def step(): show(False); turn("LeftUpLeg", fx=-38); turn("LeftLeg", fx=62); turn("LeftFoot", fx=-20); turn("RightUpLeg", fx=14)
def wings_up(): show(True); flap(32)
def wings_down(): show(True); flap(-28)
def glide(): show(True); flap(6); turn("Hips", fx=58); [turn("Neck%d" % i, fx=a) for i, a in ((1, -20), (2, -22), (3, -14))]; turn("Head", fx=-6); [turn(n + "UpLeg", fx=62) for n in ("Left", "Right")]; [turn(n + "Leg", fx=-34) for n in ("Left", "Right")]   # flying: body level, legs trailing
POSES = {"stand": stand, "look_down": look_down, "neck_tall_calling": neck_tall, "head_turn": head_turn, "step": step, "wings_up": wings_up, "wings_down": wings_down, "glide": glide}
me = body.data; E = np.array([e.vertices[:] for e in me.edges]); P0 = np.array([(body.matrix_world @ v.co)[:] for v in me.vertices]); L0 = np.linalg.norm(P0[E[:, 0]] - P0[E[:, 1]], axis=1)
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.4; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0)); gm = bpy.data.materials.new("G"); gm.use_nodes = True; gm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.74, 0.8, 0.74, 1); bpy.context.object.data.materials.append(gm); ground = bpy.context.object
scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 760; scn.render.resolution_y = 700
def shot(name, ang, t, dist, el=0.12):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), el)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name + ".png"); bpy.ops.render.render(write_still=True)
for nm, fn in POSES.items():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd(); fn(); upd(); dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m_ = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in m_.vertices]); ev.to_mesh_clear(); r = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) / L0
    print("POSE %-18s: body skin edges stretched over 1.5 times: %.1f%% | squashed under 0.5: %.1f%%" % (nm, 100 * (r > 1.5).mean(), 100 * (r < 0.5).mean()))
    wide = nm in ("wings_up", "wings_down", "glide"); ground.location = (0, 0, -3 if nm == "glide" else 0); shot(nm, 38, Vector((0, -0.05, 1.0)), 11.5 if wide else 8.2, 0.25 if wide else 0.12)
print("DONE")
