"""First movements for the newer EP4 animals, stored as NAMED LOOPING ACTIONS on each skeleton (no credits).
Walkers use PLANTED FEET: each foot has a place that moves straight back at the travelling speed while it is on the
ground, and the leg is bent (or, for a one-piece leg, slid) to keep the foot there. Stride comes from the measured
reach of that animal's legs. Swimmers, fliers and the snake use travelling waves along their bones.
Every action is checked: longest still run, how far planted feet are off their places, and (for walkers) how far the
belly is above the ground. Facts are stored in rig["actions"]. All animals face -y.
Usage: python3 -I animal_actions.py NAME IN.blend OUT.blend [PROOF_DIR]"""
import bpy, sys, os, math, json, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tank"))
from mathutils import Vector, Matrix
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("animal_actions.py")); NAME, src, out = sys.argv[i0 + 1:i0 + 4]; PROOF = sys.argv[i0 + 4] if len(sys.argv) > i0 + 4 else None
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear(); body = bpy.data.objects[NAME + "_Body"]; PB = rig.pose.bones
MW = rig.matrix_world; RWn = MW.to_quaternion().to_matrix(); S_ = MW.to_scale().x; sin, cos, pi = math.sin, math.cos, math.pi
def upd(): bpy.context.view_layer.update()
def reset():
    for pb in PB: pb.matrix_basis = Matrix.Identity(4)
    upd()
def turn(name, fx=0, ry=0, tz=0):
    pb = PB[name]; pb.rotation_mode = 'QUATERNION'; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (RWn.inverted().to_4x4() @ Rw @ RWn.to_4x4()); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def aim(name, d):
    pb = PB[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (RWn @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R = (RWn.inverted() @ q.to_matrix() @ RWn).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def shift(name, w):          # move a bone by a world-space vector (metres)
    pb = PB[name]; M = pb.matrix.copy(); pb.matrix = Matrix.Translation(RWn.inverted() @ Vector(w) / S_) @ M; upd()
def head(n): return MW @ PB[n].head
def tail(n): return MW @ PB[n].tail
def bdir(n): return (tail(n) - head(n)).normalized()
def mesh_pts():
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m = ev.to_mesh(); P = np.array([(ev.matrix_world @ v.co)[:] for v in m.vertices]); ev.to_mesh_clear(); return P
gn = {g.index: g.name for g in body.vertex_groups}; TOP = np.array([gn[max(v.groups, key=lambda g: g.weight).group] if v.groups else "" for v in body.data.vertices]); FACTS = {}
# ---------------- planted legs
def make_legs(spec, k=0.8):
    """spec: list of (first bone, last bone or None, phase, end bone to keep flat or None). Returns legs with their measured reach."""
    reset(); L = []
    for a, b, off, endb in spec:
        H0 = head(a); E0 = tail(b or a); l1 = (tail(a) - head(a)).length; l2 = (tail(b) - head(b)).length if b else 0.0; e = (E0 - H0).normalized(); p = Vector((0, 0, 0))
        if b: p = (head(b) - H0) - (head(b) - H0).dot(e) * e
        if p.length < 0.03 * (l1 + l2): p = Vector((0, 1, 0)) if ("Arm" in a or "Fin" in a) else Vector((0, -1, 0))
        L.append(dict(a=a, b=b, off=off, endb=endb, E0=E0.copy(), l1=l1, l2=l2, pole=p.normalized(), RE=(MW @ PB[endb].matrix).to_3x3().normalized() if endb else None))
    return L
def set_reach(L, k=0.8):
    for l in L: H = head(l["a"]); full = 0.97 * (l["l1"] + l["l2"]) if l["b"] else 1e9; l["H0"] = H.copy(); l["reach"] = math.sqrt(max(1e-8, full ** 2 - (l["E0"] - H).length ** 2)) if l["b"] else 0.45 * l["l1"]
    return 2 * k * min(l["reach"] for l in L)
ERR = []
def plant(L, t, STR, DUTY, STEP_H):
    for l in L:
        p_ = (t + l["off"]) % 1.0
        if p_ < DUTY: yo = -STR / 2 + STR * p_ / DUTY; zo = 0.0
        else: u = (p_ - DUTY) / (1 - DUTY); yo = STR / 2 - STR * (0.5 - 0.5 * cos(pi * u)); zo = STEP_H * sin(pi * u)
        E = Vector((l["E0"].x, l["E0"].y + yo, l["E0"].z + zo)); H = head(l["a"]); v = E - H
        if l["b"]:
            l1, l2 = l["l1"], l["l2"]; d = v.length; dm = min(max(d, abs(l1 - l2) + 1e-5), 0.999 * (l1 + l2)); e = v.normalized(); p = l["pole"] - l["pole"].dot(e) * e; p = p.normalized() if p.length > 1e-6 else l["pole"]
            ca = max(-1.0, min(1.0, (l1 * l1 + dm * dm - l2 * l2) / (2 * l1 * dm))); u1 = e * ca + p * math.sqrt(1 - ca * ca); K = H + u1 * l1; aim(l["a"], u1); aim(l["b"], (H + e * dm) - K)
        else:                                                   # a one-piece leg: point it at the foot's place, then slide it along so the foot is exactly there (its top is hidden in the body)
            aim(l["a"], v); shift(l["a"], E - tail(l["a"]))
        if l["endb"]: pb = PB[l["endb"]]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); pb.matrix = Matrix.Translation(M.translation) @ (RWn.inverted() @ l["RE"]).to_4x4(); upd()
        if p_ < DUTY: ERR.append((tail(l["b"] or l["a"]) - E).length)
LIMB = ("Arm", "ForeArm", "Hand", "UpLeg", "Leg", "Foot", "Fin", "FinHand")
def bake(name, fn, n, **facts):
    ad = rig.animation_data or rig.animation_data_create(); act = bpy.data.actions.new(name); ad.action = act; still = run = 0; prev = None; ERR.clear(); belly = []
    for f in range(n + 1):
        reset(); fn((f % n) / n); upd()
        for pb in PB: pb.rotation_mode = 'QUATERNION'; pb.keyframe_insert("rotation_quaternion", frame=f); pb.keyframe_insert("location", frame=f)
        cur = np.array([q for pb in PB for q in (*pb.matrix_basis.to_quaternion(), *pb.matrix_basis.translation)]); run = run + 1 if prev is not None and np.abs(cur - prev).max() < 1e-5 else 0; still = max(still, run); prev = cur
        if facts.get("walker") and f % 3 == 0: P = mesh_pts(); trunk = ~np.array([any(t_.endswith(k_) for k_ in LIMB) for t_ in TOP]); belly.append(P[trunk][:, 2].min())
    act.use_fake_user = True; d = dict(frames=n, seconds=round(n / 24, 2), loops=True, longest_still_frames=still, **{k: v for k, v in facts.items() if k != "walker"})
    if ERR: d["planted_feet_off_mm"] = round(float(np.max(ERR)) * 1000, 1)
    if belly: d["belly_above_ground_mm"] = [round(float(min(belly)) * 1000), round(float(max(belly)) * 1000)]
    FACTS[name] = d; print("%s %s: " % (NAME, name) + ", ".join("%s %s" % (k, v) for k, v in d.items()))
def walker(name, spec, root, n, duty=0.6, step=0.05, crouch=0.0, bob=0.0, extra=None, stride_k=0.8, down=0.0):
    L = make_legs(spec); Lmin = min((l["l1"] + l["l2"]) for l in L); lower = crouch * Lmin + down
    reset(); shift(root, (0, 0, -lower)); STR0 = set_reach(L, stride_k)
    for attempt in range(8):          # shorten the stride until every planted foot stays within 1 mm of its place (body sway and bob use up some of the reach)
        STR = STR0 * 0.78 ** attempt; spd = STR / (duty * n / 24)
        def fn(t):
            shift(root, (0, 0, -lower + bob * (0.5 - 0.5 * cos(4 * pi * t))))
            if extra: extra(t)
            plant(L, t, STR, duty, step)
        if name in bpy.data.actions: bpy.data.actions.remove(bpy.data.actions[name])
        bake(name, fn, n, walker=True, speed_full_size_m_s=round(spd, 3), travel_per_cycle_full_size_mm=round(STR / duty * 1000), stride_on_ground_mm=round(STR * 1000), stride_tries=attempt + 1)
        if FACTS[name].get("planted_feet_off_mm", 0) <= 1.0: break
def wave(bones, t, amp, lag, axis="tz", k0=0):
    for i, b in enumerate(bones): turn(b, **{axis: amp * sin(2 * pi * t - (i + k0) * lag)})
Q4 = lambda fl, fr, hl, hr, trot: [(fl, 0.0 if trot else 0.25), (hr, 0.0 if trot else 0.5), (fr, 0.5 if trot else 0.75), (hl, 0.5 if trot else 0.0)]
def insect_legs(nseg=2, sets=3):
    sp = []
    for k in range(1, sets + 1):
        for s, par in (("L", 0), ("R", 1)):
            off = 0.0 if (k + par) % 2 == 1 else 0.5; a = "R_Leg%d%s%d" % (k, s, 1 if nseg == 2 else 2); b = "R_Leg%d%s%d" % (k, s, 2 if nseg == 2 else 3); sp.append((a, b, off, None))
    return sp
# ---------------- each animal
if NAME == "Goat":
    walker("Goat_Walk", [("LeftArm", "LeftForeArm", 0.25, None), ("RightUpLeg", "RightLeg", 0.5, None), ("RightArm", "RightForeArm", 0.75, None), ("LeftUpLeg", "LeftLeg", 0.0, None)], "Hips", 24, 0.62, 0.07, crouch=0.10, bob=0.012, extra=lambda t: (turn("Neck", fx=4 * sin(4 * pi * t)), turn("Head", fx=-3 * sin(4 * pi * t)), turn("Tail", tz=22 * sin(6 * pi * t))))
elif NAME == "Crocodile":
    walker("Crocodile_Walk", [("LeftArm", "LeftForeArm", 0.0, None), ("RightUpLeg", "RightLeg", 0.0, None), ("RightArm", "RightForeArm", 0.5, None), ("LeftUpLeg", "LeftLeg", 0.5, None)], "Hips", 32, 0.65, 0.04, crouch=0.06, stride_k=0.5, extra=lambda t: (turn("Spine", tz=6 * sin(2 * pi * t)), turn("Neck", tz=-4 * sin(2 * pi * t)), wave(["Tail1", "Tail2", "Tail3", "Tail4"], t, 9, 0.9)))
elif NAME == "Pangolin":
    walker("Pangolin_Walk", [("LeftArm", "LeftForeArm", 0.25, None), ("RightUpLeg", "RightLeg", 0.5, None), ("RightArm", "RightForeArm", 0.75, None), ("LeftUpLeg", "LeftLeg", 0.0, None)], "Hips", 28, 0.65, 0.04, crouch=0.08, bob=0.006, stride_k=0.5, extra=lambda t: (turn("Head", tz=6 * sin(2 * pi * t)), wave(["Tail1", "Tail2", "Tail3", "Tail4"], t, 5, 0.8)))
    def curl(t):          # roll into a ball, hold, unroll (the angles of the tested curl)
        w = (0.5 - 0.5 * cos(2 * pi * min(1.0, t / 0.35) / 2)) if t < 0.35 else 1.0 if t < 0.65 else (0.5 + 0.5 * cos(pi * (t - 0.65) / 0.35)); w = w + 0.02 * sin(12 * pi * t) * (0.35 < t < 0.65)
        for nm, d in (("Spine1", 40), ("Spine2", 45), ("Neck", 45), ("Head", 30), ("Tail1", -60), ("Tail2", -60), ("Tail3", -50), ("Tail4", -40)): pb = PB[nm]; pb.rotation_mode = 'QUATERNION'; pb.rotation_quaternion = Matrix.Rotation(math.radians(d * w), 3, 'X').to_quaternion()
        upd(); z = mesh_pts()[:, 2].min(); shift("Hips", (0, 0, -z))
    bake("Pangolin_Curl", curl, 72)
elif NAME == "Lizard":
    tout = float(body.get("tongue_out", 0.12))
    def ex(t):
        turn("Spine1", tz=7 * sin(2 * pi * t)); turn("Spine2", tz=-5 * sin(2 * pi * t)); turn("Neck", tz=-4 * sin(2 * pi * t)); wave(["Tail%d" % i for i in range(1, 7)], t, 8, 0.8); fl = max(0.0, sin(2 * pi * (t * 2 % 1.0))) if t < 0.5 else 0.0; shift("Tongue", bdir("Head") * tout * fl)
    walker("Lizard_Walk", [("LeftArm", "LeftForeArm", 0.0, "LeftHand"), ("RightUpLeg", "RightLeg", 0.0, "RightFoot"), ("RightArm", "RightForeArm", 0.5, "RightHand"), ("LeftUpLeg", "LeftLeg", 0.5, "LeftFoot")], "Hips", 28, 0.62, 0.04, crouch=0.05, stride_k=0.6, extra=ex)
elif NAME == "Terrapin":
    walker("Terrapin_Walk", [("LeftArm", "LeftHand", 0.0, None), ("RightUpLeg", "RightFoot", 0.0, None), ("RightArm", "RightHand", 0.5, None), ("LeftUpLeg", "LeftFoot", 0.5, None)], "Shell", 40, 0.7, 0.025, crouch=0.04, extra=lambda t: (turn("Neck", tz=8 * sin(2 * pi * t)), turn("Head", tz=6 * sin(2 * pi * t)), turn("Tail", tz=10 * sin(4 * pi * t))))
elif NAME == "Hen":
    walker("Hen_Walk", [("R_LeftLeg", None, 0.0, "R_LeftFoot"), ("R_RightLeg", None, 0.5, "R_RightFoot")], "Hips", 16, 0.6, 0.05, bob=0.012, extra=lambda t: (turn("Neck", fx=-9 * sin(4 * pi * t)), turn("Head", fx=7 * sin(4 * pi * t)), turn("R_Tail", fx=4 * sin(4 * pi * t))))
    def peck(t): w = max(0.0, sin(2 * pi * t)) ** 2 if t < 0.5 else 0.25 * max(0.0, sin(4 * pi * (t - 0.5))); turn("Chest", fx=18 * w); turn("Neck", fx=52 * w); turn("Head", fx=30 * w + 3 * sin(6 * pi * t)); turn("R_Tail", fx=-10 * w)          # head DOWN to the ground (the first try bent it backwards over her back)
    bake("Hen_Peck", peck, 36)
elif NAME in ("Ant", "Beetle"):
    walker(NAME + "_Walk", insect_legs(), "Thorax", 12 if NAME == "Ant" else 16, 0.55, 0.05, bob=0.006, stride_k=0.35 if NAME == "Ant" else 0.6, extra=lambda t: (turn("R_FeelerL", fx=10 * sin(4 * pi * t)), turn("R_FeelerR", fx=-10 * sin(4 * pi * t)), turn("Head", tz=4 * sin(2 * pi * t)), turn("Abdomen", tz=-4 * sin(2 * pi * t))))
elif NAME == "Spider":
    sp = [("R_Leg%d%s2" % (k, s), "R_Leg%d%s3" % (k, s), 0.0 if (k + p) % 2 == 1 else 0.5, None) for k in range(1, 5) for s, p in (("L", 0), ("R", 1))]
    walker("Spider_Walk", sp, "FrontBody", 16, 0.6, 0.06, bob=0.008, stride_k=0.7, extra=lambda t: turn("Abdomen", fx=3 * sin(4 * pi * t)))
elif NAME in ("Bee", "Butterfly", "Dragonfly"):
    amp, n, hover = {"Bee": (38, 4, 0.5), "Butterfly": (48, 12, 0.6), "Dragonfly": (30, 4, 0.6)}[NAME]; ab = "Abdomen1" if NAME == "Dragonfly" else "Abdomen"
    def fly(t):
        shift("Thorax", (0, 0, hover + (0.05 if NAME == "Butterfly" else 0.012) * sin(2 * pi * t)))
        for s, g in (("L", 1), ("R", -1)):
            turn("R_ForeWing" + s, ry=-g * amp * sin(2 * pi * t)); turn("R_HindWing" + s, ry=-g * amp * sin(2 * pi * t - (pi if NAME == "Dragonfly" else 0.5)))          # a dragonfly's hind wings beat opposite to its fore wings
            for k in (1, 2, 3): turn("R_Leg%d%s1" % (k, s), ry=-g * 22)                                                                                            # legs tucked up in flight
        turn(ab, fx=4 * sin(2 * pi * t)); turn("Head", fx=-3)
    bake({"Bee": "Bee_Fly", "Butterfly": "Butterfly_Flutter", "Dragonfly": "Dragonfly_Hover"}[NAME], fly, n, hover_height_full_size_mm=int(hover * 1000))
elif NAME == "Fish":
    def swim(t): shift("Body", (0.012 * sin(2 * pi * t), 0, 0.35)); turn("Body", tz=-4 * sin(2 * pi * t)); wave(["Tail1", "Tail2", "R_TailFin"], t, 13, 0.9, k0=1); turn("R_PecL", ry=14 * sin(2 * pi * t + 1)); turn("R_PecR", ry=-14 * sin(2 * pi * t + 1)); turn("R_Dorsal", tz=5 * sin(2 * pi * t - 1))
    bake("Fish_Swim", swim, 20, swim_height_full_size_mm=350)
elif NAME == "Mudskipper":
    def skip(t):
        push = max(0.0, sin(2 * pi * t)); lift = 0.035 * push
        shift("Body", (0, 0, lift)); turn("Body", fx=5 * push); turn("Head", fx=-6 * push); wave(["Tail1", "Tail2", "R_TailFin"], t, 12, 0.9)
        for s in ("Left", "Right"): turn(s + "Fin", fx=28 * cos(2 * pi * t)); turn(s + "FinHand", fx=-10 * push)
        turn("R_Dorsal", fx=-18 * push)
    bake("Mudskipper_Skip", skip, 24)
elif NAME == "SeaStar":
    d0 = {}
    reset()
    for k in range(1, 6): d0[k] = (bdir("Arm%da" % k), bdir("Arm%db" % k))
    def crawl(t):
        shift("Centre", (0, 0, 0.004 * sin(2 * pi * t)))
        for k in range(1, 6):
            a = 0.28 * max(0.0, sin(2 * pi * t - k * 2 * pi / 5)); aim("Arm%da" % k, d0[k][0] + Vector((0, 0, a * 0.5))); aim("Arm%db" % k, d0[k][1] + Vector((0, 0, a * 1.6)))
    bake("SeaStar_Crawl", crawl, 60)
elif NAME == "Snake":
    tout = float(body.get("tongue_out", 0.14))
    def slither(t):
        for i in range(2, 13): turn("Spine%d" % i, tz=16 * sin(2 * pi * t - i * 0.75))
        turn("Spine1", tz=6 * sin(2 * pi * t)); turn("Head", tz=-8 * sin(2 * pi * t - 0.4)); fl = max(0.0, sin(2 * pi * (t * 3 % 1.0))) if t < 0.34 else 0.0; shift("R_Tongue", bdir("Head") * tout * fl)
    bake("Snake_Slither", slither, 36)
elif NAME == "Frog":
    reset(); R0 = {b: bdir(b) for b in ("LeftUpLeg", "LeftLeg", "LeftFoot", "RightUpLeg", "RightLeg", "RightFoot", "LeftArm", "LeftForeArm", "RightArm", "RightForeArm")}
    def hop(t):
        j = sin(pi * (t - 0.2) / 0.5) if 0.2 <= t <= 0.7 else 0.0; ext = min(1.0, max(0.0, (t - 0.12) / 0.12)) * (1 - min(1.0, max(0.0, (t - 0.55) / 0.15))); sq = 0.03 * (max(0.0, 1 - abs(t - 0.1) / 0.1) + max(0.0, 1 - abs(t - 0.78) / 0.1))
        shift("Hips", (0, 0, 0.42 * j - sq)); turn("Hips", fx=-16 * ext + 14 * max(0.0, (t - 0.5) / 0.2) * (t < 0.7)); turn("Head", fx=6 * ext)
        for s, g in (("Left", 1), ("Right", -1)):
            for b, tgt in ((s + "UpLeg", Vector((g * 0.25, 0.75, -0.6))), (s + "Leg", Vector((g * 0.1, 0.8, -0.6))), (s + "Foot", Vector((0, 0.9, -0.45)))): aim(b, R0[b].lerp(tgt.normalized(), ext))          # hind legs straighten out behind
            aim(s + "Arm", R0[s + "Arm"].lerp(Vector((g * 0.3, -0.5, -0.8)).normalized(), 0.6 * ext)); aim(s + "ForeArm", R0[s + "ForeArm"].lerp(Vector((g * 0.1, -0.7, -0.7)).normalized(), 0.6 * ext))
    bake("Frog_Hop", hop, 30, jump_height_full_size_mm=420)
elif NAME == "Bat":
    def flap(t):
        shift("Hips", (0, 0, 1.0 - 0.06 * sin(2 * pi * t - 0.5))); BP = float(os.environ.get("BAT_PITCH", 60)); turn("Hips", fx=BP); turn("neck", fx=-BP * 0.45); turn("Head", fx=-BP * 0.45)
        for s, g in (("Left", 1), ("Right", -1)):
            turn(s + "Arm", fx=-BP); turn(s + "Arm", ry=-g * 36 * sin(2 * pi * t)); turn(s + "ForeArm", ry=-g * 16 * sin(2 * pi * t - 0.8))
            for k in (2, 3, 4, 5): turn(s + "Finger%d" % k, ry=-g * 9 * sin(2 * pi * t - 1.4))
            turn(s + "UpLeg", fx=25 * (1 if BP > 0 else -1))
    bake("Bat_Flap", flap, 14, fly_height_full_size_mm=1000)
else: raise SystemExit("no actions written for " + NAME)
reset(); rig["actions"] = json.dumps(FACTS); first = list(FACTS)[0]; rig.animation_data.action = bpy.data.actions[first]; bpy.ops.wm.save_as_mainfile(filepath=out, compress=True)
if PROOF:
    from shapekit import stage
    os.makedirs(PROOF, exist_ok=True); rig.hide_render = True; shot, objs = stage(res=(640, 460)); scn.cycles.samples = 20; ad = rig.animation_data
    for o in bpy.data.objects:
        if o.type == 'ARMATURE': o.hide_render = True
    for an, d in FACTS.items():
        act = bpy.data.actions[an]; ad.action = act
        if getattr(act, "slots", None) and len(act.slots): ad.action_slot = act.slots[0]
        for j, f in enumerate((int(d["frames"] * 0.25), int(d["frames"] * 0.75))):
            scn.frame_set(f); upd(); P = mesh_pts(); c = (P.min(0) + P.max(0)) / 2; sz = float((P.max(0) - P.min(0)).max()); shot(os.path.join(PROOF, "%s_%d.png" % (an, j)), 50, (c[0], c[1], max(c[2], 0.1)), sz * 2.1 + 1.2, 0.30)
print("DONE")
