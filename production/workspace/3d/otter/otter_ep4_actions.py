"""Check clip of the otters' three actions for Adventure S1 EP4, 2.5 seconds each at 24 pictures per second:
A (frames 0-59) the pup clings to a floating log, frightened; B (60-119) the mother calls for it from the bank;
C (120-179) the reunion: the pup hops to her and they hug. Every part has a blink. Faces are composed from the sticker
layers in FACES_DIR and swapped on each otter's FaceSticker picture.
Usage: python3 -I otter_ep4_actions.py PUP_faced.blend MUM_faced.blend FACES_DIR OUTDIR     env ONLY (frame list)"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector, Matrix, Euler
from PIL import Image
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("otter_ep4_actions.py")); pupf, mumf, faces, out = sys.argv[i0 + 1:i0 + 5]; os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def load(path):
    with bpy.data.libraries.load(path) as (df, dt): dt.objects = list(df.objects)
    for o in dt.objects:
        if o and o.type not in ('CAMERA', 'LIGHT'): scn.collection.objects.link(o)
    rig = next(o for o in dt.objects if o and o.type == 'ARMATURE'); body = next(o for o in dt.objects if o and o.name.split(".")[0].endswith("_Body")); rig.hide_render = True
    tx = next(nd for m in body.data.materials if m and m.use_nodes for nd in m.node_tree.nodes if nd.name == "FaceSticker"); root = next((o for o in dt.objects if o and o.name.split(".")[0].endswith("_Root")), None); SC[rig] = root.scale.x if root else 1.0; return rig, body, tx.image
SC = {}; PUP = load(pupf); MUM = load(mumf); SP, SM = SC[PUP[0]], SC[MUM[0]]          # the approved sizes are set by a root object's scale: every distance below is multiplied by it
print("SIZES: pup scale %.3f, mother scale %.3f" % (SP, SM))
def upd(): bpy.context.view_layer.update()
def aim(rig, name, d):
    MW = rig.matrix_world; MWi = MW.inverted(); pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (MW.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    Rm = (MWi.to_3x3() @ q.to_matrix() @ MW.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M; upd()
def turn(rig, name, fx=0, ry=0, tz=0):
    MW = rig.matrix_world; MWi = MW.inverted(); pb = rig.pose.bones[name]; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    Rm = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M; upd()
def reset(rig):
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd()
def place(rig, loc, rot=(0, 0, 0)): rig.location = Vector(loc) / SC[rig]; rig.rotation_euler = Euler([math.radians(a) for a in rot]); upd()
cache = {}
def face(who, e="open", m="smile", b="neutral"):
    name = "OtterPup" if who is PUP else "OtterMum"; key = (name, e, m, b)
    if key not in cache:
        L = lambda k, n: Image.open(os.path.join(faces, "%s_%s_%s.png" % (name, k, n))).convert("RGBA"); c = L("brow", b); c.alpha_composite(L("mouth", m)); c.alpha_composite(L("eyes", e)); cache[key] = (np.asarray(c).astype(np.float32)[::-1] / 255).ravel()
    who[2].pixels.foreach_set(cache[key]); who[2].update()
def blink(g, at, e): return "half" if g in (at, at + 3) else "closed" if g in (at + 1, at + 2) else e
def mat(name, rgb, rough=0.8):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; return m
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0)); ground = bpy.context.object; ground.data.materials.append(mat("Bank", (0.42, 0.62, 0.36)))
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0)); water = bpy.context.object; water.data.materials.append(mat("FloodWater", (0.42, 0.50, 0.42), 0.15))       # muddy flood water
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.2, depth=1.9, location=(0, 0, 0), rotation=(math.radians(90), 0, 0)); log = bpy.context.object; bpy.ops.object.shade_smooth(); lm = mat("Log", (0.33, 0.21, 0.12), 0.9)
nz = lm.node_tree.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 14; bp = lm.node_tree.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.6; lm.node_tree.links.new(nz.outputs["Fac"], bp.inputs["Height"]); lm.node_tree.links.new(bp.outputs["Normal"], lm.node_tree.nodes["Principled BSDF"].inputs["Normal"]); log.data.materials.append(lm)
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 50
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(50), 0, math.radians(30)); sun.data.energy = 2.2; sun.data.angle = math.radians(14)
w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.72, 0.78, 0.84, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 960; scn.render.resolution_y = 540
def look(loc, tgt): cam.location = loc; cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
sm = lambda p: p * p * (3 - 2 * max(0.0, min(1.0, p))) if 0 <= p <= 1 else (0.0 if p < 0 else 1.0)
FAR = (60, 0, 0)
only = [int(x) for x in os.environ["ONLY"].split(",")] if os.environ.get("ONLY") else range(180)
for f in only:
    reset(PUP[0]); reset(MUM[0]); pr, mr = PUP[0], MUM[0]
    if f < 60:                                               # A: the pup on the floating log
        g = f; ground.location = (0, 0, -5); water.location = (0, 0, 0); bob = 0.03 * math.sin(g / 60 * 4 * math.pi); roll = 4 * math.sin(g / 60 * 2 * math.pi); drift = -0.25 + 0.5 * g / 60
        log.scale = (SP, SP, SP); log.location = Vector((0, drift, 0.07 + bob)) * SP; log.rotation_euler = (math.radians(90), math.radians(roll), 0); place(mr, FAR)
        place(pr, Vector((0.02 * math.sin(g * 2.3), drift + 0.34, 0.40 + bob)) * SP, (78, roll + 1.5 * math.sin(g * 2.6), 0))          # lying along the log, belly down, shivering
        for n, s in (("Left", 1), ("Right", -1)):
            aim(pr, n + "Arm", (s * 0.75, -0.15, -0.65)); aim(pr, n + "ForeArm", (s * 0.15, -0.2, -1)); aim(pr, n + "Hand", (-s * 0.6, 0, -0.8))
            aim(pr, n + "UpLeg", (s * 0.8, 0.25, -0.55)); aim(pr, n + "Leg", (s * 0.15, 0.4, -0.9))
        turn(pr, "neck", fx=-28); turn(pr, "Head", fx=-40 + 4 * math.sin(g * 0.5), tz=12 * math.sin(g / 60 * 2 * math.pi))                  # head lifted, looking about for help
        for i, a in enumerate((-48, -20, -8, 0, 0)): turn(pr, "Tail%d" % (i + 1), fx=a, tz=6 * math.sin(g * 0.4 + i))
        face(PUP, blink(g, 40, "teary"), "open_small" if 14 <= g < 30 and (g // 3) % 2 == 0 else "sad", "sad"); look(Vector((2.3, drift - 3.1, 1.25)) * SP, Vector((0, drift, 0.42)) * SP)
    elif f < 120:                                            # B: the mother calls from the bank
        g = f - 60; ground.location = (0, 0, 0); water.location = (0, 0, -5); log.location = FAR; place(pr, FAR); call = 0.5 + 0.5 * math.sin(g / 60 * 6 * math.pi)
        place(mr, (0, 0, 0.012 * call * SM)); turn(mr, "Spine02", fx=6 + 5 * call); turn(mr, "Spine", fx=4)
        for n, s in (("Left", 1), ("Right", -1)): aim(mr, n + "Arm", (s * 0.80, -0.45, -0.30)); aim(mr, n + "ForeArm", (-s * 0.50, -0.40, 0.80)); aim(mr, n + "Hand", (-s * 0.25, -0.45, 0.85))      # hands cupped beside her mouth, below her eyes. APPROVED by the teacher ("yes the latest bend are good"); the first try, with the arms over her head, was rejected
        turn(mr, "neck", tz=12 * math.sin(g / 60 * 2 * math.pi)); turn(mr, "Head", tz=20 * math.sin(g / 60 * 2 * math.pi), fx=-6 * call)
        for i in range(5): turn(mr, "Tail%d" % (i + 1), tz=5 * math.sin(g * 0.3 + i * 0.6))
        face(MUM, blink(g, 30, "open"), "open_wide" if call > 0.55 else "open_small", "sad"); look(Vector((1.9, -5.4, 1.45)) * SM, Vector((0, 0, 0.9)) * SM)
    else:                                                    # C: the reunion
        g = f - 120; ground.location = (0, 0, 0); water.location = (0, 0, -5); log.location = FAR; run = sm(g / 28); hug = sm((g - 26) / 10); sway = math.sin((g - 30) / 30 * 2 * math.pi) if g > 30 else 0
        GAP = float(os.environ.get("HUG_GAP", 0.80 if SP != SM else 0.60)) * (SP + SM) / 2; mx_ = 0.52 * SM; px_ = -1.7 * SM + (mx_ - GAP + 1.7 * SM) * run; hop = 0.07 * SP * abs(math.sin(g / 28 * 5 * math.pi)) * (1 - hug) * (run < 1); LOW = float(os.environ.get("HUG_LOW", 1.0 if SP != SM else 0.0)) * hug          # LOW: how much further down the mother reaches, for a pup that is small beside her
        place(mr, (mx_, 0, 0), (0, 0, -55)); place(pr, (px_, -0.05 * SP, hop), (0, 0, 55))      # both turned part-way to the camera, so their sticker faces show (seen from the side a sticker face is edge-on)
        turn(mr, "Spine02", ry=-(8 + 10 * hug + 14 * LOW) + 2 * sway); turn(mr, "Spine", ry=-(6 + 10 * LOW) * hug); turn(mr, "Head", ry=-(18 + 10 * LOW) * hug)
        for n, s in (("Left", 1), ("Right", -1)):            # mother's arms: open wide, then close round the pup
            yo = -s * (0.75 - 0.5 * hug); aim(mr, n + "Arm", (-0.7, yo, 0.25 - 0.75 * hug - 0.6 * LOW)); aim(mr, n + "ForeArm", (-0.9, yo * (1 - 0.8 * hug), -0.2 - 0.4 * hug - 0.5 * LOW)); aim(mr, n + "Hand", (-0.9, -yo * 0.3 * hug, -0.5))
        st = math.sin(g / 28 * 5 * math.pi) * (1 - hug) * (run < 1)
        turn(pr, "LeftUpLeg", ry=-28 * st); turn(pr, "RightUpLeg", ry=28 * st); turn(pr, "Spine02", ry=6 * (1 - hug) - 2 * sway)
        for n, s in (("Left", 1), ("Right", -1)):            # pup's arms: reaching forward while it hops, then up round its mother
            yo = s * (0.45 - 0.2 * hug); aim(pr, n + "Arm", (0.75, yo, 0.25 + 0.35 * hug + 0.5 * LOW)); aim(pr, n + "ForeArm", (0.9, yo * 0.6, 0.35 + 0.3 * hug + 0.5 * LOW)); aim(pr, n + "Hand", (0.9, -yo * 0.3 * hug, 0.4))
        turn(pr, "Head", ry=-10 - 12 * hug - 14 * LOW, tz=14 * hug); turn(mr, "Head", tz=-12 * hug)                    # the pup looks up at her; she looks down at it
        for i in range(5): turn(pr, "Tail%d" % (i + 1), tz=18 * math.sin(g * 0.9 + i * 0.5)); turn(mr, "Tail%d" % (i + 1), tz=7 * math.sin(g * 0.35 + i * 0.5))
        if g < 26: face(PUP, "open" if g < 6 else "happy", "open_wide", "raised"); face(MUM, "surprised" if g < 10 else blink(g, 18, "open"), "oh" if g < 10 else "open_wide", "raised")
        else: face(PUP, "happy" if g < 44 else blink(g, 50, "open"), "big_smile", "neutral"); face(MUM, blink(g, 40, "teary") if g < 46 else "happy", "big_smile", "raised" if g < 46 else "neutral")
        look(Vector((-0.2, -5.6, 1.5)) * SM, Vector((-0.15, 0, 0.72)) * SM)
    if f in (150, 165) or (os.environ.get("MEASURE") and f >= 150):          # the hug: are any arm points inside the other otter's body? (rays forward and sideways: odd both ways = inside)
        from mathutils.bvhtree import BVHTree
        def ptsf(o):
            dg = bpy.context.evaluated_depsgraph_get(); ev = o.evaluated_get(dg); m_ = ev.to_mesh(); P_ = [ev.matrix_world @ v.co for v in m_.vertices]; F_ = [tuple(q.vertices) for q in m_.polygons]; ev.to_mesh_clear(); return P_, F_
        res = []
        for a_, b_, nm_ in ((MUM, PUP, "mother's arms in the pup"), (PUP, MUM, "pup's arms in the mother")):
            Pa, _ = ptsf(a_[1]); Pb, Fb = ptsf(b_[1]); bv = BVHTree.FromPolygons(Pb, Fb); gn_ = {g_.index: g_.name for g_ in a_[1].vertex_groups}; n_in = 0; deep = 0.0
            for v in a_[1].data.vertices:
                if not v.groups or gn_[max(v.groups, key=lambda q: q.weight).group] not in ("LeftForeArm", "RightForeArm", "LeftHand", "RightHand"): continue
                odd = []
                for dv in (Vector((0, -1, 0)), Vector((1, 0, 0)), Vector((0, 0, 1))):
                    c_, o2 = 0, Pa[v.index].copy()
                    while c_ < 12:
                        loc, nor, idx, dist = bv.ray_cast(o2, dv)
                        if loc is None: break
                        c_ += 1; o2 = loc + dv * 1e-5
                    odd.append(c_ % 2)
                if all(odd): n_in += 1; deep = max(deep, bv.find_nearest(Pa[v.index])[3])
            res.append("%s: %d points, deepest %.0f mm" % (nm_, n_in, deep * 1000))
        print("HUG frame %d: " % f + "; ".join(res))
    if os.environ.get("MEASURE"): continue
    upd(); scn.render.filepath = os.path.join(out, "f_%03d.png" % f); bpy.ops.render.render(write_still=True)
print("DONE")
