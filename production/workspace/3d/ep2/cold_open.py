"""Adventure S1 EP2 "The Nature Trail Mix-Up" in 3D: the COLD OPEN (0:00-1:04), line for line from the published
timeline (ep2/ref/tl_p1.json) with the published voices' mouth tracks.

  python3 -I ep2/cold_open.py stills OUTDIR [samples]      one frame from the middle of every shot + a contact sheet + the checks
  python3 -I ep2/cold_open.py plates OUTDIR [samples]      the set alone, once per shot (the background plate)
  python3 -I ep2/cold_open.py frames OUTDIR SHOT [samples] the cast alone on a clear background, every 2nd frame (30 fps), resumable
  python3 ep2/compose_cold_open.py ...                      plate + cast + flat overlays at 60 fps + the published soundtrack

Rules followed (ADVENTURE_RULES.md): heads about 30-40% of the frame height in dialogue shots; mouths move with the
voice; no face covered; buddies wear nothing; every wrong sign carries a small orange ? from its first frame; GLITCH is
the approved 3D model with his screen face and the corner tag of the published show; Pip and Momo never walk on legs (waddle / small hops), Basil walks.
Flat overlays (words, tags, the ?) are drawn at compose time so they can move at a true 60 fps."""
import bpy, sys, os, math, json, random
from mathutils import Vector
from PIL import Image, ImageDraw, ImageFont

a = [x for x in sys.argv[1:] if x != '-I' and not x.endswith('.py')]
mode, outdir = a[0], a[1]
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(HERE, 'glitch')); sys.path.insert(0, HERE); import glitch_face, buddy_face
from mathutils import Matrix
VOICE = os.environ.get("VOICE", "/home/user/render_scratch/adv_ref/production/workspace/explained2/adv_s1ep02/voice")
_tl = json.load(open(os.path.join(HERE, "ep2/ref/tl_p1.json"))); TL = _tl["lines"]; MARK = _tl["marks"]
F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
R = math.radians
FPS = 60
os.makedirs(outdir, exist_ok=True)

bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, 'sets/out/adv_set_garden.blend'))
S = bpy.context.scene
for o in S.objects:
    if o.name.startswith(('BUDDY', 'GLITCH')): o.hide_render = True
def xybox(o):
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]; return min(v.x for v in bb), max(v.x for v in bb), min(v.y for v in bb), max(v.y for v in bb), max(v.z for v in bb)
bpy.context.view_layer.update()
# The hibiscus that stood between the cameras and GLITCH moves to one new place for the WHOLE scene (never hidden per shot):
# the first spot on the lawn, well left of the stage, where its footprint touches nothing else.
HIB = [o for o in S.objects if o.name.startswith('hibiscus_6')]
if HIB:
    hb = [xybox(o) for o in HIB]; hx0, hx1, hy0, hy1 = min(b[0] for b in hb), max(b[1] for b in hb), min(b[2] for b in hb), max(b[3] for b in hb)
    others = [xybox(o) for o in S.objects if o.type == 'MESH' and o not in HIB and not o.name.startswith(('lawn', 'BUDDY', 'GLITCH'))]
    best = None                                              # nearest free lawn spot that is neither on the stage nor in front of it
    for gx in range(-70, 71, 2):
        for gy in range(-40, 71, 2):
            dx, dy = gx / 10 - (hx0 + hx1) / 2, gy / 10 - (hy0 + hy1) / 2
            if -4.5 < gx / 10 < 5.5 and gy / 10 < 5.0: continue                          # well clear of the stage and of what the cameras see behind it
            if any(b[0] < hx1 + dx + 0.15 and b[1] > hx0 + dx - 0.15 and b[2] < hy1 + dy + 0.15 and b[3] > hy0 + dy - 0.15 for b in others): continue
            if best is None or dx * dx + dy * dy < best[0]: best = (dx * dx + dy * dy, dx, dy)
    if best is None: raise SystemExit("no free place for the hibiscus")
    dx, dy = best[1], best[2]
    tops = [o for o in HIB if o.parent not in HIB]
    for o in tops: o.matrix_world = Matrix.Translation((dx, dy, 0)) @ o.matrix_world
    bpy.context.view_layer.update(); print(f"HIBISCUS moved by ({dx}, {dy}) for the whole scene: now x {hx0 + dx:.2f}..{hx1 + dx:.2f}, y {hy0 + dy:.2f}..{hy1 + dy:.2f}")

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
    BUD[name] = dict(h=h, rig=rig, keys=keys, base=POS[name].copy(), objs=objs)
# Pip's Nature Notebook (held against his chest)
bpy.ops.mesh.primitive_cube_add(size=1); nb = bpy.context.object; nb.name = "notebook"; nb.scale = (0.24, 0.06, 0.26); nb.data.materials.append(COVER)
bpy.ops.mesh.primitive_cube_add(size=1); pg = bpy.context.object; pg.scale = (0.28, 0.05, 0.34); pg.location = (0.012, 0, 0.01); pg.data.materials.append(PAPER)
nb.parent = BUD['Pip']['h']; pg.parent = nb; pg.scale = (0.93, 0.75, 0.94)
# GLITCH v0.3: the approved 3D model (glitch/GLITCH_3D_v3.blend), about 0.62 of a buddy's height as in the published show
GS = 0.34
with bpy.data.libraries.load(os.path.join(HERE, 'glitch/GLITCH_3D_v3.blend')) as (src, dst): dst.objects = [n for n in src.objects if n not in ('CAM', 'SUN')]
GOBJ = [o for o in dst.objects if o and o.type not in ('CAMERA', 'LIGHT')]
for o in GOBJ: S.collection.objects.link(o)
GRIG = next(o for o in GOBJ if o.type == 'ARMATURE'); GHOLD = bpy.data.objects.new("GLITCH_HOLD", None); S.collection.objects.link(GHOLD); GRIG.parent = GHOLD; GHOLD.scale = (GS,) * 3; GHOLD.location = POS['Glitch']
for sd in ("L", "R"): GRIG.data.bones[f"forearm.{sd}"].inherit_scale = 'NONE'
# his arm poses, straight from the published drawing code (glitch3.js G3ARMS): [shoulder, elbow, hand] in its units, picture-left arm then picture-right arm
G3ARMS = {'idle': [[[112, 360], [70, 400], [74, 448]], [[388, 360], [430, 400], [426, 448]]], 'up': [[[110, 330], [52, 268], [60, 168]], [[390, 330], [448, 268], [440, 168]]],
          'out': [[[108, 340], [44, 330], [26, 270]], [[392, 340], [456, 330], [474, 270]]], 'proud': [[[112, 352], [34, 384], [106, 432]], [[388, 352], [466, 384], [394, 432]]],
          'point': [[[112, 360], [70, 400], [74, 448]], [[390, 334], [440, 318], [462, 298]]]}
def _gturn(pb, deg):
    M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, 'Y') @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
def glitch_arms(pose_a, pose_b=None, k=0.0, t=0.0):
    """Set both tube arms from the 2D pose table (blending pose_a -> pose_b by k); the tubes stretch, the hands keep their size."""
    for pb in GRIG.pose.bones: pb.matrix_basis = Matrix()
    bpy.context.view_layer.update()
    for idx, sd in ((0, "R"), (1, "L")):                       # picture-left is his right arm
        A = G3ARMS[pose_a][idx]; B = G3ARMS[pose_b or pose_a][idx]; pts = [[A[i][j] + (B[i][j] - A[i][j]) * k for j in (0, 1)] for i in range(3)]
        pts[2][0] += 5 * math.sin(t * 2 * math.pi * 0.7 + idx * 2); pts[2][1] += 4 * math.sin(t * 2 * math.pi * 0.9 + idx)        # the hands never freeze
        turned = 0.0
        for bn, (p0, p1) in ((f"arm.{sd}", (pts[0], pts[1])), (f"forearm.{sd}", (pts[1], pts[2]))):
            pb = GRIG.pose.bones[bn]; b = pb.bone; rd = b.tail_local - b.head_local; ar = math.atan2(rd.x, rd.z); dx, dz = (p1[0] - p0[0]) / 507.0, -(p1[1] - p0[1]) / 507.0
            pb.scale = (1, max(0.3, math.hypot(dx, dz) / math.hypot(rd.x, rd.z)), 1); bpy.context.view_layer.update()
            th = math.degrees(math.atan2(dx, dz) - ar) - turned; th = (th + 180) % 360 - 180; _gturn(pb, th)
            if bn.startswith("arm"): turned = th
    _gturn(GRIG.pose.bones['antenna'], 7 * math.sin(t * 2 * math.pi * 0.8))
def glitch_show(on):
    for o in GOBJ: o.hide_render = not on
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
bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.02, depth=C.z - 0.09, location=(C.x + 0.03, C.y, (C.z - 0.09) / 2)); stand = bpy.context.object; stand.data.materials.append(WOOD)
bpy.ops.mesh.primitive_cube_add(size=1, location=(C.x + 0.02, C.y, C.z - 0.085)); shelf = bpy.context.object; shelf.scale = (0.20, 0.16, 0.02); shelf.rotation_euler = (0, R(-24), 0); shelf.data.materials.append(WOOD)
random.seed(4); DROPS = []
for i in range(40):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=random.uniform(0.006, 0.010)); dr = bpy.context.object; dr.scale = (1, 1, 1.9); dr.data.materials.append(WATER)
    for p in dr.data.polygons: p.use_smooth = True
    DROPS.append((dr, random.random(), random.uniform(-0.09, 0.09), random.uniform(-0.07, 0.07)))
# loose drawings that swirl round Pip (shot 7)
PAGES = []
for i in range(9):
    bpy.ops.mesh.primitive_plane_add(size=1); pl = bpy.context.object; pl.scale = (0.10, 0.13, 1); pl.data.materials.append(PAPER); PAGES.append(pl)

# the title sign (blank; the words are stamped on as a flat overlay) on the first free lawn spot at the back of the stage
tim = Image.new("RGB", (900, 520), (252, 250, 240)); ImageDraw.Draw(tim).rectangle([10, 10, 889, 509], outline=(40, 90, 40), width=14)
_oth = [xybox(o) for o in S.objects if o.type == 'MESH' and not o.name.startswith('lawn')]
bpy.context.view_layer.update(); _oth = [xybox(o) for o in S.objects if o.type == 'MESH' and not o.name.startswith('lawn')]; TS = None
for gy in range(-30, 90, 2):                                  # a spot far from the stage (so the blank board is in no other shot) with a clear view for its camera
    for gx in sorted(range(-90, 91, 2), key=abs):
        x, y = gx / 10, gy / 10
        if -5.0 < x < 6.0 and y < 6.0: continue
        if any(b[0] < x + 0.75 and b[1] > x - 0.75 and b[2] < y + 0.25 and b[3] > y - 2.1 and (b[4] > 0.30 or b[3] > y - 0.3) for b in _oth): continue
        TS = Vector((x, y, 0)); break
    if TS: break
title_sign = post_sign("sign_title", tim, TS, 1.0, 0.60); print("TITLE SIGN at", [round(v, 2) for v in TS])
# the reveal's props: a grasshopper on a big leaf (its own object, it can hop) and a red-leaf plant in a pot
GREENP = mat("gh_green", (0.30, 0.62, 0.16), 0.6); LEAFM = mat("gh_leaf", (0.16, 0.42, 0.14), 0.6); REDL = mat("red_leaf", (0.62, 0.10, 0.10), 0.6)
def blob(name, loc, sc, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=1, location=loc); o = bpy.context.object; o.name = name; o.scale = sc; o.rotation_euler = tuple(R(v) for v in rot); o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    return o
GHP = P + Vector((3.2, 0.62, 0)); blob("gh_stem", GHP + Vector((0, 0, 0.09)), (0.012, 0.012, 0.09), LEAFM); blob("gh_leaf", GHP + Vector((0, -0.02, 0.19)), (0.17, 0.11, 0.012), LEAFM, (8, 0, 20))
GH = bpy.data.objects.new("GRASSHOPPER", None); S.collection.objects.link(GH); GH.location = GHP + Vector((0, -0.02, 0.215))
for nm, lo, sc, ro in (("gh_body", (0, 0, 0.012), (0.045, 0.014, 0.014), (0, 0, 0)), ("gh_head", (-0.05, 0, 0.018), (0.016, 0.014, 0.016), (0, 0, 0)), ("gh_legL", (0.02, 0.016, 0.02), (0.035, 0.005, 0.006), (0, -45, 0)), ("gh_legR", (0.02, -0.016, 0.02), (0.035, 0.005, 0.006), (0, -45, 0))):
    o = blob(nm, lo, sc, GREENP, ro); o.parent = GH
RP = P + Vector((-2.6, 1.05, 0)); bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.07, radius2=0.10, depth=0.13, location=RP + Vector((0, 0, 0.065))); bpy.context.object.data.materials.append(TERR)
for i_ in range(7): blob(f"red_leaf_{i_}", RP + Vector((0.07 * math.cos(i_ * 0.9), 0.07 * math.sin(i_ * 0.9), 0.20 + 0.03 * (i_ % 3))), (0.035, 0.07, 0.008), REDL, (25 + 8 * i_, 0, i_ * 51))
# the biscuit Basil ran off with (the inset picture only)
BISC = blob("biscuit", (0, 0, -5), (0.05, 0.05, 0.012), mat("biscuit", (0.80, 0.58, 0.30), 0.9))
CAST = set(GOBJ) | {nb, pg, chest_sign, GH, BISC} | set(GH.children) | {d_[0] for d_ in DROPS} | set(PAGES)
for b_ in BUD.values(): CAST |= set(b_['objs'])
cam = bpy.data.objects.new("CAM_EP2", bpy.data.cameras.new("CAM_EP2")); S.collection.objects.link(cam); S.camera = cam
S.render.engine = 'CYCLES'; S.cycles.use_denoising = True; S.render.resolution_x = 1920; S.render.resolution_y = 1080; S.render.resolution_percentage = 100
S.render.film_transparent = False; S.cycles.max_bounces = 3; S.render.use_persistent_data = True

def head(name, dz=0.0):               # where a buddy's head is (for aiming the camera)
    b = BUD[name]; return b['base'] + Vector((0, -0.05, (0.74 + dz) * SCALE[name] + (0.105 if name == 'Basil' else 0)))
def gl_head(): return POS['Glitch'] + Vector((0, 0, 0.58 * GS))      # the middle of his screen

# ---------------------------------------------------------------- the shots (cuts fall between lines, every shot under 10 s)
#  t0, t1, camera (position, look-at, lens), who talks (line id), GLITCH's pose, extra action, flat overlay
SHOTS = [
 dict(n=1,  t0=0.00,  t1=1.50,  kind='INS',  cam=(P + Vector((0.30, -1.75, 0.62)), P + Vector((0.10, 0, 0.52)), 42), line=None, act='sploosh', over=('words', 'IS BASIL A PLANT?')),
 dict(n=2,  t0=1.50,  t1=4.10,  kind='TWO',  cam=(POS['Momo'] + Vector((0.20, -1.75, 0.42)), (head('Momo') + head('Pip')) / 2, 42), line='c01', act='stare'),
 dict(n=3,  t0=4.10,  t1=7.90,  kind='CU',   cam=(P + Vector((0.18, -1.40, 0.62)), head('Basil'), 42), line='c02', act='drip'),
 dict(n=4,  t0=7.90,  t1=12.20, kind='WIDE', cam=(Vector((3.4, -5.0, 1.30)), Vector((1.0, 0.2, 0.55)), 32), line='c03', act='wide'),
 dict(n=5,  t0=12.20, t1=17.40, kind='MED',  cam=(POS['Pip'] + Vector((-0.10, -1.55, 0.40)), head('Pip', -0.10), 42), line='c04', act='notebook'),
 dict(n=6,  t0=17.40, t1=22.30, kind='INS',  cam=(POS['Pip'] + Vector((0.45, -1.30, 0.50)), head('Pip', -0.04), 50), line='c05', act='notebook', over=('page', None)),
 dict(n=7,  t0=22.30, t1=27.10, kind='CU',   cam=(POS['Pip'] + Vector((-0.25, -1.40, 0.36)), head('Pip'), 42), line='c06', act='swirl'),
 dict(n=8,  t0=27.10, t1=31.40, kind='MED',  cam=(POS['Glitch'] + Vector((0.42, -1.45, 0.34)), gl_head() + Vector((0.16, 0, 0.03)), 42), line='c07', act='gpop', gl=('idle', 'up'), face='happy'),
 dict(n=9,  t0=31.40, t1=36.90, kind='CU',   cam=(POS['Glitch'] + Vector((0.08, -1.00, 0.26)), gl_head() + Vector((0, 0, 0.02)), 42), line='c08', act='ghop', gl=('proud', 'proud'), face='proud'),
 dict(n=10, t0=36.90, t1=38.80, kind='WIDE', cam=(Vector((0.4, -7.5, 1.9)), Vector((0.3, 1.2, 0.5)), 28), line=None, act='reveal', gl=('out', 'out'), face='proud', over=('strip', 'NATURE TRAIL DAY · WALK AT 4:00 P.M. · MAPS FOR THE WHOLE ESTATE')),
 dict(n=11, t0=38.80, t1=47.10, kind='MED',  cam=(POS['Glitch'] + Vector((0.40, -1.30, 0.32)), gl_head() + Vector((0.20, 0, 0.03)), 42), line='c09', act='rule', gl=('idle', 'point'), face='happy', over=('rule', 'RULE 1 · GREEN = PLANT')),
 dict(n=12, t0=47.10, t1=53.90, kind='TWO',  cam=(Vector((1.30, -1.90, 0.46)), Vector((0.70, -0.25, 0.29)), 28), line='c10', act='counter', gl=('idle', 'idle'), face='oops', ghead='...', over=('tag', 'BUT WAIT!')),
 dict(n=13, t0=53.90, t1=59.30, kind='CU',   cam=(POS['Pip'] + Vector((-0.15, -1.45, 0.40)), head('Pip'), 42), line='c11', act='idea', gl=('idle', 'idle'), face='curious', ghead='?', over=('idea', 'NEW IDEA')),
 dict(n=14, t0=59.30, t1=63.615, kind='CU',  cam=(P + Vector((0.30, -1.65, 0.55)), head('Basil', -0.12), 42), line='c12', act='climb', gl=('idle', 'idle'), face='surprised'),
 dict(n=15, t0=63.615, t1=67.215, kind='CARD', cam=(Vector((2.4, 3.55, 0.86)), Vector((2.4, 5.2, 0.98)), 50), line=None, act='title', gl=('idle', 'idle'), face='happy', over=('title', 'THE NATURE TRAIL MIX-UP!')),
]
for sh_ in SHOTS:                                              # cuts only in the gaps between lines
    for k_, ln_ in TL.items():
        if ln_['t'] < 68 and ln_['t'] + 0.02 < sh_['t0'] < ln_['end'] - 0.02: print(f"CUT INSIDE A LINE: shot {sh_['n']} starts {sh_['t0']} inside {k_} ({ln_['t']:.2f}-{ln_['end']:.2f})")
WHO = {'momo': 'Momo', 'basil': 'Basil', 'pip': 'Pip', 'glitch': None, 'heart': None}
_tracks = {}
def mouth(line, t):
    """How open the speaker's mouth is at time t (the published voice's own 30 fps track)."""
    if line not in _tracks:
        d = json.load(open(os.path.join(VOICE, line + ".json"))); _tracks[line] = (d['open'], d.get('fps', 30))
    op, fps = _tracks[line]; i = int((t - TL[line]['t']) * fps)
    return op[i] if 0 <= i < len(op) else 0.0

def pose(shot, t):
    line = shot['line']; spk = WHO[TL[line]['who']] if line else None; spk = 'Glitch' if (line and TL[line]['who'] == 'glitch') else spk; talking = bool(line) and TL[line]['t'] <= t <= TL[line]['end']
    # GLITCH: not in the scene until he pops in (BLIP, the published 'gpop' mark); then on his mark for the rest of the scene
    gon = t >= MARK['gpop'] - 0.02; glitch_show(gon)
    if gon:
        pa, pb_ = shot.get('gl', ('idle', 'idle')); u = t - max(shot['t0'], MARK['gpop']); kk = min(1.0, max(0.0, (u - 0.5) / 0.45)); kk = kk * kk * (3 - 2 * kk)
        if shot['act'] == 'rule': kk = min(1.0, max(0.0, (t - MARK['r1'] + 0.3) / 0.4))                    # he points as RULE 1 lights
        glitch_arms(pa, pb_, kk, t)
        pop = min(1.0, (t - MARK['gpop']) / 0.28); sc = GS * (1.0 if pop >= 1 else (1.18 * math.sin(pop * math.pi / 2) ** 0.7 if pop < 0.8 else 1.18 - 0.18 * (pop - 0.8) / 0.2))
        hop = 0.0
        if shot['act'] == 'ghop': hop = 0.05 * max(0.0, math.sin((t - MARK['ghop']) / 0.42 * math.pi)) if MARK['ghop'] <= t <= MARK['ghop'] + 0.42 else 0.0
        if gtalk := (spk == 'Glitch' and talking): hop += 0.004 * abs(math.sin(t * 2 * math.pi * 3))
        GHOLD.scale = (sc,) * 3; GHOLD.location = POS['Glitch'] + Vector((0, 0, hop)); GHOLD.rotation_euler = (0, R(2.0 * math.sin(t * 2 * math.pi * 0.27)), R(-14 if shot['act'] in ('counter', 'idea') else 6 * math.sin(t * 2 * math.pi * 0.2)))
        op_ = mouth(line, t) if gtalk else 0.0; fc = shot.get('face', 'happy')
        if shot['act'] == 'gpop' and t < MARK['gpop'] + 0.5: fc = 'surprised'
        if shot['act'] == 'counter' and t < TL['c10']['t'] + 0.3: fc = 'surprised'
        glitch_face.set_face('talk' if op_ > 0.12 and fc not in ('sad', 'oops') else fc, m=0 if op_ <= 0.12 else 1 if op_ < 0.5 else 2, b=1 if (t + 0.7) % 3.4 < 0.12 else 0, head=shot.get('ghead'))
    wet = shot['act'] in ('sploosh', 'drip') and t < 6.5                               # the can drips onto Basil at the start, then runs dry
    top = P + Vector((0, -0.05, 0.245 - 0.18 * SCALE['Basil'] + 1.0 * SCALE['Basil']))
    for dr, ph, dx, dy in DROPS:
        dr.hide_render = not wet or (shot['act'] == 'drip' and ph > 0.35); u = (ph + t * 1.6) % 1.0
        dr.location = (C + Vector((-0.27, 0, -0.04))).lerp(top + Vector((dx, dy, 0.0)), u) + Vector((0, 0, 0.05 * math.sin(math.pi * u)))
    for i, pl in enumerate(PAGES):
        pl.hide_render = t < MARK['flutter'] - 0.3; aa = t * 1.7 + i * 2 * math.pi / len(PAGES)          # they fly out of the notebook at FLUTTER and land round Pip
        air = POS['Pip'] + Vector((0.42 * math.cos(aa), 0.30 * math.sin(aa) - 0.05, 0.30 + 0.10 * math.sin(aa * 1.3 + i))); gnd = POS['Pip'] + Vector((0.34 * math.cos(i * 2.4) + 0.05, -0.22 - 0.16 * abs(math.sin(i * 1.7)), 0.004 + 0.0007 * i))
        f_ = min(1.0, max(0.0, (t - 26.6) / 0.5)); pl.location = air.lerp(gnd, f_ * f_ * (3 - 2 * f_))
        pl.rotation_euler = (R((70 + 20 * math.sin(aa)) * (1 - f_)), R(15 * math.sin(aa * 2) * (1 - f_)), aa if f_ < 1 else i * 1.3)
    nb.hide_render = pg.hide_render = False                                              # Pip holds his notebook in every shot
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
            sit = shot['act'] not in ('climb', 'title') or t < MARK['plop'] - 0.55
            up = 0.0 if sit else min(1.0, (t - (MARK['plop'] - 0.55)) / 0.6)                # he lands on PLOP                               # he climbs out on "pot!" (PLOP)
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
        # eyes (the teacher's eye sheets): everyone blinks; the look follows the moment
        ey = 'open'
        if shot['act'] == 'stare' and name != 'Basil': ey = 'surprised'
        if name == 'Basil' and shot['act'] == 'sploosh': ey = 'closed'
        if name == 'Basil' and shot['act'] == 'drip' and t > TL['c02']['t'] + 0.55 * TL['c02']['dur']: ey = 'half'            # "...Actually, I have no idea."
        if name == 'Pip' and shot['act'] == 'swirl': ey = 'left' if math.sin(t * 2.2) > 0 else 'right'                          # he watches his drawings fly
        if name == 'Momo' and shot['act'] == 'counter': ey = 'surprised' if t < TL['c10']['t'] + 0.5 else 'determined'
        if name == 'Pip' and shot['act'] == 'idea' and talking: ey = 'happy' if t > TL['c11']['t'] + 0.6 * TL['c11']['dur'] else 'open'
        if name == 'Basil' and shot['act'] == 'climb': ey = 'determined'
        buddy_face.set_eyes(name, ey, blink=buddy_face.blink_at(t, phase=i * 1.3))
        op = mouth(line, t) if me else 0.0
        for kn, val in (('Open', op), ('JawOpen', op * 0.9 if name == 'Basil' else 0), ('Oh', 0.0)):
            if kn in keys: keys[kn].value = val
        if name == 'Basil' and shot['act'] == 'sploosh' and 'JawOpen' in keys: keys['JawOpen'].value = 0.4
    GH.location = GHP + Vector((0, -0.02, 0.215 + (0.10 * abs(math.sin((t - 37.2) * math.pi / 0.5)) if 37.2 < t < 37.7 else 0)))      # the grasshopper hops in the reveal
    c0, c1, lens = shot['cam']
    if shot['act'] == 'title': c1 = TS + Vector((0, 0, 0.86)); c0 = c1 + Vector((0.25, -1.95, 0.06))
    cam.data.lens = lens; cam.location = c0; cam.rotation_euler = (c1 - c0).to_track_quat('-Z', 'Y').to_euler()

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
        if kind == 'tag':
            pill(txt, 1500, 110, 96, (255, 255, 255, 255), (215, 40, 60, 245))
            ip = os.path.join(HERE, "ep2/ref/inset_basil_biscuit.png"); u = t - (TL['c10']['t'] + 1.0)
            if os.path.exists(ip) and u > 0:                   # the inset: Basil running off with her biscuit
                k = min(1.0, u / 0.25); x0, y0, w, h = 70, 70, int(500 * k), int(380 * k)
                if w > 40:
                    pan = Image.new("RGB", (500, 380), (150, 205, 245)); pd = ImageDraw.Draw(pan); pd.rectangle([0, 270, 500, 380], fill=(140, 203, 110))
                    spr = Image.open(ip).convert("RGBA").resize((300, 300), Image.LANCZOS); bx = 100 + int(24 * math.sin(u * 2 * math.pi * 0.5)); by = 44 - int(18 * abs(math.sin(u * 2 * math.pi * 2.2)))
                    for q in range(8): gx_ = int((q * 90 - u * 420) % 640) - 70; pd.rounded_rectangle([gx_, 300 + (q % 3) * 22, gx_ + 46, 308 + (q % 3) * 22], radius=4, fill=(110, 180, 90))      # the ground rushes past
                    pan.paste(spr, (bx, by), spr)
                    if t >= MARK['crunch']: pd.text((250 - pd.textlength("CRUNCH!", font=ImageFont.truetype(F, 54)) / 2, 14), "CRUNCH!", font=ImageFont.truetype(F, 54), fill=(200, 60, 20))
                    d.rounded_rectangle([x0 - 10, y0 - 10, x0 + w + 10, y0 + h + 10], radius=26, fill=(255, 255, 255, 255)); im.paste(pan.resize((w, h)), (x0, y0))
        if kind == 'title':                                   # the title, stamped onto the trail sign (the published 'title' mark)
            u = t - (MARK['title'] + 0.05)
            if u >= 0:
                k = 1.0 + 0.6 * max(0.0, 1 - u / 0.18); lay = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
                for i_, ln_ in enumerate(("THE NATURE TRAIL", "MIX-UP!")):
                    f = ImageFont.truetype(F, 118 if i_ == 0 else 170); ld.text((960 - ld.textlength(ln_, font=f) / 2, 330 + i_ * 150), ln_, font=f, fill=(200, 60, 40, 255) if i_ else (30, 110, 40, 255))
                if k > 1.001: lay = lay.resize((int(1920 * k), int(1080 * k)), Image.BILINEAR).crop((int(960 * (k - 1)), int(540 * (k - 1)), int(960 * (k - 1)) + 1920, int(540 * (k - 1)) + 1080))
                im.paste(lay, (0, 0), lay)
            if u > 0.6: pill("TheOneApp · Adventure · SEASON 1 · EP 2", 960, 960, 54, (255, 255, 255, 255), (20, 24, 40, 235), 30)
        if kind == 'idea':
            pill(txt, 380, 110, 96, (255, 255, 255, 255), (30, 150, 70, 245))
            pill('RULE 1 · GREEN = PLANT', 1400, 150, 60, (20, 24, 40, 255), (120, 235, 255, 245), 30); qmark(1400, 330, 110 if t - shot['t0'] > 1.0 else 44)
        if kind == 'page':                                    # the notebook page, exactly as drawn in the published episode (the teacher: reuse it)
            pg_ = Image.open(os.path.join(HERE, "ep2/ref/grandpa_page.png")).convert("RGB").resize((760, 560), Image.LANCZOS)
            im.paste((40, 34, 70), (1090, 250, 1090 + 780, 250 + 580)); im.paste(pg_, (1100, 260))
    if t >= MARK['gpop'] - 0.02 and shot['kind'] != 'CARD':   # the stand-in tag, as in the published episode
        f = ImageFont.truetype(F, 26); txt = "GLITCH v0.3: stand-in until the paintings arrive"; w = d.textlength(txt, font=f)
        d.rounded_rectangle([1920 - w - 44, 1030, 1904, 1070], radius=10, fill=(20, 24, 40, 200)); d.text((1920 - w - 30, 1036), txt, font=f, fill=(255, 255, 255, 255))
    return im

from bpy_extras.object_utils import world_to_camera_view
import numpy as np
SETBIG = [(o.name, xybox(o)) for o in S.objects if o.type == 'MESH' and o not in CAST and not o.name.startswith(('lawn', 'trail_paver', 'spur_', 'butterfly', 'cloud')) and o not in (pot, rim, so)]
def actors(t): return [n for n in BUD] + (['Glitch'] if t >= MARK['gpop'] else [])
def a_base(n): return BUD[n]['h'].location.copy() if n in BUD else GHOLD.location.copy()
def a_height(n): return (1.0 * SCALE[n]) if n in BUD else GS
def checks(sh, t, im):
    """The teacher's cold-open checks, measured on the rendered frame and the scene."""
    L = []; mean = float(np.asarray(im.convert("L")).mean())
    if mean < 45: L.append(f"DARK FRAME (mean brightness {mean:.0f}/255)")
    inframe = []
    for n in actors(t):
        b = a_base(n); cx = (CXM.get(n, 0) * 0); top = world_to_camera_view(S, cam, b + Vector((0, 0, a_height(n)))); feet = world_to_camera_view(S, cam, b + Vector((0, 0, 0.01)))
        hd = world_to_camera_view(S, cam, b + Vector((0, 0, a_height(n) * 0.72)))
        if not (0 < hd.x < 1 and 0 < hd.y < 1 and hd.z > 0): continue
        inframe.append(n)
        if sh['kind'] in ('WIDE', 'MED') and not (0.0 < top.y < 1.0 and 0.0 < feet.y < 1.0): L.append(f"{n} not head-to-feet in a {sh['kind']} shot (top {top.y:.2f}, feet {feet.y:.2f})")
        if top.y > 1.0: L.append(f"{n}'s head is cut by the top of the frame ({top.y:.2f})")
        if n != 'Basil' and abs(b.z) > 0.06: L.append(f"{n} is off the ground by {b.z:.3f}")
        # the STAGE rule: nothing taller than 0.3 between the camera and the actor
        c0 = cam.location; tgt = b + Vector((0, 0, a_height(n) * 0.5))
        for nm, (x0, x1, y0, y1, zt) in SETBIG:
            if zt < 0.30: continue
            for f in np.linspace(0.04, 0.88, 60):
                q = c0.lerp(tgt, f)
                if x0 < q.x < x1 and y0 < q.y < y1 and q.z < zt: L.append(f"STAGE: {nm} (top {zt:.2f}) stands between the camera and {n}"); break
    return mean, inframe, L
def render_full(sh, t, path, samples):
    S.render.film_transparent = False; S.cycles.samples = samples; pose(sh, t); S.frame_set(int(t * FPS) + 1); S.render.filepath = path; bpy.ops.render.render(write_still=True)
if mode == 'stills':
    thumbs = []; report = []
    for sh in [s_ for s_ in SHOTS if not os.environ.get('ONLY') or str(s_['n']) in os.environ['ONLY'].split(',')]:
        ln = sh['line']; t = (TL[ln]['t'] + 0.55 * TL[ln]['dur']) if ln else (sh['t0'] + 0.6 * (sh['t1'] - sh['t0']))
        if sh['act'] == 'climb': t = MARK['plop'] + 0.6
        if sh['act'] == 'gpop': t = 30.2
        if sh['act'] == 'title': t = 65.5
        if sh['act'] == 'counter': t = MARK['crunch'] + 0.6
        raw = os.path.join(outdir, f"_raw{sh['n']:02d}.png"); render_full(sh, t, raw, int(a[2]) if len(a) > 2 else 16)
        im = Image.open(raw).convert("RGB"); mean, inframe, L = checks(sh, t, im); im = overlay(im, sh, t); im.save(os.path.join(outdir, f"shot{sh['n']:02d}.jpg"), quality=90)
        report.append(f"shot {sh['n']:2d}  {sh['t0']:6.2f}-{sh['t1']:6.2f}s  {sh['kind']:4s}  brightness {mean:5.1f}  in frame: {', '.join(inframe) or '-'}  " + ("OK" if not L else "FAULTS: " + "; ".join(sorted(set(L)))))
        th = im.resize((640, 360)); dd = ImageDraw.Draw(th); lab = f"{sh['n']}  {int(sh['t0'] // 60)}:{sh['t0'] % 60:04.1f}  {sh['kind']}  " + (TL[ln]['who'].upper() + ": " + TL[ln]['text'][:40] if ln else sh['act'].upper())
        dd.rectangle([0, 336, 640, 360], fill=(0, 0, 0)); dd.text((6, 340), lab, font=ImageFont.truetype(F, 15), fill="white"); thumbs.append(th)
        print("SHOT", sh['n'], flush=True)
    cols = 3; rows = (len(thumbs) + cols - 1) // cols; sheet = Image.new("RGB", (640 * cols, 360 * rows), (30, 30, 30))
    for i, th in enumerate(thumbs): sheet.paste(th, ((i % cols) * 640, (i // cols) * 360))
    sheet.save(os.path.join(outdir, "cold_open_shots.jpg"), quality=88); open(os.path.join(outdir, "cold_open_checks.txt"), "w").write("\n".join(report) + "\n"); print("\n".join(report))
elif mode == 'inset':                                         # one clear-background picture of Basil running off with the biscuit
    for o in S.objects: o.hide_render = o.type == 'MESH'
    b = BUD['Basil']
    for o in b['objs']: o.hide_render = False
    BISC.hide_render = False; b['h'].location = (0, -40, 0); b['h'].rotation_euler = (0, R(-8), R(90))
    for pb in b['rig'].pose.bones: pb.rotation_euler = tuple(R(v) for v in {'arm.L': (-75, 0, 10), 'arm.R': (-75, 0, -10), 'hand.L': (-30, 0, 0), 'hand.R': (-30, 0, 0), 'leg.L': (-35, 0, 0), 'leg.R': (30, 0, 0), 'tail1': (0, 0, 14), 'tail2': (0, 0, 14), 'spine': (10, 0, 0)}.get(pb.name, (0, 0, 0)))
    if 'JawOpen' in b['keys']: b['keys']['JawOpen'].value = 0.5
    BISC.location = (0.20, -40.0, 0.36); BISC.rotation_euler = (R(90), 0, R(20)); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 0.95; cam.location = (0.02, -45, 0.32); cam.rotation_euler = (R(90), 0, 0)
    S.render.film_transparent = True; S.cycles.samples = 48; S.render.resolution_x = S.render.resolution_y = 700; S.render.filepath = os.path.join(HERE, "ep2/ref/inset_basil_biscuit.png"); S.render.image_settings.color_mode = 'RGBA'; bpy.ops.render.render(write_still=True)
elif mode == 'plates':                                        # the set alone, once per shot
    for sh in SHOTS:
        path = os.path.join(outdir, f"plate{sh['n']:02d}.png")
        if os.path.exists(path): continue
        pose(sh, (sh['t0'] + sh['t1']) / 2)
        for o in CAST: o.hide_render = True
        S.render.film_transparent = False; S.cycles.samples = int(a[2]) if len(a) > 2 else 48; S.frame_set(1); S.render.filepath = path; bpy.ops.render.render(write_still=True); print("PLATE", sh['n'], flush=True)
elif mode == 'frames':                                        # the cast alone on a clear background (the set only catches their shadows and hides what is behind it)
    sh = next(s_ for s_ in SHOTS if s_['n'] == int(a[2])); S.cycles.samples = int(a[3]) if len(a) > 3 else 8; S.render.film_transparent = True; S.render.image_settings.color_mode = 'RGBA'
    S.render.use_persistent_data = not os.environ.get('NOPERSIST')            # keep the set in memory between pictures: only the cast is rebuilt
    for o in S.objects:
        if o.type == 'MESH' and o not in CAST: o.is_shadow_catcher = True
    f0, f1 = int(round(sh['t0'] * FPS)) + 1, int(round(sh['t1'] * FPS))
    for fr in range(f0, f1 + 1, 2):
        path = os.path.join(outdir, f"f{fr:05d}.png")
        if os.path.exists(path): continue
        import time as _tm; _t0 = _tm.time(); t = (fr - 1) / FPS; pose(sh, t); _t1 = _tm.time(); S.frame_set(fr); _t2 = _tm.time(); S.render.filepath = path
        # render only the part of the picture the cast (and their shadows) are in: the rest of a cast picture is clear anyway
        from bpy_extras.object_utils import world_to_camera_view as w2c
        bpy.context.view_layer.update(); uv = [w2c(S, cam, o.matrix_world @ Vector(c)) for o in CAST if o.type == 'MESH' and not o.hide_render for c in o.bound_box]
        uv = [p for p in uv if p.z > 0]
        if uv and not os.environ.get('NOBORDER'):
            x0, x1, y0, y1 = min(p.x for p in uv), max(p.x for p in uv), min(p.y for p in uv), max(p.y for p in uv); mx = 0.10 + 0.25 * (x1 - x0); my = 0.06 + 0.15 * (y1 - y0)
            S.render.use_border = True; S.render.use_crop_to_border = False
            S.render.border_min_x, S.render.border_max_x, S.render.border_min_y, S.render.border_max_y = max(0.0, x0 - mx), min(1.0, x1 + mx), max(0.0, y0 - my * 1.6), min(1.0, y1 + my)
        bpy.ops.render.render(write_still=True); print("FRAME", fr, "border %.2f-%.2f x %.2f-%.2f" % (S.render.border_min_x, S.render.border_max_x, S.render.border_min_y, S.render.border_max_y), "pose %.1fs frame_set %.1fs render %.1fs" % (_t1 - _t0, _t2 - _t1, _tm.time() - _t2), flush=True)
elif mode == 'saveblend':                                     # one self-contained .blend of a shot's cast picture (for timing on another machine)
    sh = next(s_ for s_ in SHOTS if s_['n'] == int(a[2])); S.cycles.samples = int(a[3]) if len(a) > 3 else 4; S.render.film_transparent = True; S.render.image_settings.color_mode = 'RGBA'
    for o in S.objects:
        if o.type == 'MESH' and o not in CAST: o.is_shadow_catcher = True
    t = (sh['t0'] + sh['t1']) / 2; pose(sh, t); S.frame_set(int(t * FPS) + 1)
    for im_ in bpy.data.images:
        try:
            if im_.source == 'GENERATED' or im_.is_dirty: im_.pack()
        except RuntimeError: pass
    fp_ = os.path.join(outdir, "shot.blend"); bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=fp_, compress=True); print("SAVED", fp_, os.path.getsize(fp_) // 1048576, "MB")
elif mode == 'compose':                                       # plate + cast + flat overlays at a true 60 fps, with the published soundtrack untouched
    import subprocess
    out = a[2]; snd = os.environ.get("SOUND", "/home/user/render_scratch/ep2/sound/adventure_s1ep02_soundtrack.m4a"); END = SHOTS[-1]['t1']; shots = [s_ for s_ in SHOTS if not os.environ.get("ONLY") or str(s_['n']) in os.environ["ONLY"].split(",")]
    T0 = shots[0]['t0']; T1 = shots[-1]['t1']
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', '60', '-i', '-', '-ss', f"{T0:.4f}", '-t', f"{T1 - T0:.4f}", '-i', snd,
                           '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    missing = 0
    for sh in shots:
        plate = Image.open(os.path.join(outdir, f"plate{sh['n']:02d}.png")).convert("RGBA"); fdir = os.path.join(outdir, f"shot{sh['n']:02d}"); f0, f1 = int(round(sh['t0'] * FPS)) + 1, int(round(sh['t1'] * FPS)); last = None; lastk = None
        for fr in range(f0, f1 + 1):
            k = f0 + 2 * ((fr - f0) // 2)
            if k != lastk:
                pth = os.path.join(fdir, f"f{k:05d}.png")
                if os.path.exists(pth): last = Image.open(pth).convert("RGBA")
                else: missing += 1
                lastk = k
            im = plate.copy()
            if last is not None: im.alpha_composite(last)
            t = (fr - 1) / FPS; u = (t - sh['t0']) / (sh['t1'] - sh['t0']); z = 1.0 + 0.035 * u                      # a slow push-in drawn at the full 60 fps, so nothing is frozen
            cw, ch = 1920 / z, 1080 / z; im = im.convert("RGB").resize((1920, 1080), Image.BICUBIC, box=((1920 - cw) / 2, (1080 - ch) / 2, (1920 + cw) / 2, (1080 + ch) / 2))
            ff.stdin.write(overlay(im, sh, t).tobytes())
        print("COMPOSED shot", sh['n'], flush=True)
    ff.stdin.close(); ff.wait(); print("MISSING cast frames:", missing)
