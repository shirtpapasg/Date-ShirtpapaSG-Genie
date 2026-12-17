"""Check clip of three GLITCH actions, 2 seconds each at 24 pictures per second: idle, point, "oops".
Faces are composed from the sticker layers in FACES_DIR (eyes, brow, mouth, screen) and swapped on the FaceSticker node.
Usage: python3 -I glitch_actions_clip.py IN_faced.blend FACES_DIR OUTDIR     env ONLY (frame list, for tests)"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector, Matrix
from PIL import Image
src, faces, out = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(out, exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear(); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices))
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; base = rig.location.copy()
def upd(): bpy.context.view_layer.update()
def aim(name, d):
    MW = rig.matrix_world; MWi = MW.inverted(); pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (MW.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    Rm = (MWi.to_3x3() @ q.to_matrix() @ MW.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M; upd()
def turn(name, fx=0, ry=0, tz=0):
    MW = rig.matrix_world; MWi = MW.inverted(); pb = rig.pose.bones[name]; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    Rm = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M; upd()
def reset():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd()
ARM = ("Arm", "ForeArm", "Hand")
def store(fn): reset(); fn(); d = {pb.name: pb.matrix_basis.copy() for pb in rig.pose.bones if any(pb.name.endswith(a) for a in ARM)}; reset(); return d
POINT = store(lambda: (aim("RightArm", (-0.55, -0.8, 0.05)), aim("RightForeArm", (-0.45, -1, 0.1)), aim("RightHand", (-0.4, -1, 0.1))))
UP = store(lambda: [(aim(n + "Arm", (s * 0.8, -0.2, 0.55)), aim(n + "ForeArm", (s * 0.45, -0.2, 1)), aim(n + "Hand", (s * 0.3, 0, 1))) for n, s in (("Left", 1), ("Right", -1))])
def blend(P, k):
    for n, M in P.items(): rig.pose.bones[n].matrix_basis = Matrix.Identity(4).lerp(M, k)
    upd()
lay = lambda kind, n: Image.open(os.path.join(faces, "Glitch_%s_%s.png" % (kind, n))).convert("RGBA")
tx = next(nd for m in body.data.materials if m and m.use_nodes for nd in m.node_tree.nodes if nd.name == "FaceSticker"); fimg = tx.image; cache = {}
def set_face(e="open", m="smile", b="neutral", screen=None):
    key = (e, m, b, screen)
    if key not in cache:
        if screen: c = lay("screen", screen)
        else: c = Image.new("RGBA", lay("eyes", "open").size, (0, 0, 0, 0)); c.alpha_composite(lay("brow", b)); c.alpha_composite(lay("mouth", m)); c.alpha_composite(lay("eyes", e))
        cache[key] = (np.asarray(c).astype(np.float32)[::-1] / 255).ravel()
    fimg.pixels.foreach_set(cache[key]); fimg.update()
def blink(f, at): return "half" if f in (at, at + 3) else "closed" if f in (at + 1, at + 2) else None
gm = bpy.data.materials.new("Ground"); gm.use_nodes = True; nt = gm.node_tree; ck = nt.nodes.new("ShaderNodeTexChecker"); ck.inputs["Scale"].default_value = 12; ck.inputs["Color1"].default_value = (0.74, 0.79, 0.72, 1); ck.inputs["Color2"].default_value = (0.68, 0.74, 0.67, 1); nt.links.new(ck.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"]); nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.9
bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 0, 0)); bpy.context.object.data.materials.append(gm)
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 50; t = Vector((0, 0, 0.9)); cam.location = (1.5, -5.0, 1.35); cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler()
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(52), 0, math.radians(30)); sun.data.energy = 2.4; sun.data.angle = math.radians(10)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 960; scn.render.resolution_y = 540
sm = lambda p: p * p * (3 - 2 * p); ramp = lambda f, a, b, hold_to, c: max(0.0, min(1.0, (f - a) / (b - a), (c - f) / (c - hold_to)))
R = 0.134; WS = {"Left": 1, "Right": -1}
def wheels(d):
    for s_, g in WS.items(): pb = rig.pose.bones[s_ + "Wheel"]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, g * d / R, 0)
def antenna(deg): pb = rig.pose.bones["head_end"]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (math.radians(deg), 0, 0)
only = [int(x) for x in os.environ["ONLY"].split(",")] if os.environ.get("ONLY") else range(144)
for f in only:
    reset(); rig.location = base.copy(); dy = 0.0; dz = 0.0
    if f < 48:                                     # idle: small rock forward and back on his wheels, arms swaying, one blink
        dy = 0.03 * math.sin(f / 48 * 2 * math.pi); antenna(5 * math.sin(f / 48 * 4 * math.pi + 0.6))
        for n, s_ in (("Left", 1), ("Right", -1)): turn(n + "Arm", fx=4 * math.sin(f / 48 * 2 * math.pi + (0 if s_ > 0 else 1.2)))
        set_face(blink(f, 22) or "open")
    elif f < 96:                                   # point: arm out to his right, looks that way, talks
        g = f - 48; k = sm(ramp(g, 2, 10, 38, 46)); blend(POINT, k); turn("RightForeArm", fx=3 * k * math.sin(g * 0.8)); antenna(3 * math.sin(g * 0.5))
        talking = 12 <= g < 36; set_face(blink(g, 40) or ("left" if 6 <= g < 38 else "open"), ("open_small" if (g // 3) % 2 == 0 else "smile") if talking else "smile", "raised" if 6 <= g < 38 else "neutral")
    else:                                          # "oops": jolts back with a small hop, arms up, then an alert screen, then worried
        g = f - 96; k = sm(ramp(g, 1, 6, 34, 44)); blend(UP, k); hop = max(0.0, math.sin(min(1.0, g / 10) * math.pi)); dz = 0.07 * hop; dy = 0.16 * sm(min(1.0, g / 8)) * (1 - sm(max(0.0, min(1.0, (g - 34) / 12)))); antenna(9 * math.exp(-g / 9) * math.sin(g * 1.3))
        if g < 14: set_face("surprised", "oh", "raised")
        elif g < 26: set_face(screen="alert")
        else: set_face(blink(g, 40) or "open", "sad", "sad")
    rig.location = base + Vector((0, dy, dz)); wheels(-dy); upd()
    scn.render.filepath = os.path.join(out, "f_%03d.png" % f); bpy.ops.render.render(write_still=True)
print("DONE")
