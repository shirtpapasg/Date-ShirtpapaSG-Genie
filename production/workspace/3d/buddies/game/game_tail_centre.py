"""Move a buddy's tail from the side of the hip to the centre of the back. The tail skin (points tied to Tail1..Tail4) is
cut off as its own object 'Tail', the hole left in the body is closed with plain fur colour, and the tail and its bones are
turned about the body's upright axis until the tail root sits on the centre line behind the body, then pushed against the
back surface found by a ray. Reports the root's sideways offset before and after.
Usage: python3 -I game_tail_centre.py IN.blend OUT.blend OUT.glb"""
import bpy, bmesh, sys, math, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
src, out, glb = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data
tg = {g.index for g in body.vertex_groups if g.name.startswith("Tail")}; t1 = body.vertex_groups["Tail1"].index
tw = np.array([sum(g.weight for g in v.groups if g.group in tg) for v in me.vertices])
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; rgb = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[..., :3]
bpy.context.view_layer.objects.active = body; bpy.ops.object.mode_set(mode='EDIT'); bm = bmesh.from_edit_mesh(me); bm.verts.ensure_lookup_table(); uvl = bm.loops.layers.uv.active
bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-6); bm.verts.ensure_lookup_table()          # weld the seams (the skin picture is kept per corner)
dl = bm.verts.layers.deform.active; twv = {v: sum(w for g, w in v[dl].items() if g in tg) for v in bm.verts}
CUT = float(__import__("os").environ.get("CUT", "0.02"))
for f in bm.faces: f.select = all(twv[v] > CUT for v in f.verts)
tail_faces = [f for f in bm.faces if f.select]; ring = {e for f in tail_faces for e in f.edges if any(not g.select for g in e.link_faces)}
ringpos = [v.co.copy() for v in {v for e in ring for v in e.verts}]; rim_uv = [l[uvl].uv.copy() for e in ring for f in e.link_faces if not f.select for l in f.loops if l.vert in e.verts]
print("TAIL: %d faces cut off, root ring of %d edges" % (len(tail_faces), len(ring)))
bmesh.update_edit_mesh(me); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
tail = next(o for o in bpy.data.objects if o.type == 'MESH' and o is not body); tail.name = "Tail"
# close the hole in the body with one flat fur colour
cols = np.array([rgb[int(u.y % 1 * (H_ - 1)), int(u.x % 1 * (W_ - 1))] for u in rim_uv]); med = np.median(cols, axis=0); fill_uv = rim_uv[int(np.argmin(np.abs(cols - med).sum(1)))]
bm = bmesh.new(); bm.from_mesh(me); uvl = bm.loops.layers.uv.active; dl = bm.verts.layers.deform.active; kd = {tuple(round(c, 5) for c in p) for p in ringpos}
redges = [e for e in bm.edges if e.is_boundary and all(tuple(round(c, 5) for c in v.co) in kd for v in e.verts)]
r = bmesh.ops.triangle_fill(bm, edges=redges, use_beauty=True); nf = [g for g in r["geom"] if isinstance(g, bmesh.types.BMFace)]
for f in nf:
    f.smooth = True
    for l in f.loops: l[uvl].uv = fill_uv
for v in bm.verts:                                                    # the body no longer follows the tail bones
    d = v[dl]; s = sum(d.get(g, 0) for g in tg)
    if s > 0:
        for g in tg:
            if g in d: del d[g]
        hip = body.vertex_groups["Hips"].index; d[hip] = d.get(hip, 0) + s
bmesh.ops.recalc_face_normals(bm, faces=nf); bm.to_mesh(me); bm.free(); me.update()
print("BODY: hole closed with %d faces in fur colour %s; open edges left on the ring: %d" % (len(nf), [round(float(x), 2) for x in med], len(redges) - sum(1 for _ in nf) if not nf else 0))
# flatten the stump the tail left on her hip: each point near the old root is moved to where her skin is on the OTHER
# side of her body (mirror the point across her centre plane, take the nearest skin there, mirror it back)
MWb = body.matrix_world; MWbi = MWb.inverted(); hx = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x
Vb = [MWb @ v.co for v in me.vertices]; bvh0 = BVHTree.FromPolygons(Vb, [tuple(p.vertices) for p in me.polygons]); rootw = sum((MWb @ p for p in ringpos), Vector()) / len(ringpos)
R1, R2 = 0.16, 0.30; nmv = 0; mx = 0.0; moved = set()
for i, p in enumerate(Vb):
    r_ = (p - rootw).length
    if r_ > R2: continue
    q = bvh0.find_nearest(Vector((2 * hx - p.x, p.y, p.z)))[0]; q = Vector((2 * hx - q.x, q.y, q.z)); f_ = 1.0 if r_ < R1 else 1 - (r_ - R1) / (R2 - R1); f_ = f_ * f_ * (3 - 2 * f_)
    d_ = (q - p).length * f_; mx = max(mx, d_); nmv += 1; moved.add(i) if d_ > 0.015 else None; me.vertices[i].co = MWbi @ (p.lerp(q, f_))
uvd = me.uv_layers[0].data; nfl = 0
for p_ in me.polygons:                                               # the crumpled stump skin gets one flat fur colour
    if any(i in moved for i in p_.vertices):
        nfl += 1
        for li in p_.loop_indices: uvd[li].uv = fill_uv
print("STUMP SKIN: %d faces set to plain fur colour" % nfl)
me.update(); print("STUMP: %d points near the old tail root moved onto the shape of her other side; the largest move was %.0f mm" % (nmv, mx * 1000))
# turn the tail and its bones to the centre of the back
MW = body.matrix_world; AW = rig.matrix_world; hips = AW @ rig.data.bones["Hips"].head_local; root = sum((MW @ p for p in ringpos), Vector()) / len(ringpos)
# drop skin that was cut off with the tail but is not tail: points near the root lying far from the tail's bone line
AWm = rig.matrix_world; chain = [AWm @ rig.data.bones["Tail1"].head_local] + [AWm @ rig.data.bones["Tail%d" % i].tail_local for i in (1, 2, 3, 4)]
def dist_line(p):
    best = (1e9, 0.0); acc = 0.0
    for a_, b_ in zip(chain[:-1], chain[1:]):
        ab = b_ - a_; t = max(0.0, min(1.0, (p - a_).dot(ab) / ab.length_squared)); d_ = (p - (a_ + ab * t)).length
        if d_ < best[0]: best = (d_, acc + t * ab.length)
        acc += ab.length
    return best
tot = sum((b_ - a_).length for a_, b_ in zip(chain[:-1], chain[1:])); dd = [dist_line(tail.matrix_world @ v.co) for v in tail.data.vertices]; med = float(np.median([d_ for d_, s_ in dd])); thr = 1.8 * med
bmt = bmesh.new(); bmt.from_mesh(tail.data); bmt.verts.ensure_lookup_table(); kill = [bmt.verts[i] for i, (d_, s_) in enumerate(dd) if d_ > thr and s_ < 0.35 * tot]
bmesh.ops.delete(bmt, geom=kill, context='VERTS'); bmt.to_mesh(tail.data); bmt.free(); tail.data.update()
print("STRAY SKIN: tail is %.0f mm thick at its middle; %d points near the root lying more than %.0f mm from the tail's line removed" % (2 * med * 1000, len(kill), thr * 1000))
TW0 = tail.matrix_world; cen = sum((TW0 @ v.co for v in tail.data.vertices), Vector()) / len(tail.data.vertices)
ang0 = math.atan2(cen.x - root.x, cen.y - root.y)                    # turn about the root until the tail's middle lies straight behind it
R = Matrix.Translation(Vector((root.x, root.y, 0))) @ Matrix.Rotation(ang0, 4, 'Z') @ Matrix.Translation(Vector((-root.x, -root.y, 0)))
bvh = BVHTree.FromPolygons([MW @ v.co for v in me.vertices], [tuple(p.vertices) for p in me.polygons]); hit = bvh.ray_cast(Vector((hips.x, 5, root.z)), Vector((0, -1, 0)))
INS = 0.035; T = Matrix.Translation(Vector((hips.x - root.x, (hit[0].y - INS) - root.y, 0))) @ R
TW = tail.matrix_world; TWi = TW.inverted()
for v in tail.data.vertices: v.co = TWi @ (T @ (TW @ v.co))
tail.data.update(); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); AWi = AW.inverted()
for b in rig.data.edit_bones:
    if b.name.startswith("Tail"): b.head = AWi @ (T @ (AW @ b.head)); b.tail = AWi @ (T @ (AW @ b.tail))
bpy.ops.object.mode_set(mode='OBJECT')
tv = np.array([(TW @ v.co)[:] for v in tail.data.vertices]); tip = tv[np.argmax(np.linalg.norm(tv - np.array((T @ root)[:]), axis=1))]
c2 = tv.mean(0)
print("TURNED %.0f degrees about the tail root | sideways offset from her centre line: root %.1f mm before, %.1f mm after; tail middle %.1f mm before, %.1f mm after; tail tip %.1f mm after; widest point of the tail %.1f mm from the centre line | root %.0f mm inside her back surface, at %.0f%% of her height" % (math.degrees(ang0), (root.x - hips.x) * 1000, ((T @ root).x - hips.x) * 1000, (cen.x - hips.x) * 1000, (c2[0] - hips.x) * 1000, (tip[0] - hips.x) * 1000, np.abs(tv[:, 0] - hips.x).max() * 1000, INS * 1000, 100 * (root.z - min((MW @ v.co).z for v in me.vertices)) / 1.7))
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
