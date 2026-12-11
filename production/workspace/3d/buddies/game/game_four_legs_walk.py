"""Build a four-legged walk for an upright buddy, on the spot. The standing-on-four-legs pose is found as in
game_four_legs_pose.py (hips tipped forward until hands and feet are level, thighs turned back, arms down as front legs,
neck and head lifted). On top of it each limb swings forward and back about its top joint, one after another in the order
a cat uses (left hind, left front, right hind, right front, a quarter of the cycle apart), and bends at the knee or
elbow while it travels forward so the paw lifts. The hips sway a little, the head nods, the tail sways.
Recipe (JSON): gait ("walk" or "bound"), hop, rock, frames (per cycle), swing (degrees), lift (degrees of knee/elbow bend), sway, nod, tail_sway, cycles, name.
Reports how the paws meet the ground. Usage: python3 -I game_four_legs_walk.py BUDDY.blend RECIPE.json OUT.blend"""
import os, bpy, sys, json, math, numpy as np
from mathutils import Matrix, Vector
src, rec, out = sys.argv[-3:]; RC = json.load(open(rec)); HTK = float(os.environ.get("HIND_TUCK", RC.get("hind_tuck", 0.35))); HSW = float(os.environ.get("HIND_SWING", RC.get("hind_swing", 1.0))); N = int(RC.get("frames", 30)); A = float(RC.get("swing", 20)); B = float(RC.get("lift", 30)); SWY = float(RC.get("sway", 3)); NOD = float(RC.get("nod", 3)); TS = float(RC.get("tail_sway", 8)); CY = int(RC.get("cycles", 1)); TL = float(RC.get("tail_lift", 0)); GAIT = RC.get("gait", "walk"); HOP = float(RC.get("hop", 0)); ROCK = float(RC.get("rock", 0))          # gait "bound": both front paws together, both hind legs together, half a cycle apart; hop = how high the hips rise (metres), rock = how far the body tips to and fro (degrees)
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices))
G = lambda *keys: {g.index for g in body.vertex_groups if any(k in g.name for k in keys)}; wsum = lambda S_: np.array([sum(g.weight for g in v.groups if g.group in S_) for v in body.data.vertices])
hands = np.where(wsum(G("Hand")) > 0.6)[0]; feet = np.where(wsum(G("Foot", "Toe")) > 0.6)[0]; dg = bpy.context.evaluated_depsgraph_get()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rw @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
hipsloc = Vector((0, 0, 0)); upvec = (rig.matrix_world.to_3x3() @ rig.data.bones["Hips"].matrix_local.to_3x3()).inverted() @ Vector((0, 0, 1))
def pose(tip, t=None):
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    ph = lambda o: 2 * math.pi * ((t or 0) + o); up = max(0.0, math.sin(ph(0.30))) ** 1.3 * HOP if (t is not None and GAIT == "bound") else 0.0
    rig.pose.bones["Hips"].location = hipsloc + upvec * up; bpy.context.view_layer.update()
    turn("Hips", fx=tip + (ROCK * math.sin(ph(0.05)) if (t is not None and GAIT == "bound") else 0), tz=(SWY * math.sin(ph(0.125)) if t is not None else 0))
    o_ = (0.5, 0.0, 0.5, 0.0) if GAIT == "bound" else (0.0, 0.25, 0.5, 0.75)          # when each limb swings: left hind, left front, right hind, right front
    limbs = (("LeftUpLeg", "LeftLeg", o_[0], -tip, 0), ("LeftArm", "LeftForeArm", o_[1], 0, 90), ("RightUpLeg", "RightLeg", o_[2], -tip, 0), ("RightArm", "RightForeArm", o_[3], 0, -90))
    for top, low, off, fx0, ry0 in limbs:
        hind = top.endswith("UpLeg"); sw = -A * (HSW if hind else 1.0) * math.sin(ph(off)) if t is not None else 0; lf = B * max(0.0, math.cos(ph(off))) ** 1.5 if t is not None else 0          # swings forward while cos > 0; the paw lifts then
        # A bent knee carries the hind paw BACKWARDS, a bent elbow carries the front paw forwards. So while a hind paw is lifted its thigh must come
        # further forward (hind_tuck), or the paw slides forward on the ground and back in the air (measured 11 Dec 2026: -53 mm per bound).
        turn(top, fx=fx0, ry=ry0); turn(top, fx=sw - (HTK if hind else 0.35) * lf); turn(low, fx=lf)
    for s_, g_ in (("Left", -1), ("Right", 1)):                      # feet: the whole hind leg is turned about the upright axis at the hip (inward is minus on her left)
        if FO[s_]: turn(s_ + "UpLeg", tz=g_ * FO[s_])
    nd = NOD * math.sin(ph(0.0) * 2) if t is not None else 0; turn("neck", fx=-tip * 0.45 + nd); turn("Head", fx=-tip * 0.45)
    if "Tail1" in rig.pose.bones:
        for n_, sh_ in zip(("Tail1", "Tail2", "Tail3", "Tail4"), RC.get("tail_lift_split", [1.0])):          # the lift can be shared along the tail, so the root does not fold
            if n_ in rig.pose.bones: turn(n_, fx=-TL * sh_)
        if TP:          # push the lifted tail along its own length into the body, so its thick part (not its thin root end) meets the body
            pb = rig.pose.bones["Tail1"]; M = pb.matrix.copy(); ax = (M.to_3x3() @ Vector((0, 1, 0))).normalized(); pb.matrix = Matrix.Translation(-ax * TP / rig.matrix_world.to_scale().x) @ M; bpy.context.view_layer.update()
        for k_, n_ in enumerate(("Tail1", "Tail2", "Tail3", "Tail4")):
            if n_ in rig.pose.bones and t is not None: turn(n_, ry=TS * math.sin(ph(0.0) - k_ * 0.6))          # sway from side to side
FO = {"Left": 0.0, "Right": 0.0}
def foot_out(tp):          # how far each hind foot points outward, seen from above, averaged over one cycle (0 = straight ahead)
    r = {}
    for s_, g_ in (("Left", 1), ("Right", -1)):
        v = []
        for k in range(12):
            pose(tp, k / 12); d = rig.matrix_world @ rig.pose.bones[s_ + "ToeBase"].head - rig.matrix_world @ rig.pose.bones[s_ + "Foot"].head
            if math.hypot(d.x, d.y) > 0.3 * d.length: v.append(g_ * math.atan2(d.x, -d.y))
        r[s_] = math.degrees(math.atan2(np.mean(np.sin(v)), np.mean(np.cos(v)))) if v else 0.0
    return r
TP = float(RC.get("tail_push", 0))
def pts():
    dg.update(); ev = body.evaluated_get(dg); me = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in me.vertices]); ev.to_mesh_clear(); return P
lo, hi = 20.0, 100.0
for _ in range(14):
    mid = (lo + hi) / 2; pose(mid); P = pts()
    if P[hands][:, 2].min() - P[feet][:, 2].min() > 0: lo = mid
    else: hi = mid
tip = (lo + hi) / 2; pose(tip); P = pts(); c = -min(P[hands][:, 2].min(), P[feet][:, 2].min()); hb = rig.data.bones["Hips"]; hipsloc = (rig.matrix_world.to_3x3() @ hb.matrix_local.to_3x3()).inverted() @ Vector((0, 0, c))
if "feet_out" in RC:
    tgt = float(RC["feet_out"]); b0 = foot_out(tip)
    for _ in range(4):
        cur = foot_out(tip)
        for s_ in FO: FO[s_] += cur[s_] - tgt
    b1 = foot_out(tip); print("FEET: hind feet pointed %.0f (left) and %.0f (right) degrees outward on average; now %.0f and %.0f (target %.0f) | each leg turned %.0f and %.0f degrees at the hip" % (b0["Left"], b0["Right"], b1["Left"], b1["Right"], tgt, FO["Left"], FO["Right"]))
tails = sorted([b for b in rig.pose.bones if b.name.startswith("Tail")], key=lambda b: b.name); T = N * CY; rows = []
for f in range(1, T + 2):
    t = (f - 1) / N; pose(tip, t)
    bpy.context.view_layer.update(); P = pts(); m = min(P[hands][:, 2].min(), P[feet][:, 2].min())
    if m < 0:                                                         # no paw may go below the ground: lift the hips by the shortfall in this picture
        rig.pose.bones["Hips"].location = rig.pose.bones["Hips"].location + upvec * (-m); bpy.context.view_layer.update(); P = pts()
    rows.append((P[hands][:, 2].min(), P[feet][:, 2].min(), P[:, 2].max()))
    for pb in rig.pose.bones:
        pb.keyframe_insert("rotation_quaternion", frame=f)
    rig.pose.bones["Hips"].keyframe_insert("location", frame=f)
    if "Tail1" in rig.pose.bones: rig.pose.bones["Tail1"].keyframe_insert("location", frame=f)
tailob = next((o for o in bpy.data.objects if o.type == 'MESH' and "Tail" in o.name), None); gap = None
if tailob is not None:
    hd = np.where(wsum(G("Head", "head")) > 0.6)[0]; gaps = []
    for f in range(1, T + 2, max(1, N // 6)):
        scn.frame_set(f); dg.update(); Pb = pts(); ev = tailob.evaluated_get(dg); m2 = ev.to_mesh(); Tp = np.array([(ev.matrix_world @ v.co)[:] for v in m2.vertices]); ev.to_mesh_clear(); Hp = Pb[hd][::6]
        d = np.sqrt(((Tp[::4, None, :] - Hp[None, :, :]) ** 2).sum(2)).min(); gaps.append((d, Tp[:, 2].min(), Tp[:, 1].max() - Pb[:, 1].max()))
    from mathutils.bvhtree import BVHTree
    jw = []; tg = {g.index: g.name for g in tailob.vertex_groups}; mid = [v.index for v in tailob.data.vertices if max(((g.weight, tg[g.group]) for g in v.groups), default=(0, ""))[1] == "Tail2"]
    for f in range(1, N + 1, max(1, N // 5)):
        scn.frame_set(f); dg.update(); Pb = pts(); bv = BVHTree.FromPolygons([Vector(p) for p in Pb], [tuple(p.vertices) for p in body.data.polygons]); ev = tailob.evaluated_get(dg); m2 = ev.to_mesh(); Tp = np.array([(ev.matrix_world @ v.co)[:] for v in m2.vertices]); ev.to_mesh_clear(); ring = []; ins = 0
        for p in Tp:
            loc, nor, _, dist = bv.find_nearest(Vector(p)); inside = (Vector(p) - loc).dot(nor) < 0; ins += inside
            if not inside and dist < 0.03: ring.append(p)
        ring = np.array(ring); c = Tp[mid]; ax = np.linalg.svd(c - c.mean(0))[2][0]; r = c - c.mean(0); rad = np.linalg.norm(r - np.outer(r @ ax, ax), axis=1)
        w = 0.0
        if len(ring) > 2:
            q = ring - ring.mean(0); w = 2 * np.percentile(np.linalg.norm(q, axis=1), 90)
        jw.append((w, 2 * np.percentile(rad, 90), ins / len(Tp)))
    jw = np.array(jw); print("TAIL JOIN: where the tail leaves the body it is %.0f to %.0f mm wide (the tail itself is about %.0f mm wide) | %.0f%% of the tail is inside the body" % (jw[:, 0].min() * 1000, jw[:, 0].max() * 1000, np.median(jw[:, 1]) * 1000, 100 * jw[:, 2].mean()))
    gap = np.array(gaps); print("TAIL: lifted %.0f degrees | smallest gap between tail and head %.0f mm | tail lowest point %.0f mm above the ground | tail reaches %.0f mm behind his body" % (TL, gap[:, 0].min() * 1000, gap[:, 1].min() * 1000, gap[:, 2].max() * 1000))
R = np.array(rows); scn.frame_start, scn.frame_end = 1, T + 1; rig.animation_data.action.name = RC.get("name", "Four_Legs_Walk")
print("%s: tipped %.0f degrees | one cycle %d frames = %.2f s at %d per second, %d cycle(s) | lowest front paw %.0f to %.0f mm, lowest hind paw %.0f to %.0f mm from the ground | head top %.2f to %.2f high" % (RC.get("name", "Four_Legs_Walk"), tip, N, N / scn.render.fps, scn.render.fps, CY, R[:, 0].min() * 1000, R[:, 0].max() * 1000, R[:, 1].min() * 1000, R[:, 1].max() * 1000, R[:, 2].min(), R[:, 2].max()))
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
