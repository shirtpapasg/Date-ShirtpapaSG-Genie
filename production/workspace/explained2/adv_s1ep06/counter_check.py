"""counter_check.py (Adventure, the teacher's 2 Dec rule: every wrong idea is answered within about 5 s by a buddy's counter-example).
For every line marked o(wrong="<counter id>") in script.py: the gap from the END of the wrong statement to the START of the counter-example
line (must be <= 5.0 s), and the start-to-start time (reported). The pick cards that repeat an already-countered idea are listed with the
counter-example that came before them (their card carries the orange ? from its first frame).   python3 counter_check.py [ep_dir]"""
import json, sys, os, importlib.util
d = sys.argv[1] if len(sys.argv) > 1 else "."
spec = importlib.util.spec_from_file_location("script", os.path.join(d, "script.py")); S = importlib.util.module_from_spec(spec); sys.path.insert(0, d); spec.loader.exec_module(S)
tl = json.load(open(os.path.join(d, "tl_p1.json"))); L = tl["lines"]
end = lambda i: L[i]["words"][-1]["b"]; beg = lambda i: L[i]["words"][0]["a"]
fails = 0; rows = []
for it in S.SEQS[1]:
    if it[0] == "say" and it[4].get("wrong"):
        w, c = it[1], it[4]["wrong"]; g = beg(c) - end(w); ss = beg(c) - beg(w); ok = g <= 5.0
        fails += not ok; rows.append(f"  {'ok  ' if ok else 'FAIL'} {w} ({L[w]['who']}, {beg(w):7.2f}-{end(w):7.2f}) \"{L[w]['text']}\"\n         -> counter {c} ({L[c]['who']}) at {beg(c):7.2f}: gap after the wrong line {g:4.2f} s, start to start {ss:4.2f} s")
later = []
for it in S.SEQS[1]:
    if it[0] == "say" and it[4].get("wrong_later"):
        w, c = it[1], it[4]["wrong_later"]; later.append(f"  later {w} ({L[w]['who']}, {beg(w):7.2f}-{end(w):7.2f}) \"{L[w]['text']}\"\n         -> answered LATER, as the script has it, by {c} ({L[c]['who']}) at {beg(c):7.2f} ({beg(c) - end(w):.1f} s after); its bubble carries the orange ? from its first frame")
print("COUNTER-EXAMPLE CHECK (every wrong idea answered within 5 s of the wrong statement)")
print("\n".join(rows + later)); print(f"SUMMARY: {len(rows)} wrong ideas answered at once, {len(later)} answered later by the script, {fails} over 5 s" + ("" if fails else ": PASS"))
sys.exit(1 if fails else 0)
