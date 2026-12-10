"""Replace a crumpled patch of a buddy's skin with clean new skin. The patch centre is found from the faces whose
skin-picture corners share one point (the flat fur colour given to the tail stump); every face within RADIUS of it is
removed, the hole is filled, the new skin is divided into small even triangles, relaxed, and laid onto the shape of her
OTHER side (mirror across her centre plane). New skin gets the flat fur colour and follows the same bones as its rim.
Usage: RADIUS=0.17 python3 -I game_rebuild_patch.py IN.blend OUT.blend"""
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
src, out = sys.argv[-2:]; RAD = float(os.environ.get("RADIUS", "0.17")); EDGE = float(os.environ.get("EDGE", "0.03"))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data
MW = body.matrix_world; MWi = MW.inverted(); hx = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x
bm = bmesh.new(); bm.from_mesh(me); uvl = bm.loops.layers.uv[0]; uv2 = bm.loops.layers.uv[1] if len(bm.loops.layers.uv) > 1 else None
flat = [f for f in bm.faces if max((l[uvl].uv - f.loops[0][uvl].uv).length for l in f.loops) < 1e-7]; C = sum((MW @ f.calc_center_median() for f in flat), Vector()) / len(flat); fuv = flat[0].loops[0][uvl].uv.copy()
def stats(faces):
    a = [math.degrees(e.calc_face_angle(0)) for f in faces for e in f.edges if len(e.link_faces) == 2]
    return max(a), float(np.percentile(a, 95)), sum(1 for f in faces if f.calc_area() < 0.02 * max(e.calc_length() for e in f.edges) ** 2)
zone = lambda: [f for f in bm.faces if (MW @ f.calc_center_median() - C).length < RAD * 1.15]
SC = MW.to_scale().x; was_open = {e for e in bm.edges if e.is_boundary}; open0 = len(was_open)
b0 = stats(zone()); kill = [f for f in bm.faces if all((MW @ v.co - C).length < RAD for v in f.verts)]; nk = len(kill)
f2 = kill[0].loops[0][uv2].uv.copy() if uv2 else None
bmesh.ops.delete(bm, geom=kill, context='FACES'); bm.verts.ensure_lookup_table()
loose = [v for v in bm.verts if not v.link_faces]; bmesh.ops.delete(bm, geom=loose, context='VERTS')
le = [e for e in bm.edges if not e.link_faces]; bmesh.ops.delete(bm, geom=le, context='EDGES')
ring = [e for e in bm.edges if e.is_boundary and e not in was_open and all((MW @ v.co - C).length < RAD * 1.6 for v in e.verts)]; deg = {}
for e in ring:
    for v in e.verts: deg[v] = deg.get(v, 0) + 1
print('RING: %d edges, %d points, of which %d are not on a simple loop' % (len(ring), len(deg), sum(1 for k in deg.values() if k != 2))); rimv = {v for e in ring for v in e.verts}
rimkey = {tuple(round(c, 4) for c in v.co) for v in rimv}; is_rim = lambda v: tuple(round(c, 4) for c in v.co) in rimkey          # rim points known by where they are
rimset = set(rimv)
def newfaces(): return [f for f in bm.faces if all((MW @ v.co - C).length < RAD for v in f.verts)]          # every old face that lay wholly inside the radius was removed, so these are exactly the new ones
print("inside the radius after removal: %d faces (expected 0)" % len(newfaces()))
cen = bm.verts.new(sum((v.co for v in rimset), Vector()) / len(rimset)); dl_ = bm.verts.layers.deform.active; made = 0
if dl_ is not None:                                                    # the centre point follows the bones its rim follows, on average
    acc = {}
    for v in rimset:
        for g_, w_ in v[dl_].items(): acc[g_] = acc.get(g_, 0) + w_ / len(rimset)
    for g_, w_ in acc.items(): cen[dl_][g_] = w_
for e in ring:                                                         # a fan of triangles from the rim to the centre, wound the same way as the skin next to it
    f_ = e.link_faces[0]; lp = next(l for l in f_.loops if l.edge == e); a_, b_ = lp.vert, lp.link_loop_next.vert
    try: bm.faces.new((b_, a_, cen)); made += 1
    except ValueError: pass
bm.faces.ensure_lookup_table(); print("fan: %d faces made from %d rim edges; inside the radius now: %d faces" % (made, len(ring), len(newfaces())))
for _ in range(5):                                                    # divide the new skin until its edges are short and even
    new = newfaces(); nset = set(new); longe = list({e for f in new for e in f.edges if e.calc_length() * SC > EDGE and all(g in nset for g in e.link_faces)})
    if not longe: break
    bmesh.ops.subdivide_edges(bm, edges=longe, cuts=1, use_grid_fill=False); bmesh.ops.triangulate(bm, faces=newfaces())
    new = newfaces(); nset = set(new); bmesh.ops.beautify_fill(bm, faces=new, edges=list({e for f in new for e in f.edges if all(g in nset for g in e.link_faces)}))
new = newfaces(); ns = set(new); inner = [v for v in {v for f in new for v in f.verts} if not is_rim(v)]
others = [f for f in bm.faces if f not in ns]; ov = {}; ovl = []
for f in others:
    for v in f.verts:
        if v not in ov: ov[v] = len(ovl); ovl.append(MW @ v.co)
bvh = BVHTree.FromPolygons(ovl, [tuple(ov[v] for v in f.verts) for f in others]); P = {v: MW @ v.co for f in new for v in f.verts}; nb = {v: [e.other_vert(v) for e in v.link_edges if e.other_vert(v) in P] for v in inner}; inner = [v for v in inner if nb[v]]
def relax(n, k=1.0):
    for _ in range(n): P.update({v: P[v].lerp(sum((P[w] for w in nb[v]), Vector()) / len(nb[v]), k) for v in inner})
def lay():
    for v in inner:
        p = P[v]; q = bvh.find_nearest(Vector((2 * hx - p.x, p.y, p.z)))[0]; P[v] = Vector((2 * hx - q.x, q.y, q.z))
import numpy as _np
def _sp(tag): a_ = _np.array([P[v][:] for v in inner]); print('DEBUG', tag, 'spread', (a_.max(0) - a_.min(0)).round(3), 'points:', len(inner), '| rim points among the new skin:', sum(1 for v in P if is_rim(v)), '| inner with a rim neighbour:', sum(1 for v in inner if any(is_rim(w) for w in nb[v])))
_sp('start'); relax(300); _sp('after relax'); lay(); _sp('after lay')
for _ in range(10): lay(); relax(3, 0.5)
lay(); relax(2, 0.3)
for v in inner: v.co = MWi @ P[v]
for f in new:
    f.smooth = True
    for e in f.edges: e.smooth = True
    for l in f.loops:
        l[uvl].uv = fuv
        if uv2: l[uv2].uv = f2
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.normal_update(); b1 = stats(zone()); hole = sum(1 for e in bm.edges if e.is_boundary) - sum(1 for e in was_open if e.is_valid and e.is_boundary)
bm.to_mesh(me); bm.free(); me.update()
print("PATCH centre %.3f from her centre line, z %.3f | %d old faces removed within %.0f mm; %d new faces, %d new inner points; open edges left round the patch: %d" % (C.x - hx, C.z, nk, RAD * 1000, len(new), len(inner), hole))
print("SHARPEST fold in the area: before %.0f degrees, after %.0f | 95%% of folds under: before %.0f, after %.0f | needle-thin faces: before %d, after %d" % (b0[0], b1[0], b0[1], b1[1], b0[2], b1[2]))
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
