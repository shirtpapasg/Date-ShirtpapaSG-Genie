"""Render the game-ready Basil with sticker eyes and the real jaw: eye state x jaw angle, from several sides.
Usage: python3 -I game_look_face_jaw.py FACED.blend STICKER_DIR OUTDIR TAG"""
import bpy, sys, math, os, json, numpy as np
from mathutils import Vector, Matrix, Quaternion
from PIL import Image
src, sd, out, tag = sys.argv[-4:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = bpy.data.objects["Body"]; meta = json.loads(body["face_stickers"]); PW, PH = meta["PW"], meta["PH"]
img = bpy.data.images["BasilFace"]; EA = Image.open(os.path.join(sd, "Basil_eye_stickers.png")); MA = Image.open(os.path.join(sd, "Basil_mouth_stickers.png"))
def set_eyes(state):
    i = meta["eyes"].index(state); c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); c.alpha_composite(MA.crop((0, 0, PW, PH))); c.alpha_composite(EA.crop((PW * (i % 3), PH * (i // 3), PW * (i % 3 + 1), PH * (i // 3 + 1))))
    img.pixels.foreach_set((np.asarray(c).astype(np.float32)[::-1] / 255).ravel()); img.update()
cam = bpy.data.objects["CAM"]; sun = bpy.data.objects["SUN"]; scn.camera = cam; cam.data.lens = 85; sun.data.energy = 2.0; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.6
scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 760; scn.render.resolution_y = 700; scn.render.resolution_percentage = 100
jb = rig.pose.bones["Jaw"]; piv = rig.matrix_world @ jb.head; c = Vector((piv.x, piv.y - 0.1, piv.z + 0.13)); rest = jb.matrix.copy()
def jaw(deg):
    jb.matrix = rest; bpy.context.view_layer.update(); M = rig.matrix_world @ jb.matrix; R = Matrix.Translation(piv) @ Quaternion(Vector((1, 0, 0)), math.radians(deg)).to_matrix().to_4x4() @ Matrix.Translation(-piv); jb.matrix = rig.matrix_world.inverted() @ R @ M; bpy.context.view_layer.update()
def shot(name, ang, dist=3.3):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ Vector((0, -1, 0)); cam.location = c + d * dist; cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler(); sun.rotation_euler = (math.radians(55), 0, math.radians(ang + 30)); scn.render.filepath = os.path.join(out, f"{tag}_{name}.png"); bpy.ops.render.render(write_still=True)
for name, eyes, deg, ang in (("1_closed", "open", 0, 0), ("2_talk_small", "open", 10, 0), ("3_talk_wide", "open", 24, 0), ("4_laugh", "happy", 28, 0), ("5_sleepy", "half", 0, 0), ("6_surprised", "surprised", 16, 0), ("7_talk_threeq", "open", 20, 40), ("8_talk_side", "open", 20, 90)):
    set_eyes(eyes); jaw(deg); shot(name, ang)
