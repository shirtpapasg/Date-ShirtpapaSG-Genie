"""Extend Basil's snout forward on the generated model (front faces -Y, height 1).
Usage: python3 -I basil_snout.py IN.blend OUT.blend AMOUNT OUTDIR
A smooth push centred on the snout tip; eyes and beard are almost unmoved."""
import bpy, sys, math, os
from mathutils import Vector
src, dst, amt, outdir = sys.argv[-4], sys.argv[-3], float(sys.argv[-2]), sys.argv[-1]
CX = 0.06                               # face centre line, measured from the painted mouth (the tail shifts the bounding box)
bpy.ops.wm.open_mainfile(filepath=src)
CZ, RX, RZ = 0.70, 0.30, 0.13          # snout centre height, half-width, half-height (measured from the mesh)
def ss(t): t = max(0.0, min(1.0, t)); return t * t * (3 - 2 * t)
for o in bpy.data.objects:
    if o.type != 'MESH': continue
    M = o.matrix_world; Mi = M.inverted()
    for v in o.data.vertices:
        p = M @ v.co
        r2 = ((p.x - CX) / RX) ** 2 + ((p.z - CZ) / RZ) ** 2
        if r2 >= 1 or p.y > -0.12: continue
        w = (1 - r2) ** 2 * ss((-0.12 - p.y) / 0.20)
        p.y -= amt * w
        v.co = Mi @ p
    o.data.update()
bpy.ops.wm.save_as_mainfile(filepath=dst)
S = bpy.context.scene; cam = S.camera
for name, ang in (("front", 0), ("threeq", 40), ("side", 90), ("back", 180)):
    a = math.radians(ang)
    cam.location = (math.sin(a) * 5, -math.cos(a) * 5, 0.5); cam.rotation_euler = (math.radians(90), 0, a)
    S.render.filepath = os.path.join(outdir, f"_ta_{name}.png"); bpy.ops.render.render(write_still=True)
