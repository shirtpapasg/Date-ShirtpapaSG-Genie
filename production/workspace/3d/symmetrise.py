"""Make a jointed buddy's arms and legs exactly symmetric about the body's own centre line.
The right arm and right leg are replaced by true mirror copies of the left ones (same shape, position, angle, size),
and the right shoulder and hip joints are put at the mirrored places. The centre line is measured from the torso.
Usage: python3 -I symmetrise.py IN.blend OUT.blend [MASTER]      (MASTER .L by default, or .R)"""
import bpy, bmesh, sys
import numpy as np
from mathutils import Matrix, Vector
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
src, dst = a[:2]; M = a[2] if len(a) > 2 else ".L"; O = ".R" if M == ".L" else ".L"
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); bpy.context.view_layer.update()
rig = bpy.data.objects["RIG"]; body = bpy.data.objects["Body"]; gi = {g.index: g.name for g in body.vertex_groups}
xs = []; z0 = (rig.matrix_world @ rig.pose.bones["hips"].head).z; z1 = (rig.matrix_world @ rig.pose.bones["head"].head).z
for v in body.data.vertices:                      # torso only: between the hips and the neck, no tail
    if sum(g.weight for g in v.groups if gi[g.group].startswith(("tail", "head", "ear"))) < 0.2:
        p = body.matrix_world @ v.co
        if z0 < p.z < z1 - 0.05: xs.append(p.x)
CX = (min(xs) + max(xs)) / 2; print(f"BODY centre line x {CX:.4f}")
Mx = Matrix.Translation((CX, 0, 0)) @ Matrix.Diagonal((-1, 1, 1, 1)) @ Matrix.Translation((-CX, 0, 0)); F = Matrix.Diagonal((-1, 1, 1, 1))
target = {}
for n in ("Arm", "Leg"):
    m = bpy.data.objects[n + M]; o = bpy.data.objects[n + O]
    me = m.data.copy(); bm = bmesh.new(); bm.from_mesh(me)
    for v in bm.verts: v.co.x = -v.co.x
    bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.normal_update(); bm.to_mesh(me); bm.free()
    o.data = me; target[n] = Mx @ m.matrix_world @ F
ri = rig.matrix_world.inverted(); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); eb = rig.data.edit_bones
for n in ("arm", "leg"):
    bm_, bo = eb[n + M], eb[n + O]
    bo.head = ri @ (Mx @ (rig.matrix_world @ bm_.head)); bo.tail = ri @ (Mx @ (rig.matrix_world @ bm_.tail)); bo.align_roll(Vector((0, 1, 0)))
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
for n in ("Arm", "Leg"): bpy.data.objects[n + O].matrix_world = target[n]
bpy.context.view_layer.update(); bpy.ops.wm.save_as_mainfile(filepath=dst)
