#!/usr/bin/env python3
"""Every spoken line in the approved script's tables against script.py: same words, same order, same speaker."""
import re, sys
from script import SEQS
MD = sys.argv[1] if len(sys.argv) > 1 else "/home/user/secondbrain/Plans/videos/Adventure/s1_ep08_three_rivers_script.md"
WHO = {"Heart": "heart", "Pip": "pip", "Basil": "basil", "Momo": "momo", "GLITCH": "glitch", "Arun": "arun", "Ms Lakshmi": "lakshmi", "Kuya Jun": "jun", "Lola Nena": "lola", "Bea": "bea", "Ms Okafor": "okafor", "Mrs Diaz": "diaz", "Leo": "leo", "Stranger": "stranger", "Pip, Momo, Basil": "trio"}
want = []
for l in open(MD, encoding="utf-8"):
    m = re.match(r"\| \d+:\d\d \| ([^|]*?) \| (.*?) \| .*\|\s*$", l)
    if m and not m[1].startswith("("): want.append((WHO[m[1]], m[2].strip()))
got = [(it[2], it[3]) if it[0] == "say" else ("trio", it[2]) for it in SEQS[1] if it[0] in ("say", "unison")]
bad = [(i, w, g) for i, (w, g) in enumerate(zip(want, got)) if w != g]
print(f"script lines {len(want)}, built lines {len(got)}, mismatches {len(bad) + abs(len(want) - len(got))}")
for b in bad[:20]: print(b)
sys.exit(1 if bad or len(want) != len(got) else 0)
