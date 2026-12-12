"""Adventure S1 EP4 "The Monster in the Flood": FIRST CUT renderer. One night world holds six places (stagings); every
row of the approved script (ep4_script_rows.py) is one shot: who stands where, what they do, and where the camera is.
Limited animation: FPS pictures a second (default 6); every character breathes and blinks, speakers bounce, stored
actions (walk, flap, roll) play at their true speed, the camera pushes in slowly and the rain changes every picture.
Usage: python3 -I ep4_film.py OUTDIR [first_shot last_shot]     env FPS=6, TEST=1 (one picture per shot), SAMPLES=20"""
import bpy, sys, os, math, json, random, re, numpy as np
from mathutils import Vector, Matrix, Euler, Quaternion
HERE = os.path.dirname(os.path.abspath(__file__)); D3 = os.path.join(HERE, ".."); i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("ep4_film.py")); OUT = sys.argv[i0 + 1]; rng = [int(a) for a in sys.argv[i0 + 2:i0 + 4]] or [0, 999]
FPS = int(os.environ.get("FPS", 6)); TEST = bool(os.environ.get("TEST")); os.makedirs(OUT, exist_ok=True); MOVE = os.environ.get("MOVE", "/home/user/render_scratch/move")
src = open(os.path.join(HERE, "ep4_script_rows.py")).read(); ns = {}; exec(src[src.index("ACTS = ["):src.index("head = open")], ns); ROWS = [(a, *r) for a, rs in ns["ACTS"] for r in rs]
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def P(*a): return os.path.join(D3, *a)
CAST = {  # name: file, blink pictures prefix, arms (direction the upper arms are turned to for standing, None = leave), default action
 "Pip": (MOVE + "/Pip_sized_planted.blend", "buddies/game/ready/faces/Pip", 0.62, None), "Momo": (MOVE + "/Momo_sized_planted.blend", "buddies/game/ready/faces/Momo", 0.62, None),
 "Basil": (MOVE + "/Basil_sized_planted.blend", "buddies/game/ready/faces/Basil", 0.62, None), "Glitch": (P("glitch/Glitch_game_v9_half_size.blend"), "buddies/game/ready/faces/Glitch", None, "Glitch_Idle"),
 "Lim": (P("lim/Lim_game_v3_accessories.blend"), "lim/faces/Lim", 0.22, None), "Farmer": (P("people/models/Farmer_v1.blend"), "people/faces/Man", 0.22, None), "EggFarmer": (P("people/models/EggFarmer_v1.blend"), "people/faces/OlderWoman", 0.22, None),
 "Ranger": (P("people/models/Ranger_v1.blend"), "people/faces/YoungWoman", 0.22, None), "Salesman": (P("salesman/Salesman_v2_shadow_blink_hem.blend"), "salesman/faces/Salesman", 0.22, None),
 "OtterMum": (P("otter/OtterMum_v2_two_thirds_size.blend"), "otter/faces/OtterMum", None, None), "OtterPup": (P("otter/OtterPup_v4_half_size.blend"), "otter/faces/OtterPup", None, None),
 "Heron": (P("heron/Heron_v4_two_thirds_size_actions.blend"), "heron/faces/Heron", None, "Heron_Stand"), "Croc": (P("animals/sized/Crocodile_sized_actions.blend"), "reptiles/faces/Crocodile", None, None),
 "Hatch": (P("animals/sized/Crocodile_sized_actions.blend"), "reptiles/faces/Crocodile", None, None), "Hatch2": (P("animals/sized/Crocodile_sized_actions.blend"), "reptiles/faces/Crocodile", None, None),
 "Lizard": (P("animals/sized/Lizard_sized_actions.blend"), "lizard/faces/Lizard", None, None), "Goat": (P("animals/sized/Goat_sized_actions.blend"), "farm/faces/Goat", None, None),
 "Hen": (P("animals/sized/Hen_sized_actions.blend"), "farm/faces/Hen", None, None), "Hen2": (P("animals/sized/Hen_sized_actions.blend"), "farm/faces/Hen", None, None)}
BASE_SC = {"Hatch": 0.105, "Hatch2": 0.105}
C = {}
def load_objs(path, parent):
    with bpy.data.libraries.load(path) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]; dt.actions = list(df.actions)
    keep = []
    for o in dt.objects:
        if o is None: continue
        if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o); continue
        scn.collection.objects.link(o); keep.append(o)
        if o.parent is None: o.parent = parent
    return keep, [a for a in dt.actions if a is not None]
def aim(rig, nm, d):
    pb = rig.pose.bones[nm]; pb.rotation_mode = 'QUATERNION'; bpy.context.view_layer.update(); M = pb.matrix.copy(); MW = rig.matrix_world; MWi = MW.inverted(); cur = (MW.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    R_ = (MWi.to_3x3() @ q.to_matrix() @ MW.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R_ @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
def load_char(nm):
    path, faces, arms, dflt = CAST[nm]; lane = bpy.data.objects.new(nm + "_Lane", None); scn.collection.objects.link(lane); objs, acts = load_objs(path, lane); rig = next(o for o in objs if o.type == 'ARMATURE'); rig.hide_render = True
    caches = {}; ad = rig.animation_data or rig.animation_data_create()
    for t in ad.nla_tracks: t.mute = True
    for act in acts:
        ad.action = act
        if getattr(act, "slots", None) and len(act.slots): ad.action_slot = act.slots[0]
        f0, f1 = (int(round(v)) for v in act.frame_range); fr = []
        for k in range(f0, f1):
            scn.frame_set(k); bpy.context.view_layer.update(); fr.append({pb.name: pb.matrix_basis.copy() for pb in rig.pose.bones})
        caches[act.name] = fr
    rig.animation_data_clear()
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
    if arms is not None and "LeftArm" in rig.pose.bones:
        aim(rig, "LeftArm", (arms, 0, -1)); aim(rig, "RightArm", (-arms, 0, -1))
    caches["stand"] = [{pb.name: pb.matrix_basis.copy() for pb in rig.pose.bones}]
    if nm == "Croc":          # lying curled: the tail swept round to her right
        for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
        for b, a in (("Tail1", 28), ("Tail2", 30), ("Tail3", 30), ("Tail4", 28), ("Neck", -12)): rig.pose.bones[b].rotation_mode = 'XYZ'; rig.pose.bones[b].rotation_euler = (0, 0, math.radians(a))
        bpy.context.view_layer.update(); caches["curl"] = [{pb.name: pb.matrix_basis.copy() for pb in rig.pose.bones}]
    tx = next((nd for o in objs if o.type == 'MESH' for m in o.data.materials if m and m.node_tree for nd in m.node_tree.nodes if nd.name == "FaceSticker"), None); pics = None
    if tx and all(os.path.exists(P(faces + "_face_%s.png" % s)) for s in ("open", "half", "closed")): pics = {s: bpy.data.images.load(P(faces + "_face_%s.png" % s)) for s in ("open", "half", "closed")}
    talk = None; tp = P("ep4_film/faces/" + os.path.basename(faces))
    if tx and os.path.exists(tp + "_open_wide.png"): talk = {(e, m): bpy.data.images.load(tp + "_%s_%s.png" % (e, m)) for e in ("open", "half", "closed") for m in ("rest", "small", "wide")}
    hid = {o.name.split(".")[0]: o for o in objs if o.name.split(".")[0] in ("Heron_Wings", "LabCoatHem")}
    C[nm] = dict(talk=talk, lane=lane, rig=rig, caches=caches, tx=tx, pics=pics, dflt=dflt, extra=hid, ph=random.uniform(0, 6.28), base=BASE_SC.get(nm, 1.0)); lane.location = (0, 0, -300)
    print("LOADED %s: actions %s, blink %s" % (nm, [k for k in caches], bool(pics)))
def mat(name, rgb, rough=0.8, emit=None, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if emit: b.inputs["Emission Color"].default_value = (*emit[0], 1); b.inputs["Emission Strength"].default_value = emit[1]
    return m
def box(c, s, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = s; o.rotation_euler = [math.radians(a) for a in rot]; o.data.materials.append(m); return o
def cyl(c, r, h, m, rot=(0, 0, 0), seg=20, r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r, radius2=r if r2 is None else r2, depth=h, location=c); o = bpy.context.object; o.rotation_euler = [math.radians(a) for a in rot]; o.data.materials.append(m); return o
def sph(c, r, m, seg=16):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=1, location=c); o = bpy.context.object; o.scale = r if hasattr(r, "__len__") else (r, r, r); o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name; return o
THINGS = {}
def thing(name, prop=None, extra=None):          # a movable prop with its own lane (boat, crate, lamp ...)
    lane = bpy.data.objects.new(name + "_Lane", None); scn.collection.objects.link(lane)
    if prop: load_objs(P("ep4_props", prop + ".blend"), lane)
    for o in (extra or []): o.parent = lane
    THINGS[name] = lane; lane.location = (0, 0, -300); return lane
def prop_at(prop, loc, rz=0, sc=1.0, parent=None):
    e = bpy.data.objects.new(prop + "_At", None); scn.collection.objects.link(e); load_objs(P("ep4_props", prop + ".blend"), e); e.location = loc; e.rotation_euler = (0, 0, math.radians(rz)); e.scale = (sc, sc, sc)
    if parent: e.parent = parent
    return e
# ---------------------------------------------------------------- the world
random.seed(11); STG = {"FARM": 0, "REEDS": 1, "SKY": 2, "MOUND": 3, "ROOTS": 4, "CUT": 5}; OX = {k: 150.0 * v for k, v in STG.items()}
wm_ = bpy.data.materials.new("Water"); wm_.use_nodes = True; nt = wm_.node_tree; b_ = nt.nodes["Principled BSDF"]; b_.inputs["Base Color"].default_value = (0.015, 0.05, 0.07, 1); b_.inputs["Roughness"].default_value = 0.10
nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 1.4; bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.25; nt.links.new(nz.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b_.inputs["Normal"])
bpy.ops.mesh.primitive_plane_add(size=3000, location=(375, 0, -0.12)); WATER = bpy.context.object; WATER.data.materials.append(wm_)
MUD = mat("Mud", (0.13, 0.09, 0.055), 0.95); BARK = mat("Bark", (0.16, 0.12, 0.09), 0.9); LEAF = mat("Canopy", (0.03, 0.10, 0.05), 0.9); REED = mat("Reed", (0.16, 0.30, 0.10), 0.8); WOOD = mat("Wood", (0.36, 0.24, 0.13), 0.85)
def bank(x, y, rx, ry, top=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=1, depth=0.8, location=(x, y, top - 0.4)); o = bpy.context.object; o.scale = (rx, ry, 1); o.data.materials.append(MUD); return o
parts = [cyl((0, 0, 2.6), 0.16, 5.2, BARK, seg=10, r2=0.10)]
for k in range(7):
    a = 6.283 * k / 7 + 0.3; r = 1.15 + 0.3 * math.sin(3 * k); p0 = Vector((r * math.cos(a), r * math.sin(a), -0.3)); p1 = Vector((0.1 * math.cos(a), 0.1 * math.sin(a), 1.3 + 0.25 * (k % 3))); mid = (p0 + p1) / 2; o = cyl(mid, 0.05, (p1 - p0).length, BARK, seg=6); o.rotation_euler = (p1 - p0).to_track_quat('Z', 'Y').to_euler(); parts.append(o)
for c, r in (((0, 0, 5.6), (1.9, 1.9, 1.1)), ((1.2, 0.5, 5.0), (1.3, 1.2, 0.8)), ((-1.1, -0.4, 5.1), (1.4, 1.2, 0.8)), ((0.2, -1.0, 6.2), (1.2, 1.2, 0.8))): parts.append(sph(c, r, LEAF, 10))
TREE = join(parts, "Tree"); TREE.location = (0, 0, -300)
def tree(x, y, s, rz):
    o = bpy.data.objects.new("TreeI", TREE.data); scn.collection.objects.link(o); o.location = (x, y, 0); o.scale = (s, s, s); o.rotation_euler = (0, 0, rz)
for k, ox in OX.items():
    n = 0
    while n < (70 if k == "ROOTS" else 42):
        x = random.uniform(-34, 34); y = random.uniform(-4 if k == "ROOTS" else 7.5, 46)
        if k == "ROOTS" and abs(x) < 7 and y < 4.5 and not (y > 2.6): continue
        if k == "CUT" and 4 < x < 9 and 5 < y < 10: continue
        tree(ox + x, y, random.uniform(0.8, 1.35), random.uniform(0, 6.28)); n += 1
    for sx in (-1, 1):
        for j in range(3): tree(ox + sx * random.uniform(15, 22), random.uniform(-2, 6), random.uniform(0.9, 1.3), random.uniform(0, 6.28))
rs = []
for i in range(90): a = random.uniform(0, 6.28); r = random.uniform(0, 1.5); o = cyl((r * math.cos(a) * 1.6, r * math.sin(a) * 0.6, 0.75), 0.022, random.uniform(1.1, 1.9), REED, (random.uniform(-7, 7), random.uniform(-7, 7), 0), 5, 0.004); rs.append(o)
REEDS = join(rs, "Reeds"); REEDS.location = (OX["REEDS"] + 1.6, 2.7, 0); r2 = bpy.data.objects.new("Reeds2", REEDS.data); scn.collection.objects.link(r2); r2.location = (OX["MOUND"] - 9.5, 3.4, 0)
bm_ = None; import bmesh
bm_ = bmesh.new()
for i in range(700):
    x, y, z = random.uniform(-10, 10), random.uniform(0, 18), random.uniform(0, 8); v = [bm_.verts.new((x + dx, y, z + dz)) for dx, dz in ((0, 0), (0.007, 0), (0.035, 0.30), (0.028, 0.30))]; bm_.faces.new(v)
rm = bpy.data.meshes.new("Rain"); bm_.to_mesh(rm); bm_.free(); RAIN = bpy.data.objects.new("Rain", rm); scn.collection.objects.link(RAIN); rmat = mat("RainM", (0.6, 0.7, 0.9), 0.3, emit=((0.55, 0.65, 0.9), 0.45)); rm.materials.append(rmat)
# FARM
fx = OX["FARM"]; bank(fx, 0.2, 9.5, 3.2); bank(fx - 6, 2.2, 3.5, 2.2, -0.012)
for i, (x, tilt) in enumerate(((-7.4, 0), (-6.4, 0), (-5.4, 38), (-4.4, -55), (-3.6, 0))): box((fx + x, 2.6, 0.5 if not tilt else 0.3), (0.09, 0.09, 1.0), WOOD, (tilt, 0, 0))
box((fx - 6.9, 2.6, 0.75), (1.1, 0.05, 0.08), WOOD); box((fx - 6.9, 2.6, 0.40), (1.1, 0.05, 0.08), WOOD); box((fx - 5.1, 2.4, 0.12), (1.3, 0.05, 0.08), WOOD, (0, 12, 25)); box((fx - 4.2, 2.9, 0.3), (1.2, 0.05, 0.08), WOOD, (0, -30, -15))
LOG = cyl((fx + 5.6, 4.9, -0.08), 0.16, 1.5, BARK, (0, 90, 15), 10)
# REEDS
rx_ = OX["REEDS"]; bank(rx_ - 0.5, 0.6, 8.5, 3.0); cyl((rx_ - 5.4, 2.4, 0.5), 0.09, 1.0, WOOD, seg=10)
PR = mat("Print", (0.05, 0.035, 0.025), 1.0)
for i in range(6): sph((rx_ - 1.0 + 0.42 * i, 1.15 + (0.16 if i % 2 else -0.16), 0.004), (0.10, 0.07, 0.004), PR, 8)
box((rx_ + 0.1, 1.15, 0.003), (2.6, 0.05, 0.004), PR); prop_at("Cage", (rx_ + 4.3, 1.0, 0)); prop_at("Cage", (rx_ + 4.3, 1.0, 0.62)); prop_at("Cage", (rx_ + 5.2, 1.2, 0), 20)
# MOUND
mx = OX["MOUND"]; NEST = prop_at("NestMound", (mx, 3.0, -0.14)); bank(mx - 8.0, 1.0, 4.6, 3.0); sph((mx - 10.6, 1.6, 0.12), (0.85, 0.6, 0.30), mat("Rock", (0.32, 0.31, 0.30), 0.9), 14)
EGGM = mat("EggShell2", (0.93, 0.91, 0.84), 0.55)
for i in range(9): a = 6.283 * i / 9 + 0.4; r = 0.36 + 0.10 * (i % 2); e = sph((mx + 0.05 + r * math.cos(a), 2.98 + r * math.sin(a) * 0.8, 0.385 - 0.03 * (i % 2)), (0.06, 0.06, 0.085), EGGM, 14); e.rotation_euler = (0.4 * math.sin(i), 0.4 * math.cos(2 * i), 0)
EGGX = prop_at("CrackedEgg", (mx + 0.42, 2.55, 0.30)); EGGX.location.z = -300
# CUT
cx_ = OX["CUT"]; box((cx_ - 9.0, 2.1, -0.4), (16.4, 2.6, 0.8), MUD); box((cx_ + 9.0, 2.1, -0.4), (16.4, 2.6, 0.8), MUD); prop_at("QuickDrainPipe", (cx_, 2.0, -0.11), 90)
box((cx_ + 6.5, 7.6, 1.2), (4.2, 3.0, 2.4), mat("Shed", (0.30, 0.33, 0.36), 0.7)); box((cx_ + 6.5, 7.6, 2.55), (4.6, 3.4, 0.14), mat("Roof", (0.20, 0.10, 0.08), 0.7)); bank(cx_ + 6.5, 7.6, 4.2, 3.2)
STACK = bpy.data.objects.new("Stack", None); scn.collection.objects.link(STACK)
for i, (x, y, z, r) in enumerate(((2.6, 2.0, 0, 5), (3.5, 2.1, 0, -8), (4.4, 2.0, 0, 3), (3.0, 2.05, 0.62, 0), (3.95, 2.05, 0.62, 6), (3.5, 2.05, 1.24, 0))): prop_at("Cage", (cx_ + x, y, z), r, parent=STACK)
GAPC = bpy.data.objects.new("GapCages", None); scn.collection.objects.link(GAPC)
for i, (x, y, z, r) in enumerate(((-0.42, 1.2, -0.30, 90), (0.42, 1.2, -0.30, 90), (0, 1.25, 0.20, 90), (0, 0.75, -0.32, 0))):
    e = prop_at("Cage", (cx_ + x, y, z), r, parent=GAPC); sph((cx_ + x, y, z + 0.30), (0.36, 0.26, 0.26), MUD, 10).parent = GAPC
GAPC.location.z = -300; MUDF = bank(cx_ + 1.5, -1.6, 5.5, 2.6, -0.16); MUDF.location.z -= 300
# movable things
bS = thing("BoatS", "Boat"); prop_at("Cage", (-0.85, 0, 0.10), 0, parent=bS); prop_at("Cage", (-0.85, 0, 0.72), 0, parent=bS); thing("BoatF", "Boat"); thing("Crate", "Crate"); thing("Lamp", "MonsterLamp"); thing("Cage1", "Cage"); thing("Board", "Board"); thing("Badge", "Badge"); thing("Notebook", "Notebook"); thing("Net", "Net")
GLOW = bpy.data.objects.new("Glow", bpy.data.lights.new("Glow", 'POINT')); scn.collection.objects.link(GLOW); GLOW.data.color = (1.0, 0.33, 0.07); GLOW.data.energy = 0; GLOW.data.shadow_soft_size = 0.3; GLOW.parent = THINGS["Lamp"]; GLOW.location = (0, -0.45, 1.36)
BULB = next(m for m in bpy.data.materials if m.name.startswith("LampGlow"))
TORCH = bpy.data.objects.new("Torch", bpy.data.lights.new("Torch", 'POINT')); scn.collection.objects.link(TORCH); TORCH.data.color = (1.0, 0.8, 0.5); TORCH.data.energy = 0; TORCH.data.shadow_soft_size = 0.2
for nm in CAST: load_char(nm)
# ---------------------------------------------------------------- light and camera
W = bpy.data.worlds.new("W"); scn.world = W; W.use_nodes = True; BG = W.node_tree.nodes["Background"]
MOON = bpy.data.objects.new("Moon", bpy.data.lights.new("Moon", 'SUN')); scn.collection.objects.link(MOON); FILL = bpy.data.objects.new("Fill", bpy.data.lights.new("Fill", 'SUN')); scn.collection.objects.link(FILL)
def light(mode, flash=False):
    if mode == "dawn": BG.inputs[0].default_value = (0.95, 0.60, 0.42, 1); BG.inputs[1].default_value = 0.9; MOON.data.color = (1.0, 0.62, 0.35); MOON.data.energy = 3.2; MOON.rotation_euler = (math.radians(78), 0, math.radians(125)); FILL.data.color = (1.0, 0.85, 0.75); FILL.data.energy = 1.0
    elif mode == "predawn": BG.inputs[0].default_value = (0.22, 0.27, 0.42, 1); BG.inputs[1].default_value = 1.0; MOON.data.color = (0.75, 0.8, 1.0); MOON.data.energy = 1.6; MOON.rotation_euler = (math.radians(60), 0, math.radians(140)); FILL.data.color = (0.7, 0.75, 1.0); FILL.data.energy = 1.3
    else: BG.inputs[0].default_value = (0.045, 0.085, 0.20, 1); BG.inputs[1].default_value = 1.0; MOON.data.color = (0.62, 0.74, 1.0); MOON.data.energy = 1.5; MOON.rotation_euler = (math.radians(58), 0, math.radians(150)); FILL.data.color = (0.50, 0.62, 1.0); FILL.data.energy = 1.25
    FILL.rotation_euler = (math.radians(55), 0, math.radians(-28)); MOON.data.angle = FILL.data.angle = math.radians(8)
    if flash: BG.inputs[1].default_value *= 5; FILL.data.energy *= 3
CAM = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(CAM); scn.camera = CAM; CAM.data.lens = 50; CAM.data.clip_end = 800
scn.render.engine = 'CYCLES'; cy = scn.cycles; cy.samples = int(os.environ.get("SAMPLES", 20)); cy.use_denoising = False; cy.max_bounces = 3; cy.diffuse_bounces = 1; cy.glossy_bounces = 2; cy.transmission_bounces = 1; cy.caustics_reflective = False; cy.caustics_refractive = False; cy.sample_clamp_indirect = 3.0
scn.render.resolution_x, scn.render.resolution_y = 960, 540; scn.render.use_persistent_data = True; scn.render.image_settings.file_format = 'JPEG'; scn.render.image_settings.quality = 92; scn.view_settings.view_transform = 'Standard'
HT = {"Pip": 0.85, "Momo": 0.85, "Basil": 0.85, "Glitch": 0.85, "Lim": 1.72, "Farmer": 1.72, "EggFarmer": 1.72, "Ranger": 1.72, "Salesman": 1.72, "OtterMum": 1.04, "OtterPup": 0.50, "Heron": 1.23, "Croc": 0.47, "Hatch": 0.06, "Hatch2": 0.06, "Lizard": 0.26, "Goat": 1.42, "Hen": 0.70, "Hen2": 0.70}
WD = {"Croc": 3.4, "Lizard": 1.75, "Goat": 1.5, "Hatch": 0.36, "Hatch2": 0.36}
# ---------------------------------------------------------------- stagings: name: (x, y, facing, mode, scale, z)
def S_(x, y, rz=0, mode=None, sc=1.0, z=0.0): return [x, y, rz, mode, sc, z]
k3 = 0.30
STAGE = {
 "FARM": {"Farmer": S_(-3.4, 0.6, 15), "EggFarmer": S_(-2.2, 0.9, 10), "Lim": S_(-0.9, 0.6, 5), "Pip": S_(0.5, 0.1, -5), "Momo": S_(1.5, 0.2, -8), "Basil": S_(2.5, 0.3, -12), "Glitch": S_(3.5, 0.4, -15), "OtterMum": S_(5.0, 1.7, -35), "BoatS": S_(8.2, 4.4, -25, z=-0.10), "Salesman": S_(8.5, 4.25, -25, z=-0.04)},
 "REEDS": {"Lim": S_(-3.9, 0.6, 10), "Pip": S_(-2.8, 0.2, 8), "Momo": S_(-1.8, 0.3, 5), "Basil": S_(-0.9, 0.75, 0), "Glitch": S_(0.2, 0.3, -10), "Lizard": S_(1.7, 1.9, 90), "Heron": S_(-5.4, 2.4, 25, "Heron_Stand", z=1.0), "Salesman": S_(5.0, 1.7, -30), "BoatS": S_(7.0, 4.4, -20, z=-0.10)},
 "SKY": {"Heron": S_(0, 0, 90, "Heron_Flap", z=14), "Pip": S_(0.30, 0.0, 60, None, 0.16, 14.60), "Momo": S_(0.12, 0.0, 60, None, 0.16, 14.60), "Basil": S_(-0.06, 0.0, 60, None, 0.16, 14.60)},
 "MOUND": {"Croc": S_(0.5, 1.5, 90, "curl", z=-0.13), "OtterPup": S_(0.12, 2.95, 10, None, 1.0, 0.30), "Glitch": S_(-4.9, 1.0, -55), "Lamp": S_(-4.0, 1.5, 100), "Crate": S_(3.0, 0.5, 0, z=-0.10), "Pip": S_(2.76, 0.5, 20, None, k3, 0.37), "Momo": S_(3.0, 0.5, 20, None, k3, 0.37), "Basil": S_(3.24, 0.5, 20, None, k3, 0.37)},
 "BANK": {"Croc": S_(0.5, 1.5, 90, "curl", z=-0.13), "OtterPup": S_(0.12, 2.95, 10, None, 1.0, 0.30), "Glitch": S_(-4.9, 1.0, -30), "Lamp": S_(-4.0, 1.5, 100), "Pip": S_(-6.0, 0.5, -15), "Momo": S_(-7.0, 0.6, -10), "Basil": S_(-8.0, 0.7, -5)},
 "ROOTS": {"Crate": S_(1.0, 1.0, 0, z=-0.10), "Pip": S_(0.76, 1.0, 60, None, k3, 0.37), "Momo": S_(1.0, 1.0, 60, None, k3, 0.37), "Basil": S_(1.3, 1.0, 80, None, k3, 0.37), "Croc": S_(-4.2, 1.4, 90, "Crocodile_Walk", z=-0.16)},
 "CUT": {"Pip": S_(-1.7, 1.4, 10), "Momo": S_(-2.6, 1.5, 8), "Basil": S_(-3.5, 1.6, 5), "Glitch": S_(-4.5, 1.7, 0), "Lamp": S_(-5.3, 1.9, 80), "Ranger": S_(1.6, 1.6, -15), "Farmer": S_(-5.9, 2.2, 10), "EggFarmer": S_(-6.9, 2.3, 12), "BoatS": S_(1.6, -1.6, -8, z=-0.10), "Salesman": S_(1.9, -1.6, -8, z=-0.04)}}
STG_OF = {"BANK": "MOUND"}
def K(stg, kind, focus=None, **o): return dict(stg=stg, kind=kind, focus=focus, **o)
boatmen = {"BoatS": S_(-2.2, -1.2, 10, z=-0.10), "Salesman": S_(-1.9, -1.2, 10, z=-0.04), "BoatF": S_(-5.4, -2.2, 5, z=-0.10), "Farmer": S_(-5.9, -2.2, 15, z=-0.04), "EggFarmer": S_(-4.9, -2.2, 10, z=-0.04), "Net": S_(-6.3, -2.2, 0, z=-0.04), "Ranger": S_(-3.6, 0.9, -10)}
stuck = {"BoatS": S_(1.6, -1.6, -8, z=-0.14), "Salesman": S_(0.75, -1.6, -8, z=1.20), "Lamp": S_(2.6, -1.6, 180, z=-0.02), "Croc": S_(4.6, -1.2, -90, "stand", z=-0.10), "Ranger": S_(1.6, 1.6, -15), "Farmer": S_(-2.6, 1.5, 10), "EggFarmer": S_(-3.6, 1.6, 12), "Pip": S_(-4.8, 1.5, 0), "Momo": S_(-5.7, 1.5, 0), "Basil": S_(-6.6, 1.6, 0), "Glitch": S_(-7.6, 1.7, 0)}
pupP = {"OtterPup": S_(-6.0, 0.22, -15, None, 0.75, 0.30)}
SH = [
 K("FARM", "INS", (-5.4, 2.4, 0.5), D=8.5, words="KRANJI · 4:10 A.M.", flash=1), K("FARM", "HIGH"), K("FARM", "MED", "Farmer", torch=1), K("FARM", "INS", (0.5, 7.0, 0.0), D=7.5, set={"Croc": S_(-2.5, 7.0, 90, "Crocodile_Walk", z=-0.20), "Hatch": S_(-0.42, 7.0, 90, None, 1.0, 0.10)}, mv={"Croc": (3.5, 0), "Hatch": (3.5, 0)}),
 K("FARM", "CU", "EggFarmer", torch=1), K("FARM", "MED", "OtterMum"), K("FARM", "CU", "Pip"), K("FARM", "MED", "Salesman", D=1.25), K("FARM", "CU", "Lim", words="HIGH TIDE 6:00 A.M."), K("FARM", "GRP", ["Pip", "OtterMum"], set={"Pip": S_(3.9, 1.4, 55)}),
 K("CARD", "CARD", words="THE MONSTER IN THE FLOOD|TheOneApp, Adventure · Season 1 · Episode 4"),
 K("REEDS", "MED", "Lim", small="Wild animals: look from far, never touch. Tell an adult or a ranger."), K("REEDS", "INS", (-0.1, 1.15, 0.0), D=2.6, el=1.5), K("REEDS", "GRP", ["Momo", "Basil"]), K("REEDS", "MED", "Glitch", act={"Glitch": "Glitch_Roll"}, mv={"Glitch": (0.9, 0)}), K("REEDS", "INS", (1.7, 2.1, 0.4), D=5.0),
 K("REEDS", "CU", "Glitch"), K("REEDS", "INS", (1.7, 1.9, 0.15), D=2.8), K("REEDS", "CU", "Pip", words="COLD BODY = SLOW BODY"), K("REEDS", "CU", "Salesman", words="PIP: PLANS WITH SCIENCE", az=-25), K("REEDS", "CU", "Basil"), K("REEDS", "CU", "Pip"),
 K("REEDS", "WIDE", None, set={"Croc": S_(-8.0, 6.5, 90, "Crocodile_Walk", z=-0.22)}, mv={"Croc": (11.0, 0)}), K("REEDS", "CU", "Momo"), K("REEDS", "INS", (3.0, 6.5, 0.0), D=9.0, set={"Croc": S_(3.0, 6.5, 90, "Crocodile_Walk", z=-0.25)}, mv={"Croc": (5.0, 0.8)}), K("REEDS", "MED", "Lim"),
 K("REEDS", "GRP", ["Salesman", "Glitch"], set={"Glitch": S_(3.3, 0.7, 60), "Salesman": S_(4.9, 0.9, -60), "Lamp": S_(4.1, 0.6, 180)}), K("REEDS", "CU", "Glitch", set={"Glitch": S_(3.3, 0.7, 0), "Lamp": S_(4.0, 0.9, 180)}), K("REEDS", "CU", "Pip"),
 K("REEDS", "GRP", ["Pip", "Heron"], set={"Pip": S_(-4.5, 1.5, 0), "Momo": S_(-3.8, 1.5, 0), "Basil": S_(-3.1, 1.6, 0)}, shrink=(1.0, k3), words="BLIP!"), K("REEDS", "MED", "Heron", set={"Pip": S_(-5.42, 2.36, 0, None, 0.16, 1.64), "Momo": S_(-5.30, 2.40, 0, None, 0.16, 1.62), "Basil": S_(-5.52, 2.44, 0, None, 0.16, 1.60)}, hide=["Lim", "Glitch", "Salesman", "Lizard"]),
 K("SKY", "WIDE", None, mv={"*": (6.0, 0)}, flash=1, D=1.6), K("SKY", "CU", "Momo", mv={"*": (2.0, 0)}, D=3.0), K("MOUND", "HIGH", None, hide=["Pip", "Momo", "Basil", "Crate", "Glitch", "Lamp"]), K("MOUND", "HIGH", None, hide=["Pip", "Momo", "Basil", "Crate", "Glitch", "Lamp"], D=0.6, az=25),
 K("MOUND", "INS", (0.0, 2.2, 0.0), D=3.2, words="5:00", hide=["Pip", "Momo", "Basil", "Crate", "Glitch", "Lamp"]), K("CUT", "HIGH", None, only=[]), K("CUT", "INS", (0.42, 2.45, 0.30), D=2.5, only=[], az=72, el=0.9), K("SKY", "CU", "Pip", mv={"*": (2.0, 0)}, D=3.0), K("SKY", "WIDE", None, mv={"*": (4.0, 0)}, words="SUNRISE 7:00 A.M.", D=2.2, az=-30), K("SKY", "CU", "Basil", mv={"*": (2.0, 0)}, D=3.0),
 K("MOUND", "WIDE", None, set={"Crate": S_(5.2, 0.5, 0, z=-0.10), "Pip": S_(4.96, 0.5, 20, None, k3, 0.37), "Momo": S_(5.2, 0.5, 20, None, k3, 0.37), "Basil": S_(5.44, 0.5, 20, None, k3, 0.37)}, mv={"Crate": (-2.2, 0), "Pip": (-2.2, 0), "Momo": (-2.2, 0), "Basil": (-2.2, 0)}, hide=["Glitch", "Lamp"]),
 K("MOUND", "CU", "Pip", hide=["Glitch", "Lamp"]), K("MOUND", "INS", (0.12, 2.9, 0.45), D=1.9, hide=["Glitch", "Lamp"]), K("MOUND", "MED", "Glitch", act={"Glitch": "Glitch_Roll"}, set={"Glitch": S_(-6.2, 1.0, -55)}, mv={"Glitch": (1.3, 0)}), K("MOUND", "CU", "Glitch", words="RULE: COLD + STILL = SICK   ?"),
 K("MOUND", "INS", (-4.0, 1.5, 1.1), D=3.0, lamp=1), K("MOUND", "CU", "Pip", lamp=1), K("MOUND", "INS", (2.0, 1.4, 0.2), D=2.6, lamp=1, set={"Croc": S_(0.5, 1.5, 90, "stand", z=-0.13)}), K("MOUND", "CU", "Basil", lamp=1), K("MOUND", "WIDE", None, lamp=1, set={"Croc": S_(0.5, 1.2, 90, "Crocodile_Walk", z=-0.13)}, mv={"Croc": (1.6, -0.5)}, flash=1),
 K("ROOTS", "WIDE", None, mv={"*": (2.4, 0)}, light="night"), K("ROOTS", "GRP", ["Pip", "Momo", "Basil"], mv={"*": (1.6, 0)}), K("ROOTS", "INS", (-2.2, 1.4, 0.2), D=3.2, mv={"*": (1.2, 0)}), K("ROOTS", "CU", "Pip", mv={"*": (1.2, 0)}), K("ROOTS", "CU", "Momo", mv={"*": (1.2, 0)}), K("ROOTS", "WIDE", None, mv={"*": (1.6, 0)}, az=20),
 K("ROOTS", "WIDE", None, mv={"Croc": (0.5, 0), "Crate": (1.0, 0), "Pip": (1.0, 0), "Momo": (1.0, 0), "Basil": (1.0, 0)}), K("ROOTS", "INS", (-2.4, 1.4, 0.2), D=3.4, set={"Croc": S_(-4.2, 1.4, 90, "stand", z=-0.16)}), K("ROOTS", "GRP", ["Basil", "Momo"], set={"Croc": S_(-4.2, 1.4, 90, "stand", z=-0.16)}),
 K("MOUND", "WIDE", None, az=18, lamp=1), K("MOUND", "CU", "Momo", lamp=1), K("MOUND", "INS", (0.3, 2.7, 0.42), D=1.5, egg=1, lamp=1), K("MOUND", "INS", (2.2, 1.5, 0.2), D=2.6, lamp=1, set={"Croc": S_(0.5, 1.5, 90, "stand", z=-0.13), "Hatch": S_(2.48, 1.5, 90, None, 1.0, 0.07)}), K("MOUND", "CU", "Momo", lamp=1),
 K("MOUND", "INS", (3.2, 1.2, 0.2), D=4.5, lamp=1, set={"Croc": S_(1.2, 1.2, 90, "Crocodile_Walk", z=-0.13), "Hatch": S_(3.18, 1.2, 90, None, 1.0, 0.07)}, mv={"Croc": (0.8, 0), "Hatch": (0.8, 0)}), K("MOUND", "INS", (0.12, 2.9, 0.45), D=1.7, egg=1, lamp=1),
 K("FARM", "GRP", ["Lim", "Goat", "Hen"], only=["Lim", "Goat", "Hen", "Hen2"], set={"Lim": S_(-0.9, 0.6, 5), "Goat": S_(0.6, 0.9, 60), "Hen": S_(-2.0, 0.5, -30, "Hen_Peck"), "Hen2": S_(1.9, 0.4, 20)}, torch=1), K("MOUND", "WIDE", None, words="5:35", lamp=1, water=-0.07), K("MOUND", "INS", (0.3, 2.3, 0.25), D=1.6, lamp=1, water=-0.05),
 K("BANK", "GRP", ["Pip", "Momo", "Basil"], shrink=(k3, 1.0), words="BLIP!", lamp=1), K("BANK", "WIDE", None, set=dict(boatmen), mv={"BoatS": (1.0, 0.4), "Salesman": (1.0, 0.4), "BoatF": (1.0, 0.4), "Farmer": (1.0, 0.4), "EggFarmer": (1.0, 0.4), "Net": (1.0, 0.4)}, lamp=1), K("BANK", "MED", "Pip", set=dict(boatmen), lamp=1), K("BANK", "CU", "Salesman", set=dict(boatmen), lamp=1),
 K("BANK", "MED", "Momo", set=dict(boatmen), words="QUICKDRAIN  =  the same lightning bolt", lamp=1), K("BANK", "CU", "Salesman", set=dict(boatmen), words="MOMO: SPOTS EVERY CLUE", lamp=1), K("BANK", "GRP", ["Farmer", "EggFarmer"], set=dict(boatmen), lamp=1), K("BANK", "MED", "Ranger", set=dict(boatmen), lamp=1),
 K("BANK", "WIDE", None, set=dict(boatmen), mv={"BoatS": (4.5, -1.5), "Salesman": (4.5, -1.5)}, lamp=1),
 K("CUT", "CU", "Pip", words="5:42", hide=["BoatS", "Salesman", "Ranger"]), K("CUT", "CU", "Basil", hide=["BoatS", "Salesman", "Ranger"]), K("CUT", "INS", (3.5, 2.0, 0.8), D=4.0, hide=["BoatS", "Salesman", "Ranger"]), K("CUT", "GRP", ["Basil", "Glitch"], set={"Basil": S_(-3.6, 1.5, -60), "Glitch": S_(-4.6, 1.6, 60)}, hide=["BoatS", "Salesman", "Ranger"]),
 K("CUT", "MED", "Basil", lamp=1, set={"Basil": S_(-4.3, 1.5, 0)}, hide=["BoatS", "Salesman", "Ranger"]), K("CUT", "WIDE", None, lamp=1, act={"Basil": "Basil_Waddle"}, set={"Basil": S_(-3.4, 1.5, 90), "Cage1": S_(-2.75, 1.5, 0, z=0.25), "Farmer": S_(1.9, 1.7, -60), "EggFarmer": S_(3.0, 1.6, -40), "Momo": S_(-1.4, 1.2, 40)}, mv={"Basil": (2.2, 0), "Cage1": (2.2, 0)}, hide=["BoatS", "Salesman", "Ranger"], half=1),
 K("BANK", "MED", "Ranger", set={"BoatF": S_(-1.6, 2.2, 0, z=-0.10), "Ranger": S_(-1.9, 2.2, 60, z=-0.04), "Board": S_(-0.9, 2.3, 10, z=0.28)}, small="Only trained rangers handle wild animals.", lamp=1, water=-0.05), K("BANK", "CU", "Pip", lamp=1), K("BANK", "CU", "Momo", lamp=1),
 K("BANK", "WIDE", None, set={"Pip": S_(-4.2, 2.2, 70, z=-0.20)}, mv={"Pip": (2.6, 0.6)}, lamp=1, water=-0.05), K("BANK", "INS", (0.2, 2.2, 0.35), D=3.0, set={"Pip": S_(-0.95, 2.75, 80, z=-0.10), "Croc": S_(0.5, 1.5, 90, "stand", z=-0.13)}, lamp=1, water=-0.05),
 K("CUT", "INS", (0.0, 1.1, 0.1), D=4.2, gap=1, hide=["BoatS", "Salesman", "Ranger", "Lamp"], set={"Basil": S_(-1.5, 1.4, 60), "Farmer": S_(1.6, 1.6, -60)}), K("MOUND", "INS", (0.0, 2.2, 0.0), D=3.2, words="6:00", water=-0.30, hide=["Pip", "Momo", "Basil", "Crate", "Glitch", "Lamp"], set={"OtterPup": S_(0, 0, 0, z=-300)}),
 K("CUT", "WIDE", None, low=1, gap=1, set=dict(stuck), lamp=1), K("CUT", "INS", (3.4, -1.5, 0.5), D=5.5, low=1, gap=1, set=dict(stuck), lamp=1), K("CUT", "CU", "Salesman", low=1, gap=1, set=dict(stuck), lamp=1), K("CUT", "MED", "Ranger", low=1, gap=1, set=dict(stuck), lamp=1), K("CUT", "GRP", ["Farmer", "EggFarmer"], low=1, gap=1, set=dict(stuck), lamp=1),
 K("CUT", "INS", (0.75, -1.9, 1.62), D=1.9, low=1, gap=1, set=dict(stuck), lamp=1, hem=1), K("CUT", "GRP", ["Momo", "Basil"], low=1, gap=1, set=dict(stuck), lamp=1), K("CUT", "CU", "Salesman", low=1, gap=1, set=dict(stuck), lamp=1, hem=1),
 K("BANK", "GRP", ["Pip", "Momo"], set=dict(pupP), light="predawn", water=-0.30), K("BANK", "INS", (-6.0, 0.2, 0.52), D=1.5, set=dict(pupP), light="predawn", water=-0.30), K("BANK", "CU", "Pip", set=dict(pupP), light="predawn", water=-0.30),
 K("BANK", "WIDE", None, set={**pupP, "Lim": S_(-9.4, 1.2, -10), "Ranger": S_(-10.5, 1.3, -10)}, light="predawn", norain=1, water=-0.30, D=0.75), K("BANK", "INS", (-6.0, 0.2, 0.55), D=1.2, set=dict(pupP), light="predawn", norain=1, water=-0.30),
 K("BANK", "GRP", ["OtterMum", "OtterPup"], set={"OtterMum": S_(-3.6, 0.6, 80), "OtterPup": S_(-5.4, 0.5, -80)}, mv={"OtterMum": (-0.9, 0), "OtterPup": (0.5, 0)}, light="predawn", norain=1, water=-0.30),
 K("MOUND", "WIDE", None, light="dawn", norain=1, water=-0.30, hide=["Pip", "Momo", "Basil", "Crate", "Glitch", "Lamp", "OtterPup"], set={"Croc": S_(0.8, 1.3, 90, "Crocodile_Walk", z=-0.20), "Hatch": S_(2.78, 1.3, 90, None, 1.0, 0.0)}, mv={"Croc": (1.2, 0), "Hatch": (1.2, 0)}),
 K("BANK", "MED", "Basil", light="dawn", norain=1, water=-0.30, set={"Basil": S_(-10.6, 1.55, 0, None, 1.0, 0.34)}, lie=["Basil"]), K("BANK", "CU", "Glitch", light="dawn", norain=1, water=-0.30, words="RULE DELETED: COLD + STILL = SICK|NEW RULE: ASK WHAT A BODY NEEDS"), K("BANK", "CU", "Glitch", light="dawn", norain=1, water=-0.30, hop=["Glitch"]),
 K("BANK", "WIDE", None, light="dawn", norain=1, water=-0.30, set={"OtterMum": S_(-6.2, 1.6, -20), "OtterPup": S_(-5.5, 1.3, -10), "Hatch": S_(1.9, 1.5, 90, None, 1.0, 0.0), "Pip": S_(-8.2, 0.5, 10), "Momo": S_(-9.0, 0.6, 10), "Basil": S_(-9.9, 0.7, 10)}, D=1.15),
 K("CUT", "INS", (0.3, -1.0, -0.12), D=0.9, low=1, gap=1, only=["Badge"], set={"Badge": S_(0.3, -1.0, 20, z=-0.155)}, light="dawn", norain=1, el=0.6), K("CUT", "MED", "Salesman", low=1, gap=1, only=["Salesman", "Badge"], set={"Salesman": S_(0.3, -0.6, 180, z=-0.16)}, light="dawn", norain=1, hem=1),
 K("CUT", "INS", (0.0, -2.2, -0.10), D=1.0, low=1, gap=1, only=["Notebook"], set={"Notebook": S_(0.0, -2.2, 0, z=-0.15)}, light="dawn", norain=1, el=0.9, words="PIP PLANS · MOMO SPOTS · BASIL HAULS"), K("BANK", "CU", "Glitch", light="dawn", norain=1, water=-0.30, words="⚡", flash=1),
 K("CARD", "CARD", words="THE END|In a real flood, stay out of the water. Follow the adults to high ground.")]
assert len(SH) == len(ROWS), (len(SH), len(ROWS))
# ---------------------------------------------------------------- render
meta = []; g = 0; ALLN = list(C) + list(THINGS)
def obj(n): return C[n]["lane"] if n in C else THINGS[n]
# ---- talking and gestures -------------------------------------------------------------------------------------
WHO = {"GLITCH": "Glitch", "Uncle Lim": "Lim", "Egg farmer": "EggFarmer"}; ACTORS = ("Pip", "Momo", "Basil", "Glitch", "Lim", "Farmer", "EggFarmer", "Ranger", "Salesman")
# gestures: (side, upper-arm direction, forearm direction, forearm wag) in the character's own frame: +x its left, -y forward, +z up
def two(u, f, w): return [(1, u, f, w), (-1, u, f, w)]
GEST = {"talkR": [(-1, (0.55, -0.35, -0.75), (0.25, -0.75, 0.45), (0, 0, 0.28))], "talkL": [(1, (0.55, -0.35, -0.75), (0.25, -0.75, 0.45), (0, 0, 0.28))],
        "both": two((0.60, -0.30, -0.75), (0.45, -0.70, 0.35), (0.10, 0, 0.22)), "point": [(-1, (0.35, -0.90, 0.05), (0.25, -0.95, 0.10), (0, 0, 0.06))], "pointL": [(1, (0.35, -0.90, 0.05), (0.25, -0.95, 0.10), (0, 0, 0.06))],
        "up": two((0.60, -0.10, 0.80), (0.35, -0.10, 1.0), (0.28, 0, 0)), "shrug": two((0.80, -0.10, -0.55), (0.90, -0.40, 0.30), (0, 0, 0.10)), "none": []}
def auto_gesture(line, si):
    l = line.lower(); w = l.replace("!", " ").replace("?", " ").replace(",", " ").replace(".", " ").split()
    if "!" in line and len(w) <= 4: return "up"
    if any(k in w for k in ("look", "there", "there's", "that", "this", "here", "see", "those", "his", "her")): return "point" if si % 2 else "pointL"
    if "?" in line: return "shrug"
    return ("talkR", "both", "talkL")[si % 3]
def mouth_state(line, t, dur):
    nw = len(line.split()); t0 = 0.15; t1 = min(dur - 0.2, t0 + max(0.6, nw * 0.36))
    if not line or not (t0 <= t < t1): return "rest"
    ch = line[min(len(line) - 1, int((t - t0) / (t1 - t0) * len(line)))].lower(); k = int((t - t0) * FPS)
    return "rest" if not ch.isalpha() else "wide" if ch in "ao" else ("small", "wide", "small", "rest")[k % 4]
def ldir(L, d): return (L.matrix_world.to_3x3() @ Vector(d)).normalized()
def bone_turn(rig, nm, q):          # turn one bone by a world-space rotation about its own head
    pb = rig.pose.bones[nm]; M = pb.matrix.copy(); R3 = rig.matrix_world.to_3x3().normalized(); R_ = (R3.inverted() @ q.to_matrix() @ R3).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R_ @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
def aimb(rig, nm, d, e):            # swing a bone a fraction e of the way towards the world direction d
    pb = rig.pose.bones[nm]; cur = (rig.matrix_world.to_3x3().normalized() @ (pb.matrix.to_3x3() @ Vector((0, 1, 0)))).normalized(); bone_turn(rig, nm, Quaternion().slerp(cur.rotation_difference(d), e))
def sm(x): x = min(1.0, max(0.0, x)); return x * x * (3 - 2 * x)
def perform(nme, c, L, t, sp):
    rig = c["rig"]; B = rig.pose.bones
    if nme not in ACTORS or "LeftForeArm" not in B: return
    bpy.context.view_layer.update()
    if nme == sp["spk"]:
        e = sm(min((t - 0.05) / 0.4, (sp["dur"] - 0.1 - t) / 0.4))
        for s_, up, fo, wg in GEST[sp["g"]]:
            pre = "Left" if s_ > 0 else "Right"; ph = math.sin(2 * math.pi * 1.5 * t + (0 if s_ > 0 else 1.3))
            aimb(rig, pre + "Arm", ldir(L, (s_ * up[0], up[1], up[2])), e); aimb(rig, pre + "ForeArm", ldir(L, (s_ * (fo[0] + wg[0] * ph), fo[1] + wg[1] * ph, fo[2] + wg[2] * ph)), e)
        bone_turn(rig, "Head", Quaternion(ldir(L, (1, 0, 0)), math.radians(5 * math.sin(2 * math.pi * 0.9 * t) * e))); bone_turn(rig, "Head", Quaternion(ldir(L, (0, -1, 0)), math.radians(4 * math.sin(2 * math.pi * 0.45 * t + 1) * e)))
        if "Jaw" in B: bone_turn(rig, "Jaw", Quaternion(ldir(L, (1, 0, 0)), math.radians(JAW * {"rest": 0, "small": 9, "wide": 18}[mouth_state(sp["line"], t, sp["dur"])])))
    elif sp["at"] is not None:          # a listener looks at the speaker and nods now and then
        v = sp["at"] - L.matrix_world.translation; yaw = math.degrees(math.atan2(v.dot(ldir(L, (1, 0, 0))), v.dot(ldir(L, (0, -1, 0))))); yaw = max(-40, min(40, yaw)) * 0.7
        bone_turn(rig, "Head", Quaternion(Vector((0, 0, 1)), math.radians(yaw))); bone_turn(rig, "Head", Quaternion(ldir(L, (1, 0, 0)), math.radians(3 * max(0, math.sin(1.7 * t + c["ph"])) ** 4 * 2)))
JAW = float(os.environ.get("JAW", 1)); TESTF = [float(x) for x in os.environ.get("TESTF", "0.5").split(",")]
for si, (sh, row) in enumerate(zip(SH, ROWS)):
    act_, dur, who, line, note = row; n = max(1, round(dur * FPS)); meta.append(dict(shot=si, start=g, n=n, who=who, line=line, words=sh.get("words", ""), small=sh.get("small", ""), card=sh["kind"] == "CARD", act=act_)); g0 = g; g += n
    if sh["kind"] == "CARD" or not (rng[0] <= si <= rng[1]): continue
    stg = sh["stg"]; ox = OX[STG_OF.get(stg, stg)]; pl = {k: list(v) for k, v in STAGE[stg].items()}
    if "only" in sh: pl = {k: v for k, v in pl.items() if k in sh["only"]}
    for k, v in sh.get("set", {}).items(): pl[k] = list(v)
    for k in sh.get("hide", []): pl.pop(k, None)
    if "only" in sh: pl = {k: v for k, v in pl.items() if k in sh["only"]}
    for nme in ALLN:
        if nme not in pl: obj(nme).location = (0, 0, -300)
    light(sh.get("light", "night")); WATER.location.z = sh.get("water", -0.12) if not sh.get("low") else -0.34; MUDF.location.z = (-0.16 - 0.4 + 0.0) if sh.get("low") else -300; GAPC.location.z = 0 if sh.get("gap") else -300; STACK.location.z = -300 if sh.get("gap") else 0
    EGGX.location.z = 0.30 if sh.get("egg") else -300; lam = bool(sh.get("lamp")) and "Lamp" in pl; GLOW.data.energy = 900 if lam else 0; BULB.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 12 if lam else 0.3
    TORCH.data.energy = 250 if sh.get("torch") else 0; TORCH.location = (ox - 2.8, -0.6, 1.5); RAIN.hide_render = bool(sh.get("norain"))
    for nme in C:
        hem = C[nme]["extra"].get("LabCoatHem")
        if hem: hem.hide_render = not sh.get("hem")
    SPK = WHO.get(who, who); sp = dict(spk=SPK, g=sh.get("g") or auto_gesture(line, si), dur=dur, line=line, at=None)
    mv = sh.get("mv", {}); foc = sh.get("focus"); kind = sh["kind"]
    def place(t, u):          # t seconds into the shot, u = 0..1
        sp["at"] = (Vector((ox + pl[SPK][0], pl[SPK][1], pl[SPK][5] + HT.get(SPK, 1.0) * 0.8))) if SPK in pl else None
        for nme, (x, y, rz, mode, sc, z) in pl.items():
            dx, dy = mv.get(nme, mv.get("*", (0, 0))); L = obj(nme); L.location = (ox + x + dx * u, y + dy * u, z); L.rotation_euler = (0, 0, math.radians(rz))
            if nme not in C: L.scale = (sc, sc, sc); continue
            c = C[nme]; s0 = sc * c["base"]
            if sh.get("shrink") and nme in ("Pip", "Momo", "Basil"): a, b = sh["shrink"]; s0 = (a + (b - a) * min(1, u * 1.6)) * (1 + 0.25 * math.sin(u * 20) * (1 - min(1, u * 1.6)))
            speak = nme == SPK; br = 0.012 * math.sin(2.2 * t + c["ph"]); L.scale = (s0 * (1 - br * 0.4), s0 * (1 - br * 0.4), s0 * (1 + br))
            L.rotation_euler = (math.radians(-82) if nme in sh.get("lie", []) else (0.02 * math.sin(2.4 * t) if speak else 0), 0, math.radians(rz + 1.5 * math.sin(1.3 * t + c["ph"])))
            if nme in sh.get("hop", []): L.location.z += 0.10 * abs(math.sin(5 * t))
            m_ = sh.get("act", {}).get(nme) or mode or c["dflt"] or "stand"; key = next((k for k in c["caches"] if m_ in k), "stand"); fr = c["caches"][key]; k_ = int(t * 24) % len(fr)
            for pb in c["rig"].pose.bones: pb.matrix_basis = fr[k_][pb.name]
            perform(nme, c, L, t, sp)
            w = c["extra"].get("Heron_Wings")
            if w: w.hide_render = key == "Heron_Stand" or key == "stand"
            if c["pics"]:
                tb = (t + c["ph"] * 0.35) % 3.4; es = "closed" if 1.25 <= tb < 1.25 + 1.01 / FPS else "half" if 1.25 + 1.01 / FPS <= tb < 1.25 + 2.02 / FPS else "open"; c["tx"].image = c["talk"][(es, mouth_state(line, t, dur) if speak else "rest")] if c["talk"] else c["pics"][es]
    place(0, 0); bpy.context.view_layer.update()
    def centre(nme, t=0):
        x, y, rz, mode, sc, z = pl[nme]; dx, dy = mv.get(nme, mv.get("*", (0, 0))); return Vector((ox + x, y, z)), HT.get(nme, 1.0) * sc, max(WD.get(nme, 0.8) * sc, 0.3)
    az = sh.get("az", (-9, 8, -5, 11)[si % 4]); elv = sh.get("el", None); CAM.data.lens = 50
    if kind in ("CU", "MED"):
        p, h, w = centre(foc); tgt = p + Vector((0, 0, h * (0.66 if kind == "CU" else 0.55))); Dd = (h * 2.25 + 0.6) if kind == "CU" else (h * 2.6 + 1.2); Dd *= sh.get("D", 1.0); elv = (0.05 if kind == "CU" else 0.25) * h if elv is None else elv; CAM.data.lens = 65 if kind == "CU" else 50
    elif kind == "INS": tgt = Vector((ox + foc[0], foc[1], foc[2])); Dd = sh.get("D", 3.0); elv = Dd * 0.32 if elv is None else elv
    else:
        names = foc if kind == "GRP" else [k for k in pl if k in C or k in ("BoatS", "BoatF", "Crate")]; ps = [centre(k) for k in names] or [(Vector((ox, 2.0, 0.0)), 1.0, 9.0)]; xs = [p.x - w / 2 for p, h, w in ps] + [p.x + w / 2 for p, h, w in ps]; zs = [p.z + h for p, h, w in ps]; ys = [p.y for p, h, w in ps]
        wdt = max(xs) - min(xs); tgt = Vector(((max(xs) + min(xs)) / 2, sum(ys) / len(ys), (max(zs) + min(p.z for p, h, w in ps)) / 2)); Dd = max(wdt / 0.60, (max(zs) - min(p.z for p, h, w in ps)) / 0.34) * (1.12 if kind == "GRP" else 1.25) + 1.0
        if kind == "HIGH": Dd = max(Dd, 14) * sh.get("D", 1.0); elv = Dd * 0.75
        else: Dd *= sh.get("D", 1.0); elv = Dd * (0.16 if kind == "GRP" else 0.24) if elv is None else elv
    mall = mv.get("*")
    frames = [0] if not TEST else [n // 2]
    for j in (range(n) if not TEST else sorted({min(n - 1, int(n * f)) for f in TESTF})):
        fp = os.path.join(OUT, "g_%05d.jpg" % (g0 + j)) if not TEST else os.path.join(OUT, "t_%03d_%03d.jpg" % (si, j))
        if os.path.exists(fp): continue
        t = j / FPS; u = j / max(1, n - 1) if n > 1 else 0.5; place(t, u); push = 1 - 0.06 * u; a = math.radians(az); tg = tgt + (Vector((mall[0] * u, mall[1] * u, 0)) if mall else Vector((0, 0, 0)))
        CAM.location = tg + Vector((Dd * push * math.sin(a), -Dd * push * math.cos(a), elv)); CAM.rotation_euler = (tg - CAM.location).to_track_quat('-Z', 'Y').to_euler()
        RAIN.location = (tg.x + random.uniform(-1, 1), CAM.location.y + 2.2 + random.uniform(0, 1), tg.z - 3.0 + random.uniform(-0.4, 0)); light(sh.get("light", "night"), flash=bool(sh.get("flash")) and j in (1, 2))
        bpy.context.view_layer.update(); scn.render.filepath = fp; bpy.ops.render.render(write_still=True)
    print("SHOT %d done (%s, %s, %d pictures)" % (si, stg, kind, n), flush=True)
json.dump(dict(fps=FPS, total=g, shots=meta), open(os.path.join(OUT, "shots.json"), "w"), indent=1); print("TOTAL pictures %d at %d a second = %.1f s" % (g, FPS, g / FPS)); print("DONE")
