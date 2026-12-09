"""Prepare a game-ready buddy for the face sticker script: name the skin 'Body', add the camera and lamp the script expects,
and measure the face frame from the model (snout tip, head width, where the cream ruff starts) into a json.
Usage: python3 -I game_face_prep.py IN.blend OUT.blend OUT.json"""
import bpy, sys, json, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
src, out, jp = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = next(o for o in bpy.data.objects if o.type == 'MESH' and o.name != 'BackSpikes'); body.name = "Body"
for n, d in (("CAM", bpy.data.cameras.new("CAM")), ("SUN", bpy.data.lights.new("SUN", 'SUN'))):
    o = bpy.data.objects.new(n, d); scn.collection.objects.link(o)
me = body.data; V = [body.matrix_world @ v.co for v in me.vertices]; hg = body.vertex_groups["Head"].index
hw = [next((g.weight for g in v.groups if g.group == hg), 0.0) for v in me.vertices]; hv = [V[i] for i in range(len(V)) if hw[i] > 0.6]
xc = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x; zs = [p.z for p in V]; H = max(zs) - min(zs)
tip = min(hv, key=lambda p: p.y + abs(p.x - xc) * 3); head_w = max(p.x for p in hv) - min(p.x for p in hv); head_top = max(p.z for p in hv)
bvh = BVHTree.FromPolygons(V, [tuple(p.vertices) for p in me.polygons])
D = 0.40 * head_w; eye_z = tip.z + 0.20 * H * 0.5 + 0.02 * H
J = {"forward": [0, -1, 0], "x_axis": [1, 0, 0], "D": D, "nose_tip": [xc, tip.y, tip.z], "eye_line_z": eye_z, "head_width": head_w, "head_top": head_top, "height": H}
json.dump(J, open(jp, "w"), indent=1)
print("FRAME: snout tip z %.3f (y %.3f) | head width %.3f | D %.3f | eye line z %.3f = %.1f%% of height | head top %.3f" % (tip.z, tip.y, head_w, D, eye_z, eye_z / H * 100, head_top))
for z in (eye_z + 0.5 * D, eye_z, eye_z - 0.5 * D, tip.z, tip.z - 0.3 * D, tip.z - 0.6 * D):
    for u in (0.0, 0.5):
        h = bvh.ray_cast(Vector((xc + u * D, -5, z)), Vector((0, 1, 0)))
        if h[0] is not None: print("   front surface at u %.1f, v %+.2f D: y %.3f, facing forward %.2f" % (u, (eye_z - z) / D, h[0].y, -h[1].y))
bpy.ops.wm.save_as_mainfile(filepath=out)
