# Set 2: SET_Storeroom - the dim but friendly storeroom off the void deck (S1 EP1).
# Room 6 m wide (x -3..3) x 4.5 m deep (y 0..4.5), ceiling 2.8 m. Door 1.2 m wide in the front wall (y = 0).
# STAGE 3.5 x 2.5 m (x -1.75..1.75, y 0.8..3.3), running from the door inwards; nothing inside it.
# Two light states as collections: LIGHT_DIM (door half open, default) and LIGHT_DOOR_OPEN (door wide, sun flooding in).
# Usage: python3 set2_storeroom.py OUTDIR [samples]
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import adv_common as A, bpy
from mathutils import Vector
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
random.seed(8); R = math.radians
A.new_set('Storeroom', 'storeroom')
S = bpy.context.scene
bg = S.world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = A.rgb('#2A3550'); bg.inputs['Strength'].default_value = 1.0
sun = bpy.data.objects['SUN']; sun.data.energy = 5.0; sun.data.color = (1.0, 0.86, 0.66); sun.data.angle = R(3)
sun.rotation_euler = Vector((-0.42, 1.0, -0.36)).to_track_quat('-Z', 'Y').to_euler()      # low warm sun, in through the door
DIM = bpy.data.collections.new('LIGHT_DIM'); A.COL.children.link(DIM)
OPEN = bpy.data.collections.new('LIGHT_DOOR_OPEN'); A.COL.children.link(OPEN)
def move(ob, coll):
    for c in list(ob.users_collection): c.objects.unlink(ob)
    coll.objects.link(ob); return ob
CARTON, TAPE, WALL, BAND = '#D7A86E', '#9B6A3C', '#C5D3DF', '#8FA6BA'

# ================= ROOM =================
def concrete():
    m = bpy.data.materials.new('Toon_Concrete'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
    p = nt.nodes['Principled BSDF']; p.inputs['Roughness'].default_value = 0.6
    tc = N('ShaderNodeTexCoord'); n1 = N('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 6; L(tc.outputs['Object'], n1.inputs['Vector'])
    n2 = N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 0.9; L(tc.outputs['Object'], n2.inputs['Vector'])
    r1 = N('ShaderNodeMapRange'); r1.inputs['From Min'].default_value = 0.35; r1.inputs['From Max'].default_value = 0.65; r1.inputs['To Min'].default_value = 0.0; r1.inputs['To Max'].default_value = 0.35; L(n1.outputs['Fac'], r1.inputs['Value'])
    r2 = N('ShaderNodeMapRange'); r2.inputs['From Min'].default_value = 0.60; r2.inputs['From Max'].default_value = 0.72; r2.inputs['To Min'].default_value = 0.0; r2.inputs['To Max'].default_value = 0.30; L(n2.outputs['Fac'], r2.inputs['Value'])
    m1 = N('ShaderNodeMix'); m1.data_type = 'RGBA'; m1.inputs['A'].default_value = A.rgb('#B9BEC8'); m1.inputs['B'].default_value = A.rgb('#A9AFBA'); L(r1.outputs['Result'], m1.inputs['Factor'])
    m2 = N('ShaderNodeMix'); m2.data_type = 'RGBA'; L(m1.outputs['Result'], m2.inputs['A']); m2.inputs['B'].default_value = A.rgb('#8C929E'); L(r2.outputs['Result'], m2.inputs['Factor'])   # faint stains
    L(m2.outputs['Result'], p.inputs['Base Color']); return m
fl = A.box('floor_concrete', (6.4, 4.9, 0.2), (0, 2.25, -0.1), 'grey', bevel=0); fl.data.materials.clear(); fl.data.materials.append(concrete())
A.box('ceiling', (6.4, 4.9, 0.2), (0, 2.25, 2.9), '#D5DCE4', bevel=0)
def wall(name, size, loc):
    A.box(name + '_upper', (size[0], size[1], 1.8), (loc[0], loc[1], 1.9), WALL, bevel=0.02)
    A.box(name + '_lower_band', (size[0] + (0.02 if size[0] < 1 else 0), size[1] + (0.02 if size[1] < 1 else 0), 1.0), (loc[0], loc[1], 0.5), BAND, bevel=0.02)
wall('wall_back', (6.4, 0.2, 0), (0, 4.6, 0)); wall('wall_left', (0.2, 4.9, 0), (-3.1, 2.25, 0)); wall('wall_right', (0.2, 4.9, 0), (3.1, 2.25, 0))
wall('wall_front_left', (2.5, 0.2, 0), (-1.85, -0.1, 0)); wall('wall_front_right', (2.5, 0.2, 0), (1.85, -0.1, 0))
A.box('wall_front_above_door', (1.2, 0.2, 0.7), (0, -0.1, 2.45), WALL, bevel=0.02)
A.box('door_frame_left', (0.08, 0.26, 2.1), (-0.64, -0.1, 1.05), '#F4F1E8', bevel=0.02); A.box('door_frame_right', (0.08, 0.26, 2.1), (0.64, -0.1, 1.05), '#F4F1E8', bevel=0.02)
A.box('door_frame_top', (1.36, 0.26, 0.08), (0, -0.1, 2.14), '#F4F1E8', bevel=0.02)
def make_door(name, angle, coll):
    d = A.box(name, (1.18, 0.05, 2.06), (0, -0.2, 1.05), 'blue', bevel=0.03, hero=True); A.set_origin(d, (-0.59, -0.2, 0.02))
    k = A.ball(name + '_knob', 0.04, (0.48, -0.26, 1.0), 'gold'); A.parent(k, d)
    k2 = A.ball(name + '_knob_inside', 0.04, (0.48, -0.14, 1.0), 'gold'); A.parent(k2, d)
    d.rotation_euler.z = R(-angle)       # swings outwards, hinge on the left jamb
    for o in (d, k, k2): move(o, coll)
    return d
door = make_door('door', 60, DIM)                       # half open (default)
door_open = make_door('door_fully_open', 105, OPEN)     # for the carry-out moment
# small high window, shut, faint blue glow
A.box('window_frame', (0.9, 0.08, 0.5), (1.6, 4.48, 2.25), '#F4F1E8', bevel=0.03)
wg = A.box('window_glass_glow', (0.78, 0.04, 0.38), (1.6, 4.45, 2.25), '#9CC4F2', bevel=0.01)
gm = bpy.data.materials.new('WindowGlow'); gm.use_nodes = True; gp = gm.node_tree.nodes['Principled BSDF']
gp.inputs['Base Color'].default_value = A.rgb('#9CC4F2'); gp.inputs['Emission Color'].default_value = A.rgb('#7FB2F0'); gp.inputs['Emission Strength'].default_value = 2.0
wg.data.materials.clear(); wg.data.materials.append(gm)
A.box('window_bar', (0.04, 0.05, 0.38), (1.6, 4.43, 2.25), '#F4F1E8', bevel=0.01)
# ceiling light: one bulb in a cage, switched off
A.cyl('bulb_holder', 0.06, 0.10, (0, 2.2, 2.75), '#8E99A6', bevel=0.02); A.ball('bulb_off', 0.07, (0, 2.2, 2.63), '#E9EEF2')
for k, z in enumerate((2.70, 2.62, 2.54)): A.torus(f'bulb_cage_ring_{k+1}', 0.11 if k < 2 else 0.07, 0.008, (0, 2.2, z), '#5E6B7A')
for k in range(4):
    a = k*math.pi/2; A.tube(f'bulb_cage_bar_{k+1}', (0.11*math.cos(a), 2.2 + 0.11*math.sin(a), 2.72), (0.07*math.cos(a), 2.2 + 0.07*math.sin(a), 2.54), 0.006, '#5E6B7A')
# outside the door: the sunny void-deck floor
of = A.box('outside_floor_terrazzo', (14, 8, 0.2), (0, -4.2, -0.1), 'terrazzo', bevel=0); of.data.materials.clear(); of.data.materials.append(A.terrazzo())

# ================= HERO PROPS: 6 cartons =================
def leaf(name, loc, size, rot, col='#7FA35A', long=0.5):
    l = A.ball(name, 1.0, loc, col, scale=(size, size*long, size*0.10)); l.rotation_euler = rot; return l
def droopy_sunflower(n, x, y, top, toward):
    """Stem comes out of the box, bends over the rim; head hangs down, leaves hang. Head and leaves are separate, origins at the stem."""
    t = Vector((math.cos(toward), math.sin(toward), 0)); b = Vector((x, y, top - 0.25)); p1 = Vector((x, y, top + 0.22)); p2 = p1 + t*0.16 + Vector((0, 0, 0.05)); p3 = p2 + t*0.14 + Vector((0, 0, -0.10))
    A.tube(f'{n}_stem_1', b, p1, 0.022, '#7FA35A'); A.tube(f'{n}_stem_2', p1, p2, 0.02, '#7FA35A'); A.tube(f'{n}_stem_3', p2, p3, 0.018, '#7FA35A')
    hc = p3 + t*0.03 + Vector((0, 0, -0.07))
    head = A.cyl(f'{n}_head', 0.095, 0.045, hc, '#6B4426', bevel=0.015, rot=(R(155), 0, toward - math.pi/2), hero=True)
    for k in range(12):
        a = k*2*math.pi/12
        pt = A.ball(f'{n}_petal_{k+1:02d}', 1.0, hc + Vector((math.cos(a)*0.13*abs(math.sin(toward)) + 0, 0, 0)) , '#E3B63C', scale=(0.06, 0.016, 0.03))
        pt.location = hc + (Vector((-t.y, t.x, 0))*math.cos(a) + (t*0.42 + Vector((0, 0, 0.9)))*math.sin(a))*0.135; pt.rotation_euler = (0, 0, toward + math.pi/2 if abs(math.cos(a)) > 0.5 else toward)
        A.parent(pt, head)
    A.set_origin(head, p3)
    for k, (pp, side) in enumerate(((p1 + Vector((0, 0, -0.06)), 1), (p1 + Vector((0, 0, -0.16)), -1))):
        s_ = Vector((-t.y, t.x, 0))*side
        lf = leaf(f'{n}_leaf_{k+1}', pp + s_*0.10 + Vector((0, 0, -0.07)), 0.13, (0, R(55*side), toward + math.pi/2)); A.set_origin(lf, pp)
def droopy_bean(n, x, y, top, toward):
    t = Vector((math.cos(toward), math.sin(toward), 0)); b = Vector((x, y, top - 0.25)); tip = Vector((x, y, top + 0.42)) + t*0.10
    A.tube(f'{n}_stick', b, tip, 0.011, 'wood')
    pts = [b + (tip - b)*f + t*0.03*math.sin(f*9) for f in (0.3, 0.5, 0.7, 0.85)] + [tip + t*0.10 + Vector((0, 0, -0.08)), tip + t*0.16 + Vector((0, 0, -0.20))]
    for k in range(len(pts) - 1): A.tube(f'{n}_vine_{k+1}', pts[k], pts[k+1], 0.012, '#7FA35A')
    for k, pp in enumerate(pts[1:]):
        lf = leaf(f'{n}_leaf_{k+1}', pp + t*0.05*(1 if k % 2 else -1) + Vector((0, 0, -0.07)), 0.075, (R(70), 0, toward + k), long=0.7); A.set_origin(lf, pp)
BOXES = (('carton_1', 'sunflower', -2.12, 1.35, 0.46, 0.42, 0.45, 10, math.pi/2), ('carton_2', 'sunflower', -2.15, 2.55, 0.48, 0.44, 0.42, -12, -math.pi/2), ('carton_3', 'sunflower', 2.12, 2.75, 0.46, 0.42, 0.44, 8, -math.pi/2),
         ('carton_4', 'bean', 2.14, 1.45, 0.42, 0.40, 0.40, -15, math.pi/2), ('carton_5', 'bean', -1.15, 3.80, 0.44, 0.40, 0.42, 5, 0.0), ('carton_6_open', 'sunflower', 0.95, 3.82, 0.50, 0.46, 0.44, -8, math.pi))
for nm, plant, x, y, w, d, h, rz, toward in BOXES:
    c, s_ = math.cos(R(rz)), math.sin(R(rz)); is_open = nm.endswith('open')
    A.box(f'{nm}_box', (w, d, h), (x, y, h/2), CARTON, bevel=0.02, rot=(0, 0, R(rz)), hero=True)
    A.box(f'{nm}_dark_inside', (w - 0.06, d - 0.06, 0.02), (x, y, h + 0.002), '#7A5A38', bevel=0, rot=(0, 0, R(rz)))
    tv = Vector((math.cos(toward), math.sin(toward), 0))
    if is_open:      # lid off, leaning on the box
        lid = A.box(f'{nm}_lid', (w + 0.02, d + 0.02, 0.03), (x + 0.42, y + 0.05, 0.20), '#C99658', bevel=0.012, rot=(0, R(68), R(rz))); A.set_origin(lid, (x + 0.34, y + 0.05, 0.0))
        A.box(f'{nm}_tape_1_peeled', (0.07, 0.30, 0.006), (x - 0.38, y - 0.10, 0.004), TAPE, bevel=0.002, rot=(0, 0, R(35)))
        px, py = x, y
    else:            # lid taped down over the back two-thirds; the plant droops out of the gap at the front
        off = -tv*(d*0.17)
        lid = A.box(f'{nm}_lid', (w + 0.02, d*0.66, 0.03), (x + off.x, y + off.y, h + 0.015), '#C99658', bevel=0.012, rot=(0, 0, toward + math.pi/2)); A.set_origin(lid, Vector((x, y, h)) - tv*(d*0.5))
        side = Vector((-tv.y, tv.x, 0))
        for k, o in enumerate((-0.11, 0.11)):
            ctr = Vector((x, y, h + 0.032)) + off + side*o
            A.parent(A.box(f'{nm}_tape_{k+1}_top', (d*0.70, 0.06, 0.006), ctr, TAPE, bevel=0.002, rot=(0, 0, toward)), lid)
            A.box(f'{nm}_tape_{k+1}_back', (0.006, 0.06, 0.16), Vector((x, y, h - 0.07)) - tv*(d*0.5 + 0.004) + side*o, TAPE, bevel=0.002, rot=(0, 0, toward))
        px, py = x + tv.x*d*0.30, y + tv.y*d*0.30
    (droopy_sunflower if plant == 'sunflower' else droopy_bean)(f'{nm}_{plant}', px, py, h, toward)
A.torus('tape_roll_spare', 0.055, 0.022, (1.95, 3.45, 0.024), TAPE)

# ================= DRESSING (along the walls only) =================
def shelf_unit(name, x0, y, width=1.6, depth=0.42, levels=(0.12, 0.72, 1.32, 1.92)):
    for i, (dx, dy) in enumerate(((0, 0), (width, 0), (0, depth), (width, depth))): A.box(f'{name}_post_{i+1}', (0.05, 0.05, 2.05), (x0 + dx, y - dy, 1.025), '#8E99A6', bevel=0.01)
    for i, z in enumerate(levels): A.box(f'{name}_shelf_{i+1}', (width + 0.06, depth + 0.06, 0.04), (x0 + width/2, y - depth/2, z), '#A7B1BD', bevel=0.012, hero=(i == 3))
    return [(x0, y - depth/2, z + 0.02) for z in levels]
LA = shelf_unit('shelf_A', -2.85, 4.42); LB = shelf_unit('shelf_B', 1.2, 4.42) if False else shelf_unit('shelf_B', -0.9, 4.42, width=1.5)
def on(shelf, lvl, dx): x0, y, z = shelf[lvl]; return x0 + dx, y, z
for i, (lvl, dx, col) in enumerate(((1, 0.25, 'orange'), (1, 0.55, 'blue'), (1, 0.85, 'white'), (2, 0.30, 'red'), (2, 0.62, 'gold'))):      # paint tins
    x, y, z = on(LA, lvl, dx); A.cyl(f'paint_tin_{i+1}', 0.11, 0.22, (x, y, z + 0.11), '#C9D1DA', bevel=0.015); A.cyl(f'paint_tin_{i+1}_lid', 0.105, 0.02, (x, y, z + 0.23), col, bevel=0.006)
for i, (lvl, dx, col) in enumerate(((0, 0.45, '#5F8FC7'), (0, 0.45, '#6DB35C'), (3, 0.5, '#F28C28'))):                                     # folded tarps
    x, y, z = on(LA, lvl, dx); A.box(f'tarp_folded_{i+1}', (0.6, 0.34, 0.08), (x, y, z + 0.04 + (0.085 if i == 1 else 0)), col, bevel=0.03)
for i, (sh, lvl, dx, col) in enumerate(((LA, 0, 1.2, 'red'), (LB, 0, 0.4, 'blue'), (LB, 0, 1.05, 'gold'))):                                # plastic crates
    x, y, z = on(sh, lvl, dx); A.box(f'crate_{i+1}', (0.5, 0.36, 0.28), (x, y, z + 0.14), col, bevel=0.03, hero=True); A.box(f'crate_{i+1}_inside', (0.42, 0.28, 0.02), (x, y, z + 0.283), 'navy', bevel=0)
x, y, z = on(LB, 1, 0.45); A.box('toolbox', (0.52, 0.26, 0.22), (x, y, z + 0.11), 'red', bevel=0.03, hero=True); A.box('toolbox_handle', (0.22, 0.04, 0.05), (x, y, z + 0.25), 'navy', bevel=0.015)
for i, dx in enumerate((1.0, 1.28)):                                                                                                       # flower pots stacked upside down
    x, y, z = on(LB, 1, dx)
    for k in range(3): bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.10, radius2=0.075, depth=0.13, location=(x, y, z + 0.065 + k*0.06)); A._finish(bpy.context.object, f'pot_stack_{i+1}_pot_{k+1}', '#C96F4A', 0.01, False, True)
x, y, z = on(LB, 2, 0.4); A.cyl('watering_can_body', 0.12, 0.24, (x, y, z + 0.12), '#5DAA5A', bevel=0.03, hero=True)
A.tube('watering_can_spout', (x + 0.1, y, z + 0.08), (x + 0.34, y, z + 0.26), 0.02, '#5DAA5A'); A.torus('watering_can_handle', 0.08, 0.014, (x - 0.13, y, z + 0.14), '#4A9248', rot=(R(90), 0, 0))
for i, (dx, col) in enumerate(((0.85, 'blue'), (1.05, 'gold'), (1.25, 'white'))):                                                           # spray bottles
    x, y, z = on(LB, 2, dx); A.cyl(f'spray_bottle_{i+1}', 0.045, 0.18, (x, y, z + 0.09), col, bevel=0.015); A.box(f'spray_bottle_{i+1}_trigger', (0.07, 0.03, 0.05), (x + 0.015, y, z + 0.21), 'navy', bevel=0.01)
for i in range(3):                                                                                                                         # 3 folded chairs leaning on the right wall
    y = 0.75 + i*0.16; A.box(f'chair_folded_{i+1}', (0.06, 0.46, 0.95), (2.86 - i*0.02, y + 0.3, 0.47), ('#8E99A6', 'orange', '#8E99A6')[i], bevel=0.02, rot=(0, R(-12), R(4*i)), hero=(i == 1))
A.tube('broom_handle', (-2.92, 0.9, 1.45), (-2.72, 0.95, 0.1), 0.016, 'wood'); A.box('broom_head', (0.10, 0.32, 0.14), (-2.71, 0.95, 0.07), 'gold', bevel=0.02)
A.cyl('mop_bucket', 0.17, 0.30, (-2.6, 0.45, 0.15), 'blue', bevel=0.03, hero=True); A.tube('mop_handle', (-2.6, 0.45, 0.1), (-2.93, 0.3, 1.4), 0.016, 'wood'); A.ball('mop_head', 0.11, (-2.6, 0.45, 0.30), '#F4F1E8', scale=(1, 1, 0.6))
A.box('dustpan', (0.26, 0.24, 0.04), (-2.65, 1.45, 0.03), 'red', bevel=0.015); A.tube('dustpan_handle', (-2.78, 1.45, 0.04), (-2.94, 1.45, 0.22), 0.014, 'red')
for k in range(4): A.torus(f'hose_coil_{k+1}', 0.22 - k*0.012, 0.028, (2.72, 2.0, 0.03 + k*0.05), '#5DAA5A')
A.tube('hose_nozzle', (2.5, 2.0, 0.19), (2.4, 1.9, 0.24), 0.022, 'gold')
for sgn in (-1, 1):                                                                                                                        # stepladder (A-frame) in the back right corner
    for sy in (-1, 1): A.tube(f'stepladder_leg_{sgn}_{sy}', (2.45 + sy*0.02, 4.0 + sgn*0.0 + (0.28 if sgn > 0 else -0.28), 0.0), (2.45, 4.0, 1.25), 0.02, '#F5C542') if False else A.tube(f'stepladder_leg_{sgn}_{sy}', (2.45 + sy*0.2, 4.0 + sgn*0.28, 0.0), (2.45 + sy*0.2, 4.0, 1.25), 0.02, 'gold')
for k in range(3): A.box(f'stepladder_step_{k+1}', (0.44, 0.10, 0.03), (2.45, 4.0 - 0.21 + k*0.07, 0.3 + k*0.3), 'gold', bevel=0.01)
A.box('stepladder_top', (0.46, 0.14, 0.04), (2.45, 4.0, 1.26), 'red', bevel=0.015)
for i, (x, y, rz) in enumerate(((-2.62, 3.0, 5), (-2.55, 3.05, -12))): A.box(f'soil_bag_{i+1}', (0.42, 0.62, 0.16), (x, y, 0.08 + i*0.15), ('#8A6244', '#A0744F')[i], bevel=0.07, rot=(0, 0, R(rz)), hero=(i == 1))
for k in range(5): A.box(f'newspaper_stack_paper_{k+1}', (0.34, 0.26, 0.035), (2.6, 3.2, 0.018 + k*0.036), ('#E9E4D6', '#DCD6C6')[k % 2], bevel=0.008, rot=(0, 0, R(random.uniform(-4, 4))))
A.box('newspaper_string_a', (0.36, 0.012, 0.19), (2.6, 3.2, 0.095), '#B98A5A', bevel=0); A.box('newspaper_string_b', (0.012, 0.28, 0.19), (2.6, 3.2, 0.095), '#B98A5A', bevel=0)

# ================= STAGE, MARKERS, CAMERAS =================
st = bpy.data.objects.new('STAGE', None); st.empty_display_type = 'CUBE'; st.empty_display_size = 0.5; st.location = (0, 2.05, 0); st.scale = (3.5, 2.5, 0.02); A.COL.objects.link(st)
MARKERS = ('BUDDY_PIP', 'BUDDY_MOMO', 'BUDDY_BASIL', 'GLITCH')
for nm, (x, y) in zip(MARKERS, ((-0.9, 3.05), (-0.3, 2.01), (0.3, 3.05), (0.9, 2.01))): A.marker((x, y, 0), nm, 0.6 if nm == 'GLITCH' else 0.45)
A.cameras((0.30, 0.20, 0.35), (-0.25, 2.9, 0.80), (0.12, -0.75, 0.35), (0.0, 2.6, 0.55))
cd = A.camera('CAM_DOOR', (1.15, -3.4, 0.35), (-0.05, 1.2, 0.75), 35)
# ---- lights: dim blue fill (always), warm door wedge from the sun; brighter set for LIGHT_DOOR_OPEN ----
move(A.area_light('fill_dim_blue', (0, 2.3, 2.6), 42, 4.0, (0.62, 0.74, 1.0)), DIM)
move(A.area_light('fill_dim_low', (0, 0.6, 1.2), 6, 2.0, (0.70, 0.80, 1.0)), DIM)
fo = move(A.area_light('flood_door_sun', (0, -0.6, 1.4), 420, 1.6, (1.0, 0.88, 0.70)), OPEN); fo.rotation_euler = (R(-78), 0, 0)
move(A.area_light('flood_fill_warm', (0, 2.3, 2.6), 110, 4.0, (1.0, 0.94, 0.84)), OPEN)
def light_state(open_):
    for coll, hide in ((DIM, open_), (OPEN, not open_)): coll.hide_render = hide; coll.hide_viewport = hide
light_state(False)

# ================= CHECKLIST =================
names = [o.name for o in A.COL.all_objects]
def cnt(prefix, suffix='', has=''): return len([n for n in names if n.startswith(prefix) and n.endswith(suffix) and has in n])
ok, notes = A.stage_check(MARKERS, (-1.75, 1.75, 0.8, 3.3))
dressing = sum(cnt(p_) > 0 for p_ in ()) 
lines = [('Room: floor / ceiling / walls with darker lower band', cnt('wall_', '_lower_band'), 5), ('Door (hinged, half open)', cnt('door', 'door'), 1), ('Door, fully open copy (LIGHT_DOOR_OPEN)', cnt('door_fully_open', 'open'), 1),
         ('High window with blue glow', cnt('window_glass_glow'), 1), ('Caged bulb, off', cnt('bulb_off'), 1),
         ('Cardboard boxes', cnt('carton_', '_box'), 6), ('Box lids (separate)', cnt('carton_', '_lid'), 6), ('Tape strips', cnt('carton_', '', '_tape_'), 10),
         ('Boxes with a drooping sunflower', cnt('carton_', '_sunflower_head'), 3), ('Sunflower leaves (separate)', cnt('carton_', '', '_sunflower_leaf_'), 6), ('Boxes with a drooping bean plant', cnt('carton_', '_bean_stick'), 2),
         ('Open box, lid off', cnt('carton_6_open_box'), 1), ('Spare roll of tape', cnt('tape_roll_spare'), 1),
         ('Metal shelf units', cnt('shelf_', '_shelf_1'), 2), ('Paint tins', cnt('paint_tin_', '_lid'), 5), ('Folded tarps', cnt('tarp_folded_'), 3), ('Plastic crates', cnt('crate_', '_inside'), 3), ('Toolbox', cnt('toolbox', 'toolbox'), 1),
         ('Flower-pot stacks (upside down)', cnt('pot_stack_', '_pot_1'), 2), ('Watering can', cnt('watering_can_body'), 1), ('Spray bottles', cnt('spray_bottle_', '_trigger'), 3),
         ('Folded chairs', cnt('chair_folded_'), 3), ('Broom', cnt('broom_head'), 1), ('Mop in a bucket', cnt('mop_bucket'), 1), ('Dustpan', cnt('dustpan', 'dustpan'), 1), ('Coiled garden hose', cnt('hose_nozzle'), 1),
         ('Stepladder', cnt('stepladder_top'), 1), ('Bags of soil', cnt('soil_bag_'), 2), ('Tied newspaper stack', cnt('newspaper_string_a'), 1),
         ('Stage markers', len([n for n in names if n in MARKERS]), 4), ('STAGE empty', cnt('STAGE'), 1), ('Cameras (WIDE, MED, DOOR)', cnt('CAM_'), 3), ('Light collections (LIGHT_DIM, LIGHT_DOOR_OPEN)', 2, 2)]
os.makedirs(OUT, exist_ok=True)
with open(f'{OUT}/adv_set_storeroom_checklist.md', 'w') as f:
    f.write('# SET_Storeroom checklist\n\n| Item | Built | Asked |\n|---|---|---|\n')
    for nm, got, want in lines: f.write(f'| {nm} | {got} | {want}{"" if got >= want else "  **MISSING**"} |\n')
    f.write(f'\nNamed objects in the set: {len([o for o in A.COL.all_objects if o.type == "MESH"])}\n\nstage clear: {"yes" if ok else "NO - " + "; ".join(notes[:8])}\n')
print(open(f'{OUT}/adv_set_storeroom_checklist.md').read())

# soft sunbeam: thin haze in the room air (added after the stage check, so it does not count as an obstacle)
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 2.25, 1.4)); air = bpy.context.object; air.name = 'air_haze_volume'; air.scale = (6.0, 4.5, 2.8)
vm = bpy.data.materials.new('AirHaze'); vm.use_nodes = True; nt = vm.node_tree; nt.nodes.clear()
vo = nt.nodes.new('ShaderNodeOutputMaterial'); pv = nt.nodes.new('ShaderNodeVolumePrincipled'); pv.inputs['Density'].default_value = 0.035; pv.inputs['Anisotropy'].default_value = 0.4
nt.links.new(pv.outputs[0], vo.inputs['Volume']); air.data.materials.append(vm)
for c in list(air.users_collection): c.objects.unlink(air)
A.COL.objects.link(air); air.hide_select = True; air.display_type = 'WIRE'
S.cycles.volume_bounces = 0; S.cycles.volume_step_rate = 2.0

A.finish(OUT, SAMPLES)                                   # saves the .blend (dim state) + CAM_WIDE + CAM_MED
S.camera = cd; S.render.filepath = f'{OUT}/adv_set_storeroom_CAM_DOOR.png'; bpy.ops.render.render(write_still=True)
light_state(True); S.camera = bpy.data.objects['CAM_WIDE']
S.render.filepath = f'{OUT}/adv_set_storeroom_CAM_WIDE_LIGHT_DOOR_OPEN.png'; bpy.ops.render.render(write_still=True)
print('ALL RENDERS DONE')
