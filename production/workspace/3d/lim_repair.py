"""Repair the teacher's sculpted Uncle Lim: the base mesh was split along its texture seams, so sculpting tore it open
(black cracks). Weld the seams, close the remaining small holes, smooth the shading, and lay the flat face pieces
(eyes, glasses, brows, cheeks, smile) back onto the newly sculpted face so none are buried.
Usage: python3 -I lim_repair.py -- IN.blend OUT.blend OUT.jpg [WELD]"""
import bpy, sys, math, bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
a = sys.argv[sys.argv.index('--') + 1:]; WELD = float(a[3]) if len(a) > 3 else 0.004
bpy.ops.wm.open_mainfile(filepath=a[0], use_scripts=False); S = bpy.context.scene; bpy.context.view_layer.update()
o = bpy.data.objects['Body']; fo = bpy.data.objects['Face']; me = o.data
bm = bmesh.new(); bm.from_mesh(me)
def boundary(): return sum(1 for e in bm.edges if e.is_boundary)
n0, b0 = len(bm.verts), boundary()
sc = o.matrix_world.to_scale().x
bmesh.ops.remove_doubles(bm, verts=[v for v in bm.verts if any(e.is_boundary for e in v.link_edges)], dist=WELD / sc)   # only the torn seam edges are welded
b1 = boundary()
holes = [e for e in bm.edges if e.is_boundary]
if holes: bmesh.ops.holes_fill(bm, edges=holes, sides=0)
b2 = boundary()
for f in bm.faces: f.smooth = True
print(f"MEASURED verts {n0} -> {len(bm.verts)}; open edges {b0} -> {b1} after welding -> {b2} after filling holes")
bm.to_mesh(me); bm.free(); me.update()
# ---- one closed skin: voxel remesh, then carry the colours across from the nearest old point
import numpy as np
from mathutils.kdtree import KDTree
VOX = float(a[4]) if len(a) > 4 else 0.0035
old = me.copy(); kd = KDTree(len(old.vertices))
for v in old.vertices: kd.insert(v.co, v.index)
kd.balance()
md = o.modifiers.new("R", 'REMESH'); md.mode = 'VOXEL'; md.voxel_size = VOX / sc; md.use_smooth_shade = True
bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier="R"); me = o.data
idx = [kd.find(v.co)[1] for v in me.vertices]
for nm, dom, typ, key, w in (("LimCol", 'POINT', 'FLOAT_COLOR', "color", 4), ("region", 'POINT', 'FLOAT', "value", 1), ("chk", 'POINT', 'FLOAT_VECTOR', "vector", 3)):
    src_ = old.attributes[nm]; buf = np.zeros(len(old.vertices) * w, dtype=np.float32); src_.data.foreach_get(key, buf); buf = buf.reshape(-1, w)[idx]
    if nm in me.attributes: me.attributes.remove(me.attributes[nm])
    (me.color_attributes.new(nm, typ, dom) if nm == "LimCol" else me.attributes.new(nm, typ, dom)).data.foreach_set(key, buf.ravel())
if not me.materials: me.materials.append(old.materials[0])
for p_ in me.polygons: p_.use_smooth = True
bm = bmesh.new(); bm.from_mesh(me); print(f"MEASURED closed skin: {len(bm.verts)} points, open edges {sum(1 for e in bm.edges if e.is_boundary)}, separate pieces counted below"); 
seen = set(); parts = 0
for v in bm.verts:
    if v.index in seen: continue
    parts += 1; st = [v]
    while st:
        u = st.pop()
        if u.index in seen: continue
        seen.add(u.index); st += [e.other_vert(u) for e in u.link_edges]
print("MEASURED separate pieces", parts); bm.free()
MW = o.matrix_world; W = [MW @ v.co for v in me.vertices]; bvh = BVHTree.FromPolygons(W, [p.vertices[:] for p in me.polygons])
FW = fo.matrix_world; FI = FW.inverted(); LIFT = {'LimEye': 0.004, 'LimShine': 0.006, 'LimGlasses': 0.008, 'LimCheek': 0.003}
vl = {}
for p in fo.data.polygons:
    nm = fo.data.materials[p.material_index].name
    for vi in p.vertices: vl[vi] = max(vl.get(vi, 0), LIFT.get(nm, 0.005))
moved = []
for v in fo.data.vertices:
    w = FW @ v.co; h = bvh.ray_cast(Vector((w.x, w.y - 1.0, w.z)), Vector((0, 1, 0)))[0]
    if h: moved.append(abs((h.y - vl.get(v.index, 0.005)) - w.y)); v.co = FI @ Vector((w.x, h.y - vl.get(v.index, 0.005), w.z))
gv = [v for v in fo.data.vertices if abs(vl.get(v.index, 0) - 0.008) < 1e-6]; gy = sorted((FW @ v.co).y for v in gv); gflat = gy[int(len(gy) * 0.15)]
for v in gv: w = FW @ v.co; v.co = FI @ Vector((w.x, gflat, w.z))          # the glasses are one flat frame in front of the eyes, like real ones
print(f"MEASURED face pieces: {len(moved)} points re-laid, moved by up to {max(moved or [0]):.4f}, median {sorted(moved or [0])[len(moved)//2]:.4f}")
bpy.ops.wm.save_as_mainfile(filepath=a[1])
from PIL import Image
cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.3; S.cycles.samples = 24; S.render.resolution_x = 600; S.render.resolution_y = 800; ims = []
for ang in (0, 40, 90, 180):
    t = math.radians(ang); cam.location = (math.sin(t) * 5, -math.cos(t) * 5, 0.5); cam.rotation_euler = (math.radians(90), 0, t)
    S.render.filepath = "/home/user/render_scratch/lim/_l.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
cam.data.ortho_scale = 0.42; cam.location = (0, -5, 0.84); cam.rotation_euler = (math.radians(90), 0, 0); S.render.resolution_x = 800
bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (3200, 800)); x = 0
for im in ims: sh.paste(im, (x, 0)); x += im.width
sh.save(a[2], quality=88)
