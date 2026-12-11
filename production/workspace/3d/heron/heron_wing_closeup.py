"""Set piece for Adventure S1 EP4: the heron's wing seen close up, at the size the shrunk buddies see it.
Three kinds of feather, built as separate parts so each can be pointed at in the lesson:
  flight feathers  - 8 long stiff feathers (3.4 m here) with a pale shaft down the middle and a flat vane, overlapping like roof tiles
  covert feathers  - 2 rows of shorter feathers (1.5 m and 1.0 m) covering the bases of the flight feathers
  down feathers    - 34 soft fluffy tufts with no stiff shaft, close to the skin, at the front edge
The three buddies are placed on the coverts to show the scale (their models, unposed). STILL pictures only.
Usage: python3 -I heron_wing_closeup.py OUT.blend OUTDIR PIP.blend MOMO.blend BASIL.blend"""
import bpy, bmesh, sys, os, math, random
from mathutils import Vector, Matrix
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("heron_wing_closeup.py")); dst, out = sys.argv[i0 + 1:i0 + 3]; buds = sys.argv[i0 + 3:]; os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene; random.seed(7)
def vane_mat(name, rgb, tip=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.75
    uv = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (70, 9, 1); mp.inputs["Rotation"].default_value = (0, 0, math.radians(32)); wv = nt.nodes.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 1.0; wv.inputs["Distortion"].default_value = 0.4
    nt.links.new(uv.outputs["UV"], mp.inputs["Vector"]); nt.links.new(mp.outputs["Vector"], wv.inputs["Vector"]); mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = 'RGBA'; mx.inputs["A"].default_value = (*rgb, 1); mx.inputs["B"].default_value = (*[c * 0.72 for c in rgb], 1); nt.links.new(wv.outputs["Fac"], mx.inputs["Factor"])      # the fine lines of the vane (barbs)
    last = mx.outputs["Result"]
    if tip:
        sp = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(uv.outputs["UV"], sp.inputs["Vector"]); rp = nt.nodes.new("ShaderNodeMapRange"); rp.inputs["From Min"].default_value = 0.55; rp.inputs["From Max"].default_value = 0.85; nt.links.new(sp.outputs["X"], rp.inputs["Value"]); m2 = nt.nodes.new("ShaderNodeMix"); m2.data_type = 'RGBA'; m2.inputs["B"].default_value = (*tip, 1); nt.links.new(rp.outputs["Result"], m2.inputs["Factor"]); nt.links.new(last, m2.inputs["A"]); last = m2.outputs["Result"]
    nt.links.new(last, b.inputs["Base Color"]); bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.25; nt.links.new(wv.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"]); return m
def plain(name, rgb, rough=0.6):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; return m
SHAFT = plain("FeatherShaft", (0.88, 0.86, 0.78), 0.5)
def feather(name, L, W, base, yaw, roll, droop, vm, n=26, m=7):
    """A feather lying along +Y from `base`; width profile rounded at the base and pointed at the tip; a pale shaft down the middle."""
    bm = bmesh.new(); uvl = bm.loops.layers.uv.new("UVMap"); rows = []
    for i in range(n + 1):
        t = i / n; hw = W / 2 * (math.sin(math.pi * min(1.0, t * 0.92 + 0.04)) ** 0.55) * (1.0 if t < 0.8 else max(0.02, (1 - t) / 0.2) ** 0.7); row = []
        for j in range(m + 1):
            u = 2 * j / m - 1; row.append((bm.verts.new((u * hw, t * L, -0.10 * hw * u * u - droop * t * t + 0.012)), t, (u + 1) / 2))
        rows.append(row)
    for i in range(n):
        for j in range(m):
            f = bm.faces.new((rows[i][j][0], rows[i][j + 1][0], rows[i + 1][j + 1][0], rows[i + 1][j][0])); f.smooth = True
            for l in f.loops:
                for v, tt, uu in (rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j]):
                    if v is l.vert: l[uvl].uv = (tt, uu)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); scn.collection.objects.link(o); me.materials.append(vm)
    sd = o.modifiers.new("Solid", 'SOLIDIFY'); sd.thickness = 0.012
    cu = bpy.data.curves.new(name + "_shaft", 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('POLY'); sp.points.add(n)
    for i in range(n + 1): t = i / n; sp.points[i].co = (0, -0.12 * L * (1 - t) * (t == 0) + t * L, -droop * t * t + 0.02, 1); sp.points[i].radius = 1.0 - 0.8 * t
    cu.bevel_depth = 0.022 * (W / 0.75); cu.bevel_resolution = 2; s_ = bpy.data.objects.new(name + "_Shaft", cu); scn.collection.objects.link(s_); s_.data.materials.append(SHAFT); s_.parent = o
    o.location = base; o.rotation_euler = (0, math.radians(roll), math.radians(yaw)); return o
FLIGHT = vane_mat("FlightVane", (0.20, 0.25, 0.36), (0.03, 0.035, 0.06)); COV1 = vane_mat("CovertVane", (0.33, 0.40, 0.52)); COV2 = vane_mat("SmallCovertVane", (0.46, 0.53, 0.64)); DOWN = plain("Down", (0.95, 0.95, 0.93), 0.95); SKIN = plain("WingSkin", (0.62, 0.67, 0.75), 0.9)
for k in range(8): feather("FlightFeather_%d" % (k + 1), 3.4, 0.80, (-2.45 + 0.70 * k, 0.0, 0.0 + 0.006 * k), -6 + 1.7 * k, 9, 0.16, FLIGHT)
for k in range(10): feather("Covert_%d" % (k + 1), 1.5, 0.66, (-2.75 + 0.61 * k, -0.75, 0.10 + 0.004 * k), -4 + 0.9 * k, 8, 0.10, COV1, n=18)
for k in range(11): feather("SmallCovert_%d" % (k + 1), 1.0, 0.60, (-2.95 + 0.59 * k, -1.35, 0.17 + 0.003 * k), -3 + 0.6 * k, 7, 0.07, COV2, n=14)
bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1, location=(0, -1.75, -0.12)); sk = bpy.context.object; sk.scale = (3.6, 0.75, 0.32); bpy.ops.object.shade_smooth(); sk.data.materials.append(SKIN); sk.name = "WingSkin"
def tuft(c, r):
    cu = bpy.data.curves.new("DownTuft", 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 0.007; cu.bevel_resolution = 1
    for k in range(16):
        a = random.uniform(0, 2 * math.pi); el = random.uniform(0.25, 1.35); d = Vector((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el))); L = r * random.uniform(0.7, 1.15); sp = cu.splines.new('NURBS'); sp.points.add(3); sp.use_endpoint_u = True; sp.order_u = 3
        for i, t in enumerate((0, 0.4, 0.75, 1.0)): p = Vector(c) + d * L * t + Vector((0, 0, -0.35 * L * t * t)) + Vector((random.uniform(-1, 1), random.uniform(-1, 1), 0)) * 0.05 * L * t; sp.points[i].co = (*p, 1); sp.points[i].radius = 1.0 - 0.6 * t
    o = bpy.data.objects.new("DownTuft", cu); scn.collection.objects.link(o); o.data.materials.append(DOWN); return o
for k in range(34): x = -3.1 + 6.2 * random.random(); y = -2.05 + 0.55 * random.random(); tuft((x, y, 0.16 + 0.05 * random.random()), random.uniform(0.20, 0.30))
print("WING SET: 8 flight feathers 3.4 m long, 10 coverts 1.5 m, 11 small coverts 1.0 m, 34 down tufts")
# the buddies, to show the scale
spots = [(-1.5, -0.55), (0.1, -0.60), (1.7, -0.55)]
for path, (x, y) in zip(buds, spots):
    with bpy.data.libraries.load(path) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]
    root = bpy.data.objects.new("Buddy_" + os.path.basename(path)[:5], None); scn.collection.objects.link(root)
    for o in dt.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        scn.collection.objects.link(o)
        if o.type == 'ARMATURE': o.hide_render = True
        if o.parent is None: o.parent = root
    root.location = (x, y, 0.20); root.rotation_euler = (0, 0, math.radians(180 + (12 if x < 0 else -12 if x > 1 else 0)))          # facing the camera side
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 35
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(48), 0, math.radians(-35)); sun.data.energy = 2.6; sun.data.angle = math.radians(14)
w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.42, 0.48, 0.57, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 1.0
scn.render.engine = 'CYCLES'; scn.cycles.samples = 48; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 1280; scn.render.resolution_y = 720
def shot(name, loc, tgt, lens=35): cam.data.lens = lens; cam.location = loc; cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, name); bpy.ops.render.render(write_still=True)
shot("wing_wide.png", (5.2, 8.6, 5.2), (0, 0.2, 0.3)); shot("wing_buddies.png", (2.2, 5.6, 3.0), (0.1, -0.4, 0.9), 40); shot("wing_flight_feather.png", (1.6, 3.6, 1.5), (0.2, 1.6, 0.0), 50); shot("wing_down.png", (0.9, -3.9, 1.1), (0.3, -1.9, 0.25), 55)
bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("DONE")
