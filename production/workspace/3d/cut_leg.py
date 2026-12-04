"""Cut one leg (or, with env ZMIN set, one arm) off a one-piece buddy model as its own closed part (used for Basil, whose approved model has clear legs).
Keeps the side x > X0 + SLOPE*(z - Z_CROTCH) below Z_TOP, closes the cut, and saves the leg 1 unit tall for assemble_buddy.py.
Usage: python3 -I cut_leg.py IN.blend OUT.blend X0 Z_CROTCH Z_TOP SLOPE YMAX"""
import bpy, bmesh, sys
from mathutils import Vector
src, dst = sys.argv[-7:-5]; X0, ZC, ZT, SL, YMAX = map(float, sys.argv[-5:])
bpy.ops.wm.open_mainfile(filepath=src)
o = bpy.data.objects["Mesh_0"]; o.shape_key_clear(); mw = o.matrix_world.copy()
o.parent = None; o.matrix_world.identity(); o.data.transform(mw)
bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
import os
ZMIN = float(os.environ.get('ZMIN', -1))
keep = lambda p: p.z > ZMIN and p.z < ZT and p.y < YMAX and p.x > X0 + SL * max(0.0, p.z - ZC)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if not keep(v.co)], context='VERTS')
# keep the biggest piece only
seen = set(); best = []
for v in bm.verts:
    if v in seen: continue
    comp = []; st = [v]; seen.add(v)
    while st:
        u = st.pop(); comp.append(u)
        for e in u.link_edges:
            w = e.other_vert(u)
            if w not in seen: seen.add(w); st.append(w)
    if len(comp) > len(best): best = comp
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v not in set(best)], context='VERTS')
uvl = bm.loops.layers.uv.verify()
rim = [e for e in bm.edges if len(e.link_faces) == 1]
uv_of = {v: next(l for l in v.link_loops)[uvl].uv.copy() for e in rim for v in e.verts}
new = bmesh.ops.holes_fill(bm, edges=rim, sides=0)["faces"]
new = bmesh.ops.triangulate(bm, faces=new)["faces"]
for f in new:
    f.smooth = True
    for l in f.loops: l[uvl].uv = uv_of.get(l.vert, l[uvl].uv)
bm.normal_update()
zs = [v.co.z for v in bm.verts]; xs = [v.co.x for v in bm.verts]; ys = [v.co.y for v in bm.verts]
h = max(zs) - min(zs); c = Vector(((min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2, min(zs)))
for v in bm.verts: v.co = (v.co - c) / h
bm.to_mesh(o.data); bm.free(); o.data.update(); o.data.materials[:] and None
for m in list(o.data.materials)[1:]: pass
for ob in list(bpy.data.objects):
    if ob is not o: bpy.data.objects.remove(ob)
print("LEG verts", len(o.data.vertices), "height", round(h, 3), "rim", len(rim))
bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=dst)
