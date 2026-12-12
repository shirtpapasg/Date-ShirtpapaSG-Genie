"""Colour everything above Basil's mouth line the same green as his face, with no trace of cream. The ruff colour rises
above the mouth line at the sides and behind the mouth corner; the teacher wants that whole band green, back to the crest.
Done texel by texel: every point of the skin picture is given its place on the model, and any pale point that lies above
the mouth plane (or within a hair below it, so the picture's own blur cannot bring cream back onto the upper lip) is
repainted with the face colour. Reports how many pale points are left above the line: it must be 0.
Usage: python3 -I game_lip_colour.py IN.blend OUT.blend OUT.glb   (IN is the output of game_jaw.py)"""
import bpy, sys, os, numpy as np
from scipy import ndimage as ndi
src, out, glb = [x for x in sys.argv if x.endswith((".blend", ".glb"))][-3:]
RIM = float(os.environ.get("RIM", "0.004")); BAND = float(os.environ.get("BAND", "0.16")); BACK = float(os.environ.get("BACK", "0.42"))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world
hinge = rig.matrix_world @ rig.data.bones["Jaw"].head_local; mouth = bpy.data.objects["Mouth"]; mv = [mouth.matrix_world @ v.co for v in mouth.data.vertices][:150]
P = np.array([[p.y, p.z] for p in mv if abs(p.z - hinge.z) < 0.05]); b0, a0 = np.polyfit(P[:, 0], P[:, 1], 1)
V = np.array([list(MW @ v.co) for v in me.vertices]); H = V[:, 2].max() - V[:, 2].min(); side_v = V[:, 2] - (a0 + b0 * V[:, 1])
hg = body.vertex_groups["Head"].index; jg = body.vertex_groups["Jaw"].index; wt = lambda v, g: next((x.weight for x in v.groups if x.group == g), 0.0)
headw = np.array([wt(v, hg) + wt(v, jg) for v in me.vertices])
img = next(i for i in bpy.data.images if i.size[0] > 0 and i.name != "BasilFace"); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); uvl = me.uv_layers[0].data
side_map = np.full((H_, W_), np.nan, np.float32); ntri = 0
for p in me.polygons:
    vi = list(p.vertices)
    if headw[vi].min() < 0.05 or V[vi, 1].max() > hinge.y + BACK * H or np.abs(side_v[vi]).min() > BAND * H: continue
    lis = list(p.loop_indices)
    for k in range(1, len(vi) - 1):                                   # fan, in case a face is not a triangle
        tri = [0, k, k + 1]; uv = np.array([[uvl[lis[t]].uv.x * (W_ - 1), uvl[lis[t]].uv.y * (H_ - 1)] for t in tri]); sv = side_v[[vi[t] for t in tri]]
        x0, y0 = np.floor(uv.min(0)).astype(int) - 2; x1, y1 = np.ceil(uv.max(0)).astype(int) + 3; d = (uv[1, 1] - uv[2, 1]) * (uv[0, 0] - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (uv[0, 1] - uv[2, 1])
        if abs(d) < 1e-9: continue
        gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1))
        l1 = ((uv[1, 1] - uv[2, 1]) * (gx - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (gy - uv[2, 1])) / d; l2 = ((uv[2, 1] - uv[0, 1]) * (gx - uv[2, 0]) + (uv[0, 0] - uv[2, 0]) * (gy - uv[2, 1])) / d; l3 = 1 - l1 - l2
        e = 1.5 / max(1.0, abs(d) ** 0.5); ins = (l1 > -e) & (l2 > -e) & (l3 > -e); s = l1 * sv[0] + l2 * sv[1] + l3 * sv[2]
        yy, xx = gy[ins] % H_, gx[ins] % W_; cur = side_map[yy, xx]; new = s[ins]; side_map[yy, xx] = np.where(np.isnan(cur), new, np.maximum(cur, new)); ntri += 1
rgb = px[..., :3]; r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
known = ~np.isnan(side_map); facey = (r < 0.55) & (g > r * 1.15) & (g < r * 1.75)       # grey-green face skin (not the brighter crest, not cream)
crest = (g > r * 1.75)
above = known & (side_map > -RIM * H) & (side_map < BAND * H); face_c = np.median(rgb[above & facey], axis=0)
pale = above & ~facey & ~crest; before = int((known & (side_map > 0) & (side_map < BAND * H) & ~facey & ~crest).sum())
grow = ndi.binary_dilation(pale, iterations=2) & ~(known & (side_map <= -RIM * H)) & ~crest
rgb[grow] = face_c; r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]; facey = (r < 0.55) & (g > r * 1.15) & (g < r * 1.75)
left = int((known & (side_map > 0) & (side_map < BAND * H) & ~facey & ~(g > r * 1.75)).sum())
print("SKIN PICTURE: %d triangles mapped, %d texels in the band | face colour %s | pale texels above the mouth line: %d before, %d after | %d texels repainted (rim %.1f mm below the line, band %.0f mm above, back %.0f mm behind the hinge)" % (ntri, int(above.sum()), [round(float(x), 3) for x in face_c], before, left, int(grow.sum()), RIM * H * 1000, BAND * H * 1000, BACK * H * 1000))
img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
