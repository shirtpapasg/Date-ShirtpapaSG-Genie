"""Give a buddy the shared walk with a posture of its own. The walk action (same 24 bones on every buddy) is copied, then
reshaped by a small recipe (JSON):
  "speed": 1.3            the whole walk plays this much faster (shorter steps in time)
  "swing": {"LeftArm": 0.4, ...}   how big a bone's own movement is, as a share of the original (about its average pose)
  "lean":  {"Spine": [12, 0, 0], ...}   a constant extra turn of a bone, in degrees about her own axes:
           first number tips forward (+) or back (-), second rolls to her left (+), third turns to her left (+)
  "bob": 1.8              the hips' up-and-down movement, as a share of the original
  "feet_out": 12          the feet point this many degrees outward on average (each whole leg is turned at the hip)
  "tail_sway": 5          degrees of sway for Tail1..Tail4 if the buddy has them
The lean is applied to the bone as it stands in each picture of the walk (so it follows a swinging arm), parents first.
Reports timing, travel, bob and how the lowest point of the body meets the ground.
Usage: python3 -I game_walk_posture.py BUDDY.blend ACTION.blend RECIPE.json OUT.blend"""
import bpy, sys, json, math, numpy as np
from mathutils import Quaternion, Matrix, Vector
from bpy_extras import anim_utils
src, actf, rec, out = sys.argv[-4:]; RC = json.load(open(rec))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
with bpy.data.libraries.load(actf, link=False) as (s_, d_): d_.actions = list(s_.actions)
act = d_.actions[0]; act.name = RC.get("name", "Walk"); slot = act.slots[0]; ad = rig.animation_data_create(); ad.action = act; ad.action_slot = slot
cb = anim_utils.action_get_channelbag_for_slot(act, slot); f0, f1 = int(round(act.frame_range[0])), int(round(act.frame_range[1])); sp = float(RC.get("speed", 1.0))
for fc in cb.fcurves:                                                 # speed: every key moves towards the start
    for k in fc.keyframe_points: k.co.x = f0 + (k.co.x - f0) / sp; k.handle_left.x = f0 + (k.handle_left.x - f0) / sp; k.handle_right.x = f0 + (k.handle_right.x - f0) / sp
    fc.update()
f1 = f0 + int(round((f1 - f0) / sp)); scn.frame_start, scn.frame_end = f0, f1
if RC.get("bob"):                                                     # bob: the hips' own up-and-down (and side) movement grows or shrinks about its average
    for i in range(3):
        fc = next((f_ for f_ in cb.fcurves if f_.data_path == 'pose.bones["Hips"].location' and f_.array_index == i), None)
        if fc is None: continue
        m = float(np.mean([k.co.y for k in fc.keyframe_points]))
        for k in fc.keyframe_points: k.co.y = m + (k.co.y - m) * RC["bob"]; k.handle_left.y = m + (k.handle_left.y - m) * RC["bob"]; k.handle_right.y = m + (k.handle_right.y - m) * RC["bob"]
        fc.update()
def qcurves(bone): return [next((fc for fc in cb.fcurves if fc.data_path == 'pose.bones["%s"].rotation_quaternion' % bone and fc.array_index == i), None) for i in range(4)]
for bone, k in RC.get("swing", {}).items():                           # swing: shrink or grow the bone's own movement about its average pose
    cs = qcurves(bone)
    if None in cs: print("no rotation curves for", bone); continue
    n = min(len(c.keyframe_points) for c in cs); qs = [Quaternion([c.keyframe_points[i].co.y for c in cs]) for i in range(n)]
    for q in qs:
        if q.dot(qs[0]) < 0: q.negate()
    qm = Quaternion(np.mean([list(q) for q in qs], axis=0)); qm.normalize()
    for i, q in enumerate(qs):
        d = qm.inverted() @ q; ax, an = d.to_axis_angle(); qn = qm @ Quaternion(ax, an * k)
        for c, v in zip(cs, qn): kp = c.keyframe_points[i]; dv = v - kp.co.y; kp.co.y = v; kp.handle_left.y += dv; kp.handle_right.y += dv
    for c in cs: c.update()
def apply_lean(lean):
    order = [b.name for b in rig.data.bones if b.name in lean]      # armature order is parents first
    if not order: return
    basis = {}
    for f in range(f0, f1 + 1):
        scn.frame_set(f); basis[f] = {n: rig.pose.bones[n].matrix_basis.copy() for n in order}
    for n in order:
        for c in qcurves(n):
            if c is not None: cb.fcurves.remove(c)
    for f in range(f0, f1 + 1):
        scn.frame_set(f)
        for n in order: rig.pose.bones[n].rotation_mode = 'QUATERNION'; rig.pose.bones[n].matrix_basis = basis[f][n]
        bpy.context.view_layer.update()
        for n in order:
            pb = rig.pose.bones[n]; fx, ry, tz = [math.radians(v) for v in lean[n]]; Rw = (Matrix.Rotation(tz, 4, 'Z') @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(fx, 4, 'X'))
            M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rw @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
            pb.keyframe_insert("rotation_quaternion", frame=f)
apply_lean(RC.get("lean", {}))
def foot_out(side, sg):          # how far the foot points outward, seen from above, averaged over the walk (0 = straight ahead)
    v = []
    for f in range(f0, f1 + 1):
        scn.frame_set(f); d = rig.matrix_world @ rig.pose.bones[side + "ToeBase"].head - rig.matrix_world @ rig.pose.bones[side + "Foot"].head
        if math.hypot(d.x, d.y) > 0.3 * d.length: v.append(sg * math.atan2(d.x, -d.y))          # skip moments when the foot points nearly straight down
    return math.degrees(math.atan2(np.mean(np.sin(v)), np.mean(np.cos(v))))
if "feet_out" in RC:                                                  # feet: turn each whole leg about the upright axis at the hip until the foot points feet_out degrees outward on average
    tgt = float(RC["feet_out"]); b0 = {s_: foot_out(s_, g_) for s_, g_ in (("Left", 1), ("Right", -1))}
    for _ in range(2):
        cur = {s_: foot_out(s_, g_) for s_, g_ in (("Left", 1), ("Right", -1))}; apply_lean({"LeftUpLeg": [0, 0, -(cur["Left"] - tgt)], "RightUpLeg": [0, 0, (cur["Right"] - tgt)]})          # the armature turns the other way to the view from above, so inward is minus on her left
    b1 = {s_: foot_out(s_, g_) for s_, g_ in (("Left", 1), ("Right", -1))}
    print("FEET: pointed %.0f (left) and %.0f (right) degrees outward on average; now %.0f and %.0f (target %.0f)" % (b0["Left"], b0["Right"], b1["Left"], b1["Right"], tgt))
tails = sorted([b for b in rig.pose.bones if b.name.startswith("Tail")], key=lambda b: b.name); SW = float(RC.get("tail_sway", 0))
for k, b in enumerate(tails):
    b.rotation_mode = 'XYZ'
    for f in range(f0, f1 + 1, 2):
        ph = 2 * math.pi * (f - f0) / (f1 - f0) * round(2 * sp) - k * 0.6; b.rotation_euler = (0, 0, math.radians(SW) * math.sin(ph)); b.keyframe_insert("rotation_euler", frame=f)
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); dg = bpy.context.evaluated_depsgraph_get(); rows = []
fg = {g.index for g in body.vertex_groups if "Foot" in g.name or "Toe" in g.name}; feet = [v.index for v in body.data.vertices if sum(g.weight for g in v.groups if g.group in fg) > 0.5]
meshes = [o for o in bpy.data.objects if o.type == 'MESH']; rest_feet = min((body.matrix_world @ body.data.vertices[i].co).z for i in feet); rest_all = min((o.matrix_world @ v.co).z for o in meshes for v in o.data.vertices)
for f in range(f0, f1 + 1):
    scn.frame_set(f); dg.update(); M = rig.matrix_world; h = M @ rig.pose.bones["Hips"].head; lf = M @ rig.pose.bones["LeftToeBase"].head; rf = M @ rig.pose.bones["RightToeBase"].head
    ev = body.evaluated_get(dg); me = ev.to_mesh(); zf = min((ev.matrix_world @ me.vertices[i].co).z for i in feet) - rest_feet; ev.to_mesh_clear(); za = 1e9
    for o in meshes:
        e2 = o.evaluated_get(dg); m2 = e2.to_mesh(); za = min(za, min((e2.matrix_world @ v.co).z for v in m2.vertices)); e2.to_mesh_clear()
    rows.append((f, h.x, h.y, h.z, lf.y, rf.y, zf, abs(lf.y - rf.y), za - rest_all))
R = np.array(rows); fps = scn.render.fps
if abs(R[:, 6].mean()) > 0.004 and not RC.get("_grounded"):           # the walk was made on another body: lift or lower the hips so the feet meet the ground on average
    c = -float(R[:, 6].mean()); hb = rig.data.bones["Hips"]; loc = (rig.matrix_world.to_3x3() @ hb.matrix_local.to_3x3()).inverted() @ Vector((0, 0, c))
    for i in range(3):
        fc = next((f_ for f_ in cb.fcurves if f_.data_path == 'pose.bones["Hips"].location' and f_.array_index == i), None)
        if fc is None: continue
        for k in fc.keyframe_points: k.co.y += loc[i]; k.handle_left.y += loc[i]; k.handle_right.y += loc[i]
        fc.update()
    print("GROUND: hips moved %.0f mm %s so the feet meet the ground" % (abs(c) * 1000, "up" if c > 0 else "down")); rows = []
    for f in range(f0, f1 + 1):
        scn.frame_set(f); dg.update(); M = rig.matrix_world; h = M @ rig.pose.bones["Hips"].head; lf = M @ rig.pose.bones["LeftToeBase"].head; rf = M @ rig.pose.bones["RightToeBase"].head
        ev = body.evaluated_get(dg); me = ev.to_mesh(); zf = min((ev.matrix_world @ me.vertices[i].co).z for i in feet) - rest_feet; ev.to_mesh_clear(); za = 1e9
        for o in meshes:
            e2 = o.evaluated_get(dg); m2 = e2.to_mesh(); za = min(za, min((e2.matrix_world @ v.co).z for v in m2.vertices)); e2.to_mesh_clear()
        rows.append((f, h.x, h.y, h.z, lf.y, rf.y, zf, abs(lf.y - rf.y), za - rest_all))
    R = np.array(rows)
print("%s: frames %d to %d at %d per second = %.2f s | on the spot (hips move %.3f forward) | bob %.0f mm | longest step (feet apart, front to back) %.0f mm | lowest foot against its standing height: %.0f to %.0f mm | lowest point of the whole model (tail included) against standing: %.0f mm at worst | loop: first and last pose differ by %.1f mm in hip height" % (act.name, f0, f1, fps, (f1 - f0) / fps, abs(R[-1, 2] - R[0, 2]), (R[:, 3].max() - R[:, 3].min()) * 1000, R[:, 7].max() * 1000, R[:, 6].min() * 1000, R[:, 6].max() * 1000, R[:, 8].min() * 1000, abs(R[-1, 3] - R[0, 3]) * 1000))
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
