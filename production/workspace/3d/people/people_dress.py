"""Dress a base person for a role (free, no credits). Hats and caps are SEPARATE pieces fitted to the measured head and
tied to the Head bone, so they can be taken off or swapped. Boots and belts are painted onto a copy of the skin
picture by height on the body, so they bend with the legs and waist; each boot gets a small rim ring on its leg bone.
Sizes and colours come from the approved drawings (dress_guide_measured.json) and the person's own measured head.
Usage: python3 -I people_dress.py IN_faced.blend LANDMARKS.json GUIDE.json BASE ROLE OUT.blend OUTDIR
ROLE is one of: egg_farmer, farmer, ranger"""
import bpy, bmesh, sys, os, json, math, numpy as np
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("people_dress.py")); src, lmf, gf, BASE, ROLE, outb, OUT = sys.argv[i0 + 1:i0 + 8]; os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; LM = json.load(open(lmf))[BASE]; G = json.load(open(gf))[ROLE]
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world
V = np.array([(MW @ v.co)[:] for v in me.vertices]); HT = V[:, 2].max(); lin = lambda c: tuple((x / 255) ** 2.2 for x in c) + (1,)
def mat(name, rgb255, rough=0.6, bump=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = lin(rgb255); b.inputs["Roughness"].default_value = rough
    if bump: t = m.node_tree.nodes.new("ShaderNodeTexWave"); t.inputs["Scale"].default_value = bump[0]; t.inputs["Distortion"].default_value = 1.5; bp = m.node_tree.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump[1]; m.node_tree.links.new(t.outputs["Fac"], bp.inputs["Height"]); m.node_tree.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m
def to_bone(o, bone):
    bpy.context.view_layer.update(); mw = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = bone; bpy.context.view_layer.update(); o.matrix_world = mw
def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); bpy.ops.object.shade_smooth(); return o
# ---------------- 1. boots and belt: painted by height onto the skin picture
img = next(i for i in bpy.data.images if i.size[0] > 0 and not i.name.endswith("Face")); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); uvl = me.uv_layers[0].data
pos = np.zeros((H_, W_, 3), np.float32); ok = np.zeros((H_, W_), bool)
for p in me.polygons:                                                              # where on the body each point of the skin picture lies
    vi = list(p.vertices)[:3]; P = V[vi]; U = np.array([[uvl[li].uv.x * W_, uvl[li].uv.y * H_] for li in list(p.loop_indices)[:3]]); u0, u1 = int(math.floor(U[:, 0].min())) - 1, int(math.ceil(U[:, 0].max())) + 1; v0, v1 = int(math.floor(U[:, 1].min())) - 1, int(math.ceil(U[:, 1].max())) + 1
    T = np.array([[U[1, 0] - U[0, 0], U[2, 0] - U[0, 0]], [U[1, 1] - U[0, 1], U[2, 1] - U[0, 1]]]); det = np.linalg.det(T)
    if abs(det) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(u0, u1 + 1) + 0.5, np.arange(v0, v1 + 1) + 0.5); Ti = np.linalg.inv(T); l1 = Ti[0, 0] * (gx - U[0, 0]) + Ti[0, 1] * (gy - U[0, 1]); l2 = Ti[1, 0] * (gx - U[0, 0]) + Ti[1, 1] * (gy - U[0, 1]); l0 = 1 - l1 - l2; ins = (l0 >= -0.6) & (l1 >= -0.6) & (l2 >= -0.6)
    if not ins.any(): continue
    ty = np.clip((gy - 0.5).astype(int), 0, H_ - 1)[ins]; tx = np.clip((gx - 0.5).astype(int), 0, W_ - 1)[ins]; pos[ty, tx] = (l0[..., None] * P[0] + l1[..., None] * P[1] + l2[..., None] * P[2])[ins]; ok[ty, tx] = True
lum = px[..., :3].mean(2); z = pos[..., 2]; changed = {}
def paint(mask, rgb255, keep_shading=0.5):
    m = mask & ok
    if not m.any(): return 0
    sh = np.clip(lum[m] / max(1e-3, np.median(lum[m])), 0.75, 1.2); sh = 1 + (sh - 1) * keep_shading; px[m, :3] = np.clip(np.array(rgb255) / 255.0 * sh[:, None], 0, 1); return int(m.sum())
bt = G["boot_top_share"] * HT; changed["boots"] = paint(z < bt, G["boot_rgb"]); changed["soles"] = paint(z < 0.014, [max(0, c - 35) for c in G["boot_rgb"]])
if "belt_centre_share" in G:
    zb, wb = G["belt_centre_share"] * HT, max(0.030, G["belt_width_share"] * HT); torso = (np.abs(pos[..., 0]) < 0.24) & (np.abs(z - zb) < wb / 2); changed["belt"] = paint(torso, G["belt_rgb"])
    changed["buckle"] = paint(torso & (np.abs(pos[..., 0]) < 0.022) & (pos[..., 1] < 0) & (np.abs(z - zb) < wb / 2 + 0.004), (196, 178, 120), 0.2)
img.pixels.foreach_set(px.ravel()); img.update(); img.pack(); parts = []
BM = mat(ROLE + "_BootRim", [max(0, c - 18) for c in G["boot_rgb"]], 0.45)
for s, bn in ((1, "LeftLeg"), (-1, "RightLeg")):                                   # a rim ring at the top of each boot, fitted to that leg
    k = (np.abs(V[:, 2] - bt) < 0.012) & (V[:, 0] * s > 0.01) & (np.abs(V[:, 0]) < 0.30); q = V[k][:, :2]; c = (q.min(0) + q.max(0)) / 2; rx, ry = (q.max(0) - q.min(0)) / 2 + 0.003; r = rx
    bpy.ops.mesh.primitive_torus_add(major_radius=rx, minor_radius=0.011, major_segments=32, minor_segments=10, location=(c[0], c[1], bt - 0.006)); o = bpy.context.object; o.scale = (1, ry / rx, 1); o.name = "%s_BootRim_%s" % (ROLE, bn); o.data.materials.append(BM); bpy.ops.object.shade_smooth(); to_bone(o, bn); parts.append(o); changed["rim " + bn] = round(float(r) * 1000)
# ---------------- 2. the hat or cap: a separate piece fitted to the measured head
rim = LM["hairline"] + (0.035 if ROLE == "egg_farmer" else -0.012); hd = V[(V[:, 2] > rim) & (np.abs(V[:, 0]) < 0.30)]; cx = 0.0; cy = (hd[:, 1].min() + hd[:, 1].max()) / 2; a = np.abs(hd[:, 0]).max(); b = (hd[:, 1].max() - hd[:, 1].min()) / 2; c = HT - rim
sc = np.sqrt(((hd[:, 0] - cx) / a) ** 2 + ((hd[:, 1] - cy) / b) ** 2 + ((hd[:, 2] - rim) / c) ** 2).max() * 1.035; A_, B_, C_ = a * sc, b * sc, c * sc           # grown until every head and hair point above the rim is inside
out_pts = int((np.sqrt(((hd[:, 0] - cx) / A_) ** 2 + ((hd[:, 1] - cy) / B_) ** 2 + ((hd[:, 2] - rim) / C_) ** 2) > 1).sum())
HM = mat(ROLE + "_Hat", G["hat_rgb"], 0.75, (38, 0.35) if ROLE == "egg_farmer" else None); pieces = []
bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=20, radius=1, location=(cx, cy, rim)); d = bpy.context.object; d.scale = (A_, B_, C_ * (0.92 if ROLE == "egg_farmer" else 1.0) + (0.02 if ROLE == "egg_farmer" else 0)); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bm = bmesh.new(); bm.from_mesh(d.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < rim - 1e-4], context='VERTS'); bm.to_mesh(d.data); bm.free(); d.data.materials.append(HM); pieces.append(d)
if ROLE == "egg_farmer":
    Ro = G["hat_width_share"] * HT / 2; bpy.ops.mesh.primitive_cone_add(vertices=56, radius1=Ro, radius2=max(A_, B_) * 0.98, depth=0.05, end_fill_type='NOTHING', location=(cx, cy, rim - 0.01)); o = bpy.context.object; o.scale = (1, max(1.0, B_ / A_), 1); o.data.materials.append(HM); m = o.modifiers.new("T", 'SOLIDIFY'); m.thickness = 0.008; bpy.ops.object.modifier_apply(modifier="T"); pieces.append(o)
    bpy.ops.mesh.primitive_torus_add(major_radius=A_ * 0.995, minor_radius=0.014, major_segments=48, minor_segments=8, location=(cx, cy, rim + 0.022)); o = bpy.context.object; o.scale = (1, B_ / A_, 1); o.data.materials.append(mat(ROLE + "_HatBand", (120, 78, 44), 0.7)); pieces.append(o)
else:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=12, radius=1, location=(cx, cy - B_ - 0.028, rim + 0.004)); o = bpy.context.object; o.scale = (A_ * 0.74, 0.088, 0.007); o.rotation_euler = (math.radians(9), 0, 0); o.data.materials.append(HM); pieces.append(o)      # the peak
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.012, location=(cx, cy, rim + C_)); o = bpy.context.object; o.data.materials.append(HM); pieces.append(o)                                                                         # the button on top
hat = join(pieces, ROLE + "_Hat"); to_bone(hat, "Head"); parts.append(hat)
print("%s on %s: boots to %.0f mm (%s), painted %s | hat rim at %.0f mm, dome %.0f x %.0f x %.0f mm, head and hair points left outside the dome: %d" % (ROLE, BASE, bt * 1000, G["boot_rgb"], changed, rim * 1000, 2 * A_ * 1000, 2 * B_ * 1000, C_ * 1000, out_pts))
body["dressed_as"] = ROLE; bpy.ops.wm.save_as_mainfile(filepath=outb, compress=True)
# ---------------- 3. pictures
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
gme = bpy.data.meshes.new('Ground'); gme.from_pydata([(-15, -15, 0), (15, -15, 0), (15, 15, 0), (-15, 15, 0)], [], [(0, 1, 2, 3)]); g = bpy.data.objects.new('Ground', gme); scn.collection.objects.link(g); gme.materials.append(mat("G", (175, 182, 172), 0.9))
scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 640; scn.render.resolution_y = 800; t = Vector((0, 0, 0.90))
for vn, ang in (("front", 0), ("quarter", 35), ("side", 90), ("back", 180)):
    a_ = math.radians(ang); cam.location = t + Vector((math.sin(a_), -math.cos(a_), 0.08)) * 5.4; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(OUT, "%s_%s.png" % (ROLE, vn)); bpy.ops.render.render(write_still=True)
print("DONE")
