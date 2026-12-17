"""Line characters up in one picture to judge their sizes against each other.
Usage: python3 -I game_size_lineup.py OUT.png WIDTH_M  file.blend:x[:turn_degrees] ...   (x in metres along the line)"""
import bpy, sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tank"))
from shapekit import *
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("game_size_lineup.py")); out = sys.argv[i0 + 1]; W = float(sys.argv[i0 + 2]); scn = reset()
for spec in sys.argv[i0 + 3:]:
    p = spec.split(":"); path, x = p[0], float(p[1]); rz = float(p[2]) if len(p) > 2 else 0
    with bpy.data.libraries.load(path) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]
    root = bpy.data.objects.new("Line", None); scn.collection.objects.link(root)
    for o in dt.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        scn.collection.objects.link(o)
        if o.type == 'ARMATURE': o.hide_render = True
        if o.name == "Heron_Wings": o.hide_render = True
        if o.parent is None: o.parent = root
    root.location = (x, 0, 0); root.rotation_euler = (0, 0, math.radians(rz))
shot, objs = stage(res=(2200, 640)); shot(out, 0, (0, 0, 0.75), W * 1.95, 0.10); print("DONE")
