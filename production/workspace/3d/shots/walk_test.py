"""Walk test: the three jointed buddies walk across a plain floor. Legs and arms swing, the body bobs and rolls,
the tail trails and sways. Usage: python3 -I shots/walk_test.py MODEL_DIR OUTDIR FIRST LAST [samples]"""
import bpy, sys, os, math, time
mdir, outdir = sys.argv[-5:-3] if sys.argv[-1].isdigit() and sys.argv[-3].isdigit() and len(sys.argv[-1]) < 3 and not sys.argv[-4].isdigit() and False else (None, None)
a = [x for x in sys.argv if not x.endswith('.py') and x != '-I' and 'python' not in x]
mdir, outdir, f0, f1 = a[0], a[1], int(a[2]), int(a[3]); spp = int(a[4]) if len(a) > 4 else 8
FPS = 60; CYC = 0.62; SPEED = 0.62
BOUNCE = set(os.environ.get('BOUNCE', '').split(','))     # these buddies hop along with still legs instead of walking
WADDLE = set(os.environ.get('WADDLE', '').split(','))     # these buddies waddle: the whole body rocks left and right, legs still
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from buddy_motion import walk_arm, LEG
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
w = bpy.data.worlds.new("W"); S.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (0.93, 0.95, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.8
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); sun.data.energy = 2.2; sun.data.angle = 0.2
sun.rotation_euler = (math.radians(48), 0, math.radians(35)); S.collection.objects.link(sun)
bpy.ops.mesh.primitive_plane_add(size=60); fl = bpy.context.object; m = bpy.data.materials.new("floor"); m.use_nodes = True
m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.82, 0.80, 0.72, 1); fl.data.materials.append(m)
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); cam.data.lens = 44; S.collection.objects.link(cam); S.camera = cam
from mathutils import Vector
cam.location = (1.9, -6.4, 1.5); cam.rotation_euler = (Vector((-0.6, 0, 0.6)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.max_bounces = 3
S.render.resolution_x = 1920; S.render.resolution_y = 1080; S.render.fps = FPS; S.view_settings.view_transform = 'Standard'
S.render.use_persistent_data = True
BUD = {}
ROW = {'Pip': (-2.9, 0.25), 'Momo': (-1.6, 0.0), 'Basil': (-0.3, -0.25)}       # start x, depth y
for name, (x0, y0) in ROW.items():
    with bpy.data.libraries.load(os.path.join(mdir, name + '.blend')) as (src, dst):
        dst.objects = [n for n in src.objects if n not in ('CAM', 'SUN')]
    objs = [o for o in dst.objects if o]
    for o in objs:
        S.collection.objects.link(o)
        if o.type == 'MESH' and o.data.shape_keys:
            o.data.shape_keys.animation_data_clear()
            for k in o.data.shape_keys.key_blocks: k.value = 0.0
    root = next(o for o in objs if o.name.startswith('ROOT')); rig = next(o for o in objs if o.type == 'ARMATURE')
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'
    h = bpy.data.objects.new(name + '_HOLD', None); S.collection.objects.link(h); root.parent = h
    h.rotation_euler.z = math.radians(90)                                    # face the walking direction (+x)
    bpy.context.view_layer.update()
    from mathutils import Vector as _V
    top = max((o.matrix_world @ _V(c)).z for o in objs if o.type == 'MESH' for c in o.bound_box)
    h.scale = (1 / top,) * 3                                                 # all three shown at the same standing height
    BUD[name] = (h, rig, x0, y0)
os.makedirs(outdir, exist_ok=True)
STEP = int(os.environ.get('STEP', 2))      # 3D picture at 30 fps; the video file stays 60 fps with each frame shown twice
for fr in range(f0, f1 + 1, STEP):
    path = os.path.join(outdir, f'f{fr:04d}.png')
    if os.path.exists(path): continue
    t = (fr - 1) / FPS; T0 = time.time()
    for i, (name, (h, rig, x0, y0)) in enumerate(BUD.items()):
        ph = 2 * math.pi * (t / CYC + i * 0.31); s, c = math.sin(ph), math.cos(ph)
        h.location = (x0 + SPEED * t, y0, 0.03 * abs(c))                       # highest when the legs pass each other
        h.rotation_euler = (0, math.radians(3.0 * s), math.radians(90))            # the whole body rocks; nothing bends in the middle
        an = 'BasilOld' if name == 'Basil' else name; xl, ol = walk_arm(an, -s); xr, orr = walk_arm(an, s)
        P = {'leg.L': (LEG[an] * s, 0, 0), 'leg.R': (-LEG[an] * s, 0, 0), 'arm.L': (xl, 0, -ol), 'arm.R': (xr, 0, orr),
             'head': (-2, 0, 2.0 * s), 'ear.L': (0, 0, -5 * abs(c)), 'ear.R': (0, 0, 5 * abs(c))}
        if name in WADDLE:
            WP = 0.56; wph = 2 * math.pi * (t / WP + i * 0.37); ws, wc = math.sin(wph), math.cos(wph)
            h.location = (x0 + SPEED * 0.55 * t, y0 + 0.035 * ws, 0.012 * abs(ws))          # leans onto one side, then the other
            h.rotation_euler = (0, math.radians(8.5 * ws), math.radians(90 + 5 * wc))           # rocks about the feet, with a small twist
            if name == 'Momo':                                                                # arms bent and folded across the chest
                P = {'arm.L': (-20, 0, 6 + 2 * ws), 'arm.R': (-26, 0, -6 + 2 * ws), 'hand.L': (-22, 0, 88), 'hand.R': (-30, 0, -88)}   # forearms lie across the chest, one in front of the other
            else:
                P = {'arm.L': (-6 + 9 * ws, 0, -4), 'arm.R': (-6 - 9 * ws, 0, 4), 'hand.L': (-12, 0, 0), 'hand.R': (-12, 0, 0)}
            P.update({'head': (0, 0, -5.5 * ws), 'ear.L': (0, 0, 6 * ws), 'ear.R': (0, 0, 6 * ws)})   # the head stays nearly upright
            ph = wph
        elif name in BOUNCE:
            HOP = 0.52; v = ((t + i * 0.17) % HOP) / HOP; air = min(1.0, v / 0.72); up = 4 * air * (1 - air) if v < 0.72 else 0.0
            land = math.sin(math.pi * (v - 0.72) / 0.28) if v >= 0.72 else 0.0             # squash on landing, stretch in the air
            st = 1 + 0.07 * up - 0.09 * land; b0 = h.get("base", h.scale[0]); h["base"] = b0
            h.scale = (b0 / math.sqrt(st), b0 / math.sqrt(st), b0 * st)
            h.location = (x0 + SPEED * 0.8 * t, y0, 0.16 * up); h.rotation_euler = (0, math.radians(-4 * up + 3 * land), math.radians(90))
            P = {'arm.L': (-8 - 22 * up + 10 * land, 0, -6 * up), 'arm.R': (-8 - 22 * up + 10 * land, 0, 6 * up),
                 'hand.L': (-18 * up, 0, 0), 'hand.R': (-18 * up, 0, 0), 'head': (-5 * up + 6 * land, 0, 0),
                 'ear.L': (0, 0, -9 * up + 8 * land), 'ear.R': (0, 0, 9 * up - 8 * land)}
            ph = 2 * math.pi * t / HOP
        for j in range(1, 5): P[f'tail{j}'] = (0, 4 * math.sin(ph - 0.6 * j), (5 + 3 * j) * math.sin(ph - 0.6 * j))
        for bn, e in P.items():
            pb = rig.pose.bones.get(bn)
            if pb: pb.rotation_euler = tuple(math.radians(v) for v in e)
    S.frame_set(fr); S.render.filepath = path; bpy.ops.render.render(write_still=True)
    print('FRAME', fr, round(time.time() - T0, 1), flush=True)
