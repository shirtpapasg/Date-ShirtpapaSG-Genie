# Set 4: SET_GardenShow - the estate's Garden Show lawn beside the void deck (S1 EP3).
# Lawn 22 x 16 m (x -11..11, y -8..8). The trees, HDB blocks, clouds, void deck edge and mushroom shed are
# APPENDED from adv_set_garden.blend, so the estate matches Set 3 exactly.
# Stages: STAGE_BEDS (4x3) between and in front of the two show beds; STAGE_JUDGES (4x3) in front of the judges' table.
# Light options (collections): LIGHT_AFTERNOON (default) and LIGHT_5PM (warmer, lower).
# Usage: python3 set4_gardenshow.py OUTDIR [samples]
import sys, os, math, random
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import adv_common as A, bpy
from mathutils import Vector
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 40
random.seed(21); R = math.radians
A.new_set('GardenShow', 'gardenshow')
S = bpy.context.scene
S.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.9

# ---- two light options ----
AFT = bpy.data.collections.new('LIGHT_AFTERNOON'); PM5 = bpy.data.collections.new('LIGHT_5PM'); A.COL.children.link(AFT); A.COL.children.link(PM5)
def move(ob, coll):
    for c in list(ob.users_collection): c.objects.unlink(ob)
    coll.objects.link(ob); return ob
sun = bpy.data.objects['SUN']; sun.name = 'SUN_AFTERNOON'; sun.data.energy = 3.2; sun.data.color = (1.0, 0.90, 0.72); sun.data.angle = R(5)      # warm, slightly golden, from the right
sun.rotation_euler = Vector((-0.62, 1.0, -0.78)).to_track_quat('-Z', 'Y').to_euler(); move(sun, AFT)
s5 = bpy.data.lights.new('SUN_5PM', 'SUN'); s5.energy = 2.8; s5.color = (1.0, 0.78, 0.52); s5.angle = R(6)
o5 = bpy.data.objects.new('SUN_5PM', s5); o5.rotation_euler = Vector((-0.70, 1.0, -0.42)).to_track_quat('-Z', 'Y').to_euler(); PM5.objects.link(o5)
move(A.area_light('fill_5pm_warm', (0, -6, 6), 900, 14, (1.0, 0.85, 0.7)), PM5).rotation_euler = (R(50), 0, 0)
def light_state(pm):
    for coll, hide in ((AFT, pm), (PM5, not pm)): coll.hide_render = hide; coll.hide_viewport = hide
light_state(False)

# ================= ESTATE, appended from SET_Garden =================
A.plane('lawn', (900, 900), (0, 0, -0.02), 'grass')
SRC = os.path.join(HERE, 'out', 'adv_set_garden.blend'); PRE = ('shed_', 'voiddeck_', 'hdb_', 'rain_tree_hero', 'tree_', 'palm_', 'cloud_')
with bpy.data.libraries.load(SRC) as (src, dst): dst.objects = [n for n in src.objects if n.startswith(PRE)]
for o in dst.objects:
    A.COL.objects.link(o)
    if 'hero' in o: del o['hero']
for m in list(bpy.data.materials):
    base = bpy.data.materials.get(m.name.split('.')[0])
    if '.' in m.name and base and base is not m: m.user_remap(base)
print('appended from SET_Garden:', len(dst.objects))
SX, SY = 9.0, 2.2      # the shed's place (as in SET_Garden); its door faces south

def leaf(name, loc, size, rot, col='leaf', long=0.5, thick=0.10):
    l = A.ball(name, 1.0, loc, col, scale=(size, size*long, size*thick)); l.rotation_euler = rot; return l
TAGS = [0]
def tag(x, y, z):       # blank name tag on a stick, one in every pot
    TAGS[0] += 1; n = TAGS[0]
    A.tube(f'name_tag_{n:02d}_stick', (x, y, z), (x, y, z + 0.16), 0.006, 'wood'); A.box(f'name_tag_{n:02d}_blank', (0.09, 0.008, 0.06), (x, y, z + 0.18), '#FFFFFF', bevel=0.004)
def pot(name, x, y, z0, r=0.17, h=0.26, col='#C96F4A', hero=False, water=False):
    A.cyl(f'{name}_pot', r, h, (x, y, z0 + h/2), col, bevel=0.035, hero=hero)
    A.cyl(f'{name}_{"water" if water else "soil"}', r*0.86, 0.03, (x, y, z0 + h - 0.005), '#5FA8E0' if water else 'soil', bevel=0)
    tag(x + r*0.6, y - r*0.55, z0 + h); return z0 + h

# ================= THE TWO SHOW BEDS (5 x 1.2 m, 0.5 m high, 4 m apart) =================
BEDS = {'flowering': -2.7, 'nonflowering': 2.7}; BY0, BY1 = 0.6, 5.6
for nm, bx in BEDS.items():
    A.box(f'show_bed_{nm}_frame', (1.2, 5.0, 0.5), (bx, 3.1, 0.25), 'wood', bevel=0.04, hero=True); A.box(f'show_bed_{nm}_soil', (1.06, 4.86, 0.04), (bx, 3.1, 0.50), 'soil', bevel=0)
    for k in range(6): A.box(f'show_bed_{nm}_plank_line_{k+1}', (0.012, 0.012, 0.46), (bx - 0.61 if bx > 0 else bx + 0.61, 0.9 + k*0.88, 0.25), '#9C7448', bevel=0)
    for sgn in (-1, 1): A.cyl(f'show_bed_{nm}_sign_post_{"L" if sgn < 0 else "R"}', 0.035, 1.5, (bx + sgn*0.45, 5.85, 0.75), 'wood', bevel=0.012)
    A.box(f'show_bed_{nm}_sign_board_blank', (1.15, 0.05, 0.42), (bx, 5.83, 1.32), '#FFF6DC', bevel=0.03, hero=True)
Z = 0.52
# ---- LEFT BED: FLOWERING ----
bx = BEDS['flowering']
for i, y in enumerate((1.0, 1.55)):       # 2 chilli plants: small white flowers, red and green chillies (separate fruits)
    t = pot(f'chilli_{i+1}', bx - 0.2 + 0.4*i, y, Z, 0.14, 0.22); x = bx - 0.2 + 0.4*i
    A.tube(f'chilli_{i+1}_stem', (x, y, t), (x, y, t + 0.30), 0.014, '#57A84F'); A.ball(f'chilli_{i+1}_bush', 0.19, (x, y, t + 0.36), '#4E9E4A', scale=(1, 1, 0.8), hero=(i == 0))
    for k in range(5):
        a = k*1.26 + i; A.ball(f'chilli_{i+1}_flower_{k+1}', 0.028, (x + math.cos(a)*0.17, y + math.sin(a)*0.17, t + 0.44 + 0.03*(k % 2)), '#FFFFFF', scale=(1, 1, 0.5))
    for k in range(6):
        a = k*1.05 + 0.5; A.cone(f'chilli_{i+1}_fruit_{k+1}_{"red" if k % 2 else "green"}', 0.022, 0.004, 0.12, (x + math.cos(a)*0.18, y + math.sin(a)*0.18, t + 0.26), 'red' if k % 2 else '#4FB04A', rot=(R(180), 0, 0), verts=10)
for i, y in enumerate((2.2, 2.85)):       # 2 hibiscus with red flowers
    x = bx + 0.15 - 0.3*i; t = pot(f'hibiscus_{i+1}', x, y, Z, 0.17, 0.26)
    A.ball(f'hibiscus_{i+1}_bush', 0.25, (x, y, t + 0.28), '#4E9E4A', scale=(1, 1, 0.9))
    for k in range(5):
        a = k*1.26 + i; A.ball(f'hibiscus_{i+1}_flower_{k+1}', 0.065, (x + math.cos(a)*0.23, y + math.sin(a)*0.23, t + 0.30 + 0.12*math.sin(k*2.1)), 'red', scale=(1, 1, 0.6)); A.ball(f'hibiscus_{i+1}_flower_{k+1}_centre', 0.02, (x + math.cos(a)*0.28, y + math.sin(a)*0.28, t + 0.31 + 0.12*math.sin(k*2.1)), 'gold')
for i, y in enumerate((3.45, 3.95)):      # 2 sunflowers
    x = bx - 0.18 + 0.36*i; t = pot(f'sunflower_{i+1}', x, y, Z, 0.15, 0.24)
    A.tube(f'sunflower_{i+1}_stem', (x, y, t), (x, y, t + 0.72), 0.022, '#6DB35C')
    head = A.cyl(f'sunflower_{i+1}_head', 0.11, 0.045, (x, y - 0.05, t + 0.76), '#7A4B2A', bevel=0.015, rot=(R(75), 0, 0), hero=True)
    for k in range(12):
        a = k*2*math.pi/12; pt = A.ball(f'sunflower_{i+1}_petal_{k+1:02d}', 1.0, (x + math.cos(a)*0.165, y - 0.05, t + 0.76 + math.sin(a)*0.165), 'gold', scale=(0.075, 0.018, 0.035)); pt.rotation_euler = (R(-15), -a, 0); A.parent(pt, head)
    for k, side in enumerate((1, -1)): lf = leaf(f'sunflower_{i+1}_leaf_{k+1}', (x + side*0.14, y, t + 0.3 + 0.18*k), 0.14, (0, R(-20*side), 0)); A.set_origin(lf, (x, y, t + 0.3 + 0.18*k))
px, py = bx, 4.75                          # papaya plant in a big tub (Uncle Lim's): green and orange papayas
t = pot('papaya', px, py, Z, 0.30, 0.36, '#8FB7D9', hero=True)
A.cyl('papaya_trunk', 0.055, 1.1, (px, py, t + 0.55), '#B7A58E', bevel=0.015)
for k in range(7):
    a = k*2*math.pi/7; A.tube(f'papaya_leaf_stalk_{k+1}', (px, py, t + 1.05), (px + math.cos(a)*0.34, py + math.sin(a)*0.34, t + 1.22), 0.012, '#6DB35C')
    lf = A.ball(f'papaya_leaf_{k+1}', 0.2, (px + math.cos(a)*0.46, py + math.sin(a)*0.46, t + 1.24), '#57A84F', scale=(1, 1, 0.14)); lf.rotation_euler = (0, R(12), a)
for k, col in enumerate(('#4FB04A', '#F28C28', '#4FB04A', '#F28C28')):
    a = k*1.6 + 0.4; A.ball(f'papaya_fruit_{k+1}_{"orange" if col == "#F28C28" else "green"}', 0.075, (px + math.cos(a)*0.10, py + math.sin(a)*0.10, t + 0.88 - 0.04*k), col, scale=(0.8, 0.8, 1.35), hero=(k == 1))
gx, gy = bx + 0.25, 0.95                   # pot of grass with small feathery flower heads
gx, gy = bx + 0.32, 2.5
t = pot('grass', gx, gy, Z, 0.12, 0.18, '#F5F1E6')
for k in range(11):
    a = k*2*math.pi/11; tip = Vector((gx + math.cos(a)*0.16, gy + math.sin(a)*0.16, t + 0.42 + 0.05*(k % 3)))
    A.tube(f'grass_blade_{k+1:02d}', (gx + math.cos(a)*0.04, gy + math.sin(a)*0.04, t), tip, 0.006, '#7CC46A')
    if k % 2 == 0: A.ball(f'grass_flower_head_{k//2+1}', 0.035, tip + Vector((0, 0, 0.04)), '#E9DDB0', scale=(0.5, 0.5, 1.6))
hx, hy = bx - 0.3, 4.3                     # water hyacinth in a water tub (light purple flowers)
hx, hy = bx - 0.32, 0.9
hx, hy = bx - 0.34, 2.55
t = pot('water_hyacinth', hx, hy, Z, 0.19, 0.16, '#6FA8DC', water=True)
for k in range(6):
    a = k*2*math.pi/6; A.ball(f'water_hyacinth_leaf_{k+1}', 0.065, (hx + math.cos(a)*0.10, hy + math.sin(a)*0.10, t + 0.06), '#4FB04A', scale=(1, 1, 0.5))
A.tube('water_hyacinth_flower_stalk', (hx, hy, t), (hx, hy, t + 0.22), 0.01, '#57A84F')
for k in range(6): A.ball(f'water_hyacinth_flower_{k+1}', 0.035, (hx + math.cos(k*1.05)*0.035, hy + math.sin(k*1.05)*0.035, t + 0.20 + 0.03*k), '#C3A6EC', scale=(1, 1, 0.8))
# ---- RIGHT BED: NON-FLOWERING ----
bx = BEDS['nonflowering']
def fern(name, x, y, z0, n, ln, col='#3F9A52', wavy=False, base_r=0.0):
    out = []
    for k in range(n):
        a = k*2*math.pi/n; fr = leaf(f'{name}_frond_{k+1:02d}', (x + math.cos(a)*(base_r + ln*0.8), y + math.sin(a)*(base_r + ln*0.8), z0 + ln*0.42 + 0.03*(k % 2)), ln, (0, R(-28 + 10*(k % 2)), a), col, long=0.34 if wavy else 0.22, thick=0.06)
        A.set_origin(fr, (x + math.cos(a)*base_r, y + math.sin(a)*base_r, z0)); out.append(fr)
    return out
for i, (y, n, ln, r) in enumerate(((1.0, 9, 0.22, 0.13), (1.8, 11, 0.32, 0.16), (2.75, 13, 0.44, 0.19))):     # 3 ferns of different sizes
    t = pot(f'fern_{i+1}', bx + (-0.15, 0.15, -0.1)[i], y, Z, r, 0.22, ('#C96F4A', '#F5C542', '#C96F4A')[i]); fern(f'fern_{i+1}', bx + (-0.15, 0.15, -0.1)[i], y, t, n, ln)
A.box('moss_tray', (0.55, 0.38, 0.07), (bx + 0.12, 3.55, Z + 0.035), '#8E99A6', bevel=0.02, hero=True)
for k in range(7): A.ball(f'moss_tray_clump_{k+1}', 0.07 + 0.015*(k % 2), (bx + 0.12 - 0.19 + 0.19*(k % 3), 3.55 - 0.1 + 0.1*(k // 3), Z + 0.085), ('#63C24A', '#4FB04A')[k % 2], scale=(1, 1, 0.55))
tag(bx + 0.34, 3.36, Z + 0.07)
cx, cy = bx - 0.12, 4.25                   # water clover tub: four-leaf floating leaves
t = pot('water_clover', cx, cy, Z, 0.24, 0.16, '#6FA8DC', water=True)
for k in range(6):
    a = k*2*math.pi/6 + 0.3; lx, ly = cx + math.cos(a)*0.12*(1 + (k % 2)*0.35), cy + math.sin(a)*0.12*(1 + (k % 2)*0.35)
    for j in range(4): b = j*math.pi/2 + a; A.cyl(f'water_clover_leaf_{k+1}_part_{j+1}', 0.028, 0.008, (lx + math.cos(b)*0.028, ly + math.sin(b)*0.028, t + 0.012), '#57B85A', bevel=0, verts=10)
fx, fy = bx + 0.1, 5.0                     # a fern frond turned up to show rows of brown dots (spore bags) underneath
t = pot('spore_fern', fx, fy, Z, 0.16, 0.22); fern('spore_fern', fx, fy, t, 7, 0.26)
fr = leaf('spore_fern_frond_turned_up', (fx, fy - 0.36, t + 0.30), 0.34, (R(-62), 0, R(90)), '#6FB869', long=0.30, thick=0.05); A.set_origin(fr, (fx, fy - 0.1, t)); fr['hero'] = 1
for k in range(10):
    u = -0.24 + (k // 2)*0.12; v = (-0.045, 0.045)[k % 2]
    d = A.ball(f'spore_dot_{k+1:02d}', 0.016, (fx + v, fy - 0.36 - 0.020 + u*0.0, t + 0.30 + u*0.9), '#8A5A2B', scale=(1, 0.5, 1)); d.location = (fx + v, fy - 0.385 - u*0.47, t + 0.30 + u*0.88); A.parent(d, fr)

# ---- FERNANDO, Basil's bird's nest fern, in a blue glazed pot INSIDE the shed doorway ----
FX, FY = SX + 0.12, SY - 0.55
A.cyl('fernando_pot', 0.24, 0.30, (FX, FY, 0.08 + 0.15), '#3E78C9', bevel=0.04, hero=True); A.torus('fernando_pot_rim', 0.24, 0.03, (FX, FY, 0.38), '#5C94E0'); A.cyl('fernando_soil', 0.2, 0.02, (FX, FY, 0.37), 'soil', bevel=0)
fernando = fern('fernando', FX, FY, 0.38, 10, 0.50, '#57B85A', wavy=True, base_r=0.03)
for k, f_ in enumerate(fernando):
    w = f_.modifiers.new('wavy', 'WAVE'); w.use_x = True; w.use_y = False; w.height = 0.045; w.width = 0.22; w.narrowness = 3.0; w.time_offset = k*3
tag(FX + 0.16, FY - 0.16, 0.38)
A.area_light('fernando_half_light', (SX + 0.1, SY - 1.6, 1.3), 30, 0.8, (1.0, 0.92, 0.78)).rotation_euler = (R(75), 0, 0)
# ---- the cactus on the "not a plant" pile of rocks, beside the beds ----
KX, KY = 4.75, 0.2
for k in range(9): a = k*2*math.pi/8; r = 0.30 if k < 8 else 0; A.ball(f'not_a_plant_rock_{k+1}', 0.17 + 0.03*(k % 3), (KX + math.cos(a)*r, KY + math.sin(a)*r, 0.09 + (0.10 if k == 8 else 0)), ('#BDB7AB', '#A9A397', '#C9C3B8')[k % 3], scale=(1.2, 1, 0.7))
A.cyl('cactus_pot', 0.16, 0.20, (KX, KY, 0.34), '#C96F4A', bevel=0.03, hero=True)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.13, segments=24, ring_count=12, location=(KX, KY, 0.44 + 0.30)); cs = bpy.context.object
for v in cs.data.vertices: v.co.z += 0.17 if v.co.z > 0 else -0.17
A._finish(cs, 'cactus_stem', '#4FA85A', 0, True, True)
for k in range(28):
    a = (k % 7)*2*math.pi/7 + (k // 7)*0.4; z = 0.52 + (k // 7)*0.13; p = Vector((KX + math.cos(a)*0.128, KY + math.sin(a)*0.128, z))
    A.cone(f'cactus_spine_{k+1:02d}', 0.006, 0.0, 0.07, p + Vector((math.cos(a), math.sin(a), 0))*0.03, '#F4F1E8', rot=(0, R(90), a), verts=6)
A.tube('cactus_tag_stick', (KX + 0.11, KY - 0.11, 0.44), (KX + 0.11, KY - 0.11, 0.62), 0.006, 'wood'); A.box('cactus_tag_blank', (0.11, 0.008, 0.07), (KX + 0.11, KY - 0.115, 0.64), '#FFFFFF', bevel=0.004)

# ================= JUDGES' AREA =================
JX, JY = -7.4, -1.0
A.box('judges_table_top', (2.4, 0.8, 0.05), (JX, JY, 0.74), '#FFFFFF', bevel=0.02); A.box('judges_tablecloth', (2.46, 0.86, 0.55), (JX, JY, 0.47), '#FFFFFF', bevel=0.03, hero=True)
for k, dx in enumerate((-0.8, 0, 0.8)):
    cx_ = JX + dx; A.box(f'judges_chair_{k+1}_seat', (0.42, 0.40, 0.04), (cx_, JY + 0.75, 0.45), '#8E99A6', bevel=0.015, hero=True); A.box(f'judges_chair_{k+1}_back', (0.42, 0.04, 0.42), (cx_, JY + 0.95, 0.72), '#8E99A6', bevel=0.015)
    for sx_ in (-1, 1): A.tube(f'judges_chair_{k+1}_leg_{"L" if sx_ < 0 else "R"}_a', (cx_ + sx_*0.19, JY + 0.56, 0.0), (cx_ + sx_*0.19, JY + 0.95, 0.92), 0.012, 'navy'); A.tube(f'judges_chair_{k+1}_leg_{"L" if sx_ < 0 else "R"}_b', (cx_ + sx_*0.19, JY + 0.95, 0.0), (cx_ + sx_*0.19, JY + 0.56, 0.45), 0.012, 'navy')
    A.box(f'judges_clipboard_{k+1}', (0.22, 0.30, 0.012), (cx_, JY - 0.05, 0.775), '#B98A5A', bevel=0.006, rot=(0, 0, R(-8 + 8*k))); A.box(f'judges_clipboard_{k+1}_paper_blank', (0.19, 0.26, 0.004), (cx_, JY - 0.06, 0.784), '#FFFFFF', bevel=0, rot=(0, 0, R(-8 + 8*k))); A.box(f'judges_clipboard_{k+1}_clip', (0.08, 0.025, 0.012), (cx_, JY + 0.09, 0.79), '#9AA3AE', bevel=0.004, rot=(0, 0, R(-8 + 8*k)))
A.cone('hand_bell_body', 0.06, 0.02, 0.09, (JX + 1.0, JY - 0.2, 0.81), 'gold', hero=True); A.tube('hand_bell_handle', (JX + 1.0, JY - 0.2, 0.85), (JX + 1.0, JY - 0.2, 0.95), 0.012, 'wood')
RX, RY = JX + 2.0, JY - 0.05               # rosette ribbons (blue, red, gold) on a stand
A.cyl('rosette_stand_base', 0.18, 0.03, (RX, RY, 0.015), 'navy', bevel=0.01); A.cyl('rosette_stand_post', 0.02, 1.1, (RX, RY, 0.55), 'navy', bevel=0); A.tube('rosette_stand_bar', (RX - 0.4, RY, 1.08), (RX + 0.4, RY, 1.08), 0.015, 'navy')
for k, col in enumerate(('#3E78C9', 'red', 'gold')):
    x = RX - 0.3 + 0.3*k; ro = A.cyl(f'rosette_{("blue", "red", "gold")[k]}', 0.085, 0.02, (x, RY - 0.02, 0.95), col, bevel=0.006, rot=(R(90), 0, 0), verts=16, hero=True)
    A.parent(A.cyl(f'rosette_{("blue", "red", "gold")[k]}_centre_blank', 0.045, 0.024, (x, RY - 0.024, 0.95), '#FFFFFF', bevel=0, rot=(R(90), 0, 0), verts=16), ro)
    for sx_ in (-1, 1): A.parent(A.box(f'rosette_{("blue", "red", "gold")[k]}_tail_{"L" if sx_ < 0 else "R"}', (0.045, 0.01, 0.16), (x + sx_*0.035, RY - 0.02, 0.81), col, bevel=0.004, rot=(0, R(10*sx_), 0)), ro)
TX, TY = -9.9, -1.2                        # small tasting table: a bowl of cut papaya on a plate
A.cyl('tasting_table_top', 0.36, 0.04, (TX, TY, 0.62), 'wood', bevel=0.015, hero=True); A.cyl('tasting_table_leg', 0.04, 0.6, (TX, TY, 0.30), 'wood', bevel=0.012)
A.cyl('papaya_plate', 0.17, 0.012, (TX, TY, 0.646), '#FFFFFF', bevel=0.004); A.cyl('papaya_bowl', 0.11, 0.06, (TX, TY, 0.682), '#6FA8DC', bevel=0.02)
for k in range(6): a = k*1.05; A.box(f'cut_papaya_piece_{k+1}', (0.045, 0.045, 0.04), (TX + math.cos(a)*0.05, TY + math.sin(a)*0.05, 0.73 + 0.01*(k % 2)), '#F28C28', bevel=0.012, rot=(0, 0, a))

# ================= DRESSING =================
def tent(name, x, y):
    for sx_ in (-1, 1):
        for sy_ in (-1, 1): A.cyl(f'{name}_pole_{sx_}_{sy_}', 0.035, 2.2, (x + sx_*1.4, y + sy_*1.4, 1.1), '#DADFE5', bevel=0.01)
    A.box(f'{name}_valance', (3.0, 3.0, 0.22), (x, y, 2.2), '#FFFFFF', bevel=0.03, hero=True); A.cone(f'{name}_roof', 2.15, 0.1, 0.9, (x, y, 2.76), '#FFFFFF', rot=(0, 0, R(45)), verts=4)
tent('party_tent_1', -8.6, 5.6); tent('party_tent_2', 8.8, -6.0)
LAMPS = ((-10.6, -6.4), (-4.9, 7.4), (4.6, 7.4), (10.9, -3.2))
for i, (x, y) in enumerate(LAMPS): A.cyl(f'lamp_post_{i+1}_pole', 0.05, 3.2, (x, y, 1.6), 'navy', bevel=0.015); A.ball(f'lamp_post_{i+1}_globe', 0.17, (x, y, 3.3), '#FFF6DC')
FLAG = ('red', 'gold', '#3E78C9', '#4FB04A', 'orange', '#C3A6EC'); NB = [0]
def bunting(p1, p2, n=11, sag=0.45):
    NB[0] += 1; p1, p2 = Vector(p1), Vector(p2); pts = [p1 + (p2 - p1)*k/n + Vector((0, 0, -sag*4*(k/n)*(1 - k/n))) for k in range(n + 1)]
    for k in range(n): A.tube(f'bunting_{NB[0]}_string_{k+1:02d}', pts[k], pts[k+1], 0.006, '#FFFFFF')
    ang = math.atan2((p2 - p1).y, (p2 - p1).x)
    for k in range(n):
        c = (pts[k] + pts[k+1])/2; f = A.cyl(f'bunting_{NB[0]}_flag_{k+1:02d}', 0.16, 0.012, (c.x, c.y, c.z - 0.11), FLAG[k % 6], bevel=0, rot=(R(90), R(180), ang), verts=3); A.set_origin(f, c)
bunting((-4.9, 7.4, 3.15), (4.6, 7.4, 3.15), 13); bunting((-10.6, -6.4, 3.15), (-4.9, 7.4, 3.15), 15, 0.6); bunting((4.6, 7.4, 3.15), (10.9, -3.2, 3.15), 13, 0.6); bunting((-10.6, -6.4, 3.15), (-8.6, 5.6, 2.5), 9, 0.3)
def bench(name, x, y, length, rz):
    c, s_ = math.cos(R(rz)), math.sin(R(rz)); A.box(f'{name}_seat', (length, 0.42, 0.08), (x, y, 0.44), 'orange', bevel=0.035, rot=(0, 0, R(rz)), hero=True)
    for sgn in (-1, 1): o = sgn*(length/2 - 0.2); A.box(f'{name}_leg_{"A" if sgn < 0 else "B"}', (0.10, 0.38, 0.40), (x + o*c, y + o*s_, 0.20), 'navy', bevel=0.03, rot=(0, 0, R(rz)))
bench('visitor_bench_1', 5.6, 4.6, 1.5, 90); bench('visitor_bench_2', -5.4, 3.4, 1.5, 90); bench('visitor_bench_3', 0.0, 7.3, 1.6, 0)
QX, QY = 5.6, -3.4                         # potted plants waiting in a queue on a trolley
A.box('queue_trolley_deck', (1.5, 0.7, 0.06), (QX, QY, 0.22), '#9AA3AE', bevel=0.02, hero=True); A.tube('queue_trolley_handle_bar', (QX + 0.75, QY - 0.3, 0.95), (QX + 0.75, QY + 0.3, 0.95), 0.02, 'red')
for sy_ in (-1, 1):
    A.tube(f'queue_trolley_handle_arm_{sy_}', (QX + 0.72, QY + sy_*0.3, 0.25), (QX + 0.75, QY + sy_*0.3, 0.95), 0.016, '#9AA3AE')
    for sx_ in (-1, 1): A.cyl(f'queue_trolley_wheel_{sx_}_{sy_}', 0.08, 0.05, (QX + sx_*0.55, QY + sy_*0.3, 0.08), 'navy', bevel=0.01, rot=(R(90), 0, 0))
for k, col in enumerate(('#4E9E4A', '#63B35A', '#3F9A52', '#57A84F')):
    t = pot(f'queue_plant_{k+1}', QX - 0.5 + 0.34*k, QY, 0.25, 0.12, 0.18, ('#C96F4A', '#F5C542', '#8FB7D9', '#C96F4A')[k]); A.ball(f'queue_plant_{k+1}_leaves', 0.15 + 0.02*(k % 2), (QX - 0.5 + 0.34*k, QY, t + 0.16), col, scale=(1, 1, 0.9 + 0.2*(k % 2)))
for i, (x, y) in enumerate(((3.9, 2.0), (-4.2, 5.4))):     # watering cans
    A.cyl(f'watering_can_{i+1}_body', 0.12, 0.24, (x, y, 0.12), ('#5DAA5A', '#6FA8DC')[i], bevel=0.03, hero=True); A.tube(f'watering_can_{i+1}_spout', (x + 0.1, y, 0.08), (x + 0.34, y, 0.26), 0.02, ('#5DAA5A', '#6FA8DC')[i]); A.torus(f'watering_can_{i+1}_handle', 0.08, 0.014, (x - 0.13, y, 0.14), 'navy', rot=(R(90), 0, 0))
A.box('drinks_cooler_body', (0.7, 0.45, 0.42), (-10.3, 1.4, 0.21), '#3E78C9', bevel=0.05, hero=True); A.box('drinks_cooler_lid', (0.74, 0.49, 0.08), (-10.3, 1.4, 0.46), '#FFFFFF', bevel=0.03)
A.box('bin_body', (0.5, 0.5, 0.78), (10.6, 4.9, 0.39), '#5DAA5A', bevel=0.06, hero=True); A.box('bin_lid', (0.56, 0.56, 0.07), (10.6, 4.9, 0.815), '#4A9248', bevel=0.03)
for i, (x, y, L_, rz, col) in enumerate(((-6.5, 7.75, 3.2, 0, 'gold'), (6.6, 7.75, 3.0, 0, '#9B6FD0'), (-10.85, -1.5, 3.0, 90, 'orange'), (2.0, -7.75, 3.4, 0, 'red'))):     # flower beds along the lawn edges
    A.box(f'edge_flower_bed_{i+1}_soil', (L_, 0.5, 0.1), (x, y, 0.05), 'soil', bevel=0.04, rot=(0, 0, R(rz)))
    for k in range(int(L_/0.3)):
        u = -L_/2 + 0.2 + k*0.3; fx_, fy_ = x + u*math.cos(R(rz)), y + u*math.sin(R(rz)); A.ball(f'edge_flower_bed_{i+1}_flower_{k+1:02d}', 0.08, (fx_, fy_, 0.2), col, scale=(1, 1, 0.6))
for k in range(9): A.cyl(f'shed_path_stone_{k+1}', 0.24, 0.04, (3.6 + k*0.62, -1.9 + k*0.33, 0.02), ('#BDB7AB', '#C9C3B8')[k % 2], bevel=0.015, verts=14)

# ================= STAGES, CAMERAS =================
M_BEDS, R_BEDS = A.stage('BEDS', 0.0, 0.2, 4, 3, 'BEDS'); M_JUD, R_JUD = A.stage('JUDGES', JX, -3.7, 4, 3, 'JUDGES')
A.camera('CAM_WIDE', (-1.6, -12.5, 0.35), (-1.2, 1.0, 1.9), 24).data.clip_end = 2000
A.camera('CAM_BEDS', (0.0, -5.6, 0.35), (0.0, 1.2, 0.72), 35).data.clip_end = 2000
A.camera('CAM_JUDGES', (JX, -9.2, 0.35), (JX, -2.4, 0.72), 35).data.clip_end = 2000
A.camera('CAM_SHED', (SX + 0.3, -2.6, 0.35), (SX + 0.1, SY - 0.6, 0.62), 35).data.clip_end = 2000

# ================= CHECKLIST =================
names = [o.name for o in A.COL.all_objects]
def cnt(prefix, suffix='', has=''): return len([n for n in names if n.startswith(prefix) and n.endswith(suffix) and has in n])
checks = [A.stage_check(M_BEDS, R_BEDS, ('CAM_BEDS',)), A.stage_check(M_JUD, R_JUD, ('CAM_JUDGES',))]
ok = all(c[0] for c in checks); notes = sum((c[1] for c in checks), [])
dressing = cnt('party_tent_', '_roof') + cnt('lamp_post_', '_pole') + NB[0] + cnt('visitor_bench_', '_seat') + cnt('queue_trolley_deck') + cnt('queue_plant_', '_pot') + cnt('watering_can_', '_body') + cnt('drinks_cooler_body') + cnt('bin_body') + cnt('edge_flower_bed_', '_soil') + cnt('shed_path_stone_') + cnt('name_tag_', '_blank')
lines = [('Show beds (5 x 1.2 x 0.5 m, wooden)', cnt('show_bed_', '_frame'), 2), ('Blank bed sign boards on two posts', cnt('show_bed_', '_sign_board_blank'), 2), ('Stages (BEDS, JUDGES)', cnt('STAGE_'), 2), ('Stage markers (4 per stage)', cnt('BUDDY_') + cnt('GLITCH_'), 8),
         ('Chilli plants', cnt('chilli_', '_pot'), 2), ('Chilli fruits (red and green, separate)', cnt('chilli_', '', '_fruit_'), 8), ('Chilli white flowers', cnt('chilli_', '', '_flower_'), 6), ('Hibiscus with red flowers', cnt('hibiscus_', '_pot'), 2), ('Sunflowers', cnt('sunflower_', '_head'), 2),
         ('Papaya plant in a big tub', cnt('papaya_pot'), 1), ('Papayas (green and orange)', cnt('papaya_fruit_'), 4), ('Pot of grass with feathery heads', cnt('grass_pot'), 1), ('Water hyacinth in a water tub', cnt('water_hyacinth_pot'), 1),
         ('Ferns of different sizes', cnt('fern_', '_pot'), 3), ('Moss tray', cnt('moss_tray', 'tray'), 1), ('Water clover tub', cnt('water_clover_pot'), 1), ('Fern frond turned up', cnt('spore_fern_frond_turned_up'), 1), ('Brown spore dots on it', cnt('spore_dot_'), 8),
         ('FERNANDO in a blue pot, in the shed doorway', cnt('fernando_pot', 'pot'), 1), ('Fernando fronds (separate)', cnt('fernando_frond_'), 8), ('Cactus 0.6 m with spines', cnt('cactus_stem'), 1), ('Cactus spines', cnt('cactus_spine_'), 20), ('Rock pile under the cactus', cnt('not_a_plant_rock_'), 6), ('Blank tag on the cactus', cnt('cactus_tag_blank'), 1),
         ('Judges table with white cloth', cnt('judges_tablecloth'), 1), ('Folding chairs (empty)', cnt('judges_chair_', '_seat'), 3), ('Clipboards', cnt('judges_clipboard_', '_clip'), 3), ('Hand bell', cnt('hand_bell_body'), 1), ('Rosettes on a stand (blue, red, gold)', cnt('rosette_', '_centre_blank'), 3),
         ('Tasting table with cut papaya', cnt('papaya_bowl'), 1), ('Bunting strings', NB[0], 3), ('Bunting flags', cnt('bunting_', '', '_flag_'), 30), ('White party tents', cnt('party_tent_', '_roof'), 2), ('Visitor benches', cnt('visitor_bench_', '_seat'), 2),
         ('Queue trolley with potted plants', cnt('queue_plant_', '_pot'), 3), ('Watering cans', cnt('watering_can_', '_body'), 2), ('Blank name tags on sticks', cnt('name_tag_', '_blank'), 15), ('Drinks cooler', cnt('drinks_cooler_body'), 1), ('Bin', cnt('bin_body'), 1), ('Edge flower beds', cnt('edge_flower_bed_', '_soil'), 3),
         ('Dressing objects in total', dressing, 35), ('From SET_Garden: shed', cnt('shed_roof'), 1), ('From SET_Garden: trees (rain tree + 5 + 2 palms)', cnt('rain_tree_hero_trunk') + cnt('tree_', '_trunk') + cnt('palm_', '_trunk'), 8), ('From SET_Garden: void deck pillars', cnt('voiddeck_pillar_', '_lower'), 3), ('From SET_Garden: HDB blocks', cnt('hdb_', '_block'), 3),
         ('Light options (LIGHT_AFTERNOON, LIGHT_5PM)', 2, 2), ('Cameras (WIDE, BEDS, JUDGES, SHED)', cnt('CAM_'), 4)]
os.makedirs(OUT, exist_ok=True)
with open(f'{OUT}/adv_set_gardenshow_checklist.md', 'w') as f:
    f.write('# SET_GardenShow checklist\n\n| Item | Built | Asked |\n|---|---|---|\n')
    for nm, got, want in lines: f.write(f'| {nm} | {got} | {want}{"" if got >= want else "  **MISSING**"} |\n')
    f.write(f'\nNamed objects in the set: {len([o for o in A.COL.all_objects if o.type == "MESH"])}\n\nstages clear: {"yes" if ok else "NO - " + "; ".join(notes[:40])}\n')
print(open(f'{OUT}/adv_set_gardenshow_checklist.md').read())
if os.environ.get('NORENDER'): sys.exit(0)
A.finish_cams(OUT, ('CAM_WIDE', 'CAM_BEDS', 'CAM_JUDGES', 'CAM_SHED'), SAMPLES)
light_state(True); S.camera = bpy.data.objects['CAM_WIDE']; S.render.filepath = f'{OUT}/adv_set_gardenshow_CAM_WIDE_LIGHT_5PM.png'; bpy.ops.render.render(write_still=True)
print('ALL RENDERS DONE')
