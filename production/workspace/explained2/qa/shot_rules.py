#!/usr/bin/env python3
"""shot_rules.py <epdir> <shot_census.json> [--video v.mp4] [--part 1] [--out report.txt]

The six rules of the STAGED-SHOT method (teacher, 29 Nov 2026, P4 EP3; kit/stage.js), checked on kit/shot_check.js's census, the timeline
(tl_p<part>.json: every line's word times) and, with --video, the rendered picture:
  (i)   no cut inside a voiced line: every cut lies in a gap (after one line's last word ends, before the next line's first word starts);
        a cut between two lines of the SAME speaker needs a pause of at least 0.4 s.
  (ii)  no near-duplicate consecutive framings: two shots in a row need a new subject or a shot size at least one step apart
        (WIDE > MED / TWO > CU; INS, CARD, REACT, MOVE count as their own kind); on the video, the frames either side of a cut must differ
        (more than 35 % of the pixels by more than 18 levels in any colour channel, at 96x54).
  (iii) every face (head box: the painted top of a buddy, Basil's hat, GLITCH's top half with the antenna, a guest's face box), every speech
        bubble and every comic sound-word wholly inside the frame (a 2 px margin), in every sample outside a MOVE; a character still
        rolling or walking in or out (its head box travelling sideways > 15 px per sample at the edge) is listed apart as an entrance, not a crop.
        Close-ups: the headroom (frame top to the top of the head / hat) is reported, target about 8-12 % of the height.
  (iv)  the speaking character is in the shot (head inside the frame) for at least 90 % of their voiced span (Heart, the off-screen
        narrator, is exempt).
  (v)   no shot longer than 10 s (the declared shot list; qa/hold_check.py measures the video).
  (vi)  at most 2 camera moves in the episode (MOVE shots; qa/camera_motion_check.py measures the video).
  (+)   every scene opens on its WIDE (or a full-frame INS / CARD).
  (+)   a buddy never speaks without a moving mouth (teacher, 3 Dec 2026): through its own lines (and chants) only its talking paintings
        (<who>_sit_closed / _half / _wide [_blink]) are on screen, never a mouthless pose painting (keepPose, cheer, oops, pointing, ...).
Exit 1 when any rule fails."""
import sys, json, argparse, subprocess, os
import numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('epdir'); ap.add_argument('census'); ap.add_argument('--video'); ap.add_argument('--part', default='1'); ap.add_argument('--out'); ap.add_argument('--basil-set', default='')
a = ap.parse_args()
C = json.load(open(a.census)); TL = json.load(open(os.path.join(a.epdir, f'tl_p{a.part}.json')))
shots = C['shots']; S = C['samples']; W, H, M = 1920, 1080, 2
out = []; fails = {}
def P(s=''): out.append(s)
def fail(rule, msg): fails.setdefault(rule, []).append(msg)
lines = [dict(id=i, who=TL['lines'][i]['who'], a=TL['lines'][i]['words'][0]['a'], b=TL['lines'][i]['words'][-1]['b']) for i in TL['order']]
lines.sort(key=lambda L: L['a'])
cuts = [s['t0'] for s in shots[1:]]
P(f"STAGED-SHOT CHECK: {len(shots)} shots, {len(cuts)} cuts, {len(lines)} voiced lines, {len(S)} samples, END {C['END']:.2f} s")
if C.get('errors'): P(f"page errors: {C['errors']}")
# (i) cuts inside lines
P('\n(i) cuts inside voiced lines')
for s in shots[1:]:
    t = s['t0']; inside = [L for L in lines if L['a'] < t < L['b']]
    prev = [L for L in lines if L['b'] <= t]; nxt = [L for L in lines if L['a'] >= t]
    pv = prev[-1] if prev else None; nx = nxt[0] if nxt else None
    gap = f"gap {pv['id'] if pv else '-'} ends {pv['b']:.2f} | cut {t:.2f} | {nx['id'] if nx else '-'} starts {nx['a']:.2f}" if pv and nx else f"cut {t:.2f}"
    if inside: fail('i', f"cut {t:.2f} inside {inside[0]['id']} ({inside[0]['a']:.2f}-{inside[0]['b']:.2f})"); P(f"  FAIL shot {s['i']}: {gap}")
    elif pv and nx and pv['who'] == nx['who'] and nx['a'] - pv['b'] < .4: fail('i', f"cut {t:.2f} between two lines of {pv['who']} with a {nx['a'] - pv['b']:.2f} s pause"); P(f"  FAIL shot {s['i']}: same speaker, short pause: {gap}")
    else: P(f"  ok   shot {s['i']:>2} {s['kind']:5}: {gap}")
n_i = len(fails.get('i', []))
# (ii) near-duplicates (declared)
P('\n(ii) consecutive framings')
STEP = {'WIDE': 0, 'MED': 1, 'TWO': 1, 'CU': 2}
for p_, s in zip(shots, shots[1:]):
    same_subj = sorted(p_['subj']) == sorted(s['subj']) and p_['scene'] == s['scene']   # across a change of scene (a new set) the measured picture change decides
    if same_subj and p_['kind'] == s['kind']: fail('ii', f"shots {p_['i']}->{s['i']}: same subject and size ({s['kind']})")
    elif same_subj and p_['kind'] in STEP and s['kind'] in STEP and abs(STEP[p_['kind']] - STEP[s['kind']]) < 1: fail('ii', f"shots {p_['i']}->{s['i']}: same subject, size step < 1")
vid = {}
if a.video:
    w, h = 96, 54
    # colour, not grey: a change of backdrop hue (cream -> pale green) is a real change of picture even at the same brightness
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', f'scale={w}:{h}:flags=area,format=rgb24', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    F = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3).astype(np.int16)
    # the video's own frame rate (30 Nov: Explained renders at 60 fps; earlier episodes 30): the cut's first frame is t0 x that rate
    _r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', a.video], capture_output=True, text=True).stdout.strip() or '30/1'
    VFPS = (lambda n, d=1: float(n) / float(d))(*_r.split('/'))
    for s in shots[1:]:   # (a cut out of a MOVE is skipped: the move lands on its next framing by design)
        k = int(np.ceil(s['t0'] * VFPS - 1e-6))
        # (4 Dec, P4 EP4 at 60 fps) the cut's first frame is the first one the renderer draws in the new shot: render.js draws frame k at
        # t = k / FPS and kit/stage.js switches when t >= t0, so a t0 a hair above a frame time (3.1500000000000004 at 60 fps: frame 189 is
        # 3.15, still the old shot) cuts one frame later; step on to that frame (the same float test; nothing changes where it already held)
        while k / VFPS < s['t0']: k += 1
        if 0 < k < len(F): d = float((np.abs(F[k] - F[k - 1]).max(axis=2) > 18).mean()); vid[s['i']] = d
        # the transition kit (../transitions.js, 30 Nov): a POP! back (subj "pop-back") is not a cut: it grows out of the shot before it and
        # lands on the shot after it, like a MOVE (backward compatible: no earlier episode has that subject)
        trx = lambda x: x['kind'] == 'MOVE' or 'pop-back' in x['subj'] or 'shrink-in' in x['subj']
        if s['i'] in vid and vid[s['i']] < .35 and not trx(s) and not trx(shots[s['i'] - 2]): fail('ii', f"shot {s['i']} at {s['t0']:.2f}: only {vid[s['i']] * 100:.0f} % of the picture changes at the cut")
for p_, s in zip(shots, shots[1:]):
    P(f"  {'ok  ' if not any(f'shots {p_[chr(105)]}->' in m or f'shot {s[chr(105)]} at' in m for m in fails.get('ii', [])) else 'FAIL'} {p_['i']:>2} {p_['kind']:5} {'+'.join(p_['subj']):22} -> {s['i']:>2} {s['kind']:5} {'+'.join(s['subj']):22}" + (f"  picture change {vid[s['i']] * 100:.0f} %" if s['i'] in vid else ''))
# (iii) faces, bubbles, sound-words in frame
P('\n(iii) faces / hats / bubbles / sound-words inside the frame (every sample outside a MOVE)')
inside = lambda b: b[0] >= -M and b[1] >= -M and b[2] <= W + M and b[3] <= H + M
crop = {}; enter = {}; hr = {}
prevpos = {}
for smp in S:
    if smp['kind'] == 'MOVE' or not smp['shot']: continue
    for who, c in smp['chars'].items():
        hb = c.get('head')
        if not hb: continue
        key = (smp['shot'], who); moving = key in prevpos and abs((prevpos[key][0] + prevpos[key][2]) - (hb[0] + hb[2])) / 2 > 15; prevpos[key] = hb   # an entrance travels sideways (a pose swap's stretch does not count)
        offscreen = hb[2] < 0 or hb[0] > W or hb[3] < 0 or hb[1] > H
        if not inside(hb) and not offscreen:
            (enter if moving else crop).setdefault(key, []).append((smp['t'], hb))
        if smp['kind'] == 'CU' and who in shots[smp['shot'] - 1]['subj']: hr.setdefault(smp['shot'], []).append(hb[1] / H)
    for bb in smp['bub']:
        if not inside(bb[1:]): crop.setdefault((smp['shot'], 'bubble ' + bb[0]), []).append((smp['t'], bb[1:]))
    for sf in smp['sfx']:
        if not inside(sf[1:]): crop.setdefault((smp['shot'], 'sound-word ' + sf[0]), []).append((smp['t'], sf[1:]))
for (sh, who), L in sorted(crop.items()):
    fail('iii', f"shot {sh} {who}: outside the frame in {len(L)} samples ({L[0][0]:.2f}-{L[-1][0]:.2f} s), e.g. box {L[0][1]}"); P(f"  FAIL shot {sh} {who}: {len(L)} samples {L[0][0]:.2f}-{L[-1][0]:.2f}, e.g. {L[0][1]}")
for (sh, who), L in sorted(enter.items()): P(f"  entrance (allowed): shot {sh} {who} rolling / walking in, {L[0][0]:.2f}-{L[-1][0]:.2f} s")
if not crop: P('  ok: no face, hat, bubble or sound-word cut by the frame edge')
for sh, v in sorted(hr.items()): P(f"  close-up shot {sh}: headroom {min(v) * 100:.1f}-{max(v) * 100:.1f} % of the height (target about 8-12 %)")
# (iv) the speaker in the shot
P('\n(iv) the speaking character is in the shot')
for L in lines:
    if L['who'] in ('heart', 'chant'): continue
    sm = [x for x in S if L['a'] <= x['t'] <= L['b'] and x['kind'] != 'MOVE']
    ok = [x for x in sm if L['who'] in x['chars'] and x['chars'][L['who']].get('head') and inside(x['chars'][L['who']]['head'])]
    share = len(ok) / max(1, len(sm))
    if share < .9: fail('iv', f"{L['id']} ({L['who']}): in the shot in {share * 100:.0f} % of its samples")
    P(f"  {'ok  ' if share >= .9 else 'FAIL'} {L['id']:6} {L['who']:7} {share * 100:5.1f} % of {len(sm)} samples")
# (v) shot lengths
P('\n(v) shot lengths (<= 10 s)')
lens = [(s['t1'] - s['t0'], s) for s in shots]; lmax = max(lens, key=lambda x: x[0])
for d, s in lens:
    if d > 10: fail('v', f"shot {s['i']} is {d:.1f} s")
P(f"  longest shot {lmax[0]:.2f} s (shot {lmax[1]['i']}, {lmax[1]['label']}); mean {np.mean([d for d, _ in lens]):.2f} s")
# (vi) moves
P('\n(vi) camera moves (<= 2 in the episode)')
mv = [s for s in shots if s['kind'] == 'MOVE']
if len(mv) > 2: fail('vi', f"{len(mv)} MOVE shots")
for s in mv: P(f"  MOVE shot {s['i']} {s['t0']:.2f}-{s['t1']:.2f}: {s['label']}")
P(f"  {len(mv)} move(s)")
# (+) GLITCH keeps at least 60 px clear of every buddy (the standing rule; body boxes, so it is a safe, conservative measure)
P('\n(+) GLITCH >= 60 px from every buddy (painted body boxes)')
near = {}
for smp in S:
    g = smp['chars'].get('glitch', {}).get('body')
    if not g or smp['kind'] == 'MOVE': continue
    for who in ('pip', 'momo', 'basil'):
        b_ = smp['chars'].get(who, {}).get('body')
        if not b_: continue
        gap = max(b_[0] - g[2], g[0] - b_[2], b_[1] - g[3], g[1] - b_[3])
        if gap < 60: near.setdefault((smp['shot'], who), []).append((smp['t'], gap))
for (sh, who), L in sorted(near.items()): fail('+', f"shot {sh}: GLITCH {min(x[1] for x in L)} px from {who}"); P(f"  FAIL shot {sh}: GLITCH {min(x[1] for x in L)} px from {who} ({L[0][0]:.2f}-{L[-1][0]:.2f} s)")
if not near: P('  ok: GLITCH is never within 60 px of a buddy')
# (+) NO FROZEN POSE (teacher, 29 Nov 2026: "the pet buddies are raising their hands for so long without moving"): a character on screen
#     never holds one exact picture (the same painting at the same screen transform, i.e. the same pixels) for more than 1.0 s, and never
#     holds a raised-arm pose (waving, cheer, hi5) for more than 1.5 s without moving (its body's rotation range under 1.5 deg)
P('\n(+) no frozen pose (same pixels > 1.0 s) and no still raised arm (> 1.5 s)')
runs = {}; frozen = []; armup = []
def close_run(key, R):
    if not R: return
    if R['kind'] == 'f' and R['t1'] - R['t0'] > 1.0: frozen.append((key, R['t0'], R['t1'], R['pose']))
    # a wave rocks about +-4.6 deg, a cheer hops and tilts; the idle breathing sway (+-0.35 deg) does not count
    if R['kind'] == 'a' and R['t1'] - R['t0'] > 1.5 and R['rmax'] - R['rmin'] < 1.5: armup.append((key, R['t0'], R['t1'], R['pose']))
cur_f, cur_a = {}, {}
for smp in S:
    if smp['kind'] == 'MOVE': 
        for k in list(cur_f): close_run(k, cur_f.pop(k))
        for k in list(cur_a): close_run(k, cur_a.pop(k))
        continue
    seen = set()
    for who, c in smp['chars'].items():
        if 'sig' not in c or not c.get('body') or c['body'][2] < 0 or c['body'][0] > W: continue
        key = (smp['shot'], who); seen.add(key)
        R = cur_f.get(key)
        if R and R['sig'] == c['sig']: R['t1'] = smp['t']
        else: close_run(key, R); cur_f[key] = {'kind': 'f', 'sig': c['sig'], 't0': smp['t'], 't1': smp['t'], 'pose': c['pose']}
        raised = any(x in c['pose'] for x in ('waving', 'wave', 'cheer', 'hi5'))
        A_ = cur_a.get(key)
        if raised and A_ and A_['pose'] == c['pose']:
            A_['t1'] = smp['t']; A_['rmin'] = min(A_['rmin'], c['rot']); A_['rmax'] = max(A_['rmax'], c['rot']); A_['xmin'] = min(A_['xmin'], c['tx']); A_['xmax'] = max(A_['xmax'], c['tx']); A_['ymin'] = min(A_['ymin'], c['ty']); A_['ymax'] = max(A_['ymax'], c['ty'])
        else:
            close_run(key, A_); cur_a.pop(key, None)
            if raised: cur_a[key] = {'kind': 'a', 'pose': c['pose'], 't0': smp['t'], 't1': smp['t'], 'rmin': c['rot'], 'rmax': c['rot'], 'xmin': c['tx'], 'xmax': c['tx'], 'ymin': c['ty'], 'ymax': c['ty']}
    for k in [k for k in cur_f if k not in seen]: close_run(k, cur_f.pop(k))
    for k in [k for k in cur_a if k not in seen]: close_run(k, cur_a.pop(k))
for k in list(cur_f): close_run(k, cur_f.pop(k))
for k in list(cur_a): close_run(k, cur_a.pop(k))
for (sh, who), a0, a1, pose in frozen: fail('+', f"shot {sh}: {who} frozen {a1 - a0:.1f} s ({a0:.2f}-{a1:.2f}, {pose})"); P(f"  FAIL shot {sh}: {who} frozen (same pixels) {a1 - a0:.1f} s, {a0:.2f}-{a1:.2f} ({pose})")
for (sh, who), a0, a1, pose in armup: fail('+', f"shot {sh}: {who} raised arm still {a1 - a0:.1f} s ({pose})"); P(f"  FAIL shot {sh}: {who} raised arm without motion {a1 - a0:.1f} s, {a0:.2f}-{a1:.2f} ({pose})")
if not frozen and not armup: P('  ok: every character on screen keeps moving (no frozen pose over 1.0 s, no still raised arm over 1.5 s)')
# (+) GLITCH'S EYES (teacher, 29 Nov 2026: "fix the eyes"): nothing in his screen readout may cover his screen eyes (a face like any other)
P("\n(+) GLITCH's screen eyes never covered by his screen readout")
ge = [(smp['t'], smp['shot'], g[4]) for smp in S for g in smp.get('geyes', []) if g[4] > .02]
if ge: fail('+', f"GLITCH's eyes covered in {len(ge)} samples (e.g. shot {ge[0][1]} at {ge[0][0]:.2f}, {ge[0][2] * 100:.0f} %)"); P(f"  FAIL GLITCH's eyes covered in {len(ge)} samples, e.g. shot {ge[0][1]} at {ge[0][0]:.2f} ({ge[0][2] * 100:.0f} % of the eye area)")
else: P(f"  ok: his eyes are clear in all {sum(len(smp.get('geyes', [])) for smp in S)} samples where he is on screen")
# (+) ART (teacher, 29 Nov 2026, on the live P4 EP3: "Why is basil's hat like this?" and "pip's goggle's glasses is cut off"): when an episode
#     draws Basil from a painted set (--basil-set, e.g. basil_det_), every Basil sprite on screen must come from it and no code-drawn hat may
#     show; Pip's goggles (data-gog) must never have anything drawn over their lenses
if a.basil_set or any(smp.get('art') for smp in S):
    P(f"\n(+) art: Basil painted only{' (' + a.basil_set + '*)' if a.basil_set else ''}; no code hat; Pip's goggles whole")
    if a.basil_set:
        bad = sorted({(smp['shot'], f) for smp in S for f in smp.get('art', {}).get('basilSprites', []) if not f.startswith(a.basil_set)})
        nb = sum(len(smp.get('art', {}).get('basilSprites', [])) for smp in S)
        if bad: fail('+', f"Basil drawn with non-painted sprites: {bad[:5]}"); P(f"  FAIL Basil not from the painted set in {len(bad)} shot/sprite pairs, e.g. {bad[:4]}")
        else: P(f"  ok: all {nb} Basil sprite draws come from {a.basil_set}*")
    hats = sum(smp.get('art', {}).get('codeHat', 0) for smp in S)
    if a.basil_set and hats: fail('+', f"a code-drawn hat in {hats} samples"); P(f"  FAIL a code-drawn hat shows in {hats} samples")
    elif a.basil_set: P("  ok: no code-drawn hat anywhere")
    gog = [(smp['t'], smp['shot'], c) for smp in S for c in smp.get('art', {}).get('gog', []) if c > .01]
    ng = sum(len(smp.get('art', {}).get('gog', [])) for smp in S)
    if gog: fail('+', f"Pip's goggles covered in {len(gog)} samples (e.g. shot {gog[0][1]} at {gog[0][0]:.2f}, {gog[0][2] * 100:.0f} %)"); P(f"  FAIL Pip's lenses covered in {len(gog)} samples, e.g. shot {gog[0][1]} at {gog[0][0]:.2f}")
    else: P(f"  ok: Pip's goggles whole in all {ng} samples where he is on screen")
# (+) A BUDDY NEVER SPEAKS WITHOUT A MOVING MOUTH (teacher, 3 Dec 2026, P5 EP7 0:07: "Basil mouth not moving as he speaks"; before that
#     22 Nov: "both pip and basil mouth not moving"). The pose paintings have no lip-sync mouths: only the talking paintings
#     (<who>_[set_]sit_closed / _half / _wide, with or without _blink) move the mouth. In every sample inside a buddy's own voiced line (first
#     word to last word; a chant counts for each buddy in it), every painting of that buddy on screen must be a talking one. A back view
#     (<who>_back: the face turned away) is listed, not failed. A census without painting ids (older kits) is reported as not checked.
P('\n(+) a buddy never speaks without a moving mouth (the talking painting on screen through every own line)')
import re
BUDS = ('pip', 'momo', 'basil')
def _talk(who, sp): return re.match(rf'^{who}_(?:[a-z0-9]+_)*sit_(?:blink|(?:closed|half|wide)(?:_blink)?)$', sp) is not None
def _sprites(c):
    if c.get('sig'): return [x.split(':')[0] for x in c['sig'].split(';') if x]
    return [c['pose']] if c.get('pose') else None
mute = []; backs = []; unchecked = 0; nchk = 0
for i in TL['order']:
    L0 = TL['lines'][i]; wv = L0['who']
    if wv == 'chant': whos = [w for w in (L0.get('tracks') or {w: 1 for w in BUDS}) if w in BUDS]
    elif wv in BUDS: whos = [wv]
    else: continue
    ws = L0.get('words') or []
    la, lb = (ws[0]['a'], ws[-1]['b']) if ws else (L0['t'], L0.get('end', L0['t'] + L0.get('dur', 0)))
    for who in whos:
        bad = []
        for smp in S:
            if not (la <= smp['t'] <= lb): continue
            c = smp['chars'].get(who)
            if not c or not c.get('head'): continue
            hb = c['head']
            if hb[2] < 0 or hb[0] > W or hb[3] < 0 or hb[1] > H: continue
            sp = _sprites(c)
            if sp is None: unchecked += 1; continue
            nchk += 1
            nt = [x for x in sp if not _talk(who, x)]
            if nt and all(re.search(r'_back$', x) for x in nt): backs.append((i, who, smp['t'], nt[0])); continue
            nt = [x for x in nt if not re.search(r'_back$', x)]
            if nt: bad.append((smp['t'], smp['shot'], nt[0]))
        if bad: mute.append((i, who, la, lb, bad))
for i, who, la, lb, bad in mute:
    sps = sorted({b[2] for b in bad}); shs = sorted({b[1] for b in bad})
    fail('+', f"{i} ({who}, {la:.2f}-{lb:.2f} s): speaks without a moving mouth in {len(bad)} samples ({bad[0][0]:.2f}-{bad[-1][0]:.2f} s, shot {', '.join(map(str, shs))}, painting {', '.join(sps)})")
    P(f"  FAIL {i:8} {who:6} {la:7.2f}-{lb:7.2f}: no moving mouth {bad[0][0]:.2f}-{bad[-1][0]:.2f} s in {len(bad)} samples (shot {', '.join(map(str, shs))}; {', '.join(sps)})")
if backs: P(f"  note: a back view (face turned away) during its own line in {len(backs)} samples, e.g. {backs[0][0]} {backs[0][1]} at {backs[0][2]:.2f} ({backs[0][3]})")
if unchecked: P(f"  note: {unchecked} speaking samples not checked (this census has no painting ids; re-run ../kit/shot_check.js)")
if not mute: P(f"  ok: every buddy line shows the talking painting ({nchk} speaking samples on screen checked)")
# (+) scenes open on a wide
P('\n(+) every scene opens on its WIDE (or a full-frame INS / CARD)')
seen = set()
for s in shots:
    if s['scene'] in seen: continue
    seen.add(s['scene']); okk = s['kind'] in ('WIDE', 'INS', 'CARD')
    if not okk: fail('+', f"scene {s['scene']} opens on {s['kind']}")
    P(f"  {'ok  ' if okk else 'FAIL'} {s['scene']}: opens on shot {s['i']} {s['kind']}")
P('\nSUMMARY: ' + ('ALL RULES PASS' if not fails else 'FAILS: ' + '; '.join(f"({k}) {len(v)}" for k, v in fails.items())))
P(f"  cuts inside lines: {n_i} · cropped faces/hats/bubbles/sound-words: {len(crop)} runs · longest shot {lmax[0]:.2f} s · moves {len(mv)}")
for k, v in fails.items():
    for m in v: P(f"  ({k}) {m}")
txt = '\n'.join(out); print(txt)
if a.out: open(a.out, 'w').write(txt + '\n')
sys.exit(1 if fails else 0)
