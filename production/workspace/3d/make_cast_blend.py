import bpy, math
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
cast = [('/dev/shm/3d/p3/pip_v3.blend', 'Pip (sculpted)', -4.8), ('/dev/shm/3d/g/pip_glb.blend', 'Pip (your model)', -1.6),
        ('/dev/shm/3d/g/momo_glb.blend', 'Momo (your model)', 1.6), ('/dev/shm/3d/b1/basil_v1.blend', 'Basil (sculpted)', 4.8)]
for path, label, x in cast:
    with bpy.data.libraries.load(path) as (src, dst):
        dst.objects = [n for n in src.objects]
    col = bpy.data.collections.new(label); S.collection.children.link(col)
    holder = bpy.data.objects.new(label, None); col.objects.link(holder); holder.location = (x, 0, 0)
    for o in dst.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        col.objects.link(o)
    for o in dst.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        if o.parent is None: o.parent = holder
    bpy.ops.object.text_add(location=(x, -1.6, -0.45)); t = bpy.context.object; t.data.body = label
    t.data.align_x = 'CENTER'; t.data.size = 0.24; t.rotation_euler = (math.pi/2, 0, 0)
    for c in t.users_collection: c.objects.unlink(t)
    col.objects.link(t)
    m = bpy.data.materials.new('label'); m.use_nodes = True
    m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.05, 0.05, 0.08, 1); t.data.materials.append(m)
# collections from the source files: freestyle "noline" sets are per-file; keep a simple outline for all
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True
S.world.node_tree.nodes['Background'].inputs['Color'].default_value = (1, 1, 1, 1)
S.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.55
def light(name, loc, energy, size):
    L = bpy.data.lights.new(name, 'AREA'); L.energy = energy; L.size = size
    ob = bpy.data.objects.new(name, L); ob.location = loc; S.collection.objects.link(ob)
    d = Vector((0, 0, 1.0)) - Vector(loc); ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
light('key', (-4, -6, 5), 650, 8); light('fill', (6, -5, 3), 220, 8); light('rim', (0, 6, 4), 350, 8)
cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = 13.5
C = bpy.data.objects.new('Camera', cam); S.collection.objects.link(C); S.camera = C
C.location = (0, -20, 1.0); C.rotation_euler = (math.pi/2, 0, 0)
S.render.engine = 'CYCLES'; S.cycles.samples = 32; S.cycles.use_denoising = True
S.render.resolution_x = 1920; S.render.resolution_y = 1080; S.view_settings.view_transform = 'Standard'
S.render.use_freestyle = False; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 1.7
ls = S.view_layers[0].freestyle_settings.linesets[0]; ls.select_by_visibility = True; ls.select_crease = False; ls.select_silhouette = True
ls.linestyle = ls.linestyle or bpy.data.linestyles.new('line'); ls.linestyle.color = (0.12, 0.13, 0.18)
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath='/home/user/Date-ShirtpapaSG-Genie/production/workspace/3d/TheOneApp_3D_cast.blend', compress=True)
S.cycles.samples = 16; S.render.filepath = '/dev/shm/3d/cast.png'; bpy.ops.render.render(write_still=True)
print('DONE')
