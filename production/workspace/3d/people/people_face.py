"""Give a base person (blank face) a changing sticker face, in Uncle Lim's style. Nothing is painted out: the model's
face is already blank. Places come from that person's own measured head (head_measure.py -> head_landmarks.json):
eyes, eyebrows and mouth are set between the nose tip, the hairline and the chin in the same proportions as Uncle
Lim's measured face. Derived from ../lim/lim_face.py.  Usage: python3 -I people_face.py IN.blend LANDMARKS.json NAME OUTDIR"""
import bpy, sys, os, json, math, numpy as np
from mathutils import Vector
from PIL import Image, ImageDraw
src, lmf, NAME, OUT = sys.argv[-4:]; os.makedirs(OUT + "/faces", exist_ok=True); bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
LM = json.load(open(lmf))[NAME]; nz_, hl, ch, hw = LM["nose_z"] * 1000, LM["hairline"] * 1000, LM["chin"] * 1000, LM["face_half_width_at_nose"] * 1000; F = hl - nz_; C = nz_ - ch; sk = np.array(LM["skin_rgb"]); INK = (87, 58, 42)
# Uncle Lim, measured: nose tip to hairline 122 mm; eyes 22 mm above the nose tip (0.18 of that), 62 mm out (0.40 of the face half-width 155); eyebrows 0.52 to 0.65 up, 0.25 to 0.56 out
ez = nz_ + 0.18 * F; EX = 0.40 * hw; EW, EH = 19.5, 36.0; BZ0, BZ1 = nz_ + 0.52 * F, nz_ + 0.65 * F; BX0, BX1 = 0.25 * hw, 0.56 * hw
MS = min(1.0, C / 62.0); MX1 = 47.5 * (hw / 155.3) * MS; MX0 = -MX1; MZC = nz_ - 0.52 * C; MZE = MZC + 10.9 * MS          # mouth just over half way from the nose tip to the chin, smaller where the chin is short
print("%s FACE (mm): nose tip %.1f, hairline %.1f, chin %.1f | eyes %.1f out, %.1f high | eyebrows %.1f to %.1f out, %.1f to %.1f high | mouth half-width %.1f, middle %.1f, corners %.1f (scale %.2f)" % (NAME, nz_, hl, ch, EX, ez, BX0, BX1, BZ0, BZ1, MX1, MZC, MZE, MS))
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world; V = np.array([(MW @ v.co)[:] for v in me.vertices])
# ---- 2. the sticker layer
UW = VH = 240.0; XC, ZC = 0.0, ez - 40.0; PW = PH = 1440; S = PW / UW          # sticker picture covers 240 x 240 mm; S pixels per mm
hz = (rig.matrix_world @ rig.data.bones["Head"].head_local).z; uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV")
for p in me.polygons:
    front = p.normal.y < 0.05 and all(V[i][1] < 0.0 for i in p.vertices) and all(V[i][2] > hz - 0.02 for i in p.vertices)
    for li, vi in zip(p.loop_indices, p.vertices): uvn.data[li].uv = ((V[vi][0] * 1000 - XC) / UW + 0.5, (V[vi][2] * 1000 - ZC) / VH + 0.5) if front else (-1.0, -1.0)
mt = body.data.materials[0]; nt = mt.node_tree; bsdf = next(nd for nd in nt.nodes if nd.type == 'BSDF_PRINCIPLED'); lk = bsdf.inputs["Base Color"].links[0]; skin_out = lk.from_socket
face = bpy.data.images.new(NAME + "Face", PW, PH, alpha=True); face.alpha_mode = 'STRAIGHT'; uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = face; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.name = "FaceStickerMix"; nt.links.new(uvm.outputs["UV"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Alpha"], mix.inputs["Factor"]); nt.links.new(skin_out, mix.inputs["A"]); nt.links.new(tx.outputs["Color"], mix.inputs["B"]); nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
Q = 3          # drawn 3 times larger, then reduced, for smooth edges
def P_(x, z): return ((x - XC + UW / 2) * S * Q, (ZC + VH / 2 - z) * S * Q)
def layer(): return Image.new("RGBA", (PW * Q, PH * Q), (0, 0, 0, 0))
def done(im): return im.resize((PW, PH), Image.LANCZOS)
def stroke(d, pts, w, col=None):
    q = [P_(*p) for p in pts]; col = col or INK + (255,); d.line(q, fill=col, width=int(w * S * Q), joint="curve"); rr = w * S * Q / 2
    for x, y in (q[0], q[-1]): d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=col)
def arc(x0, x1, zend, zmid, k=24): return [(x0 + (x1 - x0) * i / k, zend + (zmid - zend) * (1 - (2 * i / k - 1) ** 2)) for i in range(k + 1)]
def ell(d, cx, cz, w, h, col): a = P_(cx - w / 2, cz + h / 2); b_ = P_(cx + w / 2, cz - h / 2); d.ellipse([a[0], a[1], b_[0], b_[1]], fill=col)
EYES = ["open", "half", "closed", "happy", "surprised", "left", "right"]; BROWS = ["neutral", "raised", "sad", "cross"]; MOUTHS = ["smile", "flat", "open_small", "open_wide", "oh", "sad"]; SKIN = tuple(int(255 * v) for v in sk) + (255,)
def eye_layer(st):
    im = layer(); d = ImageDraw.Draw(im)
    for s in (-1, 1):
        cx = s * EX
        if st == "open": ell(d, cx, ez, EW, EH, INK + (255,))
        elif st == "surprised": ell(d, cx, ez, EW * 1.25, EH * 1.2, INK + (255,))
        elif st == "left": ell(d, cx + 0.3 * EW, ez, EW, EH, INK + (255,))          # his left is +x
        elif st == "right": ell(d, cx - 0.3 * EW, ez, EW, EH, INK + (255,))
        elif st == "half":
            ell(d, cx, ez, EW, EH, INK + (255,)); a = P_(cx - EW, ez + EH); b_ = P_(cx + EW, ez + 0.08 * EH); d.rectangle([a[0], a[1], b_[0], b_[1]], fill=(0, 0, 0, 0)); stroke(d, [(cx - EW * 0.62, ez + 0.08 * EH), (cx + EW * 0.62, ez + 0.08 * EH)], 3.0)
        elif st == "closed": stroke(d, arc(cx - EW * 0.75, cx + EW * 0.75, ez - 0.02 * EH, ez - 0.16 * EH), 3.2)
        elif st == "happy": stroke(d, arc(cx - EW * 0.8, cx + EW * 0.8, ez - 0.10 * EH, ez + 0.16 * EH), 3.4)
    return done(im)
def brow_layer(st):
    im = layer(); d = ImageDraw.Draw(im); th = (BZ1 - BZ0) * 0.55; zc = (BZ0 + BZ1) / 2
    for s in (-1, 1):
        zi = zo = zc - 0.25 * th; zm = zc + 0.25 * th; up = 0.0
        if st == "raised": up = 9.0
        if st == "sad": zi += 7.0; zo -= 5.0; zm += 1.0
        if st == "cross": zi -= 7.0; zo += 5.0; zm -= 1.0; up = -3.0
        k = 20; pts = [(s * (BX0 + (BX1 - BX0) * i / k), up + (zi + (zo - zi) * i / k) + (zm - (zi + zo) / 2) * (1 - (2 * i / k - 1) ** 2)) for i in range(k + 1)]; stroke(d, pts, th)
    return done(im)
def mouth_layer(st):
    im = layer(); d = ImageDraw.Draw(im); DARK = (120, 52, 48, 255); TNG = (232, 128, 128, 255); mc = (MX0 + MX1) / 2; LW = 2.6
    if st == "smile": stroke(d, arc(MX0, MX1, MZE, MZC), LW)
    elif st == "flat": stroke(d, [(MX0 * 0.8, (MZE + MZC) / 2), (MX1 * 0.8, (MZE + MZC) / 2)], LW)
    elif st == "sad": stroke(d, arc(MX0 * 0.85, MX1 * 0.85, MZC - 2, MZE + 3), LW)
    else:
        w, h = [q * MS for q in {"open_small": (26, 13), "open_wide": (40, 27), "oh": (17, 20)}[st]]; cz = MZC - h * 0.25; ell(d, mc, cz, w + 2 * LW, h + 2 * LW, INK + (255,)); ell(d, mc, cz, w, h, DARK)
        if st != "oh":
            t = layer(); dt = ImageDraw.Draw(t); ell(dt, mc, cz - h * 0.42, w * 0.72, h * 0.6, TNG); m_ = layer(); dm = ImageDraw.Draw(m_); ell(dm, mc, cz, w, h, (255, 255, 255, 255)); t.putalpha(Image.composite(t.getchannel("A"), Image.new("L", t.size, 0), m_.getchannel("A"))); im.alpha_composite(t)
    return done(im)
EL = {s: eye_layer(s) for s in EYES}; BL = {s: brow_layer(s) for s in BROWS}; ML = {s: mouth_layer(s) for s in MOUTHS}
for k, d_ in (("eyes", EL), ("brows", BL), ("mouth", ML)):
    for s, im in d_.items(): im.save(f"{OUT}/faces/{NAME}_{k}_{s}.png")
def compose(e="open", m="smile", b_="neutral"): c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); c.alpha_composite(BL[b_]); c.alpha_composite(ML[m]); c.alpha_composite(EL[e]); return c
def set_face(e="open", m="smile", b_="neutral"): arr = np.asarray(compose(e, m, b_)).astype(np.float32)[::-1] / 255; face.pixels.foreach_set(arr.ravel()); face.update()
for e in ("open", "half", "closed"): compose(e).save(f"{OUT}/faces/{NAME}_face_{e}.png")
# ---- 3. pictures
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; rig.animation_data_clear(); cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 85
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(58), 0, math.radians(25)); sun.data.energy = 2.0; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 520; scn.render.resolution_y = 520; t = Vector((0, 0, (ez - 15) / 1000))
def shot(ang, name):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), 0.03)) * 2.3; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
face.pixels.foreach_set(np.zeros(PW * PH * 4, np.float32)); face.update(); shot(0, "blank_front.png")
for e in EYES: set_face(e); shot(0, f"eyes_{e}.png")
for m in MOUTHS: set_face("open", m); shot(0, f"mouth_{m}.png")
for b_ in BROWS: set_face("open", "smile", b_); shot(0, f"brow_{b_}.png")
for nm, (e, m, b_) in {"laughing": ("happy", "open_wide", "raised"), "surprised": ("surprised", "oh", "raised"), "talking": ("open", "open_small", "neutral"), "worried": ("open", "sad", "sad"), "cross": ("open", "flat", "cross")}.items(): set_face(e, m, b_); shot(0, f"combo_{nm}.png")
set_face(); shot(35, "open_quarter.png"); shot(90, "open_side.png"); face.pack(); body["face_stickers"] = json.dumps({"eyes": EYES, "mouths": MOUTHS, "brows": BROWS, "PW": PW, "PH": PH, "mm_per_side": UW})
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, NAME + "_faced.blend"), compress=True); print("DONE")
