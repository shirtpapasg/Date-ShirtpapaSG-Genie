"""Add tabby stripes to a buddy's two-joint arms. The stripe colour is measured from the dark stripes painted on the
body; the bands wrap round the arm between the shoulder and the wrist (the paw stays plain), with slightly wavy edges.
Stored as a per-vertex value 'stripe' that the arm material mixes in, so the stripes bend with the arm.
Usage: python3 -I arm_stripes.py MODEL.blend OUT.jpg [COUNT]   (saved in place)"""
import bpy, sys, math
import numpy as np
from mathutils import Vector
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
path, out = a[:2]; COUNT = int(a[2]) if len(a) > 2 else 4
bpy.ops.wm.open_mainfile(filepath=path, use_scripts=False); S = bpy.context.scene; rig = bpy.data.objects["RIG"]; body = bpy.data.objects["Body"]
img = next(n.image for m in body.data.materials for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
px = np.array(img.pixels[:], dtype=np.float32).reshape(-1, img.channels)[:, :3]
orange = px[(px[:, 0] > 0.35) & (px[:, 0] > px[:, 1] * 1.6) & (px[:, 1] > px[:, 2] * 1.3)]      # body fur, not cream or pink
lum = orange.mean(1); dark = orange[lum < np.percentile(lum, 12)].mean(0); base = np.median(orange, 0)
print("STRIPE colour", dark.round(3), "fur", base.round(3))
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
ss = lambda t: (lambda u: u * u * (3 - 2 * u))(max(0.0, min(1.0, t)))
for s in (".L", ".R"):
    ob = bpy.data.objects["Arm" + s]; me = ob.data
    Sh = rig.matrix_world @ rig.pose.bones["arm" + s].head; Tip = rig.matrix_world @ rig.pose.bones["hand" + s].tail
    ax = (Tip - Sh).normalized(); L = (Tip - Sh).length; side = ax.cross(Vector((0, 0, 1))).normalized(); up = side.cross(ax)
    at = me.attributes.get("stripe") or me.attributes.new("stripe", 'FLOAT', 'POINT'); vals = []
    for v in me.vertices:
        r = (ob.matrix_world @ v.co) - Sh; u = r.dot(ax) / L; th = math.atan2(r.dot(up), r.dot(side))
        uu = u + 0.012 * math.sin(3 * th) + 0.006 * math.sin(7 * th + 1.3)        # wavy edges
        k = 0.0
        for i in range(COUNT):
            c = 0.14 + i * (0.56 / max(1, COUNT - 1)); hw = 0.030 * (1 - 0.15 * i)   # bands from upper arm to wrist, thinner lower down
            k = max(k, 1 - ss((abs(uu - c) - hw) / 0.012))
        k *= 0.35 + 0.65 * ss((math.cos(th - math.pi / 2) + 0.75) / 0.6)           # fades out on the underside, like a tabby's
        vals.append(k)
    at.data.foreach_set("value", vals)
    for mat in me.materials:
        nt = mat.node_tree; bsdf = next((n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not bsdf or nt.nodes.get("StripeMix"): continue
        link = bsdf.inputs["Base Color"].links[0] if bsdf.inputs["Base Color"].links else None
        mix = nt.nodes.new("ShaderNodeMix"); mix.name = "StripeMix"; mix.data_type = 'RGBA'
        an = nt.nodes.new("ShaderNodeAttribute"); an.attribute_name = "stripe"; an.attribute_type = 'GEOMETRY'
        nt.links.new(an.outputs["Fac"], mix.inputs["Factor"])
        if link: nt.links.new(link.from_socket, mix.inputs["A"])
        mix.inputs["B"].default_value = (*[lin(float(c)) for c in dark], 1)
        nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
bpy.ops.wm.save_mainfile()
from PIL import Image
for ob in bpy.data.objects:
    if ob.type == 'MESH' and ob.data.shape_keys:
        ob.data.shape_keys.animation_data_clear()
        for kb in ob.data.shape_keys.key_blocks: kb.value = 0
cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.35; S.cycles.samples = 16; S.render.resolution_x = 600; S.render.resolution_y = 720; R = math.radians
ims = []
for d in ({}, {"arm.L": (-95, 0, -20), "hand.L": (-45, 0, 0), "arm.R": (-30, 0, 45)}):
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
    for kk, v in d.items(): rig.pose.bones[kk].rotation_euler = tuple(R(x) for x in v)
    for ang in (0, 70):
        t = R(ang); cam.location = (0.08 + math.sin(t) * 5, -math.cos(t) * 5, 0.5); cam.rotation_euler = (R(90), 0, t)
        S.render.filepath = "/home/user/render_scratch/_st.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (2400, 720)); [sh.paste(im, (i * 600, 0)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
