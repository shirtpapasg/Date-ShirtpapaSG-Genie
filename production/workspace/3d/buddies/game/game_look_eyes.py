"""Render a game-ready buddy with each eye sticker state (eyes only, no eyebrow or mouth stickers).
Usage: python3 -I game_look_eyes.py NAME FACED.blend STICKER_DIR OUTDIR"""
import bpy, sys, math, os, json, numpy as np
from mathutils import Vector, Matrix
from PIL import Image
name, src, sd, out = sys.argv[-4:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
body = bpy.data.objects["Body"]; meta = json.loads(body["face_stickers"]); PW, PH = meta["PW"], meta["PH"]; img = bpy.data.images[name + "Face"]; EA = Image.open(os.path.join(sd, name + "_eye_stickers.png"))
def set_eyes(state):
    c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0))
    if state: i = meta["eyes"].index(state); c.alpha_composite(EA.crop((PW * (i % 3), PH * (i // 3), PW * (i % 3 + 1), PH * (i // 3 + 1))))
    img.pixels.foreach_set((np.asarray(c).astype(np.float32)[::-1] / 255).ravel()); img.update()
cam = bpy.data.objects["CAM"]; sun = bpy.data.objects["SUN"]; scn.camera = cam; cam.data.lens = 85; sun.data.energy = 2.0; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.6
scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 760; scn.render.resolution_y = 700; scn.render.resolution_percentage = 100
zs = [(body.matrix_world @ v.co).z for v in body.data.vertices]; H = max(zs) - min(zs); c = Vector((0, 0, min(zs) + 0.74 * H))
def shot(tag, ang, dist=3.4):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ Vector((0, -1, 0)); cam.location = c + d * dist; cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler(); sun.rotation_euler = (math.radians(55), 0, math.radians(ang + 30)); scn.render.filepath = os.path.join(out, f"{name}E_{tag}.png"); bpy.ops.render.render(write_still=True)
for st in [None] + meta["eyes"]: set_eyes(st); shot(st or "none", 0)
set_eyes("open"); shot("open_threeq", 40); shot("open_side", 90)
