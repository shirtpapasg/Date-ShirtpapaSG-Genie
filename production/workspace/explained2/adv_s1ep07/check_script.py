#!/usr/bin/env python3
"""Every spoken line in the approved script's tables against script.py: same words, same order, same speaker."""
import re, sys
from script import SEQS
MD = sys.argv[1] if len(sys.argv) > 1 else "/home/user/secondbrain/Plans/videos/Adventure/s1_ep07_kinabalu_script.md"
WHO = {"Heart": "heart", "Pip": "pip", "Basil": "basil", "Momo": "momo", "GLITCH": "glitch", "Guide Joanis": "guide", "Ayu": "ayu", "Siti": "siti", "Mr Lee": "lee", "Climber": "climber", "Gadget Seller": "fog"}
want = []
for l in open(MD, encoding="utf-8"):
    m = re.match(r"\| \d+:\d\d \| ([^|]*?) \| (.*?) \| .*\|\s*$", l)
    if m and not m[1].startswith("("): want.append((WHO[m[1]], re.sub(r"^\(far off\) ", "", m[2]).strip()))
got = [(it[2], it[3]) for it in SEQS[1] if it[0] == "say"]
bad = [(i, w, g) for i, (w, g) in enumerate(zip(want, got)) if w != g]
print(f"script lines {len(want)}, built lines {len(got)}, mismatches {len(bad) + abs(len(want) - len(got))}")
for b in bad[:20]: print(b)
sys.exit(1 if bad or len(want) != len(got) else 0)
