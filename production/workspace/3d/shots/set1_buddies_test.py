"""Set 1 (void deck) test shot: Pip, Momo and Basil on their stage markers, taking turns to talk.
The camera is fixed, so the set is rendered once as a background plate and the buddies (with their
shadows) are rendered per frame over a transparent film; shots/compose.py joins them.
Usage: python3 -I shots/set1_buddies_test.py bg OUT.png [samples]
       python3 -I shots/set1_buddies_test.py fg OUTDIR FIRST LAST [samples]     (resumable)
       python3 -I shots/set1_buddies_test.py a0 OUTDIR 1 1 [samples]            (empty-stage pass)"""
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
BUD = {}
MX = {'Pip': -1.8, 'Momo': -0.6, 'Basil': 0.6}
for name in ([] if mode == 'a0' else MX):
    with bpy.data.libraries.load(os.path.join(HERE, f'buddies/final/{name}.blend')) as (src, dst):
        dst.objects = [n for n in src.objects if n not in ('CAM', 'SUN')]
    objs = [o for o in dst.objects if o]
    for o in objs: S.collection.objects.link(o)
    root = next(o for o in objs if o.name.startswith('ROOT'))
    keys = None
    for o in objs:
        if o.type == 'MESH' and o.data.shape_keys:
            o.data.shape_keys.animation_data_clear()   # drop the sample talk; this shot drives the mouth itself
            for k in o.data.shape_keys.key_blocks: k.value = 0.0
            kb = o.data.shape_keys.key_blocks; keys = kb.get('Open') or kb.get('JawOpen') or keys
    holder = bpy.data.objects.new(f'{name}_HOLD', None); S.collection.objects.link(holder); root.parent = holder
    holder.location = (MX[name], 0, 0)
    rig = next(o for o in objs if o.type == 'ARMATURE')
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'
    BUD[name] = (holder, keys, rig)
TALK = {'Pip': (0.3, 2.0), 'Momo': (2.2, 3.9), 'Basil': (4.1, 5.8)}
def ss(x): x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def jaw(t, t0, t1):
    if not (t0 <= t <= t1): return 0.0
    u = t - t0; env = min(1, u / 0.12, (t1 - t) / 0.12)
    return env * (0.5 + 0.5 * math.sin(u * 2 * math.pi * 4.3 - 1.2)) * (0.75 + 0.25 * math.sin(u * 2 * math.pi * 1.7))
def turn(name, t):
    """How far this buddy is turned towards the current speaker (radians); eased at the start and end of each line."""
    r = 0.0
    for sp, (t0, t1) in TALK.items():
        if sp == name: continue
        w = ss((t - t0) / 0.3) * ss((t1 + 0.15 - t) / 0.3)
        r += w * math.copysign(0.38, MX[sp] - MX[name])
    return r
if mode == 'a0':      # the empty stage through the same pass: what the shadow catcher shows with no buddies, used to cancel it out
    S.render.filepath = os.path.join(outdir, 'a0.png'); os.makedirs(outdir, exist_ok=True); bpy.ops.render.render(write_still=True); print('A0 DONE'); sys.exit()
os.makedirs(outdir, exist_ok=True)
STEP = int(os.environ.get('STEP', 2))      # 3D picture at 30 fps; compose.py shows each frame twice in the 60 fps video
V2 = ('Pip', 'Momo')                        # two-joint arms (outward is -Z on the left arm, arms rest forward); legs are part of the body
for fr in range(f0, f1 + 1, STEP):
    path = os.path.join(outdir, f'f{fr:04d}.png')
    if os.path.exists(path): continue
    t = (fr - 1) / FPS; T0 = time.time()
    for i, (name, (holder, key, rig)) in enumerate(BUD.items()):
        t0, t1 = TALK[name]; talking = t0 <= t <= t1
        key.value = jaw(t, t0, t1)
        breathe = 1 + 0.014 * math.sin(t * 2 * math.pi * 0.55 + i * 2.1)
        hop = 0.035 * abs(math.sin((t - t0) * 2 * math.pi * 1.6)) * min(1, (t - t0) / 0.1, (t1 - t) / 0.1) if talking else 0.0
        s = 0.45; holder.scale = (s / math.sqrt(breathe), s / math.sqrt(breathe), s * breathe)
        holder.location.z = hop
        holder.rotation_euler.z = 0.6 * turn(name, t)
        # skeleton: every part keeps moving. Angles in degrees; arms stay moderate because they are joined to the belly.
        sn = lambda f, ph=0.0: math.sin(t * 2 * math.pi * f + ph + i * 1.9)
        g = min(1, (t - t0) / 0.25, (t1 - t) / 0.25) if talking else 0.0      # gesture strength while speaking
        g = max(0.0, g); g = g * g * (3 - 2 * g)
        P = {}
        P['spine'] = (2.5 * sn(0.5) + 4 * g * sn(1.6), 0, 2.5 * sn(0.35, 1.0))
        P['head'] = (4 * sn(0.45, 0.7) + 7 * g * sn(3.2), math.degrees(0.4 * turn(name, t)) * 0 , 5 * sn(0.4, 2.0) + 6 * g * sn(1.6, 0.5))
        P['head'] = (P['head'][0], 0, P['head'][2] + math.degrees(0.4 * turn(name, t)) * 0.0)
        for j in range(1, 5):                                                   # tail wave travels from base to tip
            P[f'tail{j}'] = (0, 6 * sn(0.9, -0.7 * j), (5 + 3 * j) * sn(0.9, -0.7 * j + 1.0))
        up = 34 * g * (0.6 + 0.4 * sn(1.6, 0.3))                                # the speaker lifts and beats one arm, then the other
        P['arm.L'] = (-4 + 4 * sn(0.7) - up * max(0, sn(0.4, 0.2)) - 0.35 * up, 0, 0.3 * up)
        P['arm.R'] = (-4 + 4 * sn(0.7, 2.0) - up * max(0, -sn(0.4, 0.2)) - 0.35 * up, 0, -0.3 * up)
        P['hand.L'] = (-0.5 * up + 5 * sn(1.1), 0, 0); P['hand.R'] = (-0.5 * up + 5 * sn(1.1, 1.5), 0, 0)
        tap = max(0.0, sn(1.3, 0.4)) ** 2                                       # listeners tap a foot
        P['leg.L'] = (-14 * tap * (0 if talking else 1), 0, 0); P['leg.R'] = (-10 * max(0.0, sn(0.8, 3.0)) ** 2 * g, 0, 0)
        fl = max(0.0, sn(0.33, 0.9)) ** 8                                       # an ear flick now and then
        P['ear.L'] = (0, 0, -14 * fl + 3 * sn(0.6)); P['ear.R'] = (0, 0, 10 * fl - 3 * sn(0.6, 1.0))
        if name in V2:
            for bn in ('arm.L', 'arm.R', 'hand.L', 'hand.R'):
                x, y, z = P[bn]; P[bn] = (x * 0.7, y, -z)
            P.pop('leg.L'); P.pop('leg.R')
            sway = 3.5 * sn(0.8, 0.6) * (0.4 if talking else 1.0)        # listeners rock gently from side to side where the others tap a foot
            holder.rotation_euler = (0, math.radians(sway), holder.rotation_euler.z)
        for bn, e in P.items():
            pb = rig.pose.bones.get(bn)
            if pb: pb.rotation_euler = tuple(math.radians(a) for a in e)
    S.frame_set(fr); S.render.filepath = path; bpy.ops.render.render(write_still=True)
    print('FRAME', fr, round(time.time() - T0, 1), flush=True)
print('FG DONE', f0, f1)
