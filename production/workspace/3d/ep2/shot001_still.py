"""Adventure S1 EP2, cold open, shot 1 (0:00): Basil sits in a flower pot with a PLANT - WATER DAILY sign on his chest
while a watering can sprinkles his head. Words on screen: IS BASIL A PLANT?  (the wrong sign carries a small orange ?
from its first frame, as the script's review note asks). Still for the teacher's approval of the look.
Usage: python3 -I ep2/shot001_still.py OUT.png [samples]"""
import bpy, sys, os, math, random
from mathutils import Vector
from PIL import Image, ImageDraw, ImageFont
a = [x for x in sys.argv if x.endswith('.png')]; out = a[0]; spp = int(sys.argv[-1]) if sys.argv[-1].isdigit() else 48
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, 'sets/out/adv_set_garden.blend')); S = bpy.context.scene
marks = {o.name: tuple(round(v, 2) for v in o.matrix_world.translation) for o in S.objects if o.name.startswith(('BUDDY', 'GLITCH'))}
print("ODD", [(o.name, o.type) for o in S.objects if o.type not in ("MESH", "CAMERA", "LIGHT", "EMPTY") or any(k in o.name.lower() for k in ("line", "ray", "guide", "dash", "wire", "path"))][:20])
for o in S.objects:
    if o.name.startswith(('BUDDY', 'GLITCH')) or o.type in ('CURVE', 'EMPTY') and 'GUIDE' in o.name.upper(): o.hide_render = True
P = Vector(marks.get('BUDDY_BASIL', (0.6, 0, 0))); P.z = 0
def mat(name, rgb, rough=0.8):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; return m
terr, soil, tin, water = mat("terracotta", (0.55, 0.20, 0.09)), mat("soil", (0.10, 0.06, 0.035), 1.0), mat("tin", (0.20, 0.42, 0.62), 0.45), mat("water", (0.55, 0.80, 1.0), 0.1)
# flower pot: tapered tub with a rim, filled with soil
bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=0.20, radius2=0.27, depth=0.30, location=P + Vector((0, 0, 0.15))); pot = bpy.context.object; pot.data.materials.append(terr)
bpy.ops.mesh.primitive_torus_add(major_radius=0.275, minor_radius=0.028, location=P + Vector((0, 0, 0.30))); rim = bpy.context.object; rim.data.materials.append(terr)
bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.255, depth=0.02, location=P + Vector((0, 0, 0.285))); so = bpy.context.object; so.data.materials.append(soil)
for o in (pot, rim): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.shade_smooth()
# Basil, sitting in the pot (hips sunk into the soil)
with bpy.data.libraries.load(os.path.join(HERE, 'buddies/final/Basil.blend')) as (src, dst): dst.objects = [n for n in src.objects if n not in ('CAM', 'SUN')]
objs = [o for o in dst.objects if o]
for o in objs:
    S.collection.objects.link(o)
    if o.type == 'MESH' and o.data.shape_keys:
        o.data.shape_keys.animation_data_clear()
        for k in o.data.shape_keys.key_blocks: k.value = 0
root = next(o for o in objs if o.name.startswith('ROOT')); rig = next(o for o in objs if o.type == 'ARMATURE')
h = bpy.data.objects.new("BASIL_HOLD", None); S.collection.objects.link(h); root.parent = h; SC = 0.62
h.scale = (SC,) * 3; h.location = P + Vector((-0.096 * SC, 0.05, 0.285 - 0.20 * SC))
for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'
R = math.radians
for b, e in {'head': (-6, 0, 5), 'arm.L': (-25, 0, 18), 'arm.R': (-25, 0, -18), 'tail1': (0, 0, 20), 'tail2': (0, 0, 25)}.items(): rig.pose.bones[b].rotation_euler = tuple(R(v) for v in e)
kb = next((o.data.shape_keys.key_blocks for o in objs if o.type == 'MESH' and o.data.shape_keys and 'JawOpen' in o.data.shape_keys.key_blocks), None)
if kb: kb['JawOpen'].value = 0.35
# the sign on his chest: PLANT - WATER DAILY, with a small orange ? in the corner
W, Hh = 900, 520; im = Image.new("RGB", (W, Hh), (252, 250, 240)); d = ImageDraw.Draw(im)
F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
d.rectangle([10, 10, W - 11, Hh - 11], outline=(40, 90, 40), width=14)
f1 = ImageFont.truetype(F, 190); f2 = ImageFont.truetype(F, 92)
for txt, f, y, col in (("PLANT", f1, 60, (30, 110, 40)), ("WATER DAILY", f2, 330, (30, 30, 30))):
    w = d.textlength(txt, font=f); d.text(((W - w) / 2, y), txt, font=f, fill=col)
d.ellipse([W - 190, 20, W - 30, 180], fill=(255, 140, 0)); fq = ImageFont.truetype(F, 130); d.text((W - 110 - d.textlength("?", font=fq) / 2, 28), "?", font=fq, fill="white")
sp = "/home/user/render_scratch/ep2_sign.png"; os.makedirs(os.path.dirname(sp), exist_ok=True); im.save(sp)
sm = bpy.data.materials.new("sign"); sm.use_nodes = True; nt = sm.node_tree; tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(sp); tex.image.pack()
bs = nt.nodes["Principled BSDF"]; nt.links.new(tex.outputs["Color"], bs.inputs["Base Color"]); bs.inputs["Roughness"].default_value = 0.9
bpy.context.view_layer.update()
chest = h.matrix_world @ Vector((0.096, -0.30, 0.44))
bpy.ops.mesh.primitive_plane_add(size=1, location=chest); sg = bpy.context.object; sg.scale = (0.26, 0.15, 1); sg.rotation_euler = (R(84), 0, 0); sg.data.materials.append(sm)
# watering can above his head, tilted, with a spout and falling drops
C = P + Vector((0.40, 0.02, 0.86))
bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=0.11, depth=0.20, location=C); can = bpy.context.object; can.data.materials.append(tin)
bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.035, radius2=0.02, depth=0.30, location=C + Vector((-0.20, 0, 0.02))); spout = bpy.context.object; spout.rotation_euler = (0, R(-68), 0); spout.data.materials.append(tin)
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.055, depth=0.02, location=C + Vector((-0.345, 0, -0.035))); rose = bpy.context.object; rose.rotation_euler = (0, R(-68), 0); rose.data.materials.append(tin)
bpy.ops.mesh.primitive_torus_add(major_radius=0.085, minor_radius=0.013, location=C + Vector((0.13, 0, 0.02))); hd = bpy.context.object; hd.rotation_euler = (R(90), 0, 0); hd.data.materials.append(tin)
grp = bpy.data.objects.new("CAN", None); S.collection.objects.link(grp); grp.location = C
bpy.context.view_layer.update()
for o in (can, spout, rose, hd): mw = o.matrix_world.copy(); o.parent = grp; o.matrix_world = mw
grp.rotation_euler = (0, R(-22), 0)
random.seed(4); head_top = h.matrix_world @ Vector((0.096, -0.05, 1.0)); src_p = C + Vector((-0.36, 0, -0.06))
for i in range(46):
    t = random.random(); p = src_p.lerp(head_top + Vector((random.uniform(-0.12, 0.12), random.uniform(-0.10, 0.10), 0.02)), t); p.z -= 0.10 * t * (1 - t) * -1
    bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=6, radius=random.uniform(0.008, 0.014), location=p); dr = bpy.context.object; dr.scale = (1, 1, 1.9); dr.data.materials.append(water)
cam = bpy.data.objects.new("CAM_EP2_001", bpy.data.cameras.new("CAM_EP2_001")); S.collection.objects.link(cam); S.camera = cam; cam.data.lens = 42
# close enough that Basil's head is about 30% of the frame height (the teacher's reference)
cam.location = P + Vector((0.30, -1.45, 0.78)); cam.rotation_euler = ((P + Vector((0.10, 0, 0.60))) - cam.location).to_track_quat('-Z', 'Y').to_euler()
S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.render.resolution_x = 1920; S.render.resolution_y = 1080; S.render.resolution_percentage = 100; S.render.film_transparent = False
tmp = "/home/user/render_scratch/ep2_001_raw.png"; S.render.filepath = tmp; bpy.ops.render.render(write_still=True)
# words on screen: high contrast, bottom of the frame, clear of Basil's face
im = Image.open(tmp).convert("RGB"); d = ImageDraw.Draw(im); f = ImageFont.truetype(F, 112); txt = "IS BASIL A PLANT?"; w = d.textlength(txt, font=f); x, y = (1920 - w) / 2, 915
d.rounded_rectangle([x - 44, y - 18, x + w + 44, y + 138], radius=30, fill=(20, 24, 40))
d.text((x, y), txt, font=f, fill=(255, 214, 10)); im.save(out)
