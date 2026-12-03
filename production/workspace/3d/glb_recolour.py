# Recolour a model the teacher supplied (.glb) as one of the buddies, in the paintings' colours.
#   python3 glb_recolour.py pip  /path/fat_chinchilla.glb OUTDIR [samples]
#   python3 glb_recolour.py momo /path/toon_cat_free.glb  OUTDIR [samples]
# The model is scaled to 2 units tall, centred, facing -Y, standing on z = 0. Colours are painted
# with masks in that normalised space (TexCoord 'Object' of a reference empty at the origin), and
# the model's own texture is kept only as soft shading detail (eyes, nose, ear insides).
import bpy, sys, math
from mathutils import Vector
WHO, SRC, OUT = sys.argv[-4], sys.argv[-3], sys.argv[-2]
SAMPLES = int(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

def hexc(h, a=1):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), a)

bpy.ops.import_scene.gltf(filepath=SRC)
for o in list(S.objects):
    if o.name == 'Icosphere': bpy.data.objects.remove(o)      # stray helper in the cat file
S.frame_set(1)
meshes = [o for o in S.objects if o.type == 'MESH']

def stand_upright(arm, torso=-85, hind=85, head=80, arms=65, tail=80):
    """Momo: pose the cat's own skeleton upright like the paintings (stop the walk animation,
    switch off the leg IK, tip the body up from the hips, put the back legs under it, front
    legs become arms held at the chest, head and tail turned back to face front / up)."""
    from mathutils import Matrix
    if arm.animation_data: arm.animation_data.action = None   # keep the frame-1 pose, stop the walk
    bpy.context.view_layer.update()
    ax = (arm.matrix_world.inverted().to_3x3() @ Vector((1, 0, 0))).normalized()   # world X in armature space
    def turn(name, deg):
        pb = arm.pose.bones[name]; h = pb.head.copy()
        R = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, ax) @ Matrix.Translation(-h)
        pb.matrix = R @ pb.matrix; bpy.context.view_layer.update()
    W3 = arm.matrix_world.inverted().to_3x3()
    def aim(name, world_dir):
        # point a bone along a world direction, turning about its own head (children follow)
        pb = arm.pose.bones[name]; h = pb.head.copy()
        cur = (pb.tail - pb.head).normalized(); tgt = (W3 @ Vector(world_dir)).normalized()
        R = cur.rotation_difference(tgt).to_matrix().to_4x4()
        pb.matrix = Matrix.Translation(h) @ R @ Matrix.Translation(-h) @ pb.matrix; bpy.context.view_layer.update()
    turn('torso_02', torso)
    aim('spine.01_012', (0, -0.15, 1)); aim('spine.02_013', (0, -0.1, 1))
    for side in ('L', 'R'):            # legs straight under the body, feet forward
        sfx = {'L': ('thigh.B.L_03', 'leg.upper.B.L_04', 'leg.lower.B.L_05', 'foot.B.L_06'),
               'R': ('thigh.B.R_026', 'leg.upper.B.R_027', 'leg.lower.B.R_028', 'foot.B.R_029')}[side]
        for n, d in zip(sfx, ((0, -0.15, -1), (0, 0.25, -1), (0, -0.1, -1), (0, -1, -0.1))): aim(n, d)
    for n, d in zip(('leg.upper.F.L_014', 'leg.lower.FL_015', 'foot.F.L_016'), ((0.15, -0.35, -1), (-0.1, -1, 0.3), (-0.2, -0.6, 0.6))): aim(n, d)
    for n, d in zip(('leg.upper.F.R_024', 'leg.lower.F.R_00', 'foot.F.R_025'), ((-0.15, -0.35, -1), (0.1, -1, 0.3), (0.2, -0.6, 0.6))): aim(n, d)
    aim('neck_017', (0, -0.3, 1)); aim('head_018', (0, -0.45, 0.9))
    for n, d in zip(('tail_07', 'tail.01_08', 'tail.02_09', 'tail.03_010', 'tail.end_011'),
                    ((0, 1, -0.1), (0, 0.8, 0.6), (-0.1, 0.3, 1), (-0.15, -0.1, 1), (-0.15, -0.6, 0.7))): aim(n, d)
    return aim

AIM = None
if WHO == 'momo':
    AIM = stand_upright([o for o in S.objects if o.type == 'ARMATURE'][0])
tex_img = bpy.data.images[0] if bpy.data.images else None

# ---- normalise: 2 units tall, centred, on the ground ----
dg = bpy.context.evaluated_depsgraph_get()
pts = []
for o in meshes:
    e = o.evaluated_get(dg); pts += [e.matrix_world @ v.co for v in e.data.vertices]
mn = Vector([min(p[i] for p in pts) for i in range(3)]); mx = Vector([max(p[i] for p in pts) for i in range(3)])
s = 2.0/(mx.z - mn.z); c = (mn + mx)/2
root = bpy.data.objects.new('Buddy', None); S.collection.objects.link(root)
for o in list(S.objects):
    if o.parent is None and o is not root: o.parent = root
root.scale = (s, s, s); root.location = (-c.x*s, -c.y*s, -mn.z*s)
bpy.context.view_layer.update()
dims = (mx - mn)*s
print('NORMALISED', [round(d, 2) for d in dims])
ref = bpy.data.objects.new('ref', None); S.collection.objects.link(ref)
# Remember each vertex's place (and facing) in this standing pose, so the painted colours stay
# stuck to the body when the skeleton moves it into other actions.
dg = bpy.context.evaluated_depsgraph_get()
for o in meshes:
    e = o.evaluated_get(dg); M = e.matrix_world; M3 = M.to_3x3()
    ap = o.data.attributes.new('rest_pos', 'FLOAT_VECTOR', 'POINT'); an = o.data.attributes.new('rest_nrm', 'FLOAT_VECTOR', 'POINT')
    for i, v in enumerate(e.data.vertices):
        ap.data[i].vector = M @ v.co; an.data[i].vector = (M3 @ v.normal).normalized()

# ---- the buddy's painted colours as a node material ----
def build(name, rules, base_hex):
    """rules: list of (hex colour, mask-builder) applied in order over the base colour."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
    p = nt.nodes['Principled BSDF']; p.inputs['Roughness'].default_value = 0.75
    tc = N('ShaderNodeAttribute'); tc.attribute_name = 'rest_pos'
    an_ = N('ShaderNodeAttribute'); an_.attribute_name = 'rest_nrm'
    sp = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Vector'], sp.inputs[0])
    X, Y, Z = sp.outputs['X'], sp.outputs['Y'], sp.outputs['Z']
    def mr(inp, a, b, lo=0.0, hi=1.0):
        n = N('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'
        n.inputs['From Min'].default_value = a; n.inputs['From Max'].default_value = b
        n.inputs['To Min'].default_value = lo; n.inputs['To Max'].default_value = hi
        L(inp, n.inputs['Value']); return n.outputs['Result']
    def op(o, a, b=None, v=None):
        n = N('ShaderNodeMath'); n.operation = o; L(a, n.inputs[0])
        if b is not None: L(b, n.inputs[1])
        if v is not None: n.inputs[1].default_value = v
        return n.outputs[0]
    ctx = dict(X=X, Y=Y, Z=Z, mr=mr, op=op, N=N, L=L, P=tc.outputs['Vector'], NRM=an_.outputs['Vector'])
    col = None
    rgb = N('ShaderNodeRGB'); rgb.outputs[0].default_value = hexc(base_hex); col = rgb.outputs[0]
    for hx, fn in rules:
        mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'; L(col, mix.inputs['A'])
        mix.inputs['B'].default_value = hexc(hx); L(fn(ctx), mix.inputs['Factor']); col = mix.outputs['Result']
    # keep the model's own dark/pink details (eyes, nose, mouth) from its texture
    if tex_img is not None:
        ti = N('ShaderNodeTexImage'); ti.image = tex_img
        hsv = N('ShaderNodeSeparateColor'); hsv.mode = 'HSV'; L(ti.outputs['Color'], hsv.inputs[0])
        dark = mr(hsv.outputs['Blue'], 0.07, 0.03)                    # very dark texels = eyes, nostrils
        dark = op('MULTIPLY', dark, mr(Z, 0.9, 1.1))                  # ...but only on the head (no smudges on the body)
        mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'; L(col, mix.inputs['A']); L(ti.outputs['Color'], mix.inputs['B'])
        L(dark, mix.inputs['Factor']); col = mix.outputs['Result']
    L(col, p.inputs['Base Color'])
    return m

if WHO == 'pip':
    GREY, WHITE, PINK = '#a6adc2', '#f1f2f7', '#e3b9c3'
    def belly(c):   # white chin, chest and belly on the front
        front = c['mr'](c['Y'], -0.35, -0.65); narrow = c['mr'](c['op']('ABSOLUTE', c['X']), 0.46, 0.32)
        low = c['mr'](c['Z'], 1.25, 1.12)
        return c['op']('MULTIPLY', c['op']('MULTIPLY', front, narrow), low)
    def ears(c):    # pink-lilac inside the ears = high up and facing front
        return c['op']('MULTIPLY', c['mr'](c['Z'], 1.62, 1.75), c['mr'](c['Y'], -0.20, -0.40))
    mat = build('pip_colours', [(WHITE, belly), (PINK, ears)], GREY)
elif WHO == 'momo':
    ORANGE, STRIPE, CREAM = '#ef6a38', '#c9432b', '#f7e2bf'
    def nrm(c):
        gs = c['N']('ShaderNodeSeparateXYZ'); c['L'](c['NRM'], gs.inputs[0])
        return gs.outputs
    def stripes(c):  # tabby bands round the body and tail (upright pose), none on the front
        w = c['N']('ShaderNodeTexWave'); w.wave_type = 'BANDS'; w.bands_direction = 'Z'
        w.inputs['Scale'].default_value = 1.6; w.inputs['Distortion'].default_value = 2.0
        c['L'](c['P'], w.inputs['Vector'])
        return c['op']('MULTIPLY', c['mr'](w.outputs['Fac'], 0.62, 0.70), c['mr'](nrm(c)['Y'], -0.35, -0.1))
    def cream(c):    # belly and chest on the front, muzzle and chin, paws and feet
        mr, op, X, Z = c['mr'], c['op'], c['X'], c['Z']; n = nrm(c)
        front = mr(n['Y'], -0.45, -0.75)
        belly = op('MULTIPLY', op('MULTIPLY', front, mr(op('ABSOLUTE', X), 0.30, 0.20)), op('MULTIPLY', mr(Z, 0.25, 0.35), mr(Z, 1.30, 1.20)))
        muzzle = op('MULTIPLY', op('MULTIPLY', mr(n['Y'], -0.2, -0.45), mr(op('ABSOLUTE', X), 0.26, 0.18)), op('MULTIPLY', mr(Z, 1.28, 1.34), mr(Z, 1.56, 1.50)))
        feet = mr(Z, 0.10, 0.05)
        return op('MAXIMUM', op('MAXIMUM', belly, muzzle), feet)
    def tailtip(c):
        return c['op']('MULTIPLY', c['mr'](c['Y'], 0.30, 0.40), c['mr'](c['Z'], 0.80, 0.90))
    mat = build('momo_colours', [(STRIPE, stripes), (CREAM, cream), (CREAM, tailtip)], ORANGE)
for o in meshes:
    o.data.materials.clear(); o.data.materials.append(mat)
    if WHO == 'pip' or len(o.data.polygons) > 500:
        for pl in o.data.polygons: pl.use_smooth = True

# ---- actions: poses made with the skeleton (Momo). POSE=wave python3 glb_recolour.py momo ... ----
import os
POSE = os.environ.get('POSE', 'idle')
ARM = {'L': ('leg.upper.F.L_014', 'leg.lower.FL_015', 'foot.F.L_016'), 'R': ('leg.upper.F.R_024', 'leg.lower.F.R_00', 'foot.F.R_025')}
LEG = {'L': ('thigh.B.L_03', 'leg.upper.B.L_04', 'leg.lower.B.L_05', 'foot.B.L_06'), 'R': ('thigh.B.R_026', 'leg.upper.B.R_027', 'leg.lower.B.R_028', 'foot.B.R_029')}
def arm(side, upper, lower, hand=None):
    for n, d in zip(ARM[side], (upper, lower, hand or lower)): AIM(n, d)
def leg(side, thigh, upper, lower, foot=(0, -1, -0.1)):
    for n, d in zip(LEG[side], (thigh, upper, lower, foot)): AIM(n, d)
def pose(name):   # world directions: x = Momo's left (viewer's right), -y = forward, z = up
    if name == 'wave':   arm('R', (-0.8, -0.1, 0.5), (-0.35, -0.15, 1), (-0.1, -0.1, 1))
    if name == 'point':  arm('L', (1, -0.25, 0.1), (1, -0.25, 0.2), (1, -0.25, 0.2))
    if name == 'cheer':
        arm('L', (0.6, -0.1, 0.8), (0.3, -0.1, 1)); arm('R', (-0.6, -0.1, 0.8), (-0.3, -0.1, 1))
    if name == 'think':
        arm('R', (-0.1, -0.7, -0.5), (0.45, -0.5, 1), (0.4, -0.3, 1)); AIM('head_018', (-0.15, -0.45, 0.9))
    if name == 'hold':
        arm('L', (0.1, -0.9, -0.45), (-0.2, -1, 0.1)); arm('R', (-0.1, -0.9, -0.45), (0.2, -1, 0.1))
    if name == 'walk':
        leg('L', (0, -0.55, -1), (0, -0.3, -1), (0, 0.1, -1)); leg('R', (0, 0.45, -1), (0, 0.5, -1), (0, 0.6, -0.8), (0, -0.6, -0.8))
        arm('R', (-0.1, -0.7, -0.7), (0, -1, 0.1)); arm('L', (0.1, 0.4, -1), (0.1, 0.0, -1))
    if name == 'sit':
        leg('L', (0.25, -1, -0.1), (0.25, -1, -0.05), (0.2, -1, -0.15), (0, -0.3, 1))
        leg('R', (-0.25, -1, -0.1), (-0.25, -1, -0.05), (-0.2, -1, -0.15), (0, -0.3, 1))
        arm('L', (0.15, -0.3, -1), (0.0, -0.6, -0.8)); arm('R', (-0.15, -0.3, -1), (0.0, -0.6, -0.8))
if AIM and POSE != 'idle':
    pose(POSE)
    dg = bpy.context.evaluated_depsgraph_get(); dg.update()
    zmin = min((o.evaluated_get(dg).matrix_world @ v.co).z for o in meshes for v in o.evaluated_get(dg).data.vertices)
    root.location.z -= zmin; bpy.context.view_layer.update()

# ---- studio light, outline, turnaround ----
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True
bg = S.world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (1, 1, 1, 1); bg.inputs['Strength'].default_value = 0.55
def light(name, loc, energy, size):
    Lg = bpy.data.lights.new(name, 'AREA'); Lg.energy = energy; Lg.size = size
    ob = bpy.data.objects.new(name, Lg); ob.location = loc; S.collection.objects.link(ob)
    d = Vector((0, 0, 1.0)) - Vector(loc); ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
light('key', (-3, -4, 4), 380, 4); light('fill', (4, -3, 2), 140, 5); light('rim', (0, 4, 3), 240, 3)
cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = max(dims.y, dims.x, dims.z)*1.15
C = bpy.data.objects.new('cam', cam); S.collection.objects.link(C); S.camera = C
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SAMPLES; S.cycles.use_denoising = True
S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'
S.render.use_freestyle = True; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 2.2
ls = S.view_layers[0].freestyle_settings.linesets[0]
ls.select_by_visibility = True; ls.select_crease = False; ls.select_border = False; ls.select_silhouette = True
ls.linestyle = ls.linestyle or bpy.data.linestyles.new('line'); ls.linestyle.color = hexc('#3d4257' if WHO == 'pip' else '#3a2420')[:3]
S.render.resolution_x = 800; S.render.resolution_y = 800
ALLV = (('front', (0, -1, 0)), ('three_quarter', (0.57, -0.82, 0)), ('side', (1, 0, 0)), ('back', (0, 1, 0)))
VIEWS = os.environ.get('VIEWS', 'front,three_quarter,side,back').split(',')
cam.ortho_scale = max(cam.ortho_scale, 2.9)
for nm, d in [v for v in ALLV if v[0] in VIEWS]:
    C.location = Vector((0, 0, 1.0)) + Vector(d)*10; C.rotation_euler = (-Vector(d)).to_track_quat('-Z', 'Y').to_euler()
    S.render.filepath = f'{OUT}/{WHO}_{nm}.png' if POSE == 'idle' else f'{OUT}/{WHO}_{POSE}_{nm}.png'; bpy.ops.render.render(write_still=True)
if POSE == 'idle': bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/{WHO}_glb.blend')
print('DONE')
