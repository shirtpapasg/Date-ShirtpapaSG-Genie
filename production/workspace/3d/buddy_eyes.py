"""Eye expressions for a buddy from the teacher's 3 x 3 eye sheet (buddies/ref_eyes/<name>_eye_sheet.jpg).
Step 'map':   ray-cast the model's own painted face into a flat, unlit picture and MEASURE the two painted eyes.
Step 'build': measure the eyes in each cell of the sheet, scale them onto the model's eyes, and add an 'Eyes' piece
              (a clear picture laid on the face, riding on the head bone). State 'open' shows nothing: the painted eyes.
              The nine states are stored as an atlas picture next to the blend; buddy_face.set_eyes() switches them.
Usage: python3 -I buddy_eyes.py -- map|build NAME IN.blend SHEET.jpg OUTDIR [OUT.blend]"""
import bpy, sys, os, math
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
a = sys.argv[sys.argv.index('--') + 1:]; step, NAME, src, sheet, outdir = a[:5]; os.makedirs(outdir, exist_ok=True)
STATES = ["open", "half", "closed", "happy", "surprised", "sad", "determined", "left", "right"]
bpy.ops.wm.open_mainfile(filepath=src); S = bpy.context.scene; bpy.context.view_layer.update()
body = bpy.data.objects.get('Body') or bpy.data.objects.get('Mesh_0'); me = body.data; BW = body.matrix_world
W = [BW @ v.co for v in me.vertices]; bvh = BVHTree.FromPolygons(W, [p.vertices[:] for p in me.polygons])
img = next(n.image for m in me.materials for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image); IW, IH = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(IH, IW, -1)[:, :, :3]; uvl = me.uv_layers.active.data
zs = [w.z for w in W]; xs = [w.x for w in W]; ztop = max(zs); cx = (min(xs) + max(xs)) / 2; yfront = min(w.y for w in W)
RES = 0.0015; X0, X1, Z0, Z1 = cx - 0.36, cx + 0.36, ztop - 0.62, ztop - 0.02; NX, NZ = int((X1 - X0) / RES), int((Z1 - Z0) / RES)
def bary_uv(fi, hit):
    pl = me.polygons[fi]; vs = [W[i] for i in pl.vertices]; us = [uvl[l].uv for l in pl.loop_indices]
    if len(vs) == 3:
        v0, v1, p = vs[1] - vs[0], vs[2] - vs[0], hit - vs[0]; d00, d01, d11, d20, d21 = v0.dot(v0), v0.dot(v1), v1.dot(v1), p.dot(v0), p.dot(v1); den = d00 * d11 - d01 * d01 or 1e-12
        b = (d11 * d20 - d01 * d21) / den; c = (d00 * d21 - d01 * d20) / den; return us[0] * (1 - b - c) + us[1] * b + us[2] * c
    return sum(us, Vector((0, 0))) / len(us)
face = np.zeros((NZ, NX, 3), np.float32); depth = np.full((NZ, NX), np.nan, np.float32)
for j in range(NZ):
    z = Z1 - (j + 0.5) * RES
    for i in range(NX):
        h, n_, fi, d_ = bvh.ray_cast(Vector((X0 + (i + 0.5) * RES, yfront - 1.0, z)), Vector((0, 1, 0)))
        if h is None: face[j, i] = (1, 0, 1); continue
        u = bary_uv(fi, h); face[j, i] = px[int(u.y % 1 * (IH - 1)), int(u.x % 1 * (IW - 1))]; depth[j, i] = h.y
fim = Image.fromarray((np.clip(face, 0, 1) * 255).astype(np.uint8)); fim.save(os.path.join(outdir, f"{NAME}_facemap.png"))
# the painted eyes: the two biggest blobs that differ strongly from the fur round them, level with each other
lum = face.mean(2); sat = face.max(2) - face.min(2); hit = ~np.isnan(depth)
dark = hit & (lum < {'Pip': 0.36, 'Momo': 0.30, 'Basil': 0.30}.get(NAME, 0.3))
if NAME == 'Momo': dark |= hit & (lum > 0.86) & (sat < 0.16)            # her eyes have white round the iris
if NAME == 'Basil': dark |= hit & (lum > 0.80) & (sat < 0.22)
dark = ndimage.binary_closing(dark, iterations=4); lab, nlab = ndimage.label(dark); boxes = []
for k, sl in enumerate(ndimage.find_objects(lab), 1):
    area = int((lab[sl] == k).sum()); h_, w_ = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
    if area > 600 and 0.5 < w_ / h_ < 2.0: boxes.append((area, sl[1].start, sl[0].start, sl[1].stop, sl[0].stop))
boxes.sort(reverse=True); best = None
for i in range(len(boxes)):
    for j in range(i + 1, len(boxes)):
        A, B = boxes[i], boxes[j]; ca, cb = (A[2] + A[4]) / 2, (B[2] + B[4]) / 2; ma, mb = (A[1] + A[3]) / 2, (B[1] + B[3]) / 2
        if abs(ca - cb) < 25 and abs((ma + mb) / 2 - NX / 2) < 45 and abs(A[0] - B[0]) < 0.5 * max(A[0], B[0]):
            sc = A[0] + B[0]
            if best is None or sc > best[0]: best = (sc, A, B)
assert best, "eyes not found"; E = sorted([best[1], best[2]], key=lambda b: b[1])
EYES = [dict(x0=X0 + b[1] * RES, x1=X0 + b[3] * RES, z0=Z1 - b[4] * RES, z1=Z1 - b[2] * RES) for b in E]
dbg = fim.copy(); dd = ImageDraw.Draw(dbg)
for b in E: dd.rectangle([b[1], b[2], b[3], b[4]], outline=(255, 0, 0), width=2)
dbg.save(os.path.join(outdir, f"{NAME}_facemap_eyes.png"))
for e in EYES: print(f"MEASURED {NAME} painted eye: x {e['x0']:.4f}..{e['x1']:.4f} (width {e['x1'] - e['x0']:.4f}), z {e['z0']:.4f}..{e['z1']:.4f} (height {e['z1'] - e['z0']:.4f})")
if step == 'build':
    out_blend = a[5]; sh = np.asarray(Image.open(sheet).convert("RGB")).astype(np.float32); cs = sh.shape[0] / 3.0; PX = 0.0005
    def cell(i):
        r, c = divmod(i, 3); arr = sh[int(r * cs + 8):int((r + 1) * cs - 8), int(c * cs + 8):int((c + 1) * cs - 8)]
        edge = np.concatenate([arr[:6].reshape(-1, 3), arr[-6:].reshape(-1, 3), arr[:, :6].reshape(-1, 3), arr[:, -6:].reshape(-1, 3)]); bg = np.median(edge, 0)
        return arr, bg, np.sqrt(((arr - bg) ** 2).sum(2)) > 30
    arr1, bg1, m1 = cell(0); lab, n = ndimage.label(ndimage.binary_closing(m1, iterations=3)); obs = ndimage.find_objects(lab)
    big = sorted(range(n), key=lambda k: -int((lab[obs[k]] == k + 1).sum()))[:2]; SB = sorted([(obs[k][1].start, obs[k][0].start, obs[k][1].stop, obs[k][0].stop) for k in big])
    sc = float(np.mean([((e['x1'] - e['x0']) / (b[2] - b[0]) + (e['z1'] - e['z0']) / (b[3] - b[1])) / 2 for e, b in zip(EYES, SB)]))
    print(f"MEASURED {NAME} sheet eyes (cell 1, pixels): {SB}; scale {sc * 1000:.3f} mm of model per sheet pixel")
    eh = max(e['z1'] - e['z0'] for e in EYES); PX0, PX1 = EYES[0]['x0'] - 0.9 * eh, EYES[1]['x1'] + 0.9 * eh; PZ0, PZ1 = min(e['z0'] for e in EYES) - 0.8 * eh, max(e['z1'] for e in EYES) + 1.1 * eh
    PW, PH = int((PX1 - PX0) / PX), int((PZ1 - PZ0) / PX); atlas = Image.new("RGBA", (PW * 3, PH * 3), (0, 0, 0, 0)); f = sc / PX
    for i, st in enumerate(STATES):
        if st == "open": continue
        arr, bg, m = cell(i); lab, n = ndimage.label(ndimage.binary_closing(m, iterations=2)); pan = Image.new("RGBA", (PW, PH), (0, 0, 0, 0))
        for k, (e, b) in enumerate(zip(EYES, SB)):
            mx, mz = (e['x0'] + e['x1']) / 2, (e['z0'] + e['z1']) / 2; mw, mh = e['x1'] - e['x0'], e['z1'] - e['z0']; cxp, cyp = (mx - PX0) / PX, (PZ1 - mz) / PX
            # 1) a fur-coloured patch hides the painted eye (colour measured from the model's own fur just round the eye)
            jj, ii = np.mgrid[0:NZ, 0:NX]; ex, ez = (X0 + (ii + 0.5) * RES - mx) / (mw / 2), (Z1 - (jj + 0.5) * RES - mz) / (mh / 2); rr = np.sqrt(ex ** 2 + ez ** 2)
            ring = (rr > 1.45) & (rr < 1.8) & hit & (lum > 0.4); fur = np.median(face[ring], 0)
            cov = Image.new("L", (PW, PH), 0); ImageDraw.Draw(cov).ellipse((cxp - 0.70 * mw / PX - 6, cyp - 0.70 * mh / PX - 6, cxp + 0.70 * mw / PX + 6, cyp + 0.70 * mh / PX + 6), fill=255); cov = cov.filter(ImageFilter.GaussianBlur(7))
            cl = Image.new("RGBA", (PW, PH), (*[int(v * 255) for v in fur], 255)); cl.putalpha(cov); pan.alpha_composite(cl)      # colour stays pure right to the soft edge (no dark fringe)
            # 2) this state's eye from the sheet, only the parts that belong to this eye
            bw, bh = b[2] - b[0], b[3] - b[1]; near = np.zeros_like(m); near[max(0, int(b[1] - 0.45 * bh)):int(b[3] + 0.30 * bh), max(0, int(b[0] - 0.30 * bw)):int(b[2] + 0.30 * bw)] = True
            keep = np.zeros_like(m)
            for q in range(1, n + 1):
                comp = lab == q
                if (comp & near).sum() > 0.5 * comp.sum(): keep |= comp
            keep &= m | ndimage.binary_dilation(m, iterations=1)
            rgba = np.dstack([arr, keep.astype(np.float32) * 255]).astype(np.uint8); eim = Image.fromarray(rgba, "RGBA"); al = eim.getchannel("A").filter(ImageFilter.GaussianBlur(0.8)); eim.putalpha(al)
            eim = eim.resize((max(1, int(eim.width * f)), max(1, int(eim.height * f))), Image.LANCZOS); sxc, syc = (b[0] + b[2]) / 2 * f, (b[1] + b[3]) / 2 * f
            lay = Image.new("RGBA", (PW, PH), (0, 0, 0, 0)); lay.paste(eim, (int(round(cxp - sxc)), int(round(cyp - syc)))); pan.alpha_composite(lay)
        atlas.paste(pan, ((i % 3) * PW, (i // 3) * PH))
    ap = os.path.join(os.path.dirname(out_blend), f"{NAME}_eyes_atlas.png"); atlas.save(ap)
    # the piece on the face
    for old in ('Eyes',):
        if bpy.data.objects.get(old): bpy.data.objects.remove(bpy.data.objects[old])
    import bmesh
    bm = bmesh.new(); uvl2 = bm.loops.layers.uv.new("UV"); GX, GZ = 60, 30
    def onf(x, z):
        h = bvh.ray_cast(Vector((x, yfront - 1.0, z)), Vector((0, 1, 0)))[0]; return Vector((x, (h.y if h else yfront) - 0.0035, z))
    grid = [[bm.verts.new(onf(PX0 + (PX1 - PX0) * i / GX, PZ0 + (PZ1 - PZ0) * j / GZ)) for i in range(GX + 1)] for j in range(GZ + 1)]
    for j in range(GZ):
        for i in range(GX):
            fc = bm.faces.new((grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i])); fc.smooth = True
            for l, (ii_, jj_) in zip(fc.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[uvl2].uv = (ii_ / GX, jj_ / GZ)
    em = bpy.data.meshes.new(NAME + 'Eyes'); bm.to_mesh(em); bm.free(); eo = bpy.data.objects.new('Eyes', em); S.collection.objects.link(eo)
    ei = bpy.data.images.new(NAME + "Eyes", PW, PH, alpha=True); ei.pixels.foreach_set(np.zeros(PW * PH * 4, dtype=np.float32)); ei.pack(); ei["atlas"] = os.path.basename(ap)
    mt = bpy.data.materials.new(NAME + "EyesMat"); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes["Principled BSDF"]; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = ei; tx.extension = 'CLIP'
    nt.links.new(tx.outputs["Color"], bs.inputs["Base Color"]); nt.links.new(tx.outputs["Alpha"], bs.inputs["Alpha"]); bs.inputs["Roughness"].default_value = 1.0; em.materials.append(mt)
    if hasattr(mt, "blend_method"): mt.blend_method = 'BLEND'
    ref = bpy.data.objects.get('Mouth') or bpy.data.objects.get('Brows'); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
    hb = ref.parent_bone if ref and ref.parent_type == 'BONE' else next(b.name for b in rig.data.bones if 'head' in b.name.lower())
    bpy.context.view_layer.update(); mw_ = eo.matrix_world.copy(); eo.parent = rig; eo.parent_type = 'BONE'; eo.parent_bone = hb; eo.matrix_world = mw_
    bpy.ops.wm.save_as_mainfile(filepath=out_blend)
    # test picture: the nine states
    cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 0.62; cam.location = (cx, yfront - 5, (PZ0 + PZ1) / 2 - 0.03); cam.rotation_euler = (math.radians(90), 0, 0)
    S.cycles.samples = 24; S.render.resolution_x = 420; S.render.resolution_y = 360; ims = []
    for o in bpy.data.objects:
        if o.type == 'MESH' and o.data.shape_keys:
            o.data.shape_keys.animation_data_clear()
            for kb in o.data.shape_keys.key_blocks: kb.value = 0.0
    for i, st in enumerate(STATES):
        crop = atlas.crop(((i % 3) * PW, (i // 3) * PH, (i % 3 + 1) * PW, (i // 3 + 1) * PH)).transpose(Image.FLIP_TOP_BOTTOM); ei.pixels.foreach_set((np.asarray(crop, dtype=np.float32) / 255.0).ravel()); ei.update()
        S.render.filepath = os.path.join(outdir, "_e.png"); bpy.ops.render.render(write_still=True); im = Image.open(S.render.filepath).convert("RGB"); ImageDraw.Draw(im).text((8, 6), st, fill=(30, 30, 30)); ims.append(im)
    sht = Image.new("RGB", (420 * 9, 360)); [sht.paste(im, (k * 420, 0)) for k, im in enumerate(ims)]; sht.save(os.path.join(outdir, f"{NAME}_eye_states.jpg"), quality=90)
