"""Make a copy of a game-ready buddy file that opens cleanly in Blender on the teacher's laptop: every part visible and
selectable, the skeleton drawn as thin sticks behind the body (not as big shapes in front of it), clear names, the skin
picture packed inside the file, and the body made the active object. Prints what the file holds.
Usage: python3 -I game_tidy_for_teacher.py NAME IN.blend OUT.blend"""
import bpy, sys
name, src, out = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
for c in bpy.data.collections: c.hide_viewport = False; c.hide_render = False
def unhide(lc):
    lc.exclude = False; lc.hide_viewport = False
    for ch in lc.children: unhide(ch)
unhide(bpy.context.view_layer.layer_collection)
meshes = sorted((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: -len(o.data.vertices)); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
for o in bpy.data.objects: o.hide_viewport = False; o.hide_set(False); o.hide_select = False; o.hide_render = False
rig.data.display_type = 'STICK'; rig.show_in_front = False; rig.display_type = 'WIRE'; rig.name = name + "_Skeleton"
meshes[0].name = name + "_Body"
for m in meshes[1:]: m.name = name + "_" + m.name.replace(name + "_", "")
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
for i in bpy.data.images:
    if i.size[0] > 0 and not i.packed_file:
        try: i.pack()
        except Exception as e: print("could not pack", i.name, e)
for o in bpy.data.objects: o.select_set(False)
bpy.context.view_layer.objects.active = meshes[0]; meshes[0].select_set(True)
for o in bpy.data.objects:
    print("%-16s %-9s points %6d | parent %-14s | follows the skeleton: %s | materials %s" % (o.name, o.type, len(o.data.vertices) if o.type == 'MESH' else 0, o.parent.name if o.parent else "-", any(m.type == 'ARMATURE' for m in o.modifiers) if o.type == 'MESH' else "-", [m.name for m in o.data.materials] if o.type == 'MESH' else "-"))
print("pictures packed in the file:", [(i.name, tuple(i.size), bool(i.packed_file)) for i in bpy.data.images if i.size[0] > 0])
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
