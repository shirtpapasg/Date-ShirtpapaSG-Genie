"""Make a hand-edited jointed buddy symmetric: the right arm and right leg become exact mirror images of the left
ones (position, angle and size), reflected across the body's centre line x = CX.
Needs the model as it was before the hand edit, when the two sides were still mirror images of each other.
Usage: python3 -I symmetrise.py BEFORE_EDIT.blend EDITED.blend OUT.blend CX [MASTER]   (MASTER .L by default, or .R)"""
import bpy, sys
from mathutils import Matrix
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
old, new, dst = a[:3]; CX = float(a[3]); M = a[4] if len(a) > 4 else ".L"; O = ".R" if M == ".L" else ".L"
Mx = Matrix.Translation((CX, 0, 0)) @ Matrix.Diagonal((-1, 1, 1, 1)) @ Matrix.Translation((-CX, 0, 0))
bpy.ops.wm.open_mainfile(filepath=old, use_scripts=False); bpy.context.view_layer.update()
base = {n + s: bpy.data.objects[n + s].matrix_world.copy() for n in ("Arm", "Leg") for s in (".L", ".R")}
rig0 = bpy.data.objects["RIG"]; cen = {}
for n in ("Arm", "Leg"):                     # the true centre line of each pair: midway between its two joints before the edit
    hl = rig0.matrix_world @ rig0.pose.bones[n.lower() + ".L"].head; hr = rig0.matrix_world @ rig0.pose.bones[n.lower() + ".R"].head
    cen[n] = (hl.x + hr.x) / 2
print("centre lines", {k: round(v, 4) for k, v in cen.items()})
bpy.ops.wm.open_mainfile(filepath=new, use_scripts=False); bpy.context.view_layer.update()
for n in ("Arm", "Leg"):
    m = bpy.data.objects[n + M]; o = bpy.data.objects[n + O]
    Mx = Matrix.Translation((cen[n], 0, 0)) @ Matrix.Diagonal((-1, 1, 1, 1)) @ Matrix.Translation((-cen[n], 0, 0))
    o.matrix_world = Mx @ m.matrix_world @ base[n + M].inverted() @ Mx.inverted() @ base[n + O]
    print(n + O, "mirrored from", n + M)
bpy.context.view_layer.update(); bpy.ops.wm.save_as_mainfile(filepath=dst)
