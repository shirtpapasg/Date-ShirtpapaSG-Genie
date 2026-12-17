"""The hooded Salesman (Dr Shortcut undercover): hide his face in the hood's shadow, give him blink pictures, and add
the strip of white lab coat that can show below his raincoat. Everything is placed by MEASUREMENT on the model:
the face is the skin-coloured part of the head (skin colour measured on his hands); the eyes are the white parts
inside it; the hem is the lowest ring of the green coat.
Usage: python3 -I salesman_face.py IN.blend OUT.blend FACES_DIR SHOTS_DIR      (env DARK=0.25 face brightness kept)"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector
from scipy import ndimage as ndi
src, outb, fdir, sdir = sys.argv[-4:]; DARK = float(os.environ.get("DARK", 0.25)); os.makedirs(fdir, exist_ok=True); os.makedirs(sdir, exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear(); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world
V = np.array([(MW @ v.co)[:] for v in me.vertices]); hz = (rig.matrix_world @ rig.data.bones["Head"].head_local).z
mat = me.materials[0]; tex = next(n for n in mat.node_tree.nodes if n.type == 'TEX_IMAGE'); img = tex.image; W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); uvl = me.uv_layers[0].data
pos = np.zeros((H_, W_, 3), np.float32); ok = np.zeros((H_, W_), bool)
for p in me.polygons:                                                              # where on the body each point of the skin picture lies
    vi = list(p.vertices)[:3]; P = V[vi]; U = np.array([[uvl[li].uv.x * W_, uvl[li].uv.y * H_] for li in list(p.loop_indices)[:3]]); u0, u1 = int(math.floor(U[:, 0].min())) - 1, int(math.ceil(U[:, 0].max())) + 1; v0, v1 = int(math.floor(U[:, 1].min())) - 1, int(math.ceil(U[:, 1].max())) + 1
    T = np.array([[U[1, 0] - U[0, 0], U[2, 0] - U[0, 0]], [U[1, 1] - U[0, 1], U[2, 1] - U[0, 1]]]); det = np.linalg.det(T)
    if abs(det) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(u0, u1 + 1) + 0.5, np.arange(v0, v1 + 1) + 0.5); Ti = np.linalg.inv(T); l1 = Ti[0, 0] * (gx - U[0, 0]) + Ti[0, 1] * (gy - U[0, 1]); l2 = Ti[1, 0] * (gx - U[0, 0]) + Ti[1, 1] * (gy - U[0, 1]); l0 = 1 - l1 - l2; ins = (l0 >= -0.6) & (l1 >= -0.6) & (l2 >= -0.6)
    if not ins.any(): continue
    ty = np.clip((gy - 0.5).astype(int), 0, H_ - 1)[ins]; tx = np.clip((gx - 0.5).astype(int), 0, W_ - 1)[ins]; pos[ty, tx] = (l0[..., None] * P[0] + l1[..., None] * P[1] + l2[..., None] * P[2])[ins]; ok[ty, tx] = True
x, y, z = pos[..., 0], pos[..., 1], pos[..., 2]; rgb = px[..., :3].copy(); lum = rgb.mean(2); sat = rgb.max(2) - rgb.min(2)
hand = ok & (np.abs(x) > V[:, 0].max() - 0.06); skin = np.median(rgb[hand], axis=0); green = np.median(rgb[ok & (np.abs(x) < 0.05) & (y < 0) & (np.abs(z - 1.15) < 0.03)], axis=0)
print("MEASURED skin (%d, %d, %d) from %d hand points; coat green (%d, %d, %d)" % (*(skin * 255), hand.sum(), *(green * 255)))
head = ok & (z > hz - 0.12) & (y < 0.02); isskin = head & (np.linalg.norm(rgb - skin, axis=2) < 0.16); lab = ndi.label(isskin)[0]; big = np.argmax(np.bincount(lab[isskin])); face = lab == big
fx0, fx1, fz0, fz1 = x[face].min(), x[face].max(), z[face].min(), z[face].max(); cxf, czf = (fx0 + fx1) / 2, (fz0 + fz1) / 2; ax, az = (fx1 - fx0) / 2 + 0.012, (fz1 - fz0) / 2 + 0.012; yb = np.percentile(y[face], 98)
print("FACE: %d points; x %.0f..%.0f mm, z %.0f..%.0f mm, front-most y %.0f mm, back-most y %.0f mm" % (face.sum(), fx0 * 1000, fx1 * 1000, fz0 * 1000, fz1 * 1000, y[face].min() * 1000, yb * 1000))
notgreen = np.linalg.norm(rgb - green, axis=2) > 0.10
region = head & notgreen & (y < yb + 0.05) & (z > fz0 - 0.12)   # the whole face, ears, glasses and hair wisps inside the hood (everything on the head that is not the green coat)
white = region & (lum > 0.78) & (sat < 0.16) & (z > czf - 0.01); wl, nw = ndi.label(white); sizes = ndi.sum(white, wl, range(1, nw + 1)); eyes = {}
for side, sgn in (("L", 1), ("R", -1)):
    c = [(sizes[i - 1], i) for i in range(1, nw + 1) if sizes[i - 1] > 30 and sgn * np.median(x[wl == i]) > 0.008]
    if not c: raise SystemExit("no eye white found on side " + side)
    m = wl == max(c)[1]; ce = np.array([np.median(x[m]), np.median(y[m]), np.median(z[m])]); r = float(np.sqrt(((pos[m] - ce) ** 2).sum(1)).max()) + 0.003
    er = region & (np.sqrt(((pos - ce) ** 2).sum(2)) < r); eyes[side] = (ce, r, er); print("EYE %s: centre x %.1f, z %.1f mm, radius %.1f mm, %d points" % (side, ce[0] * 1000, ce[2] * 1000, r * 1000, er.sum()))
def save(name, arr):
    im = bpy.data.images.new(name, W_, H_, alpha=True); im.pixels.foreach_set(arr.ravel()); im.filepath_raw = os.path.join(fdir, name + ".png"); im.file_format = 'PNG'; im.save(); return im
ez = float(np.mean([e[0][2] for e in eyes.values()])); tsh = np.clip((z - fz0) / (ez - fz0), 0, 1); fsh = (DARK * 2.2) + (DARK - DARK * 2.2) * tsh   # a cast shadow: darkest from the eyes up (under the hood's brim), lighter towards the chin
base = px.copy(); base[region, :3] *= fsh[region][:, None]
for side, (ce, r, er) in eyes.items(): base[er & white, :3] = np.clip(px[er & white, :3] * (DARK * 2.2), 0, 1)       # the eye whites stay a little brighter, as a glint behind the glasses
lid = skin * DARK * 0.95; line = np.array([0.05, 0.035, 0.03]); pics = {"open": base}
for st in ("half", "closed"):
    a = base.copy()
    for side, (ce, r, er) in eyes.items():
        cover = er & ((z > ce[2]) if st == "half" else np.ones_like(er)); a[cover, :3] = lid; a[er & (np.abs(z - ce[2]) < 0.0022), :3] = line
    pics[st] = a
ims = {st: save("Salesman_face_" + st, a) for st, a in pics.items()}; tex.name = "FaceSticker"; tex.image = ims["open"]; ims["open"].pack()
print("FACE SHADOW: %.0f%% brightness from the eyes up, %.0f%% at the chin, over %d points; blink pictures saved" % (DARK * 100, DARK * 220, region.sum()))
# the strip of white lab coat below the raincoat hem (hidden unless a shot asks for it)
isg = ok & (np.linalg.norm(rgb - green, axis=2) < 0.10) & (np.abs(x) < 0.30) & (z < 1.0); hem = float(np.percentile(z[isg], 0.5)); ring = isg & (z < hem + 0.04)
hx = float(np.abs(x[ring]).max()); hy0, hy1 = float(y[ring].min()), float(y[ring].max()); yc = (hy0 + hy1) / 2; print("COAT HEM at %.0f mm; half-width %.0f mm, depth %.0f..%.0f mm" % (hem * 1000, hx * 1000, hy0 * 1000, hy1 * 1000))
import bmesh
bm = bmesh.new(); N = 40; ra, rb = hx - 0.012, (hy1 - hy0) / 2 - 0.012; top = [bm.verts.new((ra * math.cos(2 * math.pi * i / N), yc + rb * math.sin(2 * math.pi * i / N), hem + 0.03)) for i in range(N)]; bot = [bm.verts.new((ra * math.cos(2 * math.pi * i / N), yc + rb * math.sin(2 * math.pi * i / N) , hem - 0.07)) for i in range(N)]
for i in range(N): bm.faces.new((top[i], top[(i + 1) % N], bot[(i + 1) % N], bot[i]))
hm = bpy.data.meshes.new("LabCoatHem"); bm.to_mesh(hm); bm.free(); ho = bpy.data.objects.new("LabCoatHem", hm); scn.collection.objects.link(ho)
wm = bpy.data.materials.new("LabCoatWhite"); wm.use_nodes = True; b_ = wm.node_tree.nodes["Principled BSDF"]; b_.inputs["Base Color"].default_value = (0.93, 0.93, 0.95, 1); b_.inputs["Roughness"].default_value = 0.8; hm.materials.append(wm)
ho.matrix_world = rig.matrix_world.inverted() @ ho.matrix_world; ho.parent = rig; ho.parent_type = 'BONE'; ho.parent_bone = "Hips"
bpy.context.view_layer.update(); pbm = rig.matrix_world @ rig.pose.bones["Hips"].matrix; from mathutils import Matrix
ho.matrix_parent_inverse = (pbm @ Matrix.Translation((0, rig.data.bones["Hips"].length, 0))).inverted() @ rig.matrix_world; ho.matrix_world = Matrix.Identity(4); bpy.context.view_layer.update()
hw = np.array([(ho.matrix_world @ v.co)[:] for v in hm.vertices]); print("HEM strip placed: z %.0f..%.0f mm (should be %.0f..%.0f)" % (hw[:, 2].min() * 1000, hw[:, 2].max() * 1000, (hem - 0.07) * 1000, (hem + 0.03) * 1000))
ho.hide_render = True; ho.hide_viewport = True; rig.hide_render = True
bpy.ops.wm.save_as_mainfile(filepath=outb, compress=True)
# proof pictures
for nm, d in (("LeftArm", (0.25, 0, -1)), ("RightArm", (-0.25, 0, -1))):
    pb = rig.pose.bones[nm]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); MWi = rig.matrix_world.inverted(); cur = (rig.matrix_world.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R_ = (MWi.to_3x3() @ q.to_matrix() @ rig.matrix_world.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R_ @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 48; scn.cycles.use_denoising = False; scn.render.resolution_x = 700; scn.render.resolution_y = 700
def shot(name, tgt, dist, lens, ang=0.0):
    cam.data.lens = lens; a = math.radians(ang); cam.location = (tgt[0] + dist * math.sin(a), tgt[1] - dist * math.cos(a), tgt[2] + 0.02); cam.rotation_euler = (Vector(tgt) - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(sdir, name + ".png"); bpy.ops.render.render(write_still=True)
ft = (cxf, float(y[face].min()), czf)
for st in ("open", "half", "closed"): tex.image = ims[st]; shot("face_" + st, ft, 1.1, 85)
tex.image = ims["open"]; shot("face_quarter", ft, 1.1, 85, 35); shot("whole", (0, 0, 0.85), 4.6, 60, 20)
ho.hide_render = False; ho.hide_viewport = False; shot("hem_shown", (0, 0, hem), 1.6, 60, 20)
print("DONE")
