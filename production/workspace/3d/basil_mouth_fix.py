"""Clean up Basil's mouth line. The band of 'MouthInside' faces along his mouth had ragged edges and was thick even
when closed. Every vertex of that band is put exactly on a smooth curve fitted through the mouth: a hair above it
for the upper lip, a hair below for the lower lip, so the closed mouth is one thin clean dark line. The JawOpen key
keeps its drop, so the mouth still opens the same way, now with smooth edges.
Usage: python3 -I basil_mouth_fix.py MODEL.blend OUT.jpg [HALF_GAP]   (saved in place)"""
import bpy, sys, math
import numpy as np
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
path, out = a[:2]; GAP = float(a[2]) if len(a) > 2 else 0.0011
bpy.ops.wm.open_mainfile(filepath=path, use_scripts=False); S = bpy.context.scene
o = bpy.data.objects.get("Mesh_0") or bpy.data.objects["Body"]; me = o.data; mw = o.matrix_world; inv = mw.inverted()
mi = next(i for i, m in enumerate(me.materials) if m and m.name.startswith("MouthInside"))
band = sorted({v for p in me.polygons if p.material_index == mi for v in p.vertices})
kb = me.shape_keys.key_blocks; basis, jaw = kb["Basis"], kb["JawOpen"]
W = np.array([(mw @ basis.data[i].co)[:] for i in band]); WJ = np.array([(mw @ jaw.data[i].co)[:] for i in band])
drop = W[:, 2] - WJ[:, 2]; lower = drop > 0.25 * drop.max()                      # lower-lip vertices are the ones the jaw key moves down
co = np.polyfit(W[:, 0], W[:, 2], 4); f = lambda x: np.polyval(co, x)             # the mouth line as a smooth curve
print(f"BAND verts {len(band)}, lower {int(lower.sum())}, line fit error {np.abs(W[:,2]-f(W[:,0])).mean():.4f}")
from mathutils import Vector
for k, i in enumerate(band):
    wb = Vector(W[k]); newz = f(wb.x) + (-GAP if lower[k] else GAP); d = Vector((0, 0, newz - wb.z))
    nb = wb + d; nj = Vector(WJ[k]) + d if lower[k] else nb.copy()                # upper lip does not move with the jaw
    basis.data[i].co = inv @ nb; jaw.data[i].co = inv @ nj; me.vertices[i].co = inv @ nb
m = me.materials[mi]; nt = m.node_tree
for n in nt.nodes:
    if n.type == 'EMISSION': n.inputs[0].default_value = (0.105, 0.012, 0.022, 1)   # deep maroon: reads as a mouth line when closed
me.update(); bpy.ops.wm.save_mainfile()
rig = bpy.data.objects.get("RIG")
if rig:
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
me.shape_keys.animation_data_clear()
from PIL import Image
cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 0.62; S.render.engine = 'CYCLES'; S.cycles.samples = 24; S.render.resolution_x = 700; S.render.resolution_y = 560; ims = []
for ang in (0, 40):
    for v in (0.0, 0.4, 1.0):
        jaw.value = v; t = math.radians(ang); cam.location = (0.096 + math.sin(t) * 5, -math.cos(t) * 5, 0.74); cam.rotation_euler = (math.radians(90), 0, t)
        S.render.filepath = "/home/user/render_scratch/_bm.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (2100, 1120)); [sh.paste(im, ((i % 3) * 700, (i // 3) * 560)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
