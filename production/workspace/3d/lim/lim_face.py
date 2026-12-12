"""Give Uncle Lim a changing face. (1) His painted eyes, eyebrows and mouth are found on a straight-on scan of his
head (lim_face_scan.py) and painted out of the skin picture with the skin colour around them; nose, cheeks, chin mark
and ears stay. (2) A flat sticker picture is laid over the front of his head (UV layer FaceUV, node FaceSticker) and
eye, eyebrow and mouth shapes are drawn on it at the measured places, sizes and colour. All sizes are millimetres on
the model, read from the scan. Usage: python3 -I lim_face.py IN.blend SCAN_PREFIX OUTDIR"""
import bpy, sys, os, json, math, numpy as np
from mathutils import Vector
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
src, scan, OUT = sys.argv[-3:]; os.makedirs(OUT + "/faces", exist_ok=True); bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
A = np.load(scan + "_rgb.npy"); G = json.load(open(scan + "_grid.json")); X0, Z1, ST = G["x0"], G["z1"], G["step"]; nz, nx = A.shape[:2]
r, g, b = A[..., 0], A[..., 1], A[..., 2]; hit = A.sum(2) > 0; skin = hit & (r > 0.6) & (r - b > 0.12) & (g > 0.4); sk = np.median(A[skin], axis=0); fill = ndi.binary_fill_holes(ndi.binary_closing(skin, iterations=6)); lab, n = ndi.label(fill & ~skin)
def mm(ix, iz): return (X0 + ix * ST) * 1000, (Z1 - iz * ST) * 1000
parts = []
for t in range(1, n + 1):
    ys, xs = np.where(lab == t)
    if len(ys) < 25: continue
    xa, za = mm(xs.min(), ys.max()); xb, zb = mm(xs.max(), ys.min()); parts.append(dict(t=t, n=len(ys), x0=xa, x1=xb, z0=za, z1=zb, cx=(xa + xb) / 2, cz=(za + zb) / 2, col=np.median(A[lab == t], axis=0)))
inner = [p for p in parts if abs(p["cx"]) < 110]; eyes = sorted([p for p in inner if (p["z1"] - p["z0"]) > (p["x1"] - p["x0"])], key=lambda p: -p["n"])[:2]; ez = np.mean([p["cz"] for p in eyes])
brows = sorted([p for p in inner if p["cz"] > ez + 20 and (p["x1"] - p["x0"]) > (p["z1"] - p["z0"])], key=lambda p: -p["n"])[:2]
EX = np.mean([abs(p["cx"]) for p in eyes]); EW = np.mean([p["x1"] - p["x0"] for p in eyes]); EH = np.mean([p["z1"] - p["z0"] for p in eyes]); BZ0 = np.mean([p["z0"] for p in brows]); BZ1 = np.mean([p["z1"] for p in brows]); BX0 = np.mean([min(abs(p["x0"]), abs(p["x1"])) for p in brows]); BX1 = np.mean([max(abs(p["x0"]), abs(p["x1"])) for p in brows])
INK = tuple(int(round(255 * v)) for v in np.mean([p["col"] for p in eyes], axis=0))
dev = np.abs(A - sk).max(2); bx = lambda xa, xb, za, zb: (slice(int((Z1 - zb / 1000) / ST), int((Z1 - za / 1000) / ST)), slice(int((xa / 1000 - X0) / ST), int((xb / 1000 - X0) / ST)))
mb = np.zeros((nz, nx), bool); s_ = bx(-70, 70, ez - 115, ez - 75); mb[s_] = hit[s_] & (dev[s_] > 0.035) & ~((r[s_] - g[s_] > 0.26)); lm, k = ndi.label(mb); szs = ndi.sum(mb, lm, range(1, k + 1)); mb = lm == (1 + int(np.argmax(szs))); ys, xs = np.where(mb)
MX0, MZ0 = mm(xs.min(), ys.max()); MX1, MZ1 = mm(xs.max(), ys.min()); mid = xs[np.abs(xs - (xs.min() + xs.max()) / 2) < 3]; MZC = mm(0, ys[np.isin(xs, mid)].mean())[1]; MZE = (mm(0, ys[xs < xs.min() + 4].mean())[1] + mm(0, ys[xs > xs.max() - 4].mean())[1]) / 2
print("FACE on the model (mm): eyes %.1f either side of the centre, %.1f above the ground, %.1f wide, %.1f tall | eyebrows from %.1f to %.1f out, %.1f to %.1f high | mouth %.1f to %.1f across, middle at %.1f, corners at %.1f | ink colour %s | skin %s" % (EX, ez, EW, EH, BX0, BX1, BZ0, BZ1, MX0, MX1, MZC, MZE, INK, tuple(int(255 * v) for v in sk)))
# ---- 1. paint the old features out of the skin picture
M = np.zeros((nz, nx), bool)
for p in eyes + brows: M |= lab == p["t"]
M |= mb; Md = ndi.binary_dilation(M, iterations=5); K = (skin & ~ndi.binary_dilation(M, iterations=8)).astype(np.float32); num = np.dstack([ndi.gaussian_filter(A[..., c] * K, 7) for c in range(3)]); den = ndi.gaussian_filter(K, 7)[..., None]; INP = np.where(den > 1e-3, num / np.maximum(den, 1e-3), sk)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); uvl = me.uv_layers[0].data; V = np.array([(MW @ v.co)[:] for v in me.vertices]); N3 = MW.to_3x3(); ys, xs = np.where(Md)
bxa, bza = mm(xs.min(), ys.max()); bxb, bzb = mm(xs.max(), ys.min()); changed = 0
for p in me.polygons:
    P = V[list(p.vertices)]
    if p.normal.y > -0.1 or P[:, 0].max() * 1000 < bxa - 5 or P[:, 0].min() * 1000 > bxb + 5 or P[:, 2].max() * 1000 < bza - 5 or P[:, 2].min() * 1000 > bzb + 5: continue
    U = np.array([[uvl[li].uv.x * W_, uvl[li].uv.y * H_] for li in p.loop_indices][:3]); u0, u1 = int(math.floor(U[:, 0].min())), int(math.ceil(U[:, 0].max())); v0, v1 = int(math.floor(U[:, 1].min())), int(math.ceil(U[:, 1].max()))
    gx, gy = np.meshgrid(np.arange(u0, u1 + 1) + 0.5, np.arange(v0, v1 + 1) + 0.5); T = np.array([[U[1, 0] - U[0, 0], U[2, 0] - U[0, 0]], [U[1, 1] - U[0, 1], U[2, 1] - U[0, 1]]]); det = np.linalg.det(T)
    if abs(det) < 1e-9: continue
    Ti = np.linalg.inv(T); l1 = Ti[0, 0] * (gx - U[0, 0]) + Ti[0, 1] * (gy - U[0, 1]); l2 = Ti[1, 0] * (gx - U[0, 0]) + Ti[1, 1] * (gy - U[0, 1]); l0 = 1 - l1 - l2; ins = (l0 >= -0.02) & (l1 >= -0.02) & (l2 >= -0.02)
    if not ins.any(): continue
    pos = l0[..., None] * P[0] + l1[..., None] * P[1] + l2[..., None] * P[2]; ix = np.clip(np.round((pos[..., 0] - X0) / ST).astype(int), 0, nx - 1); iz = np.clip(np.round((Z1 - pos[..., 2]) / ST).astype(int), 0, nz - 1); sel = ins & Md[iz, ix]
    if not sel.any(): continue
    ty = np.clip((gy - 0.5).astype(int), 0, H_ - 1)[sel]; tx = np.clip((gx - 0.5).astype(int), 0, W_ - 1)[sel]; px[ty, tx, :3] = INP[iz[sel], ix[sel]]; changed += int(sel.sum())
img.pixels.foreach_set(px.ravel()); img.update(); img.pack(); print("PAINTED OUT: %d points of the skin picture repainted with the skin colour around them" % changed)
# ---- 2. the sticker layer
UW = VH = 240.0; XC, ZC = 0.0, ez - 40.0; PW = PH = 1440; S = PW / UW          # sticker picture covers 240 x 240 mm; S pixels per mm
hz = (rig.matrix_world @ rig.data.bones["Head"].head_local).z; uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV")
for p in me.polygons:
    front = p.normal.y < 0.05 and all(V[i][2] > hz - 0.02 for i in p.vertices)
    for li, vi in zip(p.loop_indices, p.vertices): uvn.data[li].uv = ((V[vi][0] * 1000 - XC) / UW + 0.5, (V[vi][2] * 1000 - ZC) / VH + 0.5) if front else (-1.0, -1.0)
mt = body.data.materials[0]; nt = mt.node_tree; bsdf = next(nd for nd in nt.nodes if nd.type == 'BSDF_PRINCIPLED'); lk = bsdf.inputs["Base Color"].links[0]; skin_out = lk.from_socket
face = bpy.data.images.new("LimFace", PW, PH, alpha=True); face.alpha_mode = 'STRAIGHT'; uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = face; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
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
        w, h = {"open_small": (26, 13), "open_wide": (40, 27), "oh": (17, 20)}[st]; cz = MZC - h * 0.25; ell(d, mc, cz, w + 2 * LW, h + 2 * LW, INK + (255,)); ell(d, mc, cz, w, h, DARK)
        if st != "oh":
            t = layer(); dt = ImageDraw.Draw(t); ell(dt, mc, cz - h * 0.42, w * 0.72, h * 0.6, TNG); m_ = layer(); dm = ImageDraw.Draw(m_); ell(dm, mc, cz, w, h, (255, 255, 255, 255)); t.putalpha(Image.composite(t.getchannel("A"), Image.new("L", t.size, 0), m_.getchannel("A"))); im.alpha_composite(t)
    return done(im)
EL = {s: eye_layer(s) for s in EYES}; BL = {s: brow_layer(s) for s in BROWS}; ML = {s: mouth_layer(s) for s in MOUTHS}
for k, d_ in (("eyes", EL), ("brows", BL), ("mouth", ML)):
    for s, im in d_.items(): im.save(f"{OUT}/faces/Lim_{k}_{s}.png")
def compose(e="open", m="smile", b_="neutral"): c = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); c.alpha_composite(BL[b_]); c.alpha_composite(ML[m]); c.alpha_composite(EL[e]); return c
def set_face(e="open", m="smile", b_="neutral"): arr = np.asarray(compose(e, m, b_)).astype(np.float32)[::-1] / 255; face.pixels.foreach_set(arr.ravel()); face.update()
for e in ("open", "half", "closed"): compose(e).save(f"{OUT}/faces/Lim_face_{e}.png")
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
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "Lim_faced.blend"), compress=True); print("DONE")
