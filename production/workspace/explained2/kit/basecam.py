"""kit/basecam.py: reads kit/camprobe.js's output and finds the base staging's own camera CUTS (a jump between two frames) and MOVES
(a push-in, pull-back or pan: the camera changing over several frames). Used by kit/plan_shots.py and kit/motion_check.py.
  python3 ../kit/basecam.py <camprobe.json>     prints the cuts and moves"""
import json, sys
def scr(c, p):   # the screen point of world point p under the camera c = [z, cx, cy] (art22.js camPt)
    z, cx, cy = c; return (z * p[0] - (z - 1) * cx, z * p[1] - (z - 1) * cy)
REF = ((480, 270), (1440, 810))
def disp(a, b):
    return max(max(abs(x - y) for x, y in zip(scr(a, p), scr(b, p))) for p in REF)
def events(probe, jump=40, still=.25):
    F = probe['frames']; fps = probe['fps']; cuts = []; moving = []
    for i in range(1, len(F)):
        (sa, A), (sb, B) = F[i - 1], F[i]
        if sa != sb: continue
        da = {k: v for k, *v in A}; db = {k: v for k, *v in B}
        if set(da) != set(db): cuts.append(i); continue
        d = max([disp(da[k], db[k]) for k in da] or [0])
        if d > jump: cuts.append(i)
        elif d > still: moving.append(i)
    # a jump next to other jumps or to moving frames is a FAST move (a whip), not a cut; an isolated jump is a cut
    js = set(cuts); mvs = set(moving); real = []
    for i in cuts:
        if any((i + d) in js or (i + d) in mvs for d in (-2, -1, 1, 2)): moving.append(i)
        else: real.append(i / fps)
    cuts = real; moving.sort()
    # moving frames -> intervals (gaps <= 3 frames joined)
    mv = []
    for i in moving:
        if mv and i - mv[-1][1] <= 3: mv[-1][1] = i
        else: mv.append([i, i])
    moves = [((a - 1) / fps, b / fps) for a, b in mv if b - a >= 2]
    return cuts, moves
if __name__ == '__main__':
    P = json.load(open(sys.argv[1])); c, m = events(P)
    print('base cuts:', len(c), ' '.join(f'{x:.2f}' for x in c)); print('base moves:', len(m)); [print(f'  {a:7.2f} - {b:7.2f}') for a, b in m]
