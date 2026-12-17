"""Props for Adventure S1 EP4 "The Monster in the Flood", built here from simple shapes (no credits). Each prop is saved
as its own .blend under one parent empty named after it, with its real size in metres, and rendered once.
Usage: python3 -I ep4_props.py OUTDIR [names]"""
import bpy, sys, os, math, random, bmesh
from mathutils import Vector
out = sys.argv[sys.argv.index(next(a for a in sys.argv if a.endswith("ep4_props.py"))) + 1]; only = sys.argv[-1].split(",") if not sys.argv[-1] == out else None; os.makedirs(out, exist_ok=True)
def M(name, rgb, rough=0.7, emit=None, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if emit: b.inputs["Emission Color"].default_value = (*emit[0], 1); b.inputs["Emission Strength"].default_value = emit[1]
    return m
def box(c, s, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = s; o.rotation_euler = [math.radians(a) for a in rot]; o.data.materials.append(m); return o
def cyl(c, r, h, m, rot=(0, 0, 0), seg=24, caps=True, r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r, radius2=r if r2 is None else r2, depth=h, location=c, end_fill_type='NGON' if caps else 'NOTHING'); o = bpy.context.object; o.rotation_euler = [math.radians(a) for a in rot]; o.data.materials.append(m); return o
def sph(c, r, m, seg=24):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=1, location=c); o = bpy.context.object; o.scale = r if hasattr(r, "__len__") else (r, r, r); o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
def text(s, c, size, m, rot=(90, 0, 0), ext=0.004):
    bpy.ops.object.text_add(location=c); o = bpy.context.object; o.data.body = s; o.data.size = size; o.data.align_x = 'CENTER'; o.data.align_y = 'CENTER'; o.data.extrude = ext; o.rotation_euler = [math.radians(a) for a in rot]; bpy.ops.object.convert(target='MESH'); o.data.materials.append(m); return o
def bolt(c, s, m, rot=(90, 0, 0), th=0.004):
    P = [(0.15, 1.0), (-0.45, 0.05), (-0.05, 0.05), (-0.25, -1.0), (0.45, 0.2), (0.05, 0.2), (0.35, 1.0)]; bm = bmesh.new(); vs = [bm.verts.new((x * s, y * s, 0)) for x, y in P]; f = bm.faces.new(vs); r = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, 0, th), verts=[v for v in r["geom"] if isinstance(v, bmesh.types.BMVert)])
    me = bpy.data.meshes.new("Bolt"); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new("Bolt", me); bpy.context.scene.collection.objects.link(o); o.location = c; o.rotation_euler = [math.radians(a) for a in rot]; me.materials.append(m); return o
random.seed(4)
def nest():
    mud = M("Mud", (0.20, 0.13, 0.08), 0.95); o = sph((0, 0, 0), (0.95, 0.95, 0.55), mud, 48); bm = bmesh.new(); bm.from_mesh(o.data)
    for v in bm.verts:
        r = math.hypot(v.co.x, v.co.y); v.co.z -= 0.22 * max(0, 1 - r / 0.42) ** 2 if v.co.z > 0 else 0                 # a shallow hollow on top for the eggs
        v.co.z += 0.05 * math.sin(7 * v.co.x + 1) * math.cos(6 * v.co.y); v.co.x *= 1 + 0.06 * math.sin(5 * v.co.y); 
        if v.co.z < 0: v.co.z = 0
    bm.to_mesh(o.data); bm.free(); o.name = "Mound"; res = [o]
    for i in range(70):                                                                 # leaf litter and twigs pressed into the mud
        a = random.uniform(0, 6.283); r = random.uniform(0.25, 0.92); z = 0.55 * math.sqrt(max(0, 1 - r * r / 0.9)) * 0.95 + 0.01; lm = M("Leaf%d" % i, random.choice([(0.25, 0.30, 0.10), (0.35, 0.24, 0.08), (0.42, 0.33, 0.12), (0.18, 0.24, 0.09)]), 0.9)
        l = sph((r * math.cos(a), r * math.sin(a), z), (random.uniform(0.05, 0.09), random.uniform(0.02, 0.035), 0.006), lm, 10); l.rotation_euler = (random.uniform(-0.5, 0.5), random.uniform(-0.6, 0.6) - 0.5 * r, random.uniform(0, 6.283)); l.name = "Leaf_%02d" % i; res.append(l)
    shell = M("EggShell", (0.93, 0.91, 0.84), 0.55); k = 0
    for ring, n, rr in ((0, 1, 0.0), (1, 6, 0.13), (2, 9, 0.27)):
        for j in range(n):
            a = 6.283 * j / n + ring; k += 1; e = sph((rr * math.cos(a), rr * math.sin(a), 0.335 + 0.05 * (rr / 0.27) ** 2 + 0.03), (0.045, 0.045, 0.065), shell, 20); e.rotation_euler = (random.uniform(-0.5, 0.5), random.uniform(-0.5, 0.5), 0); e.name = "Egg_%02d" % k; res.append(e)
    return res
def cracked_egg():
    shell = M("EggShell", (0.93, 0.91, 0.84), 0.55); inner = M("EggInner", (0.98, 0.95, 0.88), 0.6); res = []
    for nm, keep_top, loc, rot in (("EggBottom", False, (0, 0, 0.065), (0, 0, 0)), ("EggCap", True, (0.07, 0, 0.10), (0, 55, 0))):
        o = sph((0, 0, 0), (0.045, 0.045, 0.065), shell, 28); bm = bmesh.new(); bm.from_mesh(o.data); cut = 0.012
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if (v.co.z * 0.065 < cut + 0.006 * math.sin(9 * math.atan2(v.co.y, v.co.x))) == keep_top], context='VERTS'); bm.to_mesh(o.data); bm.free(); md = o.modifiers.new("S", 'SOLIDIFY'); md.thickness = 0.004; o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; o.name = nm; res.append(o)
    return res
def boat():
    w1 = M("BoatWood", (0.36, 0.22, 0.11), 0.8); w2 = M("BoatWood2", (0.30, 0.18, 0.09), 0.8); trim = M("BoatTrim", (0.16, 0.30, 0.33), 0.6); res = [box((0, 0, 0.06), (2.6, 0.95, 0.06), w2)]
    for s in (-1, 1):
        res.append(box((-0.1, s * 0.50, 0.26), (2.6, 0.05, 0.40), w1, (s * -8, 0, 0))); res.append(box((1.50, s * 0.27, 0.27), (0.85, 0.05, 0.40), w1, (s * -8, 0, s * -33))); res.append(box((-0.1, s * 0.535, 0.46), (2.62, 0.07, 0.05), trim, (0, 0, 0)))
    res += [box((-1.40, 0, 0.26), (0.05, 1.0, 0.40), w1), box((-0.75, 0, 0.30), (0.28, 0.95, 0.04), w2), box((0.55, 0, 0.30), (0.28, 0.95, 0.04), w2), box((1.86, 0, 0.30), (0.10, 0.12, 0.46), trim)]
    return res
def cage():
    st = M("CageSteel", (0.42, 0.44, 0.46), 0.4, metal=0.8); res = []; X, Y, Z = 0.80, 0.55, 0.55; t = 0.022
    for y in (-Y / 2, Y / 2):
        for z in (0, Z): res.append(box((0, y, z + t / 2), (X, t, t), st))
    for x in (-X / 2, X / 2):
        for z in (0, Z): res.append(box((x, 0, z + t / 2), (t, Y, t), st))
        for y in (-Y / 2, Y / 2): res.append(box((x, y, Z / 2 + t / 2), (t, t, Z), st))
    n = 9
    for i in range(1, n):
        x = -X / 2 + X * i / n
        for y in (-Y / 2, Y / 2): res.append(cyl((x, y, Z / 2), 0.006, Z, st, seg=8))
        res.append(cyl((x, 0, Z), 0.006, Y, st, (90, 0, 0), seg=8))
    for j in range(1, 6):
        y = -Y / 2 + Y * j / 6
        for x in (-X / 2, X / 2): res.append(cyl((x, y, Z / 2), 0.006, Z, st, seg=8))
    res.append(box((0, 0, 0.012), (X, Y, 0.012), M("CageFloor", (0.30, 0.31, 0.33), 0.5, metal=0.6))); res.append(cyl((0, 0, Z + 0.05), 0.012, 0.30, st, (0, 90, 0), seg=10))
    return res
def pipe():
    pm = M("PipeGrey", (0.36, 0.42, 0.47), 0.45); o = cyl((0, 0, 0.36), 0.36, 2.2, pm, (0, 90, 0), 40, caps=False); md = o.modifiers.new("S", 'SOLIDIFY'); md.thickness = 0.03; bpy.ops.object.shade_smooth(); res = [o]
    for x in (-1.06, 0, 1.06): res.append(cyl((x, 0, 0.36), 0.385, 0.08, M("PipeBand", (0.24, 0.28, 0.32), 0.4), (0, 90, 0), 40, caps=False)); res[-1].modifiers.new("S", 'SOLIDIFY').thickness = 0.03
    lab = M("Label", (0.96, 0.94, 0.86), 0.6); ink = M("Ink", (0.06, 0.06, 0.08), 0.5); yel = M("BoltYellow", (1.0, 0.78, 0.05), 0.4)
    res.append(box((0.45, -0.372, 0.40), (0.86, 0.012, 0.20), lab)); res.append(text("QUICKDRAIN", (0.52, -0.381, 0.40), 0.105, ink)); res.append(bolt((0.10, -0.381, 0.40), 0.075, yel))
    return res
def lamp():
    st = M("LampSteel", (0.20, 0.21, 0.23), 0.4, metal=0.7); red = M("LampShade", (0.62, 0.10, 0.08), 0.4, metal=0.3); glow = M("LampGlow", (1.0, 0.35, 0.05), 0.3, emit=((1.0, 0.30, 0.04), 12.0)); off = M("LampInside", (0.85, 0.82, 0.75), 0.3); res = []
    for k in range(3):
        a = math.radians(120 * k + 30); res.append(cyl((0.20 * math.cos(a), 0.20 * math.sin(a), 0.40), 0.014, 0.92, st, (0, 0, 0), 10)); o = res[-1]; o.rotation_euler = (math.radians(26) * math.sin(a), -math.radians(26) * math.cos(a), 0)
    res.append(cyl((0, 0, 1.05), 0.018, 0.60, st, seg=12)); res.append(sph((0, 0, 1.36), 0.04, st))
    sh = cyl((0, -0.13, 1.36), 0.05, 0.26, red, (90, 0, 0), 32, caps=False, r2=0.19); sh.modifiers.new("S", 'SOLIDIFY').thickness = 0.008; res.append(sh)
    b = sph((0, -0.16, 1.36), (0.07, 0.09, 0.07), glow); b.name = "LampBulb"; res.append(b)
    lab = M("Label", (0.96, 0.94, 0.86), 0.6); ink = M("Ink", (0.06, 0.06, 0.08), 0.5); res.append(box((0, -0.02, 0.98), (0.30, 0.012, 0.09), lab)); res.append(text("MONSTER LAMP", (0, -0.029, 0.98), 0.036, ink)); res.append(bolt((0, -0.029, 1.12), 0.045, M("BoltYellow", (1.0, 0.78, 0.05), 0.4)))
    return res
def crate():
    res = []; w = [M("Crate%d" % i, c, 0.85) for i, c in enumerate([(0.52, 0.38, 0.20), (0.46, 0.33, 0.17), (0.56, 0.42, 0.24)])]; S_ = 0.80
    for i in range(5):
        y = -S_ / 2 + S_ * (i + 0.5) / 5; res.append(box((0, y, 0.02), (S_, S_ / 5 - 0.012, 0.035), w[i % 3])); res.append(box((0, y, 0.46), (S_, S_ / 5 - 0.012, 0.03), w[(i + 1) % 3]))
    for i in range(3):
        z = 0.10 + 0.14 * i
        for s in (-1, 1): res.append(box((0, s * (S_ / 2), z), (S_, 0.03, 0.11), w[(i + s) % 3])); res.append(box((s * (S_ / 2), 0, z), (0.03, S_, 0.11), w[(i + s + 1) % 3]))
    for sx in (-1, 1):
        for sy in (-1, 1): res.append(box((sx * (S_ / 2 - 0.02), sy * (S_ / 2 - 0.02), 0.24), (0.05, 0.05, 0.46), w[1]))
    return res
def board(): return [box((0, 0, 0.02), (2.4, 0.26, 0.035), M("Board", (0.60, 0.46, 0.27), 0.8)), box((-0.9, 0, 0.045), (0.05, 0.26, 0.02), M("BoardCleat", (0.45, 0.33, 0.18), 0.8)), box((0.9, 0, 0.045), (0.05, 0.26, 0.02), M("BoardCleat2", (0.45, 0.33, 0.18), 0.8))]
def net():
    pole = cyl((0, 0, 1.0), 0.018, 2.0, M("Pole", (0.50, 0.37, 0.20), 0.8), seg=12); bpy.ops.mesh.primitive_torus_add(major_radius=0.26, minor_radius=0.012, location=(0.26, 0, 2.0)); hoop = bpy.context.object; hoop.data.materials.append(M("Hoop", (0.42, 0.44, 0.46), 0.4, metal=0.8))
    bag = sph((0.26, 0, 1.98), (0.25, 0.25, 0.34), M("NetBag", (0.75, 0.78, 0.70), 0.9), 14); bm = bmesh.new(); bm.from_mesh(bag.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z > 0.05], context='VERTS'); bm.to_mesh(bag.data); bm.free(); w = bag.modifiers.new("W", 'WIREFRAME'); w.thickness = 0.006
    return [pole, hoop, bag]
def badge():
    d = cyl((0, 0, 0.004), 0.030, 0.008, M("BadgeSteel", (0.75, 0.76, 0.78), 0.3, metal=0.9), seg=32); return [d, bolt((0, 0, 0.008), 0.020, M("BoltYellow", (1.0, 0.78, 0.05), 0.4), rot=(0, 0, 0), th=0.003)]
def notebook():
    cov = M("Cover", (0.12, 0.13, 0.20), 0.6); pg = M("Page", (0.97, 0.96, 0.90), 0.7); ink = M("Ink", (0.06, 0.06, 0.08), 0.5); res = [box((0, 0, 0.004), (0.34, 0.24, 0.008), cov), box((-0.085, 0, 0.012), (0.155, 0.22, 0.010), pg), box((0.085, 0, 0.012), (0.155, 0.22, 0.010), pg), cyl((0, 0, 0.014), 0.007, 0.23, M("Spiral", (0.5, 0.5, 0.52), 0.3, metal=0.9), (90, 0, 0), 10)]
    for i, (a, b_) in enumerate((("PIP:", "PLANS WITH SCIENCE"),)):
        res.append(text(a, (0.085, 0.06, 0.0175), 0.030, ink, rot=(0, 0, 0), ext=0.0005)); res.append(text("PLANS WITH", (0.085, 0.01, 0.0175), 0.018, ink, rot=(0, 0, 0), ext=0.0005)); res.append(text("SCIENCE", (0.085, -0.03, 0.0175), 0.018, ink, rot=(0, 0, 0), ext=0.0005))
    return res
PROPS = {"NestMound": nest, "CrackedEgg": cracked_egg, "Boat": boat, "Cage": cage, "QuickDrainPipe": pipe, "MonsterLamp": lamp, "Crate": crate, "Board": board, "Net": net, "Badge": badge, "Notebook": notebook}
for name, fn in PROPS.items():
    if only and name not in only: continue
    bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene; objs = fn(); root = bpy.data.objects.new(name, None); scn.collection.objects.link(root)
    for o in objs: o.parent = root
    bpy.context.view_layer.update(); pts = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]; lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)]); size = hi - lo
    root["size_m"] = list(size); print("%s: %d parts, %.0f x %.0f x %.0f mm (long, wide, high), lowest point %.0f mm" % (name, len(objs), size.x * 1000, size.y * 1000, size.z * 1000, lo.z * 1000))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, name + ".blend"), compress=True)
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, lo.z - 0.0005)); g = bpy.context.object; g.data.materials.append(M("Ground", (0.62, 0.66, 0.70), 0.9))
    c = (lo + hi) / 2; d = max(size) * 2.3 + 0.12; cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 55; cam.data.clip_start = 0.005; a = math.radians(-32); cam.location = (c.x + d * math.sin(a), c.y - d * math.cos(a), c.z + d * 0.42); cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(50), 0, math.radians(-30)); sun.data.energy = 3.0; sun.data.angle = math.radians(10)
    w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.80, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.8
    scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = False; scn.render.resolution_x = 760; scn.render.resolution_y = 600; scn.render.filepath = os.path.join(out, "shots", name + ".png"); bpy.ops.render.render(write_still=True)
print("DONE")
