# One picture per scene group of the EP2 props. Usage: python3 -I props/ep2_props_sheet.py PROPS.blend OUTDIR MODE [samples] [percent]
#   MODE studio: on a plain floor (quick check).  MODE garden: standing on a stage of SET_Garden (the set file is not changed).
# A grey 0.45 m buddy marker stands at the left of each picture for scale.
import bpy, sys, os, math
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
PROPS, OUT, MODE = a[0], a[1], a[2]; SAMPLES = int(a[3]) if len(a) > 3 else 32; PCT = int(a[4]) if len(a) > 4 else 100
HERE = os.path.dirname(os.path.abspath(__file__)); GARDEN = os.path.join(HERE, '..', 'sets', 'out', 'adv_set_garden.blend')
STAGES = {'ColdOpen': (-6.5, -4.4), 'Act1': (1.5, 6.4), 'Act2': (9.0, -1.5), 'Act3': (-6.5, -4.4), 'Climax': (1.5, 6.4)}
only = os.environ.get('ONLY')
for g in STAGES:
    if only and g not in only.split(','): continue
    if MODE == 'garden': bpy.ops.wm.open_mainfile(filepath=GARDEN)
    else:
        bpy.ops.wm.read_factory_settings(use_empty=True); w = bpy.data.worlds.new('W'); w.use_nodes = True; bpy.context.scene.world = w
        w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.62, 0.8, 1.0, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.8
        bpy.ops.mesh.primitive_plane_add(size=60); fl = bpy.context.object; m = bpy.data.materials.new('F'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.86, 0.80, 0.68, 1); fl.data.materials.append(m)
        l = bpy.data.lights.new('S', 'SUN'); l.energy = 3.0; l.angle = math.radians(15); so = bpy.data.objects.new('S', l); so.rotation_euler = (math.radians(50), 0, math.radians(30)); bpy.context.scene.collection.objects.link(so)
    S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SAMPLES; S.cycles.use_denoising = True
    S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = 1920, 1080, PCT; S.view_settings.view_transform = 'Standard'
    with bpy.data.libraries.load(PROPS, link=False) as (src, dst): dst.collections = [c for c in src.collections if c == f'PROPS_{g}']
    coll = dst.collections[0]; S.collection.children.link(coll)
    cx, cy = STAGES[g] if MODE == 'garden' else (0.0, 0.0)
    for o in S.objects:                                             # clear the stage markers away
        if MODE == 'garden' and (o.name.startswith(('BUDDY_', 'GLITCH')) or o.name.startswith('basil_pot') and g in ('ColdOpen', 'Act3') or o.name.startswith('watering_can') and g in ('ColdOpen', 'Act3')): o.hide_render = True
    roots = [o for o in coll.objects if o.name.startswith('PROP_')]
    for r in roots: r.location += Vector((cx, cy, 0))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.11, location=(cx - 2.55, cy - 1.0, 0.225)); mk = bpy.context.object; mk.name = 'SCALE_BUDDY_045m'
    for v in mk.data.vertices: v.co.z += 0.115 if v.co.z > 0 else -0.115
    mm = bpy.data.materials.new('Grey'); mm.use_nodes = True; mm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.5, 0.52, 0.56, 1); mk.data.materials.append(mm)
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ Vector(c) for r in roots for o in [r] + list(r.children_recursive) if o.type in ('MESH', 'CURVE') for c in o.bound_box]
    ymax = max(p.y for p in pts); ymid = (cy - 1.1 + ymax)/2
    cd = bpy.data.cameras.new('CAM_PROPS'); cd.lens = 35; cam = bpy.data.objects.new('CAM_PROPS', cd); S.collection.objects.link(cam)
    pts += [mk.matrix_world @ Vector(c) for c in mk.bound_box]; x0, x1 = min(p.x for p in pts), max(p.x for p in pts); xm = (x0 + x1)/2; zt = max(p.z for p in pts)
    dist = max(2.2, (x1 - x0 + 0.5)/2/(18/35)); cam.location = (xm, cy - 1.1 - dist*0.92, 0.5 + dist*0.36)       # fit the whole row in the 35 mm frame
    cam.rotation_euler = (Vector((xm, ymid, zt*0.35)) - cam.location).to_track_quat('-Z', 'Y').to_euler(); S.camera = cam
    os.makedirs(OUT, exist_ok=True); S.render.filepath = f'{OUT}/EP2_props_{g}.png'; bpy.ops.render.render(write_still=True); print('SHEET', g, len(roots))
