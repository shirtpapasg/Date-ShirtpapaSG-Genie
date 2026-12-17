"""Uncle Lim's bicycle, after the teacher's paintings (ep2/ref/lim/lim_side.png, lim_front.png): dark grey city bike, wicker
front basket with his iced kopi, bell, front lamp, brown saddle, mudguards. Sized for the 1-unit-tall Uncle Lim.
The bike points along -Y. Moving parts hang on empties: BIKE (whole bike), BIKE_Steer (bars, fork, front wheel, basket),
BIKE_FrontWheel, BIKE_RearWheel (spin about X), BIKE_Crank (spin about X), BIKE_Pedal.L/R (counter-turn to stay level).
Usage: python3 -I props/bike_build.py -- LIGHTS.blend OUT.blend OUT.jpg"""
import bpy, sys, math, bmesh
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.open_mainfile(filepath=a[0], use_scripts=False); S = bpy.context.scene
for o in list(bpy.data.objects):
    if o.type not in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def mat(name, rgb, rough=0.5, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[lin(v) for v in rgb], 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal; return m
FRAME = mat("BikeFrame", (0.30, 0.33, 0.37), 0.4); TYRE = mat("BikeTyre", (0.13, 0.13, 0.15), 0.8); STEEL = mat("BikeSteel", (0.78, 0.80, 0.84), 0.3, 0.6); SADDLE = mat("BikeSaddle", (0.50, 0.32, 0.20), 0.6)
GRIP = mat("BikeGrip", (0.16, 0.16, 0.18), 0.8); LAMP = mat("BikeLamp", (1.0, 0.93, 0.62), 0.3); KOPI = mat("KopiDrink", (0.50, 0.30, 0.18), 0.3); LID = mat("KopiLid", (0.93, 0.95, 0.96), 0.2); STRAW = mat("KopiStraw", (0.80, 0.20, 0.20))
LAMP.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (1, 0.85, 0.4, 1); LAMP.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 0.6
WICK = bpy.data.materials.new("BikeBasket"); WICK.use_nodes = True; nt = WICK.node_tree; bk = nt.nodes.new("ShaderNodeTexBrick"); tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (60, 60, 60)
nt.links.new(tc.outputs["Object"], mp.inputs[0]); nt.links.new(mp.outputs[0], bk.inputs[0]); bk.inputs["Color1"].default_value = (lin(0.78), lin(0.56), lin(0.30), 1); bk.inputs["Color2"].default_value = (lin(0.70), lin(0.48), lin(0.24), 1); bk.inputs["Mortar"].default_value = (lin(0.40), lin(0.25), lin(0.12), 1)
bk.inputs["Mortar Size"].default_value = 0.03; nt.links.new(bk.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"]); nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.9
MATS = [FRAME, TYRE, STEEL, SADDLE, GRIP, LAMP, WICK, KOPI, LID, STRAW]; MI = {m.name: i for i, m in enumerate(MATS)}
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
def tube(bm, p0, p1, r, m, n=14, r1=None):
    p0, p1 = Vector(p0), Vector(p1); d = (p1 - p0).normalized(); ux = d.cross(Z).normalized() if abs(d.dot(Z)) < 0.95 else d.cross(X).normalized(); uy = d.cross(ux).normalized(); r1 = r if r1 is None else r1
    A = [bm.verts.new(p0 + (ux * math.cos(2 * math.pi * i / n) + uy * math.sin(2 * math.pi * i / n)) * r) for i in range(n)]; B = [bm.verts.new(p1 + (ux * math.cos(2 * math.pi * i / n) + uy * math.sin(2 * math.pi * i / n)) * r1) for i in range(n)]
    fs = [bm.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i])) for i in range(n)] + [bm.faces.new(A[::-1]), bm.faces.new(B)]
    for f in fs: f.material_index = MI[m.name]; f.smooth = True
def ring(bm, c, R, r, m, a0=0.0, a1=2 * math.pi, seg=48, n=10, flat=1.0):
    """A torus (or an arc of one) in the YZ plane round centre c: angle 0 = towards -Y (front), 90 deg = up."""
    c = Vector(c); full = abs(a1 - a0 - 2 * math.pi) < 1e-6; rows = []
    for i in range(seg if full else seg + 1):
        t = a0 + (a1 - a0) * i / seg; rad = Vector((0, -math.cos(t), math.sin(t)))
        rows.append([bm.verts.new(c + rad * (R + r * math.cos(2 * math.pi * j / n)) + X * (r * flat * math.sin(2 * math.pi * j / n))) for j in range(n)])
    for i in range(len(rows) if full else len(rows) - 1):
        for j in range(n):
            f = bm.faces.new((rows[i][j], rows[(i + 1) % len(rows)][j], rows[(i + 1) % len(rows)][(j + 1) % n], rows[i][(j + 1) % n])); f.material_index = MI[m.name]; f.smooth = True
def ball(bm, c, r, m, keep=None):
    g = bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=1.0)['verts']
    for v in g: v.co = Vector((c[0] + v.co.x * r[0], c[1] + v.co.y * r[1], c[2] + v.co.z * r[2]))
    fs = {f for v in g for f in v.link_faces}
    for f in fs: f.material_index = MI[m.name]; f.smooth = True
    if keep: bmesh.ops.delete(bm, geom=[v for v in g if not keep(v.co)], context='VERTS')
def box(bm, c, s, m):
    g = bmesh.ops.create_cube(bm, size=1.0)['verts']
    for v in g: v.co = Vector((c[0] + v.co.x * s[0], c[1] + v.co.y * s[1], c[2] + v.co.z * s[2]))
    for f in {f for v in g for f in v.link_faces}: f.material_index = MI[m.name]
def obj(name, build, origin, parent):
    bm = bmesh.new(); build(bm)
    for v in bm.verts: v.co -= Vector(origin)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in MATS: me.materials.append(m)
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o); o.location = Vector(origin) - (Vector(parent.location) if parent else Vector()); o.parent = parent; return o
def empty(name, loc, parent=None):
    e = bpy.data.objects.new(name, None); S.collection.objects.link(e); e.empty_display_size = 0.05; e.parent = parent
    e.location = Vector(loc) - (Vector(WORLD[parent.name]) if parent else Vector()); WORLD[name] = Vector(loc); return e
WORLD = {}
# ---- measures (Lim is 1 unit tall; hip 0.435 above his soles, arm 0.25 long)
WR, TR = 0.160, 0.020; AX_R = Vector((0, 0.30, WR + TR)); AX_F = Vector((0, -0.27, WR + TR)); BB = Vector((0, 0.02, 0.17)); CRANK = 0.080
ST = Vector((0, 0.125, 0.415)); SEAT = Vector((0, 0.135, 0.445)); HT = Vector((0, -0.130, 0.560)); HB = Vector((0, -0.150, 0.440)); GRIPS = {s: Vector((s * 0.150, -0.070, 0.610)) for s in (1, -1)}
BIKE = empty("BIKE", (0, 0, 0)); STEER = empty("BIKE_Steer", HB, BIKE); FW = empty("BIKE_FrontWheel", AX_F, STEER); RW = empty("BIKE_RearWheel", AX_R, BIKE); CR = empty("BIKE_Crank", BB, BIKE)
PED = {sd: empty(f"BIKE_Pedal.{sd}", BB + Vector((s * 0.075, 0, -s * CRANK)), CR) for s, sd in ((1, "L"), (-1, "R"))}       # left pedal down, right pedal up at rest
def wheel(c):
    def b(bm):
        ring(bm, c, WR, TR, TYRE); ring(bm, c, WR - 0.020, 0.007, STEEL); tube(bm, c - X * 0.022, c + X * 0.022, 0.012, STEEL)
        for i in range(14):
            t = 2 * math.pi * i / 14; tube(bm, c + X * (0.015 if i % 2 else -0.015), c + Vector((0, -math.cos(t), math.sin(t))) * (WR - 0.022), 0.0017, STEEL, 6)
    return b
obj("Bike_FrontWheel", wheel(AX_F), AX_F, None).parent = FW; bpy.data.objects["Bike_FrontWheel"].location = (0, 0, 0)
obj("Bike_RearWheel", wheel(AX_R), AX_R, None).parent = RW; bpy.data.objects["Bike_RearWheel"].location = (0, 0, 0)
def frame(bm):
    tube(bm, BB, ST, 0.013, FRAME); tube(bm, ST, SEAT, 0.009, STEEL); tube(bm, BB.lerp(ST, 0.80), HT.lerp(HB, 0.25), 0.012, FRAME); tube(bm, HB.lerp(HT, 0.1), BB, 0.014, FRAME)
    for s in (1, -1):
        tube(bm, BB + X * s * 0.012, AX_R + X * s * 0.028, 0.008, FRAME); tube(bm, BB.lerp(ST, 0.86) + X * s * 0.008, AX_R + X * s * 0.028, 0.007, FRAME)
        tube(bm, AX_R + X * s * 0.028 + Vector((0, 0, 0)), AX_R + X * s * 0.028 + Vector((0, 0.02, WR + 0.036)), 0.004, STEEL, 8)      # mudguard stay
    tube(bm, HB, HT, 0.017, FRAME); ball(bm, SEAT + Vector((0, 0.012, 0.016)), (0.052, 0.092, 0.022), SADDLE); ring(bm, AX_R, WR + TR + 0.014, 0.012, FRAME, math.radians(35), math.radians(200), flat=2.2)
    tube(bm, BB - X * 0.045, BB + X * 0.045, 0.010, STEEL); tube(bm, BB + X * 0.030, BB + X * 0.036, 0.046, STEEL, 24)                  # axle housing and chainring
obj("Bike_Frame", frame, (0, 0, 0), BIKE)
def steer(bm):
    top = HT + Vector((0, 0.004, 0.045)); tube(bm, HT, top, 0.010, STEEL)
    for s in (1, -1):
        tube(bm, top, top + Vector((s * 0.06, 0.0, 0.0)), 0.009, STEEL); tube(bm, top + Vector((s * 0.06, 0, 0)), GRIPS[s] - X * s * 0.05, 0.009, STEEL); tube(bm, GRIPS[s] - X * s * 0.05, GRIPS[s] + X * s * 0.015, 0.014, GRIP)
        tube(bm, HB + X * s * 0.012, AX_F + X * s * 0.028, 0.009, FRAME)
        tube(bm, AX_F + X * s * 0.028, AX_F + Vector((s * 0.028, -0.10, WR + 0.02)), 0.004, STEEL, 8)
    ring(bm, AX_F, WR + TR + 0.014, 0.012, FRAME, math.radians(-10), math.radians(150), flat=2.2)
    ball(bm, HB + Vector((0, -0.045, 0.010)), (0.024, 0.020, 0.024), LAMP); tube(bm, HB + Vector((0, -0.005, 0.01)), HB + Vector((0, -0.040, 0.010)), 0.016, STEEL)
    ball(bm, GRIPS[-1] + Vector((0.075, 0.0, 0.022)), (0.019, 0.019, 0.015), STEEL)                                                 # the bell
    bc = Vector((0, -0.285, 0.555)); bw, bd, bh, t = 0.26, 0.17, 0.125, 0.008                                                      # the wicker basket (open top)
    box(bm, bc + Vector((0, 0, -bh / 2)), (bw, bd, t), WICK)
    for s in (1, -1): box(bm, bc + Vector((s * bw / 2, 0, 0)), (t, bd, bh), WICK); box(bm, bc + Vector((0, s * bd / 2, 0)), (bw, t, bh), WICK)
    ring_c = bc + Vector((0, 0, bh / 2))
    for s in (1, -1): tube(bm, ring_c + Vector((-bw / 2, s * bd / 2, 0)), ring_c + Vector((bw / 2, s * bd / 2, 0)), 0.007, WICK); tube(bm, ring_c + Vector((s * bw / 2, -bd / 2, 0)), ring_c + Vector((s * bw / 2, bd / 2, 0)), 0.007, WICK)
    tube(bm, HT + Vector((0, -0.01, 0.0)), bc + Vector((0, bd / 2, 0.0)), 0.006, STEEL, 8)
    kc = bc + Vector((0.07, 0.0, -bh / 2 + 0.006)); tube(bm, kc, kc + Z * 0.085, 0.024, KOPI, 20, 0.033); ball(bm, kc + Z * 0.085, (0.034, 0.034, 0.024), LID, keep=lambda c: c.z > kc.z + 0.084)
    tube(bm, kc + Vector((-0.006, 0, 0.05)), kc + Vector((0.022, -0.006, 0.150)), 0.0032, STRAW, 8)
obj("Bike_Steer", steer, HB, None).parent = STEER; bpy.data.objects["Bike_Steer"].location = (0, 0, 0)
def crank(bm):
    for s in (1, -1): tube(bm, BB + X * s * 0.047, BB + Vector((s * 0.047, 0, -s * CRANK)), 0.007, STEEL); tube(bm, BB + Vector((s * 0.047, 0, -s * CRANK)), BB + Vector((s * 0.075, 0, -s * CRANK)), 0.005, STEEL)
obj("Bike_Crank", crank, BB, None).parent = CR; bpy.data.objects["Bike_Crank"].location = (0, 0, 0)
for s, sd in ((1, "L"), (-1, "R")):
    pc = BB + Vector((s * 0.085, 0, -s * CRANK)); o = obj(f"Bike_Pedal.{sd}", lambda bm, pc=pc: box(bm, pc, (0.055, 0.070, 0.014), GRIP), WORLD[f"BIKE_Pedal.{sd}"], None); o.parent = PED[sd]; o.location = (0, 0, 0)
BIKE["grip_L"] = GRIPS[1][:]; BIKE["grip_R"] = GRIPS[-1][:]; BIKE["seat_top"] = (SEAT + Vector((0, 0.012, 0.038)))[:]; BIKE["crank_len"] = CRANK; BIKE["pedal_x"] = 0.085; BIKE["bb"] = BB[:]
bpy.context.view_layer.update(); P = [o.matrix_world @ v.co for o in bpy.data.objects if o.type == 'MESH' for v in o.data.vertices]
print(f"MEASURED bike length {min(p.y for p in P):.3f} to {max(p.y for p in P):.3f}, height {min(p.z for p in P):.3f} to {max(p.z for p in P):.3f}, width {min(p.x for p in P):.3f} to {max(p.x for p in P):.3f}")
bpy.ops.wm.save_as_mainfile(filepath=a[1])
from PIL import Image
cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.15; S.cycles.samples = 32; S.render.resolution_x = 760; S.render.resolution_y = 560; ims = []
for ang, el in ((90, 0), (40, 12), (0, 0), (150, 15)):
    t = math.radians(ang); e = math.radians(el); cam.location = (math.sin(t) * 5 * math.cos(e), -math.cos(t) * 5 * math.cos(e), 0.36 + 5 * math.sin(e)); cam.rotation_euler = (math.radians(90) - e, 0, t)
    S.render.filepath = "/home/user/render_scratch/lim/_b.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (760 * 4, 560)); [sh.paste(im, (i * 760, 0)) for i, im in enumerate(ims)]; sh.save(a[2], quality=90)
