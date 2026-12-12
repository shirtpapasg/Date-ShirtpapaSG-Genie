"""Momo: paint the lower face cream, as on the teacher's sheet ("mouth white too"). The shape is the teacher's own blue
guide of 6 Dec 2026, in face units (D = distance between the eye centres, u across from the centre line, v down from the
eye line): cream below a level line 0.285 D under the eye line, with a five-spike fur tuft between the eyes rising to
0.13 D above the eye line; the outer shape is measured on the teacher's own sheet (refs/momo_turnaround_sheet.png, front view): cream half-width
0.84 D at 0.3 D under the eye line, 1.02 at 0.4, 1.07 at 0.5, 1.20 at 0.6, 1.28 at 0.8. Only fur (orange or stripe) on
head skin at the front is changed; the pink cheeks and the pink nose are left as they are.
Usage: python3 -I game_momo_cream.py IN.blend FACE.json OUT.blend OUT.glb"""
import bpy, sys, json, numpy as np
src, jp, out, glb = sys.argv[-4:]; J = json.load(open(jp))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data; MW = np.array(body.matrix_world)
co = np.array([v.co[:] for v in me.vertices]); co = co @ MW[:3, :3].T + MW[:3, 3]
hg = {g.index for g in body.vertex_groups if g.name.lower() in ("head", "headfront", "head_end")}; hw = np.array([sum(g.weight for g in v.groups if g.group in hg) for v in me.vertices])
D = J["D"]; cx = J["nose_tip"][0]; ez = J["eye_line_z"]; ymid = co[hw > 0.5][:, 1].mean()
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); rgb = px[..., :3]; uvl = me.uv_layers[0].data
def top(u):                                                          # the upper edge of the cream, v as a function of |u|
    a = np.abs(u); t = np.full_like(a, 0.285); w = 0.26; k = a < w
    ph = (a[k] / w * 2.5) % 1.0; env = 1 - a[k] / w; t[k] = 0.285 - (0.285 + 0.13) * env * (1 - np.abs(2 * ph - 1) * 0.55)
    o = a > 0.84; t[o] = np.interp(a[o], [0.84, 1.02, 1.07, 1.20, 1.28], [0.30, 0.40, 0.50, 0.60, 0.80]); t[a > 1.28] = 99      # rounded upper corners, measured on the sheet
    return t
def halfw(v): return np.full_like(v, 1.28)                      # the widest the cream gets on the sheet (1.28 D)
n = 0; cream = np.array([1.0, 0.92, 0.76], np.float32); tot = 0
for p in me.polygons:
    vi = list(p.vertices)
    if hw[vi].min() < 0.5 or co[vi][:, 1].min() > ymid: continue
    lis = list(p.loop_indices)[:3]; uv = np.array([[uvl[li].uv.x * (W_ - 1), uvl[li].uv.y * (H_ - 1)] for li in lis]); x0, y0 = np.floor(uv.min(0)).astype(int) - 1; x1, y1 = np.ceil(uv.max(0)).astype(int) + 2
    d = (uv[1, 1] - uv[2, 1]) * (uv[0, 0] - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (uv[0, 1] - uv[2, 1])
    if abs(d) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); l1 = ((uv[1, 1] - uv[2, 1]) * (gx - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (gy - uv[2, 1])) / d; l2 = ((uv[2, 1] - uv[0, 1]) * (gx - uv[2, 0]) + (uv[0, 0] - uv[2, 0]) * (gy - uv[2, 1])) / d; l3 = 1 - l1 - l2
    e = 1.0 / max(1.0, abs(d) ** 0.5); ins = (l1 > -e) & (l2 > -e) & (l3 > -e)
    if not ins.any(): continue
    P = l1[ins][:, None] * co[vi[0]] + l2[ins][:, None] * co[vi[1]] + l3[ins][:, None] * co[vi[2]]; u = (P[:, 0] - cx) / D; v = (ez - P[:, 2]) / D
    yy, xx = gy[ins] % H_, gx[ins] % W_; c = rgb[yy, xx]; fur = (c[:, 2] < 0.40) & (c[:, 0] - c[:, 1] > 0.25)          # orange fur or a stripe; not pink, not cream
    sel = fur & (v > top(u)) & (np.abs(u) < halfw(v)); tot += int(ins.sum())
    rgb[yy[sel], xx[sel]] = cream; n += int(sel.sum())
print("CREAM FACE: %d fur points on the front of her head painted cream (of %d looked at) | top edge 0.285 D under the eye line, tuft to 0.13 D above it; rounded bowl 0.84 D wide under the eyes to 1.28 D at the cheeks, as measured on the sheet" % (n, tot))
img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
