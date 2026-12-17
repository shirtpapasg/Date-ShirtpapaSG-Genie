"""Give one paw the shape of the other. Every point of the paw to fix (skin tied to its Hand bone) is moved to the nearest
point of the good paw mirrored across her centre plane and shifted so the two paws' centres coincide; the move fades out
towards the wrist (by how strongly the point follows the hand bone), with light relaxing in between so points stay evenly
spread. The number of points and the skin picture do not change. Reports folds before and after.
Usage: python3 -I game_mirror_paw.py IN.blend OUT.blend Right     (the last word is the paw to fix)"""
import bpy, bmesh, sys, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
src, out, bad = sys.argv[-3:]; good = "Left" if bad == "Right" else "Right"
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world; MWi = MW.inverted()
bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); dl = bm.verts.layers.deform.active; gb = body.vertex_groups[bad + "Hand"].index; gg = body.vertex_groups[good + "Hand"].index
wb = {v: v[dl].get(gb, 0) for v in bm.verts}; wg = {v: v[dl].get(gg, 0) for v in bm.verts}
def stats():
    fs = [f for f in bm.faces if all(wb[v] > 0.5 for v in f.verts)]; a = [math.degrees(e.calc_face_angle(0)) for f in fs for e in f.edges if len(e.link_faces) == 2]
    return max(a), float(np.percentile(a, 95)), sum(1 for x in a if x > 60)
b0 = stats(); hx = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x
cb = sum((MW @ v.co for v in bm.verts if wb[v] > 0.8), Vector()) / sum(1 for v in bm.verts if wb[v] > 0.8); cg = sum((MW @ v.co for v in bm.verts if wg[v] > 0.8), Vector()) / sum(1 for v in bm.verts if wg[v] > 0.8)
mir = lambda p: Vector((2 * hx - p.x, p.y, p.z)); off = cb - mir(cg)
gf = [f for f in bm.faces if all(wg[v] > 0.15 for v in f.verts)]; idx = {}; pts = []
for f in gf:
    for v in f.verts:
        if v not in idx: idx[v] = len(pts); pts.append(mir(MW @ v.co) + off)
bvh = BVHTree.FromPolygons(pts, [tuple(idx[v] for v in reversed(f.verts)) for f in gf])
mv = [v for v in bm.verts if wb[v] > 0.35]; P = {v: MW @ v.co for v in bm.verts if wb[v] > 0.2}; O = {v: P[v].copy() for v in mv}
def fade(w): t = min(1.0, max(0.0, (w - 0.35) / 0.45)); return t * t * (3 - 2 * t)
nb = {v: [e.other_vert(v) for e in v.link_edges if e.other_vert(v) in P] for v in mv}
def lay():
    for v in mv: P[v] = O[v].lerp(bvh.find_nearest(P[v])[0], fade(wb[v]))
def relax(n, k):
    for _ in range(n): P.update({v: P[v].lerp(sum((P[w] for w in nb[v]), Vector()) / len(nb[v]), k * fade(wb[v])) for v in mv if nb[v]})
for _ in range(8): lay(); relax(2, 0.4)
lay(); mx = max((P[v] - O[v]).length for v in mv)
for v in mv: v.co = MWi @ P[v]
mvs = set(mv); fixed = 0
for _ in range(25):                                                   # iron out the folds this leaves: only points on a fold sharper than 55 degrees, and their neighbours, are relaxed
    bm.normal_update(); hot = {v for e in bm.edges if len(e.link_faces) == 2 and e.verts[0] in mvs and e.verts[1] in mvs and e.calc_face_angle(0) > math.radians(55) for v in e.verts}
    if not hot: break
    hot |= {w for v in hot for w in nb.get(v, []) if w in mvs}; fixed = max(fixed, len(hot))
    new = {v: v.co.lerp(sum((w.co for w in nb[v]), Vector()) / len(nb[v]), 0.5) for v in hot if nb.get(v)}
    for v, c in new.items(): v.co = c
bm.normal_update(); b1 = stats(); print("folds ironed: up to %d points relaxed" % fixed); bm.to_mesh(me); bm.free(); me.update()
print("%s paw reshaped from the %s paw: %d points moved, largest move %.0f mm; the paws' centres differed by %s mm before lining up" % (bad, good, len(mv), mx * 1000, [round(c * 1000) for c in off]))
print("FOLDS in the %s paw: sharpest before %.0f degrees, after %.0f | 95%% under: before %.0f, after %.0f | folds over 60 degrees: before %d, after %d" % (bad, b0[0], b1[0], b0[1], b1[1], b0[2], b1[2]))
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
