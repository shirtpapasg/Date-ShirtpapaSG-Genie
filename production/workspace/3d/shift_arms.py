"""Move a jointed buddy's shoulder joints (and the rigid arms with them) sideways, outward for positive DX.
Usage: python3 -I shift_arms.py MODEL.blend DX [DZ]   (saved in place)"""
import bpy, sys
from mathutils import Vector
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
DX = float(a[1]); DZ = float(a[2]) if len(a) > 2 else 0.0
bpy.ops.wm.open_mainfile(filepath=a[0]); rig = bpy.data.objects["RIG"]; bpy.context.view_layer.update()
keep = {s: bpy.data.objects["Arm" + s].matrix_world.copy() for s in (".L", ".R")}
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
for s, sg in ((".L", 1), (".R", -1)):
    b = rig.data.edit_bones["arm" + s]; d = Vector((sg * DX, 0, DZ)); b.head += d; b.tail += d
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
for s, sg in ((".L", 1), (".R", -1)):
    m = keep[s].copy(); m.translation += Vector((sg * DX, 0, DZ)); bpy.data.objects["Arm" + s].matrix_world = m
bpy.ops.wm.save_mainfile()
