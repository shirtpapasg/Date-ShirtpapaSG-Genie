"""Momo: move and reshape the two pink cheeks to the teacher's yellow circles (10 Dec 2026). The old pink cheeks on the
front of her head are painted cream, then one round pink cheek is painted each side: centre CU out from the centre line,
CV below the eye line, diameter CD, all in D (the distance between the eye centres, taken from FACE.json, which is NOT
re-measured afterwards because it was derived from the old cheeks). The nose (on the centre line) is left alone.
Usage: CHEEKS=cu,cv,cd python3 -I game_momo_cheeks.py IN.blend FACE.json OUT.blend OUT.glb"""
import bpy, sys, os, json, numpy as np
src, jp, out, glb = sys.argv[-4:]; J = json.load(open(jp)); CU, CV, CD = [float(x) for x in os.environ["CHEEKS"].split(",")]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data; MW = np.array(body.matrix_world)
co = np.array([v.co[:] for v in me.vertices]) @ MW[:3, :3].T + MW[:3, 3]
hg = {g.index for g in body.vertex_groups if g.name.lower() in ("head", "headfront", "head_end")}; hw = np.array([sum(g.weight for g in v.groups if g.group in hg) for v in me.vertices])
D = J["D"]; cx = J["nose_tip"][0]; ez = J["eye_line_z"]; ymid = co[hw > 0.5][:, 1].mean()
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); rgb = px[..., :3]; uvl = me.uv_layers[0].data
todo = []; pinks = []
for p in me.polygons:
    vi = list(p.vertices)
    if hw[vi].min() < 0.5 or co[vi][:, 1].min() > ymid: continue
    lis = list(p.loop_indices)[:3]; uv = np.array([[uvl[li].uv.x * (W_ - 1), uvl[li].uv.y * (H_ - 1)] for li in lis]); x0, y0 = np.floor(uv.min(0)).astype(int) - 1; x1, y1 = np.ceil(uv.max(0)).astype(int) + 2
    d = (uv[1, 1] - uv[2, 1]) * (uv[0, 0] - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (uv[0, 1] - uv[2, 1])
    if abs(d) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); l1 = ((uv[1, 1] - uv[2, 1]) * (gx - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (gy - uv[2, 1])) / d; l2 = ((uv[2, 1] - uv[0, 1]) * (gx - uv[2, 0]) + (uv[0, 0] - uv[2, 0]) * (gy - uv[2, 1])) / d; l3 = 1 - l1 - l2
    e = 1.0 / max(1.0, abs(d) ** 0.5); ins = (l1 > -e) & (l2 > -e) & (l3 > -e)
    if not ins.any(): continue
    P = l1[ins][:, None] * co[vi[0]] + l2[ins][:, None] * co[vi[1]] + l3[ins][:, None] * co[vi[2]]; todo.append((gy[ins] % H_, gx[ins] % W_, (P[:, 0] - cx) / D, (ez - P[:, 2]) / D))
yy = np.concatenate([t[0] for t in todo]); xx = np.concatenate([t[1] for t in todo]); u = np.concatenate([t[2] for t in todo]); v = np.concatenate([t[3] for t in todo]); c = rgb[yy, xx]
oldpink = (c[:, 0] > 0.55) & (c[:, 0] - c[:, 1] > 0.18) & (c[:, 2] - c[:, 1] > 0.03) & (np.abs(u) > 0.40) & (v > 0.1) & (v < 0.9)
pink = np.median(c[oldpink], axis=0); cream = np.array([1.0, 0.92, 0.76], np.float32)
near = (np.abs(np.abs(u) - 0.79) < 0.40) & (np.abs(v - 0.444) < 0.30) & (c[:, 0] - c[:, 1] > 0.10) & (c[:, 2] > 0.42)          # old cheek and its soft pinkish edge
rgb[yy[near | oldpink], xx[near | oldpink]] = cream
new = (np.abs(u) - CU) ** 2 + (v - CV) ** 2 <= (CD / 2) ** 2; rgb[yy[new], xx[new]] = pink
print("CHEEKS: %d old pink points painted cream; %d points painted pink %s | new cheeks: round, %.3f D across, centres %.3f D out and %.3f D below the eye line" % (int((near | oldpink).sum()), int(new.sum()), [round(float(x), 2) for x in pink], CD, CU, CV))
img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
