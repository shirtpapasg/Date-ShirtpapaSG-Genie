"""Add the row of teal spikes down a lizard buddy's back, as on the teacher's turnaround sheet. Each spike is a diamond-
based pyramid placed on the back surface by measurement (a ray from behind on the centre line), pointing out along the
surface normal, coloured with the teal sampled from the model's own crest, and bound to the same bones as the skin under it.
Usage: python3 -I game_add_back_spikes.py IMPORT.blend OUT.blend OUT.glb [count]"""
import bpy, sys, math, bmesh, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
a = sys.argv; src, out, glb = [x for x in a if x.endswith((".blend", ".glb"))][-3:]; N = int(a[-1]) if a[-1].isdigit() else 10
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
for o in list(bpy.data.objects):
    if (o.type == 'MESH' and len(o.vertex_groups) == 0) or o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
body = next(o for o in bpy.data.objects if o.type == 'MESH'); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
me = body.data; MW = body.matrix_world; V = [MW @ v.co for v in me.vertices]; tris = [tuple(p.vertices) for p in me.polygons]
bvh = BVHTree.FromPolygons(V, tris); kd = KDTree(len(V)); [kd.insert(v, i) for i, v in enumerate(V)]; kd.balance()
zs = [v.z for v in V]; H = max(zs) - min(zs); z0 = min(zs)
bones = {b.name: rig.matrix_world @ b.head_local for b in rig.data.bones}; xc = bones["Hips"].x
# teal of the crest, from the skin picture
img = next(i for i in bpy.data.images if i.size[0] > 0); px = np.array(img.pixels[:], dtype=np.float32).reshape(-1, 4)[::7, :3]
m = (px[:, 1] > px[:, 0] * 1.8) & (px[:, 2] > px[:, 0] * 1.5) & (px[:, 1] > 0.35); teal = np.median(px[m], axis=0) if m.sum() > 50 else np.array([0.1, 0.6, 0.58]); print("TEAL from crest", [round(float(x), 3) for x in teal], "pixels", int(m.sum()))
# centre line of the back: rays from behind (+Y) towards the front
def back_hit(z):
    h = bvh.ray_cast(Vector((xc, 5.0, z)), Vector((0, -1, 0)))
    return (h[0], h[1]) if h[0] is not None else None
z_lo = bones["Hips"].z + 0.10 * H; z_hi = bones["Head"].z + 0.78 * (max(zs) - bones["Head"].z)
pts = []
for i in range(400):
    z = z_lo + (z_hi - z_lo) * i / 399; h = back_hit(z)
    if h and abs(h[0].x - xc) < 0.02: pts.append(h)
# keep only the true back (not the tail): the tail hit jumps far backwards
ys = np.array([p[0].y for p in pts]); med = np.median(ys); pts = [p for p in pts if p[0].y < med + 0.22 * H]
L = [0.0]
for i in range(1, len(pts)): L.append(L[-1] + (pts[i][0] - pts[i - 1][0]).length)
total = L[-1]; print("BACK LINE: %d samples, z %.3f to %.3f, length %.3f (model height %.3f)" % (len(pts), pts[0][0].z, pts[-1][0].z, total, H))
bm = bmesh.new(); info = []
for k in range(N):
    s = total * (k + 0.5) / N; i = int(np.searchsorted(L, s)); i = min(max(i, 1), len(pts) - 2)
    P, nrm = pts[i]; t = (pts[i + 1][0] - pts[i - 1][0]).normalized(); nrm = (nrm - t * nrm.dot(t)); nrm.x = 0; nrm.normalize(); side = Vector((1, 0, 0))
    f = k / (N - 1); big = 0.55 + 0.45 * math.sin(math.pi * (0.15 + 0.8 * f))            # small at the tail end, biggest in the middle, a little smaller at the top
    half_len = 0.46 * total / N; half_w = 0.030 * H * big; tall = 0.052 * H * big; sink = 0.012 * H
    B = P - nrm * sink; base = [B - t * half_len, B + side * half_w, B + t * half_len, B - side * half_w]; apex = P + nrm * tall
    vs = [bm.verts.new(c) for c in base] + [bm.verts.new(apex)]
    for j in range(4): bm.faces.new((vs[j], vs[(j + 1) % 4], vs[4]))
    bm.faces.new(vs[3::-1]); info.append((k, P, kd.find(P)[1], tall))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); sm = bpy.data.meshes.new("BackSpikes"); bm.to_mesh(sm); bm.free()
sp = bpy.data.objects.new("BackSpikes", sm); bpy.context.scene.collection.objects.link(sp)
mat = bpy.data.materials.new("SpikeTeal"); mat.use_nodes = True; bs = mat.node_tree.nodes["Principled BSDF"]; bs.inputs["Base Color"].default_value = (*[float(x) for x in teal], 1); bs.inputs["Roughness"].default_value = 0.6; sm.materials.append(mat)
for p in sm.polygons: p.use_smooth = False
# bind each spike to the bones of the skin under it
for g in body.vertex_groups: sp.vertex_groups.new(name=g.name)
for k, P, vi, tall in info:
    w = [(body.vertex_groups[g.group].name, g.weight) for g in me.vertices[vi].groups if g.weight > 0.001]; tot = sum(x[1] for x in w) or 1
    for name, wt in w: sp.vertex_groups[name].add(list(range(k * 5, k * 5 + 5)), wt / tot, 'REPLACE')
    print("  spike %2d at z %.3f, height %.1f%% of body, bones %s" % (k + 1, P.z, tall / H * 100, [(n, round(x / tot, 2)) for n, x in w]))
sp.parent = rig; sp.matrix_parent_inverse = rig.matrix_world.inverted(); md = sp.modifiers.new("Armature", 'ARMATURE'); md.object = rig
bpy.ops.wm.save_as_mainfile(filepath=out)
bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
