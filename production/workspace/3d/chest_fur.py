"""Add a jagged chest fur line to a jointed buddy as a flat line piece laid on the body surface.
The piece copies the body's skin weights, so it follows the body when the skeleton moves.
Usage: python3 -I chest_fur.py MODEL.blend OUT.jpg CX Z0 HALFWIDTH [TEETH] [HEX]
Z0 is the height of the line at the middle; the ends rise slightly, as in the original Pip painting."""
import bpy, sys, math
from mathutils import Vector, kdtree
from mathutils.bvhtree import BVHTree
a = sys.argv[-7:] if len(sys.argv) >= 9 and not sys.argv[-5].endswith('.blend') else None
args = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
path, out = args[0], args[1]; CX, Z0, HW = map(float, args[2:5])
TEETH = int(args[5]) if len(args) > 5 else 7; HEX = args[6] if len(args) > 6 else "3A4060"
bpy.ops.wm.open_mainfile(filepath=path)
S = bpy.context.scene; body = bpy.data.objects["Body"]; rig = bpy.data.objects["RIG"]
old = bpy.data.objects.get("ChestFur")
if old: bpy.data.objects.remove(old)
mw = body.matrix_world; vs = [mw @ v.co for v in body.data.vertices]
bvh = BVHTree.FromPolygons(vs, [p.vertices[:] for p in body.data.polygons])
def hit(x, z):
    h = bvh.ray_cast(Vector((x, -2, z)), Vector((0, 1, 0)))[0]
    return Vector((x, h.y - 0.004, z)) if h else None
AMP, ARCH, TH = 0.024, 0.035, 0.0035
pts = []
n = TEETH * 2
for i in range(n + 1):                       # zigzag: even points up, odd points down
    u = -1 + 2 * i / n; x = CX + u * HW
    pts.append((x, Z0 + ARCH * u * u + (AMP if i % 2 == 0 else -AMP * 0.9)))
fine = []
for (x0, z0), (x1, z1) in zip(pts, pts[1:]):
    for k in range(6): t = k / 6; fine.append((x0 + (x1 - x0) * t, z0 + (z1 - z0) * t))
fine.append(pts[-1])
verts, faces = [], []
for i, (x, z) in enumerate(fine):
    j0, j1 = max(0, i - 1), min(len(fine) - 1, i + 1)
    d = Vector((fine[j1][0] - fine[j0][0], fine[j1][1] - fine[j0][1])).normalized(); nx, nz = -d.y, d.x
    w = TH * (0.35 + 0.65 * math.sin(math.pi * i / (len(fine) - 1)) ** 0.5)   # tapers at both ends
    for sgn in (1, -1):
        p = hit(x + nx * w * sgn, z + nz * w * sgn) or Vector((x, -0.3, z)); verts.append(p)
    if i: b = 2 * i; faces.append((b - 2, b - 1, b + 1, b))
inv = mw.inverted(); me = bpy.data.meshes.new("ChestFur"); me.from_pydata([inv @ v for v in verts], [], faces); me.update()
o = bpy.data.objects.new("ChestFur", me); S.collection.objects.link(o)
o.parent = body.parent; o.matrix_parent_inverse = body.matrix_parent_inverse.copy(); o.matrix_basis = body.matrix_basis.copy()
mat = bpy.data.materials.new("FurLine"); mat.use_nodes = True; nt = mat.node_tree; nt.nodes.clear()
em = nt.nodes.new("ShaderNodeEmission"); outn = nt.nodes.new("ShaderNodeOutputMaterial")
c = [int(HEX[i:i+2], 16) / 255 for i in (0, 2, 4)]; lin = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
em.inputs[0].default_value = (*[lin(v) for v in c], 1); nt.links.new(em.outputs[0], outn.inputs[0]); me.materials.append(mat)
kd = kdtree.KDTree(len(body.data.vertices))
for v in body.data.vertices: kd.insert(v.co, v.index)
kd.balance()
for g in body.vertex_groups: o.vertex_groups.new(name=g.name)
for v in me.vertices:
    j = kd.find(v.co)[1]
    for g in body.data.vertices[j].groups: o.vertex_groups[body.vertex_groups[g.group].name].add([v.index], g.weight, 'REPLACE')
md = o.modifiers.new("Armature", 'ARMATURE'); md.object = rig
bpy.ops.wm.save_mainfile()
S.cycles.samples = 16; S.render.resolution_x = 700; S.render.resolution_y = 800; cam = S.camera; cam.data.ortho_scale = 1.3
from PIL import Image
ims = []
for pose in (0, 1):
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
    if pose:
        rig.pose.bones["arm.L"].rotation_euler = (math.radians(-110), 0, math.radians(30)); rig.pose.bones["arm.R"].rotation_euler = (math.radians(-110), 0, math.radians(-30))
        rig.pose.bones["spine"].rotation_euler = (math.radians(8), 0, math.radians(-8))
    for ang in (0, 40):
        t = math.radians(ang); cam.location = (math.sin(t) * 5, -math.cos(t) * 5, 0.5); cam.rotation_euler = (math.radians(90), 0, t)
        S.render.filepath = f"/home/user/render_scratch/_cf_{pose}_{ang}.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (2800, 800)); [sh.paste(im, (i * 700, 0)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
