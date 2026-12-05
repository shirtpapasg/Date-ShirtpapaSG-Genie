"""beats.py -> the beat table (section 5) and the shot plan (section 5b) of script v3, with the series model's times."""
import script_v3_beats as beats
rows, story, end, nw, lg = beats.model()
def mmss(t): return f"{int(t // 60)}:{t % 60:04.1f}"
NAMES = {"heart": "Heart", "pip": "Pip", "momo": "Momo", "basil": "Basil", "glitch": "GLITCH", "lim": "Uncle Lim", "all": "All three"}
KIND = {"WIDE": "WIDE", "MED": "MEDIUM", "TWO": "TWO-SHOT", "CU": "CLOSE-UP", "INS": "INSERT", "REACT": "REACTION", "CARD": "CARD", "MOVE": "MOVE"}
# --- shots: a new shot at every row whose shot is not "="
shots = []
scene_t = {}
for r in rows: scene_t.setdefault(r[1], r[0])
for r in rows:
    it = r[2]; sh = it[2] if it[0] == "H" else it[4]
    if sh == "=": shots[-1]["lines"].append(it[1] if it[0] == "L" else f"hold {it[1]}s"); continue
    shots.append({"t": r[0], "scene": r[1], "kind": sh[0], "what": sh[1], "lines": [it[1] if it[0] == "L" else f"hold {it[1]}s"]})
for i, s in enumerate(shots):
    s["t1"] = shots[i + 1]["t"] if i + 1 < len(shots) else story
    # a scene's last shot ends at the scene's end (the 1.0 s between scenes belongs to it)
    s["len"] = s["t1"] - s["t"]
out = []
out.append("| Time | Line | Who | Exact words | Shot (size: subject) | Acting · on screen · sound |")
out.append("|---|---|---|---|---|---|")
cur = None
for r in rows:
    if r[1] != cur:
        cur = r[1]; title = [t for n, t, _ in beats.S if n == cur][0]
        out.append(f"| **{mmss(r[0])}** | **{cur}** | | **{title}** | | |")
    it = r[2]
    if it[0] == "H":
        sh = it[2]; shs = "(same shot)" if sh == "=" else f"**{KIND[sh[0]]}**: {sh[1]}"
        out.append(f"| {mmss(r[0])} | *hold {it[1]:.1f} s* | | | {shs} | {it[3]} |")
    else:
        _, id_, who, text, sh, note = it; shs = "(same shot)" if sh == "=" else f"**{KIND[sh[0]]}**: {sh[1]}"
        out.append(f"| {mmss(r[0])} | `{id_}` | {NAMES[who]} | {text} | {shs} | {note} |")
BEAT = "\n".join(out)
o2 = []
longest = max(shots, key=lambda s: s["len"])
cnt = {}
for s in shots: cnt[s["kind"]] = cnt.get(s["kind"], 0) + 1
cur = None; n = 0
for s in shots:
    if s["scene"] != cur:
        cur = s["scene"]; o2.append(f"\n**{cur}**\n\n| # | Time | Length | Size | What the shot shows | Covers |\n|---|---|---|---|---|---|")
    n += 1
    o2.append(f"| {n} | {mmss(s['t'])} | {s['len']:.1f} s | {KIND[s['kind']]} | {s['what']} | {', '.join(s['lines'])} |")
SHOTS = "\n".join(o2)
SUMMARY = (f"**{len(shots)} shots** by the model; the longest {longest['len']:.1f} s ({mmss(longest['t'])}, {longest['scene']}: {longest['what'][:60]}); "
           f"mean {sum(s['len'] for s in shots) / len(shots):.1f} s; none over 10 s. Sizes: " + ", ".join(f"{KIND[k]} {v}" for k, v in sorted(cnt.items(), key=lambda x: -x[1])) + ".")
assert all(s["len"] <= 10 for s in shots), [(s["t"], s["len"]) for s in shots if s["len"] > 10]
if __name__ == "__main__":
    import sys
    open(sys.argv[1], "w").write(BEAT); open(sys.argv[2], "w").write(SHOTS); print(SUMMARY); print(f"model end {mmss(end)}, story {mmss(story)}, words {nw}")
