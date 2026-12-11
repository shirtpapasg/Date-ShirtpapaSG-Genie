"""Put several moving characters in one scene at their approved sizes, MEASURE each one's true ground speed from its own
walk (so the feet do not slide), and render a check clip in which each travels at that speed along its own lane.
Each walk is an on-the-spot cycle; the planted foot (the lowest one) moves backwards under the body, and that backward
speed is the speed the body must travel forwards. Prints the speed, the travel per cycle and the remaining foot slip.
Usage: python3 -I game_move_clip.py OUTDIR FRAMES spec ...     (env MEASURE_ONLY=1 to skip the pictures)
spec = NAME|file.blend|action name contains|lane y in metres|travel per cycle in metres (blank = measure)|blink pictures prefix (blank = none)"""
import bpy, sys, os, math, json, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tank"))
from shapekit import *
from mathutils import Vector, Matrix
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("game_move_clip.py")); OUT = sys.argv[i0 + 1]; F = int(sys.argv[i0 + 2]); specs = [(s.split("|") + ["0"])[:7] for s in sys.argv[i0 + 3:]]          # an optional 7th field: how far back from the camera line (metres), so walkers of different speeds can pass each other; os.makedirs(OUT, exist_ok=True); scn = reset(); C = []
for nm, path, key, lane, travel, faces, depth in specs:
    a0 = set(bpy.data.actions)
    with bpy.data.libraries.load(path) as (df, dt): dt.objects = [n for n in df.objects if not n.startswith("Icosphere")]; dt.actions = list(df.actions)
    lane_e = bpy.data.objects.new(nm + "_Lane", None); scn.collection.objects.link(lane_e); rig = None
    for o in dt.objects:
        if o is None or o.type in ('CAMERA', 'LIGHT'): continue
        scn.collection.objects.link(o)
        if o.type == 'ARMATURE': o.hide_render = True; rig = o
        if o.name == "Heron_Wings": o.hide_render = True
        if o.parent is None: o.parent = lane_e
    act = next(a for a in bpy.data.actions if a not in a0 and key in a.name); ad = rig.animation_data or rig.animation_data_create()
    for t in ad.nla_tracks: t.mute = True
    ad.action = act
    if getattr(act, "slots", None) and len(act.slots): ad.action_slot = act.slots[0]
    f0, f1 = (int(round(v)) for v in act.frame_range); N = f1 - f0; cache = []
    body = max((o for o in dt.objects if o is not None and o.type == 'MESH' and o.find_armature() == rig), key=lambda o: len(o.data.vertices)); gn = {g.index: g.name for g in body.vertex_groups}; top = np.array([gn[max(v.groups, key=lambda g: g.weight).group] if v.groups else "" for v in body.data.vertices])
    PG = {"left hind": ("LeftFoot", "LeftToeBase"), "right hind": ("RightFoot", "RightToeBase"), "left front": ("LeftHand",), "right front": ("RightHand",)}; PG = {k: np.isin(top, g) for k, g in PG.items() if np.isin(top, g).any()}; FP = {k: np.zeros((N + 1, 2)) for k in PG}
    for k in range(N + 1):
        scn.frame_set(f0 + k); bpy.context.view_layer.update(); cache.append({pb.name: pb.matrix_basis.copy() for pb in rig.pose.bones})
        if True:          # each paw's lowest skin point: how far along and how high
            dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m = ev.to_mesh(); Vv = np.array([(ev.matrix_world @ v.co)[:] for v in m.vertices]); ev.to_mesh_clear()
            for q, msk in PG.items(): Q = Vv[msk]; lo = Q[Q[:, 2] <= Q[:, 2].min() + 0.005]; FP[q][k] = (lo[:, 1].mean(), Q[:, 2].min())
    rig.animation_data_clear(); rates = {}; st = np.zeros(0)
    if True:
        for q in PG:
            z = FP[q][:N, 1]; dy = np.diff(FP[q][:, 0])
            if z.min() > 0.03: continue                                              # this paw never reaches the ground (hands in an upright walk)
            low = z <= z.min() + float(os.environ.get("LOW_SHARE", 0.25)) * (z.max() - z.min()); low[:-1] &= low[1:]; low[1:] &= low[:-1];          # on the ground now, just before and just after
            rates[q] = (float(dy[low].sum() / max(1, low.sum())), dy[low])          # backward step per frame while it is on the ground (the character faces -y)
    meas = max((r[0] for r in rates.values()), default=0.0); st = np.concatenate([r[1] for r in rates.values()]) if rates else st
    if rates: print("%s paws on the ground move back by (mm per frame): " % nm + ", ".join("%s %+.1f" % (q, r[0] * 1000) for q, r in rates.items()))
    root = next((o for o in dt.objects if o is not None and o.name.endswith("_Root")), None)
    if not travel and "actions" in rig.keys():          # the newer animals keep each action's facts on the skeleton
        fa = json.loads(rig["actions"]).get(act.name, {}); travel = str(fa.get("speed_full_size_m_s", 0.0) * (root.scale.x if root else 1.0) * N / 24)
    if not travel and "walk" in rig.keys():          # a planted walk carries its own speed (at full size); the root's scale makes it the speed at the approved size
        travel = str(json.loads(rig["walk"])["speed_full_size_m_s"] * (root.scale.x if root else 1.0) * N / 24)
    spd = float(travel) / N if travel else meas; slip = float(np.abs(st - spd).mean()) if len(st) else 0.0
    print("%s: action %s, %d frames per loop (%.2f s) | frames followed %d of %d | measured ground speed %.1f mm per frame = %.2f m per second | travel per loop %.0f mm | used %.1f mm per frame%s | mean foot slip %.1f mm per frame" % (nm, act.name, N, N / 24, len(st), N, meas * 1000, meas * 24, spd * N * 1000, spd * 1000, " (given)" if travel else "", slip * 1000))
    tx = next((nd for o in dt.objects if o is not None and o.type == 'MESH' for m in o.data.materials if m and m.node_tree for nd in m.node_tree.nodes if nd.name == "FaceSticker"), None); pics = None
    if faces and tx: pics = {s: bpy.data.images.load(os.path.abspath(faces + "_face_%s.png" % s)) for s in ("open", "half", "closed")}
    lane_e.rotation_euler = (0, 0, math.radians(90)); C.append(dict(depth=float(depth), nm=nm, rig=rig, cache=cache, N=N, spd=spd, lane=lane_e, y=float(lane), tx=tx, pics=pics, travel_mm=spd * N * 1000, speed_m_s=spd * 24, slip_mm=slip * 1000, frames=N, action=act.name))
json.dump([{k: c[k] for k in ("nm", "action", "frames", "travel_mm", "speed_m_s", "slip_mm")} for c in C], open(os.path.join(OUT, "moves_measured.json"), "w"), indent=1)
if os.environ.get("MEASURE_ONLY"): print("DONE"); sys.exit(0)
far = max(c["spd"] * F for c in C); shot, (cam, sun, g) = stage(res=(960, 540)); scn.cycles.samples = 24; X0 = -far / 2 - 0.2
ys = [c['y'] for c in C]; my = (min(ys) + max(ys)) / 2; cam.data.lens = 38; cam.location = (0.0, min(ys) - 4.6, 4.3); cam.rotation_euler = (Vector((0.0, my, 0.35)) - cam.location).to_track_quat('-Z', 'Y').to_euler()          # high and close, so the lanes do not hide each other
FILE_ = bool(os.environ.get("SINGLE_FILE"))          # single file, seen from the side, the camera travelling with them; each spec's "lane" is then its place along the line (metres)
if FILE_:
    xs = [c["y"] for c in C]; cx = (min(xs) + max(xs)) / 2; wide = (max(xs) - min(xs)) + float(os.environ.get("CAM_MARGIN", 1.6)); D_ = wide / 0.72; CZ, TZ = float(os.environ.get("CAM_Z", 0.85)), float(os.environ.get("TGT_Z", 0.42)); cam.data.lens = 50; vs = float(np.mean([c["spd"] for c in C]))
    m = g.data.materials[0]; nt = m.node_tree; ck = nt.nodes.new("ShaderNodeTexChecker"); ck.inputs["Scale"].default_value = float(os.environ.get("TILES", 60)); ck.inputs["Color1"].default_value = (0.36, 0.48, 0.33, 1); ck.inputs["Color2"].default_value = (0.47, 0.58, 0.43, 1); nt.links.new(ck.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"])          # 0.5 m tiles, so travel and any foot slide can be seen
BL = {30: "half", 31: "closed", 32: "closed", 33: "half", 78: "half", 79: "closed", 80: "closed", 81: "half"}
for f in range(F):
    for c in C:
        k = f % c["N"]
        for pb in c["rig"].pose.bones: pb.matrix_basis = c["cache"][k][pb.name]
        c["lane"].location = (c["y"] + c["spd"] * f, c["depth"], 0) if FILE_ else (X0 + c["spd"] * f, c["y"], 0)
        if c["pics"]: c["tx"].image = c["pics"][BL.get(f, "open")]
    if FILE_: cam.location = (cx + vs * f, -D_, CZ); cam.rotation_euler = (Vector((cx + vs * f, 0, TZ)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.view_layer.update(); scn.render.filepath = os.path.join(OUT, "f_%03d.png" % f); bpy.ops.render.render(write_still=True)
print("DONE")
