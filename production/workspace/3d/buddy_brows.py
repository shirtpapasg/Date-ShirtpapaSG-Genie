"""Give a generated buddy flat eyebrow pieces (house flat-piece style) that can show surprise.
Measures the painted brows from the texture, paints them out of the texture, and lays a clearer
flat brow over each one. Shape key 'Surprised' lifts and arches both brows.
Usage: python3 -I buddy_brows.py MODEL.blend OUTDIR EYE_XL EYE_XR EYE_Z BROW_HEX"""
import bpy, sys, math, os, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
path, outdir = sys.argv[-6:-4]; EXL, EXR, EZ = map(float, sys.argv[-4:-1]); COL = sys.argv[-1]
bpy.ops.wm.open_mainfile(filepath=path)
o = next(x for x in bpy.data.objects if x.type == 'MESH' and x.name != 'Mouth'); me = o.data; M = o.matrix_world
root = next(x for x in bpy.data.objects if x.name.startswith('ROOT'))
im = next(n.image for n in me.materials[0].node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
W, H = im.size; px = np.array(im.pixels[:], dtype=np.float32).reshape(H, W, 4)
uvl = me.uv_layers.active.data
P = np.array([M @ v.co for v in me.vertices]); yfront = P[P[:, 2] > 0.5][:, 1].min()
GAP = EXR - EXL
bvh = BVHTree.FromPolygons([tuple(p) for p in P], [tuple(f.vertices) for f in me.polygons])
def tri_pixels(poly):
    uv = np.array([uvl[li].uv[:] for li in poly.loop_indices]) * [W - 1, H - 1]
    x0, y0 = np.floor(uv.min(0)).astype(int); x1, y1 = np.ceil(uv.max(0)).astype(int)
    xs, ys = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); a, b, c = uv[:3]
    den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
    if abs(den) < 1e-9: return np.array([], int), np.array([], int)
    l1 = ((b[1] - c[1]) * (xs - c[0]) + (c[0] - b[0]) * (ys - c[1])) / den
    l2 = ((c[1] - a[1]) * (xs - c[0]) + (a[0] - c[0]) * (ys - c[1])) / den
    m = (l1 >= -0.05) & (l2 >= -0.05) & (l1 + l2 <= 1.05)
    return xs[m] % W, ys[m] % H
brows = []
for side, ex in ((-1, EXL), (1, EXR)):
    # search box above this eye
    polys = [p for p in me.polygons if all(P[i][1] < yfront + 0.16 and abs(P[i][0] - ex) < 0.30 * GAP and EZ + 0.38 * GAP < P[i][2] < EZ + 0.74 * GAP for i in p.vertices)]
    cols = []; pix = []
    for p in polys:
        xs, ys = tri_pixels(p); pix.append((p, xs, ys)); cols.append(px[ys, xs, :3])
    allc = np.concatenate(cols); lum = allc.mean(1); med = np.median(lum); fur = np.median(allc[lum > med - 0.03], 0)
    pts = []
    for p, xs, ys in pix:
        l = px[ys, xs, :3].mean(1); d = l < med - 0.07
        if d.any(): pts.append(np.mean([P[i] for i in p.vertices], 0))
    pts = np.array(pts); c = np.median(pts, 0); pts = pts[np.linalg.norm(pts - c, axis=1) < 0.4 * GAP]; c = pts.mean(0)
    xz = pts[:, [0, 2]] - c[[0, 2]]; w_, v_ = np.linalg.eigh(np.cov(xz.T)); ax = v_[:, 1]; ax = ax if ax[0] > 0 else -ax
    L = min(0.20 * GAP, 2.0 * np.sqrt(w_[1]) * 1.25); T = min(0.055 * GAP, max(0.04 * GAP, 2.0 * np.sqrt(w_[0])))
    ang = max(-0.35, min(0.35, math.atan2(ax[1], ax[0]))); ax = np.array([math.cos(ang), math.sin(ang)])
    near = [k_ for k_, (p_, xs_, ys_) in enumerate(pix) if np.linalg.norm(np.mean([P[i] for i in p_.vertices], 0) - c) < 2.4 * L]
    nc = np.concatenate([cols[k_] for k_ in near]); fur = np.median(nc[nc.mean(1) > med - 0.03], 0)      # fur colour right around the brow
    print(f"BROW side {side}: {len(pts)} dark faces, centre x {c[0]:.3f} z {c[2]:.3f}, half length {L:.3f}, half thickness {T:.3f}, tilt {math.degrees(math.atan2(ax[1], ax[0])):.0f} deg")
    # paint the old brow out of the texture
    for p, xs, ys in pix:
        l = px[ys, xs, :3].mean(1); d = l < med - 0.035
        px[ys[d], xs[d], :3] = fur
    brows.append((side, c, ax, L, T))
im.pixels.foreach_set(px.ravel()); im.pack()
N = 24
def brow_ring(c, ax, L, T, lift, arch, side):
    """A soft capsule along the brow line; arch bends its middle upward, lift raises it."""
    nrm = np.array([-ax[1], ax[0]]); nrm = nrm if nrm[1] > 0 else -nrm; pts = []
    for i in range(N):
        th = 2 * math.pi * i / N; u = math.cos(th); v = math.sin(th)
        q = ax * (L * u) + nrm * (T * v * (1 - 0.35 * u * u) + arch * (1 - u * u))
        pts.append((c[0] + q[0], c[2] + q[1] + lift))
    return pts
def on_face(x, z, off=0.004):
    hit = bvh.ray_cast(Vector((x, yfront - 0.4, z)), Vector((0, 1, 0)))[0]
    return Vector((x, (hit.y if hit else yfront) - off, z))
verts, faces = [], []
for b in brows:
    base = len(verts); verts += [(0, 0, 0)] * (N + 1)
    faces += [(base, base + 1 + i, base + 1 + (i + 1) % N) for i in range(N)]
bm = bpy.data.meshes.new('Brows'); bm.from_pydata(verts, [], faces); bo = bpy.data.objects.new('Brows', bm); bpy.context.scene.collection.objects.link(bo)
m = bpy.data.materials.new('BrowFlat'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
rgb = [int(COL[i:i + 2], 16) / 255 for i in (0, 2, 4)]; lin = [((c_ + 0.055) / 1.055) ** 2.4 if c_ > 0.04045 else c_ / 12.92 for c_ in rgb]
em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = (*lin, 1)
nt.links.new(em.outputs[0], nt.nodes.new('ShaderNodeOutputMaterial').inputs[0]); bm.materials.append(m)
def fill(target, lift, arch, thick):
    for bi, (side, c, ax, L, T) in enumerate(brows):
        base = bi * (N + 1); pts = brow_ring(c, ax, L, T * thick, lift, arch, side)
        target[base].co = on_face(sum(p[0] for p in pts) / N, sum(p[1] for p in pts) / N)
        for i, (x, z) in enumerate(pts): target[base + 1 + i].co = on_face(x, z)
fill(bm.vertices, 0.0, 0.0, 1.25); bo.shape_key_add(name='Basis')
k = bo.shape_key_add(name='Surprised'); fill(k.data, 0.12 * GAP, 0.06 * GAP, 1.35)
bo.parent = root; bo.matrix_parent_inverse = root.matrix_world.inverted()
bpy.ops.wm.save_as_mainfile(filepath=path)
S = bpy.context.scene; cam = S.camera; cam.data.ortho_scale = 0.62
mo = bpy.data.objects.get('Mouth'); CX = (EXL + EXR) / 2
if mo and mo.data.shape_keys.animation_data: mo.data.shape_keys.animation_data_clear()
for name, ang in (("front", 0), ("threeq", 40)):
    a = math.radians(ang)
    cam.location = (math.sin(a) * 5 + CX * math.cos(a), -math.cos(a) * 5 + CX * math.sin(a), EZ - 0.04); cam.rotation_euler = (math.radians(90), 0, a)
    for lab, vo, vh, vs in (("calm", 0, 0, 0), ("talk", 1, 0, 0), ("surprised", 0, 1, 1)):
        if mo:
            mo.data.shape_keys.key_blocks['Open'].value = vo; mo.data.shape_keys.key_blocks['Oh'].value = vh
        bm.shape_keys.key_blocks['Surprised'].value = vs
        S.render.filepath = os.path.join(outdir, f"e_{name}_{lab}.png"); bpy.ops.render.render(write_still=True)
