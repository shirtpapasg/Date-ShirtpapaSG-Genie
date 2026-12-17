"""Add Uncle Lim's helmet and glasses as separate parts that follow his head bone (objects Lim_Helmet, Lim_Glasses),
after the teacher's paintings: a white helmet with green stripes, a green rim and a dark chin strap; round thin brown
glasses. Sizes come from his own head: the helmet is fitted to the measured width, depth and top of his head, the
glasses are centred on his eye places. Either part can be hidden. Usage: lim_accessories.py IN.blend OUT.blend OUTDIR"""
import bpy, bmesh, sys, os, math, json, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
src, out, OUT = sys.argv[-3:]; os.makedirs(OUT, exist_ok=True); bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world
V = [MW @ v.co for v in me.vertices]; bvh = BVHTree.FromPolygons(V, [tuple(p.vertices) for p in me.polygons]); P = np.array([v[:] for v in V])
EZ, EX = 1.4535, 0.0622          # eye height and half spacing, from lim_face.py's scan
RIM = EZ + 0.092; hd = P[P[:, 2] > RIM]; hx = np.abs(hd[:, 0]).max(); y0, y1 = hd[:, 1].min(), hd[:, 1].max(); top = P[:, 2].max(); yc = (y0 + y1) / 2
print("HEAD above the helmet rim (z %.0f mm): %.0f mm wide, %.0f mm front to back, top at %.0f mm" % (RIM * 1000, 2 * hx * 1000, (y1 - y0) * 1000, top * 1000))
def mat(name, rgb, rough=0.5):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[(c / 255) ** 2.2 for c in rgb], 1); b.inputs["Roughness"].default_value = rough; return m
MATS = [mat("HelmetWhite", (245, 245, 242), 0.35), mat("HelmetGreen", (38, 140, 96), 0.4), mat("Strap", (45, 45, 50), 0.7), mat("GlassesBrown", (120, 72, 42), 0.4)]
def tube(bm, a, b, r, mi, segs=8):
    a, b = Vector(a), Vector(b); d = b - a
    if d.length < 1e-6: return
    M = Matrix.Translation((a + b) / 2) @ Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4(); res = bmesh.ops.create_cone(bm, cap_ends=True, segments=segs, radius1=r, radius2=r, depth=d.length, matrix=M)
    for f in {f for v in res["verts"] for f in v.link_faces}: f.material_index = mi; f.smooth = True
def line(bm, pts, r, mi):
    for a, b in zip(pts, pts[1:]): tube(bm, a, b, r, mi)
def wrap(a, b, n, off):          # points from a to b laid on the skin, lifted off it by 'off'
    out_ = []
    for i in range(n + 1):
        p = Vector(a).lerp(Vector(b), i / n); loc, nor, _, _ = bvh.find_nearest(p); nor = nor.normalized(); out_.append(loc + nor * off)
    return out_
def finish(bm, name):
    m = bpy.data.meshes.new(name); bm.to_mesh(m); bm.free()
    for x in MATS: m.materials.append(x)
    ob = bpy.data.objects.new(name, m); scn.collection.objects.link(ob); ob.parent = rig; ob.parent_type = 'BONE'; ob.parent_bone = "Head"; bpy.context.view_layer.update(); ob.matrix_world = Matrix.Identity(4); return ob
# ---- helmet: a dome fitted over the head above the rim
rx, ry, rz = hx + 0.020, (y1 - y0) / 2 + 0.022, (top - RIM) + 0.032; C = Vector((0, yc, RIM)); bm = bmesh.new()
bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=1.0, matrix=Matrix.Translation(C) @ Matrix.Diagonal((rx, ry, rz, 1)))
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < RIM - 0.004], context='VERTS')
for f in bm.faces:
    c = f.calc_center_median(); fr = abs(c.x) / rx; f.smooth = True; f.material_index = 1 if ((fr < 0.085 or 0.30 < fr < 0.43 or 0.66 < fr < 0.77) and c.z > RIM + 0.022 and abs(c.y - yc) < ry * 0.86) else 0
ring = [C + Vector((rx * math.cos(2 * math.pi * k / 48), ry * math.sin(2 * math.pi * k / 48), 0)) for k in range(49)]; line(bm, ring, 0.011, 1)
for s in (1, -1):
    line(bm, wrap((s * rx * 0.96, yc + 0.01, RIM - 0.01), (s * 0.085, y0 + 0.055, EZ - 0.105), 10, 0.004) + wrap((s * 0.085, y0 + 0.055, EZ - 0.105), (0, y0 + 0.03, EZ - 0.150), 6, 0.004)[1:], 0.0045, 2)
helmet = finish(bm, "Lim_Helmet"); print("HELMET: %.0f mm wide, %.0f mm front to back, %.0f mm tall above its rim" % (2 * rx * 1000, 2 * ry * 1000, rz * 1000))
# ---- glasses: two round rims centred on his eyes, a bridge and two arms
bm = bmesh.new(); GR = 0.031; TH = 0.0026; ys = []
for s in (1, -1):
    h = bvh.ray_cast(Vector((s * EX, -3, EZ)), Vector((0, 1, 0))); ys.append(h[0].y)
gy = min(ys) - 0.014
for s in (1, -1):
    line(bm, [Vector((s * EX + GR * math.cos(2 * math.pi * k / 40), gy, EZ + 0.003 + GR * math.sin(2 * math.pi * k / 40))) for k in range(41)], TH, 3)
    ear = bvh.ray_cast(Vector((s * 3, 0.02, EZ + 0.008)), Vector((-s, 0, 0)))[0]; a = Vector((s * (EX + GR), gy, EZ + 0.006)); m_ = Vector((s * (abs(ear.x) + 0.006), gy + 0.035, EZ + 0.008)); line(bm, [a, m_, Vector((s * (abs(ear.x) + 0.004), ear.y, EZ + 0.008))], TH * 0.9, 3)
line(bm, [Vector(((EX - GR) * (2 * k / 10 - 1), gy - 0.004 * (1 - (2 * k / 10 - 1) ** 2), EZ + 0.006 + 0.006 * (1 - (2 * k / 10 - 1) ** 2))) for k in range(11)], TH, 3)
glasses = finish(bm, "Lim_Glasses"); print("GLASSES: rims %.0f mm across, centred %.1f mm either side at %.1f mm high, %.0f mm in front of his face" % (2 * GR * 1000, EX * 1000, (EZ + 0.003) * 1000, (min(ys) - gy) * 1000))
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True)
# ---- pictures
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 85
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(58), 0, math.radians(25)); sun.data.energy = 2.0; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 560; scn.render.resolution_y = 560; t = Vector((0, 0, EZ + 0.02))
for tag, hh, gg in (("both", False, False), ("glasses", True, False), ("helmet", False, True)):
    helmet.hide_render = hh; glasses.hide_render = gg
    for nm, ang in (("front", 0), ("quarter", 35), ("side", 90), ("back", 180)) if tag == "both" else (("front", 0), ("quarter", 35)):
        a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.04)) * 2.5; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(OUT, "%s_%s.png" % (tag, nm)); bpy.ops.render.render(write_still=True)
print("DONE")
