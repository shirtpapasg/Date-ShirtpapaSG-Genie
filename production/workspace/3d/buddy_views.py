"""Individual view sheet of one buddy: front, three-quarter, side and back, on white.
Usage: python3 -I buddy_views.py MODEL.blend OUT.png CENTRE_X [samples]"""
import bpy, sys, math
from PIL import Image
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
path, out, cx = a[0], a[1], float(a[2]); spp = int(a[3]) if len(a) > 3 else 32
bpy.ops.wm.open_mainfile(filepath=path, use_scripts=False); S = bpy.context.scene
rig = bpy.data.objects.get("RIG")
if rig:
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
for ob in bpy.data.objects:
    if ob.type == 'MESH' and ob.data.shape_keys:
        ob.data.shape_keys.animation_data_clear()
        for kb in ob.data.shape_keys.key_blocks: kb.value = 0
bpy.context.view_layer.update()
top = max((o.matrix_world @ v.co).z for o in bpy.data.objects if o.type == 'MESH' for v in o.data.vertices)
cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.5 * top; S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True
S.render.resolution_x = 800; S.render.resolution_y = 900; S.render.film_transparent = True; ims = []
for ang in (0, 40, 90, 180):
    t = math.radians(ang); cam.location = (cx + math.sin(t) * 5, -math.cos(t) * 5, top * 0.5); cam.rotation_euler = (math.radians(90), 0, t)
    S.render.filepath = "/home/user/render_scratch/_bv.png"; bpy.ops.render.render(write_still=True)
    im = Image.open(S.render.filepath).convert("RGBA"); ims.append(Image.alpha_composite(Image.new("RGBA", im.size, "white"), im).convert("RGB"))
sh = Image.new("RGB", (3200, 900), "white"); [sh.paste(im, (i * 800, 0)) for i, im in enumerate(ims)]; sh.save(out)
