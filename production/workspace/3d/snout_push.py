"""Lengthen a buddy's snout by measurement on a body part model (part_grid.py layout: Mesh under ROOT, front -Y).
Measures eye centre to snout tip in side view, then pushes the snout forward smoothly until that distance
equals TARGET (in model units). Usage: python3 -I snout_push.py BODY.blend CX EYE_X EYE_Z TARGET"""
import bpy, sys, math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
path = sys.argv[-5]; CX, EX, EZ, TARGET = map(float, sys.argv[-4:])
bpy.ops.wm.open_mainfile(filepath=path)
o = next(x for x in bpy.data.objects if x.type == 'MESH'); mw = o.matrix_world; inv = mw.inverted()
P = [mw @ v.co for v in o.data.vertices]
bvh = BVHTree.FromPolygons(P, [p.vertices[:] for p in o.data.polygons])
eye = bvh.ray_cast(Vector((EX, -2, EZ)), Vector((0, 1, 0)))[0]
head = [p for p in P if EZ - 0.18 < p.z < EZ + 0.02 and abs(p.x - CX) < 0.12]
tip = min(head, key=lambda p: p.y)
dist = lambda t: math.hypot(t.y - eye.y, t.z - eye.z)
d0 = dist(tip); amt = TARGET - d0
print(f"EYE y {eye.y:.3f} z {eye.z:.3f}  TIP y {tip.y:.3f} z {tip.z:.3f}  eye-to-tip {d0:.4f}  target {TARGET:.4f}  push {amt:.4f}")
if amt > 0.001:
    ss = lambda x: (lambda t: t * t * (3 - 2 * t))(max(0.0, min(1.0, x)))
    RXr, RZr = 0.30, 0.13; yf = tip.y
    for _ in range(3):                                   # the push is not perfectly rigid, so repeat until the measure is met
        for v, p in zip(o.data.vertices, P):
            r2 = ((p.x - CX) / RXr) ** 2 + ((p.z - tip.z) / RZr) ** 2
            if r2 >= 1: continue
            w = (1 - r2) ** 2 * ss((yf + 0.20 - p.y) / 0.20)
            p.y -= amt * w
        t2 = min((p for p in P if EZ - 0.18 < p.z < EZ + 0.02 and abs(p.x - CX) < 0.12), key=lambda p: p.y)
        amt = TARGET - dist(t2)
        if amt < 0.0008: break
    for v, p in zip(o.data.vertices, P): v.co = inv @ p
    o.data.update(); print(f"AFTER eye-to-tip {dist(t2):.4f}")
    bpy.ops.wm.save_mainfile()
