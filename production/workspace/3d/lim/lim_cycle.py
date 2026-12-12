"""Build a roadster bicycle fitted to Uncle Lim, seat him on it and animate cycling on the spot.
The bicycle is made of simple tubes (frame, fork, bars, mudguards), two spoked wheels, a crank with chainring, two
pedals, a saddle, a front basket, a lamp and a bell, after the teacher's paintings (dark frame, brown saddle, wicker
basket). Fit: the saddle height is solved so the leg is 95% straight at the bottom of the pedal stroke; the grips are
placed 93% of an arm's length from the shoulders. Each frame the legs are solved onto the pedals and the arms onto
the grips (two-bone solve, knee forward, elbow down). Front is -y, his left is +x.
Usage: python3 -I lim_cycle.py IN.blend OUT.blend   (env: FRAMES=32 per pedal turn, TURNS=2, LEAN=14)"""
import bpy, bmesh, sys, math, os, numpy as np
from mathutils import Vector, Matrix
src, out = sys.argv[-2:]; E_ = os.environ.get; N = int(E_("FRAMES", "32")); TURNS = int(E_("TURNS", "2")); LEAN = float(E_("LEAN", "14"))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
for o in list(bpy.data.objects):
    if o.name.startswith("Icosphere") or o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); MW = rig.matrix_world; MWi = MW.inverted()
def upd(): bpy.context.view_layer.update()
def head(n): return MW @ rig.pose.bones[n].head
def aim(name, d):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (MW.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R = (MWi.to_3x3() @ q.to_matrix() @ MW.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def turn(name, fx=0, ry=0, tz=0):
    pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
def reset():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd()
# ---- the rider's own measurements, at rest
reset(); Lu = (head("LeftLeg") - head("LeftUpLeg")).length; Ll = (head("LeftFoot") - head("LeftLeg")).length; ank = head("LeftFoot"); ball = head("LeftToeBase"); footdir = (ball - ank).normalized()
hl = math.hypot(ball.x - ank.x, ball.y - ank.y); footdir = Vector((0, -hl, ball.z - ank.z)).normalized(); ANK_OFF = Vector((0, hl, ank.z - ball.z)); BALL_H = ball.z; La = (head("LeftForeArm") - head("LeftArm")).length; Lf = (head("LeftHand") - head("LeftForeArm")).length; hipx = abs(head("LeftUpLeg").x)
from mathutils.bvhtree import BVHTree
bvh0 = BVHTree.FromPolygons([body.matrix_world @ v.co for v in body.data.vertices], [tuple(p.vertices) for p in body.data.polygons]); hit = bvh0.ray_cast(Vector((0, head("Hips").y, 0.02)), Vector((0, 0, 1)))          # straight up between the legs: the first skin met is the crotch
crotch = hit[0].z if hit[0] is not None else head("Hips").z - 0.1; C_OFF = head("Hips").z - crotch
print("RIDER: thigh %.0f mm, shin %.0f mm, upper arm %.0f mm, forearm %.0f mm, hip joints %.0f mm either side, crotch %.0f mm below the hip bone, ball of foot %.0f mm above the sole" % (Lu * 1000, Ll * 1000, La * 1000, Lf * 1000, hipx * 1000, C_OFF * 1000, BALL_H * 1000))
# ---- bicycle numbers (metres)
K = float(E_("BIKE_SCALE", "0.8")); R = 0.33 * K; BB = Vector((0, 0.10 * K, 0.29 * K)); CR = 0.16 * K;          # his legs are short for his height, so the bicycle is scaled to him
PX = max(0.115, hipx + 0.01); SLOPE = 0.32
def saddle_xyz(z): return Vector((0, BB.y + (z - BB.z) * SLOPE, z))
def pedal(phi, side): s = 1 if side == "Left" else -1; p = phi if side == "Left" else phi + math.pi; return BB + Vector((s * PX, -CR * math.sin(p), CR * math.cos(p)))
def two_bone(H, A, l1, l2, pole):
    v = A - H; d = min(v.length, 0.999 * (l1 + l2)); u = v.normalized(); a = (l1 * l1 - l2 * l2 + d * d) / (2 * d); h = math.sqrt(max(l1 * l1 - a * a, 0.0)); p = pole - u * pole.dot(u); p = p.normalized() if p.length > 1e-6 else Vector((0, -1, 0)); return H + u * a + p * h, v.length / (l1 + l2)
def seat(sz, lean, rock=0.0):
    reset(); turn("Hips", fx=-lean, ry=rock); pb = rig.pose.bones["Hips"]; M = pb.matrix.copy(); M.translation = MWi @ (saddle_xyz(sz) + Vector((0, float(E_("SEAT_BACK", "0.05")), C_OFF - 0.012))); pb.matrix = M; upd()
    turn("neck", fx=lean * 0.45); turn("Head", fx=lean * 0.35)
def legs(phi):
    ext = []
    for side, s in (("Left", 1), ("Right", -1)):
        H = head(side + "UpLeg"); A = pedal(phi, side) + Vector((0, 0, 0.012)) + ANK_OFF; K, e = two_bone(H, A, Lu, Ll, Vector((s * 0.12, -1, 0.15))); ext.append(e)
        aim(side + "UpLeg", K - H); aim(side + "Leg", A - head(side + "Leg")); aim(side + "Foot", footdir)
    return ext
sz = 0.95
for _ in range(6):          # saddle height: the leg is 95% straight when its pedal is at the bottom
    seat(sz, LEAN); e = legs(math.pi)[0]; sz -= (e - 0.95) * (Lu + Ll) * 0.9
seat(sz, LEAN); legs(0.0); SH = {s: head(s + "Arm").copy() for s in ("Left", "Right")}; reach = 0.93 * (La + Lf); GX = 0.24
gd = Vector((0, -0.80, -0.60)).normalized(); GRIP = {}
for side, s in (("Left", 1), ("Right", -1)):
    S = SH[side]; dx = s * GX - S.x; t = math.sqrt(max(reach * reach - dx * dx, 0.01)); GRIP[side] = Vector((s * GX, S.y + gd.y * t, S.z + gd.z * t))
gy = (GRIP["Left"].y + GRIP["Right"].y) / 2; gz = (GRIP["Left"].z + GRIP["Right"].z) / 2; GRIP = {"Left": Vector((GX, gy, gz)), "Right": Vector((-GX, gy, gz))}
print("FIT: saddle top %.0f mm above the ground | grips %.0f mm above the ground, %.0f mm in front of the saddle, %.0f mm apart | lean %.0f degrees" % (sz * 1000, gz * 1000, (saddle_xyz(sz).y - gy) * 1000, 2 * GX * 1000, LEAN))
def arms():
    err = []
    for side, s in (("Left", 1), ("Right", -1)):
        S = head(side + "Arm"); Wt = GRIP[side] + Vector((0, 0.075, 0.035)); El, _ = two_bone(S, Wt, La, Lf, Vector((s * 0.35, 0.2, -1))); aim(side + "Arm", El - S); aim(side + "ForeArm", Wt - head(side + "ForeArm")); aim(side + "Hand", Vector((0, -1, -0.35)))
        err.append((head(side + "Hand") - Wt).length)
    return err
# ---- build the bicycle
def mat(name, rgb, rough=0.5, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal; return m
MATS = [mat("BikeFrame", (0.10, 0.11, 0.14), 0.35), mat("BikeTyre", (0.03, 0.03, 0.035), 0.8), mat("BikeSteel", (0.72, 0.74, 0.78), 0.3, 0.8), mat("BikeSaddle", (0.36, 0.20, 0.10), 0.6), mat("BikeBasket", (0.72, 0.50, 0.28), 0.8), mat("BikeLamp", (1.0, 0.92, 0.6), 0.2), mat("BikeGrip", (0.05, 0.05, 0.05), 0.7), mat("CupCoffee", (0.33, 0.18, 0.09), 0.35), mat("CupLid", (0.86, 0.88, 0.90), 0.2), mat("CupStraw", (0.80, 0.08, 0.08), 0.4)]
FR, TY, ST, SA, BA, LA, GR = range(7)
class Part:
    def __init__(self): self.bm = bmesh.new()
    def _mark(self, res, mi):
        for f in {f for v in res["verts"] for f in v.link_faces}:
            if f.tag is False: f.material_index = mi; f.tag = True; f.smooth = True
    def tube(self, a, b, r, mi, segs=10):
        a, b = Vector(a), Vector(b); d = b - a
        if d.length < 1e-6: return
        M = Matrix.Translation((a + b) / 2) @ Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4(); self._mark(bmesh.ops.create_cone(self.bm, cap_ends=True, segments=segs, radius1=r, radius2=r, depth=d.length, matrix=M), mi)
    def ball(self, c, sc, mi): M = Matrix.Translation(Vector(c)) @ Matrix.Diagonal((*sc, 1)); self._mark(bmesh.ops.create_uvsphere(self.bm, u_segments=20, v_segments=12, radius=1.0, matrix=M), mi)
    def box(self, c, sc, mi): M = Matrix.Translation(Vector(c)) @ Matrix.Diagonal((*sc, 1)); self._mark(bmesh.ops.create_cube(self.bm, size=1.0, matrix=M), mi)
    def ring(self, c, rad, r, mi, n=36, a0=0.0, a1=360.0, segs=8):
        c = Vector(c); pts = [c + Vector((0, rad * math.cos(math.radians(a0 + (a1 - a0) * k / n)), rad * math.sin(math.radians(a0 + (a1 - a0) * k / n)))) for k in range(n + 1)]
        for p, q in zip(pts, pts[1:]): self.tube(p, q, r, mi, segs)
    def make(self, name, origin=(0, 0, 0)):
        me = bpy.data.meshes.new(name); o = Vector(origin); bmesh.ops.translate(self.bm, verts=self.bm.verts[:], vec=-o); self.bm.to_mesh(me); self.bm.free()
        for m in MATS: me.materials.append(m)
        ob = bpy.data.objects.new(name, me); scn.collection.objects.link(ob); ob.location = o; return ob
RA = Vector((0, BB.y + 0.44 * K + 0.05, R)); SAD = saddle_xyz(sz); SC = saddle_xyz(sz - 0.12); HC = Vector((0, gy - 0.11, gz - 0.015)); HT = Vector((0, HC.y + 0.035, HC.z - 0.13)); HB = HT + Vector((0, -0.04, -0.14)); FA = Vector((0, HB.y - 0.13 * K - 0.04, R))
f = Part(); TW = 0.016
f.tube(BB, SC, TW, FR); f.tube(SC, SAD - Vector((0, 0, 0.03)), 0.011, ST); f.tube(SC + Vector((0, -0.01, -0.02)), HT, TW, FR); f.tube(HB + Vector((0, 0.01, 0.01)), BB, TW * 1.1, FR); f.tube(HB + Vector((0, 0.008, -0.02)), HT + Vector((0, -0.008, 0.03)), TW * 1.25, FR); f.tube(HT, HC, 0.012, ST)
for s in (1, -1):
    f.tube(BB + Vector((s * 0.03, 0, 0)), RA + Vector((s * 0.055, 0, 0)), 0.010, FR); f.tube(SC, RA + Vector((s * 0.055, 0, 0)), 0.009, FR); f.tube(HB + Vector((s * 0.02, 0, 0)), HB + Vector((s * 0.05, -0.02, -0.06)), 0.012, FR); f.tube(HB + Vector((s * 0.05, -0.02, -0.06)), FA + Vector((s * 0.05, 0, 0)), 0.011, FR)
    f.tube(HC, HC + Vector((s * 0.14, 0, 0.0)), 0.011, ST); f.tube(HC + Vector((s * 0.14, 0, 0)), Vector((s * GX, gy - 0.03, gz)), 0.011, ST); f.tube(Vector((s * GX, gy - 0.03, gz)), Vector((s * GX, gy + 0.09, gz)), 0.016, GR)
f.tube(BB + Vector((-0.09, 0, 0)), BB + Vector((0.09, 0, 0)), 0.022, FR); f.tube(RA + Vector((-0.07, 0, 0)), RA + Vector((0.07, 0, 0)), 0.008, ST); f.tube(FA + Vector((-0.065, 0, 0)), FA + Vector((0.065, 0, 0)), 0.008, ST)
f.ball(SAD + Vector((0, 0.015, -0.02)), (0.085, 0.135, 0.035), SA); f.ring(RA, R + 0.03, 0.012, FR, n=22, a0=-5, a1=165); f.ring(FA, R + 0.03, 0.012, FR, n=20, a0=25, a1=185)
f.tube(RA + Vector((0, 0, R + 0.03)), SC, 0.006, ST); bw, bd, bh = 0.30, 0.20, 0.17; BK = Vector((0, FA.y - 0.02, 2 * R + 0.06 + bh / 2))
for s in (1, -1):
    f.box(BK + Vector((s * bw / 2, 0, 0)), (0.012, bd, bh), BA); f.box(BK + Vector((0, s * bd / 2, 0)), (bw, 0.012, bh), BA)
f.box(BK + Vector((0, 0, -bh / 2)), (bw, bd, 0.012), BA); f.tube(BK + Vector((0, bd / 2, -0.03)), HT + Vector((0, -0.02, 0.0)), 0.007, ST); f.tube(BK + Vector((0, 0, -bh / 2)), FA + Vector((0.05, 0, 0)), 0.005, ST); f.tube(BK + Vector((0, 0, -bh / 2)), FA + Vector((-0.05, 0, 0)), 0.005, ST)
f.tube(HB + Vector((0, -0.05, 0.0)), HB + Vector((0, -0.10, 0.0)), 0.032, ST); f.tube(HB + Vector((0, -0.10, 0.0)), HB + Vector((0, -0.105, 0.0)), 0.028, LA); f.ball(HC + Vector((0.10, 0.0, 0.03)), (0.024, 0.024, 0.018), ST)
cgx = -0.055; cr_ = 0.09 * K + 0.008; f.tube(BB + Vector((cgx, 0, cr_)), RA + Vector((cgx, 0, 0.034)), 0.004, TY, 6); f.tube(BB + Vector((cgx, 0, -cr_)), RA + Vector((cgx, 0, -0.034)), 0.004, TY, 6); f.tube(RA + Vector((cgx - 0.004, 0, 0)), RA + Vector((cgx + 0.004, 0, 0)), 0.036, ST, 16)
frame = f.make("Bike_Frame")
if E_("CUP", "1") == "1":          # his iced coffee stands in the basket: a tapered cup, a pale lid and a red straw
    c_ = Part(); base = BK + Vector((0.07, 0.01, -bh / 2 + 0.008)); ch = 0.115
    for k in range(6): c_.tube(base + Vector((0, 0, ch * k / 6)), base + Vector((0, 0, ch * (k + 1) / 6)), 0.030 + 0.012 * (k + 0.5) / 6, 7, 20)
    c_.tube(base + Vector((0, 0, ch)), base + Vector((0, 0, ch + 0.006)), 0.045, 8, 20); c_.ball(base + Vector((0, 0, ch + 0.006)), (0.040, 0.040, 0.022), 8); c_.tube(base + Vector((0.005, 0, ch * 0.5)), base + Vector((0.03, -0.005, ch + 0.075)), 0.0045, 9, 8); cup = c_.make("Lim_Cup")

def wheel(name, axle):
    w = Part(); c = Vector((0, 0, 0)); w.ring(c, R - 0.02, 0.02, TY, n=40); w.ring(c, R - 0.045, 0.009, ST, n=40, segs=6); w.tube((-0.04, 0, 0), (0.04, 0, 0), 0.022, ST)
    for k in range(16):
        a = 2 * math.pi * k / 16; w.tube((0.03 * (1 if k % 2 else -1), 0.02 * math.cos(a), 0.02 * math.sin(a)), (0, (R - 0.045) * math.cos(a + 0.12), (R - 0.045) * math.sin(a + 0.12)), 0.0025, ST, 5)
    ob = w.make(name); ob.location = axle; return ob
wf = wheel("Bike_WheelFront", FA); wr = wheel("Bike_WheelRear", RA)
c = Part(); c.tube((cgx - 0.004, 0, 0), (cgx + 0.004, 0, 0), 0.09 * K + 0.01, ST, 28); c.tube((PX - 0.035, 0, 0), (PX - 0.035, 0, CR), 0.011, ST); c.tube((-PX + 0.035, 0, 0), (-PX + 0.035, 0, -CR), 0.011, ST); crank = c.make("Bike_Crank"); crank.location = BB
peds = {}
for side, s in (("Left", 1), ("Right", -1)):
    p = Part(); p.box((0, 0, 0), (0.095, 0.075, 0.022), GR); p.tube((-s * 0.06, 0, 0), (0, 0, 0), 0.006, ST, 6); peds[side] = p.make("Bike_Pedal" + side)
print("BIKE: wheels %.0f mm across, wheelbase %.0f mm, saddle %.0f mm, handlebar %.0f mm, basket top %.0f mm above the ground | crank %.0f mm, pedals %.0f mm either side" % (2 * R * 1000, (RA.y - FA.y) * 1000, sz * 1000, gz * 1000, (BK.z + bh / 2) * 1000, CR * 1000, PX * 1000))
# ---- animate
T = N * TURNS; scn.frame_start, scn.frame_end = 1, T; scn.render.fps = 24; st = []
for o in (crank, wf, wr): o.rotation_mode = 'XYZ'
for fr in range(1, T + 2):
    t = (fr - 1) / N; phi = 2 * math.pi * t; seat(sz, LEAN, rock=1.6 * math.sin(phi)); ex = legs(phi); er = arms(); turn("Head", tz=0)
    for pb in rig.pose.bones: pb.keyframe_insert("rotation_quaternion", frame=fr)
    rig.pose.bones["Hips"].keyframe_insert("location", frame=fr)
    crank.rotation_euler = (phi, 0, 0); crank.keyframe_insert("rotation_euler", frame=fr)
    for o in (wf, wr): o.rotation_euler = (phi * 2.0, 0, 0); o.keyframe_insert("rotation_euler", frame=fr)
    fe = []
    for side in ("Left", "Right"):
        peds[side].location = pedal(phi, side); peds[side].keyframe_insert("location", frame=fr); bl = head(side + "ToeBase"); fe.append((Vector((bl.x, bl.y, bl.z - BALL_H)) - (pedal(phi, side) + Vector((0, 0, 0.012)))).length)
    kn = [math.degrees((head(s + "Leg") - head(s + "UpLeg")).angle(head(s + "Foot") - head(s + "Leg"))) for s in ("Left", "Right")]
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); me = ev.to_mesh(); zmin = min((ev.matrix_world @ v.co).z for v in me.vertices); ev.to_mesh_clear()
    st.append((max(ex), min(ex), max(fe), max(er), max(kn), min(kn), zmin))
S_ = np.array(st)
print("CYCLING: one pedal turn %d frames = %.2f s at 24 per second, %d turns | leg at most %.0f%% straight, at least %.0f%% | knee bends %.0f to %.0f degrees | ball of foot off the pedal by at most %.0f mm | wrist off the grip by at most %.0f mm | lowest point of his body %.0f mm above the ground" % (N, N / 24, TURNS, 100 * S_[:, 0].max(), 100 * S_[:, 1].min(), S_[:, 5].min(), S_[:, 4].max(), S_[:, 2].max() * 1000, S_[:, 3].max() * 1000, S_[:, 6].min() * 1000))
if rig.animation_data and rig.animation_data.action: rig.animation_data.action.name = "Lim_Cycling"
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
