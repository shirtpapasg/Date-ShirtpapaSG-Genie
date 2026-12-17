"""Rebuild a buddy's talking mouth so it opens and closes smoothly from the painted smile line.
Closed = a zero-height line just under the smile (nothing to see). 'Open' = the lower lip drops from that line:
flat top, rounded bottom, thin rim, tongue at the bottom. The pieces sit a little further off the face so the
skin can never poke through. All sizes are measured from the mouth already in the file. 'Oh' is left as it is.
Usage: python3 -I mouth_smooth.py IN.blend OUT.blend OUT.jpg [WIDTH DROP]   (fractions of the old oval, default 0.72 0.80)"""
import bpy, sys, math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
a_ = sys.argv[sys.argv.index('--') + 1:]; src, dst, out = a_[:3]; WF, DF = (float(a_[3]), float(a_[4])) if len(a_) > 4 else (0.72, 0.80)
bpy.ops.wm.open_mainfile(filepath=src); S = bpy.context.scene; bpy.context.view_layer.update()
mo = bpy.data.objects['Mouth']; sk = mo.data.shape_keys; kb = sk.key_blocks; sk.animation_data_clear()
for k in kb: k.value = 0.0
body = bpy.data.objects['Body']; BW = body.matrix_world; MW = mo.matrix_world.copy(); MI = MW.inverted()
bvh = BVHTree.FromPolygons([BW @ v.co for v in body.data.vertices], [p.vertices[:] for p in body.data.polygons])
N, RINGS = 48, 6; L = 1 + N * RINGS; nl = len(mo.data.vertices) // L; assert nl * L == len(mo.data.vertices), "unexpected mouth layout"
names = [m.name for m in mo.data.materials]; li_rim, li_in, li_t = names.index('MouthRim'), names.index('MouthInside'), names.index('MouthTongue')
ring = [MW @ kb['Open'].data[li_in * L + 1 + (RINGS - 1) * N + i].co for i in range(N)]
cx = (min(p.x for p in ring) + max(p.x for p in ring)) / 2; a = (max(p.x for p in ring) - min(p.x for p in ring)) / 2
zb, zt = min(p.z for p in ring), max(p.z for p in ring); z0 = (MW @ kb['Basis'].data[li_in * L].co).z; yc = sum(p.y for p in ring) / N
A = WF * a; D = DF * (z0 - zb) if (z0 - zb) > 0.5 * a else DF * 1.1 * a; RISE = 0.16 * D
print(f"MEASURED old oval: centre x {cx:.4f}, half width {a:.4f}, z {zb:.4f} to {zt:.4f}; smile line z {z0:.4f} -> new half width {A:.4f}, drop {D:.4f}")
top = lambda x: z0 - 0.002 + RISE * (x / A) ** 2
def sy(x, z):
    h = bvh.ray_cast(Vector((x, yc - 1.0, z)), Vector((0, 1, 0)))[0]; return h.y if h else yc
def on(x, z, off):
    y0 = sy(x, min(z0, max(z, z0 - 0.3 * D))); y = min(sy(x, z), y0 + 0.5 * (sy(x, z) - y0)); return MI @ Vector((x, y - off, z))
def pts(layer, opened):
    grow = 0.0035 if layer == li_rim else 0.0; o_ = []
    for i in range(N):
        th = 2 * math.pi * i / N; c, s = math.cos(th), math.sin(th)
        if not opened: x = 0.80 * A * c * (0.5 if layer == li_t else 1); z = top(x)                      # all on the smile line: no area
        elif layer == li_t: x = 0.50 * A * c; z = z0 - 0.74 * D + 0.20 * D * s
        else: x = (A + grow) * c; z = top(A * c) + ((0.05 * D if s > 0 else D + RISE * c * c) + grow) * s
        o_.append((cx + x, z))
    return o_
OFF = {li_rim: 0.009, li_in: 0.012, li_t: 0.015}
def fill(data, opened):
    for li in range(nl):
        base = li * L
        if li not in OFF:                                   # any other layer (skin cover) stays collapsed on the line
            for j in range(L): data[base + j].co = on(cx, top(0), 0.004)
            continue
        p = pts(li, opened); mx = sum(q[0] for q in p) / N; mz = sum(q[1] for q in p) / N; data[base].co = on(mx, mz, OFF[li])
        for r in range(RINGS):
            f = (r + 1) / RINGS
            for i, (x, z) in enumerate(p): data[base + 1 + r * N + i].co = on(mx + (x - mx) * f, mz + (z - mz) * f, OFF[li])
ohrel = [kb['Oh'].data[i].co.copy() for i in range(len(mo.data.vertices))] if 'Oh' in kb else None
fill(kb['Basis'].data, False); fill(mo.data.vertices, False); fill(kb['Open'].data, True)
if ohrel:
    for i, c in enumerate(ohrel): kb['Oh'].data[i].co = c
# ---- 'Oh': a skin-coloured patch hides the painted smile line while the mouth is round (measured from the texture)
import numpy as np, bmesh
img = next(n.image for m in body.data.materials for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
IW, IH = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(IH, IW, -1)[:, :, :3]; uvl = body.data.uv_layers.active.data
def texat(x, z):
    h, nrm, fi, d = bvh.ray_cast(Vector((x, yc - 1.0, z)), Vector((0, 1, 0)))
    if h is None: return None
    pl = body.data.polygons[fi]; u = sum((uvl[l].uv for l in pl.loop_indices), Vector((0, 0))) / pl.loop_total
    return px[int(u.y % 1 * (IH - 1)), int(u.x % 1 * (IW - 1))]
G = [(x, z, texat(x, z)) for x in np.linspace(cx - 2.2 * a, cx + 2.2 * a, 120) for z in np.linspace(z0 - 0.03, z0 + 0.05, 70)]
G = [(x, z, c) for x, z, c in G if c is not None]; lum = np.array([c.mean() for _, _, c in G]); sat = np.array([c.max() - c.min() for _, _, c in G])
dark = (lum < np.median(lum) - 0.25) & (sat < 0.25)                      # the dark line, not the pink nose
dx = np.array([g[0] for g in G])[dark]; dz = np.array([g[1] for g in G])[dark]
ohr = [MW @ ohrel[li_rim * L + 1 + (RINGS - 1) * N + i] for i in range(N)]; oh_top = max(p.z for p in ohr)
x0, x1, zl, zh = dx.min() - 0.006, dx.max() + 0.006, dz.min() - 0.006, min(dz.max() + 0.006, oh_top - 0.004)
SKIN = np.median(np.array([g[2] for g in G])[(~dark) & (np.array([g[1] for g in G]) < z0 - 0.012)], 0)
print(f"MEASURED smile line: x {dx.min():.4f} to {dx.max():.4f}, z {dz.min():.4f} to {dz.max():.4f}; cover x {x0:.4f}..{x1:.4f} z {zl:.4f}..{zh:.4f}; oh top {oh_top:.4f}; skin {np.round(SKIN, 2)}")
if 'MouthCover' not in names:
    mc = bpy.data.materials.new('MouthCover'); mc.use_nodes = True; bsd = mc.node_tree.nodes['Principled BSDF']
    bsd.inputs['Base Color'].default_value = (*[float(((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92) for v in SKIN], 1); bsd.inputs['Roughness'].default_value = 1.0; mo.data.materials.append(mc)
    ci = len(mo.data.materials) - 1; NX, NZ = 24, 8
    bm = bmesh.new(); bm.from_mesh(mo.data); lay = {k.name: bm.verts.layers.shape[k.name] for k in kb}
    pt0 = on(cx, top(0), 0.004); grid = []
    for j in range(NZ + 1):
        row = []
        for i in range(NX + 1):
            x = x0 + (x1 - x0) * i / NX; z = zl + (zh - zl) * j / NZ
            # rounded ends so the patch has no square corners
            ex = (2 * i / NX - 1); ez = (2 * j / NZ - 1); z = (zl + zh) / 2 + (z - (zl + zh) / 2) * math.sqrt(max(0.0, 1 - ex ** 6))
            v = bm.verts.new(pt0); v[lay['Basis']] = pt0; v[lay['Open']] = pt0; v[lay['Oh']] = MI @ Vector((x, sy(x, z) - 0.003, z)); row.append(v)
        grid.append(row)
    for j in range(NZ):
        for i in range(NX): f = bm.faces.new((grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i])); f.material_index = ci; f.smooth = True
    bm.to_mesh(mo.data); bm.free(); kb = mo.data.shape_keys.key_blocks
    for i in range(nl * L): kb['Oh'].data[i].co = MI @ ((MW @ kb['Oh'].data[i].co) + Vector((0, -0.006, 0)))      # the round mouth sits clearly in front of the patch
for k in kb: k.value = 0.0
bpy.ops.wm.save_as_mainfile(filepath=dst)
from PIL import Image
cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 0.42; S.render.resolution_x = 420; S.render.resolution_y = 380; S.cycles.samples = 24; ims = []
for ang in (0, 35):
    t = math.radians(ang); cam.location = (cx + math.sin(t) * 5, yc - math.cos(t) * 5, z0 + 0.04); cam.rotation_euler = (math.radians(90), 0, t)
    for v in (0, 0.2, 0.45, 0.7, 1.0, 'oh'):
        kb['Open'].value = 0 if v == 'oh' else v; kb['Oh'].value = 1.0 if v == 'oh' else 0.0; S.render.filepath = "/home/user/render_scratch/pm/_t.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (2520, 760)); [sh.paste(im, ((i % 6) * 420, (i // 6) * 380)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
