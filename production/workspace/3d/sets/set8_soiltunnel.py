# Set 8: SET_SoilTunnel - the soil under the log, and the giant earthworm (S1 EP2, ride 1, second half).
# An underground cross-section about 14 m long x 8 m deep x 6 m high, built BIG round the normal 0.45 m markers.
# From front to back: open foreground (cameras), THE PATH (packed-soil ledge, 3 m wide, y -1.5..1.5, top at z = 0),
# a low wall (0.26 m), then THE WORM TUNNEL (1.6 m across) with its front side open, then the soil wall and ceiling.
# The hole in the log is over the leaf pile at the left end. STAGE 4 x 3 m on the path, next to the leaf pile.
# Controls: WORM_CONTROL["value"] 0-1 slides WORM along WORM_PATH (0 off-screen left, 1 off-screen right);
#           WORM_SQUASH["value"] 0-1 = how strong the bulge-and-stretch is; LEAF_MUNCH_CONTROL["stage"] 0 whole, 1 half eaten, 2 mostly gone.
# Usage: python3 -I set8_soiltunnel.py OUTDIR [samples]      env TEST=1 half-size, NORENDER=1 build and check only, ONLY=CAM_A,CAM_B
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import adv_common as A, bpy, bmesh
from mathutils import Vector, noise
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
random.seed(8); R = math.radians; pi = math.pi
A.new_set('SoilTunnel', 'soiltunnel')
S = bpy.context.scene
bg = S.world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = A.rgb('#6B4A33'); bg.inputs['Strength'].default_value = 0.5     # warm, never black
bpy.data.objects.remove(bpy.data.objects['SUN'])
def sub(name):
    c = bpy.data.collections.new(name); A.COL.children.link(c); return c
C_LEAF, C_WORM, C_MUNCH, C_LIGHT = sub('LEAF_PILE'), sub('WORM_RIG'), sub('LEAF_MUNCH'), sub('LIGHTS')
def move(ob, coll):
    for c in list(ob.users_collection): c.objects.unlink(ob)
    coll.objects.link(ob); return ob
def setmat(ob, m): ob.data.materials.clear(); ob.data.materials.append(m); return ob

# ================= MATERIALS (painted-looking, gentle detail, no grime) =================
def soft_mat(name='Soft_Toon', rough=0.6, amount=0.10, scale=3.0):
    """Object colour with a gentle painted wobble."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']; B.inputs['Roughness'].default_value = rough
    oi = N('ShaderNodeObjectInfo'); tc = N('ShaderNodeTexCoord'); n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 2.0; L(tc.outputs['Object'], n.inputs['Vector'])
    r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = 0.3; r.inputs['From Max'].default_value = 0.7; r.inputs['To Min'].default_value = 1 - amount; r.inputs['To Max'].default_value = 1 + amount; L(n.outputs['Fac'], r.inputs['Value'])
    h = N('ShaderNodeHueSaturation'); L(oi.outputs['Color'], h.inputs['Color']); L(r.outputs['Result'], h.inputs['Value']); L(h.outputs['Color'], B.inputs['Base Color']); return m
M_SOFT = soft_mat(); M_SHINY = soft_mat('Soft_Shiny', rough=0.3, amount=0.06)
def soil_mat():
    """Crumbly earth in layers: dark brown on top, lighter below."""
    m = bpy.data.materials.new('Soil_Layers'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']; B.inputs['Roughness'].default_value = 0.8
    tc = N('ShaderNodeTexCoord'); sx = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sx.inputs[0])
    n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 0.5; n.inputs['Detail'].default_value = 2.0; L(tc.outputs['Object'], n.inputs['Vector'])
    ad = N('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = 1.6; L(n.outputs['Fac'], ad.inputs[0]); L(sx.outputs['Z'], ad.inputs[2])      # wobbly layer lines
    ramp = N('ShaderNodeValToRGB'); mr = N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.6; mr.inputs['From Max'].default_value = 5.6; L(ad.outputs[0], mr.inputs['Value']); L(mr.outputs['Result'], ramp.inputs['Fac'])
    cr = ramp.color_ramp; cr.elements[0].position = 0.0; cr.elements[0].color = A.rgb('#C09566'); cr.elements[1].position = 1.0; cr.elements[1].color = A.rgb('#553925')
    for pos, col in ((0.30, '#B58C5F'), (0.36, '#93693F'), (0.60, '#8A6240'), (0.66, '#664530')): e = cr.elements.new(pos); e.color = A.rgb(col)
    n2 = N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 5.0; n2.inputs['Detail'].default_value = 3.0; L(tc.outputs['Object'], n2.inputs['Vector'])
    r2 = N('ShaderNodeMapRange'); r2.inputs['From Min'].default_value = 0.3; r2.inputs['From Max'].default_value = 0.7; r2.inputs['To Min'].default_value = 0.88; r2.inputs['To Max'].default_value = 1.12; L(n2.outputs['Fac'], r2.inputs['Value'])
    h = N('ShaderNodeHueSaturation'); L(ramp.outputs['Color'], h.inputs['Color']); L(r2.outputs['Result'], h.inputs['Value']); L(h.outputs['Color'], B.inputs['Base Color'])
    bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.35; bp.inputs['Distance'].default_value = 0.06; L(n2.outputs['Fac'], bp.inputs['Height']); L(bp.outputs['Normal'], B.inputs['Normal']); return m
M_SOIL = soil_mat()
def glow_mat(name, col, strength):
    m = bpy.data.materials.new(name); m.use_nodes = True; B = m.node_tree.nodes['Principled BSDF']
    B.inputs['Base Color'].default_value = A.rgb(col); B.inputs['Emission Color'].default_value = A.rgb(col); B.inputs['Emission Strength'].default_value = strength; return m
M_THREAD = glow_mat('Thread_White', '#FBF8EE', 0.25)
def curve(name, pts, radius, color=None, mat=None, coll=None, taper=None):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = radius; cu.bevel_resolution = 2; cu.use_fill_caps = True; cu.resolution_u = 6
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1)
    for k, (bp, p) in enumerate(zip(sp.bezier_points, pts)):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
        if taper: bp.radius = taper(k/(len(pts) - 1))
    ob = bpy.data.objects.new(name, cu); (coll or A.COL).objects.link(ob); cu.materials.append(mat or M_SOFT)
    if color: ob.color = A.rgb(color)
    return ob

# ================= THE GROUND: foreground, THE PATH, the low wall =================
XL = 11.0; TY, TZ, TR = 2.5, 0.8, 0.8                               # tunnel centre line (y, z) and radius: 1.6 m across
HOLE = Vector((-4.7, 0.2, 0))
def slab(name, x0, x1, y0, y1, z0, z1, color, bevel=0.0, mat=None):
    o = A.box(name, (x1 - x0, y1 - y0, z1 - z0), ((x0 + x1)/2, (y0 + y1)/2, (z0 + z1)/2), color, bevel=bevel); setmat(o, mat or M_SOFT); return o
slab('foreground_soil_floor', -XL, XL, -10.0, -1.5, -0.9, -0.45, '#8A6546')
slab('path_packed_soil', -XL, XL, -1.5, 1.52, -0.9, 0.0, '#B08A62', bevel=0.06)
lw = slab('low_wall_path_to_tunnel', -XL, XL, 1.5, 1.93, -0.9, 0.26, '#9A7450', bevel=0.10)
for k in range(26):                                                    # soft lumps along the low wall (all under 0.3 m)
    x = -XL + 0.5 + k*0.85 + random.uniform(-0.2, 0.2)
    A.ball(f'low_wall_lump_{k+1:02d}', random.uniform(0.14, 0.2), (x, 1.70, 0.12), '#9A7450', scale=(1.9, 0.9, 0.75)).data.materials[0] = M_SOFT
for k in range(18):                                                    # low pebbles in the foreground and in the face of the ledge (all well under 0.3 m above the path)
    face = k % 3 == 0; x = random.uniform(-8, 8); r = random.uniform(0.07, 0.2)
    o = A.ball(f'foreground_pebble_{k+1:02d}', r, (x, -1.52, random.uniform(-0.36, -0.12)) if face else (x, random.uniform(-4.2, -1.9), -0.45 + r*0.35), random.choice(('#B9B2A6', '#A89C8C', '#C7B9A0')), scale=(1.2, 0.9, 0.65)); o.data.materials[0] = M_SOFT
slab('soil_under_tunnel', -XL, XL, 1.9, 4.6, -0.9, 0.12, '#6E4E36'); slab('soil_behind_tunnel', -XL, XL, 3.25, 4.6, 0.0, 2.2, '#6E4E36')

# ================= THE WORM TUNNEL (front side open, smooth and slightly shiny) =================
verts, faces = [], []; NXT, NPH = 150, 40; PH0, PH1 = R(223 - 360), R(126)
for i in range(NXT + 1):
    x = -XL + 2*XL*i/NXT
    for j in range(NPH + 1):
        ph = PH0 + (PH1 - PH0)*j/NPH; r = TR + 0.025*noise.noise(Vector((x*0.5, math.cos(ph), math.sin(ph))))
        verts.append(Vector((x, TY + r*math.cos(ph), TZ + r*math.sin(ph))))
for i in range(NXT):
    for j in range(NPH): faces.append((i*(NPH + 1) + j, (i + 1)*(NPH + 1) + j, (i + 1)*(NPH + 1) + j + 1, i*(NPH + 1) + j + 1))
me = bpy.data.meshes.new('worm_tunnel_wall'); me.from_pydata(verts, [], faces); me.update()
tun = bpy.data.objects.new('worm_tunnel_wall', me); A.COL.objects.link(tun); me.materials.append(M_SHINY); tun.color = A.rgb('#7C583C')
for p in me.polygons: p.use_smooth = True

# ================= SOIL WALL ABOVE THE TUNNEL AND THE CEILING =================
prof = [(2.03, 1.45), (2.0, 1.75), (1.9, 2.3), (1.75, 2.9), (1.5, 3.5), (1.1, 4.0), (0.4, 4.4), (-0.8, 4.6), (-2.5, 4.7), (-5, 4.8), (-10, 4.9)]
def profile(n=70):
    seg = [(Vector(a) - Vector(b)).length for a, b in zip(prof, prof[1:])]; tot = sum(seg); out = []
    for k in range(n + 1):
        d = tot*k/n; i = 0
        while i < len(seg) - 1 and d > seg[i]: d -= seg[i]; i += 1
        out.append(Vector(prof[i]).lerp(Vector(prof[i + 1]), min(1.0, d/seg[i])))
    for _ in range(6): out = [out[0]] + [(out[k - 1] + out[k]*2 + out[k + 1])/4 for k in range(1, n)] + [out[-1]]
    return out
PR = profile(); NXW = 150
def sheet(i, k):
    x = -XL + 2*XL*i/NXW; p = PR[k]; t = PR[min(k + 1, len(PR) - 1)] - PR[max(k - 1, 0)]; nrm = Vector((0, -t.y, t.x)).normalized() if False else Vector((t.y, -t.x)).normalized()
    d = (0.22*noise.noise(Vector((x*0.35, k*0.08, 1.7))) + 0.07*noise.noise(Vector((x*1.3, k*0.3, 5.1))))*min(1.0, k/6)
    return Vector((x, p.x + nrm.x*d, p.y + nrm.y*d))
def hole_r(a): return 1.25 + 0.28*noise.noise(Vector((math.cos(a)*1.5, math.sin(a)*1.5, 0.3)))
def in_hole(p):
    d = Vector((p.x - HOLE.x, p.y - HOLE.y)); return p.z > 3.5 and d.length < hole_r(math.atan2(d.y, d.x))
verts = [sheet(i, k) for i in range(NXW + 1) for k in range(len(PR))]; faces = []; NK = len(PR)
for i in range(NXW):
    for k in range(NK - 1):
        q = (i*NK + k, (i + 1)*NK + k, (i + 1)*NK + k + 1, i*NK + k + 1)
        if not in_hole(sum((verts[v] for v in q), Vector())/4): faces.append(q)
me = bpy.data.meshes.new('soil_wall_and_ceiling'); me.from_pydata(verts, [], faces); me.update()
soil = bpy.data.objects.new('soil_wall_and_ceiling', me); A.COL.objects.link(soil); me.materials.append(M_SOIL)
for p in me.polygons: p.use_smooth = True
def on_sheet(x, k, out=0.0):
    i = int(round((x + XL)/(2*XL)*NXW)); return verts[i*NK + k] + Vector((0, 0, 0))
def over_stage(p, m=0.0): return -2.9 - m < p.x < 1.1 + m and -1.5 - m < p.y < 1.5 + m
# rounded pebbles and small stones in the walls
n_peb = n_stone = 0
for k in range(34):
    while True:
        x = random.uniform(-9.5, 9.5); kk = random.randint(4, NK - 12); p = on_sheet(x, kk)
        if not in_hole(p) and (p - Vector((HOLE.x, HOLE.y, p.z))).length > 2.0: break
    big = k < 16; r = random.uniform(0.18, 0.45) if big else random.uniform(0.06, 0.13)
    o = A.ball(f'{"pebble" if big else "small_stone"}_{k+1:02d}', r, p, random.choice(('#B9B2A6', '#A89C8C', '#C7B9A0', '#9C938A')), scale=(random.uniform(0.9, 1.3), random.uniform(0.8, 1.1), random.uniform(0.55, 0.8)))
    o.data.materials[0] = M_SOFT; o.rotation_euler = (random.uniform(-0.4, 0.4), random.uniform(-0.4, 0.4), random.uniform(0, 3))
    n_peb += big; n_stone += (not big)
# pale roots hanging from the ceiling and poking through the walls, with fine root hairs
n_root = n_hair = 0
for k in range(9):
    while True:
        x = random.uniform(-9.0, 9.0); kk = random.randint(8, NK - 14); p = on_sheet(x, kk)
        if not in_hole(p) and (p - Vector((HOLE.x, HOLE.y, p.z))).length > 2.2: break
    low = 2.75 if over_stage(p, 1.2) or p.y < 1.0 else 1.9; ln = min(random.uniform(0.9, 2.2), p.z - low); ph = random.uniform(0, 6)
    pts = [p + Vector((0.12*math.sin(ph + t*1.3), 0.10*math.cos(ph + t*1.7), 0.12 - ln*t/7)) for t in range(8)]
    curve(f'root_{k+1}', pts, 0.07, '#EADFC6', taper=lambda u: 1.0 - 0.75*u); n_root += 1
    for j in range(6):
        b = pts[1 + j % 6]; a = random.uniform(0, 2*pi); d = Vector((math.cos(a), math.sin(a), -0.3))*random.uniform(0.18, 0.32)
        curve(f'root_{k+1}_hair_{j+1}', [b, b + d*0.5 + Vector((0, 0, -0.02)), b + d], 0.012, '#F3EBD8'); n_hair += 1
# a bean seed sprouting, with a white root going down
bp_ = on_sheet(4.3, 22); bean = A.ball('bean_seed', 0.28, bp_ + Vector((0, -0.12, 0)), '#E9D6B0', scale=(1.35, 0.8, 0.85), hero=True); bean.data.materials[0] = M_SOFT
A.parent(A.ball('bean_seed_scar', 0.07, bp_ + Vector((0.0, -0.33, -0.02)), '#8C6A48', scale=(1.6, 0.5, 0.6)), bean)
curve('bean_seed_white_root', [bp_ + Vector((0.1, -0.25, -0.15 - 0.22*t + 0.0)) + Vector((0.06*math.sin(t*1.4), 0, 0)) for t in range(6)], 0.045, '#FBF8EE', taper=lambda u: 1 - 0.7*u)
curve('bean_seed_green_shoot', [bp_ + Vector((-0.2, -0.25, 0.1)), bp_ + Vector((-0.32, -0.3, 0.32)), bp_ + Vector((-0.25, -0.34, 0.5))], 0.04, '#9CCB6B')

# ================= THE HOLE ABOVE: broken underside of the log, daylight =================
def wood_mat():
    m = bpy.data.materials.new('Wood_LogUnderside'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']; B.inputs['Roughness'].default_value = 0.75
    tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (0.35, 2.4, 2.4); L(tc.outputs['Object'], mp.inputs['Vector'])
    n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 2.4; n.inputs['Detail'].default_value = 3.0; L(mp.outputs['Vector'], n.inputs['Vector'])
    r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = 0.36; r.inputs['From Max'].default_value = 0.64; L(n.outputs['Fac'], r.inputs['Value'])
    a = N('ShaderNodeMix'); a.data_type = 'RGBA'; a.inputs['A'].default_value = A.rgb('#8C5E36'); a.inputs['B'].default_value = A.rgb('#D9A45B'); L(r.outputs['Result'], a.inputs['Factor']); L(a.outputs['Result'], B.inputs['Base Color']); return m
M_WOOD = wood_mat(); n_slab = 0
for k in range(8):
    a = k*2*pi/8 + 0.2; d = hole_r(a) + 0.75
    o = A.box(f'log_underside_slab_{k+1}', (random.uniform(1.7, 2.3), random.uniform(1.3, 1.7), 0.32), (HOLE.x + d*math.cos(a), HOLE.y + d*math.sin(a), 5.05 + random.uniform(-0.08, 0.1)), '#C99F64', bevel=0.06,
              rot=(random.uniform(-0.12, 0.12), random.uniform(-0.12, 0.12), a + random.uniform(-0.3, 0.3))); setmat(o, M_WOOD); n_slab += 1
n_logthread = 0
for k in range(8):                                                     # white threads coming down from the log
    a = k*2*pi/8 + 0.5; d = hole_r(a) - 0.05; p = Vector((HOLE.x + d*math.cos(a), HOLE.y + d*math.sin(a), 5.0)); ln = random.uniform(0.6, 1.5)
    curve(f'log_thread_{k+1}', [p + Vector((0.08*math.sin(t*1.9 + k), 0.08*math.cos(t*1.3 + k), -ln*t/5)) for t in range(6)], 0.022, mat=M_THREAD); n_logthread += 1
for k in range(30):                                                    # soft soil lumps round the ragged edge of the hole
    a = k*2*pi/30 + random.uniform(-0.05, 0.05); d = hole_r(a) + random.uniform(0.0, 0.12)
    o = A.ball(f'hole_edge_lump_{k+1:02d}', random.uniform(0.2, 0.34), (HOLE.x + d*math.cos(a), HOLE.y + d*math.sin(a), 4.68 + random.uniform(-0.05, 0.08)), random.choice(('#5C3F2B', '#664530', '#553925')), scale=(1.2, 1.2, 0.8)); o.data.materials[0] = M_SOFT
sky = A.cyl('hole_daylight', 2.6, 0.05, (HOLE.x, HOLE.y, 6.3), '#FFF4D6', bevel=0, verts=48); setmat(sky, glow_mat('Hole_Daylight', '#FFF1CF', 7.0)); sky.visible_shadow = False

# ================= THE LEAF PILE: 30 dead leaves, each its own object =================
def leaf_mesh(name, L_, curl, cup, broken=0.0, bite=None, seed=0, nu=18, nv=8):
    bm = bmesh.new(); g = {}
    for a in range(nu + 1):
        for b in range(nv + 1):
            u = -1 + 2*a/nu; v = -1 + 2*b/nv; w = max(0.0, 1 - u*u)**0.7*0.36*(1 + 0.3*u)
            z = curl*u*u*0.28 + cup*v*v*w*0.9 + 0.035*noise.noise(Vector((u*2.6, v*2.6, seed*1.7)))
            g[a, b] = bm.verts.new((L_*0.5*u, L_*w*v, L_*z))
    for a in range(nu):
        for b in range(nv):
            u = -1 + 2*(a + 0.5)/nu; v = -1 + 2*(b + 0.5)/nv
            if broken and noise.noise(Vector((u*2.2, v*2.2, seed + 9.0))) > 0.55 - broken: continue
            if bite and any(((u - bu)**2 + ((v - bv)*0.45)**2) < br*br for bu, bv, br in bite): continue
            bm.faces.new((g[a, b], g[a + 1, b], g[a + 1, b + 1], g[a, b + 1]))
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    return me
def leaf(name, loc, L_, col, rot, coll, **kw):
    o = bpy.data.objects.new(name, leaf_mesh(name, L_, **kw)); coll.objects.link(o); o.data.materials.append(M_SOFT); o.color = A.rgb(col); o.location = loc; o.rotation_euler = rot
    sd = o.modifiers.new('Solidify', 'SOLIDIFY'); sd.thickness = 0.03; sd.offset = 0
    A.curve_ = None; return o
LEAFCOL = ('#B5682E', '#C98A3C', '#D9A441', '#8F5A2E', '#E0B552', '#A9612B', '#C97A33')
n_leaf = n_broken = 0
for k in range(30):
    a = random.uniform(0, 2*pi); d = random.uniform(0, 1.0)**0.7; L_ = random.uniform(1.0, 2.0)
    x = -5.0 + 1.25*d*math.cos(a); y = 0.05 + 0.85*d*math.sin(a); z = 0.12 + 1.0*(1 - d)*random.uniform(0.5, 1.0) + 0.03*k/30
    x = min(x, -3.05 - L_*0.5*abs(math.cos(a)) if False else x)
    br = 0.35 if k % 7 == 3 else 0.0
    o = leaf(f'dead_leaf_{k+1:02d}', (x, y, z), L_, random.choice(LEAFCOL), (random.uniform(-0.35, 0.35), random.uniform(-0.3, 0.3), random.uniform(0, 2*pi)), C_LEAF,
             curl=random.uniform(0.3, 1.1)*random.choice((1, 1, -0.4)), cup=random.uniform(0.2, 0.9), broken=br, seed=k)
    n_leaf += 1; n_broken += (br > 0)
bpy.context.view_layer.update()
for o in C_LEAF.objects:                                               # nothing from the pile reaches into the stage or behind the low wall
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]; mx = max(p.x for p in bb); my0, my1 = min(p.y for p in bb), max(p.y for p in bb); mz = min(p.z for p in bb)
    if mx > -3.0: o.location.x -= mx + 3.0
    if my1 > 1.4: o.location.y -= my1 - 1.4
    if my0 < -1.45: o.location.y += -1.45 - my0
    if mz < 0.02: o.location.z += 0.02 - mz

# ================= THE EARTHWORM =================
WL, WR, SEG = 12.0, 0.65, 0.2
def worm_r(d):                                                          # d = distance from the front tip, along the body
    r = WR
    if d < 1.5:                                                         # soft rounded, gently curious snout: a small round tip, then the body swells
        nub = 0.30*math.sqrt(max(0.0, 1 - (1 - min(d, 0.42)/0.42)**2)); t = max(0.0, min(1.0, (d - 0.22)/1.28)); t = t*t*(3 - 2*t)
        r = max(nub, WR*t**0.55)
    if d > WL - 3.0: t = (d - (WL - 3.0))/3.0; r *= (1 - 0.55*t)*math.sqrt(max(0.0, 1 - max(0.0, (t - 0.85)/0.15)**2))
    clit = 3.6 < d < 4.7
    if clit: r *= 1.07 - 0.03*math.cos((d - 3.6)/1.1*2*pi)
    elif d > 1.3: r *= 1 - 0.065*max(0.0, math.cos(2*pi*d/SEG))**4                                  # ring grooves between the segments
    return max(r, 0.0), clit
NRING, NAROUND = int(WL/SEG)*8, 24; wv, wf, wmat = [], [], []
for i in range(NRING + 1):
    d = WL*i/NRING; r, _ = worm_r(d)
    for j in range(NAROUND):
        a = 2*pi*j/NAROUND; wv.append(Vector((-d, r*math.cos(a), r*math.sin(a))))
for i in range(NRING):
    _, clit = worm_r(WL*(i + 0.5)/NRING)
    for j in range(NAROUND):
        wf.append((i*NAROUND + j, i*NAROUND + (j + 1) % NAROUND, (i + 1)*NAROUND + (j + 1) % NAROUND, (i + 1)*NAROUND + j)); wmat.append(1 if clit else 0)
me = bpy.data.meshes.new('WORM'); me.from_pydata(wv, [], wf); me.update()
WORM = bpy.data.objects.new('WORM', me); C_WORM.objects.link(WORM)
def worm_mat(name, col):
    m = bpy.data.materials.new(name); m.use_nodes = True; B = m.node_tree.nodes['Principled BSDF']; B.inputs['Base Color'].default_value = A.rgb(col); B.inputs['Roughness'].default_value = 0.42
    B.inputs['Subsurface Weight'].default_value = 0.15; B.inputs['Subsurface Radius'].default_value = (0.25, 0.1, 0.08); return m
me.materials.append(worm_mat('Worm_Body', '#D8958A')); me.materials.append(worm_mat('Worm_Band', '#EDB9A8'))
for p, mi in zip(me.polygons, wmat): p.material_index = mi; p.use_smooth = True
# WORM_SQUASH: two bulge-and-stretch shapes a quarter wave apart, blended as the worm moves
WORM.shape_key_add(name='Basis')
for nm, ph in (('SQUASH_A', 0.0), ('SQUASH_B', pi/2)):
    sk = WORM.shape_key_add(name=nm)
    for v, kd in zip(me.vertices, sk.data):
        d = -v.co.x; w = math.sin(2*pi*d/4.0 + ph); f = min(1.0, d/1.5)*min(1.0, (WL - d)/1.5)
        kd.co = Vector((v.co.x + 0.10*math.cos(2*pi*d/4.0 + ph)*f, v.co.y*(1 + 0.10*w*f), v.co.z*(1 + 0.10*w*f)))
PATH0 = Vector((-24.0, TY, TZ))
cu = bpy.data.curves.new('WORM_PATH', 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('BEZIER'); sp.bezier_points.add(24)
for k, b in enumerate(sp.bezier_points): b.co = (k*2.0, 0.035*math.sin(k*1.1), 0.02*math.sin(k*0.7)); b.handle_left_type = b.handle_right_type = 'AUTO'
WPATH = bpy.data.objects.new('WORM_PATH', cu); C_WORM.objects.link(WPATH); WPATH.location = PATH0
WORM.location = PATH0; md = WORM.modifiers.new('Curve', 'CURVE'); md.object = WPATH; md.deform_axis = 'POS_X'
def control(name, prop, loc, default, lo, hi, desc):
    e = bpy.data.objects.new(name, None); e.empty_display_type = 'SPHERE'; e.empty_display_size = 0.3; e.location = loc; A.COL.objects.link(e)
    e[prop] = default; e.id_properties_ui(prop).update(min=lo, max=hi, soft_min=lo, soft_max=hi, description=desc); return e
WCTL = control('WORM_CONTROL', 'value', (0, 3.0, 2.6), 0.0, 0.0, 1.0, '0 off-screen left, 0.5 passing behind the riders, 1 off-screen right')
WSQ = control('WORM_SQUASH', 'value', (1, 3.0, 2.6), 1.0, 0.0, 1.0, 'strength of the gentle bulge-and-stretch along the body')
MCTL = control('LEAF_MUNCH_CONTROL', 'stage', (2, 3.0, 2.6), 0, 0, 2, '0 whole leaf, 1 half eaten, 2 mostly gone')
def drive(idb, path, index, expr, vars_):
    fc = idb.driver_add(path, index) if index >= 0 else idb.driver_add(path); d = fc.driver; d.type = 'SCRIPTED'
    for nm, (ob, prop) in vars_.items():
        v = d.variables.new(); v.name = nm; v.type = 'SINGLE_PROP'; v.targets[0].id = ob; v.targets[0].data_path = f'["{prop}"]'
    d.expression = expr
HEAD0, TRAVEL = 15.0, 30.0                                             # head at x = -9 when 0, tail at x = +9 when 1
drive(WORM, 'location', 0, f'{PATH0.x}+{HEAD0}+{TRAVEL}*c', {'c': (WCTL, 'value')})
drive(WORM.data.shape_keys, 'key_blocks["SQUASH_A"].value', -1, 's*(0.5+0.5*sin(c*47))', {'c': (WCTL, 'value'), 's': (WSQ, 'value')})
drive(WORM.data.shape_keys, 'key_blocks["SQUASH_B"].value', -1, 's*(0.5+0.5*cos(c*47))', {'c': (WCTL, 'value'), 's': (WSQ, 'value')})
def head_at(x): return (x - PATH0.x - HEAD0)/TRAVEL                    # control value that puts the snout tip at world x

# ================= THE MUNCH LEAF (3 versions) and its crumbs =================
MX = 3.3
BITES = (None, [(0.55, -1.0, 0.42), (0.2, -1.1, 0.3)], [(0.6, -0.6, 0.75), (0.1, -0.9, 0.6), (0.9, 0.5, 0.5), (-0.2, -1.2, 0.45)])
for k, (nm, bite) in enumerate(zip(('LEAF_MUNCH_whole', 'LEAF_MUNCH_half_eaten', 'LEAF_MUNCH_mostly_gone'), BITES)):
    o = leaf(nm, (MX, TY - 0.25, 0.42), 1.5, '#C98A3C', (R(-62), R(8), R(200)), C_MUNCH, curl=0.5, cup=0.5, bite=bite, seed=77, nu=90, nv=44)
    for path in ('hide_render', 'hide_viewport'): drive(o, path, -1, f's != {k}', {'s': (MCTL, 'stage')})
n_mcrumb = 0
for k in range(10):
    o = leaf(f'LEAF_CRUMB_{k+1:02d}', (MX - 0.55 + random.uniform(-0.35, 0.35), TY - 0.45 + random.uniform(-0.15, 0.2), 0.07 + random.uniform(0, 0.05)), random.uniform(0.10, 0.2), random.choice(LEAFCOL),
             (random.uniform(-0.5, 0.5), random.uniform(-0.5, 0.5), random.uniform(0, 6)), C_MUNCH, curl=0.4, cup=0.4, seed=k + 40); n_mcrumb += 1

# ================= SMALL LIFE (off the stage, cute) =================
ap = on_sheet(6.2, 20); A.ball('side_tunnel_opening', 0.34, ap + Vector((0, 0.05, 0)), '#3F2B1E', scale=(1.2, 0.5, 1.0)).data.materials[0] = M_SOFT
ant = A.ball('ant_body', 0.07, ap + Vector((0.0, -0.2, -0.12)), '#3B2A22', scale=(1.5, 0.9, 0.9), hero=True)
A.parent(A.ball('ant_head', 0.055, ap + Vector((0.15, -0.2, -0.10)), '#3B2A22'), ant); A.parent(A.ball('ant_tail', 0.08, ap + Vector((-0.17, -0.2, -0.11)), '#3B2A22', scale=(1.3, 1, 1)), ant)
for k in range(6):
    sx = -0.09 + (k // 2)*0.09; sy = -1 if k % 2 else 1
    A.parent(A.tube(f'ant_leg_{k+1}', ap + Vector((sx, -0.2 + 0.03*sy, -0.14)), ap + Vector((sx + 0.02, -0.2 + 0.12*sy, -0.24)), 0.008, '#3B2A22'), ant)
gp = on_sheet(-8.2, 12); A.ball('grub_chamber', 0.42, gp + Vector((0, 0.1, 0)), '#4A3323', scale=(1.25, 0.5, 1.0)).data.materials[0] = M_SOFT
grub = [gp + Vector((0.2*math.cos(a), -0.22, 0.2*math.sin(a))) for a in [R(40 + 37*t) for t in range(8)]]
curve('beetle_grub_curled', grub, 0.085, '#F3E3C0', taper=lambda u: 0.75 + 0.25*math.sin(pi*u))
A.ball('beetle_grub_head', 0.075, grub[0] + Vector((0.02, -0.01, 0.0)), '#C98A3C').data.materials[0] = M_SOFT
for k, (x, y) in enumerate(((5.6, -1.25), (7.4, 0.9))):
    sb = A.ball(f'springtail_{k+1}_body', 0.045, (x, y, 0.04), '#DCE3EA', scale=(1.9, 0.9, 0.85)); sb.data.materials[0] = M_SOFT
    A.parent(A.ball(f'springtail_{k+1}_head', 0.032, (x + 0.09, y, 0.05), '#DCE3EA'), sb)
    for s_ in (-1, 1): A.parent(A.tube(f'springtail_{k+1}_feeler_{"L" if s_ < 0 else "R"}', (x + 0.11, y + 0.01*s_, 0.06), (x + 0.17, y + 0.04*s_, 0.10), 0.005, '#B9C2CC'), sb)
curve('fungal_thread_down_wall_1', [on_sheet(-2.3 + 0.1*math.sin(t), 48 - t*5) + Vector((0, -0.05, 0)) for t in range(7)], 0.02, mat=M_THREAD)
curve('fungal_thread_down_wall_2', [on_sheet(-6.9 + 0.12*math.sin(t*1.4), 46 - t*5) + Vector((0, -0.05, 0)) for t in range(7)], 0.02, mat=M_THREAD)

# ================= LIGHT =================
def light(name, kind, loc, energy, color, target=None, size=1.0, spot=None, blend=0.6):
    l = bpy.data.lights.new(name, kind); l.energy = energy; l.color = color
    if kind == 'AREA': l.size = size
    if kind == 'SPOT': l.spot_size = R(spot); l.spot_blend = blend; l.shadow_soft_size = 0.15
    if kind == 'POINT': l.shadow_soft_size = size
    o = bpy.data.objects.new(name, l); o.location = loc; C_LIGHT.objects.link(o)
    if target: o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
AMBER = (1.0, 0.76, 0.5)
light('DAYLIGHT_FROM_HOLE', 'SPOT', (HOLE.x, HOLE.y, 6.0), 5200, (1.0, 0.94, 0.78), (-5.0, 0.1, 0.4), spot=34, blend=0.5)
light('FILL_AMBER_FRONT', 'AREA', (-0.5, -5.5, 3.2), 900, AMBER, (-0.5, 1.2, 0.6), size=9.0)
light('FILL_AMBER_RIGHT', 'AREA', (6.5, -3.5, 2.6), 300, AMBER, (4.5, 2.0, 1.0), size=5.0)
for k, x in enumerate((-7.5, -2.5, 2.5, 7.5)): light(f'FILL_AMBER_TUNNEL_{k+1}', 'POINT', (x, 2.45, 1.52), 26, AMBER, size=0.5)
light('COOL_BOUNCE_BELOW', 'AREA', (0.0, -2.2, -0.3), 160, (0.62, 0.78, 1.0), (0.0, 2.4, 0.9), size=8.0)
bmat = bpy.data.materials.new('Daylight_Beam'); bmat.use_nodes = True; nt = bmat.node_tree; nt.nodes.clear()
bo = nt.nodes.new('ShaderNodeOutputMaterial'); bx = nt.nodes.new('ShaderNodeMixShader'); be = nt.nodes.new('ShaderNodeEmission'); bt = nt.nodes.new('ShaderNodeBsdfTransparent')
be.inputs['Color'].default_value = (1.0, 0.93, 0.72, 1); be.inputs['Strength'].default_value = 0.9
tcn = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -0.5; mr.inputs['From Max'].default_value = 0.5; mr.inputs['To Min'].default_value = 0.0; mr.inputs['To Max'].default_value = 0.14
nt.links.new(tcn.outputs['Object'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], mr.inputs['Value']); nt.links.new(mr.outputs['Result'], bx.inputs['Fac'])
nt.links.new(bt.outputs[0], bx.inputs[1]); nt.links.new(be.outputs[0], bx.inputs[2]); nt.links.new(bx.outputs[0], bo.inputs['Surface'])
bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=1.7, radius2=1.05, depth=1.0, location=(HOLE.x - 0.15, HOLE.y, 2.5)); beam = bpy.context.object; beam.scale = (1, 1, 5.0); beam.name = beam.data.name = 'DAYLIGHT_BEAM'
move(beam, C_LIGHT); beam.data.materials.append(bmat); beam.visible_shadow = False; beam.visible_diffuse = False; beam.visible_glossy = False

# ================= STAGE, MARKERS, CAMERAS =================
SR = (-2.9, 1.1, -1.5, 1.5)
st = bpy.data.objects.new('STAGE', None); st.empty_display_type = 'CUBE'; st.empty_display_size = 0.5; st.location = (-0.9, 0, 0); st.scale = (4, 3, 0.02); A.COL.objects.link(st)
MARK = []
for i, nm in enumerate(('BUDDY_PIP', 'BUDDY_MOMO', 'BUDDY_BASIL', 'GLITCH')):
    A.marker((-2.7 + i*1.2, 0.2, 0), nm, 0.6 if nm == 'GLITCH' else 0.45); MARK.append(nm)
BASIL = bpy.data.objects['BUDDY_BASIL'].location
CAMS = {'CAM_WIDE': ((-1.3, -7.4, 0.35), (-1.5, 1.0, 1.75), 24), 'CAM_MED': ((-0.9, -4.7, 0.35), (-0.9, 0.2, 0.55), 35), 'CAM_FALL': ((-3.25, -1.35, 0.35), (-4.75, 0.15, 4.7), 24),
        'CAM_NOSE': ((BASIL.x - 0.15, -2.3, 0.35), (BASIL.x + 0.45, 2.4, 0.66), 50), 'CAM_MUNCH': ((MX - 0.9, -1.2, 0.35), (MX - 0.35, 2.3, 0.62), 50)}
for n, (loc, tgt, lens) in CAMS.items():
    c = A.camera(n, loc, tgt, lens); c.data.clip_start = 0.03; c.data.clip_end = 300

# ================= CHECKS =================
def refresh(): S.frame_set(S.frame_current); bpy.context.view_layer.update()
def set_worm(v): WCTL['value'] = v; WCTL.update_tag(); refresh()
def set_munch(v): MCTL['stage'] = v; MCTL.update_tag(); refresh()
def world_pts(o, dg):
    e = o.evaluated_get(dg)
    try: m = e.to_mesh()
    except RuntimeError: return []
    pts = [e.matrix_world @ v.co for v in m.vertices]; e.to_mesh_clear(); return pts
notes = []; wtest = []
for v in (0.0, 0.5, 1.0):
    set_worm(v); dg = bpy.context.evaluated_depsgraph_get()
    wp = world_pts(WORM, dg); xs = [p.x for p in wp]
    near = min((p - Vector((bpy.data.objects[m].location.x, bpy.data.objects[m].location.y, 0.3))).length for p in wp for m in MARK)
    wtest.append((v, min(xs), max(xs), near))
    if near < 1.0: notes.append(f'worm comes within {near:.2f} m of a marker at {v}')
    for o in A.COL.all_objects:
        if o.type not in ('MESH', 'CURVE') or o.name in MARK or o.name.startswith(('path_packed_soil', 'foreground_soil_floor', 'soil_wall_and_ceiling', 'DAYLIGHT_BEAM')): continue
        if o.hide_render: continue
        if any(SR[0] < p.x < SR[1] and SR[2] < p.y < SR[3] and 0.05 < p.z < 2.0 for p in world_pts(o, dg)): notes.append(f'{o.name} is inside the stage')
    for cn in ('CAM_WIDE', 'CAM_MED'):
        c = bpy.data.objects[cn].matrix_world.translation
        for mn in MARK:
            m = bpy.data.objects[mn]; h = m.dimensions.z; rad = m.dimensions.x/2
            for z in (0.03, h/2, h - 0.03):
                for side in (-0.7, 0, 0.7):
                    tgt = Vector((m.location.x + side*rad*(1 if 0.1 < z < h - 0.1 else 0.4), m.location.y, z)); d = tgt - c
                    hit, loc, nrm, idx, ob, mw = S.ray_cast(dg, c, d.normalized(), distance=d.length + 1)
                    if not hit or ob.name != mn: notes.append(f'{cn}: {mn} blocked by {ob.name if hit else "nothing"}')
        for k in range(60):
            tgt = Vector((SR[0] + 4.0*(k % 12)/11, SR[2] + 3.0*(k // 12)/4, 0.31)); d = tgt - c
            hit, loc, nrm, idx, ob, mw = S.ray_cast(dg, c, d.normalized(), distance=d.length - 0.02)
            if hit and ob.name not in MARK: notes.append(f'{cn}: {ob.name} stands over 0.3 m between the camera and the stage')
notes = sorted(set(notes)); ok = not notes
set_worm(0.0)
names = [o.name for o in A.COL.all_objects]
def cnt(prefix, suffix=''): return len([n for n in names if n.startswith(prefix) and n.endswith(suffix)])
lines_ = [('Hole above: broken log underside slabs', n_slab, 6), ('White threads down from the log', n_logthread + 2, 2), ('Daylight through the hole (beam + light)', cnt('DAYLIGHT_'), 2),
          ('Dead leaves in the pile (each its own object)', n_leaf, 30), ('Leaves half broken down', n_broken, 3), ('The path (packed soil ledge, 3 m wide)', cnt('path_packed_soil'), 1),
          ('Worm tunnel (1.6 m across, front open)', cnt('worm_tunnel_wall'), 1), ('Low wall between path and tunnel (0.26 m)', cnt('low_wall_path_to_tunnel'), 1), ('Soil wall and ceiling (layered)', cnt('soil_wall_and_ceiling'), 1),
          ('Rounded pebbles', n_peb, 10), ('Small stones', n_stone, 10), ('Pale roots', n_root, 6), ('Fine root hairs', n_hair, 20), ('Bean seed sprouting, white root down', cnt('bean_seed_white_root'), 1),
          ('Ant crossing a side tunnel', cnt('ant_body'), 1), ('Beetle grub curled in a chamber', cnt('beetle_grub_curled'), 1), ('Springtails', cnt('springtail_', '_body'), 2), ('Fungal threads down the wall', cnt('fungal_thread_down_wall_'), 1),
          ('WORM (12 m long, 1.3 m thick, ring segments, lighter band)', cnt('WORM', 'WORM'), 1), ('WORM_PATH', cnt('WORM_PATH'), 1), ('WORM_CONTROL', cnt('WORM_CONTROL'), 1), ('WORM_SQUASH', cnt('WORM_SQUASH'), 1),
          ('LEAF_MUNCH versions (whole, half eaten, mostly gone)', cnt('LEAF_MUNCH_', 'e') + cnt('LEAF_MUNCH_', 'n'), 3), ('Leaf crumbs', n_mcrumb, 10),
          ('STAGE (4 x 3 m on the path)', cnt('STAGE'), 1), ('Stage markers', len(MARK), 4), ('Warm amber fill lights', cnt('FILL_AMBER'), 1), ('Cool bounce from below', cnt('COOL_BOUNCE_BELOW'), 1),
          ('Cameras (WIDE, MED, FALL, NOSE, MUNCH)', cnt('CAM_'), 5)]
os.makedirs(OUT, exist_ok=True)
with open(f'{OUT}/adv_set_soiltunnel_checklist.md', 'w') as f:
    f.write('# SET_SoilTunnel checklist\n\n| Item | Built | Asked |\n|---|---|---|\n')
    for nm, got, want in lines_: f.write(f'| {nm} | {got} | {want}{"" if got >= want else "  **MISSING**"} |\n')
    f.write('\nWORM_CONTROL test (the stage is x -2.9 to 1.1; the picture is about x -7 to 5):\n\n| Value | Worm tail at x (m) | Worm snout at x (m) | Nearest the worm comes to a marker (m) |\n|---|---|---|---|\n')
    for v, a, b, n in wtest: f.write(f'| {v} | {a:.1f} | {b:.1f} | {n:.2f} |\n')
    f.write(f'\nNamed objects in the set: {len([o for o in A.COL.all_objects if o.type in ("MESH", "CURVE")])}\n\nstage clear: {"yes" if ok else "NO - " + "; ".join(notes[:40])}\n')
print(open(f'{OUT}/adv_set_soiltunnel_checklist.md').read())

# ================= SAVE AND RENDER =================
for ob in [o for o in A.COL.all_objects if o.get('hero')]: A.outline(ob)
S.camera = bpy.data.objects['CAM_WIDE']
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/adv_set_soiltunnel.blend', compress=True)
if os.environ.get('NORENDER'): sys.exit(0)
S.cycles.samples = SAMPLES
if os.environ.get('TEST'): S.render.resolution_percentage = 50
only = os.environ.get('ONLY')
for cam, w, mu in (('CAM_WIDE', 0.5, 0), ('CAM_MED', 0.5, 0), ('CAM_FALL', 0.0, 0), ('CAM_NOSE', head_at(BASIL.x + 0.75), 0), ('CAM_MUNCH', head_at(MX - 0.45), 1)):
    if only and cam not in only.split(','): continue
    set_worm(w); set_munch(mu); S.camera = bpy.data.objects[cam]; S.render.filepath = f'{OUT}/adv_set_soiltunnel_{cam}.png'; bpy.ops.render.render(write_still=True)
set_worm(0.0); set_munch(0); print('SET DONE soiltunnel')
