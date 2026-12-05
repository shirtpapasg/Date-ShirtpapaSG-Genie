# Make a hand edit of a body mesh the same on both sides (left = mirror of right).
# The edit is read as "how far each point moved" against the original file; each point then gets the AVERAGE of its own
# move and the mirrored move of the point opposite it, so neither side is thrown away.
# Usage: python3 symmetrize_edit.py ORIGINAL.blend EDITED.blend OUT.blend mesh_name
import bpy, sys
from mathutils import Vector, kdtree
ORIG, EDIT, OUT, NAME = sys.argv[-4:]
bpy.ops.wm.open_mainfile(filepath=ORIG, use_scripts=False); old = [v.co.copy() for v in bpy.data.objects[NAME].data.vertices]
bpy.ops.wm.open_mainfile(filepath=EDIT, use_scripts=False); me = bpy.data.objects[NAME].data
assert len(me.vertices) == len(old), 'the mesh was rebuilt, cannot compare point by point'
d = [v.co - o for v, o in zip(me.vertices, old)]
kd = kdtree.KDTree(len(old))
for i, o in enumerate(old): kd.insert(o, i)
kd.balance()
M = lambda v: Vector((-v.x, v.y, v.z))
def mirrored_move(p):                      # the move of the opposite point, flipped back to this side (blend of the 4 nearest)
    near = kd.find_n(M(p), 4); w = [1/(dist + 1e-6) for _, _, dist in near]; s = sum(w)
    return M(sum((d[i]*wi for (_, i, _), wi in zip(near, w)), Vector())/s)
mm = [mirrored_move(o) for o in old]
before = max((a - b).length for a, b in zip(d, mm))
for v, o, a, b in zip(me.vertices, old, d, mm): v.co = o + (a + b)/2
d2 = [v.co - o for v, o in zip(me.vertices, old)]; d = d2
after = max((a - mirrored_move(o)).length for a, o in zip(d2, old))
print('LEFT-RIGHT DIFFERENCE before', round(before, 4), 'after', round(after, 4), '(units; the model is about 2 tall)')
bpy.ops.wm.save_as_mainfile(filepath=OUT); print('DONE')
