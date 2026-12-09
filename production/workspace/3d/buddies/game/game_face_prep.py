"""Prepare a game-ready buddy for the face sticker script: name the skin 'Body', add the camera and lamp the script expects,
and measure the face frame from the model (snout tip, head width, where the cream ruff starts) into a json.
Usage: python3 -I game_face_prep.py IN.blend OUT.blend OUT.json"""
import bpy, sys, json, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
src, out, jp = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); body.name = "Body"
for n, d in (("CAM", bpy.data.cameras.new("CAM")), ("SUN", bpy.data.lights.new("SUN", 'SUN'))):
    o = bpy.data.objects.new(n, d); scn.collection.objects.link(o)
me = body.data; V = [body.matrix_world @ v.co for v in me.vertices]; hg = body.vertex_groups["Head"].index
hw = [next((g.weight for g in v.groups if g.group == hg), 0.0) for v in me.vertices]; hv = [V[i] for i in range(len(V)) if hw[i] > 0.6]
xc = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x; zs = [p.z for p in V]; H = max(zs) - min(zs)
tip = min(hv, key=lambda p: p.y + abs(p.x - xc) * 3); head_w = max(p.x for p in hv) - min(p.x for p in hv); head_top = max(p.z for p in hv)
bvh = BVHTree.FromPolygons(V, [tuple(p.vertices) for p in me.polygons])
# the same landmarks as on the teacher's reference sheet, found from the skin colours seen from the front
import os
from mathutils.interpolate import poly_3d_calc
REF = json.load(open(os.environ["REF_JSON"])); img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; PX = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[:, :, :3]; uvl = me.uv_layers.active.data
def kind(x, z):
    h = bvh.ray_cast(Vector((x, -5, z)), Vector((0, 1, 0)))
    if h[0] is None: return None
    p = me.polygons[h[2]]; w = poly_3d_calc([V[i] for i in p.vertices], h[0]); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0))); c = PX[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]
    if c[0] > 0.75 and c[2] > 0.6: return "cream"
    if c[1] > c[0] * 1.8 and c[1] > 0.45: return "crest"
    return "face"
z = head_top; 
while kind(xc, z) != "face": z -= 0.002 * H
skin_top = z; z = skin_top
while kind(xc, z) != "cream": z -= 0.002 * H
mouth_z = z + 0.002 * H; eye_z = mouth_z + REF["eye_top_frac"] * (skin_top - mouth_z)
xs = [xc + k * 0.004 * H for k in range(-200, 201) if kind(xc + k * 0.004 * H, eye_z) == "face"]; face_w = max(xs) - min(xs); D = REF["sep"] / REF["face_w"] * face_w
J = {"forward": [0, -1, 0], "x_axis": [1, 0, 0], "D": D, "nose_tip": [(max(xs) + min(xs)) / 2, tip.y, tip.z], "eye_line_z": eye_z, "face_width": face_w, "skin_top": skin_top, "mouth_z": mouth_z, "height": H,
     "EYE_DIAM": REF["eye_d"] / REF["sep"], "NOSTRILS": [sum(abs(u) for u, v in REF["nostrils"]) / len(REF["nostrils"]) / REF["sep"], sum(v for u, v in REF["nostrils"]) / len(REF["nostrils"]) / REF["sep"]], "PUPIL": REF["pupil_d"] / REF["eye_d"], "IRIS": REF["iris_d"] / REF["eye_d"]}
json.dump(J, open(jp, "w"), indent=1)
print("MODEL LANDMARKS: skin top under the crest z %.3f | mouth line z %.3f | face skin at eye level %.3f wide (centre x %+.3f)" % (skin_top, mouth_z, face_w, J["nose_tip"][0] - xc))
print("FROM THE REFERENCE RATIOS: eye line z %.3f (%.3f of the way up from the mouth line) | eye separation %.3f (%.3f of face width) | eye diameter %.3f (%.3f of the separation) | nostrils %.3f either side, %.3f below the eye line" % (eye_z, REF["eye_top_frac"], D, REF["sep"] / REF["face_w"], J["EYE_DIAM"] * D, J["EYE_DIAM"], J["NOSTRILS"][0] * D, J["NOSTRILS"][1] * D))
bpy.ops.wm.save_as_mainfile(filepath=out)
