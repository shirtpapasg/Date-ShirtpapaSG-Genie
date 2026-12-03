# Pip the actor: takes pip_v4.blend (sculpted body + the teacher's chinchilla head) and adds
#   - joints: a skeleton (hips, spine, head, two arms, two feet, four tail bones)
#   - a mouth that opens for talking (plus a small closed smile)
#   - a blink (the eyes squash shut)
# then renders either a pose sheet or a short test clip.
# Usage: python3 pip_actor.py IN.blend OUTDIR sheet|clip [samples]
import bpy, math, sys
from mathutils import Vector, Matrix, Quaternion
from mathutils.bvhtree import BVHTree
SRC, OUT, MODE = sys.argv[-4], sys.argv[-3], sys.argv[-2]; SAMPLES = int(sys.argv[-1])
bpy.ops.wm.open_mainfile(filepath=SRC)
S = bpy.context.scene; D = bpy.data.objects
root = D['Pip']; root.rotation_euler = (0, 0, 0); bpy.context.view_layer.update()
body, tail = D['pip_body'], D['tail']
def smooth(a, b, x): t = min(1, max(0, (x - a)/(b - a))); return t*t*(3 - 2*t)
def mat(name, rgb, rough=0.6):
    m = bpy.data.materials.new(name); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (*rgb, 1); p.inputs['Roughness'].default_value = rough; return m

# ---------------- mouth and smile, placed on the muzzle under the nose ----------------
me = body.data
bvh = BVHTree.FromPolygons([v.co.copy() for v in me.vertices], [tuple(p.vertices) for p in me.polygons])
def on_head(az, z):
    a = math.radians(az); d = Vector((-math.sin(a), math.cos(a), 0))
    return bvh.ray_cast(Vector((0, -0.1, z)) - d*4, d)[:2]
nz = D['nose'].location.z
ls_ = S.view_layers[0].freestyle_settings.linesets[0]
noline = ls_.collection or bpy.data.collections.new('noline'); ls_.collection = noline
def ball(name, loc, half, m, q=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, location=loc); o = bpy.context.object
    o.name = name; o.scale = half; bpy.ops.object.shade_smooth(); o.data.materials.append(m); noline.objects.link(o)
    if q: o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q
    return o
LINE = bpy.data.materials['line']
mh, mn = on_head(0, nz - 0.125); mq = mn.to_track_quat('Z', 'Y')
mouth = ball('mouth', mh - mn*0.004, (0.055, 0.05, 0.02), mat('mouth_dark', (0.10, 0.03, 0.04)), mq)
tongue = ball('tongue', mh - mn*0.004 + (mq @ Vector((0, -0.02, 0.012))), (0.035, 0.022, 0.012), mat('tongue', (0.85, 0.35, 0.38)), mq)
cv = bpy.data.curves.new('smile', 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = 0.007
for side in (-1, 1):
    pts = [on_head(0, nz - 0.055)[0], on_head(side*8, nz - 0.095)[0], on_head(side*17, nz - 0.07)[0]]
    sp = cv.splines.new('BEZIER'); sp.bezier_points.add(2)
    for bp, p in zip(sp.bezier_points, pts): bp.co = p + Vector((0, -0.004, 0)); bp.handle_left_type = bp.handle_right_type = 'AUTO'
smile = bpy.data.objects.new('smile', cv); S.collection.objects.link(smile); noline.objects.link(smile); cv.materials.append(LINE)
bpy.context.view_layer.update()

# ---------------- skeleton ----------------
tail_pts = [Vector(p) for p in [(-0.10, 0.52, 0.20), (-0.25, 0.88, 0.64), (-0.34, 0.88, 1.32), (-0.40, 1.24, 1.62), (-0.40, 1.33, 1.44)]]
BONES = {  # name: (head, tail, parent)
    'hips': ((0, 0.05, 0.30), (0, 0.02, 0.70), None), 'spine': ((0, 0.02, 0.70), (0, -0.05, 1.10), 'hips'),
    'head': ((0, -0.05, 1.10), (0, -0.14, 1.75), 'spine'),
    'arm.L': ((0.30, -0.34, 0.98), (0.20, -0.58, 0.78), 'spine'), 'arm.R': ((-0.30, -0.34, 0.98), (-0.20, -0.58, 0.78), 'spine'),
    'foot.L': ((0.28, -0.10, 0.10), (0.28, -0.45, 0.05), 'hips'), 'foot.R': ((-0.28, -0.10, 0.10), (-0.28, -0.45, 0.05), 'hips'),
}
for i in range(4): BONES[f'tail{i+1}'] = (tuple(tail_pts[i]), tuple(tail_pts[i+1]), 'hips' if i == 0 else f'tail{i}')
ad = bpy.data.armatures.new('PipRig'); arm = bpy.data.objects.new('PipRig', ad); S.collection.objects.link(arm)
bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT')
for n, (h, t, par) in BONES.items():
    b = ad.edit_bones.new(n); b.head = h; b.tail = t
    if par: b.parent = ad.edit_bones[par]
bpy.ops.object.mode_set(mode='OBJECT')
arm.parent = root; arm.show_in_front = True
for pb in arm.pose.bones: pb.rotation_mode = 'QUATERNION'

def skin(ob, weights):
    for n in {k for w in weights for k in w}: ob.vertex_groups.new(name=n)
    for i, w in enumerate(weights):
        for n, x in w.items():
            if x > 0.001: ob.vertex_groups[n].add([i], x, 'REPLACE')
    m = ob.modifiers.new('rig', 'ARMATURE'); m.object = arm
    while ob.modifiers[0] != m: bpy.ops.object.modifier_move_up({'object': ob}, modifier='rig') if False else ob.modifiers.move(len(ob.modifiers)-1, 0)
bw = []
for v in body.data.vertices:
    z = v.co.z; wh = smooth(1.02, 1.22, z); wp = 1 - smooth(0.45, 0.75, z)
    bw.append({'head': wh, 'hips': wp*(1 - wh), 'spine': (1 - wp)*(1 - wh)})
skin(body, bw)
tw = []
for v in tail.data.vertices:
    d = [(v.co - (tail_pts[i] + tail_pts[i+1])/2).length for i in range(4)]
    w = [1/(x**4 + 1e-6) for x in d]; s = sum(w); tw.append({f'tail{i+1}': w[i]/s for i in range(4)})
skin(tail, tw)
for o in (body, tail):          # so hops and squashes of the whole rig carry the skin too
    mw = o.matrix_world.copy(); o.parent = arm; bpy.context.view_layer.update(); o.matrix_world = mw

def to_bone(ob, bone):
    mw = ob.matrix_world.copy(); ob.parent = arm; ob.parent_type = 'BONE'; ob.parent_bone = bone
    bpy.context.view_layer.update(); ob.matrix_world = mw
for o in list(S.objects):
    n = o.name
    if o.type not in ('MESH', 'CURVE') or o in (body, tail): continue
    sx = 'R' if '-1' in n else 'L'
    if n.startswith(('arm', 'paw', 'finger')): to_bone(o, f'arm.{sx}')
    elif n.startswith(('foot', 'toe')): to_bone(o, f'foot.{sx}')
    elif n.startswith('tiplock'): to_bone(o, 'tail4')
    else: to_bone(o, 'head')      # eyes, nose, whiskers, mouth, smile, ear tufts
tongue_mw = tongue.matrix_world.copy(); tongue.parent = mouth; tongue.parent_type = 'OBJECT'; bpy.context.view_layer.update(); tongue.matrix_world = tongue_mw
bpy.context.view_layer.update()

# ---------------- controls ----------------
M0 = mouth.scale.copy()
# Flat-eye blink: the white, iris and shines shrink away and the dark pupil piece becomes a thin lid line that
# sits LOW, where the bottom of the eye meets the cheek (the eye closes downwards).
EP = {sx: {nm: D[f'{nm}{sx}'] for nm in ('eye', 'iris', 'pupil', 'shine', 'shineb')} for sx in ('-1', '1')}
E_S = {o.name: o.scale.copy() for d in EP.values() for o in d.values()}; E_L = {o.name: o.location.copy() for d in EP.values() for o in d.values()}
def blink(f, closed):
    for sx, d in EP.items():
        e = d['eye']; down = (e.matrix_basis.to_quaternion() @ Vector((0, -1, 0))).normalized(); low = E_L[e.name] + down*E_S[e.name].y*0.80
        for nm, o in d.items():
            s0, l0 = E_S[o.name], E_L[o.name]
            if not closed: o.scale = s0; o.location = l0
            elif nm == 'pupil': o.scale = (E_S[e.name].x*0.95, E_S[e.name].y*0.07, s0.z); o.location = low
            else: o.scale = (s0.x*0.001, s0.y*0.001, s0.z); o.location = low
            o.keyframe_insert('scale', frame=f); o.keyframe_insert('location', frame=f)
def talk(f, openness):          # 0 = closed (smile shows), 1 = wide open
    mouth.scale = (M0.x*(0.6 + 0.4*openness), M0.y*max(0.02, openness), M0.z); mouth.keyframe_insert('scale', frame=f)
    smile.scale = (1, 1, 1) if openness < 0.15 else (0.001, 0.001, 0.001); smile.keyframe_insert('scale', frame=f)
REST = {pb.name: pb.bone.matrix_local.to_3x3() for pb in arm.pose.bones}
def aim(bone, world_dir, f=None):   # point a bone along a direction (parents assumed near rest)
    pb = arm.pose.bones[bone]; R = REST[bone]; cur = (R @ Vector((0, 1, 0))).normalized()
    qw = cur.rotation_difference(Vector(world_dir).normalized())
    pb.rotation_quaternion = (R.inverted() @ qw.to_matrix() @ R).to_quaternion()
    if f is not None: pb.keyframe_insert('rotation_quaternion', frame=f)
def turn(bone, axis, deg, f=None):  # small local turn (nod, sway)
    pb = arm.pose.bones[bone]; pb.rotation_quaternion = Quaternion(axis, math.radians(deg))
    if f is not None: pb.keyframe_insert('rotation_quaternion', frame=f)
def rest(bone, f=None): turn(bone, (1, 0, 0), 0, f)
def hop(f, height, squash=1.0):
    arm.location = (0, 0, height); arm.scale = (1/math.sqrt(squash), 1/math.sqrt(squash), squash)
    arm.keyframe_insert('location', frame=f); arm.keyframe_insert('scale', frame=f)

# ---------------- stage ----------------
S.render.film_transparent = False
bg = S.world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (0.80, 0.90, 1.0, 1); bg.inputs['Strength'].default_value = 0.6
for n, e in (('key', 290), ('fill', 105), ('rim', 190)):
    if n in D: D[n].data.energy = e
for o in S.objects:                      # thinner whiskers
    if o.name.startswith('Cylinder'): o.scale = (o.scale.x*0.6, o.scale.y*0.6, o.scale.z)
    if o.name.startswith(('Cylinder', 'eye', 'shine', 'nose', 'mouth', 'tongue', 'smile', 'headtuft', 'eartuft', 'tiplock')) and o.name not in noline.objects: noline.objects.link(o)   # no outline on small face parts
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0)); g = bpy.context.object; g.name = 'ground'
g.data.materials.append(mat('ground', (0.55, 0.72, 0.50), 0.9)); noline.objects.link(g)
cam = D['cam']; cam.data.type = 'PERSP'; cam.data.lens = 75
cam.location = (-3.3, -10.2, 1.55); cam.rotation_euler = (Vector((-0.15, 0.3, 1.22)) - Vector(cam.location)).to_track_quat('-Z', 'Y').to_euler()
S.cycles.samples = SAMPLES; S.render.fps = 60
S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 1.7      # house outline: 1.7 px for every character

if MODE == 'sheet':     # five stills that prove each control
    S.render.resolution_x = 700; S.render.resolution_y = 700
    shots = {'1_rest': lambda: None,
             '2_talk': lambda: talk(1, 1.0),
             '3_blink_nod': lambda: (blink(1, True), turn('head', (1, 0, 0), 14)),
             '4_wave': lambda: (aim('arm.R', (-0.75, -0.25, 0.75)), talk(1, 0.6)),
             '5_hop_cheer': lambda: (hop(1, 0.35, 1.08), aim('arm.L', (0.6, -0.2, 0.9)), aim('arm.R', (-0.6, -0.2, 0.9)), aim('foot.L', (0, -0.6, -0.8)), aim('foot.R', (0, -0.6, -0.8)), turn('tail2', (1, 0, 0), -15), talk(1, 0.8))}
    for nm, fn in shots.items():
        for pb in arm.pose.bones: pb.rotation_quaternion = (1, 0, 0, 0)
        arm.location = (0, 0, 0); arm.scale = (1, 1, 1); blink(1, False); talk(1, 0); fn()
        S.render.filepath = f'{OUT}/actor_{nm}.png'; bpy.ops.render.render(write_still=True)
else:                   # 3 s test clip: hello wave + talk, blink, nod, two hops; tail and body never still
    S.render.resolution_x = 1920; S.render.resolution_y = 1080; S.frame_start = 1; S.frame_end = 180
    for f in range(1, 181, 6):      # always-on life: tail sway, breathing bob
        t = f/60
        turn('tail2', (0, 0, 1), 7*math.sin(t*5), f); turn('tail3', (0, 0, 1), 10*math.sin(t*5 - 0.8), f); turn('tail4', (0, 0, 1), 12*math.sin(t*5 - 1.6), f)
        if f < 118: hop(f, 0, 1 + 0.015*math.sin(t*6))
    blink(1, False); talk(1, 0); rest('arm.R', 1); rest('arm.L', 1); rest('head', 1)
    rest('arm.R', 8); aim('arm.R', (-0.75, -0.25, 0.75), 22)                 # wave hello
    for k, f in enumerate(range(28, 76, 8)): aim('arm.R', (-0.75 + (0.25 if k % 2 else -0.15), -0.25, 0.75), f)
    aim('arm.R', (-0.75, -0.25, 0.75), 78); rest('arm.R', 94)
    for k, f in enumerate(range(20, 92, 5)): talk(f, (0.9, 0.2, 0.7, 0.1, 1.0, 0.3)[k % 6])   # talking
    talk(94, 0)
    blink(46, False); blink(49, True); blink(52, True); blink(56, False)
    turn('head', (1, 0, 0), 0, 92); turn('head', (1, 0, 0), 14, 100); turn('head', (1, 0, 0), -4, 108); turn('head', (1, 0, 0), 12, 114); turn('head', (1, 0, 0), 0, 120)  # nod
    for a in (120, 148):            # two happy hops, arms up
        hop(a, 0, 0.88); hop(a + 5, 0.12, 1.08); hop(a + 14, 0.42, 1.03); hop(a + 23, 0.05, 1.05); hop(a + 27, 0, 0.90)
        for sx, sgn in (('L', 1), ('R', -1)):
            rest(f'arm.{sx}', a); aim(f'arm.{sx}', (sgn*0.6, -0.2, 0.9), a + 12); rest(f'arm.{sx}', a + 27)
        talk(a, 0); talk(a + 10, 0.9); talk(a + 24, 0)
    hop(180, 0, 1.0); blink(160, False); blink(163, True); blink(166, True); blink(170, False)
    S.render.filepath = f'{OUT}/f_'; S.render.image_settings.file_format = 'PNG'
    bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/pip_actor.blend')
    bpy.ops.render.render(animation=True)
if MODE == 'sheet': bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/pip_actor.blend')
print('DONE')
