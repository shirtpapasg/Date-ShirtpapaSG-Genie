"""Momo: repaint the nose as one clean pink shape (rounded triangle, point down) at a chosen height. The old nose and
its brown rim on the centre line are painted cream first. NOSE = "v,w,h" in D: centre below the eye line, width, height.
Also reports where the tip of her snout (the most forward point of her head) is, against the old and new nose.
Usage: NOSE=v,w,h NOSE_RGB=r,g,b python3 -I game_momo_nose.py IN.blend FACE.json OUT.blend OUT.glb"""
import bpy, sys, os, json, numpy as np
src, jp, out, glb = sys.argv[-4:]; J = json.load(open(jp)); NV, NW, NH = [float(x) for x in os.environ["NOSE"].split(",")]; NC = np.array([float(x) for x in os.environ["NOSE_RGB"].split(",")], np.float32)
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data; MW = np.array(body.matrix_world)
co = np.array([v.co[:] for v in me.vertices]) @ MW[:3, :3].T + MW[:3, 3]
hg = {g.index for g in body.vertex_groups if g.name.lower() in ("head", "headfront", "head_end")}; hw = np.array([sum(g.weight for g in v.groups if g.group in hg) for v in me.vertices])
D = J["D"]; cx = J["nose_tip"][0]; ez = J["eye_line_z"]; hv = co[hw > 0.5]; ymid = hv[:, 1].mean(); tip = hv[np.argmin(hv[:, 1])]
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); rgb = px[..., :3]; uvl = me.uv_layers[0].data; todo = []
for p in me.polygons:
    vi = list(p.vertices)
    if hw[vi].min() < 0.5 or co[vi][:, 1].min() > ymid or np.abs(co[vi][:, 0] - cx).min() > 0.45 * D: continue
    lis = list(p.loop_indices)[:3]; uv = np.array([[uvl[li].uv.x * (W_ - 1), uvl[li].uv.y * (H_ - 1)] for li in lis]); x0, y0 = np.floor(uv.min(0)).astype(int) - 1; x1, y1 = np.ceil(uv.max(0)).astype(int) + 2
    d = (uv[1, 1] - uv[2, 1]) * (uv[0, 0] - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (uv[0, 1] - uv[2, 1])
    if abs(d) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); l1 = ((uv[1, 1] - uv[2, 1]) * (gx - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (gy - uv[2, 1])) / d; l2 = ((uv[2, 1] - uv[0, 1]) * (gx - uv[2, 0]) + (uv[0, 0] - uv[2, 0]) * (gy - uv[2, 1])) / d; l3 = 1 - l1 - l2
    e = 1.0 / max(1.0, abs(d) ** 0.5); ins = (l1 > -e) & (l2 > -e) & (l3 > -e)
    if not ins.any(): continue
    P = l1[ins][:, None] * co[vi[0]] + l2[ins][:, None] * co[vi[1]] + l3[ins][:, None] * co[vi[2]]; todo.append((gy[ins] % H_, gx[ins] % W_, (P[:, 0] - cx) / D, (ez - P[:, 2]) / D))
yy = np.concatenate([t[0] for t in todo]); xx = np.concatenate([t[1] for t in todo]); u = np.concatenate([t[2] for t in todo]); v = np.concatenate([t[3] for t in todo]); c = rgb[yy, xx]
zone = (np.abs(u) < 0.30) & (v > 0.15) & (v < 0.80); old = zone & ~((c[:, 0] > 0.93) & (c[:, 1] > 0.85)) & ~((c[:, 2] < 0.28) & (c[:, 0] - c[:, 1] > 0.36) & (c[:, 0] > 0.85))          # anything on the centre line that is not cream and not bright fur: the old nose, its rim, the dotted line
oldp = zone & (c[:, 0] - c[:, 1] > 0.18) & (c[:, 2] - c[:, 1] > 0.03); ov = float(np.median(v[oldp])); rgb[yy[old], xx[old]] = np.array([1.0, 0.92, 0.76], np.float32)
t = np.clip((v - (NV - NH / 2)) / NH, 0, 1); halfw = (NW / 2) * np.where(t < 0.45, 1.0 - 0.10 * (1 - t / 0.45) ** 2, 1.0 - 0.72 * ((t - 0.45) / 0.55) ** 1.3)          # wide rounded top, narrowing to a rounded point
new = (np.abs(v - NV) <= NH / 2) & (np.abs(u) <= halfw); rgb[yy[new], xx[new]] = NC
print("SNOUT TIP (most forward point of her head): %.3f D below the eye line | old nose centre %.3f D below it | new nose centre %.3f D below it (%.0f mm higher than the old one; %.0f mm above the snout tip)" % ((ez - tip[2]) / D, ov, NV, (ov - NV) * D * 1000, ((ez - tip[2]) / D - NV) * D * 1000))
print("NOSE: %d old points painted cream, %d painted pink; %.3f D wide, %.3f D tall" % (int(old.sum()), int(new.sum()), NW, NH))
img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
