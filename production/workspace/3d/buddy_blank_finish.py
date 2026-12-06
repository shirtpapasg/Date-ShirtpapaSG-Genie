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
L = Vector(J["eye"]["L"]["surface"]); R = Vector(J["eye"]["R"]["surface"]); mid = (L + R) / 2; xa = (L - R); xa.z = 0; D = xa.length; xa.normalize()
fw = Vector((0, 0, 1)).cross(xa); f0 = Vector(J["forward"]); fw = fw if fw.dot(f0) > 0 else -fw
J2 = {"forward": list(fw), "D": D, "nose_tip": list(mid), "eye_line_z": mid.z, "x_axis": list(xa), "eye": J["eye"], "mouth": J.get("mouth")}
if J.get("mouth"): J2["mouth_v"] = -(J["mouth"][2] - mid.z) / D
json.dump(J2, open(out.replace(".blend", "_face.json"), "w"), indent=1); print("FRAME D = %.1f mm" % (D * 1000), "mouth v =", J2.get("mouth_v"))
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
