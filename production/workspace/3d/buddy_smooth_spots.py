"""Smooth the surface in chosen places of the face (old eye rings, mouth grooves), measured in face units from the face
json written by buddy_face_paint.py. Usage: python3 -I buddy_smooth_spots.py IN.blend FACE.json OUT.blend"""
import bpy, sys, json, bmesh, numpy as np
from mathutils import Vector
src, jp, out = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jp))
body = bpy.data.objects["Body"]; bw = body.matrix_world; inv = bw.inverted()
N = Vector(J["nose_tip"]); xa = Vector(J["x_axis"]); fw = Vector(J["forward"]); D = J["D"]; ze = J["eye_line_z"]
SPOTS = [("eye L", 0.5, 0.0, 0.48, 90, None), ("eye R", -0.5, 0.0, 0.48, 90, None), ("mouth", 0.0, 0.74, 0.46, 70, 0.47)]
import os
if os.environ.get("SPOTS"): SPOTS = [tuple(x) for x in json.loads(os.environ["SPOTS"])]      # other buddies give their own places   # name, u, v, radius, passes, keep everything above this v (the nose)
bm = bmesh.new(); bm.from_mesh(body.data); bm.verts.ensure_lookup_table()
def uv_of(co):
    p = bw @ co; return (p - N).dot(xa) / D, -(p.z - ze) / D, (p - N).dot(fw) / D
for name, cu, cv, rad, passes, vmin in SPOTS:
    vs = []; wt = {}
    for v in bm.verts:
        u, vv, f = uv_of(v.co); d = ((u - cu) ** 2 + (vv - cv) ** 2) ** 0.5
        if d < rad and f > -1.2 and (vmin is None or vv > vmin):
            w = min(1.0, (1 - d / rad) * 3.0)
            if vmin is not None: w *= min(1.0, (vv - vmin) / 0.08)
            vs.append(v); wt[v.index] = w
    before = [v.co.copy() for v in vs]
    for _ in range(passes):
        new = {}
        for v in vs:
            nb = [e.other_vert(v).co for e in v.link_edges]
            if nb: new[v.index] = v.co.lerp(sum(nb, Vector()) / len(nb), 0.5 * wt[v.index])
        for v in vs: v.co = new.get(v.index, v.co)
    mv = [(v.co - b0).length for v, b0 in zip(vs, before)]
    print("SMOOTH", name, "vertices", len(vs), "largest move %.1f mm, mean %.1f mm" % (max(mv) * 1000, float(np.mean(mv)) * 1000))
bm.to_mesh(body.data); bm.free(); body.data.update()
# The model carries stored shading directions ("custom normals") from when it was made. They keep the old eye rings and
# mouth grooves visible in the light even after the surface is flat, so they are removed and worked out afresh.
me = body.data; had = "custom_normal" in me.attributes or getattr(me, "has_custom_normals", False)
bpy.context.view_layer.objects.active = body; body.select_set(True)
try: bpy.ops.mesh.customdata_custom_splitnormals_clear()
except Exception as e: print("custom normals clear failed:", e)
if "custom_normal" in me.attributes: me.attributes.remove(me.attributes["custom_normal"])
for p_ in me.polygons: p_.use_smooth = True
me.update(); print("CUSTOM NORMALS had:", had, "now:", "custom_normal" in me.attributes or getattr(me, "has_custom_normals", False))
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
