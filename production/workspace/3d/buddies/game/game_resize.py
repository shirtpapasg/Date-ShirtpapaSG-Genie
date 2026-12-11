"""Make a character larger or smaller without touching its skin, skeleton or face: everything in the file is placed
under one new empty, NAME_Root, and that empty is scaled. Nothing is 'applied', so every bone, weight and sticker stays
exactly as it was, and the change can be undone by setting the root's scale back to 1.
Usage: python3 -I game_resize.py IN.blend OUT.blend NAME FACTOR        e.g. ... Pip 0.25"""
import bpy, sys
from mathutils import Vector, Matrix
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("game_resize.py")); src, dst, name, fac = sys.argv[i0 + 1:i0 + 5]; fac = float(fac); bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
def height():
    bpy.context.view_layer.update(); zs = [(o.matrix_world @ Vector(c)).z for o in bpy.data.objects if o.type == 'MESH' and not o.name.startswith("Icosphere") for c in o.bound_box]; xs = [(o.matrix_world @ Vector(c)).x for o in bpy.data.objects if o.type == 'MESH' and not o.name.startswith("Icosphere") for c in o.bound_box]; return min(zs), max(zs), max(xs) - min(xs)
z0, z1, w = height(); root = bpy.data.objects.new(name + "_Root", None); scn.collection.objects.link(root); root.empty_display_size = 0.2
tops = [o for o in bpy.data.objects if o.parent is None and o is not root and o.type not in ('CAMERA', 'LIGHT')]
for o in tops: o.parent = root; o.matrix_parent_inverse = Matrix.Identity(4)
root.scale = (fac, fac, fac); root["resize_factor"] = fac; a0, a1, aw = height()
print("%s: height %.0f mm -> %.0f mm; width %.0f mm -> %.0f mm; lowest point %.1f mm -> %.1f mm; %d top objects placed under %s (scale %.2f)" % (name, (z1 - z0) * 1000, (a1 - a0) * 1000, w * 1000, aw * 1000, z0 * 1000, a0 * 1000, len(tops), root.name, fac))
bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("DONE")
