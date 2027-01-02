#!/usr/bin/env python3
"""Re-point the "▶ NEW VERSION" first line of older videos to the newest upload.

    python3 repoint_new_version.py NEW_ID OLD_ID [OLD_ID ...]            dry run
    python3 repoint_new_version.py --apply NEW_ID OLD_ID [OLD_ID ...]    write

Only the video id in the first line's watch URL changes; the rest of the description is untouched.
A video whose description does not start with "▶ NEW VERSION" is reported and left alone.
"""
import re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yt import call, API

args = sys.argv[1:]
apply = '--apply' in args
args = [a for a in args if a != '--apply']
new, olds = args[0], args[1:]
for old in olds:
    r = call("GET", f"{API}/videos", {"part": "snippet", "id": old})
    items = r.get('items') or []
    if not items: print(old, "not found"); continue
    sn = items[0]['snippet']
    desc = sn['description']
    first, _, rest = desc.partition("\n")
    if not first.startswith("▶ NEW VERSION"): print(old, "no NEW VERSION line, left alone"); continue
    nf = re.sub(r'(watch\?v=)[A-Za-z0-9_-]{11}', r'\g<1>' + new, first)
    if nf == first: print(old, "already points to", new); continue
    print(old, ":", first, "->", nf)
    if apply:
        body = {"id": old, "snippet": {k: sn[k] for k in ('title', 'categoryId', 'tags', 'defaultLanguage', 'defaultAudioLanguage') if k in sn}}
        body['snippet']['description'] = nf + "\n" + rest
        r = call("PUT", f"{API}/videos", {"part": "snippet"}, body)
        print("  ", "updated" if r.get('id') else f"ERROR {r}")
