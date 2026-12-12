"""Line the hen and the goat up beside Pip. Usage: python3 -I farm_lineup.py DIR PIP.blend OUT.png"""
import bpy, sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tank"))
from shapekit import *
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("farm_lineup.py")); D, pipf, out = sys.argv[i0 + 1:i0 + 4]; scn = reset()
def load(path, loc, rz=0):
    with bpy.data.libraries.load(path) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]
    root = bpy.data.objects.new("Root", None); scn.collection.objects.link(root)
    for o in dt.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        scn.collection.objects.link(o)
        if o.type == 'ARMATURE': o.hide_render = True
        if o.parent is None: o.parent = root
    root.location = loc; root.rotation_euler = (0, 0, math.radians(rz))
load(os.path.join(D, "Hen_v1_eyes.blend"), (-1.5, -0.2, 0), -35); load(os.path.join(D, "Goat_v1_eyes.blend"), (0.1, 0.1, 0), -45); load(pipf, (2.0, 0.2, 0)); shot, objs = stage(res=(1400, 700)); shot(out, 6, (0.2, 0, 0.75), 9.5, 0.14); print("DONE")
