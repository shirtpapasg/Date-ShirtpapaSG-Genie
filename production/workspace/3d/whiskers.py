"""Add whiskers to a jointed buddy: three thin tapered strands each side of the muzzle, hugging the cheek and
reaching past it. They ride on the head bone. Replaces any earlier Whiskers piece.
Usage: python3 -I whiskers.py MODEL.blend OUT.jpg CX Z_MID ROOT_DX LENGTH [HEX]"""
import bpy, sys, math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
args = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
path, out = args[0], args[1]; CX, ZM, DX, L = map(float, args[2:6]); HEX = args[6] if len(args) > 6 else "FFFFFF"
bpy.ops.wm.open_mainfile(filepath=path)
S = bpy.context.scene; body = bpy.data.objects["Body"]; rig = bpy.data.objects["RIG"]
old = bpy.data.objects.get("Whiskers")
if old: bpy.data.objects.remove(old)
mw = body.matrix_world; vs = [mw @ v.co for v in body.data.vertices]
bvh = BVHTree.FromPolygons(vs, [p.vertices[:] for p in body.data.polygons])
def surf(x, z):
    h = bvh.ray_cast(Vector((x, -2, z)), Vector((0, 1, 0)))[0]; return h.y if h else None
NS, NR, R0 = 14, 5, 0.0032
verts, faces = [], []
for sg in (1, -1):
    for k, ang in enumerate((16, 0, -16)):
        a = math.radians(ang); z0 = ZM + (1 - k) * 0.016
        path_pts = []; ylast = None; dy = 0.0
        for i in range(NS + 1):
            t = i / NS; x = CX + sg * (DX + L * t * math.cos(a)); z = z0 + L * t * math.sin(a) - 0.035 * L * t * t * 4 * (1 if ang <= 0 else 0.4)
            ys = surf(x, z)
            y = (ys - 0.007) if ys is not None else (ylast + dy)       # hug the cheek, then carry on past its edge
            if ylast is not None:
                y = max(y, ylast)                                        # never curl forwards
                dy = min(y - ylast, 0.03)
            path_pts.append(Vector((x, y, z))); ylast = y
        base = len(verts)
        for i, p in enumerate(path_pts):
            d = (path_pts[min(i + 1, NS)] - path_pts[max(i - 1, 0)]).normalized()
            n1 = d.cross(Vector((0, 0, 1))).normalized(); n2 = d.cross(n1).normalized(); r = R0 * (1 - 0.8 * i / NS)
            for j in range(NR):
                th = 2 * math.pi * j / NR; verts.append(p + (n1 * math.cos(th) + n2 * math.sin(th)) * r)
        for i in range(NS):
            for j in range(NR):
                p0 = base + i * NR + j; p1 = base + i * NR + (j + 1) % NR; faces.append((p0, p1, p1 + NR, p0 + NR))
inv = mw.inverted(); me = bpy.data.meshes.new("Whiskers"); me.from_pydata([inv @ v for v in verts], [], faces); me.update()
for p in me.polygons: p.use_smooth = True
o = bpy.data.objects.new("Whiskers", me); S.collection.objects.link(o)
o.parent = body.parent; o.matrix_parent_inverse = body.matrix_parent_inverse.copy(); o.matrix_basis = body.matrix_basis.copy()
bpy.context.view_layer.update(); m0 = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = 'head'; o.matrix_world = m0
mat = bpy.data.materials.new("WhiskerMat"); mat.use_nodes = True; nt = mat.node_tree; nt.nodes.clear()
c = [int(HEX[i:i+2], 16) / 255 for i in (0, 2, 4)]; lin = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
em = nt.nodes.new("ShaderNodeEmission"); em.inputs[0].default_value = (*[lin(v) for v in c], 1)
nt.links.new(em.outputs[0], nt.nodes.new("ShaderNodeOutputMaterial").inputs[0]); me.materials.append(mat)
bpy.ops.wm.save_mainfile()
S.cycles.samples = 24; S.render.resolution_x = 700; S.render.resolution_y = 700; cam = S.camera; cam.data.ortho_scale = 0.75
for ob in bpy.data.objects:
    if ob.type == 'MESH' and ob.data.shape_keys:
        ob.data.shape_keys.animation_data_clear()
        for kb in ob.data.shape_keys.key_blocks: kb.value = 0
from PIL import Image
ims = []
for ang in (0, 40, 90):
    t = math.radians(ang); cam.location = (math.sin(t) * 5 + CX * math.cos(t), -math.cos(t) * 5 + CX * math.sin(t), ZM + 0.06); cam.rotation_euler = (math.radians(90), 0, t)
    S.render.filepath = f"/home/user/render_scratch/_wh_{ang}.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (2100, 700)); [sh.paste(im, (i * 700, 0)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
