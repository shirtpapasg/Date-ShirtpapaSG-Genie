"""Momo: paint the stripes on her back the same as the back view of the teacher's drawing
(refs/momo_simple_sheet_from_teacher.jpg). The drawing's stripes were measured into a mask (Momo_back_stripe_mask.npy) with
its frame (centre line, neck row, bottom row, body half-width on each row). Every point of the skin picture on the back
half of her trunk is placed in the same frame: across = distance from her centre line as a share of her own half-width at
that height; up = height between the bottom of her trunk and her neck. It becomes stripe colour where the drawing has a
stripe and plain fur colour elsewhere, so the old uneven stripes go. Faces that had no room on the skin picture (the
rebuilt hip patch, all corners on one point) are first given their own free block of the picture so they can take paint.
Usage: python3 -I game_back_stripes.py IN.blend MASK.npy FRAME.json OUT.blend OUT.glb"""
import bpy, sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
src, mp, fp, out, glb = sys.argv[-5:]; M = ndi.gaussian_filter(np.load(mp).astype(np.float32), 1.3); FR = json.load(open(fp)); HWd = np.array(FR["hw"])
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data; MW = np.array(body.matrix_world)
co = np.array([v.co[:] for v in me.vertices]) @ MW[:3, :3].T + MW[:3, 3]
tg = {g.index for g in body.vertex_groups if g.name in ("Hips", "Spine", "Spine01", "Spine02")}; tw = np.array([sum(g.weight for g in v.groups if g.group in tg) for v in me.vertices])
tg2 = tg | {g.index for g in body.vertex_groups if g.name in ("LeftShoulder", "RightShoulder", "neck")}; tw2 = np.array([sum(g.weight for g in v.groups if g.group in tg2) for v in me.vertices])          # the skin between her shoulders and at her neck is repainted too
img = next(i for i in bpy.data.images if i.name == "Image_0"); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); rgb = px[..., :3]; uvd = me.uv_layers[0].data
# 1. give the faces with no room on the picture a free block of it
uv = np.array([d.uv[:] for d in uvd]); flat = [p for p in me.polygons if np.abs(uv[list(p.loop_indices)] - uv[p.loop_indices[0]]).max() < 1e-7]
occ = Image.new("L", (W_, H_), 0); dr = ImageDraw.Draw(occ)
for p in me.polygons: dr.polygon([(float(uv[li][0] * (W_ - 1)), float((1 - uv[li][1]) * (H_ - 1))) for li in p.loop_indices], fill=255, outline=255)
occ = ndi.binary_dilation(np.asarray(occ)[::-1] > 0, iterations=5); ii = np.pad(occ.astype(np.int32).cumsum(0).cumsum(1), ((1, 0), (1, 0))); block = None
for B in range(260, 80, -12):
    s = ii[B:, B:] - ii[:-B, B:] - ii[B:, :-B] + ii[:-B, :-B]; free = np.argwhere(s == 0)
    if len(free): block = (int(free[0][1]), int(free[0][0]), B); break
if flat and block:
    vi = sorted({v for p in flat for v in p.vertices}); Pp = co[vi]; c0 = Pp.mean(0); _, _, Vt = np.linalg.svd(Pp - c0); ab = (Pp - c0) @ Vt[:2].T; lo, hi = ab.min(0), ab.max(0); sc = (block[2] - 12) / (hi - lo).max(); loc = {v: ((ab[k] - lo) * sc + 6 + np.array(block[:2])) / np.array([W_ - 1, H_ - 1]) for k, v in enumerate(vi)}
    for p in flat:
        for li, v in zip(p.loop_indices, p.vertices): uvd[li].uv = loc[v]
    print("PATCH SKIN: %d faces moved to a free %d px block of the skin picture at %s (%.0f px per metre there)" % (len(flat), block[2], block[:2], sc))
else: print("PATCH SKIN: %d faces without room; free block %s" % (len(flat), block))
# 2. frame on the model
trunk = co[tw > 0.5]; zz = np.linspace(trunk[:, 2].min(), trunk[:, 2].max(), 41)
ymid = np.array([(lambda q: (q[:, 1].min() + q[:, 1].max()) / 2 if len(q) else 0.0)(trunk[np.abs(trunk[:, 2] - z) < 0.03]) for z in zz]); ymid = ndi.gaussian_filter1d(ymid, 1.5)          # the middle of her trunk, front to back, at each height
back = [p for p in me.polygons if tw2[list(p.vertices)].min() > 0.3 and co[list(p.vertices)][:, 1].max() > np.interp(co[list(p.vertices)][:, 2].mean(), zz, ymid)]; bv = sorted({v for p in back for v in p.vertices}); bz = co[bv][co[bv][:, 1] > np.interp(co[bv][:, 2], zz, ymid)][:, 2]
zl = float(np.percentile(bz, 0.5)); zh = float((rig.matrix_world @ rig.data.bones["neck"].head_local).z); cx = (trunk[:, 0].min() + trunk[:, 0].max()) / 2
zb = np.linspace(zl, zh, 41); hwm = np.array([np.abs(trunk[np.abs(trunk[:, 2] - z) < 0.03][:, 0] - cx).max() if (np.abs(trunk[:, 2] - z) < 0.03).any() else 0.3 for z in zb]); hwm = ndi.gaussian_filter1d(hwm, 1.5)
# 3. paint
uv = np.array([d.uv[:] for d in uvd]); n = ns = 0; Y, X, U, Hh = [], [], [], []
for p in back:
    vi = list(p.vertices); lis = list(p.loop_indices)[:3]; t = uv[lis] * np.array([W_ - 1, H_ - 1]); x0, y0 = np.floor(t.min(0)).astype(int) - 1; x1, y1 = np.ceil(t.max(0)).astype(int) + 2
    d = (t[1, 1] - t[2, 1]) * (t[0, 0] - t[2, 0]) + (t[2, 0] - t[1, 0]) * (t[0, 1] - t[2, 1])
    if abs(d) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); l1 = ((t[1, 1] - t[2, 1]) * (gx - t[2, 0]) + (t[2, 0] - t[1, 0]) * (gy - t[2, 1])) / d; l2 = ((t[2, 1] - t[0, 1]) * (gx - t[2, 0]) + (t[0, 0] - t[2, 0]) * (gy - t[2, 1])) / d; l3 = 1 - l1 - l2
    e = 1.5 / max(1.0, abs(d) ** 0.5); ins = (l1 > -e) & (l2 > -e) & (l3 > -e)
    if not ins.any(): continue
    P = l1[ins][:, None] * co[vi[0]] + l2[ins][:, None] * co[vi[1]] + l3[ins][:, None] * co[vi[2]]
    bk = P[:, 1] > np.interp(P[:, 2], zz, ymid); P = P[bk]          # only the back half, judged point by point, so the edge is smooth
    if not len(P): continue
    Y.append((gy[ins] % H_)[bk]); X.append((gx[ins] % W_)[bk]); U.append((P[:, 0] - cx) / np.interp(P[:, 2], zb, hwm)); Hh.append((P[:, 2] - zl) / (zh - zl))
Y = np.concatenate(Y); X = np.concatenate(X); U = np.concatenate(U); Hh = np.concatenate(Hh); c = rgb[Y, X]
fur = (c[:, 0] > 0.9) & (c[:, 1] > 0.3) & (c[:, 1] < 0.5) & (c[:, 2] < 0.28); dark = (c[:, 0] > 0.5) & (c[:, 0] < 0.85) & (c[:, 1] < 0.32) & (c[:, 2] < 0.2)
ORANGE = np.median(c[fur], axis=0); STRIPE = np.median(c[dark], axis=0)
if flat and block: rgb[block[1]:block[1] + block[2], block[0]:block[0] + block[2]] = ORANGE          # the patch's new block starts as plain fur
ok = (Hh > -0.02) & (Hh < 1.35); yd = FR["bot"] - np.clip(Hh, 0, 1) * (FR["bot"] - FR["neck"]); xd = FR["cx"] - U * np.interp(yd, np.arange(len(HWd)), HWd)          # seen from behind, her left is on the left of the drawing; the model's +x is her left
val = ndi.map_coordinates(M, [yd, xd], order=1, mode="constant"); st = ok & (Hh < 1.0) & (val > 0.5) & (np.abs(U) < 1.02)
rgb[Y[ok], X[ok]] = ORANGE; rgb[Y[st], X[st]] = STRIPE
print("FRAME: trunk from z %.3f to her neck at z %.3f; centre line x %.4f; half-width %.3f at the bottom, %.3f at the middle, %.3f at the neck" % (zl, zh, cx, hwm[2], hwm[20], hwm[38]))
print("BACK: %d faces, %d points of the skin picture repainted; %d of them stripe %s on fur %s" % (len(back), int(ok.sum()), int(st.sum()), [round(float(v), 2) for v in STRIPE], [round(float(v), 2) for v in ORANGE]))
img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
