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
R_IN, R_OUT = 0.072, 0.100
for s in ("L", "R"):
    c = Vector(J["eye"][s]["surface"]); wim = _I.new("L", (W, H), 0); dr = _D.Draw(wim); ring = _I.new("L", (W, H), 0); dq = _D.Draw(ring)
    for poly in me.polygons:
        d = (bw @ poly.center - c).length
        if d < R_OUT: tri(dr, poly, int(255 * (1.0 if d <= R_IN else 0.5 * (1 + math.cos(math.pi * (d - R_IN) / (R_OUT - R_IN))))))
        elif d < R_OUT + 0.05 and (bw.to_3x3() @ poly.normal).dot(fwd) > 0: tri(dq, poly, 255)
    w = np.asarray(wim).astype(np.float32) / 255; rm = np.asarray(ring) > 0
    cand = rgb[rm]; orange = cand[(cand[:, 0] > 0.8) & (cand[:, 1] > 0.28) & (cand[:, 1] < 0.52) & (cand[:, 2] < 0.28)]      # plain orange fur only: no stripe, cream or blush
    fur = np.median(orange if len(orange) > 50 else cand, axis=0)
    w = ndi.maximum_filter(w, size=7)            # tiny skin triangles are only a few texels wide: cover them and their borders fully
    rgb[:] = rgb * (1 - w[..., None]) + fur * w[..., None]
    print("EYE", s, "fur", [round(float(v), 2) for v in fur], "texels repainted", int((w > 0.01).sum()))
if J.get("mouth"):
    mc = Vector(J["mouth"]); mk = _I.new("L", (W, H), 0); dr = _D.Draw(mk)
    for poly in me.polygons:
        if (bw @ poly.center - mc).length < 0.11 and (bw.to_3x3() @ poly.normal).dot(fwd) > -0.3: tri(dr, poly, 255)
    m = np.asarray(mk) > 0; lum = rgb.mean(2); sat = rgb.max(2) - rgb.min(2)
    line = m & (lum < 0.38) & (sat < 0.5); line = ndi.binary_dilation(line, iterations=4) & m
    pink = ndi.binary_dilation((rgb[..., 0] - rgb[..., 1] > 0.25) & (rgb[..., 2] > 0.35), iterations=2); line &= ~pink          # the pink nose and blush stay
    idx = ndi.distance_transform_edt(line | ~m, return_distances=False, return_indices=True); fill = rgb[idx[0], idx[1]]
    outp = rgb.copy(); outp[line] = fill[line]
    for k in range(3):
        bl = ndi.gaussian_filter(outp[..., k], 2.5); outp[..., k][line] = bl[line]
    rgb[:] = outp; print("MOUTH line texels removed", int(line.sum()))
px[..., :3] = rgb; img.pixels.foreach_set(px.ravel()); img.pack(); bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
