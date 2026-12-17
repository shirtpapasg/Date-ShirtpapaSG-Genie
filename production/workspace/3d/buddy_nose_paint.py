"""Paint a clean pink nose (rounded triangle, point down) on a blank-face buddy, centred on the nose line, and paint fur
over the old ragged pink round it. Sizes in D. Usage: python3 -I buddy_nose_paint.py IN.blend FACE.json OUT.blend HALF_WIDTH HEIGHT"""
import bpy, sys, json, math, numpy as np
from mathutils import Vector
from scipy import ndimage as ndi
src, jp, out, HWID, HGT = sys.argv[-5:]; HWID = float(HWID); HGT = float(HGT)
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jp))
body = bpy.data.objects["Body"]; bw = body.matrix_world; me = body.data; me.calc_loop_triangles()
N = Vector(J["nose_tip"]); xa = Vector(J["x_axis"]); fw = Vector(J["forward"]); D = J["D"]; ze = J["eye_line_z"]; NV = J["nose_v"]
img = next(n.image for n in me.materials[0].node_tree.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image); W, H = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4); rgb = px[..., :3]; uvl = me.uv_layers.active.data
Vw = [bw @ v.co for v in me.vertices]; Vu = np.array([(p - N).dot(xa) / D for p in Vw]); Vv = np.array([-(p.z - ze) / D for p in Vw]); Vf = np.array([(p - N).dot(fw) / D for p in Vw])
painted = np.zeros((H, W), bool); umap = np.full((H, W), 9.0, np.float32); vmap = np.full((H, W), 9.0, np.float32)
for t in me.loop_triangles:
    vi = list(t.vertices); u3 = Vu[vi]; v3 = Vv[vi]
    if np.abs(u3).min() > 0.45 or v3.max() < NV - 0.3 or v3.min() > NV + 0.35 or Vf[vi].min() < -0.8: continue
    uvp = np.array([list(uvl[li].uv) for li in t.loops]); uvp -= np.floor(uvp.mean(0)); uvp *= [W, H]
    x0 = max(0, int(np.floor(uvp[:, 0].min())) - 2); x1 = min(W, int(np.ceil(uvp[:, 0].max())) + 3); y0 = max(0, int(np.floor(uvp[:, 1].min())) - 2); y1 = min(H, int(np.ceil(uvp[:, 1].max())) + 3)
    if x1 <= x0 or y1 <= y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5); a, b_, c = uvp; den = (b_[1] - c[1]) * (a[0] - c[0]) + (c[0] - b_[0]) * (a[1] - c[1])
    if abs(den) < 1e-9: continue
    l1 = ((b_[1] - c[1]) * (gx - c[0]) + (c[0] - b_[0]) * (gy - c[1])) / den; l2 = ((c[1] - a[1]) * (gx - c[0]) + (a[0] - c[0]) * (gy - c[1])) / den; l3 = 1 - l1 - l2
    m = 1.5 / max(1.0, math.sqrt(abs(den))); ins = (l1 > -m) & (l2 > -m) & (l3 > -m) & ~painted[y0:y1, x0:x1]
    l1c, l2c, l3c = np.clip(l1, 0, 1), np.clip(l2, 0, 1), np.clip(l3, 0, 1); s_ = l1c + l2c + l3c + 1e-9
    umap[y0:y1, x0:x1][ins] = ((l1c * u3[0] + l2c * u3[1] + l3c * u3[2]) / s_)[ins]; vmap[y0:y1, x0:x1][ins] = ((l1c * v3[0] + l2c * v3[1] + l3c * v3[2]) / s_)[ins]; painted[y0:y1, x0:x1][ins] = True
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
pink = painted & (r > 0.7) & ((r - b) > 0.05) & ((r - g) > 0.08) & (np.abs(umap) < 0.4) & (np.abs(vmap - NV) < 0.3)
nose_c = np.median(rgb[pink], axis=0) if pink.sum() > 20 else np.array([0.93, 0.62, 0.68]); print("NOSE old pink texels", int(pink.sum()), "colour", [round(float(v), 3) for v in nose_c])
# 1. fur over the old ragged pink (each pink texel takes the nearest fur colour), softened
grow = ndi.binary_dilation(pink, iterations=3) & painted; idx = ndi.distance_transform_edt(grow | ~painted, return_distances=False, return_indices=True)
fill = rgb[idx[0], idx[1]]; outp = rgb.copy(); outp[grow] = fill[grow]
for k in range(3):
    bl = ndi.gaussian_filter(outp[..., k], 2.5); outp[..., k][grow] = bl[grow]
# 2. the clean nose: a rounded triangle, top edge level, point down, centred on the nose line
RND = HGT * 0.22; TRI = np.array([[-(HWID - RND), NV - HGT * 0.45 + RND], [HWID - RND, NV - HGT * 0.45 + RND], [0.0, NV + HGT * 0.55 - RND]])
def sd_tri(px_, py_):
    dmin = np.full(px_.shape, 1e9, np.float32); inside = np.ones(px_.shape, bool)
    for i in range(3):
        ax_, ay_ = TRI[i]; bx_, by_ = TRI[(i + 1) % 3]; ex, ey = bx_ - ax_, by_ - ay_; wx, wy = px_ - ax_, py_ - ay_
        t_ = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1); dmin = np.minimum(dmin, np.hypot(wx - ex * t_, wy - ey * t_)); inside &= (ex * wy - ey * wx) >= 0
    return np.where(inside, -dmin, dmin)
nose = np.clip((RND - sd_tri(umap, vmap)) / 0.008 + 0.5, 0, 1) * painted
outp = outp * (1 - nose[..., None]) + nose_c * nose[..., None]
px[..., :3] = outp; img.pixels.foreach_set(px.ravel()); img.pack(); print("NOSE painted: %d texels; %.3f D wide, %.3f D tall, centred %.3f D below the eye line" % (int((nose > 0.5).sum()), 2 * HWID, HGT, NV))
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
