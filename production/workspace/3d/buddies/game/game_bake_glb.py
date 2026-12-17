"""Make a game file (GLB) of a buddy that carries its face. The face stickers are a node setup that only Blender reads,
so the body's colour as Blender shows it (skin plus the chosen eye and mouth stickers) is baked into one plain picture,
the body is given a plain material with that picture, and the model is exported as GLB with its skeleton.
Usage: python3 -I game_bake_glb.py IN.blend OUT.glb [SIZE]"""
import bpy, sys
args = [a for a in sys.argv if a.endswith((".blend", ".glb")) or a.isdigit()]; src, out = args[-3:-1] if args[-1].isdigit() else args[-2:]; SIZE = int(args[-1]) if args[-1].isdigit() else 2048
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; scn.render.engine = 'CYCLES'; scn.cycles.samples = 4; scn.cycles.device = 'CPU'
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
allm = [o for o in bpy.data.objects if o.type == 'MESH']; meshes = [o for o in allm if len(o.data.uv_layers) and any(m and m.use_nodes and any(n.type == 'TEX_IMAGE' for n in m.node_tree.nodes) for m in o.data.materials)]; done = {}          # parts coloured by a picture are baked; plain-coloured parts (tail tube, spikes, mouth inside) are exported as they are
print('baking:', [o.name for o in meshes], '| left as they are:', [o.name for o in allm if o not in meshes])
for o in meshes:
    for o2 in bpy.data.objects: o2.select_set(False)
    o.hide_set(False); o.hide_viewport = False; o.select_set(True); bpy.context.view_layer.objects.active = o; me = o.data; me.uv_layers.active_index = 0
    for l in me.uv_layers: l.active_render = (l == me.uv_layers[0])
    for mat in [m for m in me.materials if m]:
        if mat.name in done: continue
        nt = mat.node_tree; img = bpy.data.images.new(mat.name + "_baked_" + o.name, SIZE, SIZE, alpha=False); tn = nt.nodes.new("ShaderNodeTexImage"); tn.image = img; nt.nodes.active = tn; tn.select = True; done[mat.name] = (mat, img, tn)
for o in meshes:
    for o2 in bpy.data.objects: o2.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'}, margin=6, use_clear=False)
for name, (mat, img, tn) in done.items():
    nt = mat.node_tree; bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    for l in list(bs.inputs["Base Color"].links): nt.links.remove(l)
    nt.links.new(tn.outputs["Color"], bs.inputs["Base Color"]); img.pack(); bs.inputs["Roughness"].default_value = 0.8
    for n in list(nt.nodes):
        if n not in (tn, bs) and n.type != 'OUTPUT_MATERIAL': nt.nodes.remove(n)
for o in meshes:
    while len(o.data.uv_layers) > 1: o.data.uv_layers.remove(o.data.uv_layers[-1])
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_animations=False, export_yup=True, export_image_format='JPEG', export_jpeg_quality=90)
print("BAKED %s: parts %s, pictures %s -> %s" % (src.split("/")[-1], [o.name for o in meshes], [(i.name, tuple(i.size)) for _, i, _ in done.values()], out.split("/")[-1])); print("DONE")
