"""Smooth the crumpled patch left on a buddy's hip where the tail used to join. The patch is found exactly: it is the set
of faces whose skin-picture corners all share one point (they were given one flat fur colour when the tail was moved).
Its inner points are first relaxed into an even sheet between the fixed rim (so no face is folded or needle-thin), then
laid onto the shape of her OTHER side (mirror across her centre plane, nearest skin there, mirror back), with light
relaxing in between so the points stay evenly spread. Nothing outside the patch moves. Reports sharpness before and after.
Usage: python3 -I game_smooth_stump.py IN.blend OUT.blend"""
import bpy, bmesh, sys, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
src, out = sys.argv[-2:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data
MW = body.matrix_world; MWi = MW.inverted(); hx = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x
bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table(); uvl = bm.loops.layers.uv[0]
patch = [f for f in bm.faces if max((l[uvl].uv - f.loops[0][uvl].uv).length for l in f.loops) < 1e-7]
pv = {v for f in patch for v in f.verts}; ps = set(patch); inner = [v for v in pv if all(f in ps for f in v.link_faces)]; rim = [v for v in pv if v not in set(inner)]
def sharp(faces):
    a = [math.degrees(e.calc_face_angle(0)) for f in faces for e in f.edges if len(e.link_faces) == 2]; ar = [f.calc_area() for f in faces]
    thin = sum(1 for f in faces if f.calc_area() < 0.02 * max(e.calc_length() for e in f.edges) ** 2)
    return max(a), float(np.percentile(a, 95)), thin
b0 = sharp(patch); P = {v: MW @ v.co for v in pv}; nb = {v: [e.other_vert(v) for e in v.link_edges if e.other_vert(v) in pv] for v in inner}
others = [f for f in bm.faces if f not in ps]; ov = {}; ovl = []
for f in others:
    for v in f.verts:
        if v not in ov: ov[v] = len(ovl); ovl.append(MW @ v.co)
bvh = BVHTree.FromPolygons(ovl, [tuple(ov[v] for v in f.verts) for f in others])
def relax(n, k=1.0):
    for _ in range(n):
        new = {v: P[v].lerp(sum((P[w] for w in nb[v]), Vector()) / len(nb[v]), k) for v in inner if nb[v]}
        P.update(new)
def lay(k=1.0):
    for v in inner:
        p = P[v]; q = bvh.find_nearest(Vector((2 * hx - p.x, p.y, p.z)))[0]; P[v] = p.lerp(Vector((2 * hx - q.x, q.y, q.z)), k)
relax(400)                                                           # an even sheet between the fixed rim
for _ in range(12): lay(1.0); relax(4, 0.5)
lay(1.0); relax(2, 0.3)
mv = max((P[v] - MW @ v.co).length for v in inner)
for v in inner: v.co = MWi @ P[v]
for f in patch: f.smooth = True
bm.normal_update(); b1 = sharp(patch); bm.to_mesh(me); bm.free(); me.update()
print("PATCH: %d faces, %d inner points, %d rim points (rim not moved) | largest move %.0f mm" % (len(patch), len(inner), len(rim), mv * 1000))
print("SHARPEST fold between two faces: before %.0f degrees, after %.0f | 95%% of folds under: before %.0f, after %.0f | needle-thin faces: before %d, after %d" % (b0[0], b1[0], b0[1], b1[1], b0[2], b1[2]))
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
