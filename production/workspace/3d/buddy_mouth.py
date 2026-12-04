"""Give a generated buddy a flat, rounded mouth for speech, in the house flat-piece style.
Measures the painted smile from the texture, then lays three flat pieces on the face just under it:
a dark rim, the mouth inside and a pink tongue. Shape keys: Basis = closed (the pieces have no area,
so the face is exactly as painted), 'Open' = rounded open smile, 'Oh' = round surprised mouth.
Usage: python3 -I buddy_mouth.py IN.blend OUT.blend OUTDIR CX ZLO ZHI HALFWIDTH RIM_HEX"""
import bpy, sys, math, os, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
src, dst, outdir = sys.argv[-8:-5]; CX0, ZLO, ZHI, HW0 = map(float, sys.argv[-5:-1]); RIM = sys.argv[-1]
bpy.ops.wm.open_mainfile(filepath=src)
o = bpy.data.objects.get('Body') or bpy.data.objects.get('Mesh_0') or next(x for x in bpy.data.objects if x.type == 'MESH'); me = o.data; M = o.matrix_world
for old in ('Mouth',):
    if bpy.data.objects.get(old): bpy.data.objects.remove(bpy.data.objects[old])
root = next(x for x in bpy.data.objects if x.name.startswith('ROOT'))
im = next(n.image for m_ in me.materials for n in m_.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
W, H = im.size; px = np.array(im.pixels[:], dtype=np.float32).reshape(H, W, 4)
uv = me.uv_layers.active.data
P = np.array([M @ v.co for v in me.vertices]); yfront = P[P[:, 2] > 0.5][:, 1].min()
box, lum, cols = [], [], []
for l in me.loops:
    p = P[l.vertex_index]
    if p[1] > yfront + 0.10 or not (ZLO < p[2] < ZHI) or abs(p[0] - CX0) > HW0: continue
    u, v = uv[l.index].uv; box.append(p); t_ = px[int(v % 1 * (H - 1)), int(u % 1 * (W - 1)), :3]; lum.append(t_.mean()); cols.append(t_)
cols = np.array(cols); box, lum = np.array(box), np.array(lum); SKIN = np.median(cols[lum > np.median(lum) - 0.05], 0); D = box[lum < np.median(lum) - 0.22]
CX = (D[:, 0].min() + D[:, 0].max()) / 2; HW = (D[:, 0].max() - D[:, 0].min()) / 2
zbot = np.percentile(D[:, 2], 8); zcorner = np.median(D[np.abs(D[:, 0] - CX) > 0.75 * HW][:, 2])
print(f"SMILE points {len(D)}, centre x {CX:.3f}, half width {HW:.3f}, bottom z {zbot:.3f}, corner z {zcorner:.3f}")
bvh = BVHTree.FromPolygons([tuple(p) for p in P], [tuple(f.vertices) for f in me.polygons])
WRAP = 0.35
RINGS = 6
N = 48; TH = [2 * math.pi * i / N for i in range(N)]
top = lambda x: zbot + 0.004 + (zcorner - zbot) * (x / HW) ** 2          # runs just under the painted smile
A, B = 0.78 * HW, 1.15 * HW                                              # open smile: half width, depth
zpeak = min(D[np.abs(D[:, 0] - CX) < 0.15 * HW][:, 2].max(), zbot + 0.45 * HW)                 # top of the painted mouth line, under the nose (the upper lip)
AO, BO = 0.70 * HW, 0.86 * HW; ZO = zpeak + 0.004 - BO                   # 'oh' hangs from the upper lip and covers the smile line
if os.environ.get('OH'):                                                 # measured from the teacher's markup: centre z, half width, half height (outer edge)
    ZO, AO, BO = map(float, os.environ['OH'].split(',')); AO -= 0.007; BO -= 0.007
OPENE = [float(v) for v in os.environ['OPENE'].split(',')] if os.environ.get('OPENE') else None   # measured oval for the talking mouth: centre z, half width, half height
def ring(kind, grow=0.0, tongue=False, cover=False):
    pts = []
    for th in TH:
        c, s = math.cos(th), math.sin(th)
        if cover and kind == 'oh':                   # a skin-coloured patch hides the painted smile while the mouth says 'oh'
            zhi_ = zpeak + 0.008; zlo_ = zbot - 0.010                     # stays below the nose
            x = 1.25 * HW * c; z = (zhi_ + zlo_) / 2 + (zhi_ - zlo_) / 2 * s
        elif cover or kind == 'closed':
            x = 0.0; z = top(0)                      # every point on one spot: nothing to see when closed
        elif kind == 'open' and OPENE:
            Z, a_, b_ = OPENE[0], OPENE[1] - 0.007, OPENE[2] - 0.007
            if tongue: x = 0.5 * a_ * c; z = Z - 0.5 * b_ + 0.36 * b_ * s
            else: x = (a_ + grow) * c; z = Z + (b_ + grow) * s
        elif kind == 'open':
            if tongue: x = 0.55 * A * c; z = top(0) - 0.68 * B + 0.26 * B * s
            else: x = (A + grow) * c; z = top(A * c) + ((0.10 * B if s > 0 else B) + grow) * s
        else:
            if tongue: x = 0.6 * AO * c; z = ZO - 0.48 * BO + 0.36 * BO * s
            else: x = (AO + grow) * c; z = ZO + (BO + grow) * s
        pts.append((x, z))
    return pts
def on_face(x, z, off):
    # follow the face only part of the way (WRAP) below the smile line, so the mouth stays a
    # readable flat shape from the side instead of stretching under the chin
    def sy(zz):
        hit = bvh.ray_cast(Vector((CX + x, yfront - 0.4, zz)), Vector((0, 1, 0)))[0]
        return hit.y if hit else yfront
    y0 = sy(max(z, top(0))); y = min(sy(z), y0 + WRAP * (sy(z) - y0))
    return Vector((CX + x, y - off, z))
verts, faces, mats, layers = [], [], [], []
for li, (grow, tongue, off, cover) in enumerate(((0.0, False, 0.002, True), (0.007, False, 0.004, False), (0.0, False, 0.006, False), (0.0, True, 0.008, False))):
    base = len(verts); layers.append((base, grow, tongue, off, cover))
    verts += [(0, 0, 0)] * (1 + RINGS * N)
    for i in range(N): faces.append((base, base + 1 + i, base + 1 + (i + 1) % N)); mats.append(li)
    for r in range(1, RINGS):
        a0, a1 = base + 1 + (r - 1) * N, base + 1 + r * N
        for i in range(N): faces.append((a0 + i, a1 + i, a1 + (i + 1) % N, a0 + (i + 1) % N)); mats.append(li)
mm = bpy.data.meshes.new('Mouth'); mm.from_pydata(verts, [], faces); mo = bpy.data.objects.new('Mouth', mm)
bpy.context.scene.collection.objects.link(mo)
mc = bpy.data.materials.new('MouthCover'); mc.use_nodes = True
mc.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*[float(((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92) for c in SKIN], 1)
mc.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 1.0; mm.materials.append(mc)
for nm, col in (('MouthRim', RIM), ('MouthInside', '5A1522'), ('MouthTongue', 'F08A9C')):
    m = bpy.data.materials.new(nm); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    rgb = [int(col[i:i + 2], 16) / 255 for i in (0, 2, 4)]; lin = [((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92 for c in rgb]
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = (*lin, 1)
    nt.links.new(em.outputs[0], nt.nodes.new('ShaderNodeOutputMaterial').inputs[0]); mm.materials.append(m)
for p, mi in zip(mm.polygons, mats): p.material_index = mi
def fill(target, kind):
    for base, grow, tongue, off, cover in layers:
        pts = ring(kind, grow, tongue, cover); cxm = sum(p[0] for p in pts) / N; czm = sum(p[1] for p in pts) / N
        target[base].co = on_face(cxm, czm, off)
        for r in range(RINGS):
            f_ = (r + 1) / RINGS
            for i, (x, z) in enumerate(pts): target[base + 1 + r * N + i].co = on_face(cxm + (x - cxm) * f_, czm + (z - czm) * f_, off)
fill(mm.vertices, 'closed'); mo.shape_key_add(name='Basis')
for kind, nm in (('open', 'Open'), ('oh', 'Oh')):
    k = mo.shape_key_add(name=nm); fill(k.data, kind)
mo.parent = root; mo.matrix_parent_inverse = root.matrix_world.inverted()
rig_ = bpy.data.objects.get('RIG')
if rig_:                                   # jointed buddy: the mouth rides on the head bone
    bpy.context.view_layer.update(); mw_ = mo.matrix_world.copy(); mo.parent = rig_; mo.parent_type = 'BONE'; mo.parent_bone = 'head'; mo.matrix_world = mw_
S = bpy.context.scene; S.render.fps = 60; S.frame_start = 1; S.frame_end = 120
ko = mm.shape_keys.key_blocks['Open']
for fr, val in ((1, 0), (8, .8), (16, .15), (24, 1), (34, .3), (42, .9), (52, 0), (66, .7), (74, .2), (84, 1), (96, .4), (106, .8), (120, 0)):
    ko.value = val; ko.keyframe_insert('value', frame=fr)
bpy.ops.wm.save_as_mainfile(filepath=dst)
cam = S.camera; cam.data.ortho_scale = 0.62
mm.shape_keys.animation_data.action = None
for name, ang in (("front", 0), ("threeq", 40)):
    a = math.radians(ang)
    cam.location = (math.sin(a) * 5 + CX * math.cos(a), -math.cos(a) * 5 + CX * math.sin(a), zbot + 0.06); cam.rotation_euler = (math.radians(90), 0, a)
    for lab, vo, vh in (("closed", 0, 0), ("half", .5, 0), ("open", 1, 0), ("oh", 0, 1)):
        mm.shape_keys.key_blocks['Open'].value = vo; mm.shape_keys.key_blocks['Oh'].value = vh
        S.render.filepath = os.path.join(outdir, f"m_{name}_{lab}.png"); bpy.ops.render.render(write_still=True)
