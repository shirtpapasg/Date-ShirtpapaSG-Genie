"""Re-attach a buddy's tail at the centre of the back, pointing straight behind (generated models put it to one side).
The tail (skin weighted to the tail bones) is moved as one rigid piece: its root goes to the middle of the back and it
is turned about the vertical so it points backwards. Skin near the root blends smoothly. The tail bones move with it.
Usage: python3 -I tail_back.py IN.blend OUT.blend CX [ROOT_Z]"""
import bpy, sys, math
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
src, dst = a[0], a[1]; CX = float(a[2]); RZ = float(a[3]) if len(a) > 3 else None
bpy.ops.wm.open_mainfile(filepath=src)
rig = bpy.data.objects["RIG"]; body = bpy.data.objects.get("Body") or bpy.data.objects.get("Mesh_0")
mw = body.matrix_world; inv = mw.inverted(); gi = {g.index: g.name for g in body.vertex_groups}
P = [mw @ v.co for v in body.data.vertices]
W = [min(1.0, sum(g.weight for g in v.groups if gi[g.group].startswith("tail"))) for v in body.data.vertices]
root = rig.matrix_world @ rig.pose.bones["tail1"].head
full = [p for p, w in zip(P, W) if w > 0.9]; cen = sum(full, Vector()) / len(full)
d0 = Vector((cen.x - root.x, cen.y - root.y)); ang = math.atan2(1, 0) - math.atan2(d0.y, d0.x)
# the middle of the back at the root's height: the rearmost body skin (not tail) near the centre line
zr = RZ if RZ is not None else root.z
near = [p.y for p, w in zip(P, W) if w < 0.5 and abs(p.x - CX) < 0.07 and abs(p.z - zr) < 0.07]
yb = max(near) if near else max(p.y for p, w in zip(P, W) if w < 0.5)
target = Vector((CX, yb - 0.02, zr))
T = Matrix.Translation(target) @ Matrix.Rotation(ang, 4, 'Z') @ Matrix.Translation(-root)
print(f"TAIL root {tuple(round(c,3) for c in root)} -> {tuple(round(c,3) for c in target)}, turned {math.degrees(ang):.1f} deg")
ss = lambda t: t * t * (3 - 2 * t)
newP = []
for p, w in zip(P, W):
    k = ss(w); newP.append(p.lerp(T @ p, k))
kbs = body.data.shape_keys.key_blocks if body.data.shape_keys else None
for i, v in enumerate(body.data.vertices):
    d = inv @ newP[i] - v.co
    if kbs:
        for kb in kbs: kb.data[i].co = kb.data[i].co + d
    v.co = v.co + d
body.data.update()
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); ri = rig.matrix_world.inverted()
for b in rig.data.edit_bones:
    if b.name.startswith("tail"):
        b.head = ri @ (T @ (rig.matrix_world @ b.head)); b.tail = ri @ (T @ (rig.matrix_world @ b.tail))
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
# rebuild the tail bones from the tail's own skin, so they run down the middle of the moved tail
gn = {g.name: g.index for g in body.vertex_groups}; V = [(mw @ v.co, {g.group: g.weight for g in v.groups}) for v in body.data.vertices]; tj = []
for k in range(1, 4):
    pts = [p for p, w in V if w.get(gn[f"tail{k}"], 0) > 0.25 and w.get(gn[f"tail{k+1}"], 0) > 0.25]; tj.append(sum(pts, Vector()) / len(pts) if pts else None)
t4 = [p for p, w in V if w.get(gn["tail4"], 0) > 0.6]
if all(p is not None for p in tj) and t4:
    bpy.ops.object.mode_set(mode='EDIT'); eb = rig.data.edit_bones
    tip = max(t4, key=lambda p: (p - tj[2]).length); chain = [target] + tj + [tip]
    for k in range(4): eb[f"tail{k+1}"].head = ri @ chain[k]; eb[f"tail{k+1}"].tail = ri @ chain[k + 1]
    bpy.ops.object.mode_set(mode='OBJECT'); print("TAIL chain", [tuple(round(c, 3) for c in p) for p in chain])
bpy.ops.wm.save_as_mainfile(filepath=dst)
