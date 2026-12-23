#!/usr/bin/env python3
"""repshot.py <patchfile>: replace or insert whole shot entries in the e7s*.js files.
The patch file holds blocks headed '//@@ <file> <id>' (replace the entry whose id is <id>) or '//@@+ <file> <id>' (insert after it);
'//@@- <file> <id>' deletes. An entry runs from its '  Ln("id"' / '  Mu(MK("id")' / '  Mu(0,' line to the next entry line or the list's '];'."""
import re, sys
blocks = re.split(r"^//@@", open(sys.argv[1]).read(), flags=re.M)[1:]
for b in blocks:
    head, _, body = b.partition("\n"); mode = "r"
    if head[0] in "+-": mode, head = head[0], head[1:]
    f, id = head.split()[:2]; body = body.rstrip("\n") + "\n"
    L = open(f).read().split("\n")
    isent = lambda l: l.startswith("  Ln(") or l.startswith("  Mu(") or l.startswith("  trx(") or l.startswith("];")
    st = [i for i, l in enumerate(L) if l.startswith(f'  Ln("{id}"') or l.startswith(f'  Mu(MK("{id}")')]
    assert len(st) == 1, (f, id, len(st)); i = st[0]; j = i + 1
    while not isent(L[j]): j += 1
    new = body.rstrip("\n").split("\n") if mode != "-" else []
    L[i:j] = (L[i:j] + new) if mode == "+" else new
    open(f, "w").write("\n".join(L)); print(mode, f, id)
