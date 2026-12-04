"""Give the generated Basil a jaw that opens for speech.
Finds the painted mouth line from the texture, cuts a thin clean band along it,
and adds a shape key 'JawOpen' (0 closed, 1 open) plus a sample 2 s talk action.
Usage: python3 -I basil_jaw.py IN.blend OUT.blend OUTDIR"""
import bpy, sys, math, os, numpy as np
src, dst, outdir = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src)
o = next(x for x in bpy.data.objects if x.type == 'MESH'); me = o.data
M = o.matrix_world; Mi = M.inverted()
im = next(n.image for n in me.materials[0].node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
W, H = im.size; px = np.array(im.pixels[:], dtype=np.float32).reshape(H, W, 4)
uv = me.uv_layers.active.data
P = np.array([M @ v.co for v in me.vertices])
# 1. painted mouth line: dark texels on the front of the head, lowest dark band in each x slice
dark = []
for l in me.loops:
    p = P[l.vertex_index]
    if p[1] > -0.15 or not (0.60 < p[2] < 0.76) or abs(p[0] - 0.06) > 0.26: continue
    u, v = uv[l.index].uv
    if px[int(v % 1 * (H - 1)), int(u % 1 * (W - 1)), :3].sum() < 0.75: dark.append(p)
D = np.array(dark); xs, zs = [], []
for x0 in np.arange(D[:, 0].min(), D[:, 0].max(), 0.02):
    m = (D[:, 0] >= x0) & (D[:, 0] < x0 + 0.02)
    if m.sum() < 4: continue
    z = D[m, 2]; low = z[z < z.min() + 0.012]
    xs.append(x0 + 0.01); zs.append(np.median(low))
xs, zs = np.array(xs), np.array(zs)
keep = zs < np.median(zs) + 0.03                      # drop slices that only caught nostrils or eyes
xs, zs = xs[keep], zs[keep]
CX = (xs.min() + xs.max()) / 2; HW = (xs.max() - xs.min()) / 2
a, b, c = np.polyfit(xs - CX, zs, 2)
f = lambda x: a * (x - CX) ** 2 + b * (x - CX) + c
print(f"MOUTH centre x {CX:.3f}, half width {HW:.3f}, height at centre {c:.3f}, corners {f(CX+HW):.3f}/{f(CX-HW):.3f}, fit error {np.abs(f(xs)-zs).max():.4f}")
def ss(t): t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)
front = (P[:, 1] < -0.12) & (np.abs(P[:, 0] - CX) < HW + 0.03) & (np.abs(P[:, 2] - f(P[:, 0])) < 0.2)
upper = P[:, 2] >= f(P[:, 0])
# 2. clean thin band along the line: faces that straddle it get the mouth-inside colour
E_ = 0.003
inside = bpy.data.materials.new("MouthInside"); inside.use_nodes = True
nt = inside.node_tree; nt.nodes.clear()                 # flat colour, no shading, so the open mouth is one clean shape
em = nt.nodes.new("ShaderNodeEmission"); em.inputs[0].default_value = (0.10, 0.012, 0.025, 1)
nt.links.new(em.outputs[0], nt.nodes.new("ShaderNodeOutputMaterial").inputs[0])
me.materials.append(inside)
band = set()
for poly in me.polygons:
    vs = list(poly.vertices)
    if all(front[i] for i in vs) and len({bool(upper[i]) for i in vs}) == 2:
        poly.material_index = 1; band.update(vs)
for i in band:
    P[i, 2] = f(P[i, 0]) + (E_ if upper[i] else -E_)
    me.vertices[i].co = Mi @ __import__('mathutils').Vector(P[i])
print("BAND faces", sum(p.material_index == 1 for p in me.polygons), "verts", len(band))
# 3. shape key: everything below the line on the front of the head swings down and slightly back
o.shape_key_add(name="Basis"); k = o.shape_key_add(name="JawOpen"); k.slider_max = 1.0
OPEN = 0.05
wx = 1 - ss((np.abs(P[:, 0] - CX) - HW * 0.55) / (HW * 0.5))
wz = ss((P[:, 2] - (f(P[:, 0]) - 0.17)) / 0.13)
wy = ss((-0.10 - P[:, 1]) / 0.10)
w = np.where(upper, 0.0, wx * wz * wy)
for i in np.nonzero(w > 1e-4)[0]:
    q = P[i].copy(); q[2] -= OPEN * w[i]; q[1] += 0.3 * OPEN * w[i]
    k.data[i].co = Mi @ __import__('mathutils').Vector(q)
print("JAW verts moved", int((w > 1e-4).sum()), "max drop", OPEN)
# 4. sample talk: two seconds at 60 fps
S = bpy.context.scene; S.render.fps = 60; S.frame_start = 1; S.frame_end = 120
for fr, val in ((1, 0), (8, .8), (16, .15), (24, 1), (34, .3), (42, .9), (52, 0), (66, .7), (74, .2), (84, 1), (96, .4), (106, .8), (120, 0)):
    k.value = val; k.keyframe_insert("value", frame=fr)
bpy.ops.wm.save_as_mainfile(filepath=dst)
cam = S.camera; cam.data.ortho_scale = 0.75
for name, ang in (("front", 0), ("threeq", 40)):
    a = math.radians(ang)
    cam.location = (math.sin(a) * 5 + CX * math.cos(a), -math.cos(a) * 5 + CX * math.sin(a), 0.74); cam.rotation_euler = (math.radians(90), 0, a)
    for lab, val in (("closed", 0), ("half", .5), ("open", 1)):
        S.frame_set(0); k.value = val; k.keyframe_insert("value", frame=0)
        S.render.filepath = os.path.join(outdir, f"jaw_{name}_{lab}.png"); bpy.ops.render.render(write_still=True)
