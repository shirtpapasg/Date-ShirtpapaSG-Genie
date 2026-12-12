"""Import a rigged GLB from the model maker into an empty Blender file, measure it, and save it.
Usage: python3 -I lim_import.py IN.glb OUT.blend"""
import bpy, sys, bmesh, numpy as np
src, out = sys.argv[-2:]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); print("BONES %d: %s" % (len(rig.data.bones), ", ".join(b.name for b in rig.data.bones)))
print("RIG scale", tuple(round(v, 4) for v in rig.scale), "| actions", [a.name for a in bpy.data.actions])
for o in bpy.data.objects:
    if o.type != 'MESH': continue
    P = np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices]); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
    opn = sum(1 for e in bm.edges if len(e.link_faces) == 1); bad = sum(1 for e in bm.edges if len(e.link_faces) > 2)
    seen = set(); parts = 0
    for v in bm.verts:
        if v in seen: continue
        parts += 1; st = [v]
        while st:
            x = st.pop()
            if x in seen: continue
            seen.add(x); st.extend(e.other_vert(x) for e in x.link_edges)
    print("MESH %s: %d points, %d triangles, %d separate pieces, open edges %d, faulty edges %d | x %.3f..%.3f, y %.3f..%.3f, z %.3f..%.3f | scale %s | materials %s | pictures %s" % (o.name, len(o.data.vertices), sum(len(p.vertices) - 2 for p in o.data.polygons), parts, opn, bad, P[:, 0].min(), P[:, 0].max(), P[:, 1].min(), P[:, 1].max(), P[:, 2].min(), P[:, 2].max(), tuple(round(v, 3) for v in o.scale), [m.name for m in o.data.materials], [(i.name, tuple(i.size)) for i in bpy.data.images]))
    bm.free()
for i in bpy.data.images:
    if i.size[0]: i.pack()
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
