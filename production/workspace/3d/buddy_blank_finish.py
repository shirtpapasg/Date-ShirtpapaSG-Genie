"""Finish a blank-face model whose face needs no repaint: clear the stored shading directions (they keep the old eyes and
mouth visible in the light) and write the face frame json used for sticking the face on.
Frame: centre line midway between the old eye places, D = distance between them, eye line through them.
Usage: python3 -I buddy_blank_finish.py IN.blend OLD_FACE.json OUT.blend"""
import bpy, sys, json
from mathutils import Vector
src, jp, out = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jp))
body = bpy.data.objects.get("Body") or bpy.data.objects["Mesh_0"]; me = body.data
had = "custom_normal" in me.attributes or getattr(me, "has_custom_normals", False)
bpy.context.view_layer.objects.active = body; body.select_set(True)
try: bpy.ops.mesh.customdata_custom_splitnormals_clear()
except Exception as e: print("clear failed:", e)
if "custom_normal" in me.attributes: me.attributes.remove(me.attributes["custom_normal"])
for p in me.polygons: p.use_smooth = True
me.update(); print("STORED SHADING had:", had, "now:", "custom_normal" in me.attributes or getattr(me, "has_custom_normals", False))
import numpy as np
L = Vector(J["eye"]["L"]["surface"]); R = Vector(J["eye"]["R"]["surface"]); mid = (L + R) / 2; D = (L - R).length
# The centre line goes through the nose tip (the most forward point of the head), measured on the model, so that the eyes,
# eyebrows and mouth are centred on the nose and not on the old eye marks, which can sit to one side.
bw = body.matrix_world; Vw = np.array([list(bw @ v.co) for v in me.vertices]); g = body.vertex_groups.get("head")
hw = np.array([next((x.weight for x in v.groups if x.group == g.index), 0.0) for v in me.vertices]) > 0.5 if g else np.ones(len(me.vertices), bool)
C = Vw[hw].mean(0); f0 = np.array(list(Vector(J["forward"]))); f0[2] = 0; f0 /= np.linalg.norm(f0)
cand = np.where(hw & (Vw[:, 2] < mid.z + 0.02) & (Vw[:, 2] > mid.z - 0.25))[0]
# the nose is found by its pink colour on the skin (the whisker tips stick out further than the nose, so "most forward" is not safe)
img = next(n.image for n in me.materials[0].node_tree.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image); W_, H_ = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[..., :3]; uvl = me.uv_layers.active.data; pts = []; ar = []
for poly in me.polygons:
    pc = bw @ poly.center
    if (pc - mid).length < 0.22 and pc.z < mid.z - 0.02:
        u = sum((uvl[li].uv for li in poly.loop_indices), Vector((0, 0))) / len(poly.loop_indices); c = px[int(u.y % 1 * (H_ - 1)), int(u.x % 1 * (W_ - 1))]
        if c[0] > 0.75 and c[0] - c[2] > 0.06 and c[0] - c[1] > 0.10: pts.append(list(pc)); ar.append(poly.area)
pts = np.array(pts); ar = np.array(ar); N = (pts * ar[:, None]).sum(0) / ar.sum()
for _ in range(3): keep = np.linalg.norm(pts - N, axis=1) < 0.05; N = (pts[keep] * ar[keep, None]).sum(0) / ar[keep].sum()
print("NOSE pink faces", int(keep.sum()), "centre", [round(float(v), 3) for v in N])
f1 = N - C; f1[2] = 0; f1 /= np.linalg.norm(f1)
xa = np.cross(f1, [0, 0, 1.0]); xa /= np.linalg.norm(xa)
if xa @ np.array(list(L - R)) < 0: xa = -xa
off = float((np.array(list(mid)) - N) @ xa)
print("FRAME nose tip", [round(float(v), 3) for v in N], "D = %.1f mm" % (D * 1000), "; the old eye marks were centred %.1f mm to one side of the nose" % (off * 1000))
J2 = {"forward": [float(v) for v in f1], "D": D, "nose_tip": [float(v) for v in N], "eye_line_z": mid.z, "x_axis": [float(v) for v in xa], "eye": J["eye"], "mouth": J.get("mouth"), "nose_v": float(-(N[2] - mid.z) / D)}
if J.get("mouth"): J2["mouth_v"] = -(J["mouth"][2] - mid.z) / D
json.dump(J2, open(out.replace(".blend", "_face.json"), "w"), indent=1); print("nose tip is %.3f D below the eye line; old mouth centre %.3f D below" % (J2["nose_v"], J2.get("mouth_v", 0)))
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
