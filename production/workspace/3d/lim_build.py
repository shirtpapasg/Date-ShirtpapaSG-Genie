"""Build Uncle Lim in 3D from clean shapes, following the teacher's paintings (ep2/ref/lim): stocky cartoon man, big round
head, white bike helmet with green band and stripes, chin strap, round glasses, blue checked short-sleeved shirt with collar
and buttons, olive trousers, brown shoes, iced kopi in his left hand. Every part is a separate smooth piece riding on a
skeleton (hips, spine, head, arm/forearm L+R, leg/shin L+R), so arms, legs and head move freely. Mouth has an 'Open' key.
1 unit tall, faces -Y, his left is +X.   Usage: python3 -I lim_build.py -- LIGHTS.blend OUT.blend OUT.jpg"""
import bpy, sys, math, bmesh
import numpy as np
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.open_mainfile(filepath=a[0], use_scripts=False); S = bpy.context.scene
for o in list(bpy.data.objects):
    if o.type not in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def mat(name, rgb, emit=False, rough=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; col = (*[lin(v) for v in rgb], 1)
    if emit:
        nt.nodes.clear(); e = nt.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = col; nt.links.new(e.outputs[0], nt.nodes.new("ShaderNodeOutputMaterial").inputs[0])
    else: b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = col; b.inputs["Roughness"].default_value = rough
    return m
SKIN = mat("LimSkin", (0.96, 0.78, 0.60)); SKIN2 = mat("LimSkinShade", (0.90, 0.67, 0.50)); TROU = mat("LimTrousers", (0.50, 0.57, 0.36)); SHOE = mat("LimShoes", (0.42, 0.28, 0.18))
HAIR = mat("LimHair", (0.17, 0.15, 0.15)); HELM = mat("LimHelmet", (0.97, 0.97, 0.95), rough=0.5); GREEN = mat("LimHelmetGreen", (0.18, 0.55, 0.42), rough=0.5); STRAP = mat("LimStrap", (0.13, 0.14, 0.16))
FRAME = mat("LimGlasses", (0.36, 0.24, 0.15), rough=0.4); BTN = mat("LimButton", (0.98, 0.98, 0.98)); EYE = mat("LimEye", (0.10, 0.08, 0.08), True); SHINE = mat("LimShine", (1, 1, 1), True)
CHEEK = mat("LimCheek", (0.97, 0.62, 0.56), True); MIN = mat("MouthInside", (0.35, 0.08, 0.13), True); MTG = mat("MouthTongue", (0.94, 0.54, 0.61), True)
KOPI = mat("KopiDrink", (0.50, 0.30, 0.18), rough=0.3); LID = mat("KopiLid", (0.93, 0.95, 0.96), rough=0.2); STRAW = mat("KopiStraw", (0.80, 0.20, 0.20))
# ---- the shirt's check: a small tiling picture, so the lines are straight and follow the body
T = 128; im = np.zeros((T, T, 3), np.float32); im[:] = (0.62, 0.81, 0.96); band = np.array((0.40, 0.64, 0.90))
g = np.arange(T); bm_ = (g % T) < 44
im[bm_, :] = im[bm_, :] * 0.45 + band * 0.55; im[:, bm_] = im[:, bm_] * 0.45 + band * 0.55
ln = (np.abs(g - 86) < 3); im[ln, :] = (0.93, 0.97, 1.0); im[:, ln] = (0.93, 0.97, 1.0)
img = bpy.data.images.new("LimCheck", T, T); img.pixels = np.dstack([im, np.ones((T, T, 1), np.float32)]).ravel(); img.pack()
SHIRT = bpy.data.materials.new("LimShirt"); SHIRT.use_nodes = True; nt = SHIRT.node_tree; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = img
nt.links.new(tx.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"]); nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = 1.0
CHK = 0.062                                                     # size of one check, in body units
N = 40; OBJ = {}
def build(name, rings, mats, cap0=True, cap1=True, subsurf=1, matfn=None):
    """rings: list of (centre, ux, uy, rx, ry). Makes a tube through them with UVs (u round, v along)."""
    bm = bmesh.new(); uvl = bm.loops.layers.uv.new("UV"); R = []; vlen = 0.0; vs = []
    for k, (c, ux, uy, rx, ry) in enumerate(rings):
        if k: vlen += max((c - rings[k - 1][0]).length, abs(rx - rings[k - 1][3]))
        vs.append(vlen); R.append([bm.verts.new(c + ux * rx * math.cos(2 * math.pi * i / N) + uy * ry * math.sin(2 * math.pi * i / N)) for i in range(N)])
    girth = max(2 * math.pi * (r[3] + r[4]) / 2 for r in rings); reps = max(1, round(girth / CHK))
    for k in range(len(R) - 1):
        for i in range(N):
            f = bm.faces.new((R[k][i], R[k][(i + 1) % N], R[k + 1][(i + 1) % N], R[k + 1][i])); f.smooth = True
            for l, (ii, kk) in zip(f.loops, ((i, k), (i + 1, k), (i + 1, k + 1), (i, k + 1))): l[uvl].uv = (ii / N * reps, vs[kk] / CHK)
            if matfn: f.material_index = matfn(i, k)
    for cap, ring in ((cap0, R[0][::-1]), (cap1, R[-1])):
        if cap: f = bm.faces.new(ring); f.smooth = True
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    if subsurf: md = o.modifiers.new("Smooth", 'SUBSURF'); md.levels = subsurf; md.render_levels = subsurf
    OBJ[name] = o; return o
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
def lathe(name, prof, mats, cx=0.0, cy=0.0, **kw):
    zs = np.array([p[0] for p in prof]); zz = np.linspace(zs[0], zs[-1], 22) if kw.pop('fine', True) else zs
    def cr(v, col):                                             # smooth curve through the profile points
        return float(np.interp(v, zs, [p[col] for p in prof]))
    return build(name, [(Vector((cx, cy, z)), X, Y, cr(z, 1), cr(z, 2)) for z in zz], mats, **kw)
def capsule(name, p0, p1, r0, r1, mats, round0=True, round1=True, flat=1.0, **kw):
    d = (p1 - p0).normalized(); ux = d.cross(Y).normalized() if abs(d.dot(Y)) < 0.9 else d.cross(X).normalized(); uy = d.cross(ux).normalized(); rings = []
    if round0: rings += [(p0 - d * r0 * math.cos(t), ux, uy, max(r0 * math.sin(t), 0.0015), max(r0 * math.sin(t), 0.0015) * flat) for t in np.radians((12, 35, 60))]
    rings += [(p0.lerp(p1, f), ux, uy, r0 + (r1 - r0) * f, (r0 + (r1 - r0) * f) * flat) for f in ([0, 0.25, 0.5, 0.75] + ([0.93, 0.985, 1.0] if not round1 else [1.0]))]
    if not round1 and kw.get('cap1', True): rings += [(p1, ux, uy, r1 * 0.55, r1 * 0.55 * flat)]     # a flat end, not a point
    if round1: rings += [(p1 + d * r1 * math.cos(t), ux, uy, max(r1 * math.sin(t), 0.0015), max(r1 * math.sin(t), 0.0015) * flat) for t in np.radians((60, 35, 12))]
    return build(name, rings, mats, **kw)
def ball(name, c, r, mats, seg=32, rings=16, keep=None, matfn=None, subsurf=0):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=1.0)
    for v in bm.verts: v.co = Vector((c[0] + v.co.x * r[0], c[1] + v.co.y * r[1], c[2] + v.co.z * r[2]))
    if keep: bmesh.ops.delete(bm, geom=[v for v in bm.verts if not keep(v.co)], context='VERTS')
    for f in bm.faces:
        f.smooth = True
        if matfn: f.material_index = matfn(f.calc_center_median())
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o); OBJ[name] = o
    if subsurf: md = o.modifiers.new("Smooth", 'SUBSURF'); md.levels = subsurf; md.render_levels = subsurf
    return o
# ---- body
torso = [(0.492, 0.112, 0.092), (0.53, 0.117, 0.098), (0.60, 0.120, 0.102), (0.68, 0.113, 0.092), (0.735, 0.103, 0.080), (0.768, 0.084, 0.064), (0.790, 0.050, 0.044), (0.800, 0.034, 0.034)]
lathe("Shirt", torso, [SHIRT], cap0=False)
ry_at = lambda z: float(np.interp(z, [p[0] for p in torso], [p[2] for p in torso]))
for i, z in enumerate((0.735, 0.675, 0.615, 0.555)): ball(f"Button{i + 1}", (0, -ry_at(z) - 0.001, z), (0.0075, 0.004, 0.0075), [BTN], 16, 8)
# collar: a band round the neck whose front corners point down
crings = []
for z, r in ((0.812, 0.040), (0.800, 0.052), (0.786, 0.064)): crings.append((Vector((0, 0.004, z)), X, Y, r, r * 0.95))
col = build("Collar", crings, [SHIRT], cap0=False, cap1=False, subsurf=1); 
for v in col.data.vertices:
    ang = math.atan2(v.co.x, -v.co.y); w = max(0.0, 1 - abs(abs(ang) - 0.42) / 0.42)
    if v.co.z < 0.79: v.co.z -= 0.034 * w; v.co.y -= 0.006 * w
    if abs(ang) < 0.10 and v.co.z < 0.805: v.co.z += 0.012                      # the open notch at the throat
lathe("Pelvis", [(0.395, 0.050, 0.060), (0.42, 0.094, 0.082), (0.47, 0.104, 0.088), (0.53, 0.103, 0.087), (0.57, 0.096, 0.080)], [TROU])
capsule("Neck", Vector((0, 0.004, 0.775)), Vector((0, 0.002, 0.825)), 0.036, 0.036, [SKIN], round0=False, round1=False)
SH = {s: Vector((s * 0.103, 0.0, 0.742)) for s in (1, -1)}; EL = {s: Vector((s * 0.136, 0.0, 0.628)) for s in (1, -1)}; WR = {s: Vector((s * 0.143, -0.012, 0.512)) for s in (1, -1)}
HP = {s: Vector((s * 0.053, 0.0, 0.435)) for s in (1, -1)}; AN = {s: Vector((s * 0.056, 0.0, 0.048)) for s in (1, -1)}
for s, sd in ((1, "L"), (-1, "R")):
    capsule(f"Sleeve.{sd}", SH[s], SH[s].lerp(EL[s], 0.62), 0.045, 0.049, [SHIRT], round1=False, cap1=False)
    capsule(f"UpperArm.{sd}", SH[s].lerp(EL[s], 0.3), EL[s], 0.033, 0.031, [SKIN])
    capsule(f"Forearm.{sd}", EL[s], WR[s], 0.031, 0.026, [SKIN])
    ball(f"Hand.{sd}", WR[s] + Vector((s * 0.002, -0.004, -0.028)), (0.019, 0.029, 0.031), [SKIN], 24, 12)
    for fi, (fy, fl) in enumerate(((-0.0215, 0.027), (-0.0072, 0.033), (0.0072, 0.031), (0.0215, 0.024))):                 # four fingers
        fb = WR[s] + Vector((s * 0.003, -0.004 + fy, -0.047)); capsule(f"Finger{fi + 1}.{sd}", fb, fb + Vector((s * 0.002, fy * 0.12, -fl)), 0.0068, 0.0060, [SKIN], subsurf=0)
    ball(f"Thumb.{sd}", WR[s] + Vector((-s * 0.006, -0.030, -0.020)), (0.010, 0.012, 0.017), [SKIN], 16, 8)
    KN = HP[s].lerp(AN[s], 0.5); capsule(f"Leg.{sd}", HP[s], KN, 0.054, 0.050, [TROU]); capsule(f"Shin.{sd}", KN, AN[s], 0.050, 0.045, [TROU], round1=False)   # thigh and shin: he has knees
    ball(f"Shoe.{sd}", (AN[s].x, -0.026, 0.0), (0.047, 0.080, 0.066), [SHOE], 24, 12, keep=lambda c: c.z > -0.001)
    OBJ[f"Shoe.{sd}"].data.vertices.update()
# ---- head
HC = Vector((0, 0.0, 0.868)); HA, HB, HCz = 0.088, 0.086, 0.090
ball("Head", HC, (HA, HB, HCz), [SKIN], 48, 24)
for s, sd in ((1, "L"), (-1, "R")): ball(f"Ear.{sd}", (s * 0.088, 0.006, 0.858), (0.012, 0.016, 0.022), [SKIN, SKIN2], 16, 10, matfn=lambda c: 0)
ball("Hair", HC, (HA * 1.035, HB * 1.04, HCz * 1.03), [HAIR], 48, 24, keep=lambda c: (c.y > 0.012 and c.z > 0.806) or c.z > 0.935)
face = lambda x, z, lift=0.0: Vector((x, HC.y - HB * math.sqrt(max(0.02, 1 - (x / HA) ** 2 - ((z - HC.z) / HCz) ** 2)) - lift, z))
EZ, EX = 0.872, 0.036
ball("Nose", face(0, EZ - 0.014, 0.002), (0.011, 0.010, 0.010), [SKIN2], 16, 10)
fv, ff, fm = [], [], []
def disc(cx, cz, rx, rz, mi, lift, nseg=24):
    b = len(fv); fv.append(face(cx, cz, lift)); fv.extend(face(cx + rx * math.cos(2 * math.pi * i / nseg), cz + rz * math.sin(2 * math.pi * i / nseg), lift) for i in range(nseg))
    for i in range(nseg): ff.append((b, b + 1 + i, b + 1 + (i + 1) % nseg)); fm.append(mi)
def stroke(pts, w, mi, lift):
    b = len(fv); n = len(pts)
    for j, (px, pz) in enumerate(pts):
        ww = w * (0.35 + 0.65 * math.sin(math.pi * j / (n - 1)) ** 0.5)                   # tapered ends
        fv.append(face(px, pz + ww, lift)); fv.append(face(px, pz - ww, lift))
    for i in range(n - 1): ff.append((b + 2 * i, b + 2 * i + 1, b + 2 * i + 3, b + 2 * i + 2)); fm.append(mi)
smile = lambda x: 0.826 - 0.010 * (1 - (x / 0.024) ** 2)                                # the smile curve (z at x)
for s in (1, -1):
    disc(s * 0.058, EZ - 0.030, 0.013, 0.0085, 2, 0.001)
stroke([(x, smile(x)) for x in np.linspace(-0.024, 0.024, 15)], 0.0024, 0, 0.004)
fme = bpy.data.meshes.new("LimFace"); fme.from_pydata(fv, [], ff); [fme.materials.append(m) for m in (EYE, SHINE, CHEEK)]
for p, mi in zip(fme.polygons, fm): p.material_index = mi
fo = bpy.data.objects.new("Face", fme); S.collection.objects.link(fo); OBJ["Face"] = fo
# eyes and brows: a clear picture laid on the face behind the glasses (lim_face.py, after the teacher's eye sheet)
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import lim_face
from PIL import Image as PI
GR = 0.0275; eim = lim_face.eyes_image("open").transpose(PI.FLIP_TOP_BOTTOM); eimg = bpy.data.images.new("LimEyes", *eim.size, alpha=True); eimg.pixels.foreach_set((np.asarray(eim, dtype=np.float32) / 255.0).ravel()); eimg.pack()
EM = bpy.data.materials.new("LimEyesMat"); EM.use_nodes = True; nt = EM.node_tree; nt.nodes.clear(); tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = eimg; tx.extension = 'CLIP'
em_ = nt.nodes.new("ShaderNodeEmission"); tr_ = nt.nodes.new("ShaderNodeBsdfTransparent"); mx_ = nt.nodes.new("ShaderNodeMixShader"); out_ = nt.nodes.new("ShaderNodeOutputMaterial")
nt.links.new(tx.outputs["Color"], em_.inputs[0]); nt.links.new(tx.outputs["Alpha"], mx_.inputs[0]); nt.links.new(tr_.outputs[0], mx_.inputs[1]); nt.links.new(em_.outputs[0], mx_.inputs[2]); nt.links.new(mx_.outputs[0], out_.inputs[0])
bm = bmesh.new(); uvl = bm.loops.layers.uv.new("UV"); NXe, NZe = 48, 20; gridv = [[bm.verts.new(face((-1 + 2 * i / NXe) * lim_face.X0 * GR, EZ + (lim_face.Z0 + (lim_face.Z1 - lim_face.Z0) * j / NZe) * GR, 0.0020)) for i in range(NXe + 1)] for j in range(NZe + 1)]
for j in range(NZe):
    for i in range(NXe):
        f = bm.faces.new((gridv[j][i], gridv[j][i + 1], gridv[j + 1][i + 1], gridv[j + 1][i])); f.smooth = True
        for l, (ii, jj) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[uvl].uv = (ii / NXe, jj / NZe)
eme = bpy.data.meshes.new("LimEyes"); bm.to_mesh(eme); bm.free(); eme.materials.append(EM); eo = bpy.data.objects.new("Eyes", eme); S.collection.objects.link(eo); OBJ["Eyes"] = eo
# mouth: closed = nothing (all points on the smile line); 'Open' = the lower lip drops from the smile line
MN = 28; mv, mf, mm_, mopen = [], [], [], []
for li, (wf, drop, lift, tongue) in enumerate(((1.0, 0.024, 0.0025, False), (0.5, 0.0, 0.0032, True))):
    b = len(mv); pts0, pts1 = [], []
    for i in range(MN):
        t = 2 * math.pi * i / MN; x = 0.020 * wf * math.cos(t); sn = math.sin(t)
        pts0.append(face(x, smile(x) - 0.001, lift))
        if tongue: pts1.append(face(0.010 * math.cos(t), smile(0) - 0.018 + 0.0055 * sn, lift))
        else: pts1.append(face(x, smile(x) - 0.001 + (0.001 if sn > 0 else drop) * sn, lift))
    c0 = sum(pts0, Vector()) / MN; c1 = sum(pts1, Vector()) / MN; mv += [c0] + pts0; mopen += [c1] + pts1
    for i in range(MN): mf.append((b, b + 1 + i, b + 1 + (i + 1) % MN)); mm_.append(li)
mme = bpy.data.meshes.new("LimMouth"); mme.from_pydata(mv, [], mf); mme.materials.append(MIN); mme.materials.append(MTG)
for p, mi in zip(mme.polygons, mm_): p.material_index = mi
mo = bpy.data.objects.new("Mouth", mme); S.collection.objects.link(mo); OBJ["Mouth"] = mo; mo.shape_key_add(name="Basis"); ko = mo.shape_key_add(name="Open"); ko.value = 0.0
for i, c in enumerate(mopen): ko.data[i].co = c
# glasses: real round frames, bridge and side arms
GY = face(EX, EZ).y - 0.013
def tube(name, p0, p1, r, m): return capsule(name, p0, p1, r, r, [m], subsurf=0)
for s, sd in ((1, "L"), (-1, "R")):
    bm = bmesh.new(); seg, mseg, RR, rr = 40, 10, 0.0275, 0.0026
    vs = [[bm.verts.new(Vector((s * EX + (RR + rr * math.cos(2 * math.pi * j / mseg)) * math.cos(2 * math.pi * i / seg), GY + rr * math.sin(2 * math.pi * j / mseg), EZ + (RR + rr * math.cos(2 * math.pi * j / mseg)) * math.sin(2 * math.pi * i / seg)))) for j in range(mseg)] for i in range(seg)]
    for i in range(seg):
        for j in range(mseg): f = bm.faces.new((vs[i][j], vs[(i + 1) % seg][j], vs[(i + 1) % seg][(j + 1) % mseg], vs[i][(j + 1) % mseg])); f.smooth = True
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(f"Lens.{sd}"); bm.to_mesh(me); bm.free(); me.materials.append(FRAME)
    o = bpy.data.objects.new(f"GlassesRim.{sd}", me); S.collection.objects.link(o); OBJ[o.name] = o
    tube(f"GlassesArm.{sd}", Vector((s * (EX + 0.0275), GY, EZ + 0.004)), Vector((s * 0.090, 0.0, EZ + 0.004)), 0.0020, FRAME)
tube("GlassesBridge", Vector((-(EX - 0.0275), GY, EZ + 0.003)), Vector((EX - 0.0275, GY, EZ + 0.003)), 0.0022, FRAME)
# helmet: a dome whose poles sit over the ears, so the green stripes run front to back
KC = Vector((0, 0.004, 0.884)); KA, KB, KZ = 0.107, 0.118, 0.116; bm = bmesh.new(); NP, NT = 44, 40; TH0, TH1 = math.radians(13), math.radians(196); PH = math.radians(76); grid = []
for i in range(NP + 1):
    ph = -PH + 2 * PH * i / NP; row = []
    for j in range(NT + 1):
        th = TH0 + (TH1 - TH0) * j / NT; row.append(bm.verts.new(KC + Vector((KA * math.sin(ph), -KB * math.cos(ph) * math.cos(th), KZ * math.cos(ph) * math.sin(th)))))
    grid.append(row)
for i in range(NP):
    ph = abs(math.degrees(-PH + 2 * PH * (i + 0.5) / NP))
    for j in range(NT):
        f = bm.faces.new((grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1])); f.smooth = True
        f.material_index = 1 if (j < 3 or j >= NT - 2 or i < 2 or i >= NP - 2 or 9 < ph < 17 or 36 < ph < 44) else 0
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new("LimHelmet"); bm.to_mesh(me); bm.free(); me.materials.append(HELM); me.materials.append(GREEN)
hel = bpy.data.objects.new("Helmet", me); S.collection.objects.link(hel); OBJ["Helmet"] = hel; md = hel.modifiers.new("Thick", 'SOLIDIFY'); md.thickness = 0.008; md.offset = 1.0
# chin strap round the jaw, with a buckle
sp = [Vector((0.0905 * math.cos(t), -0.016, HC.z + 0.012 - 0.108 * math.sin(t))) for t in np.linspace(0.0, math.pi, 25)]
for k in range(len(sp) - 1): tube(f"Strap{k:02d}", sp[k], sp[k + 1], 0.0045, STRAP)
ball("StrapBuckle", (0, -0.020, HC.z + 0.012 - 0.108), (0.012, 0.007, 0.007), [STRAP], 12, 8)
# iced kopi in his left hand
cb = WR[1] + Vector((0.004, -0.010, -0.150))
lathe("KopiCup", [(cb.z, 0.022, 0.022), (cb.z + 0.012, 0.0235, 0.0235), (cb.z + 0.074, 0.031, 0.031), (cb.z + 0.080, 0.032, 0.032)], [KOPI], cx=cb.x, cy=cb.y, subsurf=0, fine=False)
ball("KopiLid", (cb.x, cb.y, cb.z + 0.080), (0.033, 0.033, 0.024), [LID], 24, 12, keep=lambda c: c.z > cb.z + 0.079)
tube("KopiStraw", Vector((cb.x - 0.006, cb.y, cb.z + 0.04)), Vector((cb.x + 0.034, cb.y - 0.030, cb.z + 0.128)), 0.0032, STRAW)
# ---- skeleton
ad = bpy.data.armatures.new("RIG"); rig = bpy.data.objects.new("RIG", ad); S.collection.objects.link(rig); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(name, h, t, parent=None):
    b = ad.edit_bones.new(name); b.head = h; b.tail = t; b.parent = ad.edit_bones[parent] if parent else None; return b
bone("hips", (0, 0, 0.44), (0, 0, 0.56)); bone("spine", (0, 0, 0.56), (0, 0, 0.79), "hips"); bone("head", (0, 0, 0.79), (0, 0, 0.96), "spine")
for s, sd in ((1, "L"), (-1, "R")):
    bone(f"arm.{sd}", SH[s], EL[s], "spine"); bone(f"forearm.{sd}", EL[s], WR[s], f"arm.{sd}"); bone(f"leg.{sd}", HP[s], HP[s].lerp(AN[s], 0.5), "hips"); bone(f"shin.{sd}", HP[s].lerp(AN[s], 0.5), AN[s], f"leg.{sd}")
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
def owner(n):
    sd = n[-1] if n[-2:] in (".L", ".R") else ""
    if n.startswith(("Sleeve", "UpperArm")): return f"arm.{sd}"
    if n.startswith(("Forearm", "Hand", "Thumb", "Finger")): return f"forearm.{sd}"
    if n.startswith("Kopi"): return "forearm.L"
    if n.startswith("Leg"): return f"leg.{sd}"
    if n.startswith(("Shin", "Shoe")): return f"shin.{sd}"
    if n.startswith(("Head", "Ear", "Hair", "Nose", "Face", "Mouth", "Glasses", "Helmet", "Strap", "Eyes")): return "head"
    if n == "Pelvis": return "hips"
    return "spine"
for n, o in OBJ.items():
    mw = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = owner(n); o.matrix_world = mw
bpy.context.view_layer.update()
allp = [o.matrix_world @ v.co for o in OBJ.values() for v in o.data.vertices]
print(f"MEASURED height {min(p.z for p in allp):.3f} to {max(p.z for p in allp):.3f}; width {min(p.x for p in allp):.3f} to {max(p.x for p in allp):.3f}; pieces {len(OBJ)}; bones {[b.name for b in ad.bones]}")
bpy.ops.wm.save_as_mainfile(filepath=a[1])
# ---- pictures: four views at rest, a waving talking pose, and the face
from PIL import Image, ImageDraw
cam = S.camera; cam.data.type = 'ORTHO'; S.cycles.samples = 32; ims = []
def shot(ang, scale, cz, w, h, cx=0.0):
    t = math.radians(ang); cam.data.ortho_scale = scale; cam.location = (cx + math.sin(t) * 5, -math.cos(t) * 5, cz); cam.rotation_euler = (math.radians(90), 0, t)
    S.render.resolution_x = w; S.render.resolution_y = h; S.render.filepath = "/home/user/render_scratch/lim/_l.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
for ang in (0, 40, 90, 180): shot(ang, 1.12, 0.5, 520, 800)
def turn(bname, axis, deg):
    pb = rig.pose.bones[bname]; M = pb.matrix.copy(); h = M.translation.copy()
    pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, axis) @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
turn("arm.R", Y, 150); turn("forearm.R", Y, 25); turn("arm.L", Y, -12); turn("forearm.L", X, 35); turn("head", Y, -6); turn("leg.L", X, -14); turn("shin.L", X, 18); turn("leg.R", X, 12); ko.value = 0.8
shot(20, 1.12, 0.5, 620, 800); shot(0, 0.36, 0.875, 720, 800)
row1 = ims; ims = []
for b in rig.pose.bones: b.matrix_basis = Matrix()
bpy.context.view_layer.update(); ko.value = 0.0; S.cycles.samples = 24
for st in lim_face.STATES:
    lim_face.set_eyes(st); ko.value = 0.7 if st in ("surprised", "happy") else 0.0; shot(12 if st in ("left", "sad") else -12 if st == "right" else 0, 0.30, 0.872, 380, 380); ImageDraw.Draw(ims[-1]).text((8, 6), st, fill=(40, 40, 40))
lim_face.set_eyes("open"); ko.value = 0.0; bpy.data.images["LimEyes"].pack(); bpy.ops.wm.save_as_mainfile(filepath=a[1])
sh = Image.new("RGB", (max(sum(i.width for i in row1), 380 * 9), 800 + 380), (226, 226, 226)); x = 0
for i in row1: sh.paste(i, (x, 0)); x += i.width
for k, i in enumerate(ims): sh.paste(i, (k * 380, 800))
sh.save(a[2], quality=90)
