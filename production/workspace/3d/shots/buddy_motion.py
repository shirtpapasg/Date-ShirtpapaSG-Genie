"""Shared motion rules for the jointed buddies.
Arm clearance was measured with arm_clearance.py (share of the arm inside the body at each swing angle):
  Pip   - (arms on his sides, pointing out) safe from 24 forward to 28 back with the arm 6 degrees further out.
  Momo  - safe forward; needs 8 degrees out, plus 1 more degree out per degree of backward swing, back limit 12.
  Basil - safe everywhere once the arm is 8 degrees out.
Angles are bone Euler degrees: x negative = forward/up, z negative = outward for the LEFT arm (mirrored on the right)."""
ARM = {'Pip': dict(fwd=-36, back=36, out=0, per_back=0.0),          # measured on the teacher's final shape: clear across the whole swing
       'Momo': dict(fwd=-40, back=14, out=0, per_back=0.0),          # measured on the teacher's final shape: her arms start partly tucked into the shoulders, forward is clearest
       'Basil': dict(fwd=-28, back=24, out=8, per_back=0.0),
       'BasilOld': dict(fwd=-24, back=24, out=0, per_back=0.0)}       # one-piece Basil: skinned arms, no clearance rule needed
LEG = {'Pip': 22, 'Momo': 26, 'BasilOld': 30, 'Basil': 30}      # leg swing each way, degrees: smaller for short, wide legs
def walk_arm(name, s):
    """Arm angles for a walk swing, s from -1 (forward) to +1 (back). Returns x and the outward angle (positive number)."""
    a = ARM[name]; x = (a['fwd'] + a['back']) / 2 + (a['back'] - a['fwd']) / 2 * s
    return x, a['out'] + a['per_back'] * max(0.0, x)
def clear_arms(name, pose):
    """Keep low-hanging arms out of the body: clamp the backward swing and enforce the measured outward angle."""
    if name == "BasilOld": return pose
    a = ARM[name]
    for side, sg in (('.L', -1), ('.R', 1)):
        k = 'arm' + side
        x, y, z = pose.get(k, (0.0, 0.0, 0.0))
        if x < -70: continue                                  # raised arm (wave, hop): clear of the body already
        fade = min(1.0, (x + 70) / 15.0)                      # ease the rule in as the arm comes down
        xb = min(x, a['back']); need = a['out'] + a['per_back'] * max(0.0, xb)
        out_now = z * sg                                      # positive = outward
        out = max(out_now, need) if out_now > -5 else out_now  # arms deliberately crossed in front (clap) are left alone
        pose[k] = (x + (xb - x) * fade, y, (out_now + (out - out_now) * fade) * sg)
    return pose
