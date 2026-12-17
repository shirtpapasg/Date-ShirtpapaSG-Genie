"""Render a check sheet (8 frames, front quarter and side) and the frames of a check clip for Uncle Lim.
Usage: python3 -I lim_render.py IN.blend OUTDIR   (env SHEET=1 CLIP=1 STILL=frame, TARGET_Z, DIST)"""
import bpy, sys, math, os
from mathutils import Vector
src, W = sys.argv[-2:]; E_ = os.environ.get; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(W + "/cs", exist_ok=True); os.makedirs(W + "/fr", exist_ok=True)
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
    elif o.type == 'ARMATURE': o.hide_render = True
t = Vector((0, 0, float(E_("TARGET_Z", "0.75")))); D = float(E_("DIST", "6.2")); cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 55
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(50), 0, math.radians(-35)); sun.data.energy = 2.6; sun.data.angle = math.radians(8)
gme = bpy.data.meshes.new('Ground'); gme.from_pydata([(-15, -15, 0), (15, -15, 0), (15, 15, 0), (-15, 15, 0)], [], [(0, 1, 2, 3)]); g = bpy.data.objects.new('Ground', gme); scn.collection.objects.link(g); gm = bpy.data.materials.new("G"); gm.use_nodes = True; gm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.62, 0.64, 0.66, 1); gme.materials.append(gm)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.7
scn.render.engine = 'CYCLES'; scn.cycles.samples = 20; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'
def aim(ang, dist, up=0.12):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), up)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler()
BL = E_("BLINK"); faces = {}; fnode = None          # BLINK=folder/Name : swap the face sticker picture so he blinks once every BLINK_EVERY frames
if BL:
    faces = {k: bpy.data.images.load(BL + "_face_%s.png" % k) for k in ("open", "half", "closed")}
    for im in faces.values(): im.alpha_mode = 'STRAIGHT'
    fnode = next(n for m in bpy.data.materials if m.node_tree for n in m.node_tree.nodes if n.name == "FaceSticker"); EV = int(E_("BLINK_EVERY", "64")); AT = int(E_("BLINK_AT", "20"))
def blink(i):
    if fnode is None: return "open"
    k = (i - AT) % EV; st = "half" if k in (0, 3) else "closed" if k in (1, 2) else "open"; fnode.image = faces[st]; return st
f0, f1 = scn.frame_start, scn.frame_end
if E_("STILL"):
    scn.render.resolution_x = 900; scn.render.resolution_y = 900
    for nm, ang in (("q", 35), ("s", 90), ("f", 0), ("b", 180)):
        scn.frame_set(int(E_("STILL"))); aim(ang, D * 0.75); scn.render.filepath = W + "/still_%s.png" % nm; bpy.ops.render.render(write_still=True)
    raise SystemExit
if E_("SHEET", "1") == "1":
    scn.render.resolution_x = 560; scn.render.resolution_y = 620
    for k in range(8):
        f = f0 + round(k * (f1 - f0 + 1) / int(E_("TURNS", "2")) / 8)
        for nm, ang in (("q", 35), ("s", 90)):
            scn.frame_set(f); aim(ang, D * 0.8); scn.render.filepath = W + "/cs/%s_%d.png" % (nm, k); bpy.ops.render.render(write_still=True)
if E_("CLIP", "1") == "1":
    scn.render.resolution_x = 960; scn.render.resolution_y = 540; aim(55, D * 0.8, 0.15)
    for f in range(f0, f1 + 1):
        scn.frame_set(f); st = blink(f - f0); scn.render.filepath = W + "/fr/f%04d.png" % (f - f0); bpy.ops.render.render(write_still=True)
        if st != "open": print("BLINK frame", f - f0, st)
print("DONE", f0, f1)
