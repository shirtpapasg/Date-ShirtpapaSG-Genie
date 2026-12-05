#!/usr/bin/env python3
"""Answer YouTube's "AI use" question with No (status.containsSyntheticMedia = false), keeping every other status field.
For the cartoon series only (clearly animated; synthetic voices of made-up characters; background music). Teacher's OK 2026-11-29.

    python3 set_ai_no.py ids.json            dry run
    python3 set_ai_no.py --apply ids.json    write (about 51 quota units per video); stops cleanly when the daily quota runs out,
                                             and a re-run skips videos already answered.
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yt import call, API
apply = '--apply' in sys.argv
ids = json.load(open([a for a in sys.argv[1:] if a != '--apply'][0]))
done = skipped = 0
for i in range(0, len(ids), 50):
    r = call("GET", f"{API}/videos", {"part": "status", "id": ",".join(ids[i:i+50])})
    if 'error' in r: print("STOP:", str(r)[:200]); sys.exit(1)
    for it in r.get('items', []):
        st = it['status']
        if st.get('containsSyntheticMedia') is False: skipped += 1; continue
        body = {k: st[k] for k in ('privacyStatus', 'embeddable', 'license', 'publicStatsViewable', 'selfDeclaredMadeForKids', 'publishAt') if k in st}
        body['containsSyntheticMedia'] = False
        if not apply: done += 1; continue
        u = call("PUT", f"{API}/videos", {"part": "status"}, {"id": it['id'], "status": body})
        if u.get('status', {}).get('containsSyntheticMedia') is False: done += 1
        else:
            print("STOP at", it['id'], str(u)[:200]); print("set:", done, "already:", skipped); sys.exit(1)
print(("set:" if apply else "would set:"), done, "already:", skipped, "of", len(ids))
