# Set 7: SET_LogInside - inside the soft crumbling log, under the mushroom (S1 EP2, ride 1).
# A long wooden cave about 12 m (x -6..6) x 7.8 m (y) x 4.5 m high, built BIG round the normal 0.45 m markers.
# Floor: 10 slabs FLOOR_01-10 like a cracked biscuit; the stage (4 x 3 m) is on FLOOR_04-07.
# One control: CRUMBLE_CONTROL["value"] 0-1  (0 whole, 0.5 cracks glow and slabs sag, 1 the stage slabs drop away).
# White fungal threads (collection THREADS) all lead up to the mushroom stalk base in the ceiling.
# Usage: python3 -I set7_loginside.py OUTDIR [samples]      env TEST=1: half-size quick pictures, NORENDER=1: build and check only
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import adv_common as A, bpy, bmesh
from mathutils import Vector, noise
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
random.seed(7); R = math.radians; pi = math.pi
A.new_set('LogInside', 'loginside')
S = bpy.context.scene
bg = S.world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = A.rgb('sky'); bg.inputs['Strength'].default_value = 1.6   # only seen through the crack
sun = bpy.data.objects['SUN']; sun.data.energy = 9.0; sun.data.color = (1.0, 0.93, 0.78); sun.data.angle = R(2)
sun.rotation_euler = Vector((0.0, 1.0, -1.0)).to_track_quat('-Z', 'Y').to_euler()      # slants in through the crack beside the stalk
def sub(name):
    c = bpy.data.collections.new(name); A.COL.children.link(c); return c
C_THREADS, C_FLOOR, C_CRUMBS, C_LIGHT = sub('THREADS'), sub('FLOOR'), sub('CRUMBS'), sub('LIGHTS')
def move(ob, coll):
    for c in list(ob.users_collection): c.objects.unlink(ob)
    coll.objects.link(ob); return ob
HONEY, CARAMEL, BROWN, CHOC, SLAB, THREAD, CREAM = '#D9A45B', '#BF8748', '#8C5E36', '#5B3A22', '#DDB981', '#FBF8EE', '#F3E7C9'

# ================= MATERIALS (painted-looking, gentle detail, no grime) =================
def wood_mat(name, light, dark, stretch=(0.10, 2.2, 2.2), bump=0.25, patch=0.5):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']
    B.inputs['Roughness'].default_value = 0.75
    tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch; L(tc.outputs['Object'], mp.inputs['Vector'])
    n1 = N('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 2.4; n1.inputs['Detail'].default_value = 3.0; L(mp.outputs['Vector'], n1.inputs['Vector'])     # long fibres
    n2 = N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 0.22; n2.inputs['Detail'].default_value = 1.0; L(tc.outputs['Object'], n2.inputs['Vector'])   # big soft patches
    r1 = N('ShaderNodeMapRange'); r1.inputs['From Min'].default_value = 0.36; r1.inputs['From Max'].default_value = 0.64; L(n1.outputs['Fac'], r1.inputs['Value'])
    r2 = N('ShaderNodeMapRange'); r2.inputs['From Min'].default_value = 0.40; r2.inputs['From Max'].default_value = 0.62; r2.inputs['To Max'].default_value = patch; L(n2.outputs['Fac'], r2.inputs['Value'])
    a = N('ShaderNodeMix'); a.data_type = 'RGBA'; a.inputs['A'].default_value = A.rgb(dark); a.inputs['B'].default_value = A.rgb(light); L(r1.outputs['Result'], a.inputs['Factor'])
    b = N('ShaderNodeMix'); b.data_type = 'RGBA'; L(a.outputs['Result'], b.inputs['A']); b.inputs['B'].default_value = A.rgb(HONEY); L(r2.outputs['Result'], b.inputs['Factor'])   # lighter where it is softest
    sx = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sx.inputs[0]); ab = N('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; L(sx.outputs['X'], ab.inputs[0])      # the two end walls: plain soft wood, no speckle
    re = N('ShaderNodeMapRange'); re.inputs['From Min'].default_value = 5.0; re.inputs['From Max'].default_value = 6.3; L(ab.outputs[0], re.inputs['Value'])
    e = N('ShaderNodeMix'); e.data_type = 'RGBA'; L(b.outputs['Result'], e.inputs['A']); e.inputs['B'].default_value = A.rgb(light); L(re.outputs['Result'], e.inputs['Factor'])
    L(e.outputs['Result'], B.inputs['Base Color'])
    bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = 0.05; L(n1.outputs['Fac'], bp.inputs['Height']); L(bp.outputs['Normal'], B.inputs['Normal'])
    return m
M_WALL = wood_mat('Wood_SoftWall', CARAMEL, CHOC); M_SLAB = wood_mat('Wood_FloorSlab', '#E6C792', '#C99F64', stretch=(0.35, 2.0, 2.0), bump=0.12, patch=0.25)
def glow_mat(name, col, emit, strength, rough=0.5):
    m = bpy.data.materials.new(name); m.use_nodes = True; B = m.node_tree.nodes['Principled BSDF']
    B.inputs['Base Color'].default_value = A.rgb(col); B.inputs['Emission Color'].default_value = A.rgb(emit); B.inputs['Emission Strength'].default_value = strength; B.inputs['Roughness'].default_value = rough; return m
M_THREAD = glow_mat('Thread_White', THREAD, '#FFF6E0', 0.22)
def setmat(ob, m): ob.data.materials.clear(); ob.data.materials.append(m); return ob

# ================= THE CAVE (walls and ceiling of soft rotting wood) =================
AY, BZ, CZ = 3.9, 2.9, 1.6                     # half-width, half-height, centre height: floor at z = 0, ceiling at 4.5 m
def ends(x): return 1.0 if abs(x) <= 6 else math.sqrt(max(0.0, 1 - ((abs(x) - 6)/1.2)**2))
def lump(x, th):                                # soft lumps, mostly outward so nothing bulges into the room
    c, s = math.cos(th), math.sin(th)
    d = 0.24*noise.noise(Vector((x*0.18, c*1.6, s*1.6))) + 0.07*noise.noise(Vector((x*0.12 + 7, c*7, s*7)))
    return max(d, -0.08)
def wall(x, th, inset=0.0):
    e = ends(x); d = lump(x, th)
    return Vector((x, (AY*e + d*e - inset)*math.cos(th), CZ + (BZ*e + d*e - inset)*math.sin(th)))
def in_crack(p):                                # the daylight crack beside the stalk
    if not (2.9 < p.x < 5.1 and p.z > 3.0): return False
    return abs(p.y + 0.75 + 0.10*math.sin(p.x*3.0)) < 0.30*(1 - ((p.x - 4.0)/1.1)**2) + 0.04
NX, NT = 220, 168
verts = [wall(-7.2 + 14.4*i/NX, 2*pi*j/NT) for i in range(NX + 1) for j in range(NT)]; faces = []
for i in range(NX):
    for j in range(NT):
        q = (i*NT + j, (i + 1)*NT + j, (i + 1)*NT + (j + 1) % NT, i*NT + (j + 1) % NT); ps = [verts[k] for k in q]
        if all(p.z < -0.3 for p in ps) or in_crack(sum(ps, Vector())/4): continue
        faces.append(q)
me = bpy.data.meshes.new('cave_wood_walls'); me.from_pydata(verts, [], faces); me.update()
cave = bpy.data.objects.new('cave_wood_walls', me); A.COL.objects.link(cave); me.materials.append(M_WALL)
for p in me.polygons: p.use_smooth = True

# ---- curve helper: fibres, threads ----
def curve(name, pts, radius, color=None, mat=None, coll=None, taper=None):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = radius; cu.bevel_resolution = 2; cu.use_fill_caps = True; cu.resolution_u = 6
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1)
    for k, (bp, p) in enumerate(zip(sp.bezier_points, pts)):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
        if taper: bp.radius = taper(k/(len(pts) - 1))
    ob = bpy.data.objects.new(name, cu); (coll or A.COL).objects.link(ob)
    cu.materials.append(mat or A.toon())
    if color: ob.color = A.rgb(color)
    return ob
# long wood fibres along the cave, like pulled string cheese
TH_MIN = -0.50
n_fib = 0
for k in range(64):
    th = TH_MIN + (pi - 2*TH_MIN)*(k + random.uniform(-0.3, 0.3))/63
    x0 = random.uniform(-6.6, 2.0); x1 = min(6.6, x0 + random.uniform(4.0, 11.0)); n = max(8, int((x1 - x0)/0.55)); ph = random.uniform(0, 6)
    ins = random.uniform(-0.02, 0.05)
    pts = [wall(x0 + (x1 - x0)*t/n, th + 0.035*math.sin(ph + t*0.45), ins) for t in range(n + 1)]
    if min(p.z for p in pts) < 0.06: pts = [Vector((p.x, p.y, max(p.z, 0.06))) for p in pts]
    curve(f'wood_fibre_{k+1:02d}', pts, random.uniform(0.045, 0.11), random.choice((HONEY, CARAMEL, CARAMEL, BROWN, BROWN, CHOC)), taper=lambda u: 0.35 + 0.65*math.sin(pi*u)**0.5)
    n_fib += 1
# flaky, crumbly patches and small holes (rounded shapes only)
n_flake = n_hole = 0
def on_wall(x, th, r, color, name, flat=0.22, out=0.0):
    p = wall(x, th, out); o = A.ball(name, r, p, color, scale=(1.0, 1.0, flat))
    nrm = Vector((0, math.cos(th)*BZ, math.sin(th)*AY)).normalized(); o.rotation_euler = nrm.to_track_quat('Z', 'Y').to_euler(); return o
def free_spot(lowfront_ok=False):
    while True:
        x = random.uniform(-6.2, 6.2); th = random.uniform(-0.25, pi + 0.25); p = wall(x, th)
        if p.y < 0 and p.z < 1.6 and abs(x) < 3.2 and not lowfront_ok: continue      # keep the low front wall near CAM_MED plain
        if in_crack(p) or (p - Vector((4, 0.5, 4.4))).length < 1.3: continue
        return x, th
for k in range(22):
    x, th = free_spot(); on_wall(x, th, random.uniform(0.16, 0.34), random.choice((HONEY, '#E6BE7E', '#CFA060')), f'flaky_patch_{k+1:02d}', flat=0.16, out=0.02); n_flake += 1
    for j in range(2): on_wall(x + random.uniform(-0.3, 0.3), th + random.uniform(-0.08, 0.08), random.uniform(0.05, 0.10), '#E6BE7E', f'flaky_patch_{k+1:02d}_flake_{j+1}', flat=0.3, out=0.05)
for k in range(14):
    x, th = free_spot(); on_wall(x, th, random.uniform(0.09, 0.20), '#3A2416', f'small_hole_{k+1:02d}', flat=0.25, out=-0.02); n_hole += 1
# ledges with sawdust-like crumbs (on the back wall, behind the stage)
n_dust = 0
for k, (x, z) in enumerate(((-4.6, 1.15), (-2.3, 1.7), (0.6, 1.35), (2.6, 1.9), (5.0, 1.0))):
    th = math.asin((z - CZ)/BZ); p = wall(x, th, 0.12)
    A.ball(f'ledge_{k+1}', 0.42, p, CARAMEL, scale=(1.25, 0.85, 0.30))
    for j in range(5):
        A.ball(f'sawdust_crumb_{k+1}_{j+1}', random.uniform(0.025, 0.05), (p.x + random.uniform(-0.32, 0.32), p.y - random.uniform(0.0, 0.2), p.z + 0.13), '#EBCB93', scale=(1, 1, 0.7)); n_dust += 1

# ================= THE MUSHROOM STALK BASE, THE CRACK OF DAYLIGHT =================
SX, SY = 4.0, 0.5
stalk = A.cyl('mushroom_stalk_base', 0.75, 3.8, (SX, SY, 5.45), CREAM, bevel=0, verts=40)
A.parent(A.ball('mushroom_stalk_base_tip', 0.75, (SX, SY, 3.55), CREAM, scale=(1, 1, 0.55)), stalk)
for k in range(7):
    a = k*2*pi/7; A.parent(A.ball(f'stalk_collar_wood_{k+1}', 0.34, (SX + 0.95*math.cos(a), SY + 0.95*math.sin(a), wall(SX + 0.95*math.cos(a), pi/2 - (SY + 0.95*math.sin(a))/AY).z - 0.05), CARAMEL, scale=(1.2, 1.2, 0.5)), stalk)
cap = A.ball('mushroom_cap_far_above', 3.3, (SX, SY, 7.6), '#9B6B43', scale=(1, 1, 0.42)); A.parent(cap, stalk)
A.parent(A.ball('mushroom_cap_underside', 3.0, (SX, SY, 7.45), '#E9D7B4', scale=(1, 1, 0.12)), stalk)
TIP = Vector((SX, SY, 3.2))

# ================= FUNGAL THREADS (all lead up to the stalk base) =================
THREADS = bpy.data.objects.new('THREADS', None); C_THREADS.objects.link(THREADS)
n_thread = n_branch = n_rope = 0
def thread_path(x0, th0, air, n=26, end=None):
    end = end or TIP + Vector((random.uniform(-0.45, 0.45), random.uniform(-0.45, 0.45), random.uniform(0.0, 0.25)))
    thT = pi/2 - SY/AY; pts = []
    for k in range(n + 1):
        t = k/n; e = t*t*(3 - 2*t)
        p = wall(x0 + (SX - x0)*e, th0 + (thT - th0)*e, 0.06 + air*math.sin(pi*t)**2)
        pts.append(p.lerp(end, t**4))
    return pts
def thread(name, pts, r):
    o = curve(name, pts, r, mat=M_THREAD, coll=C_THREADS, taper=lambda u: 0.55 + 0.45*u); o.parent = THREADS; return o
starts = []
for k in range(30):
    while True:
        x0 = random.uniform(-6.3, 6.3); back = random.random() < 0.6
        th0 = random.uniform(-0.1, 1.25) if back else random.uniform(pi - 1.2, pi - 0.42)
        if abs(x0 - SX) > 1.0: break
    starts.append((x0, th0))
    pts = thread_path(x0, th0, random.choice((0.0, 0.0, 0.1, 0.25)))
    thread(f'thread_{k+1:02d}', pts, random.uniform(0.02, 0.04)); n_thread += 1
    if k % 2 == 0:                                                 # branches, like tree roots
        for j in range(random.choice((1, 2))):
            i0 = random.randint(4, 12); p0 = pts[i0]; x = p0.x; th = math.atan2((p0.z - CZ)/BZ, p0.y/AY); bp = [p0]
            dx, dth = random.choice((-1, 1))*random.uniform(0.25, 0.45), random.uniform(-0.07, 0.07)
            for q in range(1, 7):
                x += dx; th += dth + random.uniform(-0.02, 0.02)
                w = wall(max(-6.5, min(6.5, x)), th, 0.05)
                if w.z < 0.1 or (w.y < 0 and w.z < 2.4 and abs(w.x) < 3.2): break
                bp.append(w)
            if len(bp) > 2: thread(f'thread_{k+1:02d}_branch_{j+1}', bp, 0.02); n_branch += 1
for k, (x0, th0) in enumerate(((-6.2, pi/2 + 0.2), (-1.5, 0.15), (6.3, pi/2 - 0.5))):      # threads gathered into thick white ropes
    base = thread_path(x0, th0, 0.12, n=30, end=TIP + Vector((0.2*(k - 1), 0.0, 0.05)))
    thread(f'thread_rope_{k+1}', base, 0.06); n_rope += 1
    for j in range(2):
        tw = [p + Vector((0, 0.07*math.cos(i*0.9 + j*pi), 0.07*math.sin(i*0.9 + j*pi))) for i, p in enumerate(base)]
        thread(f'thread_rope_{k+1}_strand_{j+1}', tw, 0.025)
for k, (x0, z0) in enumerate(((-3.4, 3.3), (0.0, 3.6), (2.0, 3.4), (5.6, 3.0))):               # across the air, in gentle curves, high above head height
    th0 = pi - math.asin((z0 - CZ)/BZ)
    pts = thread_path(x0, th0, 0.9, n=22); thread(f'thread_air_{k+1}', pts, 0.03); n_thread += 1

# ================= THE FLOOR: 10 slabs like a cracked biscuit =================
FX0, FX1, FY0, FY1 = -5.0, 5.0, -1.0, 3.0
RECTS = [(-5.0, -2.0, -1.0, 0.3), (-5.0, -3.4, 0.3, 3.0), (-3.4, -2.0, 0.3, 3.0), (-2.0, 0.0, -1.0, 1.0), (-2.0, 0.0, 1.0, 3.0),
         (0.0, 2.0, -1.0, 1.0), (0.0, 2.0, 1.0, 3.0), (2.0, 3.4, 0.3, 3.0), (3.4, 5.0, 0.3, 3.0), (2.0, 5.0, -1.0, 0.3)]
CRACKS = [((-2, -1), (-2, 3)), ((0, -1), (0, 3)), ((2, -1), (2, 3)), ((-3.4, 0.3), (-3.4, 3)), ((3.4, 0.3), (3.4, 3)), ((-2, 1), (2, 1)), ((-5, 0.3), (-2, 0.3)), ((2, 0.3), (5, 0.3))]
def warp(x, y):                                 # the same wobble for every slab, so the pieces still fit; none at the outer edge
    f = min(1.0, min(x - FX0, FX1 - x, y - FY0, FY1 - y)/0.5)
    return Vector((x + 0.13*f*noise.noise(Vector((x*0.9, y*0.9, 3.1))), y + 0.13*f*noise.noise(Vector((x*0.9, y*0.9, 9.7))), 0))
def rim_box(name, x0, x1, y0, y1, z0=-0.3, z1=0.0, color=SLAB, mat=None):
    o = A.box(name, (x1 - x0, y1 - y0, z1 - z0), ((x0 + x1)/2, (y0 + y1)/2, (z0 + z1)/2), color, bevel=0)
    if mat: setmat(o, mat)
    return o
rim_box('floor_rim_front', -7.4, 7.4, -4.4, FY0, mat=M_SLAB); rim_box('floor_rim_back', -7.4, 7.4, FY1, 4.4, mat=M_SLAB)
rim_box('floor_rim_left', -7.4, FX0, FY0, FY1, mat=M_SLAB); rim_box('floor_rim_right', FX1, 7.4, FY0, FY1, mat=M_SLAB)
G = 0.012; slabs = []
for i, (x0, x1, y0, y1) in enumerate(RECTS):
    bm = bmesh.new(); nx, ny = max(2, int((x1 - x0)/0.2)), max(2, int((y1 - y0)/0.2)); grid = {}
    for a in range(nx + 1):
        for b in range(ny + 1):
            x = x0 + G + (x1 - x0 - 2*G)*a/nx; y = y0 + G + (y1 - y0 - 2*G)*b/ny; grid[a, b] = bm.verts.new(warp(x, y))
    for a in range(nx):
        for b in range(ny): bm.faces.new((grid[a, b], grid[a + 1, b], grid[a + 1, b + 1], grid[a, b + 1]))
    r = bmesh.ops.extrude_face_region(bm, geom=bm.faces[:]); bmesh.ops.translate(bm, vec=(0, 0, -0.26), verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)])
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(f'FLOOR_{i+1:02d}'); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(f'FLOOR_{i+1:02d}', me); C_FLOOR.objects.link(o); me.materials.append(M_SLAB)
    b = o.modifiers.new('Bevel', 'BEVEL'); b.width = 0.02; b.segments = 2; b.limit_method = 'ANGLE'; b.angle_limit = R(40)
    A.set_origin(o, ((x0 + x1)/2, (y0 + y1)/2, -0.13)); slabs.append(o)
STAGE_SLABS = (3, 4, 5, 6)                                           # FLOOR_04-07
CTL = bpy.data.objects.new('CRUMBLE_CONTROL', None); CTL.empty_display_type = 'SPHERE'; CTL.empty_display_size = 0.3; CTL.location = (0, -2.2, 2.6); A.COL.objects.link(CTL)
CTL['value'] = 0.0; CTL.id_properties_ui('value').update(min=0.0, max=1.0, soft_min=0.0, soft_max=1.0, description='0 floor whole, 0.5 cracks glow and slabs sag, 1 the slabs under the stage drop away')
def drive(idb, path, index, expr):
    fc = idb.driver_add(path, index) if index >= 0 else idb.driver_add(path); d = fc.driver; d.type = 'SCRIPTED'
    v = d.variables.new(); v.name = 'c'; v.type = 'SINGLE_PROP'; v.targets[0].id = CTL; v.targets[0].data_path = '["value"]'; d.expression = expr
S1, S2 = 'min(c*2,1)', 'max(c*2-1,0)'
for i, o in enumerate(slabs):
    stg = i in STAGE_SLABS; z0 = o.location.z
    sag = random.uniform(0.04, 0.07) if stg else random.uniform(0.01, 0.03); drop = random.uniform(1.9, 2.3) if stg else random.uniform(0.02, 0.06)
    drive(o, 'location', 2, f'{z0:.4f}-{sag:.4f}*{S1}-{drop:.4f}*{S2}*{S2}')
    for ax in (0, 1):
        t1 = R(random.uniform(-1.6, 1.6)); t2 = R(random.uniform(-38, 38)) if stg else R(random.uniform(-2.5, 2.5))
        drive(o, 'rotation_euler', ax, f'{t1:.4f}*{S1}+{t2:.4f}*{S2}')
# glow in the cracks (faint at 0.5), white threads poking through the cracks
def crack_pts(step=0.12):
    for (ax, ay), (bx, by) in CRACKS:
        n = int(max(abs(bx - ax), abs(by - ay))/step)
        yield [warp(ax + (bx - ax)*k/n, ay + (by - ay)*k/n) for k in range(n + 1)]
bm = bmesh.new()
for line in crack_pts():
    for p, q in zip(line, line[1:]):
        d = (q - p).normalized(); s = Vector((-d.y, d.x, 0))*0.035
        bm.faces.new([bm.verts.new(v + Vector((0, 0, -0.10))) for v in (p - s, q - s, q + s, p + s)])
me = bpy.data.meshes.new('CRACK_GLOW'); bm.to_mesh(me); bm.free()
glow = bpy.data.objects.new('CRACK_GLOW', me); C_FLOOR.objects.link(glow); glow.visible_shadow = False
gm = bpy.data.materials.new('Crack_Glow'); gm.use_nodes = True; nt = gm.node_tree; nt.nodes.clear()
go = nt.nodes.new('ShaderNodeOutputMaterial'); ge = nt.nodes.new('ShaderNodeEmission'); ge.name = 'Emission'; ge.inputs['Color'].default_value = A.rgb('#FFD58A'); nt.links.new(ge.outputs[0], go.inputs['Surface'])
me.materials.append(gm); drive(nt, 'nodes["Emission"].inputs[1].default_value', -1, f'7*{S1}*(1-{S2})')
for ax in range(3): drive(glow, 'scale', ax, f'1-{S2}')
def in_stage(p, m=0.0): return -2.0 - m < p.x < 2.0 + m and -0.5 - m < p.y < 2.5 + m
def low_zone(p): return in_stage(p, 0.3) or (0.1 < p.y < 1.9)        # the stage and the 1.5 m path: only flush floor detail here
n_poke = 0
lines = list(crack_pts(0.45))
for li, line in enumerate(lines):
    for k, p in enumerate(line[1:-1]):
        if random.random() < 0.55: continue
        h = random.uniform(0.015, 0.03) if low_zone(p) else random.uniform(0.07, 0.16); a = random.uniform(0, 2*pi)
        pts = [p + Vector((0, 0, -0.12)), p + Vector((0.02*math.cos(a), 0.02*math.sin(a), h*0.6)), p + Vector((0.09*math.cos(a), 0.09*math.sin(a), h))]
        t_ = thread(f'thread_in_crack_{n_poke+1:02d}', pts, 0.014); n_poke += 1
        if in_stage(p, 0.15):                                    # these fall with the slab they poke through
            sl_ = min((slabs[i] for i in STAGE_SLABS), key=lambda o: (o.location - p).length); bpy.context.view_layer.update(); A.parent(t_, sl_)
# 40 crumb pieces round the slab edges, that can fall
n_crumb = 0
edge_pts = [p for line in crack_pts(0.2) for p in line]
stage_edge = [p for p in edge_pts if in_stage(p, 0.6)]; other_edge = [p for p in edge_pts if not in_stage(p, 0.6)]
for k in range(40):
    p = random.choice(stage_edge if k < 26 else other_edge); r = random.uniform(0.03, 0.045) if low_zone(p) else random.uniform(0.04, 0.07)
    q = Vector((p.x + random.uniform(-0.05, 0.05), p.y + random.uniform(-0.05, 0.05), r*0.45 - 0.01))
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=r, location=q); o = bpy.context.object
    o.scale = (random.uniform(0.9, 1.5), random.uniform(0.9, 1.5), 0.55); o.rotation_euler.z = random.uniform(0, 6)
    A._finish(o, f'CRUMB_{k+1:02d}', random.choice(('#E6C792', '#D2A96C', '#C0935A')), 0, False, True); move(o, C_CRUMBS)
    fall = random.uniform(1.6, 2.6) if k < 26 else random.uniform(0.0, 0.05)
    drive(o, 'location', 2, f'{q.z:.4f}-0.02*{S1}-{fall:.4f}*{S2}'); drive(o, 'rotation_euler', 0, f'{random.uniform(-3, 3):.3f}*{S2}'); n_crumb += 1
# under the floor: darker soil and the top of a dead-leaf pile (links to Set 8)
SOIL = '#4E3828'
rim_box('under_soil_floor', -5.6, 5.6, -1.6, 3.6, -3.0, -2.7, SOIL); rim_box('under_soil_wall_front', -5.6, 5.6, -1.6, FY0 - 0.02, -2.7, -0.3, SOIL); rim_box('under_soil_wall_back', -5.6, 5.6, FY1 + 0.02, 3.6, -2.7, -0.3, SOIL)
rim_box('under_soil_wall_left', -5.6, FX0 - 0.02, FY0, FY1, -2.7, -0.3, SOIL); rim_box('under_soil_wall_right', FX1 + 0.02, 5.6, FY0, FY1, -2.7, -0.3, SOIL)
A.ball('under_soil_mound', 2.6, (0, 1.0, -2.75), '#5A4130', scale=(1.3, 0.7, 0.32))
for k in range(16):
    a = random.uniform(0, 2*pi); d = random.uniform(0, 1.9)
    lf = A.ball(f'under_dead_leaf_{k+1:02d}', random.uniform(0.45, 0.8), (d*math.cos(a)*1.3, 1.0 + d*math.sin(a)*0.7, -2.0 - 0.28*d + random.uniform(0, 0.1)), random.choice(('#C98A3C', '#B5682E', '#D9A441', '#8F5A2E')), scale=(1.0, 0.55, 0.07))
    lf.rotation_euler = (random.uniform(-0.3, 0.3), random.uniform(-0.3, 0.3), random.uniform(0, 6))

# ================= LITTLE LIFE (small, cute, off the stage) =================
def woodlouse(x, y):
    b = A.ball('woodlouse_curled', 0.16, (x, y, 0.16), '#8E97A6', hero=True)
    for k in range(6): A.parent(A.torus(f'woodlouse_band_{k+1}', 0.162*math.cos(R(-62 + k*25)), 0.012, (x, y + 0.16*math.sin(R(-62 + k*25)), 0.16), '#6C7585', rot=(R(90), 0, 0)), b)
    return b
woodlouse(5.5, 2.5)
def beetle(n, x, y, rz, col):
    b = A.ball(f'beetle_{n}_body', 0.07, (x, y, 0.065), col, scale=(1.0, 1.45, 0.75)); c, s = math.cos(R(rz)), math.sin(R(rz))
    A.parent(A.ball(f'beetle_{n}_head', 0.04, (x, y + 0.11, 0.055), '#3B2A22'), b)
    for k in range(6):
        sx = -1 if k % 2 else 1; yy = y - 0.06 + (k // 2)*0.06
        A.parent(A.tube(f'beetle_{n}_leg_{k+1}', (x + sx*0.05, yy, 0.05), (x + sx*0.12, yy + 0.01, 0.0), 0.008, '#3B2A22'), b)
    b.rotation_euler.z = R(rz); return b
beetle(1, -5.3, 2.7, 40, '#B5503C'); beetle(2, 4.4, -2.6, -120, '#4F7A54')

# ================= LIGHT: warm and dim, cosy, never black =================
def light(name, kind, loc, energy, color, target=None, size=1.0, spot=None, blend=0.6):
    l = bpy.data.lights.new(name, kind); l.energy = energy; l.color = color
    if kind == 'AREA': l.size = size
    if kind == 'SPOT': l.spot_size = R(spot); l.spot_blend = blend; l.shadow_soft_size = 0.05
    if kind == 'POINT': l.shadow_soft_size = size
    o = bpy.data.objects.new(name, l); o.location = loc; C_LIGHT.objects.link(o)
    if target: o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
AMBER = (1.0, 0.74, 0.46)
light('FILL_AMBER_TOP', 'AREA', (-0.5, 0.6, 3.7), 230, AMBER, (-0.5, 0.6, 0), size=7.0)
light('FILL_AMBER_FRONT', 'AREA', (-1.0, -2.6, 2.4), 60, (1.0, 0.80, 0.56), (0.5, 1.0, 0.4), size=3.0)
light('FILL_AMBER_LEFT', 'POINT', (-5.2, 0.8, 2.2), 45, AMBER, size=1.2); light('FILL_AMBER_RIGHT', 'POINT', (5.3, 0.4, 1.6), 40, AMBER, size=1.2)
light('UNDER_FLOOR_GLOW', 'POINT', (0, 1.0, -0.9), 320, (1.0, 0.78, 0.5), size=1.0)
bmat = bpy.data.materials.new('Daylight_Beam'); bmat.use_nodes = True; nt = bmat.node_tree; nt.nodes.clear()
bo = nt.nodes.new('ShaderNodeOutputMaterial'); bx = nt.nodes.new('ShaderNodeMixShader'); be = nt.nodes.new('ShaderNodeEmission'); bt = nt.nodes.new('ShaderNodeBsdfTransparent')
be.inputs['Color'].default_value = (1.0, 0.93, 0.72, 1); be.inputs['Strength'].default_value = 0.9
tcn = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -0.5; mr.inputs['From Max'].default_value = 0.5; mr.inputs['To Min'].default_value = 0.0; mr.inputs['To Max'].default_value = 0.16
nt.links.new(tcn.outputs['Object'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], mr.inputs['Value']); nt.links.new(mr.outputs['Result'], bx.inputs['Fac'])
nt.links.new(bt.outputs[0], bx.inputs[1]); nt.links.new(be.outputs[0], bx.inputs[2]); nt.links.new(bx.outputs[0], bo.inputs['Surface'])
BEAMS = (((-3.9, 2.3), 0.35), ((0.5, 3.1), 0.0), ((4.7, -1.5), -0.25))                 # where each beam lands (all off the stage)
for k, ((bx_, by_), lean) in enumerate(BEAMS):
    top = wall(bx_ + lean, pi/2 - (by_ - 0.9)/AY, 0.10); bot = Vector((bx_, by_, 0.02)); d = bot - top
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.5, radius2=0.07, depth=1.0, location=(top + bot)/2); o = bpy.context.object
    o.rotation_euler = (-d).to_track_quat('Z', 'Y').to_euler(); o.scale = (1, 1, d.length); o.name = o.data.name = f'BEAM_{k+1}'
    for c in list(o.users_collection): c.objects.unlink(o)
    C_LIGHT.objects.link(o); o.data.materials.append(bmat); o.visible_shadow = False; o.visible_diffuse = False; o.visible_glossy = False
    light(f'BEAM_{k+1}_light', 'SPOT', top - d.normalized()*0.0 + Vector((0, 0, -0.05)), 260, (1.0, 0.92, 0.74), bot, spot=17, blend=0.5)
    sl = on_wall(top.x, pi/2 - (by_ - 0.9)/AY, 0.13, '#FFFFFF', f'ceiling_crack_daylight_{k+1}', flat=0.2, out=0.03); sl.scale = (2.4, 0.5, 1.0)
    setmat(sl, glow_mat(f'Crack_Daylight_{k+1}', '#FFF4D6', '#FFF1CC', 5.0)); sl.visible_shadow = False

# ================= STAGE, MARKERS, CAMERAS =================
st = bpy.data.objects.new('STAGE', None); st.empty_display_type = 'CUBE'; st.empty_display_size = 0.5; st.location = (0, 1.0, 0); st.scale = (4, 3, 0.02); A.COL.objects.link(st)
MARK = []
for i, nm in enumerate(('BUDDY_PIP', 'BUDDY_MOMO', 'BUDDY_BASIL', 'GLITCH')):
    A.marker((-1.8 + i*1.2, 1.0, 0), nm, 0.6 if nm == 'GLITCH' else 0.45); MARK.append(nm)
CAMS = {'CAM_WIDE': ((-5.4, -2.2, 0.35), (2.6, 1.7, 1.75), 24), 'CAM_MED': ((0.0, -3.1, 0.35), (0.0, 1.0, 0.42), 35),
        'CAM_UP': ((1.2, 1.5, 0.35), (4.0, -0.3, 4.2), 24), 'CAM_FLOOR': ((-0.75, -1.55, 0.16), (0.1, 1.0, 0.0), 35)}
for n, (loc, tgt, lens) in CAMS.items():
    c = A.camera(n, loc, tgt, lens); c.data.clip_start = 0.03; c.data.clip_end = 200

# ================= CHECKS =================
def set_ctl(v):
    CTL['value'] = v; CTL.update_tag(); S.frame_set(S.frame_current); bpy.context.view_layer.update()
set_ctl(0.0)
dg = bpy.context.evaluated_depsgraph_get(); notes = []
def world_pts(o):
    e = o.evaluated_get(dg)
    try: m = e.to_mesh()
    except RuntimeError: return []
    pts = [e.matrix_world @ v.co for v in m.vertices]; e.to_mesh_clear(); return pts
SKIP = tuple(MARK) + ('STAGE', 'CRUMBLE_CONTROL', 'THREADS')
for o in A.COL.all_objects:
    if o.type not in ('MESH', 'CURVE') or o.name in SKIP or o.name.startswith(('FLOOR_', 'CRACK_GLOW', 'cave_wood_walls', 'floor_rim', 'BEAM_')): continue
    pts = world_pts(o)
    if any(in_stage(p) and 0.05 < p.z < 2.0 for p in pts): notes.append(f'{o.name} is inside the stage')
    if any(abs(p.x) < 5.6 and 0.25 < p.y < 1.75 and 0.05 < p.z < 1.8 for p in pts): notes.append(f'{o.name} is in the 1.5 m path')
for cn in ('CAM_WIDE', 'CAM_MED'):
    c = bpy.data.objects[cn].matrix_world.translation
    for mn in MARK:
        m = bpy.data.objects[mn]; h = m.dimensions.z; rad = m.dimensions.x/2
        for z in (0.03, h/2, h - 0.03):
            for side in (-0.7, 0, 0.7):
                tgt = Vector((m.location.x + side*rad*(1 if 0.1 < z < h - 0.1 else 0.4), m.location.y, z)); d = tgt - c
                hit, loc, nrm, idx, ob, mw = S.ray_cast(dg, c, d.normalized(), distance=d.length + 1)
                if not hit or ob.name != mn: notes.append(f'{cn}: {mn} blocked by {ob.name if hit else "nothing"}')
    # nothing taller than 0.3 m between the camera and the stage
    for k in range(60):
        tgt = Vector((-2.0 + 4.0*(k % 12)/11, -0.5 + 3.0*(k // 12)/4, 0.31)); d = tgt - c
        hit, loc, nrm, idx, ob, mw = S.ray_cast(dg, c, d.normalized(), distance=d.length - 0.02)
        if hit and ob.name not in MARK: notes.append(f'{cn}: {ob.name} stands over 0.3 m between the camera and the stage')
notes = sorted(set(notes)); ok = not notes
# CRUMBLE_CONTROL test: slab heights at 0, 0.5 and 1
test = []
for v in (0.0, 0.5, 1.0):
    set_ctl(v); dg2 = bpy.context.evaluated_depsgraph_get()
    zs = [slabs[i].evaluated_get(dg2).matrix_world.translation.z + 0.13 for i in range(10)]
    em = gm.node_tree.nodes['Emission'].inputs[1].default_value if False else gm.node_tree.evaluated_get(dg2).nodes['Emission'].inputs[1].default_value if hasattr(gm.node_tree, 'evaluated_get') else -1
    test.append((v, min(zs[i] for i in STAGE_SLABS), min(zs[i] for i in range(10) if i not in STAGE_SLABS), em))
set_ctl(0.0)
names = [o.name for o in A.COL.all_objects]
def cnt(prefix, suffix=''): return len([n for n in names if n.startswith(prefix) and n.endswith(suffix)])
lines_ = [('Cave of soft wood (walls and ceiling)', cnt('cave_wood_walls'), 1), ('Long wood fibres along the cave', n_fib, 40), ('Flaky, crumbly patches', n_flake, 12), ('Small holes', n_hole, 8),
          ('Fungal threads to the stalk (single)', n_thread, 25), ('Thread branches (like tree roots)', n_branch, 8), ('Thick white ropes', n_rope, 3), ('Threads poking through floor cracks', n_poke, 10), ('THREADS group', cnt('THREADS'), 1),
          ('Mushroom stalk base (cream, 1.5 m across)', cnt('mushroom_stalk_base', 'base'), 1), ('Crack of daylight beside the stalk', 1, 1), ('Mushroom cap far above (seen through the crack)', cnt('mushroom_cap_far_above'), 1),
          ('Woodlouse curled in a corner', cnt('woodlouse_curled', 'curled'), 1), ('Tiny beetles', cnt('beetle_', '_body'), 2), ('Sawdust crumbs on ledges', n_dust, 10), ('Ledges', cnt('ledge_'), 3),
          ('Floor slabs FLOOR_01-10', cnt('FLOOR_'), 10), ('Crack glow (CRACK_GLOW)', cnt('CRACK_GLOW'), 1), ('CRUMBLE_CONTROL', cnt('CRUMBLE_CONTROL'), 1), ('Crumb pieces (CRUMBS)', n_crumb, 40),
          ('Soil under the floor', cnt('under_soil_floor'), 1), ('Dead leaves under the floor', cnt('under_dead_leaf_'), 8), ('STAGE (4 x 3 m, on FLOOR_04-07)', cnt('STAGE'), 1), ('Stage markers', len(MARK), 4),
          ('Daylight beams from ceiling cracks', cnt('BEAM_', '_light'), 3), ('Warm amber fill lights', cnt('FILL_AMBER'), 1), ('Cameras (WIDE, MED, UP, FLOOR)', cnt('CAM_'), 4)]
os.makedirs(OUT, exist_ok=True)
with open(f'{OUT}/adv_set_loginside_checklist.md', 'w') as f:
    f.write('# SET_LogInside checklist\n\n| Item | Built | Asked |\n|---|---|---|\n')
    for nm, got, want in lines_: f.write(f'| {nm} | {got} | {want}{"" if got >= want else "  **MISSING**"} |\n')
    f.write('\nCRUMBLE_CONTROL test (height of the slab tops, m):\n\n| Value | Lowest stage slab | Lowest other slab | Crack glow strength |\n|---|---|---|---|\n')
    for v, a, b, em in test: f.write(f'| {v} | {a:.2f} | {b:.2f} | {em:.1f} |\n')
    f.write(f'\nNamed objects in the set: {len([o for o in A.COL.all_objects if o.type in ("MESH", "CURVE")])}\n\nstage clear: {"yes" if ok else "NO - " + "; ".join(notes[:40])}\n')
print(open(f'{OUT}/adv_set_loginside_checklist.md').read())

# ================= SAVE AND RENDER =================
for ob in [o for o in A.COL.all_objects if o.get('hero')]: A.outline(ob)
S.camera = bpy.data.objects['CAM_WIDE']
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/adv_set_loginside.blend', compress=True)
if os.environ.get('NORENDER'): sys.exit(0)
S.cycles.samples = SAMPLES
if os.environ.get('TEST'): S.render.resolution_percentage = 50
only = os.environ.get('ONLY')
for cam, v, tag in (('CAM_WIDE', 0.0, ''), ('CAM_MED', 0.0, ''), ('CAM_UP', 0.0, ''), ('CAM_FLOOR', 0.5, '_CRUMBLE_05'), ('CAM_WIDE', 1.0, '_CRUMBLE_1')):
    if only and cam + tag not in only.split(','): continue
    set_ctl(v); S.camera = bpy.data.objects[cam]; S.render.filepath = f'{OUT}/adv_set_loginside_{cam}{tag}.png'; bpy.ops.render.render(write_still=True)
set_ctl(0.0); print('SET DONE loginside')
