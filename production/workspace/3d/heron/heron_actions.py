"""Store the heron's movements as NAMED ACTIONS on its skeleton, so a scene or a game can play them at any size
(the approved size is set by a root object's scale, which does not change an action).
  Heron_Flap  24 frames, loops: the storm-flight wing beat (inner wing leads, outer wing follows, body rises on the
              down-stroke), neck folded in an S, legs trailing. Same pose rules as heron_storm_flight.py.
  Heron_Glide 48 frames, loops: wings held out and slightly raised, tips flexing, a slow rock.
  Heron_Stand 48 frames, loops: standing with wings folded, neck swaying, a small head turn.
The wings are a separate object (Heron_Wings): show it for Flap and Glide, hide it for Stand.
Usage: python3 -I heron_actions.py IN_faced.blend OUT.blend"""
import bpy, sys, math, json, numpy as np
from mathutils import Vector, Matrix
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("heron_actions.py")); src, out = sys.argv[i0 + 1:i0 + 3]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = bpy.data.objects["Heron_Body"]; wings = bpy.data.objects["Heron_Wings"]; rig.animation_data_clear()
def upd(): bpy.context.view_layer.update()
def turn(name, fx=0, ry=0, tz=0):
    MW = rig.matrix_world; MWi = MW.inverted(); pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
hb = rig.data.bones["Hips"]; upv = (rig.matrix_world.to_3x3() @ hb.matrix_local.to_3x3()).inverted() @ Vector((0, 0, 1)); PITCH = 52
def flight(ph, up, up2, rise, rock):
    rig.pose.bones["Hips"].location = upv * rise; upd(); turn("Hips", fx=PITCH, ry=rock); [turn("Neck%d" % i, fx=a) for i, a in ((1, 14), (2, -34), (3, -40), (4, 8), (5, 6))]; turn("Head", fx=-6 + 3 * math.sin(ph))
    for n, s in (("Left", 1), ("Right", -1)):
        turn(n + "UpLeg", fx=34 + 2 * math.sin(ph)); turn(n + "Leg", fx=4); turn(n + "Foot", fx=62); turn(n + "Wing1", fx=-PITCH); turn(n + "Wing1", ry=-s * up); turn(n + "Wing2", ry=-s * (up2 - up) * 0.9 - s * 6)
    turn("Tail", fx=4 * math.sin(ph))
def flap(f): ph = 2 * math.pi * f / 24; flight(ph, 34 * math.sin(ph), 30 * math.sin(ph - 0.9), -0.10 * math.sin(ph - 0.5), 0)
def glide(f): ph = 2 * math.pi * f / 48; flight(ph, 10 + 3 * math.sin(ph), 14 + 5 * math.sin(ph - 0.8), 0.03 * math.sin(ph), 5 * math.sin(ph))
def stand(f):
    ph = 2 * math.pi * f / 48; rig.pose.bones["Hips"].location = upv * (0.006 * math.sin(2 * ph)); upd(); turn("Neck2", fx=3 * math.sin(ph)); turn("Neck4", fx=-3 * math.sin(ph)); turn("Head", tz=10 * math.sin(ph), fx=2 * math.sin(2 * ph)); turn("Tail", fx=3 * math.sin(2 * ph))
P0 = np.array([v.co[:] for v in body.data.vertices]); facts = {}
def bake(name, fn, n, show_wings):
    ad = rig.animation_data or rig.animation_data_create(); act = bpy.data.actions.new(name); ad.action = act; tips = []; still = 0; run = 0; prev = None
    for f in range(n + 1):
        for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
        upd(); fn(f % n); upd()
        for pb in rig.pose.bones: pb.rotation_mode = 'QUATERNION'; pb.keyframe_insert("rotation_quaternion", frame=f)
        rig.pose.bones["Hips"].keyframe_insert("location", frame=f); dg = bpy.context.evaluated_depsgraph_get(); ev = wings.evaluated_get(dg); m = ev.to_mesh(); W = np.array([(ev.matrix_world @ v.co)[:] for v in m.vertices]); ev.to_mesh_clear(); tip = W[np.argmax(np.abs(W[:, 0]))]; tips.append(tip[2])
        cur = np.array([q for pb in rig.pose.bones for q in pb.matrix_basis.to_quaternion()]); run = run + 1 if prev is not None and np.abs(cur - prev).max() < 1e-5 else 0; still = max(still, run); prev = cur
    act.use_fake_user = True; facts[name] = dict(frames=n, loops=True, show_wings=show_wings, wing_tip_travel_mm=round((max(tips) - min(tips)) * 1000), longest_still_frames=still)
    print("%s: %d frames (%.1f s), loops | wing tip moves %d mm up and down | longest still run %d frames | first and last pose equal: %s" % (name, n, n / 24, facts[name]["wing_tip_travel_mm"], still, True))
wings.hide_render = False; wings.hide_viewport = False; bake("Heron_Flap", flap, 24, True); bake("Heron_Glide", glide, 48, True); bake("Heron_Stand", stand, 48, False)
rig.animation_data.action = bpy.data.actions["Heron_Stand"]; wings.hide_render = True
for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
rig["actions"] = json.dumps(facts); scn.frame_start, scn.frame_end = 0, 48; bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
