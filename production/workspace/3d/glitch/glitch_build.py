"""Build GLITCH in 3D from the teacher's v3 paintings (ep2/ref/glitch): round white body, big dark screen with a pale frame,
green band, green ear discs, antenna with a green ball, thin tube arms with green ball hands, short stem and one grey ball wheel.
Sizes are taken from the published drawing code (adv_s1ep02/glitch3.js: 507 units from wheel bottom to antenna top = 1 unit here).
The screen shows his face (glitch_face.py, the same faces as the published episode); a 'v0.3' sticker sits on the band. Separate smooth pieces ride on a skeleton
(body, antenna, arm.L/R, forearm.L/R, wheel), so the arms and antenna move. Faces -Y, its left is +X.
Usage: python3 -I glitch_build.py -- LIGHTS.blend OUT.blend OUT.jpg"""
import bpy, sys, math, bmesh
import numpy as np
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.open_mainfile(filepath=a[0], use_scripts=False); S = bpy.context.scene
for o in list(bpy.data.objects):
    if o.type not in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def mat(name, rgb, rough=0.45):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[lin(v) for v in rgb], 1); b.inputs["Roughness"].default_value = rough; return m
WHITE = mat("GlitchWhite", (0.96, 0.97, 0.99)); GREEN = mat("GlitchGreen", (0.24, 0.78, 0.66)); DARK = mat("GlitchWheel", (0.36, 0.40, 0.47), 0.3)
SCREEN = mat("GlitchScreen", (0.07, 0.21, 0.26), 0.12); FRAME = mat("GlitchFrame", (0.80, 0.85, 0.91), 0.4); LINE = mat("GlitchLine", (0.12, 0.17, 0.26), 0.5)
OBJ = {}; X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
def finish(name, bm, mats):
    for f in bm.faces: f.smooth = True
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o); OBJ[name] = o; return o
def ball(name, c, r, m, seg=48, rings=32, keep=None):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=1.0)
    for v in bm.verts: v.co = Vector((c[0] + v.co.x * r[0], c[1] + v.co.y * r[1], c[2] + v.co.z * r[2]))
    if keep: bmesh.ops.delete(bm, geom=[v for v in bm.verts if not keep(v.co)], context='VERTS')
    return finish(name, bm, [m])
def tube(name, p0, p1, r, m, n=20, caps=True):
    d = (p1 - p0).normalized(); ux = d.cross(Y).normalized() if abs(d.dot(Y)) < 0.9 else d.cross(X).normalized(); uy = d.cross(ux).normalized(); bm = bmesh.new(); R = []
    cs = ([(p0 - d * r * math.cos(t), r * math.sin(t)) for t in np.radians((15, 45, 70))] if caps else []) + [(p0.lerp(p1, f), r) for f in (0, 0.5, 1)] + ([(p1 + d * r * math.cos(t), r * math.sin(t)) for t in np.radians((70, 45, 15))] if caps else [])
    for c, rr in cs: R.append([bm.verts.new(c + (ux * math.cos(2 * math.pi * i / n) + uy * math.sin(2 * math.pi * i / n)) * rr) for i in range(n)])
    for k in range(len(R) - 1):
        for i in range(n): bm.faces.new((R[k][i], R[k][(i + 1) % n], R[k + 1][(i + 1) % n], R[k + 1][i]))
    bm.faces.new(R[0][::-1]); bm.faces.new(R[-1]); return finish(name, bm, [m])
# ---- measured from glitch_v3idle.png (pixels / 1027 px full height), see the printout
U = lambda px: px / 507.0; ZU = lambda y: (588 - y) / 507.0          # the show's units -> ours
BC = Vector((0, 0, ZU(323))); BA, BB, BZ = U(162), U(152), U(163)
ball("Body", BC, (BA, BB, BZ), WHITE, 64, 48)
bm = bmesh.new(); NB = 128; rows = []                       # the band: a smooth ring that dips at the front, as drawn
for i in range(NB):
    ph = 2 * math.pi * i / NB; dip = 0.085 * ((1 + math.cos(ph)) / 2) ** 1.5; row = []
    for k in range(7):
        z = ZU(410) - 0.004 + (ZU(384) + 0.012 - ZU(410)) * k / 6 - dip; r = math.sqrt(max(0.0, 1 - ((z - BC.z) / BZ) ** 2)) * 1.022 + (0.006 if 0 < k < 6 else 0.0)
        row.append(bm.verts.new(Vector((BA * r * math.sin(ph), -BB * r * math.cos(ph), z))))
    rows.append(row)
for i in range(NB):
    for k in range(6): bm.faces.new((rows[i][k], rows[(i + 1) % NB][k], rows[(i + 1) % NB][k + 1], rows[i][k + 1]))
finish("Band", bm, [GREEN])
surf = lambda x, z, lift: Vector((x, BC.y - BB * math.sqrt(max(0.02, 1 - (x / BA) ** 2 - ((z - BC.z) / BZ) ** 2)) - lift, z))
def panel(name, hw, hh, cz, lift, m, n=4.0, rings=10, seg=72):
    bm = bmesh.new(); uvl = bm.loops.layers.uv.new("UV"); c = bm.verts.new(surf(0, cz, lift)); R = []
    for r in range(1, rings + 1):
        f = r / rings; row = []
        for i in range(seg):
            t = 2 * math.pi * i / seg; cx_ = math.copysign(abs(math.cos(t)) ** (2 / n), math.cos(t)); sz_ = math.copysign(abs(math.sin(t)) ** (2 / n), math.sin(t))
            row.append(bm.verts.new(surf(hw * f * cx_, cz + hh * f * sz_, lift)))
        R.append(row)
    for i in range(seg): bm.faces.new((c, R[0][i], R[0][(i + 1) % seg]))
    for r in range(rings - 1):
        for i in range(seg): bm.faces.new((R[r][i], R[r + 1][i], R[r + 1][(i + 1) % seg], R[r][(i + 1) % seg]))
    for f in bm.faces:
        for l in f.loops: l[uvl].uv = ((l.vert.co.x + hw) / (2 * hw), (l.vert.co.z - cz + hh) / (2 * hh))
    return finish(name, bm, [m])
VZ = ZU(294)
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import glitch_face
from PIL import Image as PI, ImageDraw as PD
def imgmat(name, pil, emit=0.0, rough=0.2):
    im = pil.transpose(PI.FLIP_TOP_BOTTOM).convert("RGBA"); img = bpy.data.images.new(name, *im.size); img.pixels.foreach_set((np.asarray(im, dtype=np.float32) / 255.0).ravel()); img.pack()
    m = bpy.data.materials.new(name + "Mat"); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = img; tx.extension = 'EXTEND'
    nt.links.new(tx.outputs["Color"], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    if emit: nt.links.new(tx.outputs["Color"], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = emit
    return m
panel("ScreenEdge", U(120) + 0.010, U(88) + 0.010, VZ, 0.004, LINE); panel("ScreenFrame", U(120), U(88), VZ, 0.008, FRAME)
panel("Screen", U(106), U(76), VZ, 0.012, imgmat("GlitchFace", glitch_face.face_image("happy"), emit=1.0, rough=0.15))
st = PI.new("RGB", (552, 204), (32, 48, 71)); sd_ = PD.Draw(st); sd_.rounded_rectangle((18, 18, 534, 186), radius=54, fill=(255, 226, 122)); sd_.text((276, 150), "v0.3", font=glitch_face._font(26), fill=(32, 48, 71), anchor="ms")
panel("Sticker", U(46), U(17), ZU(452), 0.016, imgmat("GlitchSticker", st, rough=0.6), n=6.0)
for s, sd in ((1, "L"), (-1, "R")):
    ball(f"Ear.{sd}", (s * U(154), 0.0, ZU(296)), (U(26), U(34), U(40)), GREEN, 32, 20)
    ball(f"EarInner.{sd}", (s * (U(154) + 0.030), 0.0, ZU(296)), (0.026, U(20), U(25)), mat(f"GlitchEarLight.{sd}", (0.55, 0.90, 0.80)), 24, 16)
tube("AntennaStem", Vector((0, 0, ZU(168))), Vector((0, 0, ZU(112))), 0.011, WHITE); bulb = ball("AntennaBall", (0, 0, ZU(100)), (U(19), U(19), U(19)), mat("GlitchBulb", (0.24, 0.78, 0.66)), 32, 20)
bb = bulb.data.materials[0].node_tree.nodes["Principled BSDF"]; bb.inputs["Emission Color"].default_value = (lin(0.72), 1.0, lin(0.94), 1); bb.inputs["Emission Strength"].default_value = 0.25   # the glowing bulb
tube("Stem", Vector((0, 0, ZU(520))), Vector((0, 0, ZU(476))), U(28), WHITE, 32); ball("Wheel", (0, 0, ZU(548)), (U(40), U(40), U(40)), DARK, 48, 32)
SH = {s: Vector((s * U(138), 0.0, ZU(360))) for s in (1, -1)}; EL = {s: Vector((s * U(180), 0.0, ZU(400))) for s in (1, -1)}; HN = {s: Vector((s * U(176), -0.010, ZU(448))) for s in (1, -1)}
for s, sd in ((1, "L"), (-1, "R")):
    ball(f"Shoulder.{sd}", SH[s], (0.030, 0.030, 0.030), WHITE, 24, 16); tube(f"UpperArm.{sd}", SH[s], EL[s], 0.021, WHITE); ball(f"Elbow.{sd}", EL[s], (0.021, 0.021, 0.021), WHITE, 20, 12); tube(f"Forearm.{sd}", EL[s], HN[s], 0.021, WHITE, caps=False)   # plain cylinder: it stretches cleanly
    ball(f"Hand.{sd}", HN[s], (U(27), U(27), U(27)), GREEN, 32, 20)
# ---- skeleton
ad = bpy.data.armatures.new("RIG"); rig = bpy.data.objects.new("RIG", ad); S.collection.objects.link(rig); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(name, h, t, parent=None):
    b = ad.edit_bones.new(name); b.head = h; b.tail = t; b.parent = ad.edit_bones[parent] if parent else None
bone("body", (0, 0, 0.21), (0, 0, ZU(168))); bone("antenna", (0, 0, ZU(168)), (0, 0, ZU(100)), "body"); bone("wheel", (0, 0, ZU(548)), (0, 0, 0.17), "body")
for s, sd in ((1, "L"), (-1, "R")):
    bone(f"arm.{sd}", SH[s], EL[s], "body"); bone(f"forearm.{sd}", EL[s], HN[s], f"arm.{sd}"); bone(f"hand.{sd}", HN[s], HN[s] + (HN[s] - EL[s]).normalized() * 0.05, f"forearm.{sd}")
    ad.edit_bones[f"hand.{sd}"].inherit_scale = 'NONE'            # the tube arms can stretch (as in the paintings) while the ball hands keep their size
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
def owner(n):
    sd = n[-1] if n[-2:] in (".L", ".R") else ""
    if n.startswith(("UpperArm", "Elbow")): return f"arm.{sd}"
    if n.startswith("Forearm"): return f"forearm.{sd}"
    if n.startswith("Hand"): return f"hand.{sd}"
    if n.startswith("Antenna"): return "antenna"
    if n == "Wheel": return "wheel"
    return "body"
for n, o in OBJ.items(): mw = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = owner(n); o.matrix_world = mw
bpy.context.view_layer.update(); P = [o.matrix_world @ v.co for o in OBJ.values() for v in o.data.vertices]
print(f"MEASURED height {min(p.z for p in P):.3f} to {max(p.z for p in P):.3f}; width {min(p.x for p in P):.3f} to {max(p.x for p in P):.3f} (painting: 826/1027 = {826/1027:.3f} wide); pieces {len(OBJ)}; bones {[b.name for b in ad.bones]}")
bpy.ops.wm.save_as_mainfile(filepath=a[1])
from PIL import Image, ImageDraw
cam = S.camera; cam.data.type = 'ORTHO'; S.cycles.samples = 32; ims = []
def shot(ang, w=560):
    t = math.radians(ang); cam.data.ortho_scale = 1.18 * w / 560; cam.location = (math.sin(t) * 5, -math.cos(t) * 5, 0.52); cam.rotation_euler = (math.radians(90), 0, t)
    S.render.resolution_x = w; S.render.resolution_y = 760; S.render.filepath = "/home/user/render_scratch/glitch/_g.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
for ang in (0, 40, 90, 180): shot(ang)
def turn(bname, axis, deg):
    pb = rig.pose.bones[bname]; M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, axis) @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
def stretch(bname, k): rig.pose.bones[bname].scale = (1, k, 1); bpy.context.view_layer.update()
for sd, g in (("L", -1), ("R", 1)): stretch(f"forearm.{sd}", 8.0); turn(f"arm.{sd}", Y, g * 52); turn(f"forearm.{sd}", Y, g * 148)
turn("antenna", Y, 12); shot(0, 760)       # arms up, like glitch_v3up
for b in rig.pose.bones: b.matrix_basis = Matrix(); b.scale = (1, 1, 1)
bpy.context.view_layer.update(); row1 = ims; ims = []
cam.data.ortho_scale = 0.80; S.render.resolution_x = 400; S.render.resolution_y = 380; S.cycles.samples = 24
for lab, kw in (("happy", {}), ("talk", dict(face="talk", m=2)), ("oops", dict(face="oops", head="...")), ("proud", dict(face="proud")), ("curious", dict(face="curious", head="?")), ("sad", dict(face="sad")), ("surprised", dict(face="surprised", head="!")), ("think", dict(face="think")), ("sleepy", dict(face="sleepy"))):
    glitch_face.set_face(**({"face": lab} | kw)); t = math.radians(18 if lab in ("curious", "think") else 0)
    cam.location = (math.sin(t) * 5, -math.cos(t) * 5, 0.56); cam.rotation_euler = (math.radians(90), 0, t); bpy.ops.render.render(write_still=True)
    im = Image.open(S.render.filepath).convert("RGB"); ImageDraw.Draw(im).text((10, 6), lab, fill=(40, 40, 40), font=glitch_face._font(4)); ims.append(im)
glitch_face.set_face("happy"); bpy.data.images["GlitchFace"].pack(); bpy.ops.wm.save_as_mainfile(filepath=a[1])
W1 = sum(i.width for i in row1); sh = Image.new("RGB", (max(W1, 400 * 9), 760 + 380), (226, 226, 226)); x = 0
for i in row1: sh.paste(i, (x, 0)); x += i.width
for k, i in enumerate(ims): sh.paste(i, (k * 400, 760))
sh.save(a[2], quality=90)
