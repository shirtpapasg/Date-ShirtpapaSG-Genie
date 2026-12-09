import bpy, sys, math, os
from mathutils import Vector, Matrix
src, out, tag = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
meshes = [o for o in bpy.data.objects if o.type == 'MESH' and not o.hide_render]
lo = Vector((1e9,) * 3); hi = Vector((-1e9,) * 3)
for o in meshes:
    for c in o.bound_box:
        w = o.matrix_world @ Vector(c); lo = Vector(map(min, lo, w)); hi = Vector(map(max, hi, w))
c = (lo + hi) / 2; size = max(hi - lo)
cam = bpy.data.objects.get("CAM") or bpy.data.objects.new("CAMX", bpy.data.cameras.new("CAMX"))
if cam.name not in scn.collection.all_objects: scn.collection.objects.link(cam)
cam.parent = None; scn.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = size * 1.25
sun = bpy.data.objects.get("SUN") or bpy.data.objects.new("SUNX", bpy.data.lights.new("SUNX", 'SUN'))
if sun.name not in scn.collection.all_objects: scn.collection.objects.link(sun)
sun.data.energy = 2.0
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 1.0
scn.render.engine = 'CYCLES'; scn.cycles.samples = 48; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = scn.render.resolution_y = 1024; scn.render.resolution_percentage = 100
for name, ang in (("front", 0), ("side", 90), ("back", 180)):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ Vector((0, -1, 0)); cam.location = c + d * size * 4; cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler(); sun.rotation_euler = (math.radians(50), 0, math.radians(ang + 30))
    scn.render.filepath = os.path.join(out, f"{tag}_{name}.png"); bpy.ops.render.render(write_still=True)
