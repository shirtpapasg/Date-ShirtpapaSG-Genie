"""Import GLITCH's GLB from the model maker into an empty Blender file, measure it, save it and render four views.
Usage: python3 -I glitch_import.py IN.glb OUT.blend OUTDIR"""
import bpy, sys, bmesh, math, os, numpy as np
from mathutils import Vector
src, out, OUT = sys.argv[-3:]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src); scn = bpy.context.scene
print("OBJECTS", [(o.name, o.type) for o in bpy.data.objects], "| pictures", [(i.name, tuple(i.size)) for i in bpy.data.images])
ob = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); P = np.array([(ob.matrix_world @ v.co)[:] for v in ob.data.vertices])
bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5); opn = sum(1 for e in bm.edges if len(e.link_faces) == 1); bad = sum(1 for e in bm.edges if len(e.link_faces) > 2); seen = set(); parts = []
for v in bm.verts:
    if v in seen: continue
    st = [v]; n = 0; zs = []
    while st:
        x = st.pop()
        if x in seen: continue
        seen.add(x); n += 1; zs.append(x.co.z); st.extend(e.other_vert(x) for e in x.link_edges)
    parts.append(n)
print("MESH %s: %d points, %d triangles | %d separate pieces (largest %s) | open edges %d, faulty edges %d | x %.3f..%.3f (width %.3f), y %.3f..%.3f (depth %.3f), z %.3f..%.3f (height %.3f) | scale %s" % (ob.name, len(ob.data.vertices), sum(len(p.vertices) - 2 for p in ob.data.polygons), len(parts), sorted(parts, reverse=True)[:6], opn, bad, P[:, 0].min(), P[:, 0].max(), np.ptp(P[:, 0]), P[:, 1].min(), P[:, 1].max(), np.ptp(P[:, 1]), P[:, 2].min(), P[:, 2].max(), np.ptp(P[:, 2]), tuple(round(v, 3) for v in ob.scale)))
print("LEFT-RIGHT: centre of the points x %.4f | widest point left %.3f, right %.3f" % (P[:, 0].mean(), -P[:, 0].min(), P[:, 0].max())); bm.free()
for i in bpy.data.images:
    if i.size[0]: i.pack()
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True)
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 700; scn.render.resolution_y = 700
t = Vector(((P[:, 0].min() + P[:, 0].max()) / 2, (P[:, 1].min() + P[:, 1].max()) / 2, (P[:, 2].min() + P[:, 2].max()) / 2)); D = 3.1 * max(np.ptp(P[:, 0]), np.ptp(P[:, 2]))
for nm, ang in (("front", 0), ("quarter", 35), ("side", 90), ("back", 180), ("backq", 215)):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.12)) * D; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(OUT, nm + ".png"); bpy.ops.render.render(write_still=True)
print("DONE")
