"""Match a jointed buddy's skeleton to arms and legs the teacher has moved, turned or resized by hand in Blender.
Each shoulder and hip joint is put where that part's own joint point now sits (the same spot on the part as before),
the bone is aimed along the part, and every part keeps exactly the position, angle and size the teacher gave it.
If the whole skeleton object was slid, it is put back where it was (the character's shape does not change).
The tail bones are rebuilt from the tail's own skin so they run down the middle of the tail.
Usage: python3 -I match_skeleton.py ORIGINAL.blend EDITED.blend OUT.blend"""
import bpy, sys
from mathutils import Vector
old, new, dst = sys.argv[-3:]
PARTS = ("Arm.L", "Arm.R", "Leg.L", "Leg.R")
bpy.ops.wm.open_mainfile(filepath=old, use_scripts=False); bpy.context.view_layer.update()
rig = bpy.data.objects["RIG"]; rig_old = rig.matrix_world.copy(); loc = {}
PARTS = tuple(n for n in PARTS if n in bpy.data.objects)      # a one-piece buddy has no separate parts: only its tail bones are rebuilt
for n in PARTS:
    o = bpy.data.objects[n]; h = rig.matrix_world @ rig.pose.bones[n[0].lower() + n[1:]].head
    loc[n] = o.matrix_world.inverted() @ h                         # the joint, as a point on the part itself
bpy.ops.wm.open_mainfile(filepath=new, use_scripts=False); bpy.context.view_layer.update()
rig = bpy.data.objects["RIG"]; body = bpy.data.objects.get("Body") or bpy.data.objects["Mesh_0"]
slide = rig.matrix_world.translation - rig_old.translation
# the arms and legs stay exactly where the teacher put them (as saved in the file); the skeleton itself goes back
# onto the body, and the face pieces that ride on it (mouth, whiskers) come back with it
kids = [bpy.data.objects[n] for n in PARTS]
keep = {o.name: o.matrix_world.copy() for o in kids}
if slide.length > 1e-4: print("RIG had been slid by", tuple(round(v, 3) for v in slide), "- put back")
rig.matrix_world = rig_old; bpy.context.view_layer.update()
for o in kids: o.matrix_world = keep[o.name]
bpy.context.view_layer.update()
joints = {}
for n in PARTS:
    o = bpy.data.objects[n]; j = o.matrix_world @ loc[n]
    far = max((o.matrix_world @ v.co for v in o.data.vertices), key=lambda p: (p - j).length)
    joints[n] = (j, far); print(n, "joint", tuple(round(v, 3) for v in j), "scale", tuple(round(v, 2) for v in o.matrix_world.to_scale()))
# tail: joints from the tail skin itself
gi = {g.name: g.index for g in body.vertex_groups}; mw = body.matrix_world
def wts(v): return {g.group: g.weight for g in v.groups}
V = [(mw @ v.co, wts(v)) for v in body.data.vertices]
tj = []
for k in range(1, 4):
    a, b = gi[f"tail{k}"], gi[f"tail{k+1}"]
    pts = [p for p, w in V if w.get(a, 0) > 0.25 and w.get(b, 0) > 0.25]
    tj.append(sum(pts, Vector()) / len(pts) if pts else None)
t4 = [p for p, w in V if w.get(gi["tail4"], 0) > 0.6]
ri = rig.matrix_world.inverted()
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); eb = rig.data.edit_bones
for n in PARTS:
    b = eb[n[0].lower() + n[1:]]; j, far = joints[n]; b.head = ri @ j; b.tail = ri @ (j + (far - j) * 0.7)
    b.align_roll(Vector((0, 1, 0)))                                # same turning axes on every buddy: X swings forward and back
if all(p is not None for p in tj) and t4:
    tip = max(t4, key=lambda p: (p - tj[2]).length); chain = [rig.matrix_world @ eb["tail1"].head] + tj + [tip]
    for k in range(4): eb[f"tail{k+1}"].head = ri @ chain[k]; eb[f"tail{k+1}"].tail = ri @ chain[k + 1]
    print("TAIL chain", [tuple(round(c, 3) for c in p) for p in chain])
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
for o in kids: o.matrix_world = keep[o.name]
bpy.context.view_layer.update()
import math
for n in PARTS:                                                    # check the direction: -30 degrees about X must swing the part forwards
    pb = rig.pose.bones[n[0].lower() + n[1:]]; o = bpy.data.objects[n]; pb.rotation_mode = 'XYZ'
    far0 = max((o.matrix_world @ v.co for v in o.data.vertices), key=lambda p: (p - joints[n][0]).length).copy()
    i_far = max(range(len(o.data.vertices)), key=lambda i: ((o.matrix_world @ o.data.vertices[i].co) - joints[n][0]).length)
    pb.rotation_euler = (math.radians(-30), 0, 0); bpy.context.view_layer.update()
    far1 = o.matrix_world @ o.data.vertices[i_far].co; fwd = far1.y < far0.y
    pb.rotation_euler = (0, 0, 0); bpy.context.view_layer.update()
    print(n, "swings forward with -X:", fwd)
bpy.ops.wm.save_as_mainfile(filepath=dst)
