"""retire_v1.py (P5 EP7, 3 Dec 2026): retire the faulty scheduled copy NEHUZBuYyBc (Basil's mouth did not move in the cold open) so it
never goes public: plain PRIVATE with NO publishAt (it was never public and has no views; never deleted), and out of both playlists.
Then read back its status and both playlists (the corrected copy must sit right after Fy8RV0Lh6n0).
    python3 qa/retire_v1.py --check     read only: what would change
    python3 qa/retire_v1.py             do it, then read back
"""
import sys, os, json
sys.path.insert(0, '/home/user/Date-ShirtpapaSG-Genie/production/youtube')
from yt import call, API
OLD, EP6 = 'NEHUZBuYyBc', 'Fy8RV0Lh6n0'
PLS = ['PLNNQRWTNOoB8', 'PLPfEuT7l4KjI']
CHECK = '--check' in sys.argv
NEW = json.load(open('/home/user/Date-ShirtpapaSG-Genie/production/youtube/explained_uploaded.json')).get('explained-p5-ep07-flower-story-v2', {}).get('videoId')
def ok(r, what):
    if isinstance(r, dict) and 'ERROR' in r: sys.exit(f"STOPPED at {what}: HTTP {r['ERROR']} {r.get('body', '')}")
    return r
def items(pl):
    out, tok = [], None
    while True:
        q = {"part": "snippet,contentDetails", "playlistId": pl, "maxResults": 50}
        if tok: q['pageToken'] = tok
        r = ok(call("GET", f"{API}/playlistItems", q), "playlist read"); out += r.get('items', []); tok = r.get('nextPageToken')
        if not tok: return out
def status(v):
    r = ok(call("GET", f"{API}/videos", {"part": "status,snippet", "id": v}), "video read")
    return r['items'][0] if r.get('items') else None
it = status(OLD)
if not it: sys.exit(f"{OLD} not found")
st = it['status']; print("old", OLD, "now:", st['privacyStatus'], "publishAt", st.get('publishAt', '-'), "madeForKids", st.get('madeForKids'), "|", it['snippet']['title'])
if NEW is None and not CHECK: sys.exit("STOPPED: the corrected copy is not uploaded yet (explained_uploaded.json has no explained-p5-ep07-flower-story-v2)")
# 1. the status: plain private, no publishAt (the other status fields kept)
if st.get('publishAt') or st['privacyStatus'] != 'private':
    body = {"id": OLD, "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": True, "embeddable": st.get('embeddable', True),
                                  "license": st.get('license', 'youtube'), "publicStatsViewable": st.get('publicStatsViewable', True),
                                  "containsSyntheticMedia": st.get('containsSyntheticMedia', False)}}
    if CHECK: print("  would set", OLD, "to private with no publishAt")
    else: ok(call("PUT", f"{API}/videos", {"part": "status"}, body), "status update"); print("  set", OLD, "private, no publishAt")
# 2. out of both playlists
for pl in PLS:
    for x in items(pl):
        if x['contentDetails']['videoId'] == OLD:
            if CHECK: print("  playlist", pl, "would remove", OLD, "at", x['snippet']['position']); continue
            ok(call("DELETE", f"{API}/playlistItems", {"id": x['id']}), "playlist remove"); print("  playlist", pl, "removed", OLD)
if CHECK: sys.exit(0)
# 3. read back
it = status(OLD); st = it['status']
print("READ BACK old", OLD, st['privacyStatus'], "publishAt", st.get('publishAt', 'none'), "madeForKids", st.get('madeForKids'))
if NEW:
    s2 = status(NEW)['status']; print("READ BACK new", NEW, s2['privacyStatus'], "publishAt", s2.get('publishAt', 'none'), "madeForKids", s2.get('madeForKids'))
for pl in PLS:
    have = [x['contentDetails']['videoId'] for x in items(pl)]
    i6 = have.index(EP6) if EP6 in have else -1
    print("READ BACK", pl, len(have), "items; EP6", EP6, "at", i6, "| new", NEW, "at", have.index(NEW) if NEW in have else 'MISSING',
          "| right after EP6:", NEW in have and have.index(NEW) == i6 + 1, "| old", OLD, "in it:", OLD in have)
