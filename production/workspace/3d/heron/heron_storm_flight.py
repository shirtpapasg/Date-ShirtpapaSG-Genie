"""Check clip for Adventure S1 EP4: the heron flying through the storm (4 seconds at 24 pictures per second).
One wing beat lasts 1 second (24 pictures): the inner wing leads, the outer wing follows a little later, and the body
rises as the wings push down. Rain streaks and dark clouds move past; one lightning flash; one blink.
Usage: python3 -I heron_storm_flight.py IN_faced.blend FACES_DIR OUTDIR      env ONLY (frame list)"""
import bpy, sys, os, math, random, numpy as np
from mathutils import Vector, Matrix
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("heron_storm_flight.py")); src, faces, out = sys.argv[i0 + 1:i0 + 4]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(out, exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = bpy.data.objects["Heron_Body"]; wings = bpy.data.objects["Heron_Wings"]; rig.hide_render = True; wings.hide_render = False; wings.hide_viewport = False
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
def upd(): bpy.context.view_layer.update()
def turn(name, fx=0, ry=0, tz=0):
    MW = rig.matrix_world; MWi = MW.inverted(); pb = rig.pose.bones[name]; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    R = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; upd()
tx = next(nd for m in body.data.materials if m and m.use_nodes for nd in m.node_tree.nodes if nd.name == "FaceSticker"); fimg = tx.image; cache = {}
def face(e, b):
    from PIL import Image
    if (e, b) not in cache: c = Image.open(os.path.join(faces, "Heron_brow_%s.png" % b)).convert("RGBA"); c.alpha_composite(Image.open(os.path.join(faces, "Heron_eyes_%s.png" % e)).convert("RGBA")); cache[(e, b)] = (np.asarray(c).astype(np.float32)[::-1] / 255).ravel()
    fimg.pixels.foreach_set(cache[(e, b)]); fimg.update()
def mat(name, rgb, rough=0.8, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough
    if emit: b.inputs["Emission Color"].default_value = (*rgb, 1); b.inputs["Emission Strength"].default_value = emit
    return m
random.seed(4); rm = mat("Rain", (0.75, 0.82, 0.9), 0.3, 0.6); RAIN = []; RD = Vector((0.0, 0.55, -1.0)).normalized()          # rain falls and streams backwards past the bird
for k in range(170):
    bpy.ops.mesh.primitive_cylinder_add(vertices=5, radius=0.006, depth=0.45, location=(0, 0, 0)); o = bpy.context.object; o.rotation_euler = RD.to_track_quat('Z', 'Y').to_euler(); o.data.materials.append(rm); RAIN.append((o, Vector((random.uniform(-5, 5), random.uniform(-6, 5), random.uniform(-3, 5))), random.uniform(0.8, 1.2)))
cm = mat("Cloud", (0.20, 0.23, 0.28), 1.0); CLOUDS = []
for k in range(8):                                   # each cloud is a heap of 7 round puffs, not one flat pebble
    puffs = []
    for j in range(7):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=10, radius=random.uniform(1.2, 2.2), location=(random.uniform(-3.2, 3.2), random.uniform(-1.5, 1.5), random.uniform(-0.5, 0.9))); o = bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(cm); puffs.append(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in puffs: o.select_set(True)
    bpy.context.view_layer.objects.active = puffs[0]; bpy.ops.object.join(); o = bpy.context.object; CLOUDS.append((o, Vector((random.uniform(-16, 16), random.uniform(12, 32), random.uniform(-7, 8)))))
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 45
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(40), 0, math.radians(-30)); sun.data.energy = 1.6; sun.data.angle = math.radians(20)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; BG = w.node_tree.nodes["Background"]; BG.inputs[0].default_value = (0.30, 0.35, 0.43, 1)
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 960; scn.render.resolution_y = 540
PITCH = 52; base = Vector((0, 0, 0))
only = [int(x) for x in os.environ["ONLY"].split(",")] if os.environ.get("ONLY") else range(96)
for f in only:
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    ph = 2 * math.pi * f / 24; up = 34 * math.sin(ph); up2 = 30 * math.sin(ph - 0.9); gust = math.sin(2 * math.pi * f / 96)
    rig.location = base + Vector((0.10 * gust, 0, -1.0 - 0.10 * math.sin(ph - 0.5))); rig.rotation_euler = (0, math.radians(7 * gust), 0); upd()      # the body rises as the wings push down; the gusts rock it
    turn("Hips", fx=PITCH); [turn("Neck%d" % i, fx=a) for i, a in ((1, 14), (2, -34), (3, -40), (4, 8), (5, 6))]; turn("Head", fx=-6 + 3 * math.sin(ph), tz=6 * gust)             # body level, neck folded back in a clear S with the head held forward: herons fly with the neck folded, unlike storks and cranes
    for n, s in (("Left", 1), ("Right", -1)):
        turn(n + "UpLeg", fx=34 + 2 * math.sin(ph)); turn(n + "Leg", fx=4); turn(n + "Foot", fx=62)                                                                                        # legs trailing behind
        turn(n + "Wing1", fx=-PITCH); turn(n + "Wing1", ry=-s * up); turn(n + "Wing2", ry=-s * (up2 - up) * 0.9 - s * 6)                                           # wings level, then the beat
    turn("Tail", fx=4 * math.sin(ph))
    bl = "half" if f in (40, 43) else "closed" if f in (41, 42) else "forward"; face(bl, "cross" if f < 60 else "raised")                                           # determined; startled by the lightning
    for o, p0, sp in RAIN: p = p0 + RD * (sp * 0.42 * f); o.location = (p.x, (p.y + 6) % 11 - 6, (p.z + 3) % 8 - 3)
    for o, p0 in CLOUDS: o.location = (p0.x, (p0.y - 12 + 0.11 * f) % 20 + 12, p0.z)
    flash = f in (60, 61, 63); BG.inputs[1].default_value = 1.7 if flash else 0.85; sun.data.energy = 2.8 if flash else 1.6
    t = Vector((0, -0.2, 0.2)); cam.location = (2.5, -4.7, 0.35); cam.rotation_euler = (t - Vector(cam.location)).to_track_quat('-Z', 'Y').to_euler()
    upd(); scn.render.filepath = os.path.join(out, "f_%03d.png" % f); bpy.ops.render.render(write_still=True)
print("DONE")
