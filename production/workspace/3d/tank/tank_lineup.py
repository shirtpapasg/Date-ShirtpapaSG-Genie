"""Line the tank animals up beside Pip to show their sizes. Usage: python3 -I tank_lineup.py DIR_WITH_BLENDS PIP.blend OUT.png"""
import bpy, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shapekit import *
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("tank_lineup.py")); D, pipf, out = sys.argv[i0 + 1:i0 + 4]; scn = reset()
def load(path, loc, rz=0):
    with bpy.data.libraries.load(path) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]
    root = bpy.data.objects.new("Root", None); scn.collection.objects.link(root)
    for o in dt.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        scn.collection.objects.link(o)
        if o.type == 'ARMATURE': o.hide_render = True
        if o.parent is None: o.parent = root
    root.location = loc; root.rotation_euler = (0, 0, math.radians(rz))
for n, x, y in (("Frog", -2.3, -0.2), ("Fish", -1.25, 0.0), ("Mudskipper", -0.2, -0.1), ("Terrapin", 1.1, -0.1), ("SeaStar", 2.35, -0.3)): load(os.path.join(D, n + "_v1_eyes.blend"), (x, y, 0), -25)
load(pipf, (3.9, 0.4, 0)); shot, objs = stage(res=(1800, 620)); shot(out, 8, (0.8, 0, 0.55), 11.5, 0.22); print("DONE")
