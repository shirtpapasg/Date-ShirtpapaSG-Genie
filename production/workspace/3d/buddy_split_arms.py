"""Turn the arm islands cut free by free_arms.py into separate objects Arm.L and Arm.R (as on Pip and Momo), and name the
body object "Body". Usage: python3 -I buddy_split_arms.py IN_free.blend OUT.blend"""
import bpy, sys, numpy as np
src, out = sys.argv[-2:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
body = bpy.data.objects.get("Mesh_0") or bpy.data.objects["Body"]; body.name = "Body"; me = body.data; bw = body.matrix_world
isl = np.array([d.value for d in me.attributes["arm_island"].data]); P = np.array([list(bw @ v.co) for v in me.vertices]); cx = P[isl == 0][:, 0].mean()
print("ISLAND values", {int(v): int((isl == v).sum()) for v in np.unique(isl)}, "body centre x %.3f" % cx)
bpy.context.view_layer.objects.active = body
for o in bpy.data.objects: o.select_set(False)
body.select_set(True)
for val in [int(v) for v in np.unique(isl) if v != 0]:
    me = body.data; isl_now = np.array([d.value for d in me.attributes["arm_island"].data]); Pn = np.array([list(bw @ v.co) for v in me.vertices])
    side = ".L" if Pn[isl_now == val][:, 0].mean() > cx else ".R"
    bpy.ops.object.mode_set(mode='OBJECT')
    for v, k in zip(me.vertices, isl_now): v.select = bool(k == val)
    for e in me.edges: e.select = all(me.vertices[i].select for i in e.vertices)
    for f in me.polygons: f.select = all(me.vertices[i].select for i in f.vertices)
    before = set(bpy.data.objects); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
    new = (set(bpy.data.objects) - before).pop(); new.name = "Arm" + side; new.data.name = "Arm" + side
    if new.data.shape_keys:
        new.shape_key_clear()
    print("ARM", side, "vertices", len(new.data.vertices), "modifiers", [m.type for m in new.modifiers], "parent", new.parent.name if new.parent else None)
    for o in bpy.data.objects: o.select_set(False)
    body.select_set(True); bpy.context.view_layer.objects.active = body
print("BODY vertices now", len(body.data.vertices), "shape keys", [k.name for k in body.data.shape_keys.key_blocks] if body.data.shape_keys else None)
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
