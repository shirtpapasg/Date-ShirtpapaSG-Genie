"""Sticker face for the heron. A heron's eyes sit on the sides of its head, so one flat sticker from the front would
smear. Each side of the head gets its own flat projection, turned 40 degrees outwards, and each uses one half of the
sticker picture (UV layer FaceUV, picture node FaceSticker, mix node FaceStickerMix). One picture per expression.
A heron has no mouth to draw: feelings come from the eyes, the eyebrows and the beak (Jaw bone).
Eye centre on each side: x 0.108, y -0.39, z 1.735 (the place of the approved solid eyes); iris 0.092 x 0.104 m, yellow;
pupil 0.062 x 0.076 m. Usage: python3 -I heron_face.py IN.blend OUTDIR"""
import bpy, sys, os, math, json, numpy as np
from mathutils import Vector, Matrix
from PIL import Image, ImageDraw
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("heron_face.py")); src, OUT = sys.argv[i0 + 1:i0 + 3]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(OUT + "/faces", exist_ok=True)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = bpy.data.objects["Heron_Body"]; me = body.data; TH = math.radians(40); PPM = 6000; BW, BH = 0.16, 0.20; PW, PH = int(2 * BW * PPM), int(BH * PPM)
uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV"); V = [v.co.copy() for v in me.vertices]; nf = 0
for l in uvn.data: l.uv = (-1.0, -1.0)
for s in (-1, 1):
    E = Vector((s * 0.108, -0.39, 1.735)); d = Vector((s * math.sin(TH), -math.cos(TH), 0)); u = Vector((math.cos(TH), s * math.sin(TH), 0))
    for p in me.polygons:
        if p.normal.dot(d) < 0.25: continue
        ab = [((V[i] - E).dot(u), V[i].z - E.z) for i in p.vertices]
        if all(s * V[i].x > 0.004 and V[i].y < -0.20 and abs(a) < BW / 2 and -0.08 < b < 0.12 for i, (a, b) in zip(p.vertices, ab)):
            nf += 1
            for li, (a, b) in zip(p.loop_indices, ab): uvn.data[li].uv = ((0.25 if s < 0 else 0.75) + a / (2 * BW), (b + 0.08) / BH)
mt = me.materials[0]; nt = mt.node_tree; bsdf = next(nd for nd in nt.nodes if nd.type == 'BSDF_PRINCIPLED'); skin_out = bsdf.inputs["Base Color"].links[0].from_socket
face = bpy.data.images.new("HeronFace", PW, PH, alpha=True); face.alpha_mode = 'STRAIGHT'; uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = face; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.name = "FaceStickerMix"; nt.links.new(uvm.outputs["UV"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Alpha"], mix.inputs["Factor"]); nt.links.new(skin_out, mix.inputs["A"]); nt.links.new(tx.outputs["Color"], mix.inputs["B"]); nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
print("HERON: sticker picture %d x %d (two halves, one per side of the head) over %d faces" % (PW, PH, nf))
Q = 3; INK = (16, 14, 20, 255); IRIS = (250, 205, 50, 255); WHITE = (255, 255, 255, 255); LID = (238, 238, 234, 255)
def px(s, a, b): return (((0.25 if s < 0 else 0.75) * PW + a * PPM) * Q, (0.12 - b) * PPM * Q)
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
        fwd = -s          # towards the beak, in sticker coordinates
        if st in ("open", "forward", "back", "surprised", "frightened"):
            k = 1.12 if st in ("surprised", "frightened") else 1.0; pk = 0.62 if st == "frightened" else 0.85 if st == "surprised" else 1.0; off = fwd * {"forward": 0.014, "back": -0.012}.get(st, 0.004)
            ell(d, s, 0, 0, 0.100 * k, 0.112 * k, INK); ell(d, s, 0, 0, 0.088 * k, 0.100 * k, IRIS); ell(d, s, off, 0, 0.062 * pk, 0.076 * pk, INK); ell(d, s, off - fwd * 0.012, 0.016, 0.020, 0.020, WHITE)
        elif st == "half":
            ell(d, s, 0, 0, 0.100, 0.112, INK); ell(d, s, 0, 0, 0.088, 0.100, IRIS); ell(d, s, fwd * 0.004, -0.006, 0.062, 0.070, INK); p0 = px(s, -0.06, 0.07); p1 = px(s, 0.06, 0.008); d.rectangle([p0[0], p0[1], p1[0], p1[1]], fill=(0, 0, 0, 0)); stroke(d, s, [(-0.048, 0.008), (0.048, 0.008)], 0.012)
        elif st == "closed": stroke(d, s, arc(-0.046, 0.046, 0.0, -0.020), 0.013)
        elif st == "happy": stroke(d, s, arc(-0.046, 0.046, -0.012, 0.024), 0.014)
    return done(im)
def brow_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        fa, ba = -s * 0.040, s * 0.040          # the end towards the beak, the end towards the back of the head
        if st == "neutral": stroke(d, s, arc(fa, ba, 0.076, 0.084), 0.013)
        elif st == "raised": stroke(d, s, arc(fa, ba, 0.090, 0.104), 0.013)
        elif st == "sad": stroke(d, s, [(fa, 0.098), (ba, 0.072)], 0.013)
        elif st == "cross": stroke(d, s, [(fa, 0.066), (ba, 0.096)], 0.013)
    return done(im)
EYES = ["open", "half", "closed", "happy", "surprised", "frightened", "forward", "back"]; BROWS = ["neutral", "raised", "sad", "cross"]
EL = {e: eye_layer(e) for e in EYES}; BL = {b: brow_layer(b) for b in BROWS}
for k_, d_ in (("eyes", EL), ("brow", BL)):
    for n_, im in d_.items(): im.save(f"{OUT}/faces/Heron_{k_}_{n_}.png")
def compose(e="open", b_="neutral"): c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); c.alpha_composite(BL[b_]); c.alpha_composite(EL[e]); return c
def put(im): face.pixels.foreach_set((np.asarray(im).astype(np.float32)[::-1] / 255).ravel()); face.update()
for e in ("open", "half", "closed"): compose(e).save(f"{OUT}/faces/Heron_face_{e}.png")
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
rig.hide_render = True; cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 85
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(58), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 520; scn.render.resolution_y = 470
def turn_jaw(deg): pb = rig.pose.bones["Jaw"]; pb.rotation_mode = 'XYZ'; MW = rig.matrix_world; R = (MW.inverted().to_3x3() @ Matrix.Rotation(math.radians(deg), 3, 'X') @ MW.to_3x3()).to_4x4(); M = rig.data.bones["Jaw"].matrix_local.copy(); pb.matrix_basis = Matrix.Identity(4); bpy.context.view_layer.update(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
def shot(ang, name):
    t = Vector((0, -0.42, 1.72)); a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.04)) * 2.9; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
put(Image.new("RGBA", (PW, PH), (0, 0, 0, 0))); shot(30, "blank.png")
for e in EYES: put(compose(e)); shot(30, f"eyes_{e}.png")
for b_ in BROWS: put(compose("open", b_)); shot(30, f"brow_{b_}.png")
for nm, (e, b_, jaw) in {"calling": ("open", "raised", 18), "joyful": ("happy", "raised", 12), "frightened": ("frightened", "sad", 8), "cross": ("open", "cross", 0), "sleepy": ("half", "neutral", 0)}.items(): put(compose(e, b_)); turn_jaw(jaw); shot(30, f"combo_{nm}.png")
turn_jaw(0); put(compose()); shot(0, "open_front.png"); shot(-30, "open_other_side.png"); shot(90, "open_side.png"); face.pack(); body["face_stickers"] = json.dumps({"eyes": EYES, "brows": BROWS, "PW": PW, "PH": PH})
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "Heron_faced.blend"), compress=True); print("DONE")
