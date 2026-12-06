"""Stick the eye pictures from the teacher's 3 x 3 eye sheet onto a blank-face buddy. Nothing is modelled: each expression
is a flat picture laid on the skin by its own set of skin coordinates ("FaceUV"), so it follows the head and has no edge.
Placement is by measurement in face units (D = distance between the eye centres): the eye centres of the 'open' cell go
to u = -0.5 and +0.5 on the eye line, and every other cell uses the same scale and the same anchor.
Usage: python3 -I buddy_face_stick.py NAME BLANK.blend FACE.json SHEET.jpg OUTDIR [samples]"""
import bpy, sys, os, json, math, numpy as np
from mathutils import Vector, Matrix
from PIL import Image
from scipy import ndimage as ndi
a = [x for x in sys.argv if x != "-I" and not x.endswith("buddy_face_stick.py")]; SAMPLES = int(a[-1]) if a[-1].isdigit() else 48
NAME, src, jp, sheet, OUT = a[-6:-1] if a[-1].isdigit() else a[-5:]; os.makedirs(OUT, exist_ok=True)
STATES = ["open", "half", "closed", "happy", "surprised", "sad", "determined", "left", "right"]
UW, VH, PPD = 2.4, 1.6, 512                      # sticker size in D (across, down) and its sharpness in pixels per D
PW, PH = int(UW * PPD), int(VH * PPD)

# ---- cut the eyes out of every cell of the sheet
sh = np.asarray(Image.open(sheet).convert("RGB")).astype(np.float32) / 255; SH, SW, _ = sh.shape; cw, chh = SW / 3, SH / 3; M = 8
cells = [sh[int(r * chh) + M:int((r + 1) * chh) - M, int(c * cw) + M:int((c + 1) * cw) - M] for r in range(3) for c in range(3)]
def cut(cell):
    bg = np.median(np.concatenate([cell[:6].reshape(-1, 3), cell[-6:].reshape(-1, 3)]), axis=0); d = np.abs(cell - bg).max(2)
    al = np.clip((d - 0.07) / 0.09, 0, 1); solid = ndi.binary_fill_holes(al > 0.6); al = np.maximum(al, solid.astype(np.float32)); return al, bg
al0, bg0 = cut(cells[0]); lab, n = ndi.label(al0 > 0.6); sz = ndi.sum(np.ones_like(lab), lab, range(1, n + 1)); two = np.argsort(sz)[-2:] + 1
cs = sorted([ndi.center_of_mass(lab == t)[::-1] for t in two]); sep = cs[1][0] - cs[0][0]; ax, ay = (cs[0][0] + cs[1][0]) / 2, (cs[0][1] + cs[1][1]) / 2
ys, xs = np.where(lab == two[0]); print("SHEET open cell: eye centres", [(round(x), round(y)) for x, y in cs], "separation %.1f px = 1 D; one eye is %.2f D wide, %.2f D tall" % (sep, (xs.max() - xs.min()) / sep, (ys.max() - ys.min()) / sep))
EYE_U = float(os.environ.get("EYE_U", "0.5")); EYE_V = float(os.environ.get("EYE_V", "0.0"))      # where each eye centre goes, in D from the centre line and the eye line
EYE_SCALE = float(os.environ.get("EYE_SCALE", "1.0"))      # each eye is enlarged about its own centre, so the eyes stay where they are
stick = []
for cell in cells:
    al, bg = cut(cell); rgba = np.dstack([cell, al]); im = Image.fromarray((rgba * 255).astype(np.uint8), "RGBA"); sc = PPD / sep * EYE_SCALE
    canvas = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); cut_x = int(round(ax))
    for half, (ex, ey), sg in ((im.crop((0, 0, cut_x, im.height)), cs[0], -1), (im.crop((cut_x, 0, im.width, im.height)), (cs[1][0] - cut_x, cs[1][1]), 1)):
        hs = half.resize((max(1, int(half.width * sc)), max(1, int(half.height * sc))), Image.LANCZOS)
        layer = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); layer.paste(hs, (int(round(PW / 2 + sg * EYE_U * PPD - ex * sc)), int(round(PH / 2 + EYE_V * PPD - ey * sc)))); canvas.alpha_composite(layer)
    stick.append(canvas)
atlas = Image.new("RGBA", (PW * 3, PH * 3), (0, 0, 0, 0)); [atlas.paste(s, (PW * (i % 3), PH * (i // 3))) for i, s in enumerate(stick)]
atlas.save(os.path.join(OUT, NAME + "_face_stickers.png")); print("STICKERS", PW, "x", PH, "each; atlas saved")

# ---- the blank model: skin coordinates for the face, and a material that lays the sticker over the skin
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jp)); scn = bpy.context.scene
body = bpy.data.objects["Body"]; bw = body.matrix_world; me = body.data
N = Vector(J["nose_tip"]); xa = Vector(J["x_axis"]); fw = Vector(J["forward"]); D = J["D"]; ze = J["eye_line_z"]
uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV")
P = [bw @ v.co for v in me.vertices]; U = [(p - N).dot(xa) / D for p in P]; V = [-(p.z - ze) / D for p in P]; F = [(p - N).dot(fw) / D for p in P]
for poly in me.polygons:
    front = all(F[i] > -1.0 for i in poly.vertices)
    for li, vi in zip(poly.loop_indices, poly.vertices):
        uvn.data[li].uv = ((U[vi] + UW / 2) / UW, 1 - (V[vi] + VH / 2) / VH) if front else (-1.0, -1.0)
img = bpy.data.images.new(NAME + "Face", PW, PH, alpha=True); img.alpha_mode = 'STRAIGHT'
mat = me.materials[0]; nt = mat.node_tree; bsdf = next(n for n in nt.nodes if n.bl_idname == "ShaderNodeBsdfPrincipled"); skin = next(n for n in nt.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image)
uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = img; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.name = "FaceStickerMix"
nt.links.new(uvm.outputs["UV"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Alpha"], mix.inputs["Factor"]); nt.links.new(skin.outputs["Color"], mix.inputs["A"]); nt.links.new(tx.outputs["Color"], mix.inputs["B"]); nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
def set_face(i):
    arr = np.asarray(stick[i]).astype(np.float32)[::-1] / 255; img.pixels.foreach_set(arr.ravel()); img.update()
# ---- pictures
cam = bpy.data.objects["CAM"]; scn.camera = cam; cam.data.lens = 85; sun = bpy.data.objects["SUN"]; sun.data.energy = 1.9; sun.rotation_euler = (math.radians(55), 0, math.radians(35)); sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.45
scn.render.engine = 'CYCLES'; scn.cycles.samples = SAMPLES; scn.cycles.use_denoising = True; scn.render.resolution_x = 900; scn.render.resolution_y = 760; scn.view_settings.view_transform = 'Standard'
def shot(ang, name):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ fw; tgt = N - fw * 0.06 + Vector((0, 0, 0.07)); cam.location = tgt + d * 1.9 + Vector((0, 0, 0.02)); cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scn.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
for i, st in enumerate(STATES):
    set_face(i); shot(0, f"{NAME}_eyes_{st}.png")
set_face(0); shot(35, f"{NAME}_eyes_open_threeq.png"); shot(70, f"{NAME}_eyes_open_side.png")
# the whole model
zs = [(bw @ v.co).z for v in me.vertices]; zmid = (min(zs) + max(zs)) / 2; hgt = max(zs) - min(zs); cen = Vector((N.x, N.y, zmid)) - fw * 0.25
scn.render.resolution_x = 760; scn.render.resolution_y = 1000; cam.data.lens = 60
for ang, nm in ((0, "front"), (35, "threeq"), (90, "side")):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ fw; cam.location = cen + d * (hgt * 3.0) + Vector((0, 0, hgt * 0.1)); cam.rotation_euler = (cen - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scn.render.filepath = os.path.join(OUT, f"{NAME}_body_{nm}.png"); bpy.ops.render.render(write_still=True)
img.pack(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, NAME + "_face_stick.blend")); print("DONE")
