"""TEST: a fruit bat (flying fox) built here from shapes, no credits, for Adventure S1 EP4 ("is a bat a bird?").
Body, golden mantle, fox-like head with a long snout, and legs are ellipsoids joined into one skin by a voxel remesh;
fur colour is painted per point. Faceless: eyes, eyebrows and mouth are stickers (bat_face.py); the nose, ears and
claws are solid. Each wing is an arm, a forearm, a thumb claw and four long fingers, with a thin skin (membrane)
stretched between the fingers and down to the ankle: the lesson's point is that a bat's wing is skin over finger
bones, not feathers. Skeleton: Hips, Chest, neck, Head, legs, and per wing Arm, ForeArm, Finger2 to Finger5; every
point of the membrane follows the finger (or the body) it is attached to, so the wing folds like an umbrella.
Usage: python3 -I bat_build.py OUT.blend OUTDIR [PIP.blend]"""
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector
args = sys.argv[next(i for i, a_ in enumerate(sys.argv) if a_.endswith("bat_build.py")) + 1:]; dst, out = args[0], args[1]; pipf = args[2] if len(args) > 2 else None; os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def ell(c, r, rot=None, seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=1, location=c); o = bpy.context.object; o.scale = r if hasattr(r, "__len__") else (r, r, r)
    if rot: o.rotation_euler = [math.radians(a) for a in rot]
    return o
def mat(name, rgb, rough=0.7, attr=None, two=False):
    m_ = bpy.data.materials.new(name); m_.use_nodes = True; b = m_.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; m_.use_backface_culling = False
    if attr:
        a = m_.node_tree.nodes.new("ShaderNodeAttribute"); a.attribute_name = attr; m_.node_tree.links.new(a.outputs["Color"], b.inputs["Base Color"])
        nz = m_.node_tree.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 240; bp = m_.node_tree.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.14; m_.node_tree.links.new(nz.outputs["Fac"], bp.inputs["Height"]); m_.node_tree.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m_
parts = []; A = parts.append
A(ell((0, 0.00, 0.62), (0.19, 0.17, 0.27))); A(ell((0, 0.01, 0.50), (0.20, 0.18, 0.17)))                 # body, tummy
A(ell((0, -0.01, 0.86), (0.205, 0.175, 0.15)))                                                          # the furry mantle round the neck and shoulders
A(ell((0, -0.04, 1.11), (0.235, 0.215, 0.205)))                                                         # head
A(ell((0, -0.20, 1.065), (0.090, 0.130, 0.080))); A(ell((0, -0.29, 1.055), (0.062, 0.060, 0.058)))      # the long fox-like snout
for s in (-1, 1):
    A(ell((s * 0.090, -0.01, 0.36), (0.075, 0.075, 0.13))); A(ell((s * 0.095, -0.02, 0.21), (0.050, 0.055, 0.10))); A(ell((s * 0.10, -0.07, 0.10), (0.050, 0.085, 0.040)))      # thigh, shin, foot
    A(ell((s * 0.165, 0.0, 0.93), (0.075, 0.07, 0.075)))                                                # shoulder
bpy.ops.object.select_all(action='DESELECT')
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); body = bpy.context.object; body.name = "Bat_Body"; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
m = body.modifiers.new("R", 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = 0.010; bpy.ops.object.modifier_apply(modifier="R")
m = body.modifiers.new("S", 'SMOOTH'); m.factor = 0.8; m.iterations = 12; bpy.ops.object.modifier_apply(modifier="S")
m = body.modifiers.new("D", 'DECIMATE'); m.ratio = 0.4; bpy.ops.object.modifier_apply(modifier="D"); bpy.ops.object.shade_smooth()
me = body.data; P = np.array([v.co[:] for v in me.vertices]); N = np.array([v.normal[:] for v in me.vertices])
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def blob(c, r): return np.sqrt((((P - np.array(c)) / np.array(r)) ** 2).sum(1))
BROWN = np.array([0.075, 0.045, 0.035]); GOLD = np.array([0.50, 0.24, 0.045]); MUZ = np.array([0.035, 0.025, 0.025]); BELLY = np.array([0.14, 0.085, 0.06])
col = np.tile(BROWN, (len(P), 1)); be = (1 - ss(0.8, 1.15, blob((0, -0.12, 0.58), (0.15, 0.12, 0.24)))) * ss(0.0, 0.5, -N[:, 1]); col = col * (1 - be[:, None]) + BELLY * be[:, None]
mn = 1 - ss(0.85, 1.15, blob((0, 0.0, 0.88), (0.24, 0.21, 0.17))); hb = (1 - ss(0.8, 1.1, blob((0, 0.10, 1.12), (0.20, 0.16, 0.19)))) * ss(0.0, 0.4, N[:, 1]); g = np.clip(np.maximum(mn, hb), 0, 1); col = col * (1 - g[:, None]) + GOLD * g[:, None]      # golden mantle and back of the head
mz = 1 - ss(0.9, 1.3, blob((0, -0.26, 1.06), (0.10, 0.13, 0.085))); col = col * (1 - mz[:, None]) + MUZ * mz[:, None]
ft = ss(0.16, 0.10, P[:, 2]); col = col * (1 - ft[:, None]) + MUZ * ft[:, None]
ca = me.color_attributes.new("Fur", 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set("color", np.c_[col, np.ones(len(P))].ravel()); body.data.materials.append(mat("BatFur", tuple(BROWN), 0.9, "Fur"))
extra = []
def add(o, m_, name, bone): o.name = name; o.data.materials.append(m_); bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.shade_smooth(); o["bone"] = bone; extra.append(o); return o
DARK = mat("BatDark", (0.03, 0.022, 0.022), 0.5); EARIN = mat("EarInside", (0.30, 0.14, 0.12), 0.8); SKINM = mat("WingSkin", (0.055, 0.035, 0.032), 0.65); BONEM = mat("WingFinger", (0.10, 0.06, 0.05), 0.6)
add(ell((0, -0.345, 1.075), (0.036, 0.026, 0.028)), DARK, "Bat_Nose", "Head")
for s in (-1, 1):
    bpy.ops.mesh.primitive_cone_add(vertices=20, radius1=0.085, radius2=0.006, depth=0.26, location=(s * 0.155, 0.02, 1.37), rotation=(math.radians(-6), math.radians(s * 14), 0)); o = bpy.context.object; o.scale = (1, 0.45, 1); add(o, mat("BatEar" + str(s), tuple(BROWN), 0.9), "Bat_Ear", "Head")
    bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=0.055, radius2=0.004, depth=0.19, location=(s * 0.155, -0.012, 1.355), rotation=(math.radians(-6), math.radians(s * 14), 0)); o = bpy.context.object; o.scale = (1, 0.30, 1); add(o, EARIN, "Bat_EarInside", "Head")
    for k in (-1, 0, 1): add(ell((s * 0.10 + k * 0.028, -0.150, 0.075), (0.010, 0.030, 0.012), (-25, 0, 0)), DARK, "Bat_Claw", ("Left" if s > 0 else "Right") + "Foot")
# ---- wings: arm, forearm, thumb claw, four fingers, and the skin between them
def wing_pts(s):
    d = _wing_raw(s); S_ = d["S"]; K = float(os.environ.get("WING_SCALE", 0.72)); d["E"] = S_ + (d["E"] - S_) * K; d["W"] = S_ + (d["W"] - S_) * K; d["F"] = [S_ + (f - S_) * K for f in d["F"]]; return d
def _wing_raw(s):
    return dict(S=Vector((s * 0.19, 0.03, 0.93)), E=Vector((s * 0.56, 0.04, 1.06)), W=Vector((s * 0.98, 0.03, 0.99)), A=Vector((s * 0.105, 0.03, 0.20)),
                F=[Vector((s * 1.86, 0.03, 1.12)), Vector((s * 1.72, 0.03, 0.52)), Vector((s * 1.30, 0.03, 0.20)), Vector((s * 0.80, 0.03, 0.12))])
def tube(a, b, r0, r1, m_, name, bone):
    d = b - a; bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=r0, radius2=r1, depth=d.length, location=(a + b) / 2); o = bpy.context.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); return add(o, m_, name, bone)
membranes = []
for s in (-1, 1):
    SD = "Left" if s > 0 else "Right"; w = wing_pts(s)
    tube(w["S"], w["E"], 0.045, 0.034, mat("BatArm" + SD, tuple(BROWN), 0.9), "Bat_Arm", SD + "Arm"); tube(w["E"], w["W"], 0.032, 0.022, BONEM, "Bat_ForeArm", SD + "ForeArm"); add(ell(w["E"], 0.040), BONEM, "Bat_Elbow", SD + "ForeArm"); add(ell(w["W"], 0.030), BONEM, "Bat_Wrist", SD + "ForeArm")
    tube(w["W"], w["W"] + Vector((s * 0.02, -0.02, 0.13)), 0.016, 0.003, DARK, "Bat_ThumbClaw", SD + "ForeArm")
    for i, tip in enumerate(w["F"]): tube(w["W"], tip, 0.016, 0.006, BONEM, "Bat_Finger", SD + "Finger%d" % (i + 2))
    bm = bmesh.new(); dl = bm.verts.layers.deform.verify(); names = []
    def gid(n):
        if n not in names: names.append(n)
        return names.index(n)
    def ray(a, b, bone, n=8, sag=0.0): return [(a + (b - a) * (k / n) + Vector((0, 0.012, 0)), bone) for k in range(n + 1)]
    rays = [ray(w["W"], t, SD + "Finger%d" % (i + 2)) for i, t in enumerate(w["F"])]
    def strip(ra, rb):
        va = [bm.verts.new(p) for p, _ in ra]; vb = [bm.verts.new(p) for p, _ in rb]
        for v, (_, bn) in zip(va + vb, ra + rb):
            for n_ in (bn if isinstance(bn, tuple) else (bn,)): v[dl][gid(n_)] = 1.0 / (len(bn) if isinstance(bn, tuple) else 1)
        for k in range(len(ra) - 1):
            try: f = bm.faces.new((va[k], va[k + 1], vb[k + 1], vb[k])); f.smooth = True
            except ValueError: pass
    def mid(ra, rb, pull=0.15):          # a ray half-way between two fingers, its end pulled back towards the wrist: this gives the scalloped edge of a bat's wing
        o_ = ra[0][0]; return [(o_ + ((pa + pb) / 2 - o_) * (1 - pull * (k / (len(ra) - 1)) ** 2), (ba, bb)) for k, ((pa, ba), (pb, bb)) in enumerate(zip(ra, rb))]
    for i in range(3): mr = mid(rays[i], rays[i + 1]); strip(rays[i], mr); strip(mr, rays[i + 1])      # skin between the fingers
    inner = ray(w["E"], w["A"] + Vector((s * 0.02, 0, 0.0)), "Hips"); o_ = (w["W"] + w["E"]) / 2
    mr = [(o_ + ((pa + pb) / 2 - o_) * (1 - 0.16 * (k / 8) ** 2), (ba, bb)) for k, ((pa, ba), (pb, bb)) in enumerate(zip(rays[3], inner))]; strip(rays[3], mr); strip(mr, inner)                         # the big panel from the last finger to the body and ankle
    strip(ray(w["W"], w["E"], SD + "ForeArm", 4), ray(w["W"], w["E"] + Vector((0, 0, -0.001)), SD + "ForeArm", 4))
    tri = ray(w["E"], w["A"], "Hips"); arm_ = ray(w["E"], w["S"], SD + "Arm"); strip(arm_, tri)        # the panel between the upper arm and the body
    strip(ray(w["S"], w["E"] + (w["W"] - w["E"]) * 0.0, SD + "Arm", 4), ray(w["S"] + Vector((0, 0, 0.10)) * 0 + Vector((s * 0.0, 0, 0)), w["W"], SD + "ForeArm", 4)) if False else None
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.004); mm = bpy.data.meshes.new("Bat_Membrane" + SD); bm.to_mesh(mm); bm.free(); o = bpy.data.objects.new("Bat_Membrane" + SD, mm); scn.collection.objects.link(o); mm.materials.append(SKINM)
    for i, n_ in enumerate(names): o.vertex_groups.new(name=n_)
    sd = o.modifiers.new("Solid", 'SOLIDIFY'); sd.thickness = 0.006; membranes.append(o)
# ---- skeleton
ad = bpy.data.armatures.new("Bat_Skeleton"); rig = bpy.data.objects.new("Bat_Skeleton", ad); scn.collection.objects.link(rig); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(n, h, t, par=None, con=False, deform=True):
    b = ad.edit_bones.new(n); b.head = h; b.tail = t; b.use_deform = deform
    if par: b.parent = ad.edit_bones[par]; b.use_connect = con
bone("Hips", (0, 0.01, 0.42), (0, 0.01, 0.62)); bone("Chest", (0, 0.01, 0.62), (0, 0.0, 0.90), "Hips", True); bone("neck", (0, 0.0, 0.90), (0, -0.02, 1.00), "Chest", True); bone("Head", (0, -0.02, 1.00), (0, -0.04, 1.34), "neck", True)
for n, s in (("Left", 1), ("Right", -1)):
    w = wing_pts(s); bone(n + "UpLeg", (s * 0.09, 0.0, 0.44), (s * 0.092, -0.01, 0.27), "Hips"); bone(n + "Leg", (s * 0.092, -0.01, 0.27), (s * 0.098, -0.03, 0.12), n + "UpLeg", True); bone(n + "Foot", (s * 0.098, -0.03, 0.12), (s * 0.10, -0.16, 0.07), n + "Leg", True)
    bone(n + "Arm", w["S"], w["E"], "Chest", deform=False); bone(n + "ForeArm", w["E"], w["W"], n + "Arm", True, False)
    for i, tip in enumerate(w["F"]): bone(n + "Finger%d" % (i + 2), w["W"], tip, n + "ForeArm", deform=False)
bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
unw = sum(1 for v in body.data.vertices if sum(g.weight for g in v.groups) < 0.01)
for b_ in ad.bones: b_.use_deform = True
bpy.ops.object.select_all(action='DESELECT')
for o in extra:
    o.select_set(True); bpy.context.view_layer.objects.active = o
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in extra: o.vertex_groups.new(name=o["bone"]).add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')
bpy.context.view_layer.objects.active = extra[0]; bpy.ops.object.join(); pj = bpy.context.object; pj.name = "Bat_Parts"; pj.parent = rig; pj.modifiers.new("Armature", 'ARMATURE').object = rig
for o in membranes: o.parent = rig; md = o.modifiers.new("Armature", 'ARMATURE'); md.object = rig; bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_move_to_index(modifier="Armature", index=0)
ad.display_type = 'STICK'; rig.show_in_front = True; rig.hide_render = True
zs = [(o.matrix_world @ Vector(c)).z for o in [body, pj] + membranes for c in o.bound_box]; xs = [(o.matrix_world @ Vector(c)).x for o in membranes for c in o.bound_box]
print("BAT: body %d points (%d with no bone); parts %d points; membrane %d + %d points; %d bones; height %.0f mm; wingspan %.0f mm" % (len(P), unw, len(pj.data.vertices), len(membranes[0].data.vertices), len(membranes[1].data.vertices), len(ad.bones), max(zs) * 1000, (max(xs) - min(xs)) * 1000))
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.6; sun.data.angle = math.radians(12)
wd = bpy.data.worlds.new("W"); scn.world = wd; wd.use_nodes = True; wd.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); wd.node_tree.nodes["Background"].inputs[1].default_value = 1.0
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0)); g = bpy.context.object; g.data.materials.append(mat("Ground", (0.74, 0.8, 0.74), 0.9))
scn.render.engine = 'CYCLES'; scn.cycles.samples = 48; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 1100; scn.render.resolution_y = 700
def shot(name, ang, t, dist, el=0.10):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), el)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name); bpy.ops.render.render(write_still=True)
t = Vector((0, 0, 0.72))
for nm, ang in (("front", 0), ("quarter", 35), ("back", 180)): shot("bat_%s.png" % nm, ang, t, 6.6)
scn.render.resolution_x = 700; shot("bat_side.png", 90, t, 6.2); shot("bat_face.png", 14, Vector((0, -0.1, 1.10)), 2.6)
if pipf:
    with bpy.data.libraries.load(pipf) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]
    root = bpy.data.objects.new("PipRoot", None); scn.collection.objects.link(root)
    for o in dt.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        scn.collection.objects.link(o)
        if o.type == 'ARMATURE': o.hide_render = True
        if o.parent is None: o.parent = root
    root.location = (2.6, 0, 0); scn.render.resolution_x = 1400; shot("bat_with_pip.png", 6, Vector((1.0, 0, 0.85)), 11.5)
    for o in list(root.children_recursive) + [root]: bpy.data.objects.remove(o)
for o in (cam, sun, g): bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("DONE")
