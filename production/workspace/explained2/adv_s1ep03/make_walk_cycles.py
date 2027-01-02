#!/usr/bin/env python3
"""make_walk_cycles.py (TheOneApp, Adventure S1 EP2/EP3, 2 Dec 2026): the teacher's approved cut-out puppet WALK, version B
(armless, legless painted bodies + added arms and legs: ../characters/adventure_puppet/puppet_rig.py, characters pipB, momoB, basilB),
pre-rendered as one loopable 60 fps cycle per buddy, in the BODY'S OWN FRAME (the walk's forward travel X = v t is taken out), so the page
draws frame i of the cycle at x0 + v_screen * t and the planted feet stay planted (no slide).
    python3 make_walk_cycles.py <outdir> [zoom=2.0]
-> <outdir>/<who>_NN.png (RGBA, straight alpha, NN = 00..53: one 0.9 s cycle = two steps at 60 fps) + <outdir>/walk.json:
   per buddy the frame size, the anchor (the ground point under the hip at X = 0, in frame pixels), the screen speed at the frame's own
   size (px/s) and the body height in frame pixels (for scaling to a shot's height)."""
import sys, os, json, math
import numpy as np, cv2
RIG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "characters", "adventure_puppet")
sys.path.insert(0, RIG)
import puppet_rig as PR

out = sys.argv[1]; Z = float(sys.argv[2]) if len(sys.argv) > 2 else 2.0
os.makedirs(out, exist_ok=True)
man = {}
for who in ("pip", "momo", "basil"):
    rig = PR.Rig(who + "B")
    n = int(round(rig.T * rig.fps))                      # 54 frames
    sc = rig.scale * Z                                    # picture px -> frame px
    # the frame window in body space: the whole padded picture plus room for the swinging legs
    x0p, x1p = rig.x_left - 40, rig.x_right + 120         # picture x range
    top, floor = rig.top - 30, rig.floor + 30
    W = int(math.ceil((x1p - x0p) * sc)); H = int(math.ceil((floor - top) * sc))
    for i in range(n):
        t = i / rig.fps
        X = rig.v * t
        # render with the camera following the body: picture point (x0p + X, top) -> frame (0, 0)
        S = np.array([[sc, 0, -(x0p + X) * sc], [0, sc, -top * sc], [0, 0, 1.0]])
        S2 = S @ PR.A_tr(0, 0)
        canvas = np.zeros((H, W, 4), np.float32)
        _, bob, Mb = rig.body_state(t)
        bones = rig.body_bones(t, Mb)
        for far in (True, False):
            Ts, _ = rig.leg_bones(t, far, Mb)
            m = rig.legs[far]; m.draw(canvas, m.skin([S2 @ T for T in Ts]))
        if "far" in rig.sprites: rig._sprite(canvas, S2 @ Mb, "far", t)
        rig.body.draw(canvas, rig.body.skin([S2 @ T for T in bones]))
        if "near" in rig.sprites: rig._sprite(canvas, S2 @ Mb, "near", t)
        a = np.clip(canvas[..., 3], 0, 255)
        rgb = np.where(a[..., None] > 0, canvas[..., :3] / np.maximum(a[..., None], 1e-3) * 255, 0)
        img = np.dstack([np.clip(rgb, 0, 255), a]).astype(np.uint8)
        cv2.imwrite(os.path.join(out, f"{who}_{i:02d}.png"), img)
    man[who] = dict(n=n, w=W, h=H, ax=round((rig.hip[0] - x0p) * sc, 2), ay=round((rig.floor - top) * sc, 2),
                    v=round(rig.v * sc, 3), bodyH=round((rig.floor - rig.top) * sc, 2), fps=rig.fps)
    print(who, man[who], flush=True)
json.dump(man, open(os.path.join(out, "walk.json"), "w"))
open(os.path.join(out, "walk.js"), "w").write("window.WALKMAN=" + json.dumps(man) + ";")
