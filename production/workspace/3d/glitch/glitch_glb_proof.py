"""Proof of the game file: open the GLB in an empty Blender file, list what it holds, play one frame of each action and render it.
Usage: python3 -I glitch_glb_proof.py IN.glb OUTDIR"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector
glb, out = sys.argv[-2:]; os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glb); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); ms = [o for o in bpy.data.objects if o.type == 'MESH' and not o.name.startswith("Icosphere")]
print("GLB HOLDS: %d mesh part(s) %s, %d points, %d bones, pictures %s" % (len(ms), [o.name for o in ms], sum(len(o.data.vertices) for o in ms), len(rig.data.bones), [(i.name, tuple(i.size)) for i in bpy.data.images if i.size[0] > 8]))
print("ACTIONS in the GLB:", sorted("%s (%d frames)" % (a.name, int(a.frame_range[1] - a.frame_range[0])) for a in bpy.data.actions))
for o in list(bpy.data.objects):
    if o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60; t = Vector((0, 0, 0.85)); a = math.radians(25); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.1)) * 6.4; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler()
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2
w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 560; scn.render.resolution_y = 640
if rig.animation_data:
    for tr in list(rig.animation_data.nla_tracks): rig.animation_data.nla_tracks.remove(tr)
else: rig.animation_data_create()
for nm, fr in (("Glitch_Idle", 12), ("Glitch_Roll", 6), ("Glitch_Wave", 22), ("Glitch_Point", 22), ("Glitch_Oops", 10)):
    act = next(a for a in bpy.data.actions if a.name.startswith(nm)); rig.animation_data.action = act
    try: rig.animation_data.action_slot = act.slots[0]
    except Exception as ex: pass
    scn.frame_set(fr); scn.render.filepath = os.path.join(out, nm + ".png"); bpy.ops.render.render(write_still=True)
print("DONE")
