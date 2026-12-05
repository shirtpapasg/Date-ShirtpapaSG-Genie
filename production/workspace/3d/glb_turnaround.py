"""Import a generated GLB, stand it on the floor at 1 unit tall, save a .blend
and render a 4-view turnaround (front, three-quarter, side, back).
Usage: python3 -I glb_turnaround.py IN.glb OUT.blend OUT.png [samples]
"""
import bpy, sys, math
from mathutils import Vector

src, out_blend, out_png = sys.argv[-4:-1] if sys.argv[-1].isdigit() else sys.argv[-3:]
samples = int(sys.argv[-1]) if sys.argv[-1].isdigit() else 24

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
S = bpy.context.scene
meshes = [o for o in S.objects if o.type == 'MESH']

# bounding box over all meshes, in world space
pts = [o.matrix_world @ Vector(c) for o in meshes for c in o.bound_box]
lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
root = bpy.data.objects.new("ROOT", None)
S.collection.objects.link(root)
for o in S.objects:
    if o.parent is None and o is not root:
        o.parent = root
k = 1.0 / (hi.z - lo.z)
root.scale = (k, k, k)
root.location = (-(lo.x + hi.x) / 2 * k, -(lo.y + hi.y) / 2 * k, -lo.z * k)
print("SIZE", tuple(round(v, 3) for v in (hi - lo)), "tris",
      sum(len(o.data.loop_triangles) or len(o.data.polygons) for o in meshes))

# soft, even light so the painted texture reads true
w = bpy.data.worlds.new("W"); S.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
w.node_tree.nodes["Background"].inputs[1].default_value = 0.75
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN'))
sun.data.energy = 0.8; sun.rotation_euler = (math.radians(50), 0, math.radians(30))
S.collection.objects.link(sun)

cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM"))
cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.3
S.collection.objects.link(cam); S.camera = cam

S.render.engine = 'CYCLES'
S.cycles.samples = samples
S.cycles.use_denoising = True
S.render.film_transparent = False
S.render.resolution_x = 700; S.render.resolution_y = 800
S.view_settings.view_transform = 'Standard'

bpy.ops.wm.save_as_mainfile(filepath=out_blend)

import os
tmp = os.path.dirname(out_png)
shots = []
for name, ang in (("front", 0), ("threeq", 40), ("side", 90), ("back", 180)):
    a = math.radians(ang)
    # model front is assumed to face -Y (glTF +Z forward becomes -Y in Blender)
    cam.location = (math.sin(a) * 5, -math.cos(a) * 5, 0.5)
    cam.rotation_euler = (math.radians(90), 0, a)
    S.render.filepath = os.path.join(tmp, f"_ta_{name}.png")
    bpy.ops.render.render(write_still=True)
    shots.append(S.render.filepath)

from PIL import Image
ims = [Image.open(p).convert("RGB") for p in shots]
sheet = Image.new("RGB", (sum(i.width for i in ims), ims[0].height), "white")
x = 0
for i in ims:
    sheet.paste(i, (x, 0)); x += i.width
sheet.save(out_png)
print("WROTE", out_png)
