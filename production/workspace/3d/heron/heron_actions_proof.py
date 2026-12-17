"""Proof pictures of the heron's stored actions, played from the sized file. Usage: python3 -I heron_actions_proof.py IN.blend OUTDIR"""
import bpy, sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tank"))
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("heron_actions_proof.py")); src, out = sys.argv[i0 + 1:i0 + 3]; os.makedirs(out, exist_ok=True); bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
from shapekit import stage
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); wings = bpy.data.objects["Heron_Wings"]; root = next(o for o in bpy.data.objects if o.name.endswith("_Root")); rig.hide_render = True
shot, objs = stage(res=(760, 600)); scn.cycles.samples = 28; ad = rig.animation_data
for name, frames, z, tgt, dist in (("Heron_Flap", (0, 6, 12, 18), 1.1, (0, 0, 1.25), 9.5), ("Heron_Glide", (0, 24), 1.1, (0, 0, 1.25), 9.5), ("Heron_Stand", (0, 12), 0.0, (0, 0, 0.62), 6.5)):
    act = bpy.data.actions[name]; ad.action = act
    if getattr(act, "slots", None) and len(act.slots): ad.action_slot = act.slots[0]
    wings.hide_render = name == "Heron_Stand"; root.location = (0, 0, z)
    for f in frames: scn.frame_set(f); bpy.context.view_layer.update(); shot(os.path.join(out, "%s_%02d.png" % (name, f)), 40, tgt, dist, 0.18)
print("DONE")
