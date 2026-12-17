#!/usr/bin/env python3
"""Set videos to Unlisted (only with the teacher's OK). Keeps every other status field as it is.

    python3 set_unlisted.py ids.json            dry run
    python3 set_unlisted.py --apply ids.json    write (50 quota units per video)
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yt import call, API
apply = '--apply' in sys.argv
ids = json.load(open([a for a in sys.argv[1:] if a != '--apply'][0]))
done = 0
for i in range(0, len(ids), 50):
    r = call("GET", f"{API}/videos", {"part": "status,snippet", "id": ",".join(ids[i:i+50])})
    for it in r.get('items', []):
        st = it['status']
        if st['privacyStatus'] != 'public': print(it['id'], "already", st['privacyStatus']); continue
        keep = {k: st[k] for k in ('embeddable', 'license', 'publicStatsViewable', 'selfDeclaredMadeForKids', 'containsSyntheticMedia') if k in st}
        keep['privacyStatus'] = 'unlisted'
        print(it['id'], "public -> unlisted |", it['snippet']['title'][:60])
        if apply:
            u = call("PUT", f"{API}/videos", {"part": "status"}, {"id": it['id'], "status": keep})
            if u.get('status', {}).get('privacyStatus') == 'unlisted': done += 1
            else: print("   ERROR", str(u)[:200])
print("unlisted:", done, "of", len(ids)) if apply else print("dry run,", len(ids), "ids")
