"""Trace marks made on one of MY OWN renders back onto the model. The render's camera is known exactly (target, angle,
distance, lens, size), so a ray through each marked pixel is cast onto the model. Usage: python3 -I
game_cast_render_pixels.py MODEL.blend MARKS.json OUT.json  (env: TARGET=x,y,z ANGLE=deg DIST=m UP=0.08 LENS=60 RES=720)"""
import bpy, sys, os, json, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
src, mj, outj = sys.argv[-3:]; E = os.environ.get; t = Vector([float(v) for v in E("TARGET", "0,-0.15,1.22").split(",")]); ang = math.radians(float(E("ANGLE", "0"))); dist = float(E("DIST", "2.6")); upf = float(E("UP", "0.08")); lens = float(E("LENS", "60")); RES = int(E("RES", "720"))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); MW = body.matrix_world
bvh = BVHTree.FromPolygons([MW @ v.co for v in body.data.vertices], [tuple(p.vertices) for p in body.data.polygons])
C = t + Vector((math.sin(ang), -math.cos(ang), upf)) * dist; q = (t - C).to_track_quat('-Z', 'Y'); f = lens / 36.0 * RES          # focal length in pixels (sensor 36 mm across the picture width)
def cast(px, py): d = q @ Vector(((px - RES / 2) / f, -(py - RES / 2) / f, -1.0)); return bvh.ray_cast(C, d.normalized())[0]
M = json.load(open(mj)); out = []
for o in M["circles"]:
    c = cast(o["rx"], o["ry"]); e = cast(o["rx"] + o["rd"] / 2, o["ry"]); out.append({"x": c.x, "y": c.y, "z": c.z, "d": 2 * (e - c).length}); print("CIRCLE at render pixel (%.1f, %.1f) lies on the model at x %+.4f, depth y %.3f, z %.4f | %.0f mm across" % (o["rx"], o["ry"], c.x, c.y, c.z, 2000 * (e - c).length))
json.dump(out, open(outj, "w"), indent=1)
