# GLITCH in 3D, built from the robot model the teacher supplied (.glb), in the colours of the
# teacher's own GLITCH painting (characters/teacher_ep02_2026-11-27/glitch_base.jpg).
#   python3 -I glitch_glb.py /path/robot.glb OUTDIR turn [samples]            -> 4 turnaround PNGs
#   python3 -I glitch_glb.py /path/robot.glb OUTDIR anim START END W H [samples]  -> frames f_0001.png ...
# What is done to the model:
#   - the black outline shell and the cat-ear hood are removed (GLITCH has neither)
#   - the round head is squared off into GLITCH's rounded TV-box, screen included
#   - everything is recoloured from colours sampled off the painting
#   - the face is replaced by the painted one (navy oval eyes with highlights, brows, smile)
#   - only features that are in the painting are added: antenna with glowing bulb, two wheels on
#     struts, battery gauge, red and green buttons
# Same studio lights / Freestyle outline as glb_recolour.py so GLITCH sits with the buddies.
import os, bpy, bmesh, sys, math
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
a = sys.argv[sys.argv.index(__file__) + 1:] if __file__ in sys.argv else sys.argv[-4:]
SRC, OUT, MODE = a[0], a[1], a[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

def hexc(h, al=1):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), al)

# colours sampled from the painting
SILVER, TEAL, DKTEAL, PANEL = '#a9afbd', '#75abab', '#4a7180', '#98bbb5'
NAVY, TYRE, HUB, STALK = '#273550', '#2a3650', '#8fa3ad', '#6a6f7c'
SCR_C, SCR_E = '#e6f0bd', '#93c6cb'
RED, GREEN, BATG, BATY, BATR, BULB = '#e48e77', '#8bbbab', '#a8e699', '#ddc474', '#e0837b', '#ffd95a'

def mat(name, hx, rough=0.6, emit=0.0, ehx=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = hexc(hx); p.inputs['Roughness'].default_value = rough
    if emit:
        p.inputs['Emission Color'].default_value = hexc(ehx or hx); p.inputs['Emission Strength'].default_value = emit
    return m
M = {k: mat(k, v, r) for k, v, r in (('silver', SILVER, 0.6), ('teal', TEAL, 0.5), ('dkteal', DKTEAL, 0.5),
     ('panel', PANEL, 0.6), ('navy', NAVY, 0.35), ('tyre', TYRE, 0.8), ('hub', HUB, 0.45), ('stalk', STALK, 0.5),
     ('red', RED, 0.4), ('green', GREEN, 0.4), ('batg', BATG, 0.5), ('baty', BATY, 0.5), ('batr', BATR, 0.5))}
M['white'] = mat('white', '#ffffff', 0.3, 1.0)
M['bulb'] = mat('bulb', BULB, 0.3, 3.0)

# ---- import, bake transforms so the robot faces -Y (the file faces +X) ----
bpy.ops.import_scene.gltf(filepath=SRC)
S.frame_set(1); bpy.context.view_layer.update()
R = Matrix.Rotation(-math.pi/2, 4, 'Z')
src = {}
for o in [o for o in S.objects if o.type == 'MESH']:
    me = o.data; me.transform(R @ o.matrix_world); src[o.data.materials[0].name] = me
for o in list(S.objects): bpy.data.objects.remove(o)

def comps(bm):
    seen = set(); out = []
    for v in bm.verts:
        if v.index in seen: continue
        st = [v]; c = []; seen.add(v.index)
        while st:
            x = st.pop(); c.append(x)
            for e in x.link_edges:
                y = e.other_vert(x)
                if y.index not in seen: seen.add(y.index); st.append(y)
        out.append(c)
    return out
def bbox(vs):
    return (Vector([min(v.co[i] for v in vs) for i in range(3)]), Vector([max(v.co[i] for v in vs) for i in range(3)]))

HC = Vector((0, 0, 2.905)); HRX, HRZ, P = 1.725, 1.425, 3.6      # head centre / radii, squareness
def squarify(co):
    """round head -> rounded TV box (front view), a little narrower and taller like the painting"""
    qx, qz = co.x/HRX, (co.z - HC.z)/HRZ
    n2 = math.hypot(qx, qz)
    if n2 > 1e-6:
        f = n2/((abs(qx)**P + abs(qz)**P)**(1/P)); qx *= f; qz *= f
    return Vector((qx*HRX*0.90, co.y, 1.48 + (qz*HRZ + HC.z - 1.48)*1.04))

def new_obj(name, bm, mats, parent=None, pivot=None):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(M[m])
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    if pivot is not None:
        me.transform(Matrix.Translation(-Vector(pivot))); o.location = pivot
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o
def empty(name, loc=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, None); o.location = loc; S.collection.objects.link(o)
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    bpy.context.view_layer.update(); return o

root = empty('GLITCH'); rig = empty('rig', parent=root); headg = empty('head', (0, 0, 1.5), rig)

# ---- split the robot's main mesh: body egg / head / two arm fins ----
def part(sel, name, mats, paint, parent, pivot=None, sq=False):
    bm = bmesh.new(); bm.from_mesh(src['Material.007'])
    kill = []
    for c in comps(bm):
        if not sel(*bbox(c)): kill += c
    bmesh.ops.delete(bm, geom=kill, context='VERTS')
    if sq:
        for v in bm.verts: v.co = squarify(v.co)
    for c in comps(bm):
        mn, mx = bbox(c); fs = {f for v in c for f in v.link_faces}
        for f in fs: f.material_index = paint(mn, mx, f.calc_center_median())
    return new_obj(name, bm, mats, parent, pivot)
is_arm = lambda mn, mx: mx.z < 1.5 and (mn.x > 0.7 or mx.x < -0.7)
# body: silver with the painted teal base band (mask in the rig's own space, so it follows the bob)
bref = empty('body_ref', (0, 0, 0), rig)
mb = mat('body', SILVER, 0.6); nt = mb.node_tree; N = nt.nodes.new; L = nt.links.new
tc = N('ShaderNodeTexCoord'); tc.object = bref; sp = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sp.inputs[0])
st = N('ShaderNodeMath'); st.operation = 'LESS_THAN'; st.inputs[1].default_value = 0.16; L(sp.outputs['Z'], st.inputs[0])
mxb = N('ShaderNodeMix'); mxb.data_type = 'RGBA'; mxb.inputs['A'].default_value = hexc(SILVER); mxb.inputs['B'].default_value = hexc(TEAL)
L(st.outputs[0], mxb.inputs['Factor']); L(mxb.outputs['Result'], nt.nodes['Principled BSDF'].inputs['Base Color']); M['body'] = mb
body = part(lambda mn, mx: mx.z <= 1.51 and not is_arm(mn, mx), 'body', ['body'], lambda mn, mx, c: 0, rig)
head = part(lambda mn, mx: mn.z > 1.45, 'headshell', ['silver', 'dkteal'],
            lambda mn, mx, c: 1 if mx.y < -0.37 else 0, headg, sq=True)          # screen bezel = dark teal
armR = part(lambda mn, mx: is_arm(mn, mx) and mn.x > 0, 'armR', ['teal'], lambda *k: 0, rig, (0.80, 0, 0.72))
armL = part(lambda mn, mx: is_arm(mn, mx) and mx.x < 0, 'armL', ['teal'], lambda *k: 0, rig, (-0.80, 0, 0.72))

# ---- screen: soft glowing mint, brighter in the middle (painted) ----
bm = bmesh.new(); bm.from_mesh(src['Material.005'])
for v in bm.verts: v.co = squarify(v.co)
bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
bvh = BVHTree.FromBMesh(bm)
smn, smx = bbox(bm.verts); SC = (smn + smx)/2; SW, SH = (smx.x - smn.x)/2, (smx.z - smn.z)/2
ms = bpy.data.materials.new('screen'); ms.use_nodes = True; nt = ms.node_tree; N = nt.nodes.new; L = nt.links.new
p = nt.nodes['Principled BSDF']; p.inputs['Roughness'].default_value = 0.15
sref = empty('screen_ref', SC, headg)
tc = N('ShaderNodeTexCoord'); tc.object = sref
mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1/SW, 0, 1/SH); L(tc.outputs['Object'], mp.inputs[0])
ln = N('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; L(mp.outputs[0], ln.inputs[0])
rmp = N('ShaderNodeMapRange'); rmp.interpolation_type = 'SMOOTHSTEP'
rmp.inputs['From Min'].default_value = 0.15; rmp.inputs['From Max'].default_value = 1.05; L(ln.outputs['Value'], rmp.inputs['Value'])
mx_ = N('ShaderNodeMix'); mx_.data_type = 'RGBA'; mx_.inputs['A'].default_value = hexc(SCR_C); mx_.inputs['B'].default_value = hexc(SCR_E)
L(rmp.outputs['Result'], mx_.inputs['Factor']); L(mx_.outputs['Result'], p.inputs['Base Color']); L(mx_.outputs['Result'], p.inputs['Emission Color'])
p.inputs['Emission Strength'].default_value = 0.22
M['screen'] = ms
screen = new_obj('screen', bm, ['screen'], headg)

def on_screen(x, z, lift=0.02):
    loc, nrm, _, _ = bvh.ray_cast(Vector((x, -10, z)), Vector((0, 1, 0)))
    return Vector((x, loc.y - lift, z)) if loc else Vector((x, smn.y - lift, z))

# ---- the painted face: navy oval eyes with two highlights, short brows, small smile ----
def ball(name, loc, scale, m, parent, seg=24):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg//2, radius=1)
    o = new_obj(name, bm, [m]); o.location = loc; o.scale = scale
    bpy.context.view_layer.update()
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o
def tube(name, pts, rad, m, parent):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = rad; cu.bevel_resolution = 4; cu.use_fill_caps = True
    sp = cu.splines.new('NURBS'); sp.points.add(len(pts) - 1); sp.use_endpoint_u = True; sp.order_u = 3; sp.resolution_u = 8
    for q, pt in zip(sp.points, pts): q.co = (*pt, 1)
    cu.materials.append(M[m]); o = bpy.data.objects.new(name, cu); S.collection.objects.link(o)
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o
EX, EZ = 0.40*SW, SC.z + 0.10*SH
eyes = []
for sgn in (-1, 1):
    e = ball('eye', on_screen(sgn*EX, EZ), (0.135, 0.035, 0.19), 'navy', headg); eyes.append(e)
    for dx, dz, r in ((0.045, 0.075, 0.048), (-0.05, -0.06, 0.026)):           # highlights
        h = ball('glint', on_screen(sgn*EX + dx, EZ + dz, 0.05), (r, 0.012, r), 'white', None, 12)
        h.parent = e; h.matrix_parent_inverse = e.matrix_world.inverted()
    # brow: the painting's left brow is a soft arc, its right one slants in a cheeky way
    bz = EZ + 0.40
    if sgn < 0: pts = [(-EX - 0.15, bz - 0.04), (-EX, bz + 0.03), (-EX + 0.15, bz - 0.02)]
    else:       pts = [(EX - 0.17, bz - 0.07), (EX, bz + 0.03), (EX + 0.16, bz + 0.05)]
    tube('brow', [on_screen(x, z, 0.015) for x, z in pts], 0.022, 'navy', headg)
sm = [(0.24*math.sin(t), SC.z - 0.30*SH - 0.09*math.cos(t)) for t in (-1.3, -0.65, 0, 0.65, 1.3)]
tube('smile', [on_screen(x, z, 0.015) for x, z in sm], 0.024, 'navy', headg)

# ---- chest panel (the robot's fan): teal plate, dark-teal rim, silver middle like the painted gear ----
bm = bmesh.new(); bm.from_mesh(src['Material.004'])
for c in comps(bm):
    mi = 2 if len(c) == 4 or len(c) in (136, 138, 68) else (1 if len(c) == 64 else 0)
    for f in {f for v in c for f in v.link_faces}: f.material_index = mi
new_obj('panel', bm, ['panel', 'dkteal', 'hub'], rig)
bm = bmesh.new(); bm.from_mesh(src['Material.002'])
bmesh.ops.delete(bm, geom=[v for c in comps(bm) if bbox(c)[0].z > 1.5 for v in c], context='VERTS')   # the old arc eyes go
new_obj('panel_back', bm, ['panel'], rig)

# ---- painted extras only: buttons + battery gauge on the front, antenna with glowing bulb, two wheels ----
dg = bpy.context.evaluated_depsgraph_get()
def on_body(x, z):
    ok, loc, nrm, _ = body.ray_cast(body.matrix_world.inverted() @ Vector((x, -10, z)), Vector((0, 1, 0)))
    return body.matrix_world @ loc, nrm
for z, m in ((0.80, 'red'), (0.50, 'green')):                                    # buttons, viewer's right
    loc, nrm = on_body(0.80, z + 0.1); ball('btn_' + m, loc, (0.085, 0.085, 0.085), m, rig, 16)
loc, nrm = on_body(-0.80, 0.72)                                                  # battery, viewer's left
q = nrm.to_track_quat('Z', 'Y').to_matrix().to_4x4()
def slab(name, w, h, d, off, m):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w, h, d), verts=bm.verts)
    o = new_obj(name, bm, [m]); o.matrix_world = Matrix.Translation(loc) @ q @ Matrix.Translation(off)
    for pl in o.data.polygons: pl.use_smooth = False
    bpy.context.view_layer.update(); o.parent = rig; o.matrix_parent_inverse = rig.matrix_world.inverted()
slab('bat', 0.20, 0.34, 0.05, (0, 0, 0), 'navy'); slab('bat_cap', 0.08, 0.04, 0.05, (0, 0.19, 0), 'navy')
for i, m in enumerate(('batr', 'baty', 'batg')): slab(m, 0.14, 0.075, 0.03, (0, -0.095 + i*0.095, 0.02), m)

def cyl(name, r, depth, m, parent, loc, rot=(0, 0, 0), seg=32, r2=None):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=depth)
    o = new_obj(name, bm, [m]); o.location = loc; o.rotation_euler = rot
    for pl in o.data.polygons: pl.use_smooth = len(pl.vertices) == 4
    bpy.context.view_layer.update()
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o
TOP = max((head.matrix_world @ v.co).z for v in head.data.vertices)
ant = empty('antenna', (0, 0, TOP - 0.03), headg)
ball('ant_base', (0, 0, TOP - 0.05), (0.36, 0.36, 0.16), 'teal', ant)
tube('ant_stalk', [(0, 0, TOP), (0.02, 0, TOP + 0.3), (0.10, 0, TOP + 0.62)], 0.035, 'stalk', ant)
bulb = ball('ant_bulb', (0.11, 0, TOP + 0.72), (0.14, 0.14, 0.14), 'bulb', ant)

BOT = min((body.matrix_world @ v.co).z for v in body.data.vertices)
WR, WZ, WX = 0.50, BOT - 0.42, 0.56
wheels = []
for sgn in (-1, 1):
    tube('strut', [(sgn*0.22, 0, BOT + 0.25), (sgn*0.22, 0, WZ + 0.12), (sgn*0.24, 0, WZ), (sgn*WX, 0, WZ)], 0.075, 'hub', root)
    w = empty('wheel', (sgn*WX, 0, WZ), root); wheels.append(w)
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=16, radius=1)
    t = new_obj('tyre', bm, ['tyre']); t.rotation_euler = (0, math.pi/2, 0); t.scale = (WR, WR, 0.24); t.location = w.location
    for v in t.data.vertices: v.co.z = max(-0.72, min(0.72, v.co.z))             # flat sidewalls
    bpy.context.view_layer.update(); t.parent = w; t.matrix_parent_inverse = w.matrix_world.inverted()
    cyl('hub', WR*0.52, 0.37, 'hub', w, w.location, (0, math.pi/2, 0))
    for k in range(5):                                                           # hub bolts (so the spin reads)
        an = k*2*math.pi/5
        ball('bolt', w.location + Vector((sgn*0.185, WR*0.33*math.cos(an), WR*0.33*math.sin(an))), (0.03,)*3, 'stalk', w, 8)
    for k in range(9):                                                           # tread lugs
        an = k*2*math.pi/9
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(0.30, 0.10, 0.045), verts=bm.verts)
        lg = new_obj('lug', bm, ['tyre']); lg.location = w.location + Vector((0, WR*math.cos(an), WR*math.sin(an))); lg.rotation_euler = (an - math.pi/2, 0, 0)
        for pl in lg.data.polygons: pl.use_smooth = False
        bpy.context.view_layer.update(); lg.parent = w; lg.matrix_parent_inverse = w.matrix_world.inverted()

# ---- normalise: 2 units tall, standing on z = 0 ----
bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); zs = []
for o in S.objects:
    if o.type in ('MESH', 'CURVE'):
        e = o.evaluated_get(dg); me = e.to_mesh(); zs += [(e.matrix_world @ v.co).z for v in me.vertices]; e.to_mesh_clear()
s = 2.0/(max(zs) - min(zs)); root.scale = (s, s, s); root.location = (0, 0, -min(zs)*s)
print('NORMALISED scale', round(s, 3))

# ---- pose (t in seconds). pose(None) = the painting's pose: one hand up ----
bulb_emit = M['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
def pose(t):
    if t is None:
        armR.rotation_euler = (0, math.radians(-112), 0); return
    w = 2*math.pi
    rig.location = (0, 0, 0.07*math.sin(w*t))                                    # bob
    roll = 0.45*math.sin(w*t/2)                                                  # rock to and fro on the wheels
    for wh in wheels: wh.rotation_euler = (roll, 0, 0)
    root.location.y = -roll*WR*s
    up = max(0.0, min(1.0, (t - 0.25)/0.45)) * max(0.0, min(1.0, (3.75 - t)/0.45)); up = up*up*(3 - 2*up)
    armR.rotation_euler = (0, math.radians(-10 - 100*up - 20*up*math.sin(w*2.5*t)), math.radians(8*up*math.sin(w*2.5*t)))
    armL.rotation_euler = (0, math.radians(-6 + 6*math.sin(w*t)), 0)
    headg.rotation_euler = (math.radians(2.5*math.sin(w*t + 1.0)), math.radians(4*math.sin(w*t/2 + 0.6)), 0)
    ant.rotation_euler = (math.radians(7*math.sin(w*2*t)), math.radians(9*math.sin(w*2*t + 1.2)), 0)
    bulb_emit.default_value = 3.0 + 2.0*math.sin(w*1.5*t)
    k = 1.0
    for b in (1.30, 2.75, 2.98):                                                 # blinks
        d = abs(t - b)/0.09
        if d < 1: k = min(k, 0.08 + 0.92*d*d)
    for e in eyes: e.scale.z = 0.19*k

# ---- studio light + outline (house look) ----
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True; wn = S.world.node_tree
bg = wn.nodes['Background']; bg.inputs['Color'].default_value = (1, 1, 1, 1); bg.inputs['Strength'].default_value = 0.55
def light(name, loc, energy, size):
    Lg = bpy.data.lights.new(name, 'AREA'); Lg.energy = energy; Lg.size = size
    ob = bpy.data.objects.new(name, Lg); ob.location = loc; S.collection.objects.link(ob)
    d = Vector((0, 0, 1.0)) - Vector(loc); ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
light('key', (-3, -4, 4), 380, 4); light('fill', (4, -3, 2), 140, 5); light('rim', (0, 4, 3), 240, 3)
cam = bpy.data.cameras.new('cam'); C = bpy.data.objects.new('cam', cam); S.collection.objects.link(C); S.camera = C
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.use_denoising = True
S.view_settings.view_transform = 'Standard'
# Outline: clean, unbroken navy lines drawn round each PART (not Freestyle, whose lines came out
# dashed where the bezel and fan geometry overlap). A second, flat "which part is this pixel" render
# is made at double size; a line is drawn wherever the part changes, then shrunk for smooth edges.
S.render.use_freestyle = False
LINE_RGB = tuple(int(255*(c**(1/2.2))) for c in hexc('#1f2a44')[:3])
idm = bpy.data.materials.new('part_id'); idm.use_nodes = True; _nt = idm.node_tree; _nt.nodes.clear()
_o = _nt.nodes.new('ShaderNodeOutputMaterial'); _e = _nt.nodes.new('ShaderNodeEmission'); _i = _nt.nodes.new('ShaderNodeObjectInfo')
_nt.links.new(_i.outputs['Color'], _e.inputs['Color']); _nt.links.new(_e.outputs[0], _o.inputs['Surface'])
KEEP_PASSES = False
LINE_PX = 1.7      # house outline: 1.7 px for every character (at 1080p)
def part_key(o):
    n = o.name.split('.')[0]
    if n in ('eye', 'glint', 'brow', 'smile'): return 'screen'            # no lines round the painted face
    side = 'L' if o.matrix_world.translation.x < 0 else 'R'
    if n in ('tyre', 'lug', 'bolt', 'hub', 'wheel'): return 'wheel' + side
    return n + side if n not in ('screen', 'panel', 'panel_back') else n
def tag_parts():
    keys = {}
    for o in S.objects:
        if o.type not in ('MESH', 'CURVE') or o.name.startswith('floor'): continue
        i = keys.setdefault(part_key(o), len(keys) + 1)
        o.color = ((i % 6)/5, ((i//6) % 6)/5, 0.2 + 0.8*((i*7) % 5)/4, 1)
def render_lined(path, px):
    """Beauty render, then draw the part outlines over it (px = line width in pixels)."""
    import numpy as np
    from PIL import Image, ImageFilter
    S.render.filepath = path; bpy.ops.render.render(write_still=True)
    vl = S.view_layers[0]; keep = (S.cycles.samples, S.cycles.use_denoising, S.render.film_transparent, S.render.resolution_percentage, S.cycles.filter_width)
    fl = bpy.data.objects.get('floor')
    if fl: fl.hide_render = True
    vl.material_override = idm; S.cycles.samples = 1; S.cycles.use_denoising = False; S.render.film_transparent = True
    S.render.resolution_percentage = 200; S.cycles.filter_width = 0.01
    S.render.filepath = path[:-4] + '_id.png'; bpy.ops.render.render(write_still=True)
    vl.material_override = None
    S.cycles.samples, S.cycles.use_denoising, S.render.film_transparent, S.render.resolution_percentage, S.cycles.filter_width = keep
    if fl: fl.hide_render = False
    idp = np.array(Image.open(path[:-4] + '_id.png').convert('RGBA')).astype(np.int32)
    lab = (idp[..., 0]//26)*10000 + (idp[..., 1]//26)*100 + (idp[..., 2]//26); lab[idp[..., 3] < 128] = -1
    edge = np.zeros(lab.shape, bool)
    edge[:-1, :] |= lab[:-1, :] != lab[1:, :]; edge[1:, :] |= lab[:-1, :] != lab[1:, :]
    edge[:, :-1] |= lab[:, :-1] != lab[:, 1:]; edge[:, 1:] |= lab[:, :-1] != lab[:, 1:]
    # the raw edge is 2 px wide at double size (= 1 px); widen in 1 px steps and blend two widths to hit px exactly
    e0 = Image.fromarray((edge*255).astype('uint8')); w2 = max(2.0, 2*px); lo = int(w2//2)*2; f = (w2 - lo)/2
    wide = lambda n: e0 if n <= 2 else e0.filter(ImageFilter.MaxFilter(n - 1))
    m = Image.blend(wide(lo), wide(lo + 2), f) if f > 0 else wide(lo)
    m = m.filter(ImageFilter.GaussianBlur(0.5)).resize((idp.shape[1]//2, idp.shape[0]//2), Image.LANCZOS)
    im = Image.open(path).convert('RGBA'); line = Image.new('RGBA', im.size, LINE_RGB + (255,))
    if KEEP_PASSES: im.save(path[:-4] + '_beauty.png')      # so the line width can be changed later without re-rendering
    out = Image.composite(line, im, m)
    out.putalpha(Image.fromarray(np.maximum(np.array(im)[..., 3], np.array(m))))
    out.save(path)
    if not KEEP_PASSES: os.remove(path[:-4] + '_id.png')

if MODE == 'turn':
    S.cycles.samples = int(a[3]) if len(a) > 3 else 24
    pose(None)
    cam.type = 'ORTHO'; cam.ortho_scale = 2.3; S.render.film_transparent = True; tag_parts()
    S.render.resolution_x = S.render.resolution_y = 640
    for nm, d in (('front', (0, -1, 0)), ('three_quarter', (0.57, -0.82, 0)), ('side', (1, 0, 0)), ('back', (0, 1, 0))):
        C.location = Vector((0, 0, 1.0)) + Vector(d)*10; C.rotation_euler = (-Vector(d)).to_track_quat('-Z', 'Y').to_euler()
        render_lined(f'{OUT}/glitch_{nm}.png', LINE_PX)
else:   # the surprise: GLITCH says hello (4 s loop-ish clip, 60 fps)
    F0, F1, W, H = int(a[3]), int(a[4]), int(a[5]), int(a[6]); S.cycles.samples = int(a[7]) if len(a) > 7 else 10
    FPS = 60
    # soft pale backdrop for the camera only (lighting still sees the white studio), floor catches the shadow
    lp = wn.nodes.new('ShaderNodeLightPath'); bg2 = wn.nodes.new('ShaderNodeBackground'); mixs = wn.nodes.new('ShaderNodeMixShader')
    bg2.inputs['Color'].default_value = hexc('#e9f3f1'); bg2.inputs['Strength'].default_value = 1.0
    wn.links.new(lp.outputs['Is Camera Ray'], mixs.inputs[0]); wn.links.new(bg.outputs[0], mixs.inputs[1]); wn.links.new(bg2.outputs[0], mixs.inputs[2])
    wn.links.new(mixs.outputs[0], wn.nodes['World Output'].inputs['Surface'])
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=30)
    fl = new_obj('floor', bm, []); fl.is_shadow_catcher = True
    S.render.film_transparent = False; S.render.resolution_x = W; S.render.resolution_y = H
    S.render.use_persistent_data = False; tag_parts(); KEEP_PASSES = True
    cam.type = 'PERSP'; cam.lens = 50
    for f in range(F0, F1 + 1):
        t = (f - 1)/FPS; pose(t)
        az = math.radians(-22 + 34*(0.5 - 0.5*math.cos(math.pi*t/4)))             # slow drift round the front
        d = Vector((math.sin(az), -math.cos(az), 0.13)).normalized()
        tgt = Vector((0, 0, 1.02)); C.location = tgt + d*(6.2 - 0.4*math.sin(math.pi*t/4))
        C.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
        S.frame_set(f); render_lined(f'{OUT}/f_{f:04d}.png', LINE_PX*H/1080)
print('DONE')
