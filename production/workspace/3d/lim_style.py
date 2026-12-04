"""First-pass restyle of the teacher's Uncle Lim base model (a realistic man) towards the teacher's Uncle Lim paintings,
so he sits with the cartoon buddies: a bigger head, shorter legs and a chunkier body; flat painted colours (skin, blue
checked short-sleeved shirt, olive trousers, brown shoes, dark hair) in place of the photo texture; and flat cartoon
face pieces (dot eyes, round glasses, brows, smile, cheeks) laid on the face. No helmet. A draft for the teacher to modify.
Usage: python3 -I lim_style.py IN.blend OUT.blend OUT.jpg"""
import bpy, sys, math
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
src, dst, out = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); S = bpy.context.scene
o = next(x for x in bpy.data.objects if x.type == 'MESH'); me = o.data; mw = o.matrix_world; inv = mw.inverted(); o.name = "Body"
img = next(n.image for m in me.materials for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
IW, IH = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(IH, IW, -1)[:, :, :3]
uv = me.uv_layers.active.data; vuv = {}
for l in me.loops: vuv.setdefault(l.vertex_index, uv[l.index].uv)
P = np.array([(mw @ v.co)[:] for v in me.vertices]); n = len(P)
tex = np.array([px[int(vuv[i][1] % 1 * (IH - 1)), int(vuv[i][0] % 1 * (IW - 1))] if i in vuv else (0.5, 0.5, 0.5) for i in range(n)])
lum = tex.mean(1); x, y, z = P[:, 0], P[:, 1], P[:, 2]
hx = x[z > 0.90].mean(); hy = y[z > 0.90].mean(); print(f"HEAD centre x {hx:.3f} y {hy:.3f}; top {z.max():.3f}")
# ---- colours by region (measured on the base model, 1 unit tall)
skin = np.array((0.95, 0.76, 0.58)); shirt = np.array((0.56, 0.76, 0.93)); trous = np.array((0.52, 0.60, 0.36)); shoe = np.array((0.40, 0.27, 0.17)); hair = np.array((0.16, 0.14, 0.14))
NECK = 0.855
col = np.tile(shirt, (n, 1)); reg = np.full(n, 1)                   # 1 shirt
m = (lum < 0.42) & (z < 0.60); col[m] = trous; reg[m] = 2
m = z < 0.045; col[m] = shoe; reg[m] = 3
m = z > NECK; col[m] = skin; reg[m] = 0
arm = (np.abs(x - hx) > 0.105) & (z < 0.66) & (z > 0.40) & (reg == 1); col[arm] = skin; reg[arm] = 0     # short sleeves: forearms and hands are skin
hairm = (z > NECK + 0.03) & ((y - hy > 0.012) | (z > 0.975)) & ~((y - hy < 0.02) & (z < 0.972)); col[hairm] = hair; reg[hairm] = 4
# ---- proportions: bigger head, shorter legs, chunkier body
ss = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
k = ss((z - (NECK - 0.02)) / 0.035); HS = 1.9
Q = P.copy()
body_w = 1.14
Q[:, 0] = hx + (x - hx) * (body_w + (HS - body_w) * k); Q[:, 1] = hy + (y - hy) * (body_w + (HS - body_w) * k)
zl = np.where(z < 0.47, z * 0.80, 0.47 * 0.80 + (z - 0.47))                         # legs 20% shorter
zl = np.where(z > NECK, (NECK - 0.47 * 0.20) + (z - NECK) * HS, zl); Q[:, 2] = zl
Q[:, 2] -= Q[:, 2].min(); Hh = Q[:, 2].max(); Q /= Hh; hx /= Hh; hy /= Hh                 # back to 1 unit tall
for i, v in enumerate(me.vertices): v.co = inv @ Vector(Q[i])
me.update()
ca = me.color_attributes.new("LimCol", 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set("color", np.c_[col, np.ones(n)].ravel())
ra = me.attributes.new("region", 'FLOAT', 'POINT'); ra.data.foreach_set("value", reg.astype(np.float32))
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
mat = bpy.data.materials.new("LimFlat"); mat.use_nodes = True; nt = mat.node_tree; bs = nt.nodes["Principled BSDF"]; bs.inputs["Roughness"].default_value = 1.0
at = nt.nodes.new("ShaderNodeAttribute"); at.attribute_name = "LimCol"; at.attribute_type = 'GEOMETRY'
g = nt.nodes.new("ShaderNodeGamma"); g.inputs[1].default_value = 2.2; nt.links.new(at.outputs["Color"], g.inputs[0])
# the shirt's check: thin lighter lines on a grid, only where the region is shirt
tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (24, 24, 24); nt.links.new(tc.outputs["Object"], mp.inputs[0])
bk = nt.nodes.new("ShaderNodeTexBrick"); bk.offset = 0; bk.inputs["Mortar Size"].default_value = 0.08; bk.inputs["Color1"].default_value = (0, 0, 0, 1); bk.inputs["Color2"].default_value = (0, 0, 0, 1); bk.inputs["Mortar"].default_value = (1, 1, 1, 1)
bk.inputs["Brick Width"].default_value = 0.5; bk.inputs["Row Height"].default_value = 0.5; nt.links.new(mp.outputs[0], bk.inputs[0])
rg = nt.nodes.new("ShaderNodeAttribute"); rg.attribute_name = "region"; rg.attribute_type = 'GEOMETRY'
isshirt = nt.nodes.new("ShaderNodeMath"); isshirt.operation = 'COMPARE'; isshirt.inputs[1].default_value = 1.0; isshirt.inputs[2].default_value = 0.3; nt.links.new(rg.outputs["Fac"], isshirt.inputs[0])
mul = nt.nodes.new("ShaderNodeMath"); mul.operation = 'MULTIPLY'; nt.links.new(bk.outputs["Color"], mul.inputs[0]); nt.links.new(isshirt.outputs[0], mul.inputs[1])
mul2 = nt.nodes.new("ShaderNodeMath"); mul2.operation = 'MULTIPLY'; mul2.inputs[1].default_value = 0.55; nt.links.new(mul.outputs[0], mul2.inputs[0])
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.inputs["B"].default_value = (lin(0.80), lin(0.90), lin(0.98), 1)
nt.links.new(mul2.outputs[0], mix.inputs["Factor"]); nt.links.new(g.outputs[0], mix.inputs["A"]); nt.links.new(mix.outputs["Result"], bs.inputs["Base Color"])
me.materials.clear(); me.materials.append(mat)
for p in me.polygons: p.use_smooth = True
# ---- flat cartoon face pieces, laid on the face
W = [mw @ v.co for v in me.vertices]; bvh = BVHTree.FromPolygons(W, [p.vertices[:] for p in me.polygons])
def on(xx, zz, lift=0.004):
    h = bvh.ray_cast(Vector((xx, -3, zz)), Vector((0, 1, 0)))[0]; return Vector((xx, (h.y if h else hy - 0.1) - lift, zz))
top = max(w.z for w in W); neck = (NECK - 0.47 * 0.20) / Hh; hh = top - neck; EZ = neck + 0.50 * hh; EX = 0.20 * hh
verts, faces, mats = [], [], []
def disc(cx, cz, rx, rz, mi, lift=0.004, nseg=28):
    b = len(verts); verts.append(on(cx, cz, lift))
    for i in range(nseg): a = 2 * math.pi * i / nseg; verts.append(on(cx + rx * math.cos(a), cz + rz * math.sin(a), lift))
    for i in range(nseg): faces.append((b, b + 1 + i, b + 1 + (i + 1) % nseg)); mats.append(mi)
def ring(cx, cz, r, w, mi, lift=0.008, nseg=40):
    b = len(verts)
    for i in range(nseg):
        a = 2 * math.pi * i / nseg; verts.append(on(cx + (r - w) * math.cos(a), cz + (r - w) * math.sin(a), lift)); verts.append(on(cx + r * math.cos(a), cz + r * math.sin(a), lift))
    for i in range(nseg): j = (i + 1) % nseg; faces.append((b + 2 * i, b + 2 * i + 1, b + 2 * j + 1, b + 2 * j)); mats.append(mi)
def stroke(pts, w, mi, lift=0.006):
    b = len(verts)
    for (px_, pz_) in pts: verts.append(on(px_, pz_ + w, lift)); verts.append(on(px_, pz_ - w, lift))
    for i in range(len(pts) - 1): faces.append((b + 2 * i, b + 2 * i + 1, b + 2 * i + 3, b + 2 * i + 2)); mats.append(mi)
for sg in (-1, 1):
    disc(hx + sg * EX, EZ, 0.050 * hh, 0.060 * hh, 0)                                 # eye
    disc(hx + sg * EX + 0.014 * hh, EZ + 0.022 * hh, 0.014 * hh, 0.014 * hh, 1, 0.006)   # highlight
    ring(hx + sg * EX, EZ, 0.125 * hh, 0.016 * hh, 2)                                 # glasses
    stroke([(hx + sg * (EX - 0.09 * hh + 0.18 * hh * t), EZ + 0.20 * hh + 0.02 * hh * math.sin(math.pi * t)) for t in np.linspace(0, 1, 9)], 0.010 * hh, 0)   # brow
    disc(hx + sg * 0.30 * hh, EZ - 0.15 * hh, 0.06 * hh, 0.04 * hh, 3, 0.003)           # cheek
stroke([(hx + (-0.075 + 0.15 * t) * hh, EZ) for t in np.linspace(0, 1, 5)], 0.008 * hh, 2, 0.008)        # bridge of the glasses
stroke([(hx + (-0.11 + 0.22 * t) * hh, EZ - 0.27 * hh - 0.045 * hh * math.sin(math.pi * t)) for t in np.linspace(0, 1, 13)], 0.010 * hh, 0)   # smile
fm = bpy.data.meshes.new("LimFace"); fm.from_pydata([inv @ v for v in verts], [], faces); fo = bpy.data.objects.new("Face", fm); S.collection.objects.link(fo)
fo.parent = o.parent; fo.matrix_parent_inverse = o.matrix_parent_inverse.copy(); fo.matrix_basis = o.matrix_basis.copy()
for nm, c in (("LimEye", (0.10, 0.08, 0.08)), ("LimShine", (1, 1, 1)), ("LimGlasses", (0.33, 0.22, 0.14)), ("LimCheek", (0.96, 0.62, 0.55))):
    m_ = bpy.data.materials.new(nm); m_.use_nodes = True; t_ = m_.node_tree; t_.nodes.clear(); e = t_.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (*[lin(v) for v in c], 1)
    t_.links.new(e.outputs[0], t_.nodes.new("ShaderNodeOutputMaterial").inputs[0]); fm.materials.append(m_)
for p, mi in zip(fm.polygons, mats): p.material_index = mi
bpy.ops.wm.save_as_mainfile(filepath=dst)
from PIL import Image
cam = S.camera; cam.data.ortho_scale = 1.3; S.cycles.samples = 24; S.render.resolution_x = 600; S.render.resolution_y = 800; ims = []
for ang in (0, 40, 90, 180):
    t = math.radians(ang); cam.location = (math.sin(t) * 5, -math.cos(t) * 5, 0.5); cam.rotation_euler = (math.radians(90), 0, t)
    S.render.filepath = "/home/user/render_scratch/lim/_l.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (2400, 800)); [sh.paste(im, (i * 600, 0)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
