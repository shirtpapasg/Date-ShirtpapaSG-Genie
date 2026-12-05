"""Give a jointed buddy a few modelled chest fur tufts (raised, pointed locks hanging from the neck onto the chest),
rendered with the body's own fur colour. Replaces any earlier ChestFur piece. The tufts copy the body's skin
weights, so they follow the body when the skeleton moves.
Usage: python3 -I chest_fur.py MODEL.blend OUT.jpg CX Z_TOP HALFWIDTH [COUNT]
Z_TOP is the height where the tufts start (just under the chin); the middle tuft is the longest."""
import bpy, sys, math
import numpy as np
from mathutils import Vector, kdtree
from mathutils.bvhtree import BVHTree
args = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
path, out = args[0], args[1]; CX, ZT, HW = map(float, args[2:5]); COUNT = int(args[5]) if len(args) > 5 else 5
bpy.ops.wm.open_mainfile(filepath=path)
S = bpy.context.scene; body = bpy.data.objects["Body"]; rig = bpy.data.objects["RIG"]
old = bpy.data.objects.get("ChestFur")
if old: bpy.data.objects.remove(old)
mw = body.matrix_world; vs = [mw @ v.co for v in body.data.vertices]
bvh = BVHTree.FromPolygons(vs, [p.vertices[:] for p in body.data.polygons])
def hit(x, z, lift):
    h = bvh.ray_cast(Vector((x, -2, z)), Vector((0, 1, 0)))[0]
    return Vector((x, (h.y if h else -0.3) - lift, z))
NU, NV = 12, 18; T = 0.010
verts, faces = [], []
for k in range(COUNT):
    a = (k - (COUNT - 1) / 2) / max(1, (COUNT - 1) / 2)            # -1 .. 1 across the chest
    xc = CX + a * HW * 0.80; Wd = HW / COUNT * 1.55                  # wide enough to overlap their neighbours
    L = 0.062 * (1 - 0.40 * a * a) * (1.0 if k % 2 == 0 else 0.84)   # middle longest, slight variety
    zb = ZT + 0.018 * a * a                                         # the row follows the curve under the chin
    base = len(verts)
    for j in range(NV + 1):
        v = j / NV; hw = Wd * min(1.0, (v / 0.22) ** 0.6) * (1 - v ** 2.6) ** 0.5   # starts as a point under the chin, soft rounded tip
        for i in range(NU + 1):
            u = -1 + 2 * i / NU
            x = xc + u * hw + 0.22 * Wd * v * v * a                 # tips lean outwards a little
            bump = T * (1 - u * u) ** 0.9 * math.sin(math.pi * v ** 1.25) ** 1.1    # rises gently from the chest, fullest near the tip
            verts.append(hit(x, zb - L * v, 0.0012 + bump))
    for j in range(NV):
        for i in range(NU):
            p = base + j * (NU + 1) + i; faces.append((p, p + 1, p + NU + 2, p + NU + 1))
inv = mw.inverted(); me = bpy.data.meshes.new("ChestFur"); me.from_pydata([inv @ v for v in verts], [], faces); me.update()
for p in me.polygons: p.use_smooth = True
o = bpy.data.objects.new("ChestFur", me); S.collection.objects.link(o)
o.parent = body.parent; o.matrix_parent_inverse = body.matrix_parent_inverse.copy(); o.matrix_basis = body.matrix_basis.copy()
# fur colour: what the body texture shows on the chest where the tufts sit
img = next(n.image for m in body.data.materials for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
IW, IH = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(IH, IW, -1)[:, :, :3]
uvl = body.data.uv_layers.active.data; cols = []
for p in body.data.polygons:
    c = mw @ p.center
    if abs(c.x - CX) < HW * 0.7 and ZT - 0.07 < c.z < ZT and c.y < 0:
        u, v = uvl[p.loop_indices[0]].uv; cols.append(px[int(v % 1 * (IH - 1)), int(u % 1 * (IW - 1))])
col = np.median(np.array(cols), 0); print("FUR COLOUR", col.round(3), "from", len(cols), "faces")
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
best = None
for p in body.data.polygons:
    c = mw @ p.center
    if abs(c.x - CX) < HW * 0.5 and ZT - 0.07 < c.z < ZT and c.y < 0:
        u, v = uvl[p.loop_indices[0]].uv; t = px[int(v % 1 * (IH - 1)), int(u % 1 * (IW - 1))]
        d = float(np.abs(t - col).sum())
        if best is None or d < best[0]: best = (d, (u, v))
me.materials.append(next(m for m in body.data.materials if any(n.type == 'TEX_IMAGE' and n.image for n in m.node_tree.nodes)))
uvn = me.uv_layers.new(name="UVMap")
for l in uvn.data: l.uv = best[1]
kd = kdtree.KDTree(len(body.data.vertices))
for v in body.data.vertices: kd.insert(v.co, v.index)
kd.balance()
for g in body.vertex_groups: o.vertex_groups.new(name=g.name)
for v in me.vertices:
    j = kd.find(v.co)[1]
    for g in body.data.vertices[j].groups: o.vertex_groups[body.vertex_groups[g.group].name].add([v.index], g.weight, 'REPLACE')
md = o.modifiers.new("Armature", 'ARMATURE'); md.object = rig
bpy.ops.wm.save_mainfile()
S.cycles.samples = 24; S.render.resolution_x = 700; S.render.resolution_y = 700; cam = S.camera; cam.data.ortho_scale = 0.62
for ob in bpy.data.objects:
    if ob.type == 'MESH' and ob.data.shape_keys:
        ob.data.shape_keys.animation_data_clear()
        for kb in ob.data.shape_keys.key_blocks: kb.value = 0
from PIL import Image
ims = []
for pose in (0, 1):
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
    if pose:
        for s_, sg in ((".L", 1), (".R", -1)): rig.pose.bones["arm" + s_].rotation_euler = (math.radians(-110), 0, math.radians(30 * sg))
        rig.pose.bones["spine"].rotation_euler = (math.radians(8), 0, math.radians(-8))
    for ang in (0, 40):
        t = math.radians(ang); cam.location = (math.sin(t) * 5 + CX * math.cos(t), -math.cos(t) * 5 + CX * math.sin(t), ZT + 0.10); cam.rotation_euler = (math.radians(90), 0, t)
        S.render.filepath = f"/home/user/render_scratch/_cf_{pose}_{ang}.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (2800, 700)); [sh.paste(im, (i * 700, 0)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
