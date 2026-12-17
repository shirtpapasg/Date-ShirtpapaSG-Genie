"""Make a buddy's paws plain, as on the teacher's arm sheet: one even paw colour, no pads or spots. Every point of the skin
picture that belongs to a hand (skin weighted to a Hand bone) and is not fur-orange is set to the paw's own cream colour
(the median of the pale points already there). Reports how many spot points were found and how many are left.
Usage: python3 -I game_paw_plain.py IN.blend OUT.blend OUT.glb"""
import bpy, sys, numpy as np
src, out, glb = [x for x in sys.argv if x.endswith((".blend", ".glb"))][-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data
hand = {g.index for g in body.vertex_groups if "Hand" in g.name}; hw = np.array([sum(g.weight for g in v.groups if g.group in hand) for v in me.vertices])
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); rgb = px[..., :3]; uvl = me.uv_layers[0].data; mask = np.zeros((H_, W_), bool); core = np.zeros((H_, W_), bool); nt = 0; nq = 0
for p in me.polygons:
    vi = list(p.vertices)
    if hw[vi].max() < 0.25: continue
    lis = list(p.loop_indices)[:3]; uv = np.array([[uvl[li].uv.x * (W_ - 1), uvl[li].uv.y * (H_ - 1)] for li in lis]); x0, y0 = np.floor(uv.min(0)).astype(int) - 1; x1, y1 = np.ceil(uv.max(0)).astype(int) + 2
    for t in np.linspace(0, 1, 9):                                    # also the triangle's own edges, so slivers and tiny triangles are covered
        for A, B in ((0, 1), (1, 2), (2, 0)):
            q = np.rint(uv[A] * (1 - t) + uv[B] * t).astype(int)
            mask[(q[1] - 1) % H_:(q[1] + 2) % H_ or H_, (q[0] - 1) % W_:(q[0] + 2) % W_ or W_] = True
            if hw[vi].min() >= 0.8: core[(q[1] - 1) % H_:(q[1] + 2) % H_ or H_, (q[0] - 1) % W_:(q[0] + 2) % W_ or W_] = True
    if len(p.vertices) != 3: nq += 1
    d = (uv[1, 1] - uv[2, 1]) * (uv[0, 0] - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (uv[0, 1] - uv[2, 1])
    if abs(d) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); l1 = ((uv[1, 1] - uv[2, 1]) * (gx - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (gy - uv[2, 1])) / d; l2 = ((uv[2, 1] - uv[0, 1]) * (gx - uv[2, 0]) + (uv[0, 0] - uv[2, 0]) * (gy - uv[2, 1])) / d; l3 = 1 - l1 - l2
    e = 1.0 / max(1.0, abs(d) ** 0.5); ins = (l1 > -e) & (l2 > -e) & (l3 > -e); mask[gy[ins] % H_, gx[ins] % W_] = True; nt += 1
    if hw[vi].min() >= 0.8: core[gy[ins] % H_, gx[ins] % W_] = True      # skin that is fully paw: all of it goes plain
from scipy import ndimage as ndi
mask = ndi.binary_dilation(mask, iterations=3)
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]; orange = (b < 0.28) & (r - g > 0.36); pale = (r > 0.9) & (g > 0.82) & (b > 0.6)
lab, nl = ndi.label(mask & orange); small = np.zeros_like(mask); nk = 0
for i, sl in enumerate(ndi.find_objects(lab), 1):
    y0, y1, x0, x1 = max(sl[0].start - 4, 0), min(sl[0].stop + 4, H_), max(sl[1].start - 4, 0), min(sl[1].stop + 4, W_)
    c = lab[y0:y1, x0:x1] == i
    if c.sum() >= 1500: continue
    ring = ndi.binary_dilation(c, iterations=3) & ~c; n = int(ring.sum()); k = int((ring & mask[y0:y1, x0:x1] & ~orange[y0:y1, x0:x1]).sum())
    if n and k / n > 0.85: small[y0:y1, x0:x1] |= c; nk += 1          # a speck with cream all round it: a pad mark, not fur
print("SPECKS: %d dark specks ringed by paw skin painted out (%d texels)" % (nk, int(small.sum())))
orange = orange & ~small & ~core; print('CORE PAW: %d texels, of which %d dark or orange ones painted plain' % (int(core.sum()), int((core & (b < 0.28) & (r - g > 0.36)).sum())))
cream = np.median(rgb[mask & pale], axis=0); spot = mask & ~orange & ~pale; n0 = int(spot.sum()); rgb[mask & ~orange] = cream
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]; left = int((mask & ~((b < 0.28) & (r - g > 0.36)) & (np.abs(rgb - cream).max(2) > 0.02)).sum())
print("images:", [(i.name, tuple(i.size)) for i in bpy.data.images], "| non-triangles:", nq, "| materials:", [m.name for m in me.materials]); print("PAWS: %d hand triangles, %d texels | paw colour %s | spot or pad texels found: %d, left: %d" % (nt, int(mask.sum()), [round(float(x), 2) for x in cream], n0, left))
img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
