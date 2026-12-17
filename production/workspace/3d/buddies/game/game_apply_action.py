"""Put a ready-made action (a GLB from the Higgsfield action service, made from the buddy's own body) onto the approved
buddy file. The service's skeleton has the same bone names and rest directions as the buddy's, so the action is given to
the buddy's own skeleton as it is; the service's copy of the body is thrown away. Tail bones, which the service does not
know, get a small sway. Reports the timing, whether the walk travels or stays on the spot, and how the feet meet the ground.
Usage: python3 -I game_apply_action.py BUDDY.blend ACTION.blend OUT.blend [SWAY_DEGREES]"""
import bpy, sys, math, numpy as np
args = [a for a in sys.argv if a.endswith(".blend")]; src, glb, out = args[-3:]; SW = float(sys.argv[-1]) if sys.argv[-1].replace(".", "").isdigit() else 7.0
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); before = set(bpy.data.objects)
with bpy.data.libraries.load(glb, link=False) as (s_, d_): d_.actions = list(s_.actions)          # ACTION file: a .blend holding only the action (importing the GLB into a full file crashed Blender)
act = d_.actions[0]; slot = act.slots[0]
f0, f1 = int(round(act.frame_range[0])), int(round(act.frame_range[1])); fps = scn.render.fps
ad = rig.animation_data_create(); ad.action = act; ad.action_slot = slot
act.name = "Casual_Walk"; scn.frame_start, scn.frame_end = f0, f1
tails = [b for b in rig.pose.bones if b.name.startswith("Tail")]
for k, b in enumerate(sorted(tails, key=lambda b: b.name)):           # the tail sways gently, each bone a little later than the one before
    b.rotation_mode = 'XYZ'
    for f in range(f0, f1 + 1, 2):
        ph = 2 * math.pi * (f - f0) / (f1 - f0) * 2 - k * 0.6; b.rotation_euler = (0, 0, math.radians(SW) * math.sin(ph)); b.keyframe_insert("rotation_euler", frame=f)
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); dg = bpy.context.evaluated_depsgraph_get(); rows = []
for f in range(f0, f1 + 1):
    scn.frame_set(f); dg.update(); M = rig.matrix_world; h = M @ rig.pose.bones["Hips"].head; lf = M @ rig.pose.bones["LeftToeBase"].head; rf = M @ rig.pose.bones["RightToeBase"].head
    ev = body.evaluated_get(dg); me = ev.to_mesh(); zmin = min((ev.matrix_world @ v.co).z for v in me.vertices); ev.to_mesh_clear(); rows.append((f, h.x, h.y, h.z, lf.y, lf.z, rf.y, rf.z, zmin))
R = np.array(rows); steps = int(((np.diff(np.sign(R[:, 4] - R[:, 6])) != 0).sum() + 1) // 1)
print("ACTION Casual_Walk: frames %d to %d at %d per second = %.2f s | hips travel: %.3f forward, %.3f sideways, bob %.3f up and down | lowest point of her body over the walk: %.3f to %.3f (the ground is 0) | feet cross %d times" % (f0, f1, fps, (f1 - f0) / fps, abs(R[-1, 2] - R[0, 2]), abs(R[-1, 1] - R[0, 1]), R[:, 3].max() - R[:, 3].min(), R[:, 8].min(), R[:, 8].max(), steps - 1))
print("LOOP: hips at the first and last frame differ by %.1f mm sideways and %.1f mm in height" % (abs(R[-1, 1] - R[0, 1]) * 1000, abs(R[-1, 3] - R[0, 3]) * 1000))
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
