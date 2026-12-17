"""Clean the places where a buddy's arms were cut away. The new patch skin on the body and on the back of each arm is
rebuilt as one smooth skin stretched over its rim (solved exactly, not brushed), any hole left is closed, every face is
turned the right way out, and the skin colour is spread evenly over the patch. The rim that joins the old skin does not
move, the skeleton weights are untouched and shape keys move in step.
Usage: python3 -I buddy_clean_cuts.py IN.blend OUT.blend [arm_bulge]"""
import bpy, sys, bmesh, numpy as np
from mathutils import Vector
from scipy.sparse import lil_matrix, csr_matrix
from scipy.sparse.linalg import spsolve
a = [x for x in sys.argv if x.endswith(".blend")]; src, out = a[-2:]
BULGE = float(sys.argv[-1]) if not sys.argv[-1].endswith(".blend") else 0.0
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
for name in ("Body", "Arm.L", "Arm.R"):
    o = bpy.data.objects[name]; me = o.data; pidx = next(i for i, m in enumerate(me.materials) if m.name.endswith("_patch"))
    bm = bmesh.new(); bm.from_mesh(me); col = bm.verts.layers.float_color.get("PatchCol"); shapes = [bm.verts.layers.shape[k] for k in bm.verts.layers.shape.keys()]
    for _ in range(3):                                           # close any hole that was left
        be = [e for e in bm.edges if e.is_boundary]
        if not be: break
        n0 = len(be); r = bmesh.ops.holes_fill(bm, edges=be, sides=0); nf = r["faces"]
        if not nf: nf = bmesh.ops.triangle_fill(bm, use_beauty=True, edges=be)["geom"]; nf = [g for g in nf if isinstance(g, bmesh.types.BMFace)]
        nf = bmesh.ops.triangulate(bm, faces=nf)["faces"] if nf else []
        for f in nf: f.material_index = pidx; f.smooth = True
        print(name, "holes: open edges %d -> %d" % (n0, len([e for e in bm.edges if e.is_boundary])))
        if not nf: break
    bm.verts.ensure_lookup_table(); bm.verts.index_update()
    patch = [f for f in bm.faces if f.material_index == pidx]; pv = {v for f in patch for v in f.verts}
    rim = {v for v in pv if any(f.material_index != pidx for f in v.link_faces)}; inner = [v for v in pv if v not in rim]
    # the cut edge itself: take out the saw teeth (smoothing that does not shrink the loop), then ease the old skin beside it
    seam = [e for e in bm.edges if len(e.link_faces) == 2 and (e.link_faces[0].material_index == pidx) != (e.link_faces[1].material_index == pidx)]
    nbr = {}
    for e in seam:
        u, w = e.verts; nbr.setdefault(u, []).append(w); nbr.setdefault(w, []).append(u)
    start = {v: v.co.copy() for v in bm.verts}
    for it in range(60):
        for lam in (0.5, -0.52):
            new = {v: v.co + lam * (sum((w.co for w in ws), Vector()) / len(ws) - v.co) for v, ws in nbr.items()}
            for v, c in new.items(): v.co = c
    ring1 = {w for v in rim for e in v.link_edges for w in [e.other_vert(v)] if w not in pv}; ring2 = {w for v in ring1 for e in v.link_edges for w in [e.other_vert(v)] if w not in pv and w not in ring1}
    for it in range(12):
        for ring, k in ((ring1, 0.5), (ring2, 0.25)):
            new = {v: v.co.lerp(sum((e.other_vert(v).co for e in v.link_edges), Vector()) / len(v.link_edges), k) for v in ring}
            for v, c in new.items(): v.co = c
    teeth = [(v.co - start[v]).length for v in rim]
    for v in list(rim) + list(ring1) + list(ring2):
        d = v.co - start[v]
        for sl in shapes: v[sl] = v[sl] + d
    print(name, "cut edge: %d points, teeth moved up to %.1f mm (mean %.1f mm); old skin eased on %d points" % (len(rim), max(teeth) * 1000, sum(teeth) / len(teeth) * 1000, len(ring1) + len(ring2)))
    idx = {v.index: i for i, v in enumerate(inner)}; n = len(inner); A = lil_matrix((n, n)); B = np.zeros((n, 3)); C = np.zeros((n, 4))
    for i, v in enumerate(inner):
        nb = [e.other_vert(v) for e in v.link_edges]; A[i, i] = len(nb)
        for w in nb:
            j = idx.get(w.index)
            if j is None:
                B[i] += np.array(w.co)
                if col: C[i] += np.array(w[col])
            else: A[i, j] -= 1
    A = csr_matrix(A); P = np.column_stack([spsolve(A, B[:, k]) for k in range(3)])
    if BULGE and name != "Body":                                  # a gentle dome so the arm keeps some thickness
        phi = spsolve(A, np.ones(n)); phi /= phi.max(); rc = np.mean([np.array(v.co) for v in rim], axis=0)
        rad = float(np.mean([np.linalg.norm(np.array(v.co) - rc) for v in rim])); skin = np.mean([np.array(v.co) for v in bm.verts if v not in pv], axis=0)
        d = P.mean(axis=0) - skin; d /= np.linalg.norm(d) + 1e-9; P += np.outer(np.sqrt(phi), d) * rad * BULGE   # away from the arm's own skin
        print(name, "back of arm domed outwards by %.1f mm (rim radius %.1f mm)" % (rad * BULGE * 1000, rad * 1000))
    mv = []
    for i, v in enumerate(inner):
        nw = P[i]; d = nw - np.array(v.co); mv.append(float(np.linalg.norm(d)))
        for sl in shapes: v[sl] = v[sl] + type(v.co)(d)
        v.co = nw
    if col:
        Cs = np.column_stack([spsolve(A, C[:, k]) for k in range(4)])
        for i, v in enumerate(inner): v[col] = tuple(float(x) for x in np.clip(Cs[i], 0, 1))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    odd = len([e for e in bm.edges if not e.is_manifold and not e.is_boundary])
    print(name, "patch faces %d | rim %d | rebuilt vertices %d | largest move %.1f mm, mean %.1f mm | open edges %d | odd edges %d" % (len(patch), len(rim), n, max(mv) * 1000, float(np.mean(mv)) * 1000, len([e for e in bm.edges if e.is_boundary]), odd))
    bm.to_mesh(me); bm.free()
    if "custom_normal" in me.attributes: me.attributes.remove(me.attributes["custom_normal"])
    for p in me.polygons: p.use_smooth = True
    me.update()
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
