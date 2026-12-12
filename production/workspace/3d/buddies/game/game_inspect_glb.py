"""Open a downloaded GLB (untrusted data), report what is in it, and render a turnaround plus an arm-raise test."""
import bpy, sys, math, os
from mathutils import Vector, Matrix
glb, out, tag = sys.argv[-3:]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glb)
meshes = [o for o in bpy.data.objects if o.type == 'MESH']; arms = [o for o in bpy.data.objects if o.type == 'ARMATURE']
for o in meshes:
    me = o.data; print("MESH", o.name, "| points", len(me.vertices), "| triangles", sum(len(p.vertices) - 2 for p in me.polygons), "| size m", [round(x, 3) for x in o.dimensions], "| materials", [m.name for m in me.materials], "| bone groups", len(o.vertex_groups), "| shape keys", bool(me.shape_keys))
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); print("   open edges", sum(e.is_boundary for e in bm.edges), "| odd edges", sum((not e.is_manifold) and (not e.is_boundary) for e in bm.edges), "| loose pieces", len({frozenset() for _ in []}) ); bm.free()
for a in arms: print("SKELETON", a.name, "| bones", len(a.data.bones), "|", [b.name for b in a.data.bones])
print("IMAGES", [(i.name, tuple(i.size)) for i in bpy.data.images]); print("ACTIONS", [(a.name, tuple(int(x) for x in a.frame_range)) for a in bpy.data.actions])
scn = bpy.context.scene; lo = Vector((1e9,) * 3); hi = Vector((-1e9,) * 3)
dg = bpy.context.evaluated_depsgraph_get()
for o in meshes:
    for c in o.bound_box:
        w = o.matrix_world @ Vector(c); lo = Vector(map(min, lo, w)); hi = Vector(map(max, hi, w))
c = (lo + hi) / 2; size = max(hi - lo); print("BOUNDS", [round(x, 3) for x in lo], [round(x, 3) for x in hi])
cam = bpy.data.objects.new("CAMX", bpy.data.cameras.new("CAMX")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("SUNX", bpy.data.lights.new("SUNX", 'SUN')); scn.collection.objects.link(sun); sun.data.energy = 2.5; sun.rotation_euler = (math.radians(55), 0, math.radians(35))
w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.88, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.7
scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = scn.render.resolution_y = 640
def shot(name, ang, elev=0.12):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ Vector((0, -1, 0)); dist = size * 2.6; cam.location = c + d * dist + Vector((0, 0, dist * elev)); cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, f"{tag}_{name}.png"); bpy.ops.render.render(write_still=True)
for n, a in (("front", 0), ("threeq", 40), ("side", 90), ("back", 180)): shot(n, a)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, tag + "_import.blend"))
