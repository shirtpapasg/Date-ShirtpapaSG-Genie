"""Sticker faces for the otters (pup and mother). The body is built faceless (nose and whiskers are solid); eyes,
eyebrows and mouth are flat pictures laid over the front of the head (UV layer FaceUV, picture node FaceSticker, mix
node FaceStickerMix), one picture per expression, as for the buddies, Uncle Lim and GLITCH.
Places and sizes are those of the approved pup face, in the pup's own metres: eyes 0.118 either side at height 0.835,
0.080 wide and 0.092 tall, highlight 0.011 radius up and to one side; "w" mouth from 0.745 down to 0.700, 0.075 either
side; eyebrows at 0.905. The mother's head is the same head moved up and enlarged, so the same drawing fits her
(her stretch and size are stored on the body by otter_pup_build.py); she also gets two eyelashes at each eye.
Usage: python3 -I otter_face.py IN.blend OUTDIR"""
import bpy, sys, os, math, json, numpy as np
from mathutils import Vector
from PIL import Image, ImageDraw
src, OUT = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(OUT + "/faces", exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = next(o for o in bpy.data.objects if o.name.endswith("_Body")); NAME = body.name[:-5]; me = body.data
ST = body.get("otter_stretch", 1.0); SZ = body.get("otter_size", 1.0); LASH = bool(body.get("otter_lashes", 0))
def pup(v): return (v.x / SZ, v.y / SZ, v.z / SZ - 0.40 * (ST - 1))          # a head point back in the pup's own metres
X0, X1, Z0, Z1 = -0.22, 0.22, 0.64, 1.00; UW, VH = X1 - X0, Z1 - Z0; PPM = 3000; PW, PH = int(UW * PPM), int(VH * PPM)
uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV"); V = [pup(v.co) for v in me.vertices]; nf = 0
for p in me.polygons:
    front = p.normal.y < -0.12 and all(X0 < V[i][0] < X1 and Z0 < V[i][2] < Z1 and V[i][1] < 0.0 for i in p.vertices); nf += front
    for li, vi in zip(p.loop_indices, p.vertices): uvn.data[li].uv = ((V[vi][0] - X0) / UW, (V[vi][2] - Z0) / VH) if front else (-1.0, -1.0)
mt = me.materials[0]; nt = mt.node_tree; bsdf = next(nd for nd in nt.nodes if nd.type == 'BSDF_PRINCIPLED'); skin_out = bsdf.inputs["Base Color"].links[0].from_socket
face = bpy.data.images.new(NAME + "Face", PW, PH, alpha=True); face.alpha_mode = 'STRAIGHT'; uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = face; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.name = "FaceStickerMix"; nt.links.new(uvm.outputs["UV"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Alpha"], mix.inputs["Factor"]); nt.links.new(skin_out, mix.inputs["A"]); nt.links.new(tx.outputs["Color"], mix.inputs["B"]); nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
print("%s: sticker area %d x %d pixels over %d front faces of the head (stretch %.2f, size %.2f, lashes %s)" % (NAME, PW, PH, nf, ST, SZ, LASH))
# ---- drawings, in the pup's metres (x to the pup's left is +, z up)
Q = 3; INK = (22, 16, 18, 255); BROW = (70, 42, 26, 255); WHITE = (255, 255, 255, 255); TONGUE = (222, 120, 120, 255)
EX, EZ, EW, EH = 0.118, 0.835, 0.080, 0.092; BZ = 0.905; MZ0, MZ1, MX = 0.745, 0.700, 0.075
def px(x, z): return ((x - X0) * PPM * Q, (Z1 - z) * PPM * Q)
def layer(): return Image.new("RGBA", (PW * Q, PH * Q), (0, 0, 0, 0))
def done(im): return im.resize((PW, PH), Image.LANCZOS)
def stroke(d, pts, w, col=INK):
    q = [px(*p) for p in pts]; r = w * PPM * Q / 2; d.line(q, fill=col, width=int(2 * r), joint="curve")
    for x, y in (q[0], q[-1]): d.ellipse([x - r, y - r, x + r, y + r], fill=col)
def arc(x0, x1, zend, zmid, k=24): return [(x0 + (x1 - x0) * i / k, zend + (zmid - zend) * (1 - (2 * i / k - 1) ** 2)) for i in range(k + 1)]
def ell(d, x, z, w, h, col): a = px(x - w / 2, z + h / 2); b = px(x + w / 2, z - h / 2); d.ellipse([a[0], a[1], b[0], b[1]], fill=col)
def lashes(d, s, z):
    if LASH:
        for dz, ox in ((0.020, 0.030), (0.000, 0.036)): stroke(d, [(s * (EX + EW * 0.42), z + dz), (s * (EX + EW * 0.42 + ox), z + dz + 0.016)], 0.007)
def eye_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        x = s * EX; look = {"left": -0.012, "right": 0.012}.get(st, 0)
        if st in ("open", "left", "right", "surprised"):
            k = 1.15 if st == "surprised" else 1.0; ell(d, x + look, EZ, EW * k, EH * k, INK); ell(d, x + look + 0.012 * k, EZ + 0.017 * k, 0.024 * k, 0.024 * k, WHITE); ell(d, x + look - 0.014 * k, EZ - 0.020 * k, 0.011, 0.011, (255, 255, 255, 190)); lashes(d, s, EZ + 0.022)
        elif st == "half":
            ell(d, x, EZ - 0.006, EW, EH * 0.80, INK); a = px(x - EW * 0.7, EZ + EH); b = px(x + EW * 0.7, EZ + 0.012); d.rectangle([a[0], a[1], b[0], b[1]], fill=(0, 0, 0, 0)); stroke(d, [(x - EW * 0.52, EZ + 0.012), (x + EW * 0.52, EZ + 0.012)], 0.011); ell(d, x + 0.012, EZ - 0.004, 0.018, 0.018, WHITE); lashes(d, s, EZ + 0.004)
        elif st == "closed": stroke(d, arc(x - EW * 0.5, x + EW * 0.5, EZ - 0.004, EZ - 0.022), 0.012); lashes(d, s, EZ - 0.012)
        elif st == "happy": stroke(d, arc(x - EW * 0.5, x + EW * 0.5, EZ - 0.014, EZ + 0.020), 0.013); lashes(d, s, EZ + 0.004)
        elif st == "teary":
            ell(d, x, EZ, EW, EH, INK); ell(d, x + 0.012, EZ + 0.017, 0.028, 0.028, WHITE); ell(d, x - 0.012, EZ - 0.018, 0.020, 0.020, WHITE); ell(d, x + 0.004, EZ - 0.030, 0.050, 0.016, (190, 225, 250, 230)); lashes(d, s, EZ + 0.022)
    return done(im)
def brow_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        a, b = s * (EX - 0.034), s * (EX + 0.034)        # a = inner end, b = outer end
        if st == "neutral": stroke(d, arc(a, b, BZ - 0.004, BZ + 0.006), 0.012, BROW)
        elif st == "raised": stroke(d, arc(a, b, BZ + 0.012, BZ + 0.026), 0.012, BROW)
        elif st == "sad": stroke(d, [(a, BZ + 0.018), (b, BZ - 0.008)], 0.012, BROW)
        elif st == "cross": stroke(d, [(a, BZ - 0.014), (b, BZ + 0.012)], 0.012, BROW)
    return done(im)
def mouth_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    if st in ("smile", "big_smile"):
        stroke(d, [(0, MZ0), (0, 0.718)], 0.010); up = 0.712 if st == "smile" else 0.722
        for s in (-1, 1): stroke(d, [(0, 0.718), (s * 0.02, 0.700), (s * 0.05, 0.698), (s * MX, up)], 0.011)
    elif st == "flat": stroke(d, [(0, MZ0), (0, 0.716)], 0.010); stroke(d, [(-0.045, 0.714), (0.045, 0.714)], 0.011)
    elif st == "sad":
        stroke(d, [(0, MZ0), (0, 0.722)], 0.010)
        for s in (-1, 1): stroke(d, [(0, 0.722), (s * 0.03, 0.716), (s * 0.06, 0.700)], 0.011)
    elif st in ("open_small", "open_wide", "oh"):
        stroke(d, [(0, MZ0), (0, 0.722)], 0.010); w, h = {"open_small": (0.060, 0.030), "open_wide": (0.090, 0.055), "oh": (0.040, 0.046)}[st]; ell(d, 0, 0.716 - h / 2, w, h, INK)
        if st != "oh": ell(d, 0, 0.716 - h * 0.72, w * 0.6, h * 0.42, TONGUE)
    return done(im)
EYES = ["open", "half", "closed", "happy", "surprised", "left", "right", "teary"]; BROWS = ["neutral", "raised", "sad", "cross"]; MOUTHS = ["smile", "big_smile", "flat", "open_small", "open_wide", "oh", "sad"]
EL = {e: eye_layer(e) for e in EYES}; BL = {b: brow_layer(b) for b in BROWS}; ML = {m: mouth_layer(m) for m in MOUTHS}
for k_, d_ in (("eyes", EL), ("brow", BL), ("mouth", ML)):
    for n_, im in d_.items(): im.save(f"{OUT}/faces/{NAME}_{k_}_{n_}.png")
def compose(e="open", m="smile", b_="neutral"): c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); c.alpha_composite(BL[b_]); c.alpha_composite(ML[m]); c.alpha_composite(EL[e]); return c
def put(im): face.pixels.foreach_set((np.asarray(im).astype(np.float32)[::-1] / 255).ravel()); face.update()
for e in ("open", "half", "closed"): compose(e).save(f"{OUT}/faces/{NAME}_face_{e}.png")
# ---- pictures
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
rig.hide_render = True; cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 85
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(58), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 520; scn.render.resolution_y = 470
hz = (0.80 + 0.40 * (ST - 1)) * SZ; HT = max(v.co.z for v in me.vertices)
def shot(ang, name, whole=False):
    t = Vector((0, 0, HT * 0.5)) if whole else Vector((0, -0.05 * SZ, hz)); dist = (4.6 * HT) if whole else 3.1 * SZ; a = math.radians(ang)
    cam.location = t + Vector((math.sin(a), -math.cos(a), 0.06)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
put(Image.new("RGBA", (PW, PH), (0, 0, 0, 0))); shot(0, "blank_front.png")
for e in EYES: put(compose(e)); shot(0, f"eyes_{e}.png")
for b_ in BROWS: put(compose("open", "smile", b_)); shot(0, f"brow_{b_}.png")
for m in MOUTHS: put(compose("open", m)); shot(0, f"mouth_{m}.png")
for nm, (e, m, b_) in {"joyful": ("happy", "open_wide", "raised"), "surprised": ("surprised", "oh", "raised"), "calling": ("open", "open_small", "sad"), "frightened": ("teary", "sad", "sad"), "cross": ("open", "flat", "cross")}.items(): put(compose(e, m, b_)); shot(0, f"combo_{nm}.png")
put(compose()); shot(32, "open_quarter.png"); scn.render.resolution_y = 620; shot(0, "whole_front.png", True); shot(32, "whole_quarter.png", True); face.pack()
body["face_stickers"] = json.dumps({"eyes": EYES, "mouths": MOUTHS, "brows": BROWS, "PW": PW, "PH": PH})
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, NAME + "_faced.blend"), compress=True); print("DONE")
