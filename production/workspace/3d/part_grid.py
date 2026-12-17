"""Import a generated GLB part, stand it on the floor at 1 unit tall (ROOT empty, front faces -Y), save a .blend
and render front / side / back / top views with a 0.1-unit measuring grid.
Usage: python3 -I part_grid.py IN.glb OUT.blend OUT.jpg"""
import bpy, sys, math, os
from mathutils import Vector
from PIL import Image, ImageDraw
src, out_blend, out_jpg = sys.argv[-3:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
S = bpy.context.scene
meshes = [o for o in S.objects if o.type == 'MESH']
pts = [o.matrix_world @ Vector(c) for o in meshes for c in o.bound_box]
lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)])
root = bpy.data.objects.new("ROOT", None); S.collection.objects.link(root)
for o in S.objects:
    if o.parent is None and o is not root: o.parent = root
k = 1.0 / (hi.z - lo.z); root.scale = (k, k, k)
root.location = (-(lo.x + hi.x) / 2 * k, -(lo.y + hi.y) / 2 * k, -lo.z * k)
print("SIZE", tuple(round(v * k, 3) for v in (hi - lo)), "verts", sum(len(o.data.vertices) for o in meshes))
w = bpy.data.worlds.new("W"); S.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.75
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); sun.data.energy = 0.8
sun.rotation_euler = (math.radians(50), 0, math.radians(30)); S.collection.objects.link(sun)
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.3
S.collection.objects.link(cam); S.camera = cam
S.render.engine = 'CYCLES'; S.cycles.samples = 6; S.cycles.use_denoising = True
S.render.resolution_x = 800; S.render.resolution_y = 800; S.view_settings.view_transform = 'Standard'
bpy.ops.wm.save_as_mainfile(filepath=out_blend)
ims = []; tmp = os.path.dirname(out_jpg)
for nm, ang in (("front", 0), ("side", 90), ("back", 180), ("top", -1)):
    a = math.radians(ang)
    if ang < 0: cam.location = (0, 0, 5); cam.rotation_euler = (0, 0, 0)
    else: cam.location = (math.sin(a) * 5, -math.cos(a) * 5, 0.5); cam.rotation_euler = (math.radians(90), 0, a)
    S.render.filepath = os.path.join(tmp, f"_g_{nm}.png"); bpy.ops.render.render(write_still=True)
    im = Image.open(S.render.filepath).convert("RGB"); d = ImageDraw.Draw(im); kk = 800 / 1.3
    for i in range(-6, 7):
        x = 400 + i * 0.1 * kk; d.line([(x, 0), (x, 800)], fill=(0, 0, 255) if i == 0 else (150, 150, 255)); d.text((x + 2, 2), f"{i/10:.1f}", fill=(0, 0, 200))
        y = 400 - i * 0.1 * kk; d.line([(0, y), (800, y)], fill=(255, 150, 150)); d.text((2, y + 1), f"{(0.5 + i/10) if ang >= 0 else i/10:.1f}", fill=(200, 0, 0))
    ims.append(im)
s = Image.new("RGB", (1600, 1600)); [s.paste(im, ((i % 2) * 800, (i // 2) * 800)) for i, im in enumerate(ims)]; s.save(out_jpg, quality=85)
