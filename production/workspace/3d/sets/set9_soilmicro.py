# Set 9: SET_SoilMicro - the tiny world in a scoop of soil (S1 EP2, ride 2). The smallest ride world: the size of bacteria.
# Main world (collection SCALE_STILL), about 16 x 12 x 7 m round the stage: 18 giant smooth soil grains like a rocky canyon,
# a clear shallow stream (WATER_STREAM) sliding down through it, 30 bacteria (BACT_01-30: rods, balls in clusters and chains,
# a few gentle spirals; no faces), soft light as if shining down through water.
# STAGE 4 x 3 m on the flat top of the biggest grain, next to the stream; the grain's own shoulder is the clear slope into the stream.
# Step-down shots: collections SCALE_ANT (60 m to the right) and SCALE_SAND (100 m to the right), each with 4 markers, a camera and a blank scale-tag board.
# Animation hooks: every BACT has custom properties bob (m), wobble (degrees), phase; WATER_STREAM has flow_direction and its
# material has a Mapping node FLOW_OFFSET (move its Location Y to make the water run); CAUSTIC_GOBO's material has CAUSTIC_OFFSET.
# Usage: python3 -I set9_soilmicro.py OUTDIR [samples]      env TEST=1 half-size, NORENDER=1 build and check only, ONLY=CAM_A,CAM_B
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import adv_common as A, bpy, bmesh
from mathutils import Vector, noise, Matrix
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
random.seed(9); R = math.radians; pi = math.pi
A.new_set('SoilMicro', 'soilmicro')
S = bpy.context.scene
bg = S.world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = A.rgb('#4FA3AD'); bg.inputs['Strength'].default_value = 0.85    # cool blue-green, bright
wn = S.world.node_tree; wt = wn.nodes.new('ShaderNodeTexCoord'); ws = wn.nodes.new('ShaderNodeSeparateXYZ'); wr = wn.nodes.new('ShaderNodeMapRange'); wr.inputs['From Min'].default_value = -0.5; wr.inputs['From Max'].default_value = 0.8
wm = wn.nodes.new('ShaderNodeMix'); wm.data_type = 'RGBA'; wm.inputs['A'].default_value = A.rgb('#2F8794'); wm.inputs['B'].default_value = A.rgb('#A6E4E6')
wn.links.new(wt.outputs['Generated'], ws.inputs[0]); wn.links.new(ws.outputs['Z'], wr.inputs['Value']); wn.links.new(wr.outputs['Result'], wm.inputs['Factor']); wn.links.new(wm.outputs['Result'], bg.inputs['Color'])
sun = bpy.data.objects['SUN']; sun.data.energy = 5.0; sun.data.color = (0.93, 1.0, 0.97); sun.data.angle = R(4)
sun.rotation_euler = Vector((0.25, 0.35, -1.0)).to_track_quat('-Z', 'Y').to_euler()
def sub(name, parent=None):
    c = bpy.data.collections.new(name); (parent or A.COL).children.link(c); return c
def move(ob, coll):
    for c in list(ob.users_collection): c.objects.unlink(ob)
    coll.objects.link(ob)
    for ch in ob.children: move(ch, coll)
    return ob
def setmat(ob, m): ob.data.materials.clear(); ob.data.materials.append(m); return ob

# ================= MATERIALS =================
def grain_mat():
    """Smooth mineral grain: the object's colour, a gentle painted wobble, and small sparkly flecks."""
    m = bpy.data.materials.new('Grain_Sparkle'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']
    oi = N('ShaderNodeObjectInfo'); tc = N('ShaderNodeTexCoord')
    n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 0.8; n.inputs['Detail'].default_value = 2.0; L(tc.outputs['Object'], n.inputs['Vector'])
    r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = 0.3; r.inputs['From Max'].default_value = 0.7; r.inputs['To Min'].default_value = 0.88; r.inputs['To Max'].default_value = 1.1; L(n.outputs['Fac'], r.inputs['Value'])
    h = N('ShaderNodeHueSaturation'); L(oi.outputs['Color'], h.inputs['Color']); L(r.outputs['Result'], h.inputs['Value'])
    v = N('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 9.0; L(tc.outputs['Object'], v.inputs['Vector'])
    f = N('ShaderNodeMapRange'); f.inputs['From Min'].default_value = 0.10; f.inputs['From Max'].default_value = 0.06; L(v.outputs['Distance'], f.inputs['Value'])
    mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; L(h.outputs['Color'], mx.inputs['A']); mx.inputs['B'].default_value = (1.0, 0.98, 0.9, 1); L(f.outputs['Result'], mx.inputs['Factor']); L(mx.outputs['Result'], B.inputs['Base Color'])
    rr = N('ShaderNodeMapRange'); rr.inputs['To Min'].default_value = 0.55; rr.inputs['To Max'].default_value = 0.12; L(f.outputs['Result'], rr.inputs['Value']); L(rr.outputs['Result'], B.inputs['Roughness']); return m
M_GRAIN = grain_mat()
def glossy_clear(name, tint, alpha, rough=0.04, span=0.55):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new
    out = N('ShaderNodeOutputMaterial'); mix = N('ShaderNodeMixShader'); tr = N('ShaderNodeBsdfTransparent'); gl = N('ShaderNodeBsdfGlossy'); lw = N('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.35
    tr.inputs['Color'].default_value = A.rgb(tint); gl.inputs['Color'].default_value = (1, 1, 1, 1); gl.inputs['Roughness'].default_value = rough
    mr = N('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = alpha; mr.inputs['To Max'].default_value = min(1.0, alpha + span); L(lw.outputs['Facing'], mr.inputs['Value'])
    L(mr.outputs['Result'], mix.inputs['Fac']); L(tr.outputs[0], mix.inputs[1]); L(gl.outputs[0], mix.inputs[2]); L(mix.outputs[0], out.inputs['Surface']); return m
M_BUBBLE = glossy_clear('Air_Bubble', '#F2FBFF', 0.10); M_FILM = glossy_clear('Water_Film', '#FFFFFF', 0.02, rough=0.10, span=0.20)
def water_mat():
    m = bpy.data.materials.new('Water_Stream'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']
    B.inputs['Base Color'].default_value = A.rgb('#8FD3EC'); B.inputs['Roughness'].default_value = 0.06; B.inputs['Alpha'].default_value = 0.62
    uv = N('ShaderNodeUVMap'); uv.uv_map = 'flow'; mp = N('ShaderNodeMapping'); mp.name = mp.label = 'FLOW_OFFSET'; mp.inputs['Scale'].default_value = (3.0, 0.55, 1.0); L(uv.outputs['UV'], mp.inputs['Vector'])
    n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3.0; n.inputs['Detail'].default_value = 1.5; L(mp.outputs['Vector'], n.inputs['Vector'])
    bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.35; bp.inputs['Distance'].default_value = 0.08; L(n.outputs['Fac'], bp.inputs['Height']); L(bp.outputs['Normal'], B.inputs['Normal'])
    r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = 0.56; r.inputs['From Max'].default_value = 0.66; L(n.outputs['Fac'], r.inputs['Value'])        # small pale ripples
    mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['A'].default_value = A.rgb('#8FD3EC'); mx.inputs['B'].default_value = A.rgb('#E9FAFF'); L(r.outputs['Result'], mx.inputs['Factor']); L(mx.outputs['Result'], B.inputs['Base Color']); return m
def bact_mat():
    """Pastel, glossy, slightly see-through, with a soft inner glow (colour = the object's colour)."""
    m = bpy.data.materials.new('Bacteria_Glow'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']
    oi = N('ShaderNodeObjectInfo'); L(oi.outputs['Color'], B.inputs['Base Color']); L(oi.outputs['Color'], B.inputs['Emission Color'])
    lw = N('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.45; mr = N('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 0.75; mr.inputs['To Max'].default_value = 0.2; L(lw.outputs['Facing'], mr.inputs['Value'])
    L(mr.outputs['Result'], B.inputs['Emission Strength']); B.inputs['Roughness'].default_value = 0.18; B.inputs['Alpha'].default_value = 0.9
    B.inputs['Subsurface Weight'].default_value = 0.3; B.inputs['Subsurface Radius'].default_value = (0.2, 0.2, 0.2); return m
M_BACT = bact_mat()
def soft_mat():
    m = bpy.data.materials.new('Soft_Toon'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']; B.inputs['Roughness'].default_value = 0.6
    oi = N('ShaderNodeObjectInfo'); tc = N('ShaderNodeTexCoord'); n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3.0; L(tc.outputs['Object'], n.inputs['Vector'])
    r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = 0.3; r.inputs['From Max'].default_value = 0.7; r.inputs['To Min'].default_value = 0.9; r.inputs['To Max'].default_value = 1.1; L(n.outputs['Fac'], r.inputs['Value'])
    h = N('ShaderNodeHueSaturation'); L(oi.outputs['Color'], h.inputs['Color']); L(r.outputs['Result'], h.inputs['Value']); L(h.outputs['Color'], B.inputs['Base Color']); return m
M_SOFT = soft_mat()
def curve(name, pts, radius, color, mat=None, taper=None):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = radius; cu.bevel_resolution = 3; cu.use_fill_caps = True; cu.resolution_u = 8
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1)
    for k, (bp, p) in enumerate(zip(sp.bezier_points, pts)):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
        if taper: bp.radius = taper(k/(len(pts) - 1))
    ob = bpy.data.objects.new(name, cu); A.COL.objects.link(ob); cu.materials.append(mat or M_SOFT); ob.color = A.rgb(color); return ob

# ================= 18 GIANT SOIL GRAINS =================
BEIGE, BROWN, RUST, GREY = '#D9C39A', '#A9805A', '#C0714A', '#C9C7C0'
GRAINS = [  # centre, half-sizes, colour          (01 is the stage grain: flat top at z = 0)
 ((0.0, 0.0, -1.6), (4.2, 3.4, 2.2), BEIGE), ((-4.5, 6.5, 1.2), (3.2, 2.6, 3.0), BROWN), ((0.5, 7.5, 2.0), (3.0, 2.5, 3.4), GREY), ((5.5, 8.5, 2.6), (2.8, 2.4, 3.0), RUST),
 ((-8.5, 4.0, 0.6), (2.6, 2.6, 2.8), BEIGE), ((9.4, 4.8, 1.0), (2.6, 2.4, 3.0), BROWN), ((-2.5, 9.5, 5.6), (3.0, 2.4, 2.0), RUST), ((3.5, 10.5, 6.0), (3.2, 2.6, 2.2), BEIGE),
 ((-7.2, -1.5, -2.3), (2.4, 2.6, 2.0), GREY), ((7.5, -0.5, -0.9), (2.8, 3.0, 2.4), RUST), ((-3.5, -6.0, -3.7), (3.0, 2.4, 2.2), BROWN), ((2.5, -7.6, -4.5), (2.8, 2.6, 2.0), GREY),
 ((7.4, -5.2, -3.1), (2.4, 2.4, 2.2), BEIGE), ((-8.6, -6.6, -3.0), (2.2, 2.4, 2.4), RUST), ((5.2, 4.0, -1.7), (2.4, 2.2, 1.9), GREY), ((4.9, -3.0, -3.7), (2.6, 2.4, 2.0), BROWN),
 ((-0.5, -10.6, -5.5), (3.0, 2.6, 2.2), BEIGE), ((11.5, 9.0, 3.5), (2.4, 2.2, 2.6), GREY)]
grains = []
for k, (c, rad, col) in enumerate(GRAINS):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1.0, location=c); o = bpy.context.object; sd = Vector((k*3.7, k*1.3, 0.5))
    for v in o.data.vertices:
        d = v.co.normalized(); f = 1 + (0.0 if k == 0 else 0.15)*noise.noise(d*1.2 + sd) + 0.04*noise.noise(d*3.5 + sd)
        v.co = Vector((d.x*rad[0], d.y*rad[1], d.z*rad[2]))*f
        if k == 0: v.co.z = min(v.co.z, -c[2])                          # the stage grain: a flat top at z = 0
    A._finish(o, f'soil_grain_{k+1:02d}', col, 0, False, True); setmat(o, M_GRAIN); grains.append(o)
bpy.context.view_layer.update()
SR = (-2.0, 2.0, -1.3, 1.7)                                             # the stage
def in_stage(p, m=0.0): return SR[0] - m < p.x < SR[1] + m and SR[2] - m < p.y < SR[3] + m
def surface(g, facing=None, zmin=-99):
    """A random point on a grain (world), with its outward direction."""
    while True:
        v = random.choice(g.data.vertices); p = g.matrix_world @ v.co; n = v.normal.copy()
        if p.z < zmin or (facing is not None and n.dot(facing) < 0.25): continue
        return p, n

# ================= WATER: the stream (a soft water-slide) and a thin film hugging the grains =================
SP = [(7.2, 8.6, 1.5), (5.6, 5.4, 0.55), (4.75, 3.0, 0.05), (4.25, 0.3, -0.72), (3.7, -2.2, -1.25), (2.6, -4.6, -1.95), (0.9, -6.8, -2.75), (-1.6, -8.8, -3.5), (-4.5, -10.5, -4.3)]
def spline(pts, n):
    P = [Vector(p) for p in pts]; P = [P[0]] + P + [P[-1]]; out = []
    for s in range(len(P) - 3):
        for t in range(n):
            u = t/n; a, b, c, d = P[s:s + 4]
            out.append(0.5*((2*b) + (-a + c)*u + (2*a - 5*b + 4*c - d)*u*u + (-a + 3*b - 3*c + d)*u*u*u))
    return out + [P[-2]]
CL = spline(SP, 14); NW = 8; bm = bmesh.new(); uvl = bm.loops.layers.uv.new('flow'); rows = []; dist = 0.0
for i, p in enumerate(CL):
    t = (CL[min(i + 1, len(CL) - 1)] - CL[max(i - 1, 0)]).normalized(); side = Vector((t.y, -t.x, 0)).normalized(); w = 0.95 + 0.25*math.sin(i*0.35)
    if i: dist += (p - CL[i - 1]).length
    rows.append(([bm.verts.new(p + side*w*(-1 + 2*j/NW) + Vector((0, 0, 0.16*(abs(-1 + 2*j/NW))**2.0))) for j in range(NW + 1)], dist))
for (ra, da), (rb, db) in zip(rows, rows[1:]):
    for j in range(NW):
        f = bm.faces.new((ra[j], ra[j + 1], rb[j + 1], rb[j]))
        for lp, (uu, vv) in zip(f.loops, ((j/NW, da), ((j + 1)/NW, da), ((j + 1)/NW, db), (j/NW, db))): lp[uvl].uv = (uu, vv)
me = bpy.data.meshes.new('WATER_STREAM'); bm.to_mesh(me); bm.free()
stream = bpy.data.objects.new('WATER_STREAM', me); A.COL.objects.link(stream); me.materials.append(water_mat()); stream['flow_direction'] = 'downstream = +V of the UV map "flow" (from the back, past the stage, to the front)'
for p in me.polygons: p.use_smooth = True
sd = stream.modifiers.new('Solidify', 'SOLIDIFY'); sd.thickness = 0.22; sd.offset = -1; stream.visible_shadow = False
n_film = 0
for gi in (0, 9, 14, 15, 11):                                           # a thin clear film of water on the lower sides of the grains by the stream
    g = grains[gi]; me = g.data.copy(); me.name = f'WATER_FILM_{n_film+1:02d}'; bm = bmesh.new(); bm.from_mesh(me)
    near = lambda co: min((g.matrix_world @ co - p).length for p in CL[::4])
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if near(v.co) > 2.3 or (gi == 0 and v.co.z > -1.6 + 1.55)], context='VERTS')
    for v in bm.verts: v.co += v.normal*0.03
    bm.to_mesh(me); bm.free(); f = bpy.data.objects.new(me.name, me); A.COL.objects.link(f); f.location = g.location; setmat(f, M_FILM); f.visible_shadow = False; n_film += 1

# ================= 30 BACTERIA (no faces: real living things, not characters) =================
PASTEL = {'mint': '#A8E6CF', 'lilac': '#CDB4F0', 'peach': '#FFCBA4', 'sky': '#A9D8F5', 'lemon': '#FBF1A0'}
def capsule(name, r, length, loc, col):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=24, ring_count=12, location=loc); o = bpy.context.object
    for v in o.data.vertices: v.co.z += (length/2 - r) if v.co.z > 0 else -(length/2 - r)
    A._finish(o, name, col, 0, False, True); return setmat(o, M_BACT)
def bacterium(k, kind, loc, up):
    name = f'BACT_{k:02d}'; col = list(PASTEL.values())[k % 5]; q = up.to_track_quat('Z', 'Y')
    if kind == 'rod':
        ln = random.uniform(0.4, 0.8); o = capsule(name, random.uniform(0.11, 0.15), ln, loc, col)
        o.rotation_euler = (q @ Matrix.Rotation(R(random.uniform(60, 90)), 4, 'X').to_quaternion() @ Matrix.Rotation(random.uniform(0, 6), 4, 'Y').to_quaternion()).to_euler()
    elif kind in ('cluster', 'chain'):
        n = random.randint(3, 5); r = random.uniform(0.15, 0.25); parts = []; a0 = random.uniform(0, 6)
        for j in range(n):
            off = Vector((j*r*1.75 - (n - 1)*r*0.875, 0.12*math.sin(j*1.3), 0)) if kind == 'chain' else Vector((r*1.05*math.cos(a0 + j*2.4), r*1.05*math.sin(a0 + j*2.4), 0.25*r*(j % 2)))*(0 if j == 0 else 1)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=r*random.uniform(0.9, 1.05), segments=24, ring_count=12, location=off); parts.append(bpy.context.object)
        o = A.join(name, parts); A._finish(o, name, col, 0, False, True); setmat(o, M_BACT); o.location = loc; o.rotation_euler = (q @ Matrix.Rotation(random.uniform(0, 6), 4, 'Z').to_quaternion()).to_euler()
    else:                                                               # a gentle spiral
        pts = [Vector((0.11*math.cos(t*1.25), 0.11*math.sin(t*1.25), -0.35 + 0.07*t)) for t in range(11)]
        o = curve(name, pts, 0.055, col, mat=M_BACT); o.location = loc; o.rotation_euler = (q @ Matrix.Rotation(R(random.uniform(55, 90)), 4, 'X').to_quaternion()).to_euler()
    o['bob'] = round(random.uniform(0.02, 0.07), 3); o['wobble'] = round(random.uniform(3, 10), 1); o['phase'] = round(random.uniform(0, 6.28), 2); o['kind'] = kind
    return o
KINDS = ['rod']*12 + ['cluster']*7 + ['chain']*6 + ['spiral']*5; random.shuffle(KINDS)
KINDS = [k for k in KINDS if k != 'chain'][:8] + [k for i, k in enumerate(KINDS) if k == 'chain' or i not in [j for j, q in enumerate(KINDS) if q != 'chain'][:8]]      # compact ones beside the stage
CAMDIR = Vector((0.0, -1.0, 0.25)).normalized(); bact = []
# beside the stage (close to the riders, never in front of them)
BESIDE = [(-2.95, 0.9), (-2.8, 1.9), (-2.3, 2.55), (-1.2, 2.4), (0.5, 2.45), (1.6, 2.35), (2.4, 2.55), (1.0, 2.9)]
def top_z(x, y): return min(0.0, -1.6 + 2.2*math.sqrt(max(0.0, 1 - (x/4.2)**2 - (y/3.4)**2)))
for k in range(30):
    kind = KINDS[k]; lift = 0.14 if kind in ('rod', 'spiral') else 0.2
    if k < 8: p, n = Vector((BESIDE[k][0], BESIDE[k][1], top_z(*BESIDE[k]))), Vector((0, 0, 1))
    elif k < 20:                                                        # on the grains
        while True:
            g = random.choice([grains[i] for i in (1, 2, 3, 4, 5, 8, 9, 14)]); p, n = surface(g, CAMDIR, zmin=-1.2)
            if not in_stage(p, 1.2) and p.y > -3.0 and all((p - b.location).length > 0.9 for b in bact): break
    elif k < 26:                                                        # drifting in the water
        while True:
            p = CL[random.randint(8, len(CL) - 30)] + Vector((random.uniform(-0.5, 0.5), 0, random.uniform(0.2, 0.4)))
            if not -1.9 < p.y < 2.3: break                           # keep the way into the stream clear
        n = Vector((0, 0, 1)); lift = 0.0
    else:                                                               # clustered in the gaps, drifting
        p = Vector(random.choice(((-3.2, 4.2, 1.7), (2.6, 5.0, 2.3), (-6.2, 1.6, 1.2), (6.6, 2.4, 2.0)))) + Vector((random.uniform(-0.5, 0.5), random.uniform(-0.4, 0.4), random.uniform(-0.4, 0.4))); n = Vector((0, 0, 1)); lift = 0.0
    bact.append(bacterium(k + 1, kind, p + n*lift, n))

# ================= OTHER TINY THINGS (off the stage) =================
curve('fungal_thread_between_grains', [Vector(p) for p in ((-11, 3.5, 3.6), (-7.2, 5.6, 3.9), (-3.6, 4.2, 4.5), (-0.6, 5.0, 5.7), (2.6, 6.0, 5.6), (6.2, 5.6, 4.4), (9.5, 7.5, 4.6), (13, 8, 5.5))], 0.09, '#FBF8EE')
curve('root_hair_tip_from_above', [Vector(p) for p in ((-9.5, 3.5, 12.0), (-7.6, 2.9, 8.4), (-6.3, 2.3, 5.6), (-5.6, 1.9, 4.0))], 0.55, '#EFE3C4', taper=lambda u: 1.0 - 0.25*u)
lc = A.ball('dead_leaf_crumb', 1.0, (-6.9, -1.2, -0.42), '#A9652F', scale=(1.25, 0.95, 0.16)); setmat(lc, M_SOFT); lc.rotation_euler = (0.1, -0.12, 0.5)
for k, (dx, dy) in enumerate(((-0.4, 0.2), (0.3, -0.25), (0.5, 0.35))):
    o = capsule(f'leaf_crumb_bacterium_{k+1}', 0.09, 0.4, (-6.9 + dx, -1.2 + dy, -0.16), list(PASTEL.values())[k]); o.rotation_euler = (R(90), 0, random.uniform(0, 3))
n_bub = 0
for k in range(15):
    while True:
        g = random.choice(grains[1:10]); p, n = surface(g, CAMDIR, zmin=-0.5)
        if not in_stage(p, 1.5) and p.y > -2.5: break
    r = random.uniform(0.12, 0.38); o = A.ball(f'air_bubble_{k+1:02d}', r, p + n*r*0.8, '#FFFFFF'); setmat(o, M_BUBBLE); o.visible_shadow = False; n_bub += 1

# ================= LIGHT: as if shining down through water, with gentle caustic patterns =================
gobo = A.plane('CAUSTIC_GOBO', (90, 90), (0, 0, 16), 'white'); gm = bpy.data.materials.new('Caustic_Gobo'); gm.use_nodes = True; nt = gm.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new
out = N('ShaderNodeOutputMaterial'); tr = N('ShaderNodeBsdfTransparent'); tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.name = mp.label = 'CAUSTIC_OFFSET'; L(tc.outputs['Object'], mp.inputs['Vector'])
nz = N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.25; L(mp.outputs['Vector'], nz.inputs['Vector']); mxv = N('ShaderNodeMix'); mxv.data_type = 'RGBA'; mxv.inputs['Factor'].default_value = 0.18; L(mp.outputs['Vector'], mxv.inputs['A']); L(nz.outputs['Color'], mxv.inputs['B'])
vo = N('ShaderNodeTexVoronoi'); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs['Scale'].default_value = 0.42; L(mxv.outputs['Result'], vo.inputs['Vector'])
mr = N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.0; mr.inputs['From Max'].default_value = 0.22; mr.inputs['To Min'].default_value = 1.0; mr.inputs['To Max'].default_value = 0.14; L(vo.outputs['Distance'], mr.inputs['Value'])
L(mr.outputs['Result'], tr.inputs['Color']); L(tr.outputs[0], out.inputs['Surface']); setmat(gobo, gm)
gobo.visible_camera = False; gobo.visible_diffuse = False; gobo.visible_glossy = False; gobo.visible_transmission = False
def light(name, kind, loc, energy, color, target=None, size=1.0):
    l = bpy.data.lights.new(name, kind); l.energy = energy; l.color = color
    if kind == 'AREA': l.size = size
    o = bpy.data.objects.new(name, l); o.location = loc; A.COL.objects.link(o)
    if target: o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
light('FILL_COOL_FRONT', 'AREA', (-2.0, -9.0, 5.0), 330, (0.86, 0.97, 1.0), (0, 1.0, 0.5), size=10.0)
light('FILL_COOL_RIGHT', 'AREA', (9.0, -6.0, 3.0), 220, (0.8, 0.95, 1.0), (3.5, -1.0, -1.0), size=7.0)

# ================= STAGE, MARKERS, CAMERAS (main world) =================
st = bpy.data.objects.new('STAGE', None); st.empty_display_type = 'CUBE'; st.empty_display_size = 0.5; st.location = (0, 0.2, 0); st.scale = (4, 3, 0.02); A.COL.objects.link(st)
MARK = []
def markers(x0, y0, suffix=''):
    out = []
    for i, nm in enumerate(('BUDDY_PIP', 'BUDDY_MOMO', 'BUDDY_BASIL', 'GLITCH')):
        A.marker((x0 - 1.8 + i*1.2, y0, 0), nm + suffix, 0.6 if nm == 'GLITCH' else 0.45); out.append(nm + suffix)
    return out
MARK = markers(0.0, 0.2)
def cam(n, loc, tgt, lens):
    c = A.camera(n, loc, tgt, lens); c.data.clip_start = 0.03; c.data.clip_end = 400; return c
cam('CAM_WIDE', (-4.4, -6.4, 0.35), (1.6, 2.2, 1.25), 24); cam('CAM_MED', (0.0, -5.3, 0.35), (0.0, 0.2, 0.5), 35); cam('CAM_RIDE', (4.3, 0.9, -0.33), (2.4, -5.2, -2.2), 20)
STILL = sub('SCALE_STILL')
for o in list(A.COL.objects):
    if o.name != 'SUN': move(o, STILL)

# ================= THE SHRINK STEPS: SCALE_ANT and SCALE_SAND =================
def tag_board(name, x, y):
    post = A.cyl(f'{name}_post', 0.025, 0.5, (x, y, 0.25), 'wood', bevel=0); b = A.box(f'{name}_blank', (0.5, 0.03, 0.28), (x, y - 0.02, 0.56), 'white', bevel=0.02, hero=True); A.parent(b, post); return post
def backdrop(name, cx, col, r=14.0):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=16, vertices=64, location=(cx, 0, 6), end_fill_type='NOTHING'); o = bpy.context.object; A._finish(o, name, col, 0, False, True); return setmat(o, M_SOFT)
# --- as small as an ant ---
AX = 60.0; before = set(A.COL.objects)
A.plane('ant_scale_soil_floor', (30, 30), (AX, 0, 0), '#8A6546').data.materials[0] = M_SOFT
backdrop('ant_scale_soft_backdrop', AX, '#9C7650')
MARK_ANT = markers(AX, 0.2, '_ANT')
parts = []
for k in range(190):                                                    # soil grains as big as the markers' heads
    while True:
        x = random.uniform(-6.5, 6.5); y = random.uniform(-2.2, 7.0)
        if not (abs(x) < 2.6 and y < 2.1) and not (y < -0.8 and abs(x) < 3.6): break
    r = random.uniform(0.10, 0.16)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=r, location=(AX + x, y, r*0.7)); o = bpy.context.object; o.scale = (random.uniform(0.9, 1.25), random.uniform(0.9, 1.2), random.uniform(0.75, 1.0)); parts.append(o)
gr = A.join('ant_scale_soil_grains', parts); A._finish(gr, 'ant_scale_soil_grains', '#B28B62', 0, False, True); setmat(gr, M_GRAIN)
ab = A.ball('ant_scale_ant_body', 0.17, (AX + 3.15, 1.3, 0.36), '#3B2A22', scale=(1.25, 0.9, 0.9), hero=True)
A.parent(A.ball('ant_scale_ant_head', 0.15, (AX + 2.78, 1.3, 0.42), '#3B2A22'), ab); A.parent(A.ball('ant_scale_ant_tail', 0.23, (AX + 3.62, 1.3, 0.38), '#3B2A22', scale=(1.35, 1, 1)), ab)
for k in range(6):
    sx = 2.98 + (k // 2)*0.17; sy = -1 if k % 2 else 1; kn = Vector((AX + sx, 1.3 + 0.3*sy, 0.48))
    A.parent(A.tube(f'ant_scale_ant_leg_{k+1}_upper', (AX + sx, 1.3 + 0.08*sy, 0.33), kn, 0.02, '#3B2A22'), ab); A.parent(A.tube(f'ant_scale_ant_leg_{k+1}_lower', kn, (AX + sx + 0.04, 1.3 + 0.5*sy, 0.0), 0.018, '#3B2A22'), ab)
for sy in (-1, 1): A.parent(A.tube(f'ant_scale_ant_feeler_{"L" if sy < 0 else "R"}', (AX + 2.68, 1.3 + 0.05*sy, 0.52), (AX + 2.42, 1.3 + 0.2*sy, 0.72), 0.014, '#3B2A22'), ab)
bpy.ops.mesh.primitive_cylinder_add(radius=12.15, depth=2.7, vertices=96, location=(AX, 19.0, 1.35), end_fill_type='NOTHING'); sw = bpy.context.object; A._finish(sw, 'ant_scale_scoop_side', '#8DBBE6', 0, False, True); setmat(sw, M_SOFT)
bpy.ops.mesh.primitive_torus_add(major_radius=12.0, minor_radius=0.32, location=(AX, 19.0, 2.7), major_segments=128, minor_segments=16); sc = bpy.context.object
A._finish(sc, 'ant_scale_scoop_edge_above', '#6FA8DC', 0, True, True); setmat(sc, M_SOFT)
tag_board('ant_scale_tag_board', AX - 2.75, 0.75)
ab.rotation_euler.z = R(-28); ab.location += Vector((0.75, 1.3, 0))
cam('CAM_ANT', (AX + 0.2, -5.0, 0.35), (AX + 0.25, 0.4, 0.95), 28)
light('ANT_FILL_WARM', 'AREA', (AX - 2, -6, 5), 1300, (1.0, 0.93, 0.82), (AX, 0.5, 0.3), size=8.0)
ANT = sub('SCALE_ANT')
for o in [o for o in A.COL.objects if o not in before]: move(o, ANT)
# --- as small as a grain of sand ---
BX = 100.0; before = set(A.COL.objects)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1.0, location=(BX, 0.2, -120.0)); fl = bpy.context.object; fl.scale = (120, 120, 120); bpy.ops.object.transform_apply(scale=True)
A._finish(fl, 'sand_scale_big_grain_floor', '#B28B62', 0, False, True); setmat(fl, M_GRAIN)                    # they stand on a far bigger grain
backdrop('sand_scale_soft_backdrop', BX, '#8D6A4A')
MARK_SAND = markers(BX - 0.9, 0.2, '_SAND')
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1.0, location=(BX + 3.0, 2.1, 1.12)); sg = bpy.context.object
for v in sg.data.vertices:
    d = v.co.normalized(); v.co = Vector((d.x*1.45, d.y*1.25, d.z*1.3))*(1 + 0.13*noise.noise(d*1.4 + Vector((4, 2, 7))))
A._finish(sg, 'sand_scale_sand_grain_like_a_house', '#E3CFA4', 0, True, True); setmat(sg, M_GRAIN)
for k, (x, y, r) in enumerate(((-3.6, 2.6, 0.5), (-2.6, 4.2, 0.7), (0.4, 4.6, 0.6), (5.4, 3.6, 0.55), (-5.2, 0.6, 0.35))):
    o = A.ball(f'sand_scale_far_grain_{k+1}', r, (BX + x, y, r*0.6), random.choice((BEIGE, GREY, RUST, BROWN)), scale=(1.2, 1.0, 0.8)); setmat(o, M_GRAIN)
tag_board('sand_scale_tag_board', BX - 3.3, 1.7)
cam('CAM_SAND', (BX + 0.3, -5.2, 0.35), (BX + 0.35, 0.5, 1.0), 28)
light('SAND_FILL_WARM', 'AREA', (BX - 2, -6, 5), 1300, (1.0, 0.95, 0.86), (BX, 0.5, 0.3), size=8.0)
SAND = sub('SCALE_SAND')
for o in [o for o in A.COL.objects if o not in before]: move(o, SAND)

# ================= CHECKS =================
bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); notes = []
def world_pts(o):
    e = o.evaluated_get(dg)
    try: m = e.to_mesh()
    except RuntimeError: return []
    pts = [e.matrix_world @ v.co for v in m.vertices]; e.to_mesh_clear(); return pts
def check(cams, marks, rect, floor_names):
    for o in A.COL.all_objects:
        if o.type not in ('MESH', 'CURVE') or o.name in marks or o.name.startswith(floor_names) or o.name == 'CAUSTIC_GOBO': continue
        if any(rect[0] < p.x < rect[1] and rect[2] < p.y < rect[3] and 0.05 < p.z < 2.0 for p in world_pts(o)): notes.append(f'{o.name} is inside the stage')
    for cn in cams:
        c = bpy.data.objects[cn].matrix_world.translation
        for mn in marks:
            m = bpy.data.objects[mn]; h = m.dimensions.z; rad = m.dimensions.x/2
            for z in (0.03, h/2, h - 0.03):
                for side in (-0.7, 0, 0.7):
                    tgt = Vector((m.location.x + side*rad*(1 if 0.1 < z < h - 0.1 else 0.4), m.location.y, z)); d = tgt - c
                    hit, loc, nrm, idx, ob, mw = S.ray_cast(dg, c, d.normalized(), distance=d.length + 1)
                    if not hit or ob.name != mn: notes.append(f'{cn}: {mn} blocked by {ob.name if hit else "nothing"}')
        for k in range(60):
            tgt = Vector((rect[0] + (rect[1] - rect[0])*(k % 12)/11, rect[2] + (rect[3] - rect[2])*(k // 12)/4, 0.31)); d = tgt - c
            hit, loc, nrm, idx, ob, mw = S.ray_cast(dg, c, d.normalized(), distance=d.length - 0.02)
            if hit and ob.name not in marks: notes.append(f'{cn}: {ob.name} stands over 0.3 m between the camera and the stage')
check(('CAM_WIDE', 'CAM_MED'), MARK, SR, ('soil_grain_01',))
check(('CAM_ANT',), MARK_ANT, (AX - 2.0, AX + 2.0, -1.3, 1.7), ('ant_scale_soil_floor',)); check(('CAM_SAND',), MARK_SAND, (BX - 2.9, BX + 1.1, -1.3, 1.7), ('sand_scale_big_grain_floor',))
notes = sorted(set(notes)); ok = not notes
# the slope from the stage down into the stream must be clear
slope_clear = not any(2.0 < p.x < 3.5 and -1.3 < p.y < 1.7 and p.z > -0.9 and o.name not in ('soil_grain_01', 'WATER_STREAM') and not o.name.startswith('WATER_FILM') for o in STILL.objects if o.type in ('MESH', 'CURVE') for p in world_pts(o))
names = [o.name for o in A.COL.all_objects]
def cnt(prefix, suffix=''): return len([n for n in names if n.startswith(prefix) and n.endswith(suffix)])
kinds = {k: len([b for b in bact if b['kind'] == k]) for k in ('rod', 'cluster', 'chain', 'spiral')}
lines_ = [('Giant soil grains (3-8 m, four colours, sparkly fleck)', cnt('soil_grain_'), 18), ('WATER_STREAM (own object, flow direction)', cnt('WATER_STREAM'), 1), ('Water film on grains by the stream', n_film, 3),
          ('Bacteria BACT_01-30', len(bact), 30), ('  rods', kinds['rod'], 8), ('  balls in clusters', kinds['cluster'], 4), ('  balls in chains', kinds['chain'], 4), ('  gentle spirals', kinds['spiral'], 3),
          ('Bacteria with bob / wobble properties', len([b for b in bact if 'bob' in b and 'wobble' in b]), 30), ('White fungal thread between grains', cnt('fungal_thread_between_grains'), 1), ('Tip of a giant root hair from the top', cnt('root_hair_tip_from_above'), 1),
          ('Crumb of dead leaf, with bacteria on it', cnt('dead_leaf_crumb') and cnt('leaf_crumb_bacterium_'), 3), ('Air bubbles trapped in the gaps', n_bub, 15), ('Caustic light pattern (CAUSTIC_GOBO)', cnt('CAUSTIC_GOBO'), 1),
          ('STAGE (4 x 3 m on the flat top of a big grain)', cnt('STAGE'), 1), ('Stage markers (main world)', len(MARK), 4), ('Clear slope from the stage into the stream', int(slope_clear), 1),
          ('SCALE_ANT: grains as big as the markers\' heads', 190, 100), ('SCALE_ANT: ant beside them', cnt('ant_scale_ant_body'), 1), ('SCALE_ANT: the scoop\'s edge above', cnt('ant_scale_scoop_edge_above'), 1), ('SCALE_ANT: markers + blank scale-tag board', len(MARK_ANT) + cnt('ant_scale_tag_board_blank'), 5),
          ('SCALE_SAND: one sand grain like a house', cnt('sand_scale_sand_grain_like_a_house'), 1), ('SCALE_SAND: markers + blank scale-tag board', len(MARK_SAND) + cnt('sand_scale_tag_board_blank'), 5),
          ('Collections SCALE_ANT, SCALE_SAND, SCALE_STILL', len([c for c in A.COL.children if c.name.startswith('SCALE_')]), 3), ('Cameras (WIDE, MED, RIDE, ANT, SAND)', cnt('CAM_'), 5)]
os.makedirs(OUT, exist_ok=True)
with open(f'{OUT}/adv_set_soilmicro_checklist.md', 'w') as f:
    f.write('# SET_SoilMicro checklist\n\n| Item | Built | Asked |\n|---|---|---|\n')
    for nm, got, want in lines_: f.write(f'| {nm} | {got} | {want}{"" if got >= want else "  **MISSING**"} |\n')
    f.write(f'\nNamed objects in the set: {len([o for o in A.COL.all_objects if o.type in ("MESH", "CURVE")])}\n\nstage clear (CAM_WIDE, CAM_MED, CAM_ANT, CAM_SAND): {"yes" if ok else "NO - " + "; ".join(notes[:40])}\n')
print(open(f'{OUT}/adv_set_soilmicro_checklist.md').read())

# ================= SAVE AND RENDER =================
for ob in [o for o in A.COL.all_objects if o.get('hero')]:
    h = A.outline(ob); move(h, ob.users_collection[0])
S.camera = bpy.data.objects['CAM_WIDE']
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/adv_set_soilmicro.blend', compress=True)
if os.environ.get('NORENDER'): sys.exit(0)
S.cycles.samples = SAMPLES
if os.environ.get('TEST'): S.render.resolution_percentage = 50
only = os.environ.get('ONLY')
for cn in ('CAM_ANT', 'CAM_SAND', 'CAM_WIDE', 'CAM_MED', 'CAM_RIDE'):
    if only and cn not in only.split(','): continue
    S.camera = bpy.data.objects[cn]; S.render.filepath = f'{OUT}/adv_set_soilmicro_{cn}.png'; bpy.ops.render.render(write_still=True)
print('SET DONE soilmicro')
