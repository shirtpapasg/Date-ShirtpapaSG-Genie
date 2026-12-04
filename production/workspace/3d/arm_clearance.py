"""Measure how far a jointed buddy's rigid arm can swing before it enters the body.
For each forward/back angle and each outward angle, prints the share of the arm's lower two thirds that is inside
the body (deeper than 0.004). Usage: python3 -I arm_clearance.py MODEL.blend"""
import bpy, sys, math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1])
rig = bpy.data.objects["RIG"]; body = bpy.data.objects["Body"]; arm = bpy.data.objects["Arm.L"]
for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'
def body_bvh():
    dg = bpy.context.evaluated_depsgraph_get(); ob = body.evaluated_get(dg); me = ob.to_mesh()
    vs = [ob.matrix_world @ v.co for v in me.vertices]; t = BVHTree.FromPolygons(vs, [p.vertices[:] for p in me.polygons]); ob.to_mesh_clear(); return t
bpy.context.view_layer.update(); bv = body_bvh()
head = rig.matrix_world @ rig.pose.bones["arm.L"].head
rest = [arm.matrix_world @ v.co for v in arm.data.vertices]
L = max((p - head).length for p in rest); low = [i for i, p in enumerate(rest) if (p - head).length > 0.33 * L]
def inside_share():
    bpy.context.view_layer.update(); n = 0
    for i in low:
        p = arm.matrix_world @ arm.data.vertices[i].co; loc, nor, _, _ = bv.find_nearest(p)
        if (p - loc).dot(nor) < -0.004: n += 1
    return n / len(low)
print("rows: outward angle; columns: forward(-)/back(+) angle")
xs = list(range(-70, 51, 10)); print("out\\x " + " ".join(f"{x:4d}" for x in xs))
for z in (8, 0, -8, -16):
    row = []
    for x in xs:
        rig.pose.bones["arm.L"].rotation_euler = (math.radians(x), 0, math.radians(z)); row.append(inside_share())
    print(f"{z:5d} " + " ".join(f"{int(v*100):4d}" for v in row))
