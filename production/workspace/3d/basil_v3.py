# Basil v3: chibi_lizard.py with proportions taken from the teacher's turnaround sheet (refs/basil_turnaround_sheet.png),
# measured at 433 px per unit (head top to ground = 2.0 units). See measure_sheet.py.
# Chibi_Lizard (Basil): a complete, self-contained Blender Python script.
# Builds a stylised chibi bearded-lizard character from scratch: clean quad geometry, smooth shading,
# procedural / attribute-driven Principled materials, studio three-point light, white background.
#
# Run it either way:
#   - In Blender: Scripting tab > open this file > Run Script.
#   - Headless:   blender -b -P chibi_lizard.py -- /output/folder      (or: python3 chibi_lizard.py /output/folder with bpy)
#     With an output folder it also saves chibi_lizard.blend and renders front / three-quarter / side / back stills.
#
# Pose: symmetrical neutral A-pose (arms slightly out, legs straight, tail curving up behind), ready for rigging.
# Everything is parented to one empty named "Chibi_Lizard". Units: the character is about 2 units tall, facing -Y.
import bpy, bmesh, math, sys, os
from mathutils import Vector, Quaternion
from mathutils.bvhtree import BVHTree

# ----------------------------------------------------------------------------- palette
SKIN, CREAM, TURQ, TAIL_SPIKE, DARK, BLUSH, SPOT = '#7FA5A3', '#F2EEDB', '#29B6A8', '#6E9896', '#1A2B32', '#E58C8A', '#668D8C'
IRIS, LINE = '#527A84', '#1A2B32'
OUTLINE_PX = 1.7          # house outline thickness (Freestyle), 0 = no outline

def rgb(h):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c + 0.055)/1.055)**2.4
    return (f(r), f(g), f(b), 1.0)

# ----------------------------------------------------------------------------- clean scene
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
ROOT = bpy.data.objects.new('Chibi_Lizard', None); S.collection.objects.link(ROOT)
NOLINE = bpy.data.collections.new('no_outline'); S.collection.children.link(NOLINE)      # small face parts get no outline; linked into the scene so it survives saving

# ----------------------------------------------------------------------------- materials
def new_mat(name, col, rough=0.6):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value = rgb(col); p.inputs['Roughness'].default_value = rough
    return m

class Nodes:
    """Small helper to build mask maths in a material."""
    def __init__(self, m): self.nt = m.node_tree; self.N = self.nt.nodes.new; self.L = self.nt.links.new; self.p = self.nt.nodes['Principled BSDF']
    def attr(self, name, out='Vector'): n = self.N('ShaderNodeAttribute'); n.attribute_name = name; return n.outputs[out]
    def xyz(self, v): n = self.N('ShaderNodeSeparateXYZ'); self.L(v, n.inputs[0]); return n.outputs
    def ramp(self, v, a, b):
        n = self.N('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'; n.inputs['From Min'].default_value = a; n.inputs['From Max'].default_value = b; self.L(v, n.inputs['Value']); return n.outputs['Result']
    def math(self, op, a, b=None, v=None):
        n = self.N('ShaderNodeMath'); n.operation = op; self.L(a, n.inputs[0])
        if b is not None: self.L(b, n.inputs[1])
        if v is not None: n.inputs[1].default_value = v
        return n.outputs[0]
    def egg(self, P, c, r, wob=None):                      # soft 3D egg mask: 1 inside, 0 outside
        s = self.N('ShaderNodeVectorMath'); s.operation = 'SUBTRACT'; self.L(P, s.inputs[0]); s.inputs[1].default_value = c
        d = self.N('ShaderNodeVectorMath'); d.operation = 'DIVIDE'; self.L(s.outputs[0], d.inputs[0]); d.inputs[1].default_value = r
        ln = self.N('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; self.L(d.outputs[0], ln.inputs[0]); v = ln.outputs['Value']
        if wob is not None: v = self.math('ADD', v, wob)
        return self.ramp(v, 1.04, 0.94)
    def mix(self, a, col_b, fac):
        n = self.N('ShaderNodeMix'); n.data_type = 'RGBA'; n.inputs['B'].default_value = rgb(col_b); self.L(fac, n.inputs['Factor'])
        if isinstance(a, str): n.inputs['A'].default_value = rgb(a)
        else: self.L(a, n.inputs['A'])
        return n.outputs['Result']
    def out(self, col): self.L(col, self.p.inputs['Base Color'])

def mat_head():
    """Sage-teal head, cream lower jaw, darker sage spots on the forehead and cheeks."""
    m = new_mat('Skin_Head', SKIN); n = Nodes(m); P = n.attr('rest'); X, Y, Z = n.xyz(P)
    vor = n.N('ShaderNodeTexVoronoi'); vor.inputs['Scale'].default_value = 7.5; n.L(P, vor.inputs['Vector'])
    dots = n.ramp(vor.outputs['Distance'], 0.17, 0.11)
    forehead = n.math('MULTIPLY', n.ramp(Z, 1.86, 1.94), n.ramp(n.math('ABSOLUTE', X), 0.40, 0.28))
    cheeks = n.math('MULTIPLY', n.math('MULTIPLY', n.ramp(n.math('ABSOLUTE', X), 0.40, 0.50), n.ramp(Y, -0.02, 0.12)), n.math('MULTIPLY', n.ramp(Z, 1.40, 1.48), n.ramp(Z, 1.80, 1.70)))
    col = n.mix(SKIN, SPOT, n.math('MULTIPLY', dots, n.math('MAXIMUM', forehead, cheeks)))
    mz = n.math('ADD', n.math('MULTIPLY', n.math('POWER', n.math('ABSOLUTE', n.math('ADD', Y, v=0.55)), v=2.0), v=0.45), v=1.557)   # the red mouth line's height at each y
    jaw = n.math('MULTIPLY', n.ramp(n.math('SUBTRACT', Z, mz), 0.0, -0.03), n.ramp(Y, -0.02, -0.12))            # everything below the mouth is cream
    n.out(n.mix(col, CREAM, jaw)); return m

def mat_body():
    """Sage-teal body with a cream chest and belly on the front."""
    m = new_mat('Skin_Body', SKIN); n = Nodes(m); P = n.attr('rest')
    nz = n.N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 8; n.L(P, nz.inputs['Vector'])
    wob = n.math('MULTIPLY', n.math('SUBTRACT', nz.outputs['Fac'], v=0.5), v=0.16)
    belly = n.math('MAXIMUM', n.egg(P, (0, -0.36, 0.72), (0.33, 0.36, 0.50), wob), n.egg(P, (0, -0.28, 1.08), (0.28, 0.28, 0.20), wob))
    n.out(n.mix(SKIN, CREAM, belly)); return m

def mat_limb():
    """Sage-teal limbs with a faint scale pattern on the upper part (upper arms, thighs)."""
    m = new_mat('Skin_Limb', SKIN); n = Nodes(m); tc = n.N('ShaderNodeTexCoord'); P = tc.outputs['Object']; X, Y, Z = n.xyz(P)
    vor = n.N('ShaderNodeTexVoronoi'); vor.feature = 'DISTANCE_TO_EDGE'; vor.inputs['Scale'].default_value = 5.0; n.L(P, vor.inputs['Vector'])
    scales = n.math('MULTIPLY', n.ramp(vor.outputs['Distance'], 0.05, 0.015), n.ramp(Z, -0.1, 0.25))
    n.out(n.mix(SKIN, SPOT, n.math('MULTIPLY', scales, v=0.55))); return m

def mat_tail():
    """Thick turquoise rings on sage-teal, cream underside. Driven by two mesh attributes: 't' (0 base .. 1 tip) and 'under'."""
    m = new_mat('Skin_Tail', SKIN); n = Nodes(m); t = n.attr('t', 'Fac'); u = n.attr('under', 'Fac')
    rings = n.ramp(n.math('ABSOLUTE', n.math('SUBTRACT', n.math('FRACT', n.math('MULTIPLY', t, v=5.5)), v=0.5)), 0.27, 0.23)   # 1 on half of each cycle
    rings = n.math('MULTIPLY', rings, n.ramp(t, 0.06, 0.10))
    n.out(n.mix(n.mix(SKIN, TURQ, rings), CREAM, n.ramp(u, 0.80, 0.92))); return m

M_HEAD, M_BODY, M_LIMB, M_TAIL = mat_head(), mat_body(), mat_limb(), mat_tail()
M_CREAM, M_TURQ, M_TSPK = new_mat('Cream', CREAM, 0.7), new_mat('Spike_Turquoise', TURQ), new_mat('Spike_Tail', TAIL_SPIKE)
M_SOCKET, M_IRIS, M_PUPIL = new_mat('Eye_Socket', CREAM, 0.8), new_mat('Eye_Iris', IRIS, 0.2), new_mat('Eye_Pupil', DARK, 0.12)
M_BLUSH, M_LINE, M_NOSTRIL, M_BROW = new_mat('Blush', BLUSH, 0.9), new_mat('Line', LINE), new_mat('Nostril', '#2C4046'), new_mat('Brow', '#56807E')
M_SHINE = new_mat('Eye_Shine', '#FFFFFF', 0.3); M_SHINE.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, 1, 1, 1); M_SHINE.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 2.0

# ----------------------------------------------------------------------------- geometry helpers (all quads)
def add(ob, mat=None, outline=True, parent=True):
    S.collection.objects.link(ob)
    if mat: ob.data.materials.append(mat)
    if not outline: NOLINE.objects.link(ob)
    if parent: ob.parent = ROOT
    if hasattr(ob.data, 'polygons'):
        for p in ob.data.polygons: p.use_smooth = True
    return ob

def quad_ball(name, loc, half, mat=None, rot=None, cuts=7, outline=True, parent=True):
    """An ellipsoid made of quads only (a spherified cube), subdivision-ready."""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=2.0); bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=cuts, use_grid_fill=True)
    for v in bm.verts: v.co = v.co.normalized()
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); ob.location = loc; ob.scale = half
    if rot is not None: ob.rotation_mode = 'QUATERNION'; ob.rotation_quaternion = rot
    return add(ob, mat, outline, parent)

def limb(name, a, b, r, mat, r2=None):
    """A rounded capsule from joint a to end b. Its origin sits at the joint a, so it swings from there."""
    a, b = Vector(a), Vector(b); d = b - a; sz = d.length/2 + r*0.55
    ob = quad_ball(name, a, (r, r2 or r, sz), mat, rot=(-d).to_track_quat('Z', 'Y'))
    ob.data.transform(__import__('mathutils').Matrix.Translation((0, 0, -(d.length/2)/sz)))      # local +Z points from b back to a
    bpy.context.view_layer.update(); return ob

def spike(name, base, direction, length, width, mat, flat=0.45, outline=True):
    """A flattened triangular spike / claw (quad sides)."""
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=width, radius2=width*0.06, depth=length)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); d = Vector(direction).normalized()
    ob.rotation_mode = 'QUATERNION'; ob.rotation_quaternion = d.to_track_quat('Z', 'X'); ob.location = Vector(base) + d*length*0.5; ob.scale = (flat, 1, 1)
    return add(ob, mat, outline)

def fuse(name, parts, mat, voxel=0.016, smooth=12):
    """Union overlapping quad balls into one smooth all-quad surface, and remember each point's rest position."""
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts: p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); ob = bpy.context.object; ob.name = name; ob.data.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    r = ob.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; bpy.ops.object.modifier_apply(modifier='r')
    s = ob.modifiers.new('s', 'SMOOTH'); s.factor = 0.9; s.iterations = smooth; bpy.ops.object.modifier_apply(modifier='s')
    ob.data.materials.clear(); ob.data.materials.append(mat)
    for p in ob.data.polygons: p.use_smooth = True
    at = ob.data.attributes.new('rest', 'FLOAT_VECTOR', 'POINT')
    for i, v in enumerate(ob.data.vertices): at.data[i].vector = v.co
    return ob

def flat_piece(name, target, bvh, point, half, mat, lift, spin=0.0):
    """A flat shape lying on the surface (eyes, blush, nostrils): no bulge, no outline."""
    hit, n, _, _ = bvh.find_nearest(Vector(point)); q = n.to_track_quat('Z', 'Y') @ Quaternion((0, 0, 1), spin)
    ob = quad_ball(name, hit, (half[0], half[1], 0.002), mat, rot=q, outline=False); ob.visible_shadow = False
    sw = ob.modifiers.new('on_surface', 'SHRINKWRAP'); sw.target = target; sw.wrap_method = 'NEAREST_SURFACEPOINT'; sw.wrap_mode = 'ABOVE_SURFACE'; sw.offset = lift
    return ob, hit, n, q

def tube(name, pts, radius, mat):
    cv = bpy.data.curves.new(name, 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = radius; cv.bevel_resolution = 3; cv.use_fill_caps = True
    sp = cv.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1)
    for bp, p in zip(sp.bezier_points, pts): bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    ob = bpy.data.objects.new(name, cv); cv.materials.append(mat); S.collection.objects.link(ob); NOLINE.objects.link(ob); ob.parent = ROOT; return ob

def tree_of(ob): me = ob.data; return BVHTree.FromPolygons([v.co.copy() for v in me.vertices], [tuple(p.vertices) for p in me.polygons])

# ----------------------------------------------------------------------------- HEAD (about 45% of the height with the beard)
P_ = False
# Head outline measured from the teacher's blue line on the side view (markup px -> units, 0.8 markup px per render px,
# 345 render px per unit): back (y +0.41, z 1.60), top (-0.07, 2.00), (-0.28, 1.96), (-0.48, 1.85), (-0.63, 1.74),
# snout tip (-0.74, 1.61), under-jaw (-0.63, 1.32), (-0.45, 1.26). A longer lizard head with a tapering snout.
head = fuse('Head', [
    quad_ball('h_skull', (0, -0.02, 1.74), (0.50, 0.33, 0.27), parent=P_),          # sheet: head 1.0 wide, top at 2.0, back of head y +0.31
    quad_ball('h_snout', (0, -0.33, 1.70), (0.36, 0.28, 0.20), parent=P_),          # sheet: snout tip at y -0.61, z 1.68
    quad_ball('h_jaw', (0, -0.22, 1.55), (0.42, 0.32, 0.16), parent=P_),
], M_HEAD); head.parent = ROOT
HB = tree_of(head)
def on_head(az_deg, z, cy=-0.10):
    a = math.radians(az_deg); d = Vector((-math.sin(a), math.cos(a), 0)); hit, n, _, _ = HB.ray_cast(Vector((0, cy, z)) - d*4, d)
    if hit is None: hit, n, _, _ = HB.find_nearest(Vector((0, cy, z)) - d*0.7)
    return hit, n

def on_side(sx, y, z):             # the point on the side of the head seen at (y, z) in the side view
    hit, n, _, _ = HB.ray_cast(Vector((sx*3.0, y, z)), Vector((-sx, 0, 0)))
    if hit is None: hit, n, _, _ = HB.find_nearest(Vector((sx*0.5, y, z)))
    return hit, n
# Eyes at the teacher's black circle (side view): centre y -0.13, z 1.775, radius 0.11. Flat pieces on the head.
for side, sx in (('L', 1), ('R', -1)):
    # Eye placement from the teacher's FRONT painting, measured as fractions of the head: the eye centres are 0.74 of the
    # head's width apart (270 of 365 px), 0.51 of the way down from the head top to the mouth line, radius 0.10 head-widths.
    EZ = 1.79      # sheet: eye centres at z 1.79, 0.25 either side of the middle, radius 0.10
    centre = HB.ray_cast(Vector((sx*0.25, -4, EZ)), Vector((0, 1, 0)))[0]; ER = 0.10
    _, hit, n, q = flat_piece(f'Eye_Socket_{side}', head, HB, centre, (ER*1.12, ER*1.12), M_SOCKET, 0.004)
    tx, ty = q @ Vector((1, 0, 0)), q @ Vector((0, 1, 0)); inw = -sx*0.008
    for k, (nm, half, m, (u, v)) in enumerate((('Eye_Iris', (ER*0.95, ER*0.95), M_IRIS, (inw, 0.0)), ('Eye_Pupil', (ER*0.66, ER*0.66), M_PUPIL, (inw, 0.0)),
                                              ('Eye_Shine', (0.030, 0.030), M_SHINE, (inw - 0.032, 0.038)), ('Eye_Shine_Small', (0.013, 0.013), M_SHINE, (inw + 0.035, -0.035)))):
        flat_piece(f'{nm}_{side}', head, HB, hit + tx*u + ty*v, half, m, 0.007 + 0.003*k)
    flat_piece(f'Blush_{side}', head, HB, HB.ray_cast(Vector((sx*0.37, -4, 1.64)), Vector((0, 1, 0)))[0], (0.075, 0.045), M_BLUSH, 0.003)
    hn, _, _, _ = HB.find_nearest(Vector((sx*0.07, -0.70, 1.68))); flat_piece(f'Nostril_{side}', head, HB, hn, (0.020, 0.013), M_NOSTRIL, 0.003)
    tube(f'Brow_{side}', [on_side(sx, y, z)[0] + on_side(sx, y, z)[1]*0.008 for y, z in ((0.03, 1.877), (-0.118, 1.93), (-0.29, 1.885))], 0.013, M_BROW).hide_render = True   # the blue brow arc
# Mouth opening on the teacher's red line: from behind the eye (y -0.19, z 1.53), dipping to z 1.50, up to the snout tip (z 1.57)
MOUTH = ((-0.12, 1.64), (-0.25, 1.60), (-0.38, 1.575), (-0.50, 1.562))      # sheet: wide smile, corners up at z 1.64, centre at 1.56
mp = [on_side(1, y, z) for y, z in MOUTH] + [HB.ray_cast(Vector((0, -4, 1.557)), Vector((0, 1, 0)))[:2]] + [on_side(-1, y, z) for y, z in reversed(MOUTH)]
tube('Mouth', [h + n*0.006 for h, n in mp], 0.011, M_LINE)

# ----------------------------------------------------------------------------- BEARD: spiky cream frill round the lower jaw and neck
beard = fuse('Beard', [quad_ball('b_ring', (0, -0.16, 1.38), (0.50, 0.40, 0.17), parent=P_), quad_ball('b_chin', (0, -0.32, 1.33), (0.40, 0.26, 0.13), parent=P_)], M_CREAM, smooth=8); beard.parent = ROOT
BB = tree_of(beard)
k = 0
for row, (z, ln, wd, n_) in enumerate(((1.28, 0.18, 0.09, 17), (1.37, 0.14, 0.08, 15))):      # two rows of soft jagged spikes
    for i in range(n_):
        az = -112 + i*224/(n_ - 1) + (6 if row else 0); a = math.radians(az); d = Vector((-math.sin(a), math.cos(a), 0))
        hit, n, _, _ = BB.ray_cast(Vector((0, -0.16, z)) - d*4, d)
        if hit is None: continue
        k += 1; spike(f'Beard_Spike_{k:02d}', hit - n*0.04, n*0.75 + Vector((0, 0, -0.65)), ln*(1.0 - 0.25*abs(az)/112), wd, M_CREAM, flat=0.5, outline=False)

# ----------------------------------------------------------------------------- BODY: pear-shaped torso with a rounded belly
body = fuse('Body', [quad_ball('t_chest', (0, 0.0, 1.05), (0.33, 0.30, 0.26), parent=P_), quad_ball('t_belly', (0, -0.02, 0.72), (0.42, 0.37, 0.42), parent=P_),      # sheet: slimmer, taller body, 0.73 deep at the belly
                     quad_ball('t_hips', (0, 0.02, 0.48), (0.45, 0.36, 0.26), parent=P_)], M_BODY); body.parent = ROOT

# ----------------------------------------------------------------------------- LIMBS: stubby arms (4 clawed fingers), thick legs (3-toed clawed feet)
for side, sx in (('L', 1), ('R', -1)):
    sh, hand = Vector((sx*0.36, -0.02, 1.10)), Vector((sx*0.50, -0.10, 0.74))                 # A-pose: arms slightly out
    arm = limb(f'Arm_{side}', sh, hand, 0.115, M_LIMB)
    palm = quad_ball(f'Hand_{side}', hand + Vector((sx*0.02, -0.01, -0.03)), (0.095, 0.085, 0.09), M_LIMB); bpy.context.view_layer.update(); palm.parent = arm; palm.matrix_parent_inverse = arm.matrix_world.inverted()
    for f in range(4):
        a = (f - 1.5)*0.42; tip = hand + Vector((sx*0.02 + math.sin(a)*0.085, -0.035 - 0.02*math.cos(a), -0.125 - 0.02*math.cos(a)))
        fg = quad_ball(f'Finger_{side}_{f+1}', tip, (0.028, 0.03, 0.045), M_LIMB, cuts=3); cl = spike(f'Finger_Claw_{side}_{f+1}', tip + Vector((0, -0.005, -0.03)), (math.sin(a)*0.3, -0.25, -1), 0.07, 0.022, M_CREAM, flat=0.8)
        for o in (fg, cl): bpy.context.view_layer.update(); o.parent = arm; o.matrix_parent_inverse = arm.matrix_world.inverted()
    hip, ankle = Vector((sx*0.25, 0.02, 0.45)), Vector((sx*0.27, 0.0, 0.12))
    leg = limb(f'Leg_{side}', hip, ankle, 0.20, M_LIMB, r2=0.215)
    foot = quad_ball(f'Foot_{side}', (sx*0.28, -0.15, 0.075), (0.15, 0.22, 0.078), M_LIMB); bpy.context.view_layer.update(); foot.parent = leg; foot.matrix_parent_inverse = leg.matrix_world.inverted()
    for t in range(3):
        a = (t - 1)*0.42; tp = Vector((sx*0.28 + math.sin(a)*0.10, -0.34 - 0.03*math.cos(a), 0.06))
        toe = quad_ball(f'Toe_{side}_{t+1}', tp, (0.05, 0.075, 0.05), M_LIMB, cuts=3); cl = spike(f'Toe_Claw_{side}_{t+1}', tp + Vector((0, -0.055, -0.005)), (math.sin(a)*0.35, -1, -0.25), 0.085, 0.028, M_CREAM, flat=0.8)
        for o in (toe, cl): bpy.context.view_layer.update(); o.parent = foot; o.matrix_parent_inverse = foot.matrix_world.inverted()

# ----------------------------------------------------------------------------- TAIL: thick, tapering S-curve rising behind
TAIL_PTS = [(0, 0.30, 0.40), (0, 0.62, 0.22), (0, 0.86, 0.36), (0, 0.90, 0.62), (0, 0.80, 0.85), (0, 0.74, 1.00)]      # sheet: a short tail curling up to z 1.0, 0.8 behind
TAIL_RAD = [0.72, 0.66, 0.55, 0.42, 0.27, 0.08]
cv = bpy.data.curves.new('Tail', 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = 0.25; cv.bevel_resolution = 6; cv.resolution_u = 20; cv.use_fill_caps = True
sp = cv.splines.new('BEZIER'); sp.bezier_points.add(len(TAIL_PTS) - 1)
for bp, p, r in zip(sp.bezier_points, TAIL_PTS, TAIL_RAD): bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'; bp.radius = r
tail = bpy.data.objects.new('Tail', cv); S.collection.objects.link(tail)
bpy.ops.object.select_all(action='DESELECT'); tail.select_set(True); bpy.context.view_layer.objects.active = tail; bpy.ops.object.convert(target='MESH')
tail = bpy.context.object; tail.data.materials.append(M_TAIL); tail.parent = ROOT
for p in tail.data.polygons: p.use_smooth = True
# sample the centre line, then store per-vertex 't' (0 base .. 1 tip) and 'under' (1 on the underside) for the material
from mathutils.geometry import interpolate_bezier
path = []
bps = sp.bezier_points if False else None
cl = bpy.data.curves.new('tmp', 'CURVE'); s2 = cl.splines.new('BEZIER'); s2.bezier_points.add(len(TAIL_PTS) - 1)
for bp, p in zip(s2.bezier_points, TAIL_PTS): bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
tmp = bpy.data.objects.new('tmp', cl); S.collection.objects.link(tmp); bpy.context.view_layer.update()
for a, b in zip(s2.bezier_points[:-1], s2.bezier_points[1:]): path += interpolate_bezier(a.co, a.handle_right, b.handle_left, b.co, 24)[:-1]
path.append(s2.bezier_points[-1].co.copy()); bpy.data.objects.remove(tmp)
seg = [0.0]
for a, b in zip(path[:-1], path[1:]): seg.append(seg[-1] + (b - a).length)
at_t = tail.data.attributes.new('t', 'FLOAT', 'POINT'); at_u = tail.data.attributes.new('under', 'FLOAT', 'POINT')
for i, v in enumerate(tail.data.vertices):
    j = min(range(len(path)), key=lambda k_: (path[k_] - v.co).length_squared)
    tan = (path[min(j + 1, len(path) - 1)] - path[max(j - 1, 0)]).normalized(); under_dir = tan.cross(Vector((1, 0, 0))).normalized()
    rad = (v.co - path[j]); at_t.data[i].value = seg[j]/seg[-1]; at_u.data[i].value = 0.5 + 0.5*(rad.normalized().dot(under_dir) if rad.length > 1e-5 else 0)

# ----------------------------------------------------------------------------- DORSAL SPIKES: one row, forehead > spine > tail tip
BOB = tree_of(body); n_sp = 0
def profile(tree, el_deg, c):          # ray in the middle (x = 0) plane; elevation 90 = straight up, 0 = straight back
    a = math.radians(el_deg); d = Vector((0, -math.cos(a), -math.sin(a))); return tree.ray_cast(Vector(c) - d*4, d)[:2]
for el in (112, 97, 82, 67, 52, 37, 22, 7):                                         # over the head: turquoise
    hit, n = profile(HB, el, (0, -0.05, 1.70))
    if hit is not None: n_sp += 1; spike(f'Dorsal_Spike_{n_sp:02d}_head', hit - n*0.03, n + Vector((0, 0.75, 0)), 0.11, 0.095, M_TURQ, flat=0.4)      # short, wide triangles leaning back along the curve
for el in (38, 22, 6, -10):                                                        # down the back: turquoise
    hit, n = profile(BOB, el, (0, 0.0, 0.75))
    if hit is not None and hit.z < 1.16: n_sp += 1; spike(f'Dorsal_Spike_{n_sp:02d}_back', hit - n*0.03, n + Vector((0, 0, -0.6)), 0.10, 0.09, M_TURQ, flat=0.4)
for j in range(10, len(path) - 6, 11):                                             # along the tail's outer edge: muted sage-teal, smaller toward the tip
    tan = (path[j + 1] - path[j - 1]).normalized(); out = -tan.cross(Vector((1, 0, 0))).normalized(); tt = seg[j]/seg[-1]
    r = 0.25*(TAIL_RAD[min(int(tt*(len(TAIL_RAD) - 1)), len(TAIL_RAD) - 2)]*(1 - (tt*(len(TAIL_RAD) - 1)) % 1) + TAIL_RAD[min(int(tt*(len(TAIL_RAD) - 1)) + 1, len(TAIL_RAD) - 1)]*((tt*(len(TAIL_RAD) - 1)) % 1))
    n_sp += 1; spike(f'Dorsal_Spike_{n_sp:02d}_tail', path[j] + out*(r - 0.02), out + tan*0.8, 0.035 + 0.05*(1 - tt), 0.035 + 0.045*(1 - tt), M_TSPK, flat=0.4)

# ----------------------------------------------------------------------------- scene: white background, three-point studio light, camera, outline
S.world = bpy.data.worlds.new('White'); S.world.use_nodes = True
bg = S.world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (1, 1, 1, 1); bg.inputs['Strength'].default_value = 0.55
def light(name, loc, energy, size):
    L = bpy.data.lights.new(name, 'AREA'); L.energy = energy; L.size = size; ob = bpy.data.objects.new(name, L); ob.location = loc; S.collection.objects.link(ob)
    ob.rotation_euler = (Vector((0, 0, 1.0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
light('Key_Light', (-3, -4, 4), 380, 4); light('Fill_Light', (4, -3, 2), 140, 5); light('Rim_Light', (0, 4, 3), 240, 3)
cam = bpy.data.cameras.new('Camera'); cam.type = 'ORTHO'; cam.ortho_scale = 2.9; CAM = bpy.data.objects.new('Camera', cam); S.collection.objects.link(CAM); S.camera = CAM
CAM.location = (0, -10, 1.05); CAM.rotation_euler = (math.pi/2, 0, 0)
S.render.engine = 'CYCLES'; S.cycles.samples = 32; S.cycles.use_denoising = True; S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'
S.render.resolution_x = S.render.resolution_y = 1000
if OUTLINE_PX:
    S.render.use_freestyle = True; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = OUTLINE_PX
    ls = S.view_layers[0].freestyle_settings.linesets[0]; ls.select_by_visibility = True; ls.select_crease = False; ls.select_border = True; ls.select_silhouette = True
    ls.select_by_collection = True; ls.collection = NOLINE; ls.collection_negation = 'EXCLUSIVE'
    ls.linestyle = ls.linestyle or bpy.data.linestyles.new('Outline'); ls.linestyle.color = rgb(LINE)[:3]
print('Chibi_Lizard built:', len([o for o in S.objects if o.parent is ROOT or (o.parent and o.parent.parent)]), 'parts,', n_sp, 'dorsal spikes')

# ----------------------------------------------------------------------------- optional: save and render a turnaround
args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [a for a in sys.argv[1:] if not a.endswith('.py') and not a.startswith('-')]
if args:
    OUT = args[0]; os.makedirs(OUT, exist_ok=True); S.cycles.samples = int(args[1]) if len(args) > 1 else 32
    for nm, ang, cx in (('front', 0, 0.0), ('three_quarter', 35, -0.25), ('side', 90, -0.45), ('back', 180, 0.0)):
        ROOT.rotation_euler = (0, 0, math.radians(ang)); CAM.location.x = cx
        S.render.filepath = os.path.join(OUT, f'basil_{nm}.png'); bpy.ops.render.render(write_still=True)
    ROOT.rotation_euler = (0, 0, 0); CAM.location.x = 0
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'basil_v3.blend'))
    print('DONE')
