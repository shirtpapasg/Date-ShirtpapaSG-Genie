"""Colour the upper lip the same green as the face. After the jaw cut, a strip of cream ruff colour is left on the skin
just ABOVE the mouth line (the ruff rises at the sides). Every cream texel on a skin triangle above the mouth plane and in
front of the hinge is repainted with the face colour sampled from the snout.
Usage: python3 -I game_lip_colour.py IN.blend OUT.blend OUT.glb   (IN is the output of game_jaw.py)"""
import bpy, sys, numpy as np
from mathutils import Vector
from scipy import ndimage as ndi
src, out, glb = [x for x in sys.argv if x.endswith((".blend", ".glb"))][-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world
jb = rig.data.bones["Jaw"]; hinge = rig.matrix_world @ jb.head_local; tipb = rig.matrix_world @ jb.tail_local
mouth = bpy.data.objects["Mouth"]; mv = [mouth.matrix_world @ v.co for v in mouth.data.vertices][:200]
P = np.array([[p.y, p.z] for p in mv if abs(p.z - hinge.z) < 0.05]); b0, a0 = np.polyfit(P[:, 0], P[:, 1], 1); pz = lambda y: a0 + b0 * y
V = [MW @ v.co for v in me.vertices]; H = max(p.z for p in V) - min(p.z for p in V); hg = body.vertex_groups["Head"].index; jg = body.vertex_groups["Jaw"].index
wt = lambda v, g: next((x.weight for x in v.groups if x.group == g), 0.0)
img = next(i for i in bpy.data.images if i.size[0] > 0 and i.name != "BasilFace"); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); uvl = me.uv_layers[0].data
mask = np.zeros((H_, W_), bool); face_px = []; ntri = 0
for p in me.polygons:
    ps = [V[i] for i in p.vertices]
    if not all(q.y < hinge.y + 0.02 * H and -1e-4 <= q.z - pz(q.y) < 0.10 * H for q in ps): continue
    if any(wt(me.vertices[i], jg) > 0.01 for i in p.vertices) or not all(wt(me.vertices[i], hg) > 0.2 for i in p.vertices): continue
    uv = np.array([[uvl[li].uv.x * (W_ - 1), uvl[li].uv.y * (H_ - 1)] for li in p.loop_indices][:3]); x0, y0 = np.floor(uv.min(0)).astype(int) - 2; x1, y1 = np.ceil(uv.max(0)).astype(int) + 3
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); d = (uv[1, 1] - uv[2, 1]) * (uv[0, 0] - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (uv[0, 1] - uv[2, 1])
    if abs(d) < 1e-9: continue
    l1 = ((uv[1, 1] - uv[2, 1]) * (gx - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (gy - uv[2, 1])) / d; l2 = ((uv[2, 1] - uv[0, 1]) * (gx - uv[2, 0]) + (uv[0, 0] - uv[2, 0]) * (gy - uv[2, 1])) / d; l3 = 1 - l1 - l2
    ins = (l1 > -0.6 / max(1, abs(d) ** 0.5)) & (l2 > -0.6 / max(1, abs(d) ** 0.5)) & (l3 > -0.6 / max(1, abs(d) ** 0.5)); mask[gy[ins] % H_, gx[ins] % W_] = True; ntri += 1
rgb = px[..., :3]; r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
is_face = mask & (r < 0.55) & (g > r * 1.15); face_c = np.median(rgb[is_face], axis=0); pale = mask & ~is_face
pale = ndi.binary_dilation(pale, iterations=1) & mask
print("UPPER LIP: %d skin triangles above the mouth line, %d texels; face colour %s; %d texels were cream or pale and are now face colour" % (ntri, int(mask.sum()), [round(float(x), 3) for x in face_c], int(pale.sum())))
rgb[pale] = face_c; img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
