"""Shared tools for animals built here from shapes (no credits): join ellipsoids into one smooth skin, paint it per
point, add rigid solid parts, a skeleton with automatic weights, and EYE STICKERS ONLY (the teacher's rule for the
remaining EP4 animals: "Just put the eyes will do"). Each eye gets its own flat projection along the skin's own
outward direction at that spot, so it works on the front, the side or the top of a head alike."""
import bpy, os, math, json, numpy as np
from mathutils import Vector
from PIL import Image, ImageDraw
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True); return bpy.context.scene
def ell(c, r, rot=None, seg=28):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=1, location=c); o = bpy.context.object; o.scale = r if hasattr(r, "__len__") else (r, r, r)
    if rot: o.rotation_euler = [math.radians(a) for a in rot]
    return o
def chain(P_, R_, n=5):
    out = []
    for (a, ra), (b, rb) in zip(zip(P_[:-1], R_[:-1]), zip(P_[1:], R_[1:])):
        for k in range(n): t = k / n; out.append((tuple(Vector(a).lerp(Vector(b), t)), ra + (rb - ra) * t))
    return out + [(P_[-1], R_[-1])]
def mat(name, rgb, rough=0.6, attr=None, bump=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough
    if attr: a = m.node_tree.nodes.new("ShaderNodeAttribute"); a.attribute_name = attr; m.node_tree.links.new(a.outputs["Color"], b.inputs["Base Color"])
    if bump:
        t = m.node_tree.nodes.new("ShaderNodeTexVoronoi" if bump[0] == "scales" else "ShaderNodeTexNoise"); t.inputs["Scale"].default_value = bump[1]; bp = m.node_tree.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump[2]
        m.node_tree.links.new(t.outputs["Distance" if bump[0] == "scales" else "Fac"], bp.inputs["Height"]); m.node_tree.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m
def skin(name, objs, voxel=0.010, smooth=12, ratio=0.4):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); body = bpy.context.object; body.name = name + "_Body"; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    m = body.modifiers.new("R", 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = voxel; bpy.ops.object.modifier_apply(modifier="R")
    m = body.modifiers.new("S", 'SMOOTH'); m.factor = 0.8; m.iterations = smooth; bpy.ops.object.modifier_apply(modifier="S")
    m = body.modifiers.new("D", 'DECIMATE'); m.ratio = ratio; bpy.ops.object.modifier_apply(modifier="D"); bpy.ops.object.shade_smooth(); return body
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def paint(body, fn, rough=0.6, bump=None):
    me = body.data; P = np.array([v.co[:] for v in me.vertices]); N = np.array([v.normal[:] for v in me.vertices]); col = np.clip(fn(P, N), 0, 1)
    ca = me.color_attributes.new("Skin", 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set("color", np.c_[col, np.ones(len(P))].ravel()); me.materials.append(mat(body.name + "_Skin", (0.5, 0.5, 0.5), rough, "Skin", bump)); return P
def part(o, m, bone, store):
    o.data.materials.append(m); bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.shade_smooth(); o["bone"] = bone; store.append(o); return o
def skeleton(name, body, bones, parts):
    """bones: list of (name, head, tail, parent or None, connect). Body gets automatic weights; each part follows the one bone it names."""
    scn = bpy.context.scene; ad = bpy.data.armatures.new(name + "_Skeleton"); rig = bpy.data.objects.new(name + "_Skeleton", ad); scn.collection.objects.link(rig); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
    rigid = {o["bone"] for o in parts}
    for n, h, t, par, con in bones:
        b = ad.edit_bones.new(n); b.head = h; b.tail = t; b.use_deform = not n.startswith("R_")
        if par: b.parent = ad.edit_bones[par]; b.use_connect = con
    bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    unw = sum(1 for v in body.data.vertices if sum(g.weight for g in v.groups) < 0.01)
    for b in ad.bones: b.use_deform = True
    pj = None
    if parts:
        bpy.ops.object.select_all(action='DESELECT')
        for o in parts:
            o.select_set(True); bpy.context.view_layer.objects.active = o
        bpy.ops.object.convert(target='MESH'); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        for o in parts: o.vertex_groups.new(name=o["bone"]).add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')
        bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); pj = bpy.context.object; pj.name = name + "_Parts"; pj.parent = rig; pj.modifiers.new("Armature", 'ARMATURE').object = rig
    ad.display_type = 'STICK'; rig.show_in_front = True; rig.hide_render = True; return rig, pj, unw
def eye_stickers(name, body, eyes, outdir, iris=(250, 200, 50), pupil="round", line=(20, 18, 22), CW=420):
    """eyes: list of (approximate position, radius). Returns the eye states made. One picture cell per eye."""
    me = body.data; os.makedirs(os.path.join(outdir, "faces"), exist_ok=True); N_ = len(eyes); PW, PH = CW * N_, CW; uvn = me.uv_layers.get("FaceUV") or me.uv_layers.new(name="FaceUV")
    for l in uvn.data: l.uv = (-1.0, -1.0)
    V = [v.co.copy() for v in me.vertices]; nf = 0; frames = []
    for i, (pos, R) in enumerate(eyes):
        ok, loc, n, _ = body.closest_point_on_mesh(Vector(pos)); n = n.normalized(); u = Vector((0, 0, 1)).cross(n); u = u.normalized() if u.length > 0.15 else Vector((1, 0, 0)); v = n.cross(u); H = 1.7 * R; frames.append((loc, R))
        for p in me.polygons:
            if p.normal.dot(n) < 0.15: continue
            ab = [((V[k] - loc).dot(u), (V[k] - loc).dot(v), (V[k] - loc).dot(n)) for k in p.vertices]
            if all(abs(a) < H and abs(b) < H and c > -H for a, b, c in ab):
                nf += 1
                for li, (a, b, c) in zip(p.loop_indices, ab): uvn.data[li].uv = ((i + 0.5 + a / (2 * H)) / N_, 0.5 + b / (2 * H))
    mt = me.materials[0]; nt = mt.node_tree; bsdf = next(nd for nd in nt.nodes if nd.type == 'BSDF_PRINCIPLED'); skin_out = bsdf.inputs["Base Color"].links[0].from_socket
    face = bpy.data.images.new(name + "Face", PW, PH, alpha=True); face.alpha_mode = 'STRAIGHT'; uvm = nt.nodes.new("ShaderNodeUVMap"); uvm.uv_map = "FaceUV"; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = face; tx.extension = 'CLIP'; tx.interpolation = 'Cubic'; tx.name = "FaceSticker"
    mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.name = "FaceStickerMix"; nt.links.new(uvm.outputs["UV"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Alpha"], mix.inputs["Factor"]); nt.links.new(skin_out, mix.inputs["A"]); nt.links.new(tx.outputs["Color"], mix.inputs["B"]); nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
    Q = 3; r = CW * Q / 3.4          # eye radius in drawing pixels (the cell is 3.4 radii wide)
    def draw(st):
        im = Image.new("RGBA", (PW * Q, PH * Q), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        for i in range(N_):
            cx, cy = (i + 0.5) * CW * Q, PH * Q / 2; E = lambda w, h, col, ox=0, oy=0: d.ellipse([cx + ox - w, cy + oy - h, cx + ox + w, cy + oy + h], fill=col); lw = int(r * 0.16)
            if st in ("open", "surprised"):
                k = 1.14 if st == "surprised" else 1.0; pk = 0.8 if st == "surprised" else 1.0; E(r * 1.08 * k, r * 1.08 * k, (*line, 255)); E(r * k, r * k, (*iris, 255))
                E(r * (0.72 if pupil == "wide" else 0.58) * pk, r * (0.44 if pupil == "wide" else 0.62) * pk, (12, 12, 14, 255)); E(r * 0.19, r * 0.19, (255, 255, 255, 255), r * 0.26, -r * 0.30)
            elif st == "half":
                E(r * 1.08, r * 1.08, (*line, 255)); E(r, r, (*iris, 255)); E(r * (0.72 if pupil == "wide" else 0.58), r * (0.44 if pupil == "wide" else 0.56), (12, 12, 14, 255), 0, r * 0.12); d.rectangle([cx - r * 1.3, cy - r * 1.3, cx + r * 1.3, cy - r * 0.10], fill=(0, 0, 0, 0)); d.line([cx - r * 1.02, cy - r * 0.10, cx + r * 1.02, cy - r * 0.10], fill=(*line, 255), width=lw)
            elif st == "closed": d.arc([cx - r, cy - r * 0.55, cx + r, cy + r * 0.55], 20, 160, fill=(*line, 255), width=lw)
            elif st == "happy": d.arc([cx - r, cy - r * 0.35, cx + r, cy + r * 0.95], 200, 340, fill=(*line, 255), width=int(lw * 1.2))
        return im.resize((PW, PH), Image.LANCZOS)
    states = ["open", "half", "closed", "happy", "surprised"]; pics = {s: draw(s) for s in states}
    for s, im in pics.items(): im.save(os.path.join(outdir, "faces", "%s_eyes_%s.png" % (name, s)))
    for s in ("open", "half", "closed"): pics[s].save(os.path.join(outdir, "faces", "%s_face_%s.png" % (name, s)))
    def put(s): face.pixels.foreach_set((np.asarray(pics[s]).astype(np.float32)[::-1] / 255).ravel()); face.update()
    put("open"); face.pack(); body["face_stickers"] = json.dumps({"eyes": states, "PW": PW, "PH": PH, "parts": "eyes only"}); return states, put, nf, frames
def stage(ground=(0.45, 0.55, 0.42), res=(820, 600)):
    scn = bpy.context.scene; cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
    sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.0; sun.data.angle = math.radians(12)
    w = bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.8
    bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0)); g = bpy.context.object; g.data.materials.append(mat("Ground", ground, 0.9))
    scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x, scn.render.resolution_y = res
    def shot(path, ang, t, dist, el=0.25):
        a = math.radians(ang); cam.location = Vector(t) + Vector((math.sin(a), -math.cos(a), el)) * dist; cam.rotation_euler = (Vector(t) - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = path; bpy.ops.render.render(write_still=True)
    return shot, (cam, sun, g)
