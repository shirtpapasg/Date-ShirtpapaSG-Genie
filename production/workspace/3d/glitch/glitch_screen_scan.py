"""Scan GLITCH's front straight on (orthographic, flat light, 2 mm per pixel) so the screen glass can be measured from
the picture. Usage: python3 -I glitch_screen_scan.py IN.blend OUT.png"""
import bpy, sys, math
from mathutils import Vector
src, out = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT', 'ARMATURE') and o.type != 'ARMATURE' or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
for o in bpy.data.objects:
    if o.type == 'ARMATURE': o.hide_render = True
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 2.0
t = Vector((0, 0, 0.85)); cam.location = t + Vector((0, -6, 0)); cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler()
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 1.0
scn.render.engine = 'CYCLES'; scn.cycles.samples = 16; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = scn.render.resolution_y = 1000; scn.render.film_transparent = True
scn.render.filepath = out; bpy.ops.render.render(write_still=True); print("DONE 2 mm per pixel; picture centre = x 0, z 0.85")
