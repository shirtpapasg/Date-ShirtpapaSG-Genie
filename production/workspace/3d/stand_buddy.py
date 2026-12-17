"""Stand a jointed buddy up: move the hip joints (and the rigid legs with them) under the body and lift the body
so the feet rest on the floor. Usage: python3 -I stand_buddy.py IN.blend OUT.blend CX HIP_X HIP_Y HIP_Z
(HIP_* = new hip joint, in body units, measured from the body centre line CX; HIP_Z is the height on the body)."""
import bpy, sys
from mathutils import Vector
src, dst = sys.argv[-6:-4]; CX, HX, HY, HZ = map(float, sys.argv[-4:])
bpy.ops.wm.open_mainfile(filepath=src)
rig = bpy.data.objects["RIG"]; root = bpy.data.objects["ROOT"]
legs = {s: bpy.data.objects["Leg" + s] for s in (".L", ".R")}
bpy.context.view_layer.update()
keep = {s: o.matrix_world.copy() for s, o in legs.items()}
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
delta = {}
for s, sg in ((".L", 1), (".R", -1)):
    b = rig.data.edit_bones["leg" + s]; new = Vector((CX + sg * HX, HY, HZ))
    d = new - b.head; b.head += d; b.tail += d; delta[s] = d
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
low = 1e9
for s, o in legs.items():
    mw = keep[s].copy(); mw.translation += rig.matrix_world.to_3x3() @ delta[s]
    o.matrix_world = mw; bpy.context.view_layer.update()
    low = min(low, min((o.matrix_world @ v.co).z for v in o.data.vertices))
root.location.z -= low                      # feet on the floor
print("LIFT", round(-low, 3))
bpy.ops.wm.save_as_mainfile(filepath=dst)
