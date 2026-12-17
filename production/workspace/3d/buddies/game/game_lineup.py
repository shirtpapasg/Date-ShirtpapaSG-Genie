"""Put the three game-ready buddies in one scene, side by side, and render them: proof that the current files load and
show whole, and a first picture of the set together. Usage: python3 -I game_lineup.py OUT.png OUT.blend NAME=FILE ..."""
import bpy, sys, math
from mathutils import Vector
args = sys.argv[sys.argv.index(next(a for a in sys.argv if a.endswith(".png"))):]; outp, outb = args[0], args[1]; items = [a.split("=", 1) for a in args[2:]]
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene; x = -(len(items) - 1) * 0.95
for name, path in items:
    with bpy.data.libraries.load(path, link=False) as (src, dst): dst.objects = [o for o in src.objects]
    objs = [o for o in dst.objects if o is not None and o.type in ('MESH', 'ARMATURE')]; col = bpy.data.collections.new(name); scn.collection.children.link(col)
    for o in objs: col.objects.link(o)
    bpy.context.view_layer.update(); roots = [o for o in objs if o.parent is None]; zs = [(o.matrix_world @ v.co).z for o in objs if o.type == 'MESH' for v in o.data.vertices]; xs = [(o.matrix_world @ v.co).x for o in objs if o.type == 'MESH' for v in o.data.vertices]
    for r in roots: r.location.x += x - (min(xs) + max(xs)) / 2; r.location.z -= min(zs)
    for o in objs:
        if o.type == 'ARMATURE': o.hide_render = True; o.data.display_type = 'STICK'; o.show_in_front = False
    print("%-6s %s | parts: %s | height %.2f" % (name, path.split("/")[-1], [o.name for o in objs], max(zs) - min(zs))); x += 1.9
t = Vector((0, 0, 0.85)); cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.location = (0, -9.5, 1.5); cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); cam.data.lens = 60
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 3
w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.7
scn.render.engine = 'CYCLES'; scn.cycles.samples = 48; scn.render.resolution_x = 1920; scn.render.resolution_y = 1080; scn.render.filepath = outp; bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=outb, compress=True); print("DONE")
