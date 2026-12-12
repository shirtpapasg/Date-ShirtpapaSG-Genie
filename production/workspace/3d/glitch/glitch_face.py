"""Give GLITCH a changing screen face. His 3D screen is blank; a flat sticker picture is laid over the screen (UV layer
FaceUV, picture node FaceSticker, mix node FaceStickerMix) and every expression is one picture, as for the buddies and
Uncle Lim. Sizes and places come from the teacher's painting (Glitch_painting_face_measurements.json, in fractions of
the screen's width W and height H): eyes 0.2465 W either side of the middle at 0.395 H from the top, 0.172 W wide and
0.16 W tall with a lid line under them; eyebrows at 0.20 H, 0.145 W wide; smile at 0.642 H, 0.267 W wide; ink (43, 61, 84).
The screen glass box on the model comes from glitch_screen_scan.py (Glitch_screen_box.json).
Usage: python3 -I glitch_face.py IN.blend OUTDIR"""
import bpy, sys, os, math, json, numpy as np
from mathutils import Vector
from PIL import Image, ImageDraw
src, OUT = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(OUT + "/faces", exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = body.data
MW = body.matrix_world; V = [MW @ v.co for v in me.vertices]
mt = next(m for m in me.materials if m and m.use_nodes and any(nd.type == 'TEX_IMAGE' and nd.image and nd.image.size[0] > 256 for nd in m.node_tree.nodes)); nt = mt.node_tree
ti = next(nd.image for nd in nt.nodes if nd.type == 'TEX_IMAGE' and nd.image.size[0] > 256); TW, TH = ti.size; TX = np.array(ti.pixels[:], dtype=np.float32).reshape(TH, TW, -1); uv0 = me.uv_layers[0].data
# ---- 1. the screen glass box, measured by glitch_screen_scan.py (the light region enclosed by the dark screen frame)
B = json.load(open(os.environ.get("SCREEN_BOX", os.path.join(os.path.dirname(os.path.abspath(sys.argv[sys.argv.index("-I") + 1] if "-I" in sys.argv else __file__)), "Glitch_screen_box.json"))))
X0, X1, Z0, Z1 = B["x0"], B["x1"], B["z0"], B["z1"]; XC = (X0 + X1) / 2; ZC = (Z0 + Z1) / 2; UW = X1 - X0; VH = Z1 - Z0
print("SCREEN glass on the model: x %.3f to %.3f, z %.3f to %.3f; width %.0f mm, height %.0f mm, ratio %.3f" % (X0, X1, Z0, Z1, UW * 1000, VH * 1000, UW / VH))
XC = 0.0 if abs(XC) < 0.02 else XC
# ---- 2. the sticker layer
PW = 1440; PH = int(round(PW * VH / UW)); uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV")
for p in me.polygons:
    front = p.normal.y < -0.2 and all(X0 - 0.02 < V[i].x < X1 + 0.02 and Z0 - 0.02 < V[i].z < Z1 + 0.02 and V[i].y < 0 for i in p.vertices)
    for li, vi in zip(p.loop_indices, p.vertices): uvn.data[li].uv = ((V[vi].x - XC) / UW + 0.5, (V[vi].z - ZC) / VH + 0.5) if front else (-1.0, -1.0)
bsdf = next(nd for nd in nt.nodes if nd.type == 'BSDF_PRINCIPLED'); skin_out = bsdf.inputs["Base Color"].links[0].from_socket
face = bpy.data.images.new("GlitchFace", PW, PH, alpha=True); face.alpha_mode = 'STRAIGHT'; uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = face; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.name = "FaceStickerMix"; nt.links.new(uvm.outputs["UV"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Alpha"], mix.inputs["Factor"]); nt.links.new(skin_out, mix.inputs["A"]); nt.links.new(tx.outputs["Color"], mix.inputs["B"]); nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
# ---- 3. the drawings (u, v in fractions of the screen from its top left; lengths in fractions of the screen width W)
Q = 3; W_ = PW * Q; H_ = PH * Q; INK = (43, 61, 84, 255); LOW = (78, 104, 116, 255); WHITE = (245, 252, 252, 255)
EU, EV, EW, EH = 0.2465, 0.395, 0.172, 0.160; BV, BW = 0.20, 0.145; MV, MW_ = 0.642, 0.267; LW = 0.022
def px(u, v): return (u * W_, v * H_)
def layer(): return Image.new("RGBA", (W_, H_), (0, 0, 0, 0))
def done(im): return im.resize((PW, PH), Image.LANCZOS)
def stroke(d, pts_, w, col=INK):
    q = [px(*p) for p in pts_]; r = w * W_ / 2; d.line(q, fill=col, width=int(2 * r), joint="curve")
    for x, y in (q[0], q[-1]): d.ellipse([x - r, y - r, x + r, y + r], fill=col)
def arc(u0, u1, vend, vmid, k=28): return [(u0 + (u1 - u0) * i / k, vend + (vmid - vend) * (1 - (2 * i / k - 1) ** 2)) for i in range(k + 1)]
def ell(d, u, v, w, h, col): x, y = px(u, v); d.ellipse([x - w * W_ / 2, y - h * W_ / 2, x + w * W_ / 2, y + h * W_ / 2], fill=col)
VW = W_ / H_                      # one W-length, as a fraction of the height
def eye_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        u = 0.5 + s * EU; look = {"left": -0.022, "right": 0.022}.get(st, 0)
        if st in ("open", "left", "right", "surprised"):
            k = 1.18 if st == "surprised" else 1.0; ell(d, u + look, EV, EW * k * 0.93, EH * k, INK)
            ell(d, u + look - 0.004, EV + 0.045 * VW * k, EW * 0.55 * k, EH * 0.36 * k, LOW)            # the lighter lower glint in the painting
            ell(d, u + look + 0.026 * k, EV - 0.040 * VW * k, 0.052 * k, 0.052 * k, WHITE)               # white highlight, upper right
            if st != "surprised": stroke(d, arc(u - EW * 0.56, u + EW * 0.56, EV + 0.092 * VW, EV + 0.100 * VW), LW * 0.8)   # lid line under the eye
        elif st == "half":
            ell(d, u, EV + 0.02 * VW, EW * 0.93, EH * 0.62, INK); ell(d, u + 0.026, EV + 0.0 * VW, 0.040, 0.040, WHITE)
            d.rectangle([px(u - EW * 0.6, 0)[0], px(0, EV - 0.2 * VW)[1], px(u + EW * 0.6, 0)[0], px(0, EV - 0.012 * VW)[1]], fill=(0, 0, 0, 0))   # the lid cuts the top
            stroke(d, [(u - EW * 0.54, EV - 0.012 * VW), (u + EW * 0.54, EV - 0.012 * VW)], LW); stroke(d, arc(u - EW * 0.56, u + EW * 0.56, EV + 0.092 * VW, EV + 0.100 * VW), LW * 0.8)
        elif st == "closed": stroke(d, arc(u - EW * 0.54, u + EW * 0.54, EV + 0.03 * VW, EV + 0.075 * VW), LW * 1.15)
        elif st == "happy": stroke(d, arc(u - EW * 0.54, u + EW * 0.54, EV + 0.05 * VW, EV - 0.05 * VW), LW * 1.25)
    return done(im)
def brow_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        u = 0.5 + s * EU; a, b = u - s * BW / 2, u + s * BW / 2        # a = inner end, b = outer end
        if st == "neutral": stroke(d, arc(a, b, BV + 0.012 * VW, BV - 0.022 * VW), LW)
        elif st == "raised": stroke(d, arc(a, b, BV - 0.035 * VW, BV - 0.080 * VW), LW)
        elif st == "sad": stroke(d, [(a, BV - 0.035 * VW), (b, BV + 0.025 * VW)], LW)
        elif st == "cross": stroke(d, [(a, BV + 0.040 * VW), (b, BV - 0.025 * VW)], LW)
    return done(im)
def mouth_layer(st):
    im = layer(); d = ImageDraw.Draw(im); a, b = 0.5 - MW_ / 2, 0.5 + MW_ / 2
    if st == "smile": stroke(d, arc(a, b, MV - 0.030 * VW, MV + 0.045 * VW), LW * 1.15)
    elif st == "flat": stroke(d, [(a + 0.03, MV), (b - 0.03, MV)], LW * 1.15)
    elif st == "sad": stroke(d, arc(a + 0.02, b - 0.02, MV + 0.035 * VW, MV - 0.030 * VW), LW * 1.15)
    elif st in ("open_small", "open_wide", "oh"):
        w, h = {"open_small": (0.13, 0.07), "open_wide": (0.22, 0.14), "oh": (0.09, 0.11)}[st]; ell(d, 0.5, MV + 0.01 * VW, w, h, INK)
        if st != "oh": ell(d, 0.5, MV + (0.01 + h * 0.22) * VW, w * 0.6, h * 0.42, (214, 122, 122, 255))
    return done(im)
def symbol_layer(ch):              # his "?" and "!" screens, as in the script's "?" screen
    from PIL import ImageFont
    im = layer(); d = ImageDraw.Draw(im); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', int(H_ * 0.62)); d.text((W_ / 2, H_ * 0.5), ch, font=f, fill=INK, anchor="mm"); return done(im)
EYES = ["open", "half", "closed", "happy", "surprised", "left", "right"]; BROWS = ["neutral", "raised", "sad", "cross"]; MOUTHS = ["smile", "flat", "open_small", "open_wide", "oh", "sad"]
EL = {e: eye_layer(e) for e in EYES}; BL = {b: brow_layer(b) for b in BROWS}; ML = {m: mouth_layer(m) for m in MOUTHS}; SYM = {"question": symbol_layer("?"), "alert": symbol_layer("!")}
for k_, d_ in (("eyes", EL), ("brow", BL), ("mouth", ML), ("screen", SYM)):
    for n_, im in d_.items(): im.save(f"{OUT}/faces/Glitch_{k_}_{n_}.png")
def compose(e="open", m="smile", b_="neutral"): c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); c.alpha_composite(BL[b_]); c.alpha_composite(ML[m]); c.alpha_composite(EL[e]); return c
def put(im): face.pixels.foreach_set((np.asarray(im).astype(np.float32)[::-1] / 255).ravel()); face.update()
for e in ("open", "half", "closed"): compose(e).save(f"{OUT}/faces/Glitch_face_{e}.png")
# ---- 4. pictures
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; rig.animation_data_clear(); cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.type = 'ORTHO'
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(58), 0, math.radians(25)); sun.data.energy = 2.0; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 560; scn.render.resolution_y = 500
def shot(ang, name, whole=False):
    t = Vector((0, 0, 0.85)) if whole else Vector((XC, 0, ZC)); cam.data.ortho_scale = 2.0 if whole else UW * 1.45; a = math.radians(ang)
    cam.location = t + Vector((math.sin(a), -math.cos(a), 0.0)) * 6; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
put(Image.new("RGBA", (PW, PH), (0, 0, 0, 0))); shot(0, "blank_front.png")
for e in EYES: put(compose(e)); shot(0, f"eyes_{e}.png")
for m in MOUTHS: put(compose("open", m)); shot(0, f"mouth_{m}.png")
for b_ in BROWS: put(compose("open", "smile", b_)); shot(0, f"brow_{b_}.png")
for nm, (e, m, b_) in {"laughing": ("happy", "open_wide", "raised"), "surprised": ("surprised", "oh", "raised"), "talking": ("open", "open_small", "neutral"), "worried": ("open", "sad", "sad"), "cross": ("open", "flat", "cross")}.items(): put(compose(e, m, b_)); shot(0, f"combo_{nm}.png")
for n_, im in SYM.items(): put(im); shot(0, f"screen_{n_}.png")
put(compose()); shot(30, "open_quarter.png"); shot(0, "whole_front.png", True); shot(30, "whole_quarter.png", True); face.pack()
body["face_stickers"] = json.dumps({"eyes": EYES, "mouths": MOUTHS, "brows": BROWS, "screens": list(SYM), "PW": PW, "PH": PH, "screen_mm": [UW * 1000, VH * 1000]})
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "Glitch_faced.blend"), compress=True); print("DONE")
