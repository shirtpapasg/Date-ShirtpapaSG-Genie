"""Stand a buddy model on the floor: move ROOT so the lowest point of the model is at height 0. Saved in place.
Usage: python3 -I feet_on_floor.py MODEL.blend"""
import bpy, sys
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1], use_scripts=False); bpy.context.view_layer.update()
low = min((o.matrix_world @ v.co).z for o in bpy.data.objects if o.type == 'MESH' for v in o.data.vertices)
bpy.data.objects["ROOT"].location.z -= low; print("LOWEST POINT was", round(low, 4)); bpy.ops.wm.save_mainfile()
