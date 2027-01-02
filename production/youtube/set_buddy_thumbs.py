"""set_buddy_thumbs.py: set the P3-style buddy thumbnails (p4epNNex/thumb_buddy.jpg) on the live P4 Explained videos.
    python3 set_buddy_thumbs.py            (all in MAP; stops cleanly on quota)
    python3 set_buddy_thumbs.py p4ep05ex   (just one)
Teacher's OK: 2026-11-29. Changes only the thumbnail (no re-upload, views kept)."""
import os, sys
from yt import call, UP
EX = '/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2'
MAP = {'p4ep03ex': 'W4oLvrD99XM', 'p4ep04ex': '0gKd_-KV6AE', 'p4ep05ex': 'Lt_Xg7oMZ4c',
       'p4ep06ex': 'PJnYXTPaoiM', 'p4ep07ex': 'LQUOXWfJK9E', 'p4ep08ex': 'pT04zqL8ZQw'}
for k in (sys.argv[1:] or MAP):
    r = call('POST', UP + '/thumbnails/set', {'videoId': MAP[k], 'uploadType': 'media'},
             raw=open(os.path.join(EX, k, 'thumb_buddy.jpg'), 'rb').read(), ctype='image/jpeg')
    if 'ERROR' in r:
        print(k, 'FAILED', r['ERROR'], r['body'][:200])
        if 'quota' in r['body'].lower(): sys.exit('quota: re-run after 08:00 UTC')
    else: print(k, MAP[k], 'set')
