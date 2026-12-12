"""Measure a person's head landmarks: neck joint height (Head bone), nose tip (the front-most point of the face on the
centre line), top of the head. Usage: python3 -I head_measure.py NAME=file.blend ..."""
import bpy, sys, json, numpy as np
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("head_measure.py")); out = {}
for spec in sys.argv[i0 + 1:]:
    n, f = spec.split("="); bpy.ops.wm.open_mainfile(filepath=f, use_scripts=False); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices))
    V = np.array([(body.matrix_world @ v.co)[:] for v in body.data.vertices]); hz = (rig.matrix_world @ rig.data.bones["Head"].head_local).z; img = next(i for i in bpy.data.images if i.size[0] > 0 and "Face" not in i.name); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); me = body.data; col = np.zeros((len(V), 3))
    for l in me.loops: u = me.uv_layers[0].data[l.index].uv; col[l.vertex_index] = px[min(H_ - 1, max(0, int(u.y * H_))), min(W_ - 1, max(0, int(u.x * W_))), :3]
    skin = (col[:, 0] > 0.6) & (col[:, 0] - col[:, 2] > 0.10) & (col[:, 1] > 0.4)          # skin-coloured points only, so a fringe of hair is not taken for the nose
    c = (np.abs(V[:, 0]) < 0.02) & (V[:, 2] > hz + 0.03) & skin; k = np.where(c)[0][np.argmin(V[c, 1])]; fs = skin & (V[:, 2] > hz + 0.03) & (V[:, 1] < -0.05) & (np.abs(V[:, 0]) < 0.03)
    lev = (np.abs(V[:, 2] - V[k, 2]) < 0.01) & (V[:, 1] < 0.0) & skin; out[n] = dict(hz=float(hz), nose_y=float(V[k, 1]), nose_z=float(V[k, 2]), top=float(V[:, 2].max()), hairline=float(V[fs, 2].max()), chin=float(V[fs, 2].min()), skin_rgb=[float(x) for x in np.median(col[skin & (V[:, 2] > hz + 0.03)], axis=0)], face_half_width_at_nose=float(np.abs(V[lev, 0]).max()))
    print(n, {k_: (round(v * 1000, 1) if not isinstance(v, list) else [round(x, 2) for x in v]) for k_, v in out[n].items()})
json.dump(out, open(sys.argv[i0 + 1].split("=")[1].rsplit("/", 1)[0] + "/../head_landmarks.json", "w"), indent=1)
