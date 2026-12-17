"""Set 1 (void deck) actions shot: Pip, Momo and Basil each perform a string of different actions
(wave, walk, hop, clap, spin, talk, look around), blended into one another.
The camera is fixed, so the set is rendered once as a background plate and the buddies (with their
shadows) are rendered per frame over a transparent film; shots/compose.py joins them.
Usage: python3 -I shots/set1_actions.py bg OUT.png [samples]
       python3 -I shots/set1_actions.py fg OUTDIR FIRST LAST [samples]     (resumable)
       python3 -I shots/set1_actions.py a0 OUTDIR 1 1 [samples]            (empty-stage pass)"""
import bpy, sys, os, math, time
from mathutils import Vector
a = sys.argv[1:]; mode = a[0]
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, 'sets/out/adv_set_voiddeck.blend'))
S = bpy.context.scene
FPS, NF = 60, 360
S.render.fps = FPS; S.render.resolution_x = int(os.environ.get("RX", 2112)); S.render.resolution_y = S.render.resolution_x * 9 // 16; S.render.resolution_percentage = 100   # 110% of 1080p, room for a slow push-in
S.cycles.use_denoising = os.environ.get("DN", "1") == "1"
set_objs = [o for o in S.objects if o.type == 'MESH']
for o in S.objects:
    if o.name in ('BUDDY_PIP', 'BUDDY_MOMO', 'BUDDY_BASIL', 'GLITCH') or o.name.split('_OUTLINE')[0] in ('BUDDY_PIP', 'BUDDY_MOMO', 'BUDDY_BASIL', 'GLITCH'):
        o.hide_render = True
cam = bpy.data.objects.new('CAM_BUDDIES', bpy.data.cameras.new('CAM_BUDDIES')); S.collection.objects.link(cam)
cam.data.lens = 35; S.camera = cam; cam.location = (-0.6, -3.0, 0.35)
cam.rotation_euler = (Vector((-0.6, 0, 0.33)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
if mode == 'bg':
    S.cycles.samples = int(a[2]) if len(a) > 2 else 48
    S.render.filepath = a[1]; bpy.ops.render.render(write_still=True); print('BG DONE'); sys.exit()
outdir, f0, f1 = a[1], int(a[2]), int(a[3]); S.cycles.samples = int(a[4]) if len(a) > 4 else 12
S.cycles.max_bounces = 3; S.render.film_transparent = True
S.render.use_persistent_data = True            # keep the built scene between frames
KEEP = ('floor', 'ceiling', 'pillar', 'block_above', 'wall', 'lift')   # what shades or lights the stage; small props far away are left out of this pass
for o in set_objs:
    if o.name.startswith('floor'): o.is_shadow_catcher = True
    elif o.name.lower().startswith(KEEP): o.visible_camera = False; o.is_shadow_catcher = True   # still shades the buddies, but its own shadows stay in the background plate only
    else: o.hide_render = True
S.render.use_border = True; S.render.use_crop_to_border = False
S.render.border_min_x, S.render.border_max_x, S.render.border_min_y, S.render.border_max_y = 0.0, 1.0, float(os.environ.get("BY0", 0.25)), float(os.environ.get("BY1", 0.80))

R = math.radians
sys.path.insert(0, os.path.join(HERE, 'shots')); from buddy_motion import walk_arm, clear_arms, LEG
def ss(x): x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
MODELS = {'Pip': ('V2/Pip_V2.blend', 0.45), 'Momo': ('V2/Momo_V2.blend', 0.45), 'Basil': ('Basil_3D_rig.blend', 0.45)}
V2 = ('Pip', 'Momo')                       # two-joint arms: outward is -Z on the left arm, and the arms already rest forward
ARMGAIN = {'Pip': 0.55, 'Momo': 0.75}
MX = {'Pip': -1.8, 'Momo': -0.6, 'Basil': 0.6}
BUD = {}
for name in ([] if mode == 'a0' else MX):
    with bpy.data.libraries.load(os.path.join(HERE, 'buddies', MODELS[name][0])) as (src, dst):
        dst.objects = [n for n in src.objects if n not in ('CAM', 'SUN')]
    objs = [o for o in dst.objects if o]; keys = {}
    for o in objs:
        S.collection.objects.link(o)
        if o.type == 'MESH' and o.data.shape_keys:
            o.data.shape_keys.animation_data_clear()
            for k in o.data.shape_keys.key_blocks:
                k.value = 0.0; keys[k.name] = k
    root = next(o for o in objs if o.name.startswith('ROOT')); rig = next(o for o in objs if o.type == 'ARMATURE')
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'
    holder = bpy.data.objects.new(f'{name}_HOLD', None); S.collection.objects.link(holder); root.parent = holder
    BUD[name] = (holder, keys, rig)

# ---- actions: each returns (bone angles in degrees, {'x','z','yaw','talk','oh'}) for local time u (seconds) ----
def a_wave(u, side='.L', lift=-125):
    sg = 1 if side == '.L' else -1; w = math.sin(u * 2 * math.pi * 2.6)
    return {'arm' + side: (lift + 8 * w, 0, sg * (28 + 22 * w)), 'hand' + side: (-10, 0, sg * 12 * w), 'head': (0, 0, sg * (7 + 3 * w)), 'spine': (0, 0, sg * 3)}, {'talk': 1}
def a_walk(u, dirn=1, name='Momo'):
    ph = u * 2 * math.pi / 0.62; s, c = math.sin(ph), math.cos(ph)
    out = math.sin(math.pi * u / 2.0)                       # walks out for a second, turns, walks back
    xl, ol = walk_arm(name, -s); xr, orr = walk_arm(name, s)
    # the body stays in one piece: it rocks as a whole (roll) instead of bending in the middle
    return {'leg.L': (LEG[name] * s, 0, 0), 'leg.R': (-LEG[name] * s, 0, 0), 'arm.L': (xl, 0, -ol), 'arm.R': (xr, 0, orr), 'head': (-2, 0, 2.0 * s)}, \
           {'z': 0.03 * abs(c), 'x': dirn * 0.42 * out, 'yaw': dirn * 78 * math.tanh(6 * math.cos(math.pi * u / 2.0)), 'roll': 3.0 * s}
def a_hopwalk(u, dirn=1):
    """Waddle (the teacher, 4 Dec: no hopping): the whole body rocks left and right about the feet, legs still."""
    wph = 2 * math.pi * u / 0.56; ws = math.sin(wph)
    out = math.sin(math.pi * u / 2.0)                       # waddles out for a second, turns, waddles back
    return {'arm.L': (-6 + 9 * ws, 0, 4), 'arm.R': (-6 - 9 * ws, 0, -4), 'hand.L': (-12, 0, 0), 'hand.R': (-12, 0, 0),
            'head': (0, 0, -5.5 * ws), 'ear.L': (0, 0, 6 * ws), 'ear.R': (0, 0, 6 * ws)}, \
           {'z': 0.012 * abs(ws), 'x': dirn * 0.42 * out, 'yaw': dirn * 78 * math.tanh(6 * math.cos(math.pi * u / 2.0)), 'roll': 8.5 * ws}
def a_hop(u):
    T = 0.7; v = (u % T) / T; up = 4 * v * (1 - v) if v < 1 else 0; sq = math.sin(v * math.pi)
    return {'arm.L': (-95 * up - 10, 0, 22 * up), 'arm.R': (-95 * up - 10, 0, -22 * up), 'leg.L': (-18 * up, 0, 0), 'leg.R': (-18 * up, 0, 0),
            'head': (-10 * up, 0, 0), 'ear.L': (0, 0, -14 * up), 'ear.R': (0, 0, 14 * up), 'tail2': (0, -18 * up, 0), 'tail3': (0, -18 * up, 0)}, {'z': 0.42 * up, 'oh': min(1.0, up * 1.6)}
def a_clap(u):
    w = 0.5 + 0.5 * math.sin(u * 2 * math.pi * 3.0)
    return {'arm.L': (-58, 0, -34 * w + 6), 'arm.R': (-58, 0, 34 * w - 6), 'hand.L': (-20, 0, -10 * w), 'hand.R': (-20, 0, 10 * w),
            'head': (5 * math.sin(u * 2 * math.pi * 1.5), 0, 4 * math.sin(u * 2 * math.pi * 0.75)), 'spine': (4 * w - 2, 0, 0)}, {'z': 0.02 * w, 'talk': 1}
def a_spin(u, dur=2.0):
    e = ss(u / (dur * 0.85))
    return {'arm.L': (-50, 0, 55), 'arm.R': (-50, 0, -55), 'leg.L': (-20 * math.sin(e * math.pi), 0, 0), 'head': (-6, 0, 0),
            'tail1': (0, 0, -25 * math.sin(e * math.pi)), 'tail2': (0, 0, -30 * math.sin(e * math.pi)), 'tail3': (0, 0, -30 * math.sin(e * math.pi))}, {'yaw': 360 * e, 'z': 0.05 * math.sin(e * math.pi), 'oh': 0.6 * math.sin(e * math.pi)}
def a_look(u):
    y = 34 * math.sin(u * 2 * math.pi / 2.0); n = 9 * math.sin(u * 2 * math.pi * 1.5)
    return {'head': (n * 0.6, y * 0.55, 0), 'spine': (0, y * 0.35, 0), 'arm.R': (-70, 0, -18), 'hand.R': (-35, 0, 0), 'leg.L': (-12 * max(0, math.sin(u * 2 * math.pi * 1.2)) ** 2, 0, 0),
            'tail1': (0, 0, 22 * math.sin(u * 2 * math.pi * 1.0)), 'tail2': (0, 0, 28 * math.sin(u * 2 * math.pi * 1.0 - 0.6)), 'tail3': (0, 0, 30 * math.sin(u * 2 * math.pi * 1.0 - 1.2))}, {'talk': 1}
PLAN = {   # three 2-second actions each
 'Pip':   [(a_wave, {}), (a_hopwalk, {}), (a_hop, {})],
 'Momo':  [(a_hop, {}), (a_clap, {}), (a_spin, {})],
 'Basil': [(a_walk, {'dirn': -1, 'name': 'BasilOld'}), (a_wave, {'side': '.R', 'lift': -78}), (a_look, {})],   # the one-piece Basil lifts his arm less far
}
SEG = 2.0; XF = 0.22
def talk(u): return max(0.0, 0.5 + 0.5 * math.sin(u * 2 * math.pi * 4.3 - 1.2)) * (0.7 + 0.3 * math.sin(u * 2 * math.pi * 1.7))
def state(name, t, i):
    pose, ex = {}, {'x': 0.0, 'z': 0.0, 'yaw': 0.0, 'roll': 0.0, 'talk': 0.0, 'oh': 0.0}
    for k, (fn, kw) in enumerate(PLAN[name]):
        t0 = k * SEG; w = ss((t - t0 + XF / 2) / XF) * (1 - ss((t - t0 - SEG + XF / 2) / XF)) if 0 < k < len(PLAN[name]) - 1 else \
            (1 - ss((t - SEG + XF / 2) / XF) if k == 0 else ss((t - t0 + XF / 2) / XF))
        if w <= 0: continue
        p, e = fn(max(0.0, t - t0), **kw)
        for b, ang in p.items():
            c = pose.get(b, (0, 0, 0)); pose[b] = tuple(c[j] + w * ang[j] for j in range(3))
        for q, val in e.items(): ex[q] += w * val
    # always-on life: breathing sway, tail and ears
    sn = lambda f, ph=0.0: math.sin(t * 2 * math.pi * f + ph + i * 1.9)
    add = {'spine': (1.5 * sn(0.5), 0, 1.5 * sn(0.35, 1.0)), 'head': (2 * sn(0.45, 0.7), 0, 2 * sn(0.4, 2.0)),
           'ear.L': (0, 0, -10 * max(0.0, sn(0.33, 0.9)) ** 8), 'ear.R': (0, 0, 8 * max(0.0, sn(0.33, 0.9)) ** 8)}
    for j in range(1, 5): add[f'tail{j}'] = (0, 5 * sn(0.9, -0.7 * j), (4 + 3 * j) * sn(0.9, -0.7 * j + 1.0))
    for b, ang in add.items():
        c = pose.get(b, (0, 0, 0)); pose[b] = tuple(c[j] + ang[j] for j in range(3))
    if name in V2:
        for b in ('arm.L', 'arm.R', 'hand.L', 'hand.R'):
            if b in pose: x, y, z = pose[b]; pose[b] = (x * ARMGAIN[name], y, -z)
        for b in ('leg.L', 'leg.R'): pose.pop(b, None)
    return pose, ex
if mode == 'a0':
    S.render.filepath = os.path.join(outdir, 'a0.png'); os.makedirs(outdir, exist_ok=True); bpy.ops.render.render(write_still=True); print('A0 DONE'); sys.exit()
os.makedirs(outdir, exist_ok=True)
STEP = int(os.environ.get('STEP', 2))      # the 3D picture is rendered at 30 fps (every 2nd frame of the 60 fps timeline); compose.py shows each twice
for fr in range(f0, f1 + 1, STEP):
    path = os.path.join(outdir, f'f{fr:04d}.png')
    if os.path.exists(path): continue
    t = (fr - 1) / FPS; T0 = time.time()
    for i, (name, (holder, keys, rig)) in enumerate(BUD.items()):
        pose, ex = state(name, t, i); s = MODELS[name][1]
        br = 1 + 0.012 * math.sin(t * 2 * math.pi * 0.55 + i * 2.1)
        holder.scale = (s / math.sqrt(br), s / math.sqrt(br), s * br)
        holder.location = (MX[name] + ex['x'] * s / 0.45, 0, ex['z'] * s)
        holder.rotation_euler = (0, R(ex['roll']), R(ex['yaw']))
        for pb in rig.pose.bones: pb.rotation_euler = tuple(R(v) for v in pose.get(pb.name, (0, 0, 0)))
        tk = ex['talk'] * talk(t) * (1 - min(1.0, ex['oh']))
        for kn, val in (('Open', tk), ('JawOpen', tk), ('Oh', min(1.0, ex['oh']))):
            if kn in keys: keys[kn].value = val
    S.frame_set(fr); S.render.filepath = path; bpy.ops.render.render(write_still=True)
    print('FRAME', fr, round(time.time() - T0, 1), flush=True)
print('FG DONE', f0, f1)
