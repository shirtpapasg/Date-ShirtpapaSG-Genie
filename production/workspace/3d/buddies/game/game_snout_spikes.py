"""Give the game-ready Basil the two things the teacher's Basil has and the delivered model lacks:
1. a SNOUT: the plain teal front of the head, just above the cream ruff, is pushed forward into a rounded muzzle
   (smooth falloff, sloping down from the forehead, sharper under the chin). The ruff line is found from the skin colours.
2. BACK SPIKES: a row of big rounded teal spikes from the top of the head down the back to the tail root, placed on the
   back surface by rays on the centre line, coloured with the teal sampled from the crest, bound to the bones under them.
The tail is not touched.
Usage: python3 -I game_snout_spikes.py IMPORT.blend OUT.blend OUT.glb"""
import bpy, sys, math, bmesh, os, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
from mathutils.interpolate import poly_3d_calc
src, out, glb = [x for x in sys.argv if x.endswith((".blend", ".glb"))][-3:]
E = lambda k, d: float(os.environ.get(k, d))
SNOUT = E("SNOUT", 0.115); SN_W = E("SN_W", 0.105); SN_UP = E("SN_UP", 0.105); SN_DN = E("SN_DN", 0.050); SN_ZOFF = E("SN_ZOFF", 0.045)
N = int(E("SPIKES", 9)); SP_TALL = E("SP_TALL", 0.070); SP_LEN = E("SP_LEN", 0.048); SP_W = E("SP_W", 0.030); SP_LEAN = E("SP_LEAN", 0.30)
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
for o in list(bpy.data.objects):
    if (o.type == 'MESH' and len(o.vertex_groups) == 0) or o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
body = next(o for o in bpy.data.objects if o.type == 'MESH'); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
me = body.data; MW = body.matrix_world; MWi = MW.inverted(); V = [MW @ v.co for v in me.vertices]; tris = [tuple(p.vertices) for p in me.polygons]
zs = [v.z for v in V]; H = max(zs) - min(zs); bones = {b.name: rig.matrix_world @ b.head_local for b in rig.data.bones}; xc = bones["Hips"].x
bvh = BVHTree.FromPolygons(V, tris)
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; PX = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[:, :, :3]; uvl = me.uv_layers.active.data
def colour_at(loc, fi):
    p = me.polygons[fi]; w = poly_3d_calc([V[i] for i in p.vertices], loc); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0)))
    return PX[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]
# ---- 1. snout ----
hg = body.vertex_groups["Head"].index; hw = np.array([next((g.weight for g in v.groups if g.group == hg), 0.0) for v in me.vertices])
hv = [V[i] for i in range(len(V)) if hw[i] > 0.5]; hy0 = min(p.y for p in hv); hy1 = max(p.y for p in hv); hz1 = max(p.z for p in hv)
ruff_top = None; prev = None
for i in range(300):                                             # walk down the front centre line until the skin turns cream
    z = hz1 - 0.02 * H - i * 0.002 * H; h = bvh.ray_cast(Vector((xc, -5.0, z)), Vector((0, 1, 0)))
    if h[0] is None: continue
    c = colour_at(h[0], h[2]); cream = c[0] > 0.75 and c[2] > 0.6
    if cream and i > 20: ruff_top = z; front_y = h[0].y; break
zc = ruff_top + SN_ZOFF * H
print("HEAD: front y %.3f, back y %.3f, top z %.3f | ruff starts at z %.3f (%.1f%% of height) | snout centre z %.3f" % (hy0, hy1, hz1, ruff_top, ruff_top / H * 100, zc))
ymid = (hy0 + hy1) / 2; moved = 0; far = 0.0
for i, v in enumerate(me.vertices):
    p = V[i]
    if hw[i] < 0.05 or p.y > ymid: continue
    dz = p.z - zc; fz = math.exp(-0.5 * (dz / ((SN_UP if dz > 0 else SN_DN) * H)) ** 2); fx = math.exp(-0.5 * ((p.x - xc) / (SN_W * H)) ** 2)
    ff = min(1.0, max(0.0, (ymid - p.y) / (0.6 * (ymid - hy0)))); ff = ff * ff * (3 - 2 * ff)
    d = SNOUT * H * fz * fx * ff * min(1.0, hw[i] * 1.5)
    if d > 1e-5:
        q = p + Vector((0, -d, -0.30 * d)); v.co = MWi @ q; V[i] = q; moved += 1; far = max(far, d)
print("SNOUT: %d points moved, furthest %.3f (%.1f%% of height)" % (moved, far, far / H * 100)); me.update()
# ---- 2. back spikes ----
bvh = BVHTree.FromPolygons(V, tris); kd = KDTree(len(V)); [kd.insert(v, i) for i, v in enumerate(V)]; kd.balance()
flat = PX.reshape(-1, 3)[::7]; m = (flat[:, 1] > flat[:, 0] * 1.8) & (flat[:, 2] > flat[:, 0] * 1.5) & (flat[:, 1] > 0.35); teal = np.median(flat[m], axis=0) * np.array([0.6, 0.78, 0.80])   # a little darker, to match the crest in the render
z_lo = bones["Hips"].z + 0.07 * H; z_hi = hz1 - 0.035 * H; pts = []
for i in range(500):
    z = z_lo + (z_hi - z_lo) * i / 499; h = bvh.ray_cast(Vector((xc, 5.0, z)), Vector((0, -1, 0)))
    if h[0] is not None: pts.append((h[0], h[1]))
med = np.median([p[0].y for p in pts]); pts = [p for p in pts if p[0].y < med + 0.22 * H]
L = [0.0]
for i in range(1, len(pts)): L.append(L[-1] + (pts[i][0] - pts[i - 1][0]).length)
total = L[-1]; print("BACK LINE: z %.3f to %.3f, length %.3f = %.1f%% of height; spacing %.1f%% of height" % (pts[0][0].z, pts[-1][0].z, total, total / H * 100, total / N / H * 100))
bm = bmesh.new(); info = []; SEG, RINGS = 14, 7
for k in range(N):
    s = total * (k + 0.5) / N; i = min(max(int(np.searchsorted(L, s)), 2), len(pts) - 3)
    P, nrm = pts[i]; t = (pts[i + 2][0] - pts[i - 2][0]).normalized(); nrm = nrm - t * nrm.dot(t); nrm.x = 0; nrm.normalize(); side = Vector((1, 0, 0))
    f = k / (N - 1); big = 0.80 + 0.20 * math.sin(math.pi * min(1.0, 0.15 + f))
    tall = SP_TALL * H * big; a = SP_LEN * H * big; b = SP_W * H * big; B = P - nrm * 0.014 * H; start = len(bm.verts); rings = []
    for r in range(RINGS):
        u = r / RINGS; rad = math.cos(u * math.pi / 2) ** 0.85; c = B + nrm * (tall * u + 0.014 * H * u) + t * (SP_LEAN * tall * u ** 1.6)
        rings.append([bm.verts.new(c + t * (a * rad * math.cos(2 * math.pi * j / SEG)) + side * (b * rad * math.sin(2 * math.pi * j / SEG))) for j in range(SEG)])
    apex = bm.verts.new(B + nrm * (tall + 0.014 * H) + t * (SP_LEAN * tall))
    for r in range(RINGS - 1):
        for j in range(SEG): bm.faces.new((rings[r][j], rings[r][(j + 1) % SEG], rings[r + 1][(j + 1) % SEG], rings[r + 1][j]))
    for j in range(SEG): bm.faces.new((rings[-1][j], rings[-1][(j + 1) % SEG], apex))
    bm.faces.new(rings[0][::-1]); info.append((k, P, kd.find(P)[1], tall, start, len(bm.verts)))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); sm = bpy.data.meshes.new("BackSpikes"); bm.to_mesh(sm); bm.free()
sp = bpy.data.objects.new("BackSpikes", sm); bpy.context.scene.collection.objects.link(sp)
mat = bpy.data.materials.new("SpikeTeal"); mat.use_nodes = True; bs = mat.node_tree.nodes["Principled BSDF"]; bs.inputs["Base Color"].default_value = (*[float(x) for x in teal], 1); bs.inputs["Roughness"].default_value = 0.45; sm.materials.append(mat)
for p in sm.polygons: p.use_smooth = True
for g in body.vertex_groups: sp.vertex_groups.new(name=g.name)
for k, P, vi, tall, a0, a1 in info:
    w = [(body.vertex_groups[g.group].name, g.weight) for g in me.vertices[vi].groups if g.weight > 0.001]; tot = sum(x[1] for x in w) or 1
    for name, wt in w: sp.vertex_groups[name].add(list(range(a0, a1)), wt / tot, 'REPLACE')
    print("  spike %d: z %.3f, tall %.1f%% of height, main bone %s" % (k + 1, P.z, tall / H * 100, max(w, key=lambda x: x[1])[0]))
sp.parent = rig; sp.matrix_parent_inverse = rig.matrix_world.inverted(); md = sp.modifiers.new("Armature", 'ARMATURE'); md.object = rig
for p in me.polygons: p.use_smooth = True
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
