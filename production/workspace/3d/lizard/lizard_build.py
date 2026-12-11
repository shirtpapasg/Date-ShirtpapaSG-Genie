"""A Malayan water monitor lizard built here from shapes, no credits, for Adventure S1 EP4 (the reptile that is cold and
still, sent to the "sick bay" by mistake). Faceless: eyes, eyebrows and mouth line are stickers (lizard_face.py).
Long low body on four splayed legs, long neck, long tapering tail; dark olive skin painted per point with rows of
yellow spots on the back, yellow bands on the tail and a pale belly. Solid parts: claws and a forked tongue.
Skeleton: Hips, Spine1, Spine2, Neck, Head, Tongue, Tail1-6, front legs (Arm, ForeArm, Hand) and hind legs
(UpLeg, Leg, Foot) on each side. Built at design size, then everything is scaled by SIZE (0.75: 2.6 m long from snout to tail tip; the design size is 3.5 m).
Lesson: an earlier version scaled the body twice (to 0.56) while the bones were at 0.75.
Usage: python3 -I lizard_build.py OUT.blend OUTDIR [PIP.blend]"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector
args = sys.argv[next(i for i, a_ in enumerate(sys.argv) if a_.endswith("lizard_build.py")) + 1:]; dst, out = args[0], args[1]; pipf = args[2] if len(args) > 2 else None; os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene; K = float(os.environ.get("SIZE", 0.75))
def ell(c, r, rot=None, seg=28):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=1, location=c); o = bpy.context.object; o.scale = r if hasattr(r, "__len__") else (r, r, r)
    if rot: o.rotation_euler = [math.radians(a) for a in rot]
    return o
def mat(name, rgb, rough=0.6, attr=None):
    m_ = bpy.data.materials.new(name); m_.use_nodes = True; b = m_.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough
    if attr:
        a = m_.node_tree.nodes.new("ShaderNodeAttribute"); a.attribute_name = attr; m_.node_tree.links.new(a.outputs["Color"], b.inputs["Base Color"])
        vz = m_.node_tree.nodes.new("ShaderNodeTexVoronoi"); vz.inputs["Scale"].default_value = 120; bp = m_.node_tree.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.22; m_.node_tree.links.new(vz.outputs["Distance"], bp.inputs["Height"]); m_.node_tree.links.new(bp.outputs["Normal"], b.inputs["Normal"])      # small scales
    return m_
def chain(P_, R_, n=5):
    out_ = []
    for (a, ra), (b, rb) in zip(zip(P_[:-1], R_[:-1]), zip(P_[1:], R_[1:])):
        for k in range(n): t = k / n; out_.append((tuple(Vector(a).lerp(Vector(b), t)), ra + (rb - ra) * t))
    return out_ + [(P_[-1], R_[-1])]
parts = []; A = parts.append
A(ell((0, 0.10, 0.34), (0.21, 0.56, 0.17))); A(ell((0, 0.14, 0.30), (0.23, 0.42, 0.15)))             # body, belly
for c, r in chain([(0, -0.40, 0.36), (0, -0.62, 0.40), (0, -0.80, 0.42)], [0.15, 0.125, 0.12]): A(ell(c, (r, r, r * 0.9)))      # long neck
A(ell((0, -0.92, 0.42), (0.150, 0.20, 0.110))); A(ell((0, -1.10, 0.395), (0.105, 0.16, 0.078))); A(ell((0, -1.22, 0.385), (0.075, 0.08, 0.058)))      # head and long snout
TAIL = [(0, 0.55, 0.32), (0, 0.85, 0.27), (0, 1.15, 0.20), (0, 1.45, 0.14), (0, 1.75, 0.09), (0, 2.00, 0.06), (0, 2.20, 0.045)]
for c, r in chain(TAIL, [0.165, 0.135, 0.105, 0.078, 0.055, 0.035, 0.018], 6): A(ell(c, (r * 0.85, r, r)))               # tail, a little flattened from side to side, as a water monitor's is
LEGS = {}
for s in (-1, 1):
    SD = "Left" if s > 0 else "Right"
    LEGS[SD + "Front"] = [(s * 0.19, -0.30, 0.30), (s * 0.40, -0.27, 0.22), (s * 0.43, -0.40, 0.055)]; LEGS[SD + "Hind"] = [(s * 0.20, 0.50, 0.30), (s * 0.43, 0.42, 0.22), (s * 0.46, 0.55, 0.055)]
    for key in (SD + "Front", SD + "Hind"):
        for c, r in chain(LEGS[key], [0.085, 0.068, 0.052], 4): A(ell(c, r))
        fx, fy, fz = LEGS[key][2]; A(ell((fx + s * 0.02, fy - 0.07, 0.035), (0.070, 0.105, 0.032)))                    # flat foot
bpy.ops.object.select_all(action='DESELECT')
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); body = bpy.context.object; body.name = "Lizard_Body"; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
m = body.modifiers.new("R", 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = 0.011; bpy.ops.object.modifier_apply(modifier="R")
m = body.modifiers.new("S", 'SMOOTH'); m.factor = 0.8; m.iterations = 12; bpy.ops.object.modifier_apply(modifier="S")
m = body.modifiers.new("D", 'DECIMATE'); m.ratio = 0.35; bpy.ops.object.modifier_apply(modifier="D"); bpy.ops.object.shade_smooth()
me = body.data; P = np.array([v.co[:] for v in me.vertices]); N = np.array([v.normal[:] for v in me.vertices])
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
OLIVE = np.array([0.045, 0.050, 0.038]); YEL = np.array([0.62, 0.48, 0.09]); BELLY = np.array([0.50, 0.44, 0.24])
col = np.tile(OLIVE, (len(P), 1)); up = ss(0.1, 0.6, N[:, 2])
spot = (np.sin(P[:, 1] * 52.0) > 0.62) * (np.sin(P[:, 0] * 62.0 + np.floor(P[:, 1] * 52.0 / math.pi) * 1.57) > 0.50) * (P[:, 1] > -0.75) * (P[:, 1] < 0.75) * up        # rows of yellow spots across the back
band = (np.sin(P[:, 1] * 30.0) > 0.55) * (P[:, 1] > 0.80)                                                                                                                # yellow bands on the tail
legs = (np.sin(P[:, 2] * 95.0 + P[:, 1] * 60) > 0.7) * (np.abs(P[:, 0]) > 0.26) * up                                                                                    # speckles on the legs
y_ = np.clip(spot + band * 0.9 + legs * 0.8, 0, 1); col = col * (1 - y_[:, None]) + YEL * y_[:, None]
be = ss(0.15, 0.75, -N[:, 2]) * (np.abs(P[:, 0]) < 0.26); col = col * (1 - be[:, None]) + BELLY * be[:, None]
ca = me.color_attributes.new("Skin", 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set("color", np.c_[col, np.ones(len(P))].ravel()); body.data.materials.append(mat("LizardSkin", tuple(OLIVE), 0.55, "Skin"))
extra = []
def add(o, m_, name, bone): o.name = name; o.data.materials.append(m_); bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.shade_smooth(); o["bone"] = bone; extra.append(o); return o
CLAW = mat("Claw", (0.02, 0.02, 0.018), 0.4); TNG = mat("Tongue", (0.10, 0.07, 0.20), 0.4)
for key, pts in LEGS.items():
    SD = key[:-5] if key.endswith("Front") else key[:-4]; bone = SD + ("Hand" if key.endswith("Front") else "Foot"); fx, fy, fz = pts[2]; s = 1 if SD == "Left" else -1
    for k in range(5): a = math.radians(-36 + 18 * k); c = Vector((fx + s * 0.02 + math.sin(a) * 0.075, fy - 0.07 - math.cos(a) * 0.115, 0.022)); o = ell(c, (0.010, 0.035, 0.010)); o.rotation_euler = (math.radians(-12), 0, -a); add(o, CLAW, "Lizard_Claw", bone)
TIN = 0.30          # the tongue rests drawn back inside the head; sliding the Tongue bone 0.30 (times SIZE) along its length flicks it out
tg = ell((0, -1.36 + TIN, 0.380), (0.012, 0.10, 0.006)); add(tg, TNG, "Lizard_Tongue", "Tongue")
for s in (-1, 1): o = ell((s * 0.018, -1.485 + TIN, 0.380), (0.006, 0.05, 0.005)); o.rotation_euler = (0, 0, math.radians(-s * 20)); add(o, TNG, "Lizard_Tongue", "Tongue")       # the forked tip
ad = bpy.data.armatures.new("Lizard_Skeleton"); rig = bpy.data.objects.new("Lizard_Skeleton", ad); scn.collection.objects.link(rig); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(n, h, t, par=None, con=False, deform=True):
    b = ad.edit_bones.new(n); b.head = h; b.tail = t; b.use_deform = deform
    if par: b.parent = ad.edit_bones[par]; b.use_connect = con
bone("Hips", (0, 0.55, 0.32), (0, 0.25, 0.34)); bone("Spine1", (0, 0.25, 0.34), (0, -0.08, 0.35), "Hips", True); bone("Spine2", (0, -0.08, 0.35), (0, -0.40, 0.36), "Spine1", True); bone("Neck", (0, -0.40, 0.36), (0, -0.78, 0.42), "Spine2", True); bone("Head", (0, -0.78, 0.42), (0, -1.28, 0.385), "Neck", True); bone("Tongue", (0, -1.20, 0.380), (0, -1.50, 0.380), "Head", deform=False)
for i in range(6): bone("Tail%d" % (i + 1), TAIL[i], TAIL[i + 1], "Hips" if i == 0 else "Tail%d" % i, i > 0)
for key, pts in LEGS.items():
    SD = key[:-5] if key.endswith("Front") else key[:-4]; nm = ("Arm", "ForeArm", "Hand") if key.endswith("Front") else ("UpLeg", "Leg", "Foot"); par = "Spine2" if key.endswith("Front") else "Hips"; fx, fy, fz = pts[2]
    bone(SD + nm[0], pts[0], pts[1], par); bone(SD + nm[1], pts[1], pts[2], SD + nm[0], True); bone(SD + nm[2], pts[2], (fx, fy - 0.18, 0.03), SD + nm[1], True)
bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
unw = sum(1 for v in body.data.vertices if sum(g.weight for g in v.groups) < 0.01)
for b_ in ad.bones: b_.use_deform = True
bpy.ops.object.select_all(action='DESELECT')
for o in extra:
    o.select_set(True); bpy.context.view_layer.objects.active = o
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in extra: o.vertex_groups.new(name=o["bone"]).add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')
bpy.context.view_layer.objects.active = extra[0]; bpy.ops.object.join(); pj = bpy.context.object; pj.name = "Lizard_Parts"; pj.parent = rig; pj.modifiers.new("Armature", 'ARMATURE').object = rig
# scale the whole animal: scale the skeleton (the body and parts are its children and follow), then apply the scale to all three
rig.scale = (K, K, K); bpy.context.view_layer.update(); bpy.ops.object.select_all(action='DESELECT')
for o in (rig, body, pj): o.select_set(True)
bpy.context.view_layer.objects.active = rig; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
body["size"] = K; body["tongue_out"] = TIN * K; ad.display_type = 'STICK'; rig.show_in_front = True; rig.hide_render = True; bpy.context.view_layer.update()
Q = np.array([(body.matrix_world @ v.co)[:] for v in body.data.vertices])
print("LIZARD: body %d points (%d with no bone); parts %d points; %d bones; length %.0f mm; width %.0f mm; height %.0f mm; lowest point %.0f mm" % (len(Q), unw, len(pj.data.vertices), len(ad.bones), (Q[:, 1].max() - Q[:, 1].min()) * 1000, (Q[:, 0].max() - Q[:, 0].min()) * 1000, Q[:, 2].max() * 1000, Q[:, 2].min() * 1000))
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.0; sun.data.angle = math.radians(12)
wd = bpy.data.worlds.new("W"); scn.world = wd; wd.use_nodes = True; wd.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); wd.node_tree.nodes["Background"].inputs[1].default_value = 0.8
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0)); g = bpy.context.object; g.data.materials.append(mat("Ground", (0.45, 0.55, 0.42), 0.9))
scn.render.engine = 'CYCLES'; scn.cycles.samples = 48; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 1000; scn.render.resolution_y = 620
def shot(name, ang, t, dist, el=0.25):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), el)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name); bpy.ops.render.render(write_still=True)
t = Vector((0, 0.3 * K, 0.2 * K))
for nm, ang, el in (("quarter", 40, 0.30), ("side", 90, 0.12), ("above", 30, 1.3), ("front", 0, 0.20)): shot("lizard_%s.png" % nm, ang, t, (6.4 if nm != "front" else 4.2) * K, el)
shot("lizard_face.png", 40, Vector((0, -0.95 * K, 0.36 * K)), 2.6 * K, 0.25)
if pipf:
    with bpy.data.libraries.load(pipf) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]
    root = bpy.data.objects.new("PipRoot", None); scn.collection.objects.link(root)
    for o in dt.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        scn.collection.objects.link(o)
        if o.type == 'ARMATURE': o.hide_render = True
        if o.parent is None: o.parent = root
    root.location = (1.5, -0.6, 0); scn.render.resolution_x = 1300; shot("lizard_with_pip.png", 25, Vector((0.6, 0.3, 0.6)), 8.5, 0.28)
    for o in list(root.children_recursive) + [root]: bpy.data.objects.remove(o)
for o in (cam, sun, g): bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("DONE")
