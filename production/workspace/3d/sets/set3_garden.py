# Set 3: SET_Garden - the community garden beside the void deck on Nature Trail Day (S1 EP2, base for EP3).
# Garden 24 x 18 m (x -12..12, y -9..9). Trail starts at the south (x 0, y -9), loops round and links 3 stops:
#   STAGE_POND (5x3) south of the pond, STAGE_LOG (5x3) in the sunny patch, STAGE_SHED (4x3) in front of the shed.
# Each stage camera stands south of its stage looking north; the strip between camera and stage is kept empty.
# Usage: python3 set3_garden.py OUTDIR [samples]
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import adv_common as A, bpy
from mathutils import Vector
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 40
random.seed(11); R = math.radians
A.new_set('Garden', 'garden')
S = bpy.context.scene
sun = bpy.data.objects['SUN']; sun.data.energy = 3.4; sun.data.angle = R(4)       # bright mid-morning sun from the upper left
sun.rotation_euler = Vector((0.62, 0.22, -0.78)).to_track_quat('-Z', 'Y').to_euler()
S.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.95

def leaf(name, loc, size, rot, col='leaf', long=0.5, thick=0.10):
    l = A.ball(name, 1.0, loc, col, scale=(size, size*long, size*thick)); l.rotation_euler = rot; return l
def flat_mat(name, hexc, rough):
    m = bpy.data.materials.new(name); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = A.rgb(hexc); p.inputs['Roughness'].default_value = rough; return m

# ================= GROUND, SKY, BACKGROUND =================
A.plane('lawn', (900, 900), (0, 0, -0.02), 'grass')
for i, (x, y, z, sc) in enumerate(((-120, 330, 95, 1.0), (40, 360, 110, 1.3), (190, 300, 88, 0.9), (-260, 280, 120, 1.1))):   # 3-4 soft white clouds
    c0 = A.ball(f'cloud_{i+1}_puff_1', 16*sc, (x, y, z), '#FFFFFF', scale=(1.6, 1, 0.55))
    for k, (dx, dz, r) in enumerate(((-20, -3, 11), (21, -2, 12), (4, 6, 12))): A.parent(A.ball(f'cloud_{i+1}_puff_{k+2}', r*sc, (x + dx*sc, y, z + dz*sc), '#FFFFFF', scale=(1.4, 1, 0.6)), c0)
    for o in [c0] + list(c0.children): o.visible_shadow = False
for nm, x, y, w, fl, wall, stripe, rz in (('1', -70, 250, 62, 14, '#F4EAD0', '#E8846B', -96), ('2', 30, 290, 70, 16, '#F7D9C4', '#6FA8DC', -88), ('3', 120, 240, 56, 12, '#DDEBD0', '#F5C542', -80)):
    A.hdb_block(nm, x, y, w, fl, wall, stripe, rz)
# the void deck edge on the east side: pillars, ceiling slab, block above
vf = A.box('voiddeck_floor_terrazzo', (10, 22, 0.16), (17.2, 0, -0.06), 'terrazzo', bevel=0.02); vf.data.materials.clear(); vf.data.materials.append(A.terrazzo())
A.box('voiddeck_ceiling_slab', (10, 22, 0.25), (17.2, 0, 3.325), 'white', bevel=0.03); A.box('voiddeck_block_above', (10, 22, 12), (17.2, 0, 9.45), '#F1E7CF', bevel=0.05)
for i, y in enumerate((-8.8, -4.4, 0, 4.4, 8.8)):
    A.box(f'voiddeck_pillar_{i+1}_lower', (0.6, 0.6, 1.6), (12.7, y, 0.8), '#F3E9D2', bevel=0.05); A.box(f'voiddeck_pillar_{i+1}_upper', (0.6, 0.6, 1.6), (12.7, y, 2.4), '#BFDDF2', bevel=0.05)
    A.box(f'voiddeck_pillar_{i+1}_skirting', (0.63, 0.63, 0.07), (12.7, y, 0.035), 'navy', bevel=0.01)

# ================= THE TRAIL: 2 m wide, warm grey pavers with grass gaps, a closed loop =================
CTRL = [(0, -8.6), (0, -6.4), (-2.2, -4.2), (-3.2, -1.2), (-2.6, 1.8), (-0.6, 3.6), (2.0, 4.1), (4.6, 3.6), (5.6, 1.4), (5.5, -1.6), (4.4, -4.2), (2.2, -5.9), (0.6, -6.9)]
def catmull(p0, p1, p2, p3, t):
    return 0.5*((2*p1) + (-p0 + p2)*t + (2*p0 - 5*p1 + 4*p2 - p3)*t*t + (-p0 + 3*p1 - 3*p2 + p3)*t*t*t)
PTS = [Vector(p) for p in CTRL]; path = []
for i in range(1, len(PTS) - 1):
    p0, p1, p2, p3 = PTS[i-1], PTS[i], PTS[i+1], PTS[min(i+2, len(PTS)-1)]
    path += [catmull(p0, p1, p2, p3, k/12) for k in range(12)]
path = [PTS[0] + (PTS[1] - PTS[0])*k/8 for k in range(8)] + path + [PTS[-1]]
def pave(name, pts, width=2.0, step=0.52):
    objs = []; acc = 0.0; n = 0
    for a, b in zip(pts[:-1], pts[1:]):
        seg = (b - a).length; acc += seg
        if acc < step: continue
        acc = 0.0; t = (b - a).normalized(); nrm = Vector((-t.y, t.x)); ang = math.atan2(t.y, t.x); n += 1
        for k in (-1, 1):
            c = a + nrm*k*width*0.25
            objs.append(A.box(f'{name}_paver_{n}_{k}', (step - 0.07, width/2 - 0.07, 0.05), (c.x, c.y, 0.012), ('#CFC6B6', '#C5BBAA', '#D6CEC0')[(n + k) % 3], bevel=0.012, rot=(0, 0, ang)))
    return objs
pv = pave('trail', path)
def spur(name, a, b): return pave(name, [Vector(a) + (Vector(b) - Vector(a))*k/10 for k in range(11)], width=1.5, step=0.5)
sp = spur('spur_pond', (-2.9, -3.2), (-3.9, -3.6)) + spur('spur_log', (1.5, 4.1), (1.5, 4.85)) + spur('spur_shed', (5.6, -1.5), (6.55, -1.5))
print('pavers', len(pv), 'spur pavers', len(sp))

# ================= STOP 1: THE POND =================
PX, PY = -7.4, -0.6
water = A.cyl('pond_water', 1.75, 0.06, (PX, PY, 0.03), '#4FA3E0', bevel=0.01, verts=48); water.data.materials.clear(); water.data.materials.append(flat_mat('Toon_Water', '#4FA3E0', 0.06))
for k in range(18):
    a = k*2*math.pi/18; A.ball(f'pond_edge_stone_{k+1:02d}', 0.22, (PX + math.cos(a)*1.86, PY + math.sin(a)*1.86, 0.07), ('#BDB7AB', '#A9A397', '#C9C3B8')[k % 3], scale=(1.25, 0.9, 0.62), hero=(k % 6 == 0)).rotation_euler.z = a + math.pi/2
for k, (a, r) in enumerate(((0.3, 0.9), (1.2, 1.2), (2.1, 0.6), (2.9, 1.25), (3.8, 0.85), (4.5, 1.3), (5.3, 0.5), (5.9, 1.2))):
    lp = A.cyl(f'pond_lily_pad_{k+1}', 0.24 + 0.05*(k % 3), 0.02, (PX + math.cos(a)*r, PY + math.sin(a)*r, 0.07), ('#4E9E4A', '#63B35A')[k % 2], bevel=0.006, verts=20)
for k, (a, r) in enumerate(((1.25, 1.2), (4.55, 1.3))):
    lx, ly = PX + math.cos(a)*r, PY + math.sin(a)*r; c = A.ball(f'pond_lotus_{k+1}_centre', 0.05, (lx, ly, 0.16), 'gold')
    for j in range(7):
        b = j*2*math.pi/7; pt = leaf(f'pond_lotus_{k+1}_petal_{j+1}', (lx + math.cos(b)*0.09, ly + math.sin(b)*0.09, 0.15), 0.10, (0, R(-40), b), '#F6A6C1', long=0.55, thick=0.3); A.parent(pt, c)
for k in range(6):       # small plank bridge across the east side of the pond
    A.box(f'pond_bridge_plank_{k+1}', (0.34, 1.0, 0.05), (PX + 0.45 + k*0.37 - 0.9 + 1.35, PY + 1.05, 0.20 + 0.07*math.sin(k/5*math.pi)), 'wood', bevel=0.015, rot=(0, R(-12 + 24*k/5) * -1, 0), hero=(k == 0))
for sy in (-1, 1): A.tube(f'pond_bridge_beam_{"S" if sy < 0 else "N"}', (PX + 0.75, PY + 1.05 + sy*0.42, 0.10), (PX + 2.95, PY + 1.05 + sy*0.42, 0.10), 0.05, '#9C7448')
# big terracotta pot (Basil sits in it) and a watering can, at the back edge of STAGE_POND
POT = (-4.45, -2.55)
A.cyl('basil_pot', 0.40, 0.60, (POT[0], POT[1], 0.30), '#C96F4A', bevel=0.05, hero=True); A.torus('basil_pot_rim', 0.40, 0.05, (POT[0], POT[1], 0.60), '#D98562')
A.cyl('basil_pot_soil', 0.34, 0.02, (POT[0], POT[1], 0.585), 'soil', bevel=0)
wc = A.cyl('watering_can_body', 0.13, 0.26, (POT[0] + 0.72, POT[1] + 0.1, 0.13), '#5DAA5A', bevel=0.03, hero=True)
A.tube('watering_can_spout', (POT[0] + 0.83, POT[1] + 0.1, 0.09), (POT[0] + 1.10, POT[1] + 0.1, 0.29), 0.022, '#5DAA5A'); A.torus('watering_can_handle', 0.09, 0.015, (POT[0] + 0.58, POT[1] + 0.1, 0.15), '#4A9248', rot=(R(90), 0, 0))

# ================= STOP 2: THE MUSHROOM LOG, IN THE HOT SUN =================
LX, LY = 1.5, 8.35
def bark():
    m = bpy.data.materials.new('Toon_Bark'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; p = nt.nodes['Principled BSDF']; p.inputs['Roughness'].default_value = 0.6
    tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.2, 9, 9); L(tc.outputs['Object'], mp.inputs['Vector'])
    nz = N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3.0; L(mp.outputs['Vector'], nz.inputs['Vector'])
    ramp = N('ShaderNodeMapRange'); ramp.inputs['From Min'].default_value = 0.42; ramp.inputs['From Max'].default_value = 0.58; L(nz.outputs['Fac'], ramp.inputs['Value'])
    mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.inputs['A'].default_value = A.rgb('#A9794C'); mix.inputs['B'].default_value = A.rgb('#8C6038'); L(ramp.outputs['Result'], mix.inputs['Factor'])
    L(mix.outputs['Result'], p.inputs['Base Color']); bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.5; L(nz.outputs['Fac'], bp.inputs['Height']); L(bp.outputs['Normal'], p.inputs['Normal']); return m
log = A.cyl('mushroom_log', 0.25, 2.5, (LX, LY, 0.27), '#A9794C', bevel=0.04, rot=(0, R(90), 0), hero=True); log.data.materials.clear(); log.data.materials.append(bark())
A.cyl('mushroom_log_cut_end', 0.21, 0.02, (LX - 1.255, LY, 0.27), '#E3C89A', bevel=0, rot=(0, R(90), 0)); A.torus('mushroom_log_ring', 0.12, 0.008, (LX - 1.27, LY, 0.27), '#B98A5A', rot=(0, R(90), 0))
for k in range(9):       # the crumbly broken end
    a = k*2*math.pi/9; A.cone(f'mushroom_log_broken_bit_{k+1}', 0.09, 0.01, 0.16 + 0.10*(k % 3), (LX + 1.30, LY + math.cos(a)*0.15, 0.27 + math.sin(a)*0.15), '#C79A63', rot=(0, R(90), 0), verts=6)
for k in range(5): A.ball(f'mushroom_log_crumb_{k+1}', 0.04 + 0.01*(k % 2), (LX + 1.5 + 0.12*k, LY - 0.25 + 0.13*(k % 3), 0.03), '#B98A5A', scale=(1, 1, 0.6))
for k, (dx, ang, s_) in enumerate(((-0.85, 20, 1.0), (-0.5, -25, 0.8), (-0.1, 35, 1.1), (0.25, -10, 0.9), (0.6, 30, 0.75), (0.9, -30, 1.0))):   # 6 small brown mushrooms
    a = R(ang); base = Vector((LX + dx, LY - math.sin(a)*0.25, 0.27 + math.cos(a)*0.25)); up = Vector((0, -math.sin(a), math.cos(a)))
    st = A.tube(f'mushroom_{k+1}_stem', base, base + up*0.10*s_, 0.022*s_, '#EFE3CC'); cap = A.ball(f'mushroom_{k+1}_cap', 0.075*s_, base + up*0.115*s_, '#9A6A44', scale=(1, 1, 0.6), hero=(k == 2))
    cap.rotation_euler = up.to_track_quat('Z', 'Y').to_euler(); A.set_origin(st, base); A.parent(cap, st)
A.cyl('soil_patch_under_log', 1.7, 0.02, (LX, LY, 0.008), '#5E4630', bevel=0, verts=32).scale = (1, 0.42, 1)
for k in range(10): leaf(f'dead_leaf_{k+1:02d}', (LX - 1.5 + 0.33*k, LY - 0.42 - 0.08*(k % 3), 0.03), 0.09, (R(random.uniform(-15, 15)), 0, random.uniform(0, 3)), ('#A56A3A', '#8C5A2E', '#C08A4A')[k % 3], long=0.6, thick=0.12)
A.ball('moss_stone', 0.38, (4.55, 8.1, 0.2), '#A9A397', scale=(1.2, 0.95, 0.62), hero=True); A.ball('moss_stone_moss_patch', 0.30, (4.5, 8.08, 0.33), '#63C24A', scale=(1.15, 0.9, 0.42))

# ================= STOP 3: THE DARK MUSHROOM SHED =================
SX, SY = 8.6, 2.2          # shed 2.5 m wide (x) x 2 m deep (y); the door faces south, toward its stage
GREENP, GREEND = '#A9D8A0', '#8CC283'
A.box('shed_floor', (2.5, 2.0, 0.08), (SX, SY, 0.04), '#8A7A66', bevel=0.02)
A.box('shed_wall_back', (2.5, 0.08, 2.0), (SX, SY + 0.96, 1.0), GREENP, bevel=0.02); A.box('shed_wall_left', (0.08, 2.0, 2.0), (SX - 1.21, SY, 1.0), GREENP, bevel=0.02, hero=True); A.box('shed_wall_right', (0.08, 2.0, 2.0), (SX + 1.21, SY, 1.0), GREENP, bevel=0.02, hero=True)
A.box('shed_wall_front_left', (0.75, 0.08, 2.0), (SX - 0.875, SY - 0.96, 1.0), GREENP, bevel=0.02); A.box('shed_wall_front_right', (0.75, 0.08, 2.0), (SX + 0.875, SY - 0.96, 1.0), GREENP, bevel=0.02)
A.box('shed_wall_front_top', (1.0, 0.08, 0.25), (SX, SY - 0.96, 1.875), GREENP, bevel=0.02)
for k in range(9): A.box(f'shed_plank_line_front_{k+1}', (0.012, 0.012, 1.95), (SX - 1.2 + k*0.3, SY - 1.005, 1.0), GREEND, bevel=0) if abs(-1.2 + k*0.3) > 0.52 else None
for k in range(7):
    for sxx in (-1, 1): A.box(f'shed_plank_line_side_{k+1}_{"L" if sxx < 0 else "R"}', (0.012, 0.012, 1.95), (SX + sxx*1.255, SY - 0.9 + k*0.3, 1.0), GREEND, bevel=0)
dk = flat_mat('ShedDarkInside', '#2F3B33', 0.9)
for nm, size, loc in (('shed_dark_back', (2.3, 0.02, 1.9), (SX, SY + 0.90, 1.0)), ('shed_dark_left', (0.02, 1.8, 1.9), (SX - 1.15, SY, 1.0)), ('shed_dark_right', (0.02, 1.8, 1.9), (SX + 1.15, SY, 1.0)), ('shed_dark_ceiling', (2.3, 1.8, 0.02), (SX, SY, 1.97))):
    o = A.box(nm, size, loc, '#2F3B33', bevel=0); o.data.materials.clear(); o.data.materials.append(dk)
A.box('shed_roof', (2.9, 2.5, 0.10), (SX, SY, 2.27), '#7A5A44', bevel=0.03, rot=(R(11), 0, 0), hero=True)
door = A.box('shed_door', (0.98, 0.05, 1.72), (SX, SY - 0.99, 0.89), '#C9E8C0', bevel=0.02); A.set_origin(door, (SX - 0.49, SY - 0.99, 0.03))
A.parent(A.ball('shed_door_knob', 0.035, (SX + 0.38, SY - 1.03, 0.9), 'gold'), door); door.rotation_euler.z = R(-55)     # half open, hinge on the left
for k in range(3): A.cyl(f'shed_inside_mushroom_tray_{k+1}', 0.16, 0.10, (SX - 0.6 + k*0.6, SY + 0.5, 0.13), '#6B5A48', bevel=0.02)
A.area_light('shed_dim_inside_light', (SX, SY, 1.8), 10, 1.2, (0.8, 0.9, 1.0))

# ================= HERO PROPS ALONG THE TRAIL =================
for sgn in (-1, 1): A.cyl(f'start_arch_post_{"L" if sgn < 0 else "R"}', 0.09, 2.7, (sgn*1.45, -7.6, 1.35), 'orange', bevel=0.03, hero=True)
A.tube('start_arch_top_bar', (-1.45, -7.6, 2.72), (1.45, -7.6, 2.72), 0.08, 'orange')
bpy.ops.mesh.primitive_grid_add(x_subdivisions=20, y_subdivisions=4, size=1, location=(0, -7.6, 2.30), rotation=(R(90), 0, 0)); bn = bpy.context.object
bn.scale = (2.5, 0.60, 1); bpy.ops.object.transform_apply(scale=True)
for v in bn.data.vertices: v.co.z += 0.03*math.sin(v.co.x*5)
A._finish(bn, 'start_arch_banner_blank', 'gold', 0, False, True); so = bn.modifiers.new('thick', 'SOLIDIFY'); so.thickness = 0.012
SIGNS = ((-1.25, -5.6, 115), (-4.35, -2.2, 150), (-3.9, 2.4, 60), (0.4, 5.05, 80), (6.75, 2.9, 20), (3.2, -5.9, -150))
for i, (x, y, ang) in enumerate(SIGNS):     # 6 blank trail signposts, arrow-shaped boards (each board its own object)
    A.cyl(f'signpost_{i+1}_post', 0.045, 1.05, (x, y, 0.525), 'wood', bevel=0.015)
    bd = A.box(f'signpost_{i+1}_board', (0.52, 0.04, 0.24), (x, y, 0.92), '#FFF6DC', bevel=0.02, rot=(0, 0, R(ang)), hero=True)
    tipo = Vector((math.cos(R(ang)), math.sin(R(ang)), 0))*0.33
    tp = A.cyl(f'signpost_{i+1}_arrow_tip', 0.15, 0.04, (x + tipo.x, y + tipo.y, 0.92), '#FFF6DC', bevel=0.012, rot=(R(90), R(90) if False else 0, R(ang) + R(90)), verts=3); tp.rotation_euler = (R(90), 0, R(ang) - R(90)); A.parent(tp, bd)
A.box('trail_map_board_frame', (1.3, 0.07, 0.9), (2.05, -7.35, 1.05), 'wood', bevel=0.03, rot=(0, 0, R(-18)), hero=True); A.box('trail_map_panel_blank', (1.14, 0.03, 0.74), (2.04, -7.39, 1.05), '#EAF3E2', bevel=0.015, rot=(0, 0, R(-18)))
for sgn in (-1, 1): A.cyl(f'trail_map_board_leg_{"L" if sgn < 0 else "R"}', 0.04, 0.62, (2.05 + sgn*0.52*math.cos(R(-18)), -7.35 + sgn*0.52*math.sin(R(-18)), 0.31), 'wood', bevel=0.012)
TX, TY = 11.0, -5.6       # small garden table with 4 identical kopi cups (Uncle Lim's scene), beside the void deck edge
A.cyl('kopi_table_top', 0.45, 0.05, (TX, TY, 0.62), '#F4F1E8', bevel=0.02, hero=True); A.cyl('kopi_table_leg', 0.05, 0.6, (TX, TY, 0.30), 'navy', bevel=0.015); A.cyl('kopi_table_foot', 0.26, 0.03, (TX, TY, 0.015), 'navy', bevel=0.01)
for k in range(4):
    a = k*math.pi/2 + 0.4; cx, cy = TX + math.cos(a)*0.24, TY + math.sin(a)*0.24
    A.cyl(f'kopi_cup_{k+1}_saucer', 0.075, 0.012, (cx, cy, 0.652), '#FFFFFF', bevel=0.004, verts=20); cup = A.cyl(f'kopi_cup_{k+1}', 0.05, 0.075, (cx, cy, 0.695), '#FFFFFF', bevel=0.012, verts=20)
    A.cyl(f'kopi_cup_{k+1}_kopi', 0.042, 0.004, (cx, cy, 0.733), '#4B2E1E', bevel=0, verts=20); A.torus(f'kopi_cup_{k+1}_handle', 0.026, 0.008, (cx + math.cos(a)*0.055, cy + math.sin(a)*0.055, 0.695), '#FFFFFF', rot=(R(90), 0, a))

# ================= DRESSING (off the trail and off the stages) =================
A.tree('rain_tree_hero', -9.6, 6.6, 7.2, 'rain')
for i, (x, y, h) in enumerate(((-11.2, -7.3, 4.2), (-11.0, 2.6, 4.8), (6.4, 8.0, 4.4), (10.9, 6.6, 5.0), (3.3, -8.0, 3.8))): A.tree(f'tree_{i+1}', x, y, h)
for i, (x, y, h) in enumerate(((11.2, 0.6, 3.6), (-11.3, -3.2, 3.2))):      # 2 palms
    tr = A.cyl(f'palm_{i+1}_trunk', 0.11, h, (x, y, h/2), '#B08A5E', bevel=0.03)
    for k in range(8):
        a = k*2*math.pi/8; fr = leaf(f'palm_{i+1}_frond_{k+1}', (x + math.cos(a)*0.95, y + math.sin(a)*0.95, h - 0.12), 1.05, (0, R(22), a), '#57A84F', long=0.22, thick=0.06); A.set_origin(fr, (x, y, h)); A.parent(fr, tr)
FX, FY = -3.9, 7.4          # frangipani with white flowers
ft = A.cyl('frangipani_trunk', 0.09, 1.3, (FX, FY, 0.65), '#B7A58E', bevel=0.03)
for k, (a, r) in enumerate(((0.3, 0.55), (2.2, 0.6), (4.3, 0.5), (1.2, 0.2), (5.4, 0.3))):
    bx, by, bz = FX + math.cos(a)*r, FY + math.sin(a)*r, 1.9 + 0.15*(k % 2)
    A.tube(f'frangipani_branch_{k+1}', (FX, FY, 1.25), (bx, by, bz - 0.15), 0.045, '#B7A58E'); A.ball(f'frangipani_leaves_{k+1}', 0.42, (bx, by, bz), '#4E9E4A', scale=(1, 1, 0.6))
    for j in range(3):
        fa = a + j*2.1; fl = A.ball(f'frangipani_flower_{k+1}_{j+1}', 0.075, (bx + math.cos(fa)*0.32, by + math.sin(fa)*0.32, bz + 0.12), '#FFFFFF', scale=(1, 1, 0.45)); A.ball(f'frangipani_flower_{k+1}_{j+1}_centre', 0.028, (bx + math.cos(fa)*0.32, by + math.sin(fa)*0.32, bz + 0.15), 'gold')
HIB = ((-11.3, -0.4), (-10.2, -8.3), (-6.2, 8.4), (8.4, 8.2), (11.3, -8.0), (-0.6, -1.6))
for h, (hx, hy) in enumerate(HIB):          # 6 red hibiscus bushes
    A.ball(f'hibiscus_{h+1}_bush', 0.48, (hx, hy, 0.42), '#4E9E4A', scale=(1.1, 1, 0.85), hero=(h == 5))
    for k in range(5):
        a = k*1.26 + h; A.ball(f'hibiscus_{h+1}_flower_{k+1}', 0.085, (hx + math.cos(a)*0.42, hy + math.sin(a)*0.40, 0.48 + 0.16*math.sin(k*2.1)), 'red', scale=(1, 1, 0.6)); A.ball(f'hibiscus_{h+1}_flower_{k+1}_centre', 0.026, (hx + math.cos(a)*0.49, hy + math.sin(a)*0.47, 0.50 + 0.16*math.sin(k*2.1)), 'gold')
A.box('bougainvillea_hedge', (5.6, 0.7, 0.95), (9.0, 8.75, 0.475), '#4E9E4A', bevel=0.22)
for k in range(16): A.ball(f'bougainvillea_bloom_{k+1:02d}', 0.16 + 0.03*(k % 3), (6.4 + k*0.35, 8.75 - 0.33 + 0.1*(k % 2), 0.55 + 0.33*((k*7) % 3)/2), ('#E85BA8', '#F07CC0', '#D9439A')[k % 3], scale=(1, 0.7, 0.8))
for i, (x, y, L_, ang) in enumerate(((-1.75, 0.2, 2.6, 82), (2.1, 2.75, 2.4, 8), (4.15, -0.3, 2.4, 92), (-1.0, -5.3, 1.8, 135))):     # low hedges along parts of the trail (0.28 m: never block a camera)
    A.box(f'low_hedge_{i+1}', (L_, 0.34, 0.28), (x, y, 0.14), '#5BAE55', bevel=0.11, rot=(0, 0, R(ang)))
for i, (x, y) in enumerate(((-9.9, 0.9), (-5.2, 1.3), (3.9, 7.0), (10.6, 3.9), (-9.3, -2.6))):                                    # clumps of ferns
    for k in range(9):
        a = k*2*math.pi/9; ln = 0.30 + 0.06*(k % 3); fr = leaf(f'fern_clump_{i+1}_frond_{k+1}', (x + math.cos(a)*ln*0.8, y + math.sin(a)*ln*0.8, 0.12 + 0.05*(k % 2)), ln, (0, R(-14 + 28*(k % 2)), a), '#3F9A52', long=0.2); A.set_origin(fr, (x, y, 0.02))
for i, (x, y, col) in enumerate(((1.2, -2.9, 'gold'), (2.9, 0.2, 'orange'), (-0.2, 1.2, '#9B6FD0'))):                              # small flower beds: yellow, orange, purple
    A.cyl(f'flower_bed_{i+1}_soil', 0.62, 0.08, (x, y, 0.04), 'soil', bevel=0.03)
    for k in range(9):
        a = k*2*math.pi/8 if k < 8 else 0; r = 0.40 if k < 8 else 0.0
        A.tube(f'flower_bed_{i+1}_stem_{k+1}', (x + math.cos(a)*r, y + math.sin(a)*r, 0.06), (x + math.cos(a)*r, y + math.sin(a)*r, 0.20), 0.012, '#57A84F'); A.ball(f'flower_bed_{i+1}_flower_{k+1}', 0.075, (x + math.cos(a)*r, y + math.sin(a)*r, 0.22), col, scale=(1, 1, 0.6))
for i, (x, y, veg) in enumerate(((0.3, -3.9, '#57A84F'), (2.6, -2.6, '#7CC46A'))):                                                 # 2 raised wooden planter beds with vegetables
    A.box(f'planter_bed_{i+1}_frame', (1.5, 0.8, 0.28), (x, y, 0.14), 'wood', bevel=0.03, rot=(0, 0, R(28)), hero=True); A.box(f'planter_bed_{i+1}_soil', (1.36, 0.66, 0.03), (x, y, 0.285), 'soil', bevel=0, rot=(0, 0, R(28)))
    for k in range(6):
        u = (-0.5 + (k % 3)*0.5); v = -0.17 + (k // 3)*0.34; px, py = x + u*math.cos(R(28)) - v*math.sin(R(28)), y + u*math.sin(R(28)) + v*math.cos(R(28))
        A.ball(f'planter_bed_{i+1}_vegetable_{k+1}', 0.11, (px, py, 0.36), veg if k % 2 else ('#E0564B' if i else '#F28C28'), scale=(1, 1, 0.8))
def bench(name, x, y, length, rz):
    c, s_ = math.cos(R(rz)), math.sin(R(rz)); A.box(f'{name}_seat', (length, 0.42, 0.08), (x, y, 0.44), 'orange', bevel=0.035, rot=(0, 0, R(rz)), hero=True)
    for sgn in (-1, 1): o = sgn*(length/2 - 0.2); A.box(f'{name}_leg_{"A" if sgn < 0 else "B"}', (0.10, 0.38, 0.40), (x + o*c, y + o*s_, 0.20), 'navy', bevel=0.03, rot=(0, 0, R(rz)))
bench('bench_1', -10.4, -4.9, 1.5, 90); bench('bench_2', -1.9, 8.2, 1.5, 0); bench('bench_3', 3.4, -3.9, 1.4, 118)
A.box('bin_body', (0.5, 0.5, 0.78), (11.3, -3.4, 0.39), '#5DAA5A', bevel=0.06, hero=True); A.box('bin_lid', (0.56, 0.56, 0.07), (11.3, -3.4, 0.815), '#4A9248', bevel=0.03)
A.cyl('tap_post', 0.04, 0.7, (10.5, 2.3, 0.35), '#9AA3AE', bevel=0.012); A.tube('tap_spout', (10.5, 2.3, 0.66), (10.5, 2.1, 0.62), 0.025, '#9AA3AE'); A.ball('tap_handle', 0.045, (10.5, 2.3, 0.73), 'red')
for k in range(4): A.torus(f'tap_hose_coil_{k+1}', 0.22 - k*0.012, 0.028, (10.5, 1.75, 0.03 + k*0.05), '#5DAA5A')
for i, (x, y) in enumerate(((-2.3, -6.9), (6.6, 5.7))):       # 2 lamp posts
    A.cyl(f'lamp_post_{i+1}_pole', 0.05, 2.6, (x, y, 1.3), 'navy', bevel=0.015); gl = A.ball(f'lamp_post_{i+1}_globe', 0.17, (x, y, 2.72), '#FFF6DC'); A.cyl(f'lamp_post_{i+1}_cap', 0.14, 0.05, (x, y, 2.9), 'navy', bevel=0.015)
for k in range(6): A.cyl(f'stepping_stone_{k+1}', 0.22, 0.04, (7.0 + k*0.62, 0.55 + 0.18*math.sin(k*1.7), 0.02), ('#BDB7AB', '#C9C3B8')[k % 2], bevel=0.015, verts=14)
A.box('compost_bin', (0.7, 0.7, 0.75), (10.7, 4.9, 0.375), '#6B5A48', bevel=0.05, hero=True); A.box('compost_bin_lid', (0.76, 0.76, 0.06), (10.7, 4.9, 0.78), '#4E4034', bevel=0.02)
for i, (x, y, z, col) in enumerate(((-0.4, -1.4, 1.05, '#F5C542'), (-10.9, -0.2, 1.2, '#6FA8DC'))):     # butterflies
    bd = A.ball(f'butterfly_{i+1}_body', 0.02, (x, y, z), 'navy', scale=(1, 2.2, 1))
    for sgn in (-1, 1): w = leaf(f'butterfly_{i+1}_wing_{"L" if sgn < 0 else "R"}', (x + sgn*0.05, y, z + 0.02), 0.06, (0, R(-35*sgn), 0), col, long=0.8, thick=0.08); A.set_origin(w, (x, y, z)); A.parent(w, bd)

# ================= STAGES, MARKERS, CAMERAS =================
M_POND, R_POND = A.stage('POND', -6.5, -4.4, 5, 3, 'POND'); M_LOG, R_LOG = A.stage('LOG', 1.5, 6.4, 5, 3, 'LOG'); M_SHED, R_SHED = A.stage('SHED', 8.6, -1.5, 4, 3, 'SHED')
A.camera('CAM_WIDE', (0.35, -11.6, 0.35), (-1.2, 0.5, 2.3), 24).data.clip_end = 2000
A.camera('CAM_POND', (-6.5, -9.2, 0.35), (-6.4, -3.4, 0.62), 35).data.clip_end = 2000
A.camera('CAM_LOG', (1.5, 0.75, 0.35), (1.5, 7.0, 0.62), 35).data.clip_end = 2000
A.camera('CAM_SHED', (8.6, -7.3, 0.35), (8.6, -0.6, 0.72), 35).data.clip_end = 2000

# ================= CHECKLIST =================
names = [o.name for o in A.COL.all_objects]
def cnt(prefix, suffix='', has=''): return len([n for n in names if n.startswith(prefix) and n.endswith(suffix) and has in n])
checks = [A.stage_check(M_POND, R_POND, ('CAM_POND',)), A.stage_check(M_LOG, R_LOG, ('CAM_LOG',)), A.stage_check(M_SHED, R_SHED, ('CAM_SHED',))]
ok = all(c[0] for c in checks); notes = sum((c[1] for c in checks), [])
dressing = sum(cnt(p_, s_) for p_, s_ in (('rain_tree_hero', '_trunk'), ('tree_', '_trunk'), ('palm_', '_trunk'), ('frangipani_trunk', ''), ('hibiscus_', '_bush'), ('bougainvillea_hedge', ''), ('low_hedge_', ''), ('flower_bed_', '_soil'),
                                         ('planter_bed_', '_frame'), ('bench_', '_seat'), ('bin_body', ''), ('tap_post', ''), ('lamp_post_', '_pole'), ('stepping_stone_', ''), ('compost_bin', 'bin'), ('butterfly_', '_body'))) + 5
lines = [('Trail pavers (2 m wide loop)', len(pv), 100), ('Stage spur paths (1.5 m)', 3, 3), ('Stages (POND, LOG, SHED)', cnt('STAGE_'), 3), ('Stage markers (4 per stage)', cnt('BUDDY_') + cnt('GLITCH_'), 12),
         ('Pond water', cnt('pond_water'), 1), ('Lily pads', cnt('pond_lily_pad_'), 8), ('Pink lotus flowers', cnt('pond_lotus_', '_centre'), 2), ('Pond stone edge stones', cnt('pond_edge_stone_'), 12), ('Plank bridge planks', cnt('pond_bridge_plank_'), 5),
         ('Fallen log', cnt('mushroom_log', 'log'), 1), ('Mushrooms on the log', cnt('mushroom_', '_cap'), 6), ('Soil patch + dead leaves', cnt('dead_leaf_'), 6), ('Mossy stone with moss patch', cnt('moss_stone_moss_patch'), 1),
         ('Shed (walls, roof)', cnt('shed_roof'), 1), ('Shed door (hinged, half open)', cnt('shed_door', 'door'), 1), ('Start arch with blank banner', cnt('start_arch_banner_blank'), 1), ('Blank trail signposts', cnt('signpost_', '_board'), 6),
         ('Big terracotta pot for Basil', cnt('basil_pot', 'pot'), 1), ('Watering can', cnt('watering_can_body'), 1), ('Trail-map board (blank)', cnt('trail_map_panel_blank'), 1), ('Kopi table', cnt('kopi_table_top'), 1), ('Identical kopi cups', cnt('kopi_cup_', '_kopi'), 4),
         ('Rain tree (hero)', cnt('rain_tree_hero_trunk'), 1), ('Smaller rounded trees', cnt('tree_', '_trunk'), 5), ('Palms', cnt('palm_', '_trunk'), 2), ('Frangipani with white flowers', cnt('frangipani_trunk'), 1),
         ('Red hibiscus bushes', cnt('hibiscus_', '_bush'), 6), ('Bougainvillea hedge (pink)', cnt('bougainvillea_hedge'), 1), ('Low hedges', cnt('low_hedge_'), 3), ('Fern clumps', 5, 3), ('Flower beds (yellow, orange, purple)', cnt('flower_bed_', '_soil'), 3),
         ('Raised planter beds with vegetables', cnt('planter_bed_', '_frame'), 2), ('Benches', cnt('bench_', '_seat'), 3), ('Bin', cnt('bin_body'), 1), ('Tap with coiled hose', cnt('tap_post'), 1), ('Lamp posts', cnt('lamp_post_', '_pole'), 2),
         ('Stepping stones', cnt('stepping_stone_'), 4), ('Compost bin', cnt('compost_bin', 'bin'), 1), ('Butterflies', cnt('butterfly_', '_body'), 1), ('Dressing objects in total', dressing, 40),
         ('Void deck edge pillars', cnt('voiddeck_pillar_', '_lower'), 3), ('HDB blocks', cnt('hdb_', '_block'), 3), ('Clouds', cnt('cloud_', '_puff_1'), 3), ('Cameras (WIDE, POND, LOG, SHED)', cnt('CAM_'), 4)]
os.makedirs(OUT, exist_ok=True)
with open(f'{OUT}/adv_set_garden_checklist.md', 'w') as f:
    f.write('# SET_Garden checklist\n\n| Item | Built | Asked |\n|---|---|---|\n')
    for nm, got, want in lines: f.write(f'| {nm} | {got} | {want}{"" if got >= want else "  **MISSING**"} |\n')
    f.write(f'\nNamed objects in the set: {len([o for o in A.COL.all_objects if o.type == "MESH"])}\n\nstages clear: {"yes" if ok else "NO - " + "; ".join(notes[:10])}\n')
print(open(f'{OUT}/adv_set_garden_checklist.md').read())
# merge the pavers into two objects now that they are counted (keeps the file light)
for group, nm in ((pv, 'trail_pavers'), (sp, 'stage_spur_pavers')):
    bpy.context.view_layer.update()
    for o in group: bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.modifier_apply(modifier='Bevel'); o.select_set(False)
    # keep each paver's own shade: bake the object colour into a colour attribute read by a small material
    for o in group:
        ca = o.data.color_attributes.new('shade', 'FLOAT_COLOR', 'POINT')
        for d in ca.data: d.color = o.color
    j = A.join(nm, group); pm = bpy.data.materials.get('Toon_Pavers')
    if not pm:
        pm = bpy.data.materials.new('Toon_Pavers'); pm.use_nodes = True; nt = pm.node_tree; at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'shade'
        nt.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.6; nt.links.new(at.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    j.data.materials.clear(); j.data.materials.append(pm)
A.finish_cams(OUT, ('CAM_WIDE', 'CAM_POND', 'CAM_LOG', 'CAM_SHED'), SAMPLES)
