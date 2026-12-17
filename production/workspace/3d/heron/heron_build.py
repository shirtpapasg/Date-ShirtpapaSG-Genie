"""TEST: a grey heron built here from shapes (no Higgsfield credits), for Adventure S1 EP4 (the ride on a heron's wing).
Body, S-shaped neck, head, thighs and folded wings are ellipsoids joined into one skin by a voxel remesh and smoothed;
plumage colour is painted per point by position (grey body, white head and neck, darker folded wings, black eye stripe
and wing tips). Beak, legs with toes, eyes and the crest plume are separate parts. The open wings (each two panels and a fan of 10 separate
flight feathers) are a separate object, Heron_Wings, hidden when the wings are folded (SHOW_WINGS=1 shows them).
Faceless by default: eyes and eyebrows are stickers (heron_face.py). Skeleton: Hips, Chest, Tail, Neck1-5, Head, Jaw
(lower beak), UpLeg / Leg / Foot and Wing1 / Wing2 on each side; the body skin has automatic weights, each separate
part follows one bone.
Usage: python3 -I heron_build.py OUT.blend OUTDIR [PIP.blend]"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector
args = sys.argv[next(i for i, a_ in enumerate(sys.argv) if a_.endswith("heron_build.py")) + 1:]; dst, out = args[0], args[1]; pipf = args[2] if len(args) > 2 else None; os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def ell(c, r, rot=None, seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=1, location=c); o = bpy.context.object; o.scale = r if hasattr(r, "__len__") else (r, r, r)
    if rot: o.rotation_euler = [math.radians(a) for a in rot]
    return o
def mat(name, rgb, rough=0.6, attr=None):
    m_ = bpy.data.materials.new(name); m_.use_nodes = True; b = m_.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough
    if attr:
        a = m_.node_tree.nodes.new("ShaderNodeAttribute"); a.attribute_name = attr; m_.node_tree.links.new(a.outputs["Color"], b.inputs["Base Color"])
        nz = m_.node_tree.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 220; bp = m_.node_tree.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.10; m_.node_tree.links.new(nz.outputs["Fac"], bp.inputs["Height"]); m_.node_tree.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m_
parts = []; A = parts.append
A(ell((0, 0.06, 0.96), (0.20, 0.36, 0.23), (-14, 0, 0)))             # body, chest a little raised
A(ell((0, -0.14, 1.02), (0.16, 0.18, 0.19)))                         # chest
A(ell((0, 0.40, 0.87), (0.10, 0.17, 0.06), (-10, 0, 0)))             # tail
for s in (-1, 1):
    A(ell((s * 0.185, 0.10, 0.99), (0.065, 0.33, 0.19), (-14, 0, 0)))    # folded wing
    A(ell((s * 0.09, 0.08, 0.76), (0.075, 0.09, 0.13)))                  # feathered thigh
NECK = [(0, -0.24, 1.10), (0, -0.37, 1.22), (0, -0.36, 1.36), (0, -0.26, 1.47), (0, -0.22, 1.58), (0, -0.24, 1.66)]      # the S-shaped neck, from chest to head
def spline(P_, n):
    P_ = [np.array(p) for p in P_]; Q = [P_[0]] + P_ + [P_[-1]]; out_ = []
    for i in range(1, len(Q) - 2):
        for k in range(n):
            t = k / n; a, b, c, d = Q[i - 1], Q[i], Q[i + 1], Q[i + 2]; out_.append(0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t ** 3))
    return out_ + [P_[-1]]
npts = spline(NECK, 6)
for i, c in enumerate(npts): t = i / (len(npts) - 1); A(ell(tuple(c), 0.092 - 0.020 * t, seg=20))
A(ell((0, -0.27, 1.70), (0.160, 0.185, 0.150)))                      # head (enlarged for a friendlier look)
A(ell((0, -0.40, 1.675), (0.085, 0.10, 0.08)))                        # base of the beak (feathered)
bpy.ops.object.select_all(action='DESELECT')
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); body = bpy.context.object; body.name = "Heron_Body"; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
m = body.modifiers.new("R", 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = 0.011; bpy.ops.object.modifier_apply(modifier="R")
m = body.modifiers.new("S", 'SMOOTH'); m.factor = 0.8; m.iterations = 12; bpy.ops.object.modifier_apply(modifier="S")
m = body.modifiers.new("D", 'DECIMATE'); m.ratio = 0.35; bpy.ops.object.modifier_apply(modifier="D"); bpy.ops.object.shade_smooth()
me = body.data; P = np.array([v.co[:] for v in me.vertices]); N = np.array([v.normal[:] for v in me.vertices])
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def blob(c, r): return np.sqrt((((P - np.array(c)) / np.array(r)) ** 2).sum(1))
GREY = np.array([0.27, 0.33, 0.44]); WING = np.array([0.12, 0.16, 0.26]); WHITE = np.array([0.95, 0.95, 0.93]); BLACK = np.array([0.02, 0.025, 0.045]); PALE = np.array([0.62, 0.67, 0.74])
col = np.tile(GREY, (len(P), 1))
belly = ss(0.0, 0.6, -N[:, 2]) * (P[:, 2] < 1.0); col = col * (1 - 0.7 * belly[:, None]) + PALE * 0.7 * belly[:, None]                       # paler underside
wn = np.maximum.reduce([1 - ss(0.80, 1.05, blob((s * 0.20, 0.10, 0.99), (0.085, 0.35, 0.21))) for s in (-1, 1)]); col = col * (1 - wn[:, None]) + WING * wn[:, None]
tip = ss(0.22, 0.34, P[:, 1]) * (np.abs(P[:, 0]) > 0.07) * (P[:, 2] > 0.80); col = col * (1 - tip[:, None]) + BLACK * tip[:, None]             # black wing tips
neck = ss(1.10, 1.20, P[:, 2]) * (P[:, 1] < -0.08); chest = (1 - ss(0.9, 1.25, blob((0, -0.20, 1.06), (0.14, 0.14, 0.16)))); wh = np.clip(np.maximum(neck, chest * 0.8), 0, 1); col = col * (1 - wh[:, None]) + WHITE * wh[:, None]
stripe = (1 - ss(0.6, 1.0, np.abs(P[:, 2] - 1.800) / 0.034)) * ss(-0.30, -0.22, P[:, 1]) * (np.abs(P[:, 0]) > 0.06) * (P[:, 2] > 1.66); col = col * (1 - stripe[:, None]) + BLACK * stripe[:, None]    # black stripe from above the eye to the back of the head
ca = me.color_attributes.new("Plumage", 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set("color", np.c_[col, np.ones(len(P))].ravel()); body.data.materials.append(mat("HeronPlumage", GREY, 0.8, "Plumage"))
extra = []
def add(o, m_, name, bone="Head"): o.name = name; o.data.materials.append(m_); bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.shade_smooth(); o["bone"] = bone; extra.append(o); return o
FACELESS = os.environ.get("FACELESS", "1") == "1"       # eyes and eyebrows are stickers added by heron_face.py
BEAK = mat("Beak", (0.93, 0.62, 0.12), 0.45); LEG = mat("Leg", (0.80, 0.66, 0.30), 0.6); INK = mat("Eye", (0.04, 0.035, 0.04), 0.12); LIGHT = mat("EyeLight", (1, 1, 1), 0.2); IRIS = mat("Iris", (0.98, 0.80, 0.20), 0.3); CREST = mat("Crest", tuple(BLACK), 0.7)
for half, dz in (("Upper", 0.012), ("Lower", -0.014)):                # the dagger beak, in two halves so it can open later
    bpy.ops.mesh.primitive_cone_add(vertices=20, radius1=0.050, radius2=0.004, depth=0.40, location=(0, -0.66, 1.665 + dz), rotation=(math.radians(90 + (3 if half == "Upper" else -3)), 0, 0)); o = bpy.context.object; o.scale = (1.0, 0.55, 1.0); add(o, BEAK, "Heron_Beak" + half, "Head" if half == "Upper" else "Jaw")
for s in (-1, 1):
    SIDE = "Left" if s > 0 else "Right"
    if not FACELESS: add(ell((s * 0.108, -0.385, 1.735), (0.050, 0.030, 0.056)), IRIS, "Heron_Eye"); add(ell((s * 0.110, -0.405, 1.735), (0.036, 0.020, 0.042)), INK, "Heron_Eye"); add(ell((s * 0.122, -0.421, 1.752), 0.012), LIGHT, "Heron_Eye")
    for k, (a, b_) in enumerate((((s * 0.03, -0.12, 1.79), (s * 0.05, 0.14, 1.70)), ((s * 0.02, -0.12, 1.76), (s * 0.03, 0.10, 1.62)))):          # crest plumes trailing from the back of the head
        a, b_ = Vector(a), Vector(b_); d = b_ - a; o = ell((a + b_) / 2, (0.012, d.length / 2, 0.012)); o.rotation_euler = d.to_track_quat('Y', 'Z').to_euler(); add(o, CREST, "Heron_Crest")
    hip, knee, ank = Vector((s * 0.09, 0.08, 0.70)), Vector((s * 0.09, 0.13, 0.40)), Vector((s * 0.09, 0.06, 0.035))
    for a, b_, r in ((hip, knee, 0.024), (knee, ank, 0.020)):
        d = b_ - a; bpy.ops.mesh.primitive_cylinder_add(vertices=14, radius=r, depth=d.length, location=(a + b_) / 2); o = bpy.context.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); add(o, LEG, "Heron_Leg", SIDE + ("UpLeg" if r > 0.022 else "Leg"))
    add(ell(knee, 0.030), LEG, "Heron_Leg", SIDE + "Leg"); add(ell(ank, 0.026), LEG, "Heron_Leg", SIDE + "Foot")
    for ang, L_ in ((-28, 0.15), (0, 0.17), (28, 0.15), (180, 0.08)):           # three long toes forward, one back
        d = Vector((math.sin(math.radians(ang)) * s if ang not in (0, 180) else 0, -math.cos(math.radians(ang)), 0)); c = ank + d * L_ / 2 + Vector((0, 0, -0.018)); o = ell(c, (0.013, L_ / 2, 0.011)); o.rotation_euler = (0, 0, math.atan2(-d.x, -d.y) if ang != 180 else 0); add(o, LEG, "Heron_Toe", SIDE + "Foot")
WINGS = os.environ.get("WINGS", "1") == "1"; SHOW_WINGS = os.environ.get("SHOW_WINGS", "0") == "1"; wing_parts = []
if WINGS:
    FG = mat("FlightFeatherGrey", tuple(WING), 0.75); FB = mat("FlightFeatherBlack", tuple(BLACK), 0.7); CV = mat("WingCovert", tuple(GREY), 0.8)
    for s in (-1, 1):
        SIDE = "Left" if s > 0 else "Right"
        wing_parts.append(add(ell((s * 0.44, 0.02, 1.14), (0.30, 0.15, 0.035), (0, -s * 8, 0)), CV, "Heron_WingPanel", SIDE + "Wing1")); wing_parts.append(add(ell((s * 0.86, 0.02, 1.20), (0.20, 0.11, 0.028), (0, -s * 10, 0)), CV, "Heron_WingPanel", SIDE + "Wing2"))
        for k in range(10):                                                   # the flight feathers: a fan from the trailing edge, the outer ones longer and black
            t = k / 9; base = Vector((s * (0.26 + 0.78 * t), 0.08, 1.11 + 0.11 * t)); th = math.radians(4 + 62 * t ** 1.3); d = Vector((s * math.sin(th), math.cos(th), -0.10)).normalized(); L_ = 0.42 + 0.26 * t
            o = ell(base + d * L_ / 2, (0.050 - 0.012 * t, L_ / 2, 0.007)); o.rotation_euler = d.to_track_quat('Y', 'Z').to_euler(); wing_parts.append(add(o, FB if k >= 5 else FG, "Heron_FlightFeather", SIDE + ("Wing2" if k >= 5 else "Wing1")))
# ---- skeleton: body skin follows Hips, Chest, Neck1-5, Head, Tail (automatic weights); every separate part follows one bone
ad = bpy.data.armatures.new("Heron_Skeleton"); rig = bpy.data.objects.new("Heron_Skeleton", ad); scn.collection.objects.link(rig); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(n, h, t, par=None, con=False, deform=True):
    b = ad.edit_bones.new(n); b.head = h; b.tail = t; b.use_deform = deform
    if par: b.parent = ad.edit_bones[par]; b.use_connect = con
bone("Hips", (0, 0.10, 0.80), (0, 0.06, 0.96)); bone("Chest", (0, 0.06, 0.96), NECK[0], "Hips", True); bone("Tail", (0, 0.30, 0.90), (0, 0.58, 0.84), "Hips")
for i in range(5): bone("Neck%d" % (i + 1), NECK[i], NECK[i + 1], "Chest" if i == 0 else "Neck%d" % i, True)
bone("Head", NECK[5], (0, -0.30, 1.90), "Neck5", True); bone("Jaw", (0, -0.42, 1.655), (0, -0.86, 1.63), "Head", deform=False)
for n, s in (("Left", 1), ("Right", -1)):
    bone(n + "UpLeg", (s * 0.09, 0.08, 0.70), (s * 0.09, 0.13, 0.40), "Hips", deform=False); bone(n + "Leg", (s * 0.09, 0.13, 0.40), (s * 0.09, 0.06, 0.035), n + "UpLeg", True, False); bone(n + "Foot", (s * 0.09, 0.06, 0.035), (s * 0.09, -0.11, 0.02), n + "Leg", True, False)
    bone(n + "Wing1", (s * 0.16, 0.02, 1.12), (s * 0.68, 0.02, 1.18), "Chest", deform=False); bone(n + "Wing2", (s * 0.68, 0.02, 1.18), (s * 1.12, 0.02, 1.23), n + "Wing1", True, False)
bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
unw = sum(1 for v in body.data.vertices if sum(g.weight for g in v.groups) < 0.01)
for b_ in ad.bones: b_.use_deform = True
def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for o in objs: o.vertex_groups.new(name=o["bone"]).add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); j = bpy.context.object; j.name = name; j.parent = rig; md = j.modifiers.new("Armature", 'ARMATURE'); md.object = rig; return j
partsobj = join([o for o in extra if o not in wing_parts], "Heron_Parts"); wingsobj = join(wing_parts, "Heron_Wings") if wing_parts else None
if wingsobj: wingsobj.hide_render = not SHOW_WINGS; wingsobj.hide_viewport = not SHOW_WINGS
ad.display_type = 'STICK'; rig.show_in_front = True; rig.hide_render = True
print("SKELETON: %d bones; body points with no bone: %d of %d; parts object %d points; wings object %s points" % (len(ad.bones), unw, len(body.data.vertices), len(partsobj.data.vertices), len(wingsobj.data.vertices) if wingsobj else 0))
extra = [partsobj] + ([wingsobj] if wingsobj else [])
print("HERON: body %d points; %d separate parts; height %.0f mm; length %.0f mm; wings %s" % (len(P), len(extra), max((o.matrix_world @ Vector(c)).z for o in [body] + extra for c in o.bound_box) * 1000, (P[:, 1].max() - P[:, 1].min()) * 1000, "open" if WINGS else "folded"))
# ---- pictures
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 70
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.4; sun.data.angle = math.radians(12)
w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0)); g = bpy.context.object; g.data.materials.append(mat("Ground", (0.74, 0.8, 0.74), 0.9))
scn.render.engine = 'CYCLES'; scn.cycles.samples = 48; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 760 if not SHOW_WINGS else 1100; scn.render.resolution_y = 800
def shot(name, ang, t, dist, el=0.10):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), el)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name); bpy.ops.render.render(write_still=True)
t = Vector((0, -0.05, 0.92))
if SHOW_WINGS:
    shot("wings_front.png", 0, Vector((0, 0, 1.0)), 9.5); shot("wings_quarter.png", 35, Vector((0, 0, 1.0)), 9.5); shot("wings_above.png", 20, Vector((0, 0.2, 1.1)), 9.0, 0.9)
else:
    for nm, ang in (("front", 0), ("quarter", 35), ("side", 90), ("back", 180)): shot("heron_%s.png" % nm, ang, t, 7.6)
    shot("heron_face.png", 28, Vector((0, -0.42, 1.70)), 2.9)
    if pipf:
        with bpy.data.libraries.load(pipf) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]
        root = bpy.data.objects.new("PipRoot", None); scn.collection.objects.link(root)
        for o in dt.objects:
            if o is None or o.type in ('CAMERA', 'LIGHT'): continue
            scn.collection.objects.link(o)
            if o.type == 'ARMATURE': o.hide_render = True
            if o.parent is None: o.parent = root
        root.location = (1.1, 0, 0); body.location = (-0.6, 0, 0); scn.render.resolution_x = 1200; shot("heron_with_pip.png", 12, Vector((0.25, 0, 0.9)), 9.0); body.location = (0, 0, 0)
        for o in list(root.children_recursive) + [root]: bpy.data.objects.remove(o)
for o in (cam, sun, g): bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("DONE")
