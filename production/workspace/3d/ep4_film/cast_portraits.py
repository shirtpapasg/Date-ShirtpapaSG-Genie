"""One clean portrait of each EP4 character from the final files the film uses (for a single combined cast picture). Usage: python3 -I cast_portraits.py OUTDIR"""
import bpy, sys, math, os
from mathutils import Vector
OUT = sys.argv[-1]; M = "/home/user/render_scratch/move/"
CAST = [("Pip", M + "Pip_sized_planted.blend"), ("Momo", M + "Momo_sized_planted.blend"), ("Basil", M + "Basil_sized_planted.blend"), ("GLITCH", "glitch/Glitch_game_v9_half_size.blend"),
        ("Uncle Lim", "lim/Lim_game_v3_accessories.blend"), ("Farmer", "people/models/Farmer_v1.blend"), ("Egg farmer", "people/models/EggFarmer_v1.blend"), ("Ranger", "people/models/Ranger_v1.blend"),
        ("Salesman", "salesman/Salesman_v2_shadow_blink_hem.blend"), ("Otter mother", "otter/OtterMum_v2_two_thirds_size.blend"), ("Otter pup", "otter/OtterPup_v4_half_size.blend"),
        ("Heron", "heron/Heron_v4_two_thirds_size_actions.blend"), ("Crocodile", "animals/sized/Crocodile_sized_actions.blend"), ("Monitor lizard", "animals/sized/Lizard_sized_actions.blend"),
        ("Goat", "animals/sized/Goat_sized_actions.blend"), ("Hen", "animals/sized/Hen_sized_actions.blend")]
for name, f in CAST:
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(f), use_scripts=False); scn = bpy.context.scene
    for o in list(bpy.data.objects):
        if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
        elif o.name.startswith("LabCoatHem"): o.hide_render = True
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); pts = []
    for o in scn.objects:
        if o.type == 'MESH' and not o.hide_render and o.visible_get():
            oe = o.evaluated_get(dg); pts += [oe.matrix_world @ Vector(c) for c in oe.bound_box]
    lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)]); ctr = (lo + hi) / 2; size = hi - lo
    az = math.radians(28 if size.y < 1.6 * size.x else 55); el = math.radians(10); dvec = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
    cd = bpy.data.cameras.new("c"); cd.type = 'ORTHO'; cam = bpy.data.objects.new("c", cd); scn.collection.objects.link(cam); scn.camera = cam
    cam.location = ctr + dvec * 20; cam.rotation_euler = (-dvec).to_track_quat('-Z', 'Y').to_euler(); cd.clip_end = 100
    r = cam.matrix_world.to_3x3(); xs = [abs((p - ctr).dot(r.col[0])) for p in pts]; ys = [abs((p - ctr).dot(r.col[1])) for p in pts]; cd.ortho_scale = 2 * max(max(xs), max(ys)) * 1.12
    for i, (a, e, w) in enumerate(((35, 40, 4.0), (-60, 25, 2.0), (170, 35, 1.5))):
        ld = bpy.data.lights.new("l%d" % i, 'SUN'); ld.energy = w; ld.angle = 0.6; L = bpy.data.objects.new("l%d" % i, ld); scn.collection.objects.link(L)
        v = Vector((math.sin(math.radians(a)) * math.cos(math.radians(e)), -math.cos(math.radians(a)) * math.cos(math.radians(e)), math.sin(math.radians(e)))); L.rotation_euler = v.to_track_quat('Z', 'Y').to_euler()
    w = bpy.data.worlds.new("w"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.55
    scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.cycles.use_denoising = True; scn.render.film_transparent = True; scn.render.resolution_x = scn.render.resolution_y = 900; scn.render.resolution_percentage = 100
    scn.render.image_settings.file_format = 'PNG'; scn.render.image_settings.color_mode = 'RGBA'; scn.view_settings.view_transform = 'Standard'; scn.frame_set(scn.frame_start)
    scn.render.filepath = os.path.join(OUT, name.replace(" ", "_") + ".png"); bpy.ops.render.render(write_still=True); print("DONE", name, "height %.2f m" % size.z, "length %.2f" % max(size.x, size.y))
