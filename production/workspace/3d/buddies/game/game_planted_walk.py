"""Walks with PLANTED FEET (teacher, 11 Dec 2026: "rebuild the walks with planted feet"; "impress me", lively and bouncy).
Made from game_four_legs_walk.py. The body pose (tip on to four legs, hop, rock, sway, nod, tail) is the same, but the
legs are no longer swung by angle. Each paw is given a PLACE: while it is on the ground that place moves straight back
under the body at exactly the travelling speed, so the paw stays still on the ground; then it lifts and swings forward.
Each leg is then bent (two-bone reach) so the paw is at its place, and the paw keeps its flat stance angle.
Stride and step rate are worked out from the wanted speed and how far that buddy's legs can reach.
Gaits: "walk" (four legs, one paw after another), "bound" (both front, then both hind), "biped" (upright, arms swing).
Recipe (JSON): name, gait, speed (metres per second at FULL size), duty (share of the step spent on the ground),
step_height, bounce, hop, rock, sway, nod, tail_sway, tail_lift, tail_push, feet_out, arm_swing.
Usage: python3 -I game_planted_walk.py BUDDY.blend RECIPE.json OUT.blend"""
import os, bpy, sys, json, math, numpy as np
from mathutils import Matrix, Vector
src, rec, out = sys.argv[-3:]; RC = json.load(open(rec)); HTK = float(os.environ.get("HIND_TUCK", RC.get("hind_tuck", 0.35))); HSW = float(os.environ.get("HIND_SWING", RC.get("hind_swing", 1.0))); N = int(RC.get("frames", 30)); A = float(RC.get("swing", 20)); B = float(RC.get("lift", 30)); SWY = float(RC.get("sway", 3)); NOD = float(RC.get("nod", 3)); TS = float(RC.get("tail_sway", 8)); CY = int(RC.get("cycles", 1)); TL = float(RC.get("tail_lift", 0)); GAIT = RC.get("gait", "walk"); HOP = float(RC.get("hop", 0)); ROCK = float(RC.get("rock", 0)); PLANT = True; SPD = float(RC.get("speed", 0.8)); DUTY = float(RC.get("duty", 0.6)); STEP_H = float(RC.get("step_height", 0.06)); BNC = float(RC.get("bounce", 0.0)); BIPED = GAIT == "biped"; ASW = float(RC.get("arm_swing", 25)); HL = float(RC.get("head_lift", 0)); ARMOUT = 0.0; A = B = 0.0          # gait "bound": both front paws together, both hind legs together, half a cycle apart; hop = how high the hips rise (metres), rock = how far the body tips to and fro (degrees)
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
    ph = lambda o: 2 * math.pi * ((t or 0) + o); up = max(0.0, math.sin(ph(0.30))) ** 1.3 * HOP if (t is not None and GAIT == "bound") else (BNC * (0.5 - 0.5 * math.cos(2 * ph(0.0))) if t is not None else 0.0)
    rig.pose.bones["Hips"].location = hipsloc + upvec * up; bpy.context.view_layer.update()
    turn("Hips", fx=tip + (ROCK * math.sin(ph(0.05)) if (t is not None and GAIT == "bound") else 0), tz=(SWY * math.sin(ph(0.125)) if t is not None else 0))
    o_ = (0.5, 0.0, 0.5, 0.0) if GAIT == "bound" else (0.0, 0.25, 0.5, 0.75)          # when each limb swings: left hind, left front, right hind, right front
    limbs = (("LeftUpLeg", "LeftLeg", o_[0], -tip, 0), ("LeftArm", "LeftForeArm", o_[1], 0, 90 - ARMOUT), ("RightUpLeg", "RightLeg", o_[2], -tip, 0), ("RightArm", "RightForeArm", o_[3], 0, -(90 - ARMOUT)))
    for top, low, off, fx0, ry0 in limbs:
        hind = top.endswith("UpLeg"); sw = -A * (HSW if hind else 1.0) * math.sin(ph(off)) if t is not None else 0; lf = B * max(0.0, math.cos(ph(off))) ** 1.5 if t is not None else 0          # swings forward while cos > 0; the paw lifts then
        # A bent knee carries the hind paw BACKWARDS, a bent elbow carries the front paw forwards. So while a hind paw is lifted its thigh must come
        # further forward (hind_tuck), or the paw slides forward on the ground and back in the air (measured 11 Dec 2026: -53 mm per bound).
        turn(top, fx=fx0, ry=ry0); turn(top, fx=sw - (HTK if hind else 0.35) * lf); turn(low, fx=lf)
    for s_, g_ in (("Left", -1), ("Right", 1)):                      # feet: the whole hind leg is turned about the upright axis at the hip (inward is minus on her left)
        if FO[s_]: turn(s_ + "UpLeg", tz=g_ * FO[s_])
    nd = NOD * math.sin(ph(0.0) * 2) if t is not None else 0; turn("neck", fx=-tip * 0.45 + nd - HL / 2); turn("Head", fx=-tip * 0.45 - HL / 2)          # head_lift: raise the face so the nose is not pointed at the ground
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
lo, hi = (0.0, 0.0) if BIPED else (20.0, 100.0)
for _ in range(14):
    mid = (lo + hi) / 2; pose(mid); P = pts()
    if P[hands][:, 2].min() - P[feet][:, 2].min() > 0: lo = mid
    else: hi = mid
tip = (lo + hi) / 2; pose(tip); P = pts(); c = -min(P[hands][:, 2].min(), P[feet][:, 2].min()); hb = rig.data.bones["Hips"]; hipsloc = (rig.matrix_world.to_3x3() @ hb.matrix_local.to_3x3()).inverted() @ Vector((0, 0, c))
if "feet_out" in RC and not PLANT:
    tgt = float(RC["feet_out"]); b0 = foot_out(tip)
    for _ in range(4):
        cur = foot_out(tip)
        for s_ in FO: FO[s_] += cur[s_] - tgt
    b1 = foot_out(tip); print("FEET: hind feet pointed %.0f (left) and %.0f (right) degrees outward on average; now %.0f and %.0f (target %.0f) | each leg turned %.0f and %.0f degrees at the hip" % (b0["Left"], b0["Right"], b1["Left"], b1["Right"], tgt, FO["Left"], FO["Right"]))
# ---------------- upright walkers: arms must stay OUTSIDE the body (teacher, 11 Dec 2026: "his hands is in the body. make it point outwards at a higher angle then swing the arms")
def swing_arms(t):
    turn("LeftArm", fx=-ASW * math.cos(2 * math.pi * (t + 0.5))); turn("RightArm", fx=-ASW * math.cos(2 * math.pi * t))
if BIPED:
    from mathutils.bvhtree import BVHTree
    gn_ = {g.index: g.name for g in body.vertex_groups}; top_ = np.array([gn_[max(v.groups, key=lambda g: g.weight).group] if v.groups else "" for v in body.data.vertices])
    TOR = np.isin(top_, ["Hips", "Spine02", "Spine01", "Spine", "neck", "Head", "LeftShoulder", "RightShoulder", "LeftUpLeg", "RightUpLeg", "LeftLeg", "RightLeg"]); ARMV = np.where(np.isin(top_, ["LeftForeArm", "LeftHand", "RightForeArm", "RightHand"]))[0]; tf = [tuple(p_.vertices) for p_ in body.data.polygons if all(TOR[i] for i in p_.vertices)]
    def arms_inside():
        worst_in, near = 0, 9.0
        for t_ in (0.0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875):
            pose(tip, t_); swing_arms(t_); bpy.context.view_layer.update(); P_ = pts(); bv = BVHTree.FromPolygons([Vector(q) for q in P_], tf); n_in = 0
            for i in ARMV:
                o_p = Vector(P_[i]); hits = []
                for dvec in (Vector((0, -1, 0)), Vector((1 if o_p.x > 0 else -1, 0, 0))):          # count the surfaces passed going forward and going out sideways: odd both ways = inside the body
                    c_, o2 = 0, o_p.copy()
                    while c_ < 12:
                        loc, nor, idx, dist = bv.ray_cast(o2, dvec)
                        if loc is None: break
                        c_ += 1; o2 = loc + dvec * 1e-4
                    hits.append(c_ % 2)
                if all(hits): n_in += 1
                else: near = min(near, bv.find_nearest(o_p)[3])
            worst_in = max(worst_in, n_in)
        return worst_in, near
    ARMOUT = 0.0; i0_, n0_ = arms_inside(); found = None
    for a_ in ([float(RC["arm_out"])] if "arm_out" in RC else list(range(10, 81, 5))):
        ARMOUT = float(a_); ins_, near_ = arms_inside()
        if ins_ == 0 and near_ >= 0.012: found = (ARMOUT, near_); break
    print("ARMS: hanging straight down, %d arm and hand points were inside the body at worst | now held %.0f degrees out from straight down: %d points inside, nearest point %.0f mm clear of the body, through the whole swing of %.0f degrees" % (i0_, ARMOUT, ins_, near_ * 1000, ASW))
# ---------------- planted feet
pose(tip); bpy.context.view_layer.update(); MW = rig.matrix_world; RWn = MW.to_quaternion().to_matrix()
def wp(name): return MW @ rig.pose.bones[name].head
def aim(name, d):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (RWn @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R_ = (RWn.inverted() @ q.to_matrix() @ RWn).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R_ @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
offs = {"bound": (0.0, 0.5, 0.0, 0.5), "biped": (0.0, None, 0.5, None)}.get(GAIT, (0.0, 0.25, 0.5, 0.75)); LIMBS = []
for (top, low, end, hind, side), off in zip((("LeftUpLeg", "LeftLeg", "LeftFoot", True, 1), ("LeftArm", "LeftForeArm", "LeftHand", False, 1), ("RightUpLeg", "RightLeg", "RightFoot", True, -1), ("RightArm", "RightForeArm", "RightHand", False, -1)), offs):
    if off is None: continue
    H0, K0, E0 = wp(top), wp(low), wp(end); l1 = (K0 - H0).length; l2 = (E0 - K0).length; e = (E0 - H0).normalized(); p = (K0 - H0) - (K0 - H0).dot(e) * e
    if p.length < 0.03 * (l1 + l2): p = Vector((0, -1, 0)) if hind else Vector((0, 1, 0))          # a straight leg: knees bend forward, elbows back
    RE = (MW @ rig.pose.bones[end].matrix).to_3x3().normalized()
    if hind and "feet_out" in RC and (end.replace("Foot", "ToeBase")) in rig.pose.bones:          # point the foot nearly straight ahead, by measurement
        tv = wp(end.replace("Foot", "ToeBase")) - E0
        if math.hypot(tv.x, tv.y) > 0.3 * tv.length: ang = math.atan2(tv.x * side, -tv.y); RE = Matrix.Rotation(side * (math.radians(float(RC["feet_out"])) - ang), 3, 'Z') @ RE
    reach = math.sqrt(max(1e-6, (0.96 * (l1 + l2)) ** 2 - (H0.z - E0.z) ** 2)); LIMBS.append(dict(top=top, low=low, end=end, off=off, hind=hind, side=side, H0=H0.copy(), E0=E0.copy(), l1=l1, l2=l2, pole=p.normalized(), RE=RE, reach=reach))
CR = float(RC.get("crouch", 0.0)) * min(L_["l1"] + L_["l2"] for L_ in LIMBS)          # lower the body so the legs are bent and can reach forward and back
if CR > 0:
    hipsloc = hipsloc - upvec * CR; pose(tip); bpy.context.view_layer.update()
    for L_ in LIMBS: L_["H0"] = wp(L_["top"]).copy(); L_["reach"] = math.sqrt(max(1e-6, (0.96 * (L_["l1"] + L_["l2"])) ** 2 - (L_["H0"].z - L_["E0"].z) ** 2))
print("LEGS: " + "; ".join("%s %.0f mm long, joint %.0f mm above the paw, can reach %.0f mm each way" % (L_["top"], (L_["l1"] + L_["l2"]) * 1000, (L_["H0"].z - L_["E0"].z) * 1000, L_["reach"] * 1000) for L_ in LIMBS))
STR_MAX = 2 * 0.85 * min(L_["reach"] for L_ in LIMBS); N = max(8, int(math.floor(24 * STR_MAX / (SPD * DUTY)))); N = min(N, int(RC["frames"])) if "frames" in RC else N; STR = SPD * DUTY * N / 24; CY = max(1, int(round(72 / N)))          # the longest stride every leg can reach sets the step rate
for L_ in LIMBS: L_["cy"] = min(max(L_["E0"].y, L_["H0"].y - (L_["reach"] - STR / 2)), L_["H0"].y + (L_["reach"] - STR / 2))          # centre of the paw's travel, kept within reach of its joint
PERR = []
def plant(t):
    for L_ in LIMBS:
        p_ = (t + L_["off"]) % 1.0
        if p_ < DUTY: yo = -STR / 2 + STR * p_ / DUTY; zo = 0.0                                                     # on the ground: straight back at the travelling speed (the buddy faces -y)
        else: u = (p_ - DUTY) / (1 - DUTY); yo = STR / 2 - STR * (0.5 - 0.5 * math.cos(math.pi * u)); zo = STEP_H * math.sin(math.pi * u)          # lifted: swings forward in an arc
        H = wp(L_["top"]); E = Vector((L_["E0"].x, L_["cy"] + yo, L_["E0"].z + zo)); v = E - H; l1, l2 = L_["l1"], L_["l2"]; d = v.length; dm = min(max(d, abs(l1 - l2) + 1e-4), 0.999 * (l1 + l2)); e = v.normalized()
        p = L_["pole"] - L_["pole"].dot(e) * e; p = p.normalized() if p.length > 1e-6 else L_["pole"]; ca = max(-1.0, min(1.0, (l1 * l1 + dm * dm - l2 * l2) / (2 * l1 * dm))); u1 = e * ca + p * math.sqrt(1 - ca * ca); K = H + u1 * l1
        aim(L_["top"], u1); aim(L_["low"], (H + e * dm) - K); pb = rig.pose.bones[L_["end"]]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); pb.matrix = Matrix.Translation(M.translation) @ (RWn.inverted() @ L_["RE"]).to_4x4(); bpy.context.view_layer.update()
        if p_ < DUTY: PERR.append((wp(L_["end"]) - E).length)
    if BIPED:          # arms swing against the legs; the chest turns a little against the hips
        swing_arms(t); turn("Spine", tz=-SWY * 0.8 * math.sin(2 * math.pi * (t + 0.125)))
tails = sorted([b for b in rig.pose.bones if b.name.startswith("Tail")], key=lambda b: b.name); T = N * CY; rows = []
for f in range(1, T + 2):
    t = (f - 1) / N; pose(tip, t); plant(t)
    bpy.context.view_layer.update(); P = pts(); m = min(P[hands][:, 2].min(), P[feet][:, 2].min())
    if m < 0 and not PLANT:                                           # no paw may go below the ground: lift the hips by the shortfall in this picture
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
pe = np.array(PERR) * 1000; rig["walk"] = json.dumps({"action": RC.get("name"), "frames_per_step_cycle": N, "cycles": CY, "speed_full_size_m_s": SPD, "travel_per_cycle_full_size_mm": SPD * N / 24 * 1000, "stride_on_ground_mm": STR * 1000})
print("PLANTED: speed %.2f m per second at full size | step cycle %d frames = %.2f s | each paw is on the ground for %.0f%% of it and travels %.0f mm there (longest reach allows %.0f) | travel per cycle %.0f mm | planted paws off their places by %.1f mm on average, %.1f at worst" % (SPD, N, N / 24, 100 * DUTY, STR * 1000, STR_MAX * 1000, SPD * N / 24 * 1000, pe.mean(), pe.max()))
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
