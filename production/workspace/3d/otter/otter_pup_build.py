"""TEST: an otter pup built here from shapes (no Higgsfield credits), for the teacher to compare with Pip.
Body = ellipsoids joined into one skin by a voxel remesh and smoothed; fur colour painted per point by position
(brown coat, cream muzzle, throat and belly, darker paws and tail tip); eyes, nose, mouth and whiskers are separate parts.
Skeleton: the standard bone names (Hips, Spine02, Spine01, Spine, neck, Head, Shoulder / Arm / ForeArm / Hand,
UpLeg / Leg / Foot / ToeBase) plus Tail1 to Tail5; the face parts are one object that follows the Head bone.
Usage: python3 -I otter_pup_build.py OUT.blend OUTDIR [PIP.blend]"""
import bpy, sys, os, math, bmesh, numpy as np
from mathutils import Vector, Matrix
args = sys.argv[next(i for i, a_ in enumerate(sys.argv) if a_.endswith("otter_pup_build.py")) + 1:]
dst, out = args[0], args[1]; pipf = args[2] if len(args) > 2 else None; os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
# The same build makes the mother: NAME=OtterMum STRETCH=1.4 (the torso, between 0.20 and 0.60 m, is made that much
# longer) SIZE=1.35 (everything larger) LASHES=1 (two small eyelashes at each eye, so she reads as the mother).
FACELESS = os.environ.get("FACELESS", "1") == "1"      # faceless body: eyes, eyebrows and mouth are stickers added by otter_face.py (nose and whiskers stay solid)
NAME = os.environ.get("NAME", "OtterPup"); STRETCH = float(os.environ.get("STRETCH", 1.0)); SIZE = float(os.environ.get("SIZE", 1.0)); LASHES = os.environ.get("LASHES", "0") == "1"
def warp(p_):
    x, y, z = p_; z2 = z if z < 0.20 else 0.20 + (z - 0.20) * STRETCH if z < 0.60 else 0.20 + 0.40 * STRETCH + (z - 0.60); return Vector((x * SIZE, y * SIZE, z2 * SIZE))
def ell(c, r, rot=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1, location=c); o = bpy.context.object; o.scale = r if hasattr(r, "__len__") else (r, r, r)
    if rot: o.rotation_euler = [math.radians(a) for a in rot]
    return o
parts = []
A = parts.append
A(ell((0, 0.00, 0.36), (0.20, 0.17, 0.25)))                 # body (pear: wider low)
A(ell((0, 0.01, 0.27), (0.215, 0.185, 0.17)))               # tummy
A(ell((0, -0.01, 0.57), (0.14, 0.13, 0.12)))                # chest and neck
A(ell((0, -0.02, 0.80), (0.265, 0.225, 0.20)))              # head: wide and a little flat, as an otter's
A(ell((0, -0.20, 0.745), (0.125, 0.085, 0.080)))            # muzzle
for s in (-1, 1):
    A(ell((s * 0.105, -0.165, 0.735), (0.085, 0.07, 0.075)))        # whisker pads
    A(ell((s * 0.225, 0.03, 0.915), (0.062, 0.035, 0.058)))         # small round ears, low on the sides
    for k in range(7):                                              # arm, held out and down (A-pose) so the skin under it is free
        t_ = k / 6; A(ell((s * (0.17 + 0.24 * t_), -0.01 - 0.02 * t_, 0.55 - 0.195 * t_), 0.068 - 0.010 * t_))
    A(ell((s * 0.43, -0.035, 0.34), (0.062, 0.058, 0.048)))         # paw
    A(ell((s * 0.105, 0.0, 0.15), (0.10, 0.105, 0.11)))             # thigh
    A(ell((s * 0.115, -0.10, 0.045), (0.085, 0.135, 0.045)))        # webbed foot, flat and long
tail = [((0, 0.13, 0.20), 0.105), ((0, 0.22, 0.155), 0.095), ((0, 0.31, 0.115), 0.082), ((0, 0.40, 0.085), 0.068), ((0, 0.48, 0.065), 0.054), ((0, 0.555, 0.05), 0.042), ((0, 0.62, 0.04), 0.03)]
for (c0, r0), (c1, r1) in zip(tail[:-1], tail[1:]):                   # thick tail, tapering, slightly flattened; many close shapes so it is smooth, not ribbed
    for k in range(5):
        t_ = k / 5; c = [c0[i] + (c1[i] - c0[i]) * t_ for i in range(3)]; r = r0 + (r1 - r0) * t_; A(ell(c, (r, r * 1.15, r * 0.85)))
A(ell(tail[-1][0], tail[-1][1]))
bpy.ops.object.select_all(action='DESELECT')
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); body = bpy.context.object; body.name = NAME + "_Body"; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
m = body.modifiers.new("R", 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = 0.011; bpy.ops.object.modifier_apply(modifier="R")
m = body.modifiers.new("S", 'SMOOTH'); m.factor = 0.8; m.iterations = 14; bpy.ops.object.modifier_apply(modifier="S")
m = body.modifiers.new("D", 'DECIMATE'); m.ratio = 0.35; bpy.ops.object.modifier_apply(modifier="D"); bpy.ops.object.shade_smooth()
me = body.data; P = np.array([v.co[:] for v in me.vertices]); N = np.array([v.normal[:] for v in me.vertices]); print("BODY: %d points, %d faces; size x %.2f y %.2f z %.2f; lowest point %.3f" % (len(P), len(me.polygons), *(P.max(0) - P.min(0)), P[:, 2].min()))
# ---- fur colour by position
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def blob(c, r): return np.sqrt((((P - np.array(c)) / np.array(r)) ** 2).sum(1))          # 1.0 on the surface of the ellipsoid
BROWN = np.array([0.36, 0.22, 0.13]); DARK = np.array([0.24, 0.14, 0.085]); CREAM = np.array([0.93, 0.83, 0.66])
col = np.tile(BROWN, (len(P), 1)); back = ss(-0.1, 0.5, N[:, 1]) * 0.35; col = col * (1 - back[:, None]) + DARK * back[:, None]            # darker along the back
mz = 1 - ss(0.95, 1.25, blob((0, -0.19, 0.725), (0.20, 0.13, 0.10)))            # muzzle, pads and chin
th = (1 - ss(0.9, 1.2, blob((0, -0.12, 0.60), (0.13, 0.12, 0.12))))             # throat
be = (1 - ss(0.85, 1.15, blob((0, -0.14, 0.34), (0.15, 0.13, 0.25)))) * ss(0.0, 0.5, -N[:, 1])   # belly, front side only
cr = np.clip(np.maximum.reduce([mz, th, be]), 0, 1); col = col * (1 - cr[:, None]) + CREAM * cr[:, None]
paw = np.maximum.reduce([1 - ss(0.9, 1.5, blob((s * 0.43, -0.035, 0.34), (0.07, 0.07, 0.06))) for s in (-1, 1)] + [1 - ss(0.9, 1.4, blob((s * 0.115, -0.10, 0.045), (0.09, 0.14, 0.05))) for s in (-1, 1)] + [ss(0.45, 0.62, P[:, 1]) * (P[:, 2] < 0.2)])
col = col * (1 - 0.7 * paw[:, None]) + DARK * 0.7 * paw[:, None]
ear = np.maximum.reduce([(1 - ss(0.5, 1.0, blob((s * 0.232, -0.005, 0.915), (0.04, 0.03, 0.038)))) * ss(0.0, 0.4, -N[:, 1]) for s in (-1, 1)]); col = col * (1 - ear[:, None]) + np.array([0.72, 0.48, 0.42]) * ear[:, None]
ca = me.color_attributes.new("Fur", 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set("color", np.c_[col, np.ones(len(P))].ravel())
def mat(name, rgb, rough=0.6, attr=None, sheen=0.0):
    m_ = bpy.data.materials.new(name); m_.use_nodes = True; b = m_.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough
    if attr:
        a = m_.node_tree.nodes.new("ShaderNodeAttribute"); a.attribute_name = attr; m_.node_tree.links.new(a.outputs["Color"], b.inputs["Base Color"])
        nz = m_.node_tree.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 260; bp = m_.node_tree.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.12; m_.node_tree.links.new(nz.outputs["Fac"], bp.inputs["Height"]); m_.node_tree.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    if sheen and "Sheen Weight" in b.inputs: b.inputs["Sheen Weight"].default_value = sheen
    return m_
body.data.materials.append(mat("OtterFur", BROWN, 0.85, "Fur", 0.4))
# ---- face parts
INK = (0.035, 0.028, 0.03); extra = []
def surface_y(x, z):          # the body's front surface at this x, z (ray from the front)
    hit, loc, nrm, _ = body.ray_cast(Vector((x, -2, z)), Vector((0, 1, 0))); return loc.y if hit else -0.2
for s in (() if FACELESS else (-1, 1)):
    ex, ez = s * 0.118, 0.835; y = surface_y(ex, ez); e = ell((ex, y + 0.012, ez), (0.040, 0.030, 0.046)); e.name = NAME + "_Eye"; e.data.materials.append(mat("Eye", INK, 0.12)); bpy.ops.object.shade_smooth(); extra.append(e)
    h = ell((ex + 0.012, y - 0.014, ez + 0.017), 0.011); h.data.materials.append(mat("EyeLight", (1, 1, 1), 0.2)); bpy.ops.object.shade_smooth(); extra.append(h)
ny = surface_y(0, 0.775); n_ = ell((0, ny + 0.012, 0.775), (0.052, 0.030, 0.036)); n_.name = NAME + "_Nose"; n_.data.materials.append(mat("Nose", (0.07, 0.045, 0.045), 0.3)); bpy.ops.object.shade_smooth(); extra.append(n_)
def tube(pts, r, m_, name):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('NURBS'); sp.points.add(len(pts) - 1)
    for p_, q in zip(sp.points, pts): p_.co = (*q, 1)
    sp.use_endpoint_u = True; sp.order_u = 3; cu.bevel_depth = r; cu.bevel_resolution = 3; o = bpy.data.objects.new(name, cu); scn.collection.objects.link(o); o.data.materials.append(m_); extra.append(o); return o
mi = mat("Mouth", INK, 0.5)
for s in (() if FACELESS else (-1, 1)):            # the "w" mouth under the nose: a short line down, then a curl up to each side
    pts = [(s * x, 0, z) for x, z in ((0.0, 0.718), (0.02, 0.700), (0.05, 0.698), (0.075, 0.712))]; tube([(x, surface_y(x, z) - 0.003, z) for x, _, z in pts], 0.0055, mi, NAME + "_Mouth")
if not FACELESS: tube([(0, surface_y(0, z) - 0.003, z) for z in (0.745, 0.730, 0.718)], 0.005, mi, NAME + "_Mouth")
wm = mat("Whisker", (0.96, 0.93, 0.86), 0.5)
for s in (-1, 1):
    for k, (dz, up) in enumerate(((0.012, 0.035), (-0.004, 0.0), (-0.02, -0.035))):
        x0, z0 = s * 0.135, 0.728 + dz; y0 = surface_y(x0, z0); tube([(x0, y0, z0), (s * 0.215, y0 - 0.005, z0 + up * 0.5), (s * 0.30, y0 + 0.03, z0 + up)], 0.0028, wm, NAME + "_Whisker")
for s in (() if FACELESS else (-1, 1)):            # soft eyebrow dots, lighter fur
    y = surface_y(s * 0.115, 0.905); b_ = ell((s * 0.115, y + 0.010, 0.905), (0.026, 0.016, 0.014)); b_.data.materials.append(mat("Brow", (0.62, 0.44, 0.30), 0.85)); bpy.ops.object.shade_smooth(); extra.append(b_)
if LASHES and not FACELESS:
    for s in (-1, 1):
        for dz, ox in ((0.030, 0.055), (0.012, 0.062)):
            x0 = s * 0.150; y0 = surface_y(x0, 0.84 + dz * 0.5) - 0.004; tube([(x0, y0, 0.838 + dz * 0.4), (s * (0.150 + ox * 0.6), y0 + 0.004, 0.845 + dz * 0.9), (s * (0.150 + ox), y0 + 0.012, 0.852 + dz * 1.3)], 0.0045, mi, NAME + "_Lash")
# ---- one face object (eyes, nose, mouth, whiskers, brow dots), then the skeleton
bpy.ops.object.select_all(action='DESELECT')
for o in extra:
    o.select_set(True); bpy.context.view_layer.objects.active = o
bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); face = bpy.context.object; face.name = NAME + "_Face"; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for ob_ in (body, face):          # the mother's proportions: stretch the torso, then enlarge (no change for the pup)
    for v in ob_.data.vertices: v.co = warp(v.co)
    ob_.data.update()
P = np.array([v.co[:] for v in body.data.vertices]); print("%s: height %.0f mm, width %.0f mm, length %.0f mm" % (NAME, P[:, 2].max() * 1000, (P[:, 0].max() - P[:, 0].min()) * 1000, (P[:, 1].max() - P[:, 1].min()) * 1000))
ad = bpy.data.armatures.new(NAME + "_Skeleton"); rig = bpy.data.objects.new(NAME + "_Skeleton", ad); scn.collection.objects.link(rig); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(n, h, t, par=None, con=False):
    b = ad.edit_bones.new(n); b.head = warp(h); b.tail = warp(t)
    if par: b.parent = ad.edit_bones[par]; b.use_connect = con
    return b
bone("Hips", (0, 0.01, 0.25), (0, 0.01, 0.35)); bone("Spine02", (0, 0.01, 0.35), (0, 0.005, 0.44), "Hips", True); bone("Spine01", (0, 0.005, 0.44), (0, 0, 0.52), "Spine02", True); bone("Spine", (0, 0, 0.52), (0, -0.005, 0.60), "Spine01", True)
bone("neck", (0, -0.005, 0.60), (0, -0.01, 0.67), "Spine", True); bone("Head", (0, -0.01, 0.67), (0, -0.02, 0.99), "neck", True)
for n, s in (("Left", 1), ("Right", -1)):
    bone(n + "Shoulder", (s * 0.05, -0.01, 0.56), (s * 0.15, -0.01, 0.555), "Spine"); bone(n + "Arm", (s * 0.15, -0.01, 0.555), (s * 0.28, -0.02, 0.46), n + "Shoulder", True); bone(n + "ForeArm", (s * 0.28, -0.02, 0.46), (s * 0.39, -0.03, 0.37), n + "Arm", True); bone(n + "Hand", (s * 0.39, -0.03, 0.37), (s * 0.47, -0.04, 0.31), n + "ForeArm", True)
    bone(n + "UpLeg", (s * 0.105, 0.0, 0.24), (s * 0.108, -0.005, 0.13), "Hips"); bone(n + "Leg", (s * 0.108, -0.005, 0.13), (s * 0.112, -0.03, 0.045), n + "UpLeg", True); bone(n + "Foot", (s * 0.112, -0.03, 0.045), (s * 0.115, -0.15, 0.03), n + "Leg", True); bone(n + "ToeBase", (s * 0.115, -0.15, 0.03), (s * 0.115, -0.23, 0.03), n + "Foot", True)
tp = [(0, 0.10, 0.22), (0, 0.24, 0.145), (0, 0.36, 0.10), (0, 0.47, 0.068), (0, 0.56, 0.05), (0, 0.65, 0.04)]
for i in range(5): bone("Tail%d" % (i + 1), tp[i], tp[i + 1], "Hips" if i == 0 else "Tail%d" % i, i > 0)
bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
unw = sum(1 for v in body.data.vertices if sum(g.weight for g in v.groups) < 0.01); print("SKELETON: %d bones; body points with no bone: %d of %d" % (len(ad.bones), unw, len(body.data.vertices)))
vg = face.vertex_groups.new(name="Head"); vg.add(list(range(len(face.data.vertices))), 1.0, 'REPLACE'); face.parent = rig; md = face.modifiers.new("Armature", 'ARMATURE'); md.object = rig
body["otter_stretch"] = STRETCH; body["otter_size"] = SIZE; body["otter_lashes"] = int(LASHES)
ad.display_type = 'STICK'; rig.show_in_front = True; rig.hide_render = True
print("PARTS: body + %d face parts; height %.0f mm" % (len(extra), P[:, 2].max() * 1000))
# ---- pictures
pip = None
if pipf:
    with bpy.data.libraries.load(pipf) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]
    root = bpy.data.objects.new("PipRoot", None); scn.collection.objects.link(root)
    for o in dt.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        scn.collection.objects.link(o)
        if o.type == 'ARMATURE': o.hide_render = True
        if o.parent is None: o.parent = root
    bpy.context.view_layer.update(); ms = [o for o in dt.objects if o and o.type == 'MESH']; zs = [ (o.matrix_world @ Vector(c)).z for o in ms for c in o.bound_box]; xs = [(o.matrix_world @ Vector(c)).x for o in ms for c in o.bound_box]
    print("PIP: height %.2f, width %.2f" % (max(zs) - min(zs), max(xs) - min(xs))); pip = root; pip_h = max(zs) - min(zs)
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 70
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.4; sun.data.angle = math.radians(12)
w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, 0)); g = bpy.context.object; g.data.materials.append(mat("Ground", (0.74, 0.8, 0.74), 0.9))
scn.render.engine = 'CYCLES'; scn.cycles.samples = 48; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 700; scn.render.resolution_y = 760
def shot(name, ang, t, dist):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.12)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name); bpy.ops.render.render(write_still=True)
if pip: pip.location = (50, 0, 0)
HT = float(P[:, 2].max()); t = Vector((0, 0.1 * SIZE, 0.5 * HT))
for nm, ang in (("front", 0), ("quarter", 35), ("side", 90), ("back", 180)): shot("pup_%s.png" % nm, ang, t, 4.2 * HT)
shot("pup_face.png", 12, Vector((0, -0.05 * SIZE, HT * 0.80)), 2.0 * SIZE)
if pip:
    k = 1.7 / 1.0; pip.location = (0.75, 0, 0); body.location = (-0.55, 0, 0); scn.render.resolution_x = 1100; shot("pup_with_pip.png", 8, Vector((0.15, 0, 0.8)), 8.5); body.location = (0, 0, 0); pip.location = (50, 0, 0)
    for o in list(pip.children_recursive) + [pip]: bpy.data.objects.remove(o)
for o in (cam, sun, g): bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("DONE")
