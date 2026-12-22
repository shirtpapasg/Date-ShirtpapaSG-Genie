"""make_srt.py: tl_p1.json (the aligned word times) -> out/p5ep23_ex.srt. Rules (the checker, 18 Dec 2026): one cue per sentence; a
sentence of more than 12 words is cut at the comma nearest its middle (no comma: kept whole up to 16 words, else cut before "and", "so",
"to" ... nearest the middle), never inside "carbon dioxide", "water vapour" or "respiratory system"; a cue that is only "Um..." joins the next cue
of its line, and so does a cue said in under 0.6 s with no room to show it for 0.6 s before the next (else its end is held to 0.6 s,
so a mid-line "Um..." still starts its own cue when Pip says it); a line said twice at once (Heart and the buddies on "Now you know!") is one cue;
a cue that starts a sentence starts with a capital (the tail of a cut sentence keeps its small letter); no overlaps."""
import json, re
tl = json.load(open('tl_p1.json'))
def ft(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h:02d}:{m:02d}:{s:06.3f}".replace('.', ',')
KEEP = {("carbon", "dioxide"), ("water", "vapour"), ("respiratory", "system"), ("electrical", "conductor"), ("electrical", "conductors"), ("electrical", "insulator"), ("electrical", "insulators"), ("electric", "current"), ("circuit", "tester"), ("closed", "circuit")}
JOIN = ("and", "but", "so", "to", "into", "then", "because", "or", "with")
HES = lambda t: re.fullmatch(r"(?i)(um|uh|hmm|er)[.!?]*", t.strip())   # a cue that is only "Um..."
low = lambda w: w.lower().strip(".,!?:;")
glued = lambda s, i: (low(s[i - 1]['w']), low(s[i]['w'])) in KEEP   # a cut before word i would split a kept pair

def split_long(s):
    if len(s) <= 12: return [s]
    mid = len(s) / 2
    cut = [i for i in range(3, len(s) - 2) if s[i - 1]['w'][-1] in ',:;' and not glued(s, i)]
    if not cut:
        if len(s) <= 16: return [s]
        cut = [i for i in range(3, len(s) - 2) if low(s[i]['w']) in JOIN and not glued(s, i)] or [i for i in range(3, len(s) - 2) if not glued(s, i)]
    i = min(cut, key=lambda i: abs(i - mid))
    return split_long(s[:i]) + split_long(s[i:])

out = []
for id in tl['order']:
    L = tl['lines'].get(id)
    if not L: continue
    sents, cur = [], []
    for w in L['words']:
        cur.append(w)
        if w['w'][-1] in '.!?': sents.append(cur); cur = []
    if cur: sents.append(cur)
    cues = []
    for s in sents:
        for k, part in enumerate(split_long(s)): cues.append([part[0]['a'], part[-1]['b'] + .25, ' '.join(x['w'] for x in part), k == 0])
    i = 0
    while i < len(cues) - 1:   # a short cue ("Um...", or one with no room for 0.6 s before the next) joins the next cue of its line
        if cues[i][1] - .25 - cues[i][0] < .6 and (HES(cues[i][2]) or cues[i + 1][0] - .02 - cues[i][0] < .65):
            cues[i + 1] = [cues[i][0], cues[i + 1][1], cues[i][2] + ' ' + cues[i + 1][2], cues[i][3]]; del cues[i]
        else: i += 1
    out += cues
out.sort(key=lambda c: c[0])
ded = []
for c in out:   # the same words at the same moment: one cue
    if ded and c[2].lower() == ded[-1][2].lower() and c[0] < ded[-1][1]: ded[-1][1] = max(ded[-1][1], c[1]); continue
    ded.append(c)
out = ded
for i in range(len(out)):
    nx = out[i + 1][0] if i + 1 < len(out) else tl['END']
    out[i][1] = max(out[i][0] + .3, min(max(out[i][1], out[i][0] + .6), nx - .02))
    if out[i][3]: out[i][2] = out[i][2][0].upper() + out[i][2][1:]
open('out/p5ep23_ex.srt', 'w').write('\n'.join(f"{i + 1}\n{ft(c[0])} --> {ft(c[1])}\n{c[2]}\n" for i, c in enumerate(out)))
short = [c for c in out if c[1] - c[0] < .6 - 1e-6]; over = sum(1 for i in range(len(out) - 1) if out[i][1] > out[i + 1][0])
split = sum(1 for i in range(len(out) - 1) if (low(out[i][2].split()[-1]), low(out[i + 1][2].split()[0])) in KEEP)
print(f"srt: {len(out)} cues; shorter than 0.6 s: {len(short)} {[c[2] for c in short]}; overlaps: {over}; split pairs: {split}; longest: {max(len(c[2].split()) for c in out)} words")
