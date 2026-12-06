"""Finish a blank face on a model the teacher has smoothed: paint plain fur over the old eye area (a soft-edged disc) and
remove the drawn mouth line. Usage: python3 -I buddy_skin_fix.py IN.blend FACE.json OUT.blend"""
import bpy, sys, json, math, numpy as np
from mathutils import Vector
from PIL import Image as _I, ImageDraw as _D
from scipy import ndimage as ndi
src, jsonp, out = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jsonp)); fwd = Vector(J["forward"])
body = bpy.data.objects.get("Body") or bpy.data.objects["Mesh_0"]; bw = body.matrix_world; me = body.data
img = next(n.image for n in me.materials[0].node_tree.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image); W, H = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4); rgb = px[..., :3]; uvl = me.uv_layers.active.data
def tri(dr, poly, val):
    uvp = [uvl[li].uv for li in poly.loop_indices]; ox = math.floor(sum(u.x for u in uvp) / len(uvp)); oy = math.floor(sum(u.y for u in uvp) / len(uvp))
    dr.polygon([((u.x - ox) * W, (u.y - oy) * H) for u in uvp], fill=val, outline=val)
R_IN, R_OUT = 0.070, 0.105
def drawn(c):
    """True for a texel that is part of the old drawing (eye, outline, highlight), not fur."""
    lum = c.mean(); sat = c.max() - c.min()
    return lum < 0.30 or sat < 0.15 or c[1] > 0.95 * c[0] or (c[0] - c[1] > 0.25 and c[2] > 0.3 and lum < 0.6)
def texel(poly):
    u = sum((uvl[li].uv for li in poly.loop_indices), Vector((0, 0))) / len(poly.loop_indices); return rgb[int(u.y % 1 * (H - 1)), int(u.x % 1 * (W - 1))].copy()
for s in ("L", "R"):
    c = Vector(J["eye"][s]["surface"]); inner = []; rp = []; rc = []
    for poly in me.polygons:
        pc = bw @ poly.center; d = (pc - c).length
        if d < R_OUT: inner.append((poly, pc, d))
        elif d < R_OUT + 0.045 and (bw.to_3x3() @ poly.normal).dot(fwd) > 0:
            col = texel(poly)
            if not drawn(col): rp.append(list(pc)); rc.append(col)
    rp = np.array(rp); rc = np.array(rc)
    # the new colour of every face inside the disc flows in from the clean fur round it (nearer fur counts more),
    # so cream stays towards the muzzle and orange towards the forehead, with no flat patch and no hard edge
    wim = np.zeros((H, W), np.float32); cim = np.zeros((H, W, 3), np.float32)
    for poly, pc, d in inner:
        dd = np.linalg.norm(rp - np.array(list(pc)), axis=1); ww = 1.0 / np.maximum(dd, 1e-4) ** 4; col = (rc * ww[:, None]).sum(0) / ww.sum()
        w = 1.0 if d <= R_IN else 0.5 * (1 + math.cos(math.pi * (d - R_IN) / (R_OUT - R_IN)))
        m1 = _I.new("L", (W, H), 0); d1 = _D.Draw(m1)
        uvp = [uvl[li].uv for li in poly.loop_indices]; ox = math.floor(sum(u.x for u in uvp) / len(uvp)); oy = math.floor(sum(u.y for u in uvp) / len(uvp))
        xy = [((u.x - ox) * W, (u.y - oy) * H) for u in uvp]; x0 = max(0, int(min(q[0] for q in xy)) - 4); x1 = min(W, int(max(q[0] for q in xy)) + 5); y0 = max(0, int(min(q[1] for q in xy)) - 4); y1 = min(H, int(max(q[1] for q in xy)) + 5)
        sub = _I.new("L", (x1 - x0, y1 - y0), 0); _D.Draw(sub).polygon([(q[0] - x0, q[1] - y0) for q in xy], fill=255, outline=255)
        mm = ndi.maximum_filter(np.asarray(sub), size=5) > 0
        reg_w = wim[y0:y1, x0:x1]; reg_c = cim[y0:y1, x0:x1]; upd = mm & (w >= reg_w); reg_w[upd] = w; reg_c[upd] = col
    for k in range(3):                                   # soften the steps between neighbouring faces
        cim[..., k] = np.where(wim > 0, ndi.gaussian_filter(cim[..., k] * (wim > 0), 1.5) / np.maximum(ndi.gaussian_filter((wim > 0).astype(np.float32), 1.5), 1e-4), 0)
    rgb[:] = rgb * (1 - wim[..., None]) + cim * wim[..., None]
    print("EYE", s, "faces repainted", len(inner), "from", len(rp), "clean fur faces round it")
if J.get("mouth"):
    mc = Vector(J["mouth"]); mk = _I.new("L", (W, H), 0); dr = _D.Draw(mk)
    for poly in me.polygons:
        if (bw @ poly.center - mc).length < 0.11 and (bw.to_3x3() @ poly.normal).dot(fwd) > -0.3: tri(dr, poly, 255)
    m = np.asarray(mk) > 0; lum = rgb.mean(2); sat = rgb.max(2) - rgb.min(2)
    line = m & (lum < 0.70) & (sat < 0.5); line = ndi.binary_dilation(line, iterations=5) & m
    pink = ndi.binary_dilation((rgb[..., 0] - rgb[..., 1] > 0.25) & (rgb[..., 2] > 0.35), iterations=2); line &= ~pink          # the pink nose and blush stay
    idx = ndi.distance_transform_edt(line | ~m, return_distances=False, return_indices=True); fill = rgb[idx[0], idx[1]]
    outp = rgb.copy(); outp[line] = fill[line]
    for k in range(3):
        bl = ndi.gaussian_filter(outp[..., k], 2.5); outp[..., k][line] = bl[line]
    rgb[:] = outp; print("MOUTH line texels removed", int(line.sum()))
px[..., :3] = rgb; img.pixels.foreach_set(px.ravel()); img.pack(); bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
