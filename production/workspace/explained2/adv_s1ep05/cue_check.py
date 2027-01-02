"""cue_check.py: before the mix, every sound cue must have a finite time and, for every one-shot of song.js that takes a value, a finite
value (S1 EP1's first mix went silent from 5:10 when two cues were sent without one). python3 cue_check.py [cues_p1.json]"""
import json, re, sys, math
cues = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "cues_p1.json"))
sig = {}
for m in re.finditer(r"^\s+([a-z0-9]+): ?\(t(, ?[a-z]+)?\)", open("song.js").read(), re.M): sig.setdefault(m.group(1), bool(m.group(2)))
bad = []
for e in cues["ev"]:
    if not isinstance(e.get("t"), (int, float)) or not math.isfinite(e["t"]): bad.append(("time", e))
    if e["k"].startswith("trx_"): continue   # the transitions' own sounds (../transitions_sfx.js)
    if e["k"] not in sig: bad.append(("unknown sound", e))
    elif sig[e["k"]] and not (isinstance(e.get("v"), (int, float)) and math.isfinite(e["v"])): bad.append(("no value", e))
for k, L in cues["R"].items():
    for a, b in L:
        if not (math.isfinite(a) and math.isfinite(b)): bad.append(("bed", k, a, b))
print(len(cues["ev"]), "cues,", sum(len(v) for v in cues["R"].values()), "bed spans;", "BAD:" if bad else "all finite, every valued sound has its value")
for b in bad: print("  ", b)
sys.exit(1 if bad else 0)
