# Set 1: SET_VoidDeck - the open ground floor of a Singapore HDB block (teacher's full brief).
# Floor 16 x 10 m (x -8..8, y -5..5), ceiling 3.2 m. Pillar rows at y = -2.4 and y = +2.4.
# STAGE: 5 m x 3 m in the open middle (x -2.5..2.5, y -1.5..1.5), nothing inside it.
# Usage: python3 set1_voiddeck.py OUTDIR [samples]
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import adv_common as A, bpy
from mathutils import Vector
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
random.seed(4); R = math.radians
A.new_set('VoidDeck', 'voiddeck')
S = bpy.context.scene
sun = bpy.data.objects['SUN']      # warm late-morning sun from the left, low enough to throw pillar shadows across the floor
sun.rotation_euler = Vector((0.72, 0.80, -0.46)).to_track_quat('-Z', 'Y').to_euler(); sun.data.energy = 2.8   # from the front-left, where the lawn is open
S.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.8
HAZE = lambda hexc, k=0.38: tuple(a*(1-k) + b*k for a, b in zip(A.rgb(hexc), A.rgb('sky')))

# ================= OUTSIDE =================
A.plane('lawn', (900, 900), (0, 0, -0.02), 'grass')
A.box('footpath', (2.2, 60, 0.04), (-13.0, 6, 0.0), '#E3DDD0', bevel=0.01)
# 6 rounded trees with big umbrella crowns (the first three are rain trees: wide and flat)
TREES = ((-12.5, 9.5, 6.0, 1), (-19, -1.5, 7.0, 1), (-24, 15, 7.5, 1), (-10.5, 16, 4.5, 0), (-30, 4, 5.0, 0), (-17, 24, 5.5, 0))
for i, (x, y, h, rain) in enumerate(TREES):
    t = A.cyl(f'tree_{i+1}_trunk', 0.28 if rain else 0.2, h*0.62, (x, y, h*0.31), 'wood', bevel=0.06)
    blobs = ((0, 0, 0, 2.6, 0.5), (-1.9, 0.4, -0.25, 1.9, 0.5), (1.9, -0.3, -0.2, 2.0, 0.5), (0.2, 1.6, -0.2, 1.8, 0.5), (0, -1.6, -0.25, 1.8, 0.5)) if rain else \
            ((0, 0, 0, 1.5, 0.85), (-0.9, 0.2, -0.4, 1.1, 0.85), (0.95, -0.2, -0.35, 1.15, 0.85))
    for k, (dx, dy, dz, r, fl) in enumerate(blobs):
        A.parent(A.ball(f'tree_{i+1}_crown_{k+1}', r, (x + dx, y + dy, h*0.78 + dz + (0.3 if rain else 0.6)), 'leaf' if k % 2 else '#6DBB62', scale=(1, 1, fl)), t)
A.box('hedge_row', (0.7, 13, 0.75), (-9.6, 3.0, 0.375), '#4E9E4A', bevel=0.2)
# covered walkway: flat roof on posts along the footpath
A.box('walkway_roof', (2.6, 24, 0.14), (-13.0, 10, 2.5), '#F4F1E8', bevel=0.05)
for k in range(7):
    for sx in (-1, 1): A.cyl(f'walkway_post_{k+1}_{"L" if sx < 0 else "R"}', 0.06, 2.45, (-13.0 + sx*1.1, -1.5 + k*3.8, 1.22), '#8FB7D9', bevel=0.02)
# small playground: slide and swing
A.box('playground_mat', (6, 5, 0.05), (-19.5, 7.5, 0.02), '#F2B56B', bevel=0.02)
A.box('slide_platform', (1.0, 1.0, 0.1), (-21, 8.2, 1.3), 'orange', bevel=0.04, hero=True)
for sx in (-1, 1):
    for sy in (-1, 1): A.cyl(f'slide_leg_{sx}_{sy}', 0.05, 1.3, (-21 + sx*0.42, 8.2 + sy*0.42, 0.65), 'blue', bevel=0)
sl = A.box('slide_chute', (2.6, 0.7, 0.08), (-19.45, 8.2, 0.68), 'gold', bevel=0.03, rot=(0, R(28), 0), hero=True)
for k in range(4): A.tube(f'slide_ladder_{k+1}', (-21.55, 7.85, 0.25 + k*0.3), (-21.55, 8.55, 0.25 + k*0.3), 0.03, 'blue')
A.tube('swing_bar', (-18.6, 5.6, 2.0), (-16.4, 5.6, 2.0), 0.05, 'red')
for sx in (-1, 1):
    A.tube(f'swing_frame_{sx}_a', (-17.5 + sx*1.1, 5.6, 2.0), (-17.5 + sx*1.1, 4.9, 0), 0.04, 'red'); A.tube(f'swing_frame_{sx}_b', (-17.5 + sx*1.1, 5.6, 2.0), (-17.5 + sx*1.1, 6.3, 0), 0.04, 'red')
for k, x in enumerate((-17.9, -17.1)):
    seat = A.box(f'swing_seat_{k+1}', (0.42, 0.18, 0.04), (x, 5.6, 0.5), 'navy', bevel=0.015); A.set_origin(seat, (x, 5.6, 2.0))
    for sx in (-1, 1): A.parent(A.tube(f'swing_chain_{k+1}_{sx}', (x + sx*0.18, 5.6, 2.0), (x + sx*0.18, 5.6, 0.52), 0.01, 'grey'), seat)
# HDB blocks behind, far enough that the whole block shows under the ceiling; softened with a light-blue haze
BLOCKS = (('1', -250, 70, 62, 14, '#F4EAD0', '#E8846B', 12), ('2', -300, 175, 70, 16, '#F7D9C4', '#6FA8DC', -8), ('3', -215, 250, 56, 12, '#DDEBD0', '#F5C542', 20), ('4', -330, -10, 60, 15, '#EFE3F0', '#8CCB6E', 5))
for nm, x, y, w, floors, wall, stripe, rz in BLOCKS:
    h = floors*3.0
    blk = A.box(f'hdb_{nm}_block', (11, w, h), (x, y, h/2), '#000000', bevel=0.3, rot=(0, 0, R(rz))); blk.color = (*HAZE(wall)[:3], 1)
    def on(o): A.parent(o, blk); return o
    st = on(A.box(f'hdb_{nm}_top_stripe', (11.3, w + 0.3, 2.2), (x, y, h - 1.1), '#000000', bevel=0.2, rot=(0, 0, R(rz)))); st.color = (*HAZE(stripe, 0.25)[:3], 1)
    on(A.box(f'hdb_{nm}_roof_tank', (5, 6, 3), (x, y, h + 1.5), '#000000', bevel=0.3, rot=(0, 0, R(rz)))).color = (*HAZE(wall)[:3], 1)
    nwin = int(w // 4.2); c, s_ = math.cos(R(rz)), math.sin(R(rz))
    def face_pt(along, z, out=5.6): return (x + out*c - along*s_, y + out*s_ + along*c, z)
    # one window, one ledge and one laundry pole, each repeated along the block and up the storeys
    wn = A.box(f'hdb_{nm}_windows', (0.3, 2.2, 1.3), face_pt(-(nwin-1)*2.1, 1.9), '#000000', bevel=0.08, rot=(0, 0, R(rz))); wn.color = (*HAZE('#6C8FB5', 0.3)[:3], 1)
    A.array(wn, ('y', nwin, 4.2), ('z', floors - 1, 3.0)); on(wn)
    lg = A.box(f'hdb_{nm}_ledges', (0.7, w - 1.0, 0.22), face_pt(0, 0.95), '#000000', bevel=0.06, rot=(0, 0, R(rz))); lg.color = (*HAZE('#FFFFFF', 0.3)[:3], 1)
    A.array(lg, ('z', floors - 1, 3.0)); on(lg)
    pl = A.cyl(f'hdb_{nm}_laundry_poles', 0.07, 2.6, face_pt(-(nwin-1)*2.1 + 1.4, 1.5, 6.9), '#000000', bevel=0, rot=(0, R(90), R(rz)), verts=8); pl.color = (*HAZE('#C9A36B', 0.3)[:3], 1)
    A.array(pl, ('z', nwin, 4.2), ('x', floors - 1, -3.0)); on(pl)     # (local axes of the turned pole)

# ================= STRUCTURE =================
floor = A.box('floor_terrazzo', (16, 10, 0.2), (0, 0, -0.1), 'terrazzo', bevel=0.03)
floor.data.materials.clear(); floor.data.materials.append(A.terrazzo())
A.box('ceiling_slab', (16, 10, 0.25), (0, 0, 3.2 + 0.125), 'white', bevel=0.03)
A.box('block_above', (16, 10, 12), (0, 0, 3.45 + 6), '#F1E7CF', bevel=0.05)
PX, PY = (-6.6, -2.2, 2.2, 6.6), (-2.4, 2.4)
n = 0
for y in PY:
    for x in PX:
        n += 1
        A.box(f'pillar_{n}_lower', (0.6, 0.6, 1.6), (x, y, 0.8), '#F3E9D2', bevel=0.05)
        A.box(f'pillar_{n}_upper', (0.6, 0.6, 1.6), (x, y, 2.4), '#BFDDF2', bevel=0.05)
        A.box(f'pillar_{n}_skirting', (0.63, 0.63, 0.07), (x, y, 0.035), 'navy', bevel=0.01)
# back wall (light grey) on the right 9.6 m; the left part of the back is open to the lawn
WY = 4.9
A.box('back_wall', (9.6, 0.2, 3.2), (3.2, WY, 1.6), '#E4E7EC', bevel=0.03)
# lift lobby doorway with two steel doors (each slides: origin at its outer edge)
A.box('lift_doorway_frame', (1.9, 0.26, 2.3), (-0.4, WY - 0.03, 1.15), '#9AA3AE', bevel=0.04, hero=True)
for sx, nm in ((-1, 'L'), (1, 'R')):
    d = A.box(f'lift_door_{nm}', (0.80, 0.05, 2.05), (-0.4 + sx*0.405, WY - 0.17, 1.05), '#C9D1DA', bevel=0.02); A.set_origin(d, (-0.4 + sx*0.81, WY - 0.17, 0.02))
A.box('lift_call_panel', (0.12, 0.03, 0.22), (0.72, WY - 0.115, 1.15), '#C9D1DA', bevel=0.02); A.ball('lift_call_button', 0.025, (0.72, WY - 0.14, 1.17), 'gold')
A.box('lift_indicator_blank', (0.5, 0.03, 0.16), (-0.4, WY - 0.17, 2.42), 'navy', bevel=0.03)
# cork notice board with 6 blank pastel papers
A.box('notice_board_frame', (2.0, 0.08, 1.3), (2.0, WY - 0.14, 1.55), 'wood', bevel=0.04, hero=True)
A.box('notice_board_cork', (1.82, 0.04, 1.12), (2.0, WY - 0.19, 1.55), '#D8B07A', bevel=0.02)
for i, (dx, dz, w, h, col) in enumerate(((-0.60, 0.24, 0.38, 0.50, '#FBD3DA'), (-0.13, 0.27, 0.36, 0.44, '#CFE8FF'), (0.36, 0.22, 0.42, 0.52, '#FFF3B8'),
                                         (-0.55, -0.30, 0.46, 0.32, '#D5F0CF'), (0.00, -0.28, 0.34, 0.38, '#E7D7F7'), (0.52, -0.31, 0.40, 0.30, '#FFE0C2'))):
    pz = 1.55 + dz
    pp = A.box(f'notice_paper_{i+1}', (w, 0.012, h), (2.0 + dx, WY - 0.22, pz), col, bevel=0.01, rot=(0, R(random.uniform(-4, 4)), 0))
    A.set_origin(pp, (2.0 + dx, WY - 0.22, pz + h/2)); A.ball(f'notice_pin_{i+1}', 0.02, (2.0 + dx, WY - 0.235, pz + h/2 - 0.04), 'red')
# 12 green metal mailboxes in 2 rows (each door hinged on its left edge)
A.box('mailbox_frame', (2.9, 0.30, 1.0), (4.75, WY - 0.24, 1.40), '#4E9B62', bevel=0.04, hero=True)
for i in range(12):
    c, r = i % 6, i // 6
    x, z = 4.75 - 1.125 + c*0.45, 1.63 - r*0.46
    d = A.box(f'mailbox_{i+1:02d}_door', (0.40, 0.04, 0.40), (x, WY - 0.40, z), '#6FBE7F', bevel=0.03); A.set_origin(d, (x - 0.2, WY - 0.40, z))
    A.parent(A.box(f'mailbox_{i+1:02d}_slot', (0.24, 0.02, 0.04), (x, WY - 0.425, z + 0.10), 'navy', bevel=0.008), d)
    A.parent(A.ball(f'mailbox_{i+1:02d}_knob', 0.022, (x + 0.13, WY - 0.43, z - 0.08), 'gold'), d)
# red fire-hose reel box
A.box('hose_reel_box', (0.75, 0.28, 0.85), (7.1, WY - 0.22, 1.35), 'red', bevel=0.04, hero=True)
hd = A.box('hose_reel_door', (0.63, 0.03, 0.73), (7.1, WY - 0.37, 1.35), '#F07C72', bevel=0.02); A.set_origin(hd, (7.1 - 0.315, WY - 0.37, 1.35))
A.torus('hose_reel_coil', 0.2, 0.05, (7.1, WY - 0.40, 1.35), '#FAFAF5', rot=(R(90), 0, 0))
# ceiling: 3 fans (hub + 4 separate blades with origins at the hub) and 2 fluorescent tubes
for f, x in enumerate((-4.4, 0, 4.4)):
    hub = A.cyl(f'fan_{f+1}_hub', 0.12, 0.10, (x, 0, 2.80), 'white', bevel=0.03)
    A.cyl(f'fan_{f+1}_rod', 0.025, 0.36, (x, 0, 3.02), 'grey', bevel=0)
    for b in range(4):
        a = b*math.pi/2 + 0.3
        bl = A.box(f'fan_{f+1}_blade_{b+1}', (0.62, 0.15, 0.02), (x + math.cos(a)*0.42, math.sin(a)*0.42, 2.80), '#DDE6EE', bevel=0.008, rot=(R(8), 0, a))
        A.set_origin(bl, (x, 0, 2.80)); A.parent(bl, hub)
for k, x in enumerate((-2.2, 2.2)):
    A.box(f'tube_light_{k+1}_fitting', (1.3, 0.14, 0.06), (x, 1.2, 3.17), '#DADFE5', bevel=0.02)
    t = A.cyl(f'tube_light_{k+1}_tube', 0.022, 1.2, (x, 1.2, 3.12), 'white', bevel=0, rot=(0, R(90), 0))
    m = bpy.data.materials.new(f'TubeGlow_{k+1}'); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Emission Color'].default_value = (1, 0.98, 0.92, 1); p.inputs['Emission Strength'].default_value = 6
    t.data.materials.clear(); t.data.materials.append(m)

# ================= FURNITURE AND PROPS (all beside or behind the stage) =================
for t, (x, y) in enumerate(((-5.3, 0.3), (5.2, 3.5))):      # 2 round stone tables, 4 drum stools each
    A.cyl(f'table_{t+1}_top', 0.62, 0.10, (x, y, 0.70), '#D9D4C8', bevel=0.04, hero=True)
    A.cyl(f'table_{t+1}_leg', 0.20, 0.66, (x, y, 0.33), '#C4BEB1', bevel=0.05)
    for k in range(4):
        a = k*math.pi/2 + math.pi/4
        A.cyl(f'table_{t+1}_stool_{k+1}', 0.19, 0.42, (x + math.cos(a)*0.98, y + math.sin(a)*0.98, 0.21), '#CFC9BC', bevel=0.07, hero=True)
def bench(name, x, y, length, rz=0):                       # 3 benches: one long, two short
    c, s_ = math.cos(R(rz)), math.sin(R(rz))
    A.box(f'{name}_seat', (length, 0.42, 0.08), (x, y, 0.44), 'orange', bevel=0.035, rot=(0, 0, R(rz)), hero=True)
    for sgn in (-1, 1):
        o = sgn*(length/2 - 0.2); A.box(f'{name}_leg_{"A" if sgn < 0 else "B"}', (0.10, 0.38, 0.40), (x + o*c, y + o*s_, 0.20), 'navy', bevel=0.03, rot=(0, 0, R(rz)))
bench('bench_long', 2.0, 4.35, 2.2); bench('bench_short_1', -5.4, -3.9, 1.2, 8); bench('bench_short_2', -4.4, 3.5, 1.2, -75)

def pot(name, x, y, r=0.16, h=0.26, col='#C96F4A'):
    p = A.cyl(f'{name}_pot', r, h, (x, y, h/2), col, bevel=0.04, hero=True); A.cyl(f'{name}_soil', r*0.86, 0.03, (x, y, h - 0.005), 'soil', bevel=0); return p
def leaf(name, loc, size, rot, col='leaf', long=0.55):
    l = A.ball(name, 1.0, loc, col, scale=(size, size*long, size*0.10)); l.rotation_euler = rot; return l
PLY = 4.35; PLX = [-7.4 + i*0.72 for i in range(8)]       # a row of 8 potted plants along the open back edge
sx, sy = PLX[3], PLY                                        # 1.2 m sunflower, separate head and leaves
pot('plant_sunflower', sx, sy, 0.18, 0.28)
A.cyl('plant_sunflower_stem', 0.03, 0.95, (sx, sy, 0.28 + 0.47), '#6DB35C', bevel=0)
head = A.cyl('plant_sunflower_head', 0.13, 0.05, (sx, sy - 0.05, 1.20), '#7A4B2A', bevel=0.02, rot=(R(75), 0, 0), hero=True)
for k in range(14):
    a = k*2*math.pi/14
    pt = A.ball(f'plant_sunflower_petal_{k+1:02d}', 1.0, (sx + math.cos(a)*0.19, sy - 0.05, 1.20 + math.sin(a)*0.19), 'gold', scale=(0.085, 0.02, 0.04)); pt.rotation_euler = (R(-15), -a, 0); A.parent(pt, head)
A.set_origin(head, (sx, sy, 1.18))
for k, (z, side) in enumerate(((0.62, 1), (0.82, -1), (0.98, 1))):
    lf = leaf(f'plant_sunflower_leaf_{k+1}', (sx + side*0.17, sy, z), 0.17, (0, R(-20*side), 0)); A.set_origin(lf, (sx, sy, z))
bx, by = PLX[5], PLY                                        # bean plant on a stick
pot('plant_bean', bx, by, 0.14, 0.22); A.cyl('plant_bean_stick', 0.012, 0.9, (bx, by, 0.22 + 0.45), 'wood', bevel=0)
for k in range(9):
    a = k*1.25; z = 0.30 + k*0.085
    A.ball(f'plant_bean_vine_{k+1}', 0.028, (bx + math.cos(a)*0.035, by + math.sin(a)*0.035, z), '#6DB35C')
    if k % 2 == 0: lf = leaf(f'plant_bean_leaf_{k//2+1}', (bx + math.cos(a)*0.12, by + math.sin(a)*0.12, z), 0.085, (0, R(15), a)); A.set_origin(lf, (bx, by, z))
mx_, my_ = PLX[7], PLY                                      # money plant
pot('plant_money', mx_, my_, 0.18, 0.30, '#F5F1E6')
for k in range(12):
    a = k*2.4; r = 0.10 + 0.012*k; z = 0.46 - 0.018*k
    lf = leaf(f'plant_money_leaf_{k+1:02d}', (mx_ + math.cos(a)*r, my_ + math.sin(a)*r, z), 0.085, (R(random.uniform(-25, 25)), R(20), a), '#57A84F'); A.set_origin(lf, (mx_, my_, 0.30))
for h, hx in enumerate((PLX[2], PLX[6])):                   # 2 hibiscus with red flowers
    pot(f'plant_hibiscus_{h+1}', hx, PLY, 0.20, 0.30); A.cyl(f'plant_hibiscus_{h+1}_stem', 0.025, 0.30, (hx, PLY, 0.44), 'wood', bevel=0)
    A.ball(f'plant_hibiscus_{h+1}_bush', 0.30, (hx, PLY, 0.82), '#4E9E4A', scale=(1, 1, 0.85))
    for k in range(5):
        a = k*1.26 + h; fz = 0.80 + 0.14*math.sin(k*2.1)
        A.ball(f'plant_hibiscus_{h+1}_flower_{k+1}', 0.075, (hx + math.cos(a)*0.27, PLY + math.sin(a)*0.27, fz), 'red', scale=(1, 1, 0.6))
        A.ball(f'plant_hibiscus_{h+1}_flower_{k+1}_centre', 0.025, (hx + math.cos(a)*0.32, PLY + math.sin(a)*0.32, fz + 0.01), 'gold')
for p_, (px, ph) in enumerate(((PLX[0], 1.5), (PLX[4], 1.0))):   # 2 palms
    pot(f'plant_palm_{p_+1}', px, PLY, 0.20, 0.32, '#8FB7D9'); A.cyl(f'plant_palm_{p_+1}_trunk', 0.045, ph*0.6, (px, PLY, 0.32 + ph*0.3), 'wood', bevel=0)
    top = 0.32 + ph*0.6
    for k in range(7):
        a = k*2*math.pi/7
        fr = leaf(f'plant_palm_{p_+1}_frond_{k+1}', (px + math.cos(a)*0.26, PLY + math.sin(a)*0.26, top + 0.06), 0.30, (0, R(28), a), '#57A84F', long=0.28); A.set_origin(fr, (px, PLY, top))
fx = PLX[1]; pot('plant_fern', fx, PLY, 0.19, 0.24, '#F5C542')                # 1 fern
for k in range(11):
    a = k*2*math.pi/11; ln = 0.24 + 0.05*(k % 3)
    fr = leaf(f'plant_fern_frond_{k+1:02d}', (fx + math.cos(a)*ln*0.8, PLY + math.sin(a)*ln*0.8, 0.34 + 0.05*(k % 2)), ln, (0, R(-12 + 30*(k % 2)), a), '#3F9A52', long=0.22); A.set_origin(fr, (fx, PLY, 0.24))
# 5 cardboard boxes with separate hinged lids, a blue recycling bin and a green bin
for i, (x, y, w, d, h, rz) in enumerate(((7.2, 3.3, 0.5, 0.4, 0.35, 12), (7.45, 3.9, 0.42, 0.42, 0.30, -20), (7.2, 3.3, 0.36, 0.3, 0.26, 35), (6.4, 3.7, 0.55, 0.42, 0.38, -8), (6.75, 4.3, 0.4, 0.34, 0.28, 24))):
    z0 = 0.38 if i == 2 else 0.0
    A.box(f'carton_{i+1}_box', (w, d, h), (x, y, z0 + h/2), '#D7A86E', bevel=0.02, rot=(0, 0, R(rz)), hero=True)
    lid = A.box(f'carton_{i+1}_lid', (w + 0.02, d + 0.02, 0.03), (x, y, z0 + h + 0.015), '#C99658', bevel=0.012, rot=(0, 0, R(rz)))
    A.set_origin(lid, Vector((x, y, z0 + h)) + Vector((-math.sin(R(rz)), math.cos(R(rz)), 0))*d/2)
for nm, x, col, lidc in (('bin_recycling_blue', -1.95, '#4F8FD6', '#3B77BD'), ('bin_green', -2.75, '#5DAA5A', '#4A9248')):
    A.box(f'{nm}_body', (0.52, 0.52, 0.80), (x, 3.55, 0.40), col, bevel=0.06, hero=True)
    l = A.box(f'{nm}_lid', (0.58, 0.58, 0.07), (x, 3.55, 0.835), lidc, bevel=0.03); A.set_origin(l, (x, 3.84, 0.80))
    for sgn in (-1, 1): A.cyl(f'{nm}_wheel_{"L" if sgn < 0 else "R"}', 0.07, 0.05, (x + sgn*0.2, 3.80, 0.07), 'navy', bevel=0.01, rot=(0, R(90), 0))
# 2 blank sign stands, blank cloth banner between the two middle back pillars (above head height)
for i, (x, y, rz) in enumerate(((-3.5, 2.0, 18), (3.5, 1.9, -14))):
    A.box(f'sign_stand_{i+1}_board', (0.55, 0.04, 0.42), (x, y, 0.70), 'white', bevel=0.04, rot=(R(-8), 0, R(rz)), hero=True)
    A.cyl(f'sign_stand_{i+1}_post', 0.025, 0.52, (x, y + 0.02, 0.26), 'navy', bevel=0); A.cyl(f'sign_stand_{i+1}_base', 0.17, 0.04, (x, y + 0.02, 0.02), 'navy', bevel=0.015)
bpy.ops.mesh.primitive_grid_add(x_subdivisions=24, y_subdivisions=4, size=1, location=(0, 2.08, 2.52), rotation=(R(90), 0, 0)); bn = bpy.context.object
bn.scale = (3.8, 0.62, 1); bpy.ops.object.transform_apply(scale=True)
for v in bn.data.vertices: v.co.y -= 0.14*(1 - (v.co.x/1.9)**2); v.co.z += 0.03*math.sin(v.co.x*5)
A._finish(bn, 'banner_cloth', 'orange', 0, False, True); so = bn.modifiers.new('thick', 'SOLIDIFY'); so.thickness = 0.012
for sgn in (-1, 1): A.tube(f'banner_rope_{"L" if sgn < 0 else "R"}', (sgn*1.9, 2.1, 2.78), (sgn*2.2, 2.25, 2.9), 0.008, 'white')
# parked bicycle
BX, BY = -3.6, 3.9
for nm, dx in (('rear', -0.5), ('front', 0.5)):
    A.torus(f'bicycle_wheel_{nm}', 0.30, 0.03, (BX + dx, BY, 0.33), 'navy', rot=(R(90), 0, 0)); A.cyl(f'bicycle_hub_{nm}', 0.04, 0.06, (BX + dx, BY, 0.33), 'grey', bevel=0, rot=(R(90), 0, 0))
P = lambda x, z: (BX + x, BY, z)
for k, (a, b) in enumerate(((P(-0.5, .33), P(-0.12, .33)), (P(-0.12, .33), P(-0.22, .82)), (P(-0.5, .33), P(-0.22, .82)), (P(-0.12, .33), P(0.36, .80)), (P(-0.22, .82), P(0.36, .80)), (P(0.36, .80), P(0.5, .33)), (P(0.36, .80), P(0.34, .98)))):
    A.tube(f'bicycle_frame_{k+1}', a, b, 0.022, 'red', hero=(k == 4))
A.tube('bicycle_handlebar', (BX + 0.34, BY - 0.22, 0.98), (BX + 0.34, BY + 0.22, 0.98), 0.018, 'navy')
A.box('bicycle_seat', (0.24, 0.12, 0.05), (BX - 0.24, BY, 0.86), 'navy', bevel=0.02); A.tube('bicycle_kickstand', P(-0.2, .33), (BX - 0.3, BY + 0.2, 0.0), 0.012, 'grey')
# shopping trolley
TX, TY = -6.6, -1.2
A.box('trolley_basket', (0.80, 0.50, 0.40), (TX, TY, 0.72), '#C9D1DA', bevel=0.05, hero=True); A.box('trolley_basket_inside', (0.70, 0.40, 0.05), (TX, TY, 0.905), '#8E99A6', bevel=0.01)
A.box('trolley_base', (0.76, 0.46, 0.04), (TX, TY, 0.24), '#9AA3AE', bevel=0.015)
for sx_ in (-1, 1):
    for sy_ in (-1, 1):
        A.tube(f'trolley_leg_{sx_}_{sy_}', (TX + sx_*0.34, TY + sy_*0.20, 0.52), (TX + sx_*0.34, TY + sy_*0.20, 0.10), 0.015, '#9AA3AE')
        A.cyl(f'trolley_wheel_{sx_}_{sy_}', 0.06, 0.04, (TX + sx_*0.34, TY + sy_*0.20, 0.06), 'navy', bevel=0.01, rot=(R(90), 0, 0))
A.tube('trolley_handle', (TX - 0.48, TY - 0.24, 1.0), (TX - 0.48, TY + 0.24, 1.0), 0.02, 'red')
for sy_ in (-1, 1): A.tube(f'trolley_handle_arm_{sy_}', (TX - 0.38, TY + sy_*0.24, 0.88), (TX - 0.48, TY + sy_*0.24, 1.0), 0.015, '#9AA3AE')

# ================= STAGE, MARKERS, LIGHT, CAMERAS =================
st = bpy.data.objects.new('STAGE', None); st.empty_display_type = 'CUBE'; st.empty_display_size = 0.5; st.scale = (5, 3, 0.02); A.COL.objects.link(st)
MARKERS = ('BUDDY_PIP', 'BUDDY_MOMO', 'BUDDY_BASIL', 'GLITCH')
for i, nm in enumerate(MARKERS): A.marker((-1.8 + i*1.2, 0, 0), nm, 0.6 if nm == 'GLITCH' else 0.45)
for i, x in enumerate((-5, 0, 5)): A.area_light(f'fill_inside_{i+1}', (x, 0, 3.0), 45, 4.5)
A.cameras((7.3, -1.75, 0.35), (-4.0, 1.55, 1.25), (0.9, -5.7, 0.35), (0.0, 0.6, 0.62))

# ================= CHECKLIST =================
names = [o.name for o in A.COL.all_objects]
def cnt(prefix, suffix=''): return len([n for n in names if n.startswith(prefix) and n.endswith(suffix)])
ok, notes = A.stage_check(MARKERS, (-2.5, 2.5, -1.5, 1.5))
lines = [('Pillars (cream / pale blue, with skirting)', cnt('pillar_', '_lower'), 8), ('Ceiling slab', cnt('ceiling_slab'), 1), ('Terrazzo floor', cnt('floor_terrazzo'), 1),
         ('Mailboxes', cnt('mailbox_', '_door'), 12), ('Notice-board papers', cnt('notice_paper_'), 6), ('Lift steel doors', cnt('lift_door_'), 2), ('Fire-hose reel box', cnt('hose_reel_box'), 1),
         ('Ceiling fans', cnt('fan_', '_hub'), 3), ('Fan blades', len([n for n in names if '_blade_' in n]), 12), ('Fluorescent tube lights', cnt('tube_light_', '_tube'), 2),
         ('Stone tables', cnt('table_', '_top'), 2), ('Drum stools', len([n for n in names if '_stool_' in n and not n.endswith('OUTLINE')]), 8), ('Benches', cnt('bench_', '_seat'), 3),
         ('Potted plants', cnt('plant_', '_pot'), 8), ('Cardboard boxes', cnt('carton_', '_box'), 5), ('Box lids', cnt('carton_', '_lid'), 5), ('Bins (blue recycling + green)', cnt('bin_', '_body'), 2),
         ('Blank sign stands', cnt('sign_stand_', '_board'), 2), ('Blank cloth banner', cnt('banner_cloth'), 1), ('Bicycle', cnt('bicycle_seat'), 1), ('Shopping trolley', cnt('trolley_basket', 'basket'), 1),
         ('Trees', cnt('tree_', '_trunk'), 6), ('Hedge row', cnt('hedge_row'), 1), ('Covered walkway', cnt('walkway_roof'), 1), ('Playground slide', cnt('slide_chute'), 1), ('Playground swing seats', cnt('swing_seat_'), 2),
         ('HDB blocks', cnt('hdb_', '_block'), 3), ('Stage markers', len([n for n in names if n in MARKERS]), 4), ('STAGE empty', cnt('STAGE'), 1), ('Cameras', cnt('CAM_'), 2)]
os.makedirs(OUT, exist_ok=True)
with open(f'{OUT}/adv_set_voiddeck_checklist.md', 'w') as f:
    f.write('# SET_VoidDeck checklist\n\n| Item | Built | Asked |\n|---|---|---|\n')
    for nm, got, want in lines: f.write(f'| {nm} | {got} | {want}{"" if got >= want else "  **MISSING**"} |\n')
    f.write(f'\nNamed objects in the set: {len([o for o in A.COL.all_objects if o.type == "MESH"])}\n\nstage clear: {"yes" if ok else "NO - " + "; ".join(notes[:8])}\n')
print(open(f'{OUT}/adv_set_voiddeck_checklist.md').read())
A.finish(OUT, SAMPLES)
