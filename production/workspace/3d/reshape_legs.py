"""Resize a jointed buddy's legs and set them at the sides of the lower body with the feet on the floor.
Width and depth are multiplied by FXY; the height is set to HEIGHT_SHARE of the standing height (measured from the
teacher's reference picture). The hip joints go to HIP_X from the centre line and HIP_Y; LIFT is how far the body is
raised off the floor. Usage: python3 -I reshape_legs.py IN.blend OUT.blend CX FXY HEIGHT_SHARE HIP_X HIP_Y LIFT"""
import bpy, sys
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
src, dst = a[0], a[1]; CX, FXY, HS, HX, HY, LIFT = map(float, a[2:8])
bpy.ops.wm.open_mainfile(filepath=src); rig = bpy.data.objects["RIG"]; root = bpy.data.objects["ROOT"]
bpy.context.view_layer.update()
legs = {s: bpy.data.objects["Leg" + s] for s in (".L", ".R")}
H = 1.0 + LIFT; out = {}
for s, o in legs.items():
    h = rig.matrix_world @ rig.pose.bones["leg" + s].head
    zs = [(o.matrix_world @ v.co).z for v in o.data.vertices]; cur = max(zs) - min(zs); kz = HS * H / cur
    o.matrix_world = Matrix.Translation(h) @ Matrix.Diagonal((FXY, FXY, kz, 1)) @ Matrix.Translation(-h) @ o.matrix_world
    bpy.context.view_layer.update()
    zs = [(o.matrix_world @ v.co).z for v in o.data.vertices]; xs = [(o.matrix_world @ v.co).x for v in o.data.vertices]
    out[s] = (h.z - min(zs), max(xs) - min(xs), max(zs) - min(zs))
d = out[".L"][0]; print(f"LEG height {out['.L'][2]:.3f} ({out['.L'][2]/H*100:.0f}% of height), width {out['.L'][1]:.3f} ({out['.L'][1]/H*100:.0f}%), height scale {kz:.2f}")
keep = {s: o.matrix_world.copy() for s, o in legs.items()}
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); delta = {}
for s, sg in ((".L", 1), (".R", -1)):
    b = rig.data.edit_bones["leg" + s]; new = Vector((CX + sg * HX, HY, d - LIFT)); dd = new - b.head
    b.head += dd; b.tail = b.head + Vector((0, 0, -0.7 * d)); delta[s] = dd
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
for s, o in legs.items():
    m = keep[s].copy(); m.translation += delta[s]; o.matrix_world = m
bpy.context.view_layer.update()
low = min((o.matrix_world @ v.co).z for o in legs.values() for v in o.data.vertices)
root.location.z -= low
bpy.ops.wm.save_as_mainfile(filepath=dst)
