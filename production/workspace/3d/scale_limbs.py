"""Change the size of a jointed buddy's rigid arms and legs about their own joints (shoulders and hips), which is the
same as making the body bigger or smaller against them. Usage: python3 -I scale_limbs.py IN.blend OUT.blend FACTOR
FACTOR 0.769 = body 30% bigger relative to the limbs (1 / 1.3)."""
import bpy, sys
from mathutils import Matrix
src, dst = sys.argv[-3:-1]; K = float(sys.argv[-1])
bpy.ops.wm.open_mainfile(filepath=src); rig = bpy.data.objects["RIG"]; bpy.context.view_layer.update()
for n in ("Arm.L", "Arm.R", "Leg.L", "Leg.R"):
    o = bpy.data.objects[n]; h = rig.matrix_world @ rig.pose.bones[n[0].lower() + n[1:]].head
    o.matrix_world = Matrix.Translation(h) @ Matrix.Scale(K, 4) @ Matrix.Translation(-h) @ o.matrix_world
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
for b in rig.data.edit_bones:
    if b.name.startswith(("arm", "leg")): b.tail = b.head + (b.tail - b.head) * K
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
bpy.ops.wm.save_as_mainfile(filepath=dst)
