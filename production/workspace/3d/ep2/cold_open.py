"""Adventure S1 EP2 "The Nature Trail Mix-Up" in 3D: the COLD OPEN (0:00-1:04), line for line from the published
timeline (ep2/ref/tl_p1.json) with the published voices' mouth tracks.

  python3 -I ep2/cold_open.py stills OUTDIR [samples]      one frame from the middle of every shot + a contact sheet
  python3 -I ep2/cold_open.py frames OUTDIR SHOT [samples] every 2nd frame of one shot (3D picture at 30 fps), resumable

Rules followed (ADVENTURE_RULES.md): heads about 30-40% of the frame height in dialogue shots; mouths move with the
voice; no face covered; buddies wear nothing; every wrong sign carries a small orange ? from its first frame; GLITCH is
the flat stand-in painting with its corner tag; Pip and Momo never walk on legs (waddle / small hops), Basil walks.
Flat overlays (words, tags, the ?) are drawn at compose time so they can move at a true 60 fps."""
import bpy, sys, os, math, json, random
from mathutils import Vector
from PIL import Image, ImageDraw, ImageFont

a = [x for x in sys.argv[1:] if x != '-I' and not x.endswith('.py')]
mode, outdir = a[0], a[1]
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = os.environ.get("VOICE", "/home/user/render_scratch/adv_ref/production/workspace/explained2/adv_s1ep02/voice")
TL = json.load(open(os.path.join(HERE, "ep2/ref/tl_p1.json")))["lines"]
F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
R = math.radians
FPS = 60
os.makedirs(outdir, exist_ok=True)

bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, 'sets/out/adv_set_garden.blend'))
S = bpy.context.scene
for o in S.objects:
    if o.name.startswith(('BUDDY', 'GLITCH')): o.hide_render = True

# ---------------------------------------------------------------- the stage (by the trail's start arch)
P = Vector((0.6, 0.0, 0.0))                       # Basil's pot
POS = {'Basil': P, 'Momo': P + Vector((0.85, -0.35, 0)), 'Pip': P + Vector((1.45, -0.85, 0)), 'Glitch': P + Vector((-1.05, -0.20, 0))}   # all on clear lawn between the flower beds
SCALE = {'Basil': 0.55, 'Momo': 0.50, 'Pip': 0.50}
FILES = {'Basil': 'buddies/final/Basil.blend', 'Momo': 'buddies/final/Momo.blend', 'Pip': 'buddies/final/Pip.blend'}
CXM = {'Basil': 0.096, 'Momo': 0.082, 'Pip': 0.105}     # each model's own centre line
OUTSIGN = {'Basil': 1, 'Momo': -1, 'Pip': -1}           # which Z turn takes the left arm outward

def mat(name, rgb, rough=0.8):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; return m

def card(name, img, width, loc, rot=(90, 0, 0), emit=0.0):
    """A flat picture standing in the set (a sign, or a flat painting of a character)."""
    p = os.path.join(outdir, "_" + name + ".png"); img.save(p)
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc); o = bpy.context.object; o.name = name
    o.scale = (width, width * img.height / img.width, 1); o.rotation_euler = tuple(R(v) for v in rot)
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; bs = nt.nodes["Principled BSDF"]
    tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = bpy.data.images.load(p); tx.image.pack()
    nt.links.new(tx.outputs["Color"], bs.inputs["Base Color"]); bs.inputs["Roughness"].default_value = 0.9
    if img.mode == "RGBA":
        nt.links.new(tx.outputs["Alpha"], bs.inputs["Alpha"])
        if hasattr(m, "blend_method"): m.blend_method = 'HASHED'
    if emit:
        nt.links.new(tx.outputs["Color"], bs.inputs["Emission Color"]); bs.inputs["Emission Strength"].default_value = emit
    o.data.materials.append(m); return o

def sign_img(big, small, col=(30, 110, 40), q=True, w=900, h=520):
    im = Image.new("RGB", (w, h), (252, 250, 240)); d = ImageDraw.Draw(im)
    d.rectangle([10, 10, w - 11, h - 11], outline=(40, 90, 40), width=14)
    fs = 190
    while fs > 60 and d.textlength(big, font=ImageFont.truetype(F, fs)) > w - 230: fs -= 8
    f1 = ImageFont.truetype(F, fs); d.text(((w - d.textlength(big, font=f1)) / 2 - (60 if q else 0), 150 - fs * 0.45), big, font=f1, fill=col)
    if small:
        f2 = ImageFont.truetype(F, 84); d.text(((w - d.textlength(small, font=f2)) / 2, 340), small, font=f2, fill=(30, 30, 30))
    if q:                                              # the small orange ? every wrong sign carries from its first frame
        d.ellipse([w - 190, 22, w - 30, 182], fill=(255, 140, 0)); fq = ImageFont.truetype(F, 130)
        d.text((w - 110 - d.textlength("?", font=fq) / 2, 30), "?", font=fq, fill="white")
    return im

def post_sign(name, img, at, width=0.42, height=0.55, yaw=0):
    """A trail sign on a short post."""
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.018, depth=height, location=at + Vector((0, 0.01, height / 2))); p = bpy.context.object
    p.data.materials.append(WOOD)
    return card(name, img, width, at + Vector((0, 0, height + width * img.height / img.width / 2 - 0.03)), rot=(90, 0, yaw))

WOOD = mat("post_wood", (0.45, 0.30, 0.16)); TERR = mat("terracotta", (0.55, 0.20, 0.09)); SOIL = mat("soil", (0.10, 0.06, 0.035), 1.0)
TIN = mat("tin", (0.20, 0.42, 0.62), 0.45); WATER = mat("water", (0.55, 0.80, 1.0), 0.1); PAPER = mat("paper", (0.93, 0.90, 0.80), 0.9); COVER = mat("cover", (0.16, 0.36, 0.20), 0.7)

# Basil's flower pot
bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=0.17, radius2=0.235, depth=0.26, location=P + Vector((0, 0, 0.13))); pot = bpy.context.object; pot.data.materials.append(TERR)
bpy.ops.mesh.primitive_torus_add(major_radius=0.24, minor_radius=0.024, location=P + Vector((0, 0, 0.26))); rim = bpy.context.object; rim.data.materials.append(TERR)
bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.222, depth=0.02, location=P + Vector((0, 0, 0.245))); so = bpy.context.object; so.data.materials.append(SOIL)
for o in (pot, rim):
    for p in o.data.polygons: p.use_smooth = True
# the banner on the start arch, and the trail signs GLITCH printed (all wrong, all with their ?)
arch = S.objects.get('start_arch_banner_blank')
bim = Image.new("RGB", (1600, 300), (250, 246, 225)); d = ImageDraw.Draw(bim); fb = ImageFont.truetype(F, 170)
d.rectangle([8, 8, 1591, 291], outline=(200, 60, 40), width=16); d.text(((1600 - d.textlength("NATURE TRAIL DAY", font=fb)) / 2, 50), "NATURE TRAIL DAY", font=fb, fill=(200, 60, 40))
if arch:
    bb = [arch.matrix_world @ Vector(c) for c in arch.bound_box]; c = sum(bb, Vector()) / 8; wdt = max(v.x for v in bb) - min(v.x for v in bb)
    card("banner", bim, wdt * 0.96, Vector((c.x, min(v.y for v in bb) - 0.02, c.z)))
SIGNS = [("sign_log", sign_img("PLANT", "MUSHROOM LOG"), Vector((2.4, 5.2, 0)), 0.6, 0.75),
         ("sign_grass", sign_img("PLANT", "GRASSHOPPER"), P + Vector((3.2, 0.9, 0)), 0.42, 0.5),
         ("sign_red", sign_img("NOT A PLANT", "RED LEAVES", col=(170, 40, 40)), P + Vector((-2.6, 1.4, 0)), 0.5, 0.6),
         ("sign_pond", sign_img("NOTHING", "LIVING HERE", col=(40, 80, 150)), Vector((-5.4, -3.2, 0)), 0.6, 0.7)]
for nm, im, at, wd, ht in SIGNS: post_sign(nm, im, at, wd, ht)
chest_sign = card("sign_basil", sign_img("PLANT", "WATER DAILY"), 0.24, P + Vector((0, -0.19, 0.30)), rot=(82, 0, 0))

# ---------------------------------------------------------------- the cast
BUD = {}
for name in ('Basil', 'Momo', 'Pip'):
    with bpy.data.libraries.load(os.path.join(HERE, FILES[name])) as (src, dst): dst.objects = [n for n in src.objects if n not in ('CAM', 'SUN')]
    objs = [o for o in dst.objects if o]; keys = {}
    for o in objs:
        S.collection.objects.link(o)
        if o.type == 'MESH' and o.data.shape_keys:
            o.data.shape_keys.animation_data_clear()
            for k in o.data.shape_keys.key_blocks: k.value = 0.0; keys[k.name] = k
    root = next(o for o in objs if o.name.startswith('ROOT')); rig = next(o for o in objs if o.type == 'ARMATURE')
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'
    inner = bpy.data.objects.new(name + "_C", None); S.collection.objects.link(inner); root.parent = inner; inner.location = (-CXM[name], 0, 0)   # centre the model on its holder
    h = bpy.data.objects.new(name + "_HOLD", None); S.collection.objects.link(h); inner.parent = h; h.scale = (SCALE[name],) * 3
    BUD[name] = dict(h=h, rig=rig, keys=keys, base=POS[name].copy())
# Pip's Nature Notebook (held against his chest)
bpy.ops.mesh.primitive_cube_add(size=1); nb = bpy.context.object; nb.name = "notebook"; nb.scale = (0.24, 0.06, 0.26); nb.data.materials.append(COVER)
bpy.ops.mesh.primitive_cube_add(size=1); pg = bpy.context.object; pg.scale = (0.28, 0.05, 0.34); pg.location = (0.012, 0, 0.01); pg.data.materials.append(PAPER)
nb.parent = BUD['Pip']['h']; pg.parent = nb; pg.scale = (0.93, 0.75, 0.94)
# GLITCH v0.3: the flat stand-in paintings (one card per pose; only one is shown at a time)
GL = {}
for pose in ('idle', 'proud', 'point', 'up'):
    im = Image.open(os.path.join(HERE, f"ep2/ref/glitch/glitch_v3{pose}.png")).convert("RGBA")
    GL[pose] = card("glitch_" + pose, im, 0.50, POS['Glitch'] + Vector((0, 0, 0.30)), emit=0.25)
gpost = post_sign("sign_glitchpost", sign_img("TRAIL", "THIS WAY", q=False), POS['Glitch'] + Vector((-0.45, 0.55, 0)), 0.26, 0.50)
# watering can (shot 1 only)
C = P + Vector((0.34, 0.02, 0.74))
bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=0.075, depth=0.14, location=C); can = bpy.context.object; can.data.materials.append(TIN)
bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.024, radius2=0.014, depth=0.22, location=C + Vector((-0.15, 0, 0.015))); sp = bpy.context.object; sp.rotation_euler = (0, R(-68), 0); sp.data.materials.append(TIN)
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.04, depth=0.015, location=C + Vector((-0.255, 0, -0.027))); ro = bpy.context.object; ro.rotation_euler = (0, R(-68), 0); ro.data.materials.append(TIN)
bpy.ops.mesh.primitive_torus_add(major_radius=0.06, minor_radius=0.01, location=C + Vector((0.09, 0, 0.015))); hd = bpy.context.object; hd.rotation_euler = (R(90), 0, 0); hd.data.materials.append(TIN)
CAN = bpy.data.objects.new("CAN", None); S.collection.objects.link(CAN); CAN.location = C; bpy.context.view_layer.update()
for o in (can, sp, ro, hd): mw = o.matrix_world.copy(); o.parent = CAN; o.matrix_world = mw
CAN.rotation_euler = (0, R(-24), 0)
random.seed(4); DROPS = []
for i in range(40):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=random.uniform(0.006, 0.010)); dr = bpy.context.object; dr.scale = (1, 1, 1.9); dr.data.materials.append(WATER)
    for p in dr.data.polygons: p.use_smooth = True
    DROPS.append((dr, random.random(), random.uniform(-0.09, 0.09), random.uniform(-0.07, 0.07)))
# loose drawings that swirl round Pip (shot 7)
PAGES = []
for i in range(9):
    bpy.ops.mesh.primitive_plane_add(size=1); pl = bpy.context.object; pl.scale = (0.10, 0.13, 1); pl.data.materials.append(PAPER); PAGES.append(pl)

cam = bpy.data.objects.new("CAM_EP2", bpy.data.cameras.new("CAM_EP2")); S.collection.objects.link(cam); S.camera = cam
S.render.engine = 'CYCLES'; S.cycles.use_denoising = True; S.render.resolution_x = 1920; S.render.resolution_y = 1080; S.render.resolution_percentage = 100
S.render.film_transparent = False; S.cycles.max_bounces = 3; S.render.use_persistent_data = True

def head(name, dz=0.0):               # where a buddy's head is (for aiming the camera)
    b = BUD[name]; return b['base'] + Vector((0, -0.05, (0.74 + dz) * SCALE[name] + (0.105 if name == 'Basil' else 0)))
def gl_head(): return POS['Glitch'] + Vector((0, 0, 0.36))

# ---------------------------------------------------------------- the shots (cuts fall between lines, every shot under 10 s)
#  t0, t1, camera (position, look-at, lens), who talks (line id), GLITCH's pose, extra action, flat overlay
SHOTS = [
 dict(n=1,  t0=0.00,  t1=1.45,  cam=(P + Vector((0.30, -1.75, 0.62)), P + Vector((0.10, 0, 0.52)), 42), line=None, act='sploosh', over=('words', 'IS BASIL A PLANT?')),
 dict(n=2,  t0=1.45,  t1=4.20,  cam=(POS['Momo'] + Vector((0.20, -1.75, 0.42)), (head('Momo') + head('Pip')) / 2, 42), line='c01', act='stare'),
 dict(n=3,  t0=4.20,  t1=8.00,  cam=(P + Vector((0.18, -1.40, 0.62)), head('Basil'), 42), line='c02', act='drip'),
 dict(n=4,  t0=8.00,  t1=12.30, cam=(Vector((3.4, -5.0, 1.30)), Vector((1.0, 0.2, 0.55)), 32), line='c03', act='wide'),
 dict(n=5,  t0=12.30, t1=17.40, cam=(POS['Pip'] + Vector((-0.10, -1.55, 0.40)), head('Pip', -0.10), 42), line='c04', act='notebook'),
 dict(n=6,  t0=17.40, t1=22.30, cam=(POS['Pip'] + Vector((0.45, -1.30, 0.50)), head('Pip', -0.04), 50), line='c05', act='notebook', over=('page', None)),
 dict(n=7,  t0=22.30, t1=27.20, cam=(POS['Pip'] + Vector((-0.25, -1.40, 0.36)), head('Pip'), 42), line='c06', act='swirl'),
 dict(n=8,  t0=27.20, t1=31.40, cam=(POS['Glitch'] + Vector((0.55, -1.90, 0.45)), gl_head() + Vector((0.2, 0, 0.02)), 42), line='c07', act='gpop', gl='up'),
 dict(n=9,  t0=31.40, t1=37.00, cam=(POS['Glitch'] + Vector((0.10, -1.35, 0.40)), gl_head(), 42), line='c08', act='ghop', gl='proud'),
 dict(n=10, t0=37.00, t1=39.00, cam=(Vector((0.4, -7.5, 1.9)), Vector((0.3, 1.2, 0.5)), 28), line=None, act='reveal', over=('strip', 'NATURE TRAIL DAY · WALK AT 4:00 P.M. · MAPS FOR THE WHOLE ESTATE')),
 dict(n=11, t0=39.00, t1=47.15, cam=(POS['Glitch'] + Vector((0.50, -1.70, 0.42)), gl_head() + Vector((0.28, 0, 0.0)), 42), line='c09', act='rule', gl='point', over=('rule', 'RULE 1 · GREEN = PLANT')),
 dict(n=12, t0=47.15, t1=53.90, cam=(POS['Momo'] + Vector((-0.35, -1.60, 0.42)), head('Momo') + Vector((-0.12, 0, -0.02)), 42), line='c10', act='counter', over=('tag', 'BUT WAIT!')),
 dict(n=13, t0=53.90, t1=59.30, cam=(POS['Pip'] + Vector((-0.15, -1.45, 0.40)), head('Pip'), 42), line='c11', act='idea', over=('idea', 'NEW IDEA')),
 dict(n=14, t0=59.30, t1=63.60, cam=(P + Vector((0.30, -1.65, 0.55)), head('Basil', -0.12), 42), line='c12', act='climb'),
]
WHO = {'momo': 'Momo', 'basil': 'Basil', 'pip': 'Pip', 'glitch': 'Glitch', 'heart': None}
_tracks = {}
def mouth(line, t):
    """How open the speaker's mouth is at time t (the published voice's own 30 fps track)."""
    if line not in _tracks:
        d = json.load(open(os.path.join(VOICE, line + ".json"))); _tracks[line] = (d['open'], d.get('fps', 30))
    op, fps = _tracks[line]; i = int((t - TL[line]['t']) * fps)
    return op[i] if 0 <= i < len(op) else 0.0

def pose(shot, t):
    line = shot['line']; spk = WHO[TL[line]['who']] if line else None; talking = bool(line) and TL[line]['t'] <= t <= TL[line]['end']
    for o in GL.values(): o.hide_render = True
    g = GL[shot.get('gl', 'idle')]; g.hide_render = shot['act'] in ('sploosh', 'stare', 'drip', 'notebook', 'swirl', 'counter_none')
    gz = 0.30 + 0.012 * math.sin(t * 2 * math.pi * 0.6)                                   # GLITCH floats and bobs a little
    if shot['act'] == 'gpop': gz = 0.30 - 0.55 * max(0.0, 1 - (t - shot['t0'] - 1.3) / 0.35) if t - shot['t0'] > 1.3 else -0.4
    if shot['act'] == 'ghop': gz += 0.07 * abs(math.sin((t - shot['t0']) * 2 * math.pi * 1.2)) * (1 if t > 34.8 else 0.2)
    g.location = POS['Glitch'] + Vector((0, 0, gz)); g.rotation_euler = (R(90), 0, R(4 * math.sin(t * 2 * math.pi * 0.4)))
    CAN.hide_render = shot['act'] != 'sploosh'
    for o in CAN.children: o.hide_render = CAN.hide_render
    top = P + Vector((0, -0.05, 0.245 - 0.18 * SCALE['Basil'] + 1.0 * SCALE['Basil']))
    for dr, ph, dx, dy in DROPS:
        dr.hide_render = CAN.hide_render; u = (ph + t * 1.6) % 1.0
        dr.location = (C + Vector((-0.27, 0, -0.04))).lerp(top + Vector((dx, dy, 0.0)), u) + Vector((0, 0, 0.05 * math.sin(math.pi * u)))
    for i, pl in enumerate(PAGES):
        pl.hide_render = shot['act'] != 'swirl'; aa = t * 1.7 + i * 2 * math.pi / len(PAGES)
        pl.location = POS['Pip'] + Vector((0.42 * math.cos(aa), 0.30 * math.sin(aa) - 0.05, 0.30 + 0.10 * math.sin(aa * 1.3 + i)))
        pl.rotation_euler = (R(70 + 20 * math.sin(aa)), R(15 * math.sin(aa * 2)), aa)
    nb.hide_render = pg.hide_render = shot['act'] not in ('notebook', 'swirl', 'wide', 'reveal', 'idea', 'stare')
    nb.location = (0.0, -0.36, 0.25); nb.rotation_euler = (R(8), 0, 0)      # held low against the belly: it never covers his face
    chest_sign.hide_render = False
    for i, (name, b) in enumerate(BUD.items()):
        h, rig, keys = b['h'], b['rig'], b['keys']; sn = lambda f, ph=0.0: math.sin(t * 2 * math.pi * f + ph + i * 1.9)
        me = (name == spk and talking); loc = b['base'].copy(); yaw = 0.0; roll = 0.0; Pz = {}
        # always alive: breathing sway, tail, ears; listeners lean a little towards whoever speaks
        Pz['spine'] = (1.5 * sn(0.5), 0, 1.5 * sn(0.35, 1.0)); Pz['head'] = (2.5 * sn(0.45, 0.7), 0, 2.5 * sn(0.4, 2.0))
        for j in range(1, 5): Pz[f'tail{j}'] = (0, 5 * sn(0.9, -0.7 * j), (4 + 3 * j) * sn(0.9, -0.7 * j + 1.0))
        fl = max(0.0, sn(0.33, 0.9)) ** 8; Pz['ear.L'] = (0, 0, -12 * fl); Pz['ear.R'] = (0, 0, 9 * fl)
        o_ = OUTSIGN[name]; gs = 0.6 if name != 'Basil' else 1.0
        Pz['arm.L'] = (-4 + 4 * sn(0.7), 0, 0); Pz['arm.R'] = (-4 + 4 * sn(0.7, 2.0), 0, 0); Pz['hand.L'] = (0, 0, 0); Pz['hand.R'] = (0, 0, 0)
        if spk and name != spk and spk in POS:
            yaw += 0.30 * math.copysign(1.0, POS[spk].x - b['base'].x)
        if me:                                                                           # the speaker nods and beats one arm, then the other
            u = t - TL[line]['t']; beat = 0.6 + 0.4 * math.sin(u * 2 * math.pi * 1.6)
            Pz['head'] = (Pz['head'][0] + 6 * math.sin(u * 2 * math.pi * 3.0), 0, Pz['head'][2] + 5 * math.sin(u * 2 * math.pi * 1.5))
            lift = 30 * beat * gs
            Pz['arm.L'] = (-8 - lift * max(0.0, math.sin(u * 2 * math.pi * 0.45)), 0, o_ * 0.3 * lift); Pz['arm.R'] = (-8 - lift * max(0.0, -math.sin(u * 2 * math.pi * 0.45)), 0, -o_ * 0.3 * lift)
            Pz['hand.L'] = (-0.6 * lift, 0, 0); Pz['hand.R'] = (-0.6 * lift, 0, 0)
            if name != 'Basil': roll = 3.0 * math.sin(u * 2 * math.pi * 1.1)
        elif name != 'Basil': roll = 2.5 * sn(0.8, 0.6)
        if name == 'Basil':
            sit = shot['act'] != 'climb' or t < 60.2
            up = 0.0 if sit else min(1.0, (t - 60.2) / 0.9)                               # he climbs out on "pot!" (PLOP)
            loc.z = 0.245 - 0.18 * SCALE[name] + up * (0.18 * SCALE[name] - 0.245) + 0.10 * math.sin(math.pi * up); loc.x += -0.42 * up
            chest_sign.location = loc + Vector((0, -0.165, 0.44 * SCALE[name])); chest_sign.rotation_euler = (R(82), 0, R(yaw * 30))
            if shot['act'] == 'sploosh': Pz['head'] = (-8 + 3 * sn(2.0), 0, 4); Pz['arm.L'] = (-25, 0, 18); Pz['arm.R'] = (-25, 0, -18)
            if shot['act'] == 'drip': Pz['head'] = (Pz['head'][0] - 4, 0, Pz['head'][2])
        if name == 'Pip' and not nb.hide_render:                                          # both arms hug the notebook
            Pz['arm.L'] = (-22, 0, -o_ * 10); Pz['arm.R'] = (-22, 0, o_ * 10); Pz['hand.L'] = (-55, 0, -o_ * 35); Pz['hand.R'] = (-55, 0, o_ * 35)
        if name == 'Pip' and shot['act'] == 'idea' and talking:                           # Pip points
            Pz['arm.R'] = (-70, 0, o_ * 25); Pz['hand.R'] = (-10, 0, 0)
        if name == 'Momo' and shot['act'] == 'counter':                                   # Momo turns to GLITCH at once
            yaw = 0.55 * min(1.0, (t - shot['t0']) / 0.3 + 0.4)
            if talking: Pz['arm.L'] = (-60, 0, o_ * 30); Pz['hand.L'] = (-25, 0, 0)
        if name in ('Momo', 'Pip') and shot['act'] == 'stare': Pz['head'] = (-3, 0, 0); yaw = 0.42
        h.location = loc; h.rotation_euler = (0, R(roll), yaw)
        for pb in rig.pose.bones: pb.rotation_euler = tuple(R(v) for v in Pz.get(pb.name, (0, 0, 0)))
        op = mouth(line, t) if me else 0.0
        for kn, val in (('Open', op), ('JawOpen', op * 0.9 if name == 'Basil' else 0), ('Oh', 0.0)):
            if kn in keys: keys[kn].value = val
        if name == 'Basil' and shot['act'] == 'sploosh' and 'JawOpen' in keys: keys['JawOpen'].value = 0.4
    c0, c1, lens = shot['cam']; cam.data.lens = lens; cam.location = c0; cam.rotation_euler = (c1 - c0).to_track_quat('-Z', 'Y').to_euler()

def overlay(im, shot, t):
    """Flat words, tags and the ? drawn over the 3D picture (high contrast, clear of the faces)."""
    d = ImageDraw.Draw(im, "RGBA"); ov = shot.get('over')
    def pill(txt, cx, y, size, fg, bg, pad=40):
        f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
        while w > 1760: size -= 4; f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
        d.rounded_rectangle([cx - w / 2 - pad, y - 16, cx + w / 2 + pad, y + size * 1.22], radius=28, fill=bg); d.text((cx - w / 2, y), txt, font=f, fill=fg)
    def qmark(cx, cy, r):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 140, 0, 255), outline=(255, 255, 255, 255), width=max(4, r // 10))
        f = ImageFont.truetype(F, int(r * 1.5)); d.text((cx - d.textlength("?", font=f) / 2, cy - r * 0.86), "?", font=f, fill="white")
    if ov:
        kind, txt = ov
        if kind == 'words': pill(txt, 960, 930, 100, (255, 214, 10, 255), (20, 24, 40, 235))
        if kind == 'strip': pill(txt, 960, 950, 56, (255, 255, 255, 255), (20, 24, 40, 235), 30)
        if kind == 'rule':                                    # GLITCH's rule: small ? from its first frame
            pill(txt, 1330, 150, 76, (20, 24, 40, 255), (120, 235, 255, 245)); qmark(1330 + 500, 150, 44)
        if kind == 'tag': pill(txt, 1500, 110, 96, (255, 255, 255, 255), (215, 40, 60, 245))
        if kind == 'idea':
            pill(txt, 380, 110, 96, (255, 255, 255, 255), (30, 150, 70, 245))
            pill('RULE 1 · GREEN = PLANT', 1400, 150, 60, (20, 24, 40, 255), (120, 235, 255, 245), 30); qmark(1400, 330, 110 if t - shot['t0'] > 1.0 else 44)
        if kind == 'page':                                    # the notebook page: Pip's sketch of Grandpa is the teacher's to paint; a plain page for now
            d.rounded_rectangle([1180, 250, 1800, 900], radius=18, fill=(246, 240, 222, 255), outline=(120, 100, 70, 255), width=8)
            f = ImageFont.truetype(F, 56); d.text((1250, 290), "GRANDPA", font=f, fill=(70, 60, 50, 255)); f = ImageFont.truetype(F, 330); d.text((1375, 400), "?", font=f, fill=(70, 60, 50, 255))
    if not GL[shot.get('gl', 'idle')].hide_render:           # the stand-in tag, as in the published episode
        f = ImageFont.truetype(F, 26); txt = "GLITCH v0.3: stand-in until the paintings arrive"; w = d.textlength(txt, font=f)
        d.rounded_rectangle([1920 - w - 44, 1030, 1904, 1070], radius=10, fill=(20, 24, 40, 200)); d.text((1920 - w - 30, 1036), txt, font=f, fill=(255, 255, 255, 255))
    return im

if mode == 'stills':
    S.cycles.samples = int(a[2]) if len(a) > 2 else 16; thumbs = []
    for sh in SHOTS:
        ln = sh['line']; t = (TL[ln]['t'] + 0.55 * TL[ln]['dur']) if ln else (sh['t0'] + 0.6 * (sh['t1'] - sh['t0']))
        if sh['act'] == 'climb': t = 61.0
        pose(sh, t); S.frame_set(int(t * FPS) + 1); raw = os.path.join(outdir, f"_raw{sh['n']:02d}.png"); S.render.filepath = raw
        bpy.ops.render.render(write_still=True)
        im = overlay(Image.open(raw).convert("RGB"), sh, t); im.save(os.path.join(outdir, f"shot{sh['n']:02d}.jpg"), quality=90)
        th = im.resize((640, 360)); dd = ImageDraw.Draw(th); lab = f"{sh['n']}  {sh['t0']:.1f}-{sh['t1']:.1f}s  " + (TL[ln]['who'].upper() + ": " + TL[ln]['text'][:44] if ln else sh['act'].upper())
        dd.rectangle([0, 336, 640, 360], fill=(0, 0, 0)); dd.text((6, 340), lab, font=ImageFont.truetype(F, 15), fill="white"); thumbs.append(th)
        print("SHOT", sh['n'], flush=True)
    cols = 3; rows = (len(thumbs) + cols - 1) // cols; sheet = Image.new("RGB", (640 * cols, 360 * rows), (30, 30, 30))
    for i, th in enumerate(thumbs): sheet.paste(th, ((i % cols) * 640, (i // cols) * 360))
    sheet.save(os.path.join(outdir, "cold_open_shots.jpg"), quality=88)
elif mode == 'frames':
    sh = next(s for s in SHOTS if s['n'] == int(a[2])); S.cycles.samples = int(a[3]) if len(a) > 3 else 8
    f0, f1 = int(round(sh['t0'] * FPS)) + 1, int(round(sh['t1'] * FPS))
    for fr in range(f0, f1 + 1, 2):
        path = os.path.join(outdir, f"f{fr:05d}.png")
        if os.path.exists(path): continue
        t = (fr - 1) / FPS; pose(sh, t); S.frame_set(fr); S.render.filepath = path; bpy.ops.render.render(write_still=True); print("FRAME", fr, flush=True)
