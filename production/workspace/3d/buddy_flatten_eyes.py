"""Flatten the old eye shapes: inside a disc round each eye, move every vertex onto the smooth surface fitted through the
ring of fur round the disc. Usage: python3 -I flatten_eyes.py IN.blend FACE.json OUT.blend"""
import bpy, sys, json, numpy as np
from mathutils import Vector
src, jsonp, out = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jsonp))
body = bpy.data.objects.get("Body") or bpy.data.objects["Mesh_0"]; bw = body.matrix_world; inv = bw.inverted(); me = body.data
R_IN, R_OUT, R_FIT = 0.075, 0.10, 0.135
for s in ("L", "R"):
    c = Vector(J["eye"][s]["surface"]); n = Vector(J["eye"][s]["normal"]); x = Vector((1, 0, 0)); x = (x - n * x.dot(n)).normalized(); y = n.cross(x)
    loc = [(v, bw @ v.co - c) for v in me.vertices]; loc = [(v, p) for v, p in loc if p.length < R_FIT and p.dot(n) > -0.08]
    def row(p): a, b = p.dot(x), p.dot(y); return [1, a, b, a * a, a * b, b * b]
    ring = [(v, p) for v, p in loc if (p - n * p.dot(n)).length > R_OUT]                       # fit only through the fur outside the old eye
    coef, *_ = np.linalg.lstsq(np.array([row(p) for v, p in ring]), np.array([p.dot(n) for v, p in ring]), rcond=None)
    moved = []
    for v, p in loc:
        r = (p - n * p.dot(n)).length
        if r >= R_OUT: continue
        w = 1.0 if r <= R_IN else 0.5 * (1 + np.cos(np.pi * (r - R_IN) / (R_OUT - R_IN)))
        d = float(np.dot(row(p), coef)) - p.dot(n); v.co = inv @ (bw @ v.co + n * (d * w)); moved.append(abs(d * w))
    print("FLATTEN eye", s, "fit ring vertices", len(ring), "moved", len(moved), "largest move %.1f mm, mean %.1f mm" % (max(moved) * 1000, np.mean(moved) * 1000))
me.update(); bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
