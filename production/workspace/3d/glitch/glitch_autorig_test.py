"""Test GLITCH with the AUTOMATIC human skeleton (24 standard bones): pose the arms, turn the head bone, step the leg
bones, and play the ready-made walk action, measuring skin stretch each time and rendering it.
Usage: python3 -I glitch_autorig_test.py IN.blend WALK_ACTION.blend OUTDIR"""
import bpy, sys, math, os, numpy as np
from mathutils import Vector, Matrix
src, actf, out = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(out, exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear(); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices))
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; MW = rig.matrix_world; MWi = MW.inverted()
def upd(): bpy.context.view_layer.update()
def aim(name, d):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (MW.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R = (MWi.to_3x3() @ q.to_matrix() @ MW.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def wave(): aim("RightArm", (-0.8, -0.1, 0.5)); aim("RightForeArm", (-0.25, -0.1, 1)); aim("RightHand", (-0.1, 0, 1))
def both_up(): [(aim(n + "Arm", (s * 0.7, -0.1, 0.7)), aim(n + "ForeArm", (s * 0.35, -0.1, 1)), aim(n + "Hand", (s * 0.2, 0, 1))) for n, s in (("Left", 1), ("Right", -1))]
def reach(): [(aim(n + "Arm", (s * 0.25, -1, -0.15)), aim(n + "ForeArm", (s * 0.05, -1, 0.1)), aim(n + "Hand", (0, -1, 0.1))) for n, s in (("Left", 1), ("Right", -1))]
def head_turn(): turn("Head", tz=35)
def step(): turn("LeftUpLeg", fx=-30); turn("RightUpLeg", fx=30)
def spin():
    for n in ("LeftWheel", "RightWheel"):
        pb = rig.pose.bones[n]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, math.radians(float(os.environ.get("SPIN", 60))), 0)
    upd()
POSES = {"rest": lambda: None, "wave": wave, "both_up": both_up, "reach": reach, "head_turn": head_turn, "leg_step": step, **({"wheel_spin": spin} if "LeftWheel" in rig.pose.bones else {})}
me0 = body.data; E = np.array([e.vertices[:] for e in me0.edges]); P0 = np.array([(body.matrix_world @ v.co)[:] for v in me0.vertices]); L0 = np.linalg.norm(P0[E[:, 0]] - P0[E[:, 1]], axis=1); gi = {g.index: g.name for g in body.vertex_groups}
share = {}
for v in me0.vertices:
    for g in v.groups: share[gi[g.group]] = share.get(gi[g.group], 0) + g.weight
tot = sum(share.values()); print("SKIN: share of the body following each bone:", ", ".join("%s %.0f%%" % (k, 100 * v / tot) for k, v in sorted(share.items(), key=lambda x: -x[1])[:9]))
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 480; scn.render.resolution_y = 560; scn.render.resolution_percentage = int(os.environ.get("PCT", 100)); t = Vector((0, 0, 0.85))
def measure(tag):
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m_ = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in m_.vertices]); ev.to_mesh_clear(); r = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) / np.maximum(L0, 1e-9)
    print("%-16s: skin edges stretched over 1.5 times: %.1f%% | squashed under 0.5: %.1f%% | lowest point %.0f mm, highest %.0f mm" % (tag, 100 * (r > 1.5).mean(), 100 * (r < 0.5).mean(), P[:, 2].min() * 1000, P[:, 2].max() * 1000))
def shot(name, ang):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.1)) * 5.6; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name + ".png"); bpy.ops.render.render(write_still=True)
for nm, fn in POSES.items():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd(); fn(); upd(); measure("POSE " + nm); shot(nm + "_q", 30); shot(nm + "_s", 90)
for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
if os.environ.get("POSES_ONLY"): print("DONE"); sys.exit()
with bpy.data.libraries.load(actf) as (df, dt): dt.actions = list(df.actions)
act = dt.actions[0]; rig.animation_data_create(); rig.animation_data.action = act
try: rig.animation_data.action_slot = act.slots[0]
except Exception as ex: print("slot", ex)
f0, f1 = [int(v) for v in act.frame_range]; print("WALK action %s frames %d..%d" % (act.name, f0, f1))
for k in range(4):
    f = f0 + round(k * (f1 - f0) / 4); scn.frame_set(f); upd(); measure("WALK frame %d" % f); shot("walk_q_%d" % k, 30); shot("walk_s_%d" % k, 90)
print("DONE")
