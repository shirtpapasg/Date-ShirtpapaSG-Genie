"""Sticker face for the monitor lizard. Its eyes sit on the sides of its head, so, as for the heron, each side of the
head has its own flat projection (turned 55 degrees outwards) using one half of the sticker picture (UV layer FaceUV,
picture node FaceSticker, mix node FaceStickerMix). Each side carries an eye, an eyebrow and the mouth line along the
jaw. Places on the model at size 1: eye centre x 0.118, y -0.90, z 0.475; eye drawn 1.5 times larger than life (0.105 x 0.099 m) with an amber iris, so feelings can be read.
Usage: python3 -I lizard_face.py IN.blend OUTDIR"""
import bpy, sys, os, math, json, numpy as np
from mathutils import Vector
from PIL import Image, ImageDraw
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("lizard_face.py")); src, OUT = sys.argv[i0 + 1:i0 + 3]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(OUT + "/faces", exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = bpy.data.objects["Lizard_Body"]; me = body.data; K = body.get("size", 1.0); TH = math.radians(55); PPM = 4000; BW, BH = 0.44, 0.27; PW, PH = int(2 * BW * PPM), int(BH * PPM); B0 = -0.14
uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV"); V = [v.co / K for v in me.vertices]; nf = 0
for l in uvn.data: l.uv = (-1.0, -1.0)
for s in (-1, 1):
    E = Vector((s * 0.118, -0.90, 0.475)); d = Vector((s * math.sin(TH), -math.cos(TH), float(os.environ.get("TILT", 0.40)))).normalized(); u = Vector((math.cos(TH), s * math.sin(TH), 0)); v_ = d.cross(u); v_ = v_ if v_.z > 0 else -v_      # the sticker's 'up' leans in over the top of the head, so the eyebrow has skin to land on
    for p in me.polygons:
        if p.normal.dot(d) < -0.10: continue          # also take the top of the head beside the eye: the eyebrow lands there
        ab = [((V[i] - E).dot(u), (V[i] - E).dot(v_)) for i in p.vertices]
        if all(s * V[i].x > 0.003 and V[i].y < -0.70 and abs(a) < BW / 2 and B0 < b < B0 + BH for i, (a, b) in zip(p.vertices, ab)):
            nf += 1
            for li, (a, b) in zip(p.loop_indices, ab): uvn.data[li].uv = ((0.25 if s < 0 else 0.75) + a / (2 * BW), (b - B0) / BH)
mt = me.materials[0]; nt = mt.node_tree; bsdf = next(nd for nd in nt.nodes if nd.type == 'BSDF_PRINCIPLED'); skin_out = bsdf.inputs["Base Color"].links[0].from_socket
face = bpy.data.images.new("LizardFace", PW, PH, alpha=True); face.alpha_mode = 'STRAIGHT'; uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = face; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.name = "FaceStickerMix"; nt.links.new(uvm.outputs["UV"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Alpha"], mix.inputs["Factor"]); nt.links.new(skin_out, mix.inputs["A"]); nt.links.new(tx.outputs["Color"], mix.inputs["B"]); nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
print("LIZARD: sticker picture %d x %d (two halves) over %d faces" % (PW, PH, nf))
Q = 3; INK = (10, 10, 10, 255); IRIS = (232, 150, 30, 255); WHITE = (255, 255, 255, 255); PALE = (238, 214, 120, 255)
def px(s, a, b): return (((0.25 if s < 0 else 0.75) * PW + a * PPM) * Q, (B0 + BH - b) * PPM * Q)
def layer(): return Image.new("RGBA", (PW * Q, PH * Q), (0, 0, 0, 0))
def done(im): return im.resize((PW, PH), Image.LANCZOS)
def ell(d, s, a, b, w, h, col): p0 = px(s, a - w / 2, b + h / 2); p1 = px(s, a + w / 2, b - h / 2); d.ellipse([p0[0], p0[1], p1[0], p1[1]], fill=col)
def stroke(d, s, pts, w, col=INK):
    q = [px(s, *p) for p in pts]; r = w * PPM * Q / 2; d.line(q, fill=col, width=int(2 * r), joint="curve")
    for x, y in (q[0], q[-1]): d.ellipse([x - r, y - r, x + r, y + r], fill=col)
def arc(a0, a1, bend, bmid, k=20): return [(a0 + (a1 - a0) * i / k, bend + (bmid - bend) * (1 - (2 * i / k - 1) ** 2)) for i in range(k + 1)]
def eye_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        fwd = -s
        if st in ("open", "forward", "back", "surprised", "sleepy_cold"):
            k = 1.15 if st == "surprised" else 1.0; off = fwd * {"forward": 0.010, "back": -0.008}.get(st, 0.003)
            ell(d, s, 0, 0, 0.070 * k, 0.066 * k, PALE); ell(d, s, 0, 0, 0.060 * k, 0.056 * k, IRIS); ell(d, s, off, 0, 0.034 * k, 0.046 * k, INK); ell(d, s, off - fwd * 0.008, 0.012, 0.012, 0.012, WHITE)
            if st == "sleepy_cold": p0 = px(s, -0.05, 0.05); p1 = px(s, 0.05, 0.002); d.rectangle([p0[0], p0[1], p1[0], p1[1]], fill=(0, 0, 0, 0)); stroke(d, s, [(-0.034, 0.002), (0.034, 0.002)], 0.010, PALE)      # heavy lid: cold and slow
        elif st == "half": ell(d, s, 0, 0, 0.070, 0.066, PALE); ell(d, s, 0, 0, 0.060, 0.056, IRIS); ell(d, s, fwd * 0.003, -0.004, 0.034, 0.040, INK); p0 = px(s, -0.05, 0.05); p1 = px(s, 0.05, 0.010); d.rectangle([p0[0], p0[1], p1[0], p1[1]], fill=(0, 0, 0, 0)); stroke(d, s, [(-0.034, 0.010), (0.034, 0.010)], 0.010, PALE)
        elif st == "closed": stroke(d, s, arc(-0.032, 0.032, 0.0, -0.014), 0.011, PALE)
        elif st == "happy": stroke(d, s, arc(-0.032, 0.032, -0.008, 0.016), 0.012, PALE)
    return done(im)
def brow_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        fa, ba = -s * 0.034, s * 0.034
        if st == "neutral": stroke(d, s, arc(fa, ba, 0.048, 0.054), 0.011, PALE)
        elif st == "raised": stroke(d, s, arc(fa, ba, 0.058, 0.068), 0.011, PALE)
        elif st == "sad": stroke(d, s, [(fa, 0.066), (ba, 0.046)], 0.011, PALE)
        elif st == "cross": stroke(d, s, [(fa, 0.040), (ba, 0.064)], 0.011, PALE)
    return done(im)
def mouth_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        f = -s; a0, a1 = f * 0.200, -f * 0.050          # from the snout tip back to under the eye
        if st == "smile": stroke(d, s, [(a0, -0.092), (a0 * 0.4, -0.088), (a1 * 0.2, -0.082), (a1, -0.060)], 0.010, PALE)
        elif st == "flat": stroke(d, s, [(a0, -0.090), (a1, -0.082)], 0.010, PALE)
        elif st == "sad": stroke(d, s, [(a0, -0.090), (a1 * 0.2, -0.084), (a1, -0.100)], 0.010, PALE)
        elif st == "open":
            pts = [px(s, a0, -0.088), px(s, a1, -0.066), px(s, a1 * 0.9, -0.118), px(s, a0, -0.100)]; d.polygon(pts, fill=(120, 40, 60, 255)); stroke(d, s, [(a0, -0.088), (a1, -0.066)], 0.008, PALE); stroke(d, s, [(a0, -0.100), (a1 * 0.9, -0.118)], 0.008, PALE)
    return done(im)
EYES = ["open", "half", "closed", "happy", "surprised", "sleepy_cold", "forward", "back"]; BROWS = ["neutral", "raised", "sad", "cross"]; MOUTHS = ["smile", "flat", "sad", "open"]
ES = float(os.environ.get("EYE_SCALE", 1.5))          # eyes and eyebrows drawn 1.5 times larger than a real monitor's, so feelings can be read
def enlarge(im):
    out_ = Image.new("RGBA", im.size, (0, 0, 0, 0))
    for s in (-1, 1):
        cx, cy = [v / Q for v in px(s, 0, 0)]; r = int(0.082 * PPM); box = (int(cx - r), int(cy - r), int(cx + r), int(cy + r)); c = im.crop(box).resize((int(2 * r * ES), int(2 * r * ES)), Image.LANCZOS); out_.alpha_composite(c, (int(cx - r * ES), int(cy - r * ES)))
    return out_
EL = {e: enlarge(eye_layer(e)) for e in EYES}; BL = {b: enlarge(brow_layer(b)) for b in BROWS}; ML = {m: mouth_layer(m) for m in MOUTHS}
for k_, d_ in (("eyes", EL), ("brow", BL), ("mouth", ML)):
    for n_, im in d_.items(): im.save(f"{OUT}/faces/Lizard_{k_}_{n_}.png")
PARTS = os.environ.get("PARTS", "eyes").split(",")          # the teacher: "the mouth is not drawn properly ... Just put the eyes will do": eye stickers only by default
def compose(e="open", m="smile", b_="neutral"):
    c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0))
    if "mouth" in PARTS: c.alpha_composite(ML[m])
    if "brows" in PARTS: c.alpha_composite(BL[b_])
    c.alpha_composite(EL[e]); return c
def put(im): face.pixels.foreach_set((np.asarray(im).astype(np.float32)[::-1] / 255).ravel()); face.update()
for e in ("open", "half", "closed"): compose(e).save(f"{OUT}/faces/Lizard_face_{e}.png")
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
rig.hide_render = True; cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 85
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(58), 0, math.radians(25)); sun.data.energy = 2.0; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.85
scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 560; scn.render.resolution_y = 400
def shot(ang, name, el=0.12):
    t = Vector((0, -0.98, 0.42)) * K; a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), el)) * 3.0 * K; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
put(Image.new("RGBA", (PW, PH), (0, 0, 0, 0))); shot(48, "blank.png")
for e in EYES: put(compose(e)); shot(48, f"eyes_{e}.png")
if "brows" in PARTS:
    for b_ in BROWS: put(compose("open", "smile", b_)); shot(48, f"brow_{b_}.png")
if "mouth" in PARTS:
    for m in MOUTHS: put(compose("open", m)); shot(48, f"mouth_{m}.png")
put(compose()); shot(0, "open_front.png", 0.25); shot(-48, "open_other_side.png"); shot(90, "open_side.png"); face.pack(); body["face_stickers"] = json.dumps({"eyes": EYES, "brows": BROWS, "mouths": MOUTHS, "PW": PW, "PH": PH})
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "Lizard_faced.blend"), compress=True); print("DONE")
