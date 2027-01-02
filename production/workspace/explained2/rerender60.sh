#!/bin/bash
# rerender60.sh <NN> [stage]: re-render a live 30 fps P4 Explained episode (p4epNNex) at 60 fps and replace the live copy on YouTube.
# The teacher, 3 Dec 2026: "yes. all should be render at 60fps" / "I have never asked for fps 30 videos" (House-Rules, Explained-Checklist 14).
# SAME content: only the frame-rate constant changes (render.js FPS 30 -> 60). Words, art, timing, voices and music are untouched: the
# voice clips (RAM only) are re-made with the same recipe and placed on the COMMITTED timeline (the live copy's); see step 2.
# render(t) is a pure function of time (window.render(t)); the 30 Hz pieces (mouth tracks, GLITCH's stutter, the know-card snap) index by
# t * 30, so they time the same at 60 fps. Everything runs in RAM (/dev/shm/p4epNNex), one render at a time (flock /tmp/explained_render.lock).
#
#   bash rerender60.sh 03            build: voices -> timeline check -> mix (+NaN check) -> census + shot rules -> face-cover scan ->
#                                    60 fps render + finish -> hold, camera, shot rules on the video, loudness / true peak, decode,
#                                    ffprobe 1920,1080,60/1, duration vs the old 30 fps file -> compare sheet. Stops at the first failure.
#   bash rerender60.sh 03 check      only the video checks and the compare sheet, on the finished file in /dev/shm
#   bash rerender60.sh 03 prepare    READ-ONLY: the live copy's title / description / tags / category, its playlists and positions, a check
#                                    that no 60 fps copy is up already (newest 50 uploads, explained_uploaded.json); writes upload_ex_60.json;
#                                    explained_upload.py --check
#   bash rerender60.sh 03 upload     explained_upload.py upload_ex_60.json (new public Made for Kids video, buddy thumbnail, the old one's exact
#                                    playlist slots, the old one out, its NEW VERSION first line), then the playlists read back
#   bash rerender60.sh 03 retire     set_unlisted.py dry run, then --apply on the old id; set_buddy_thumbs.py MAP; apply_chapters.py dry run
set -euo pipefail
NN=$(printf %02d $((10#$1))); STAGE=${2:-build}; E=p4ep${NN}ex; X=$(cd "$(dirname "$0")" && pwd); D=$X/$E; R=/dev/shm/$E; YT=$X/../../youtube
F=$R/p4ep${NN}_ex.mp4; J=$D/upload_ex_60.json; export NODE_PATH=$(npm root -g) PYTHONDONTWRITEBYTECODE=1
declare -A OLD=([03]=4DpzX-8Jmxk [04]=ewzdbEf_wiM [05]=_rMXW-HS1as [06]=pml6jyfGV2M [07]=LQUOXWfJK9E [08]=pT04zqL8ZQw [09]=m05nOtJkFTA
  [10]=JulvuEmao6s [11]=Nl6slGCZGO4 [12]=qGGT8SioHv0 [13]=-CzXOJxsUNc [14]=atDwlSZn5II [15]=4iyIphTDlp0 [16]=1VadnajkzCU
  [17]=QfiVqBOuTdk [18]=hx2xNbC-1EQ [19]=dWJTNBBCf08 [20]=g6_sm2Puky8 [21]=1Zhj_FDjRaA [22]=ip_N1okTrUE)
# EP17-EP22 were already 60 fps; they are replaced for the "Now you know!" chant fix (4 Dec): a different upload key and note
KS=$([ $((10#$NN)) -ge 17 ] && echo chantfix || echo 60fps); export KEY=explained-p4-ep$NN-$KS
OID=${OLD[$NN]}; cd "$D"; mkdir -p $R/voice $R/out $R/render
say() { echo "[$E] $*"; }
BSET=$(grep -ho -- "--basil-set [a-z_]*" rebuild_and_upload*.sh | head -1 | awk '{print $2}'); BSET=${BSET:-basil_}

if [ "$STAGE" = build ]; then
  # 1. the frame rate (render.js FPS; finish.sh only copies the video stream, its header comment is updated)
  sed -i 's/FPS = 30, CH = 300/FPS = 60, CH = 300/' render.js; grep -qE "FPS = (60|\+\(process\.env\.FPS \|\| 60\)), CH" render.js || { say "STOP: FPS constant not 60"; exit 1; }
  sed -i 's/1920x1080, 30 fps/1920x1080, 60 fps/' finish.sh
  # 2. voices: the clips live only in RAM (lost on a restart), so they are re-made with the episode's own make_voice.py. Kokoro is not
  # bit-exact between runs (a few ms; the aligner can move a word by up to ~0.6 s), so build_tl.py is NOT re-run: the COMMITTED
  # tl_p1.json (the live copy's timeline: shots, mouths, word times) is kept; each re-made clip must match its committed length
  # (voice_json/) within 40 ms (P4 EP5: a "Say it with me!" came out 29 ms shorter), and the sound cues rebuilt from the timeline must be byte-identical to the committed ones.
  /home/user/heart-tts/venv/bin/python make_voice.py > $R/out/voice.log 2>&1; say "voices: $(tail -1 $R/out/voice.log)"
  python3 - > $R/out/voice_check.txt <<'P' || { cat $R/out/voice_check.txt; say "STOP: a re-made voice clip differs in length"; exit 1; }
import json, os, sys
tl = json.load(open('tl_p1.json')); md, n = 0, 0
for id in tl['order']:
    f = f'voice_json/{id}.json'
    if not os.path.exists(f): continue
    a, b = json.load(open(f)), json.load(open(f'voice/{id}.json')); n += 1
    if 'dur' in a: md = max(md, abs(a['dur'] - b['dur']))
print(f"{n} voice clips re-made; largest length change {md * 1000:.1f} ms (the committed timeline kept)"); sys.exit(0 if md <= .04 else 1)
P
  say "$(cat $R/out/voice_check.txt)"
  node dump_cues.js 1 > $R/out/cues.log
  if ! git diff --quiet -- tl_p1.json tl_p1.js cues_p1.json; then say "STOP: the timeline / cues differ from the committed ones (timing would change); restored"; git diff --stat -- tl_p1.json tl_p1.js cues_p1.json; git checkout -- tl_p1.json tl_p1.js cues_p1.json; exit 1; fi
  say "timeline and cues identical to the committed ones"
  node song.js 1 > $R/out/song.log 2>&1
  python3 - $R/out/mix_p1.wav > $R/out/mix_check.txt <<'P' || { cat $R/out/mix_check.txt; say "STOP: NaN / inf in the mix"; exit 1; }
import sys, subprocess, numpy as np
info = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=sample_rate,channels', '-of', 'csv=p=0', sys.argv[1]], capture_output=True, text=True).stdout.strip().split(',')
sr, ch = int(info[0]), int(info[1]); x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 'f32le', '-c:a', 'pcm_f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, ch)
nan, inf = int(np.isnan(x).sum()), int(np.isinf(x).sum()); y = np.nan_to_num(x).mean(1); n = len(y) // sr
db = [20 * np.log10(np.sqrt(np.mean(y[i * sr:(i + 1) * sr] ** 2)) + 1e-12) for i in range(n)]; q = int(np.argmin(db))
print(f"nan {nan} (inf {inf}) quietest second {db[q]:.1f} at {q} below -40: {sum(d < -40 for d in db)}; peak {np.abs(y).max():.2f}; {sr} Hz {ch} ch; {len(y) / sr:.2f} s")
sys.exit(0 if nan == 0 and inf == 0 else 1)
P
  # 3. the census and the shot rules, the face-cover scan (both measured on the page, at fixed times)
  node ../kit/shot_check.js . out/shot_census.json .1 > $R/out/census.log 2>&1
  python3 ../qa/shot_rules.py . out/shot_census.json --basil-set $BSET > out/rules_pre.txt || { say "STOP: shot rules (census) failed"; grep FAIL out/rules_pre.txt | head; exit 1; }
  (cd .. && node qa/face_cover_scan.js $E 1 0-$(python3 -c "import json;print(json.load(open('$E/tl_p1.json'))['END'])") > $E/out/fcs.txt 2>&1)
  python3 -c "import sys; L=[l for l in open('out/fcs.txt') if 'face under' in l]; sys.exit(0 if all('face under card  \"1\"' in l for l in L) else 1)" || { say "STOP: a face is covered"; tail -5 out/fcs.txt; exit 1; }
  # 4. the 60 fps render (one at a time) and the finish
  say "waiting for the render lock"; export RENDER_OUT=$R/render FINAL=$R
  flock /tmp/explained_render.lock bash -c 'for i in 1 2 3; do node render.js 1 3 >> out/render.log 2>&1 && break; echo "retry $i" >> out/render.log; sleep 5; done; rm -rf $RENDER_OUT/chunks_p1; ./finish.sh 1 > out/finish.log 2>&1; rm -f $RENDER_OUT/video_p1.mp4'
  grep -q "decode errors: 0" out/finish.log || { say "STOP: decode errors"; cat out/finish.log; exit 1; }
fi

if [ "$STAGE" = build ] || [ "$STAGE" = check ]; then
  # 5. the checks on the video (`check` re-runs 5-6 on the finished file)
  PR=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 $F); [ "$PR" = "1920,1080,60/1" ] || { say "STOP: ffprobe $PR"; exit 1; }
  python3 ../qa/hold_check.py "$F" > out/hold.txt || { say "STOP: a hold over 10 s"; tail -3 out/hold.txt; exit 1; }
  python3 ../qa/camera_motion_check.py "$F" > out/motion.txt || { say "STOP: camera motion"; tail -3 out/motion.txt; exit 1; }
  python3 ../qa/shot_rules.py . out/shot_census.json --basil-set $BSET --video "$F" > out/rules_video.txt || { say "STOP: shot rules on the video failed"; grep FAIL out/rules_video.txt | head; exit 1; }
  python3 - "$F" qa/finish.txt > out/check60.txt <<'P' || { cat out/check60.txt; say "STOP: loudness / true peak / duration / ffprobe out of range"; exit 1; }
import subprocess, re, sys
o = subprocess.run(["ffmpeg", "-hide_banner", "-i", sys.argv[1], "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", o)[-1]); TP = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", o)[-1])
pr = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate,nb_read_frames", "-of", "csv=p=0", sys.argv[1]], capture_output=True, text=True).stdout.strip()
d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", sys.argv[1]], capture_output=True, text=True).stdout)
old = float(re.search(r"_ex\.mp4 ([\d.]+) s", open(sys.argv[2]).read()).group(1))
print(f"ffprobe {pr}; duration new {d:.3f} s, old 30 fps {old:.3f} s (diff {d - old:+.3f}); loudness {I} LUFS, true peak {TP} dBTP")
sys.exit(0 if abs(I + 16) <= 1 and TP <= -1.0 and abs(d - old) <= .1 and pr.startswith("1920,1080,60/1") else 1)
P
  cat $R/out/mix_check.txt out/check60.txt
  # 6. the compare sheet: 9 times; left = the page drawn at the 30 fps frame time (what the old copy shows), right = the new 60 fps frame
  node - "$D" "$F" "$R/out/cmp" <<'N'
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const [D, F, O] = process.argv.slice(2); fs.mkdirSync(O, { recursive: true });
const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', F]).toString();
const T = [...Array(9)].map((_, k) => Math.round((k + .5) / 9 * dur * 30) / 30);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.join(D, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  for (const [k, t] of T.entries()) { await p.evaluate(t => window.render(t), t); await p.screenshot({ path: `${O}/a${k}.png` });
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(t + 1 / 120), '-i', F, '-frames:v', '1', `${O}/b${k}.png`]); }
  fs.writeFileSync(`${O}/times.json`, JSON.stringify(T)); await b.close(); })();
N
  python3 - "$R/out/cmp" > out/compare.txt <<'P'
import sys, json, numpy as np
from PIL import Image, ImageDraw
O = sys.argv[1]; T = json.load(open(f"{O}/times.json")); W, H = 480, 270; sheet = Image.new('RGB', (3 * (2 * W + 20), 3 * (H + 30)), 'white'); d = ImageDraw.Draw(sheet)
for k, t in enumerate(T):
    a = Image.open(f"{O}/a{k}.png").convert('RGB'); b = Image.open(f"{O}/b{k}.png").convert('RGB')
    diff = np.abs(np.asarray(a.resize((480, 270)), np.float32) - np.asarray(b.resize((480, 270)), np.float32)).mean()
    print(f"t={t:7.3f} s  mean pixel diff (30 fps frame vs 60 fps frame) {diff:.2f} / 255")
    x, y = (k % 3) * (2 * W + 20), (k // 3) * (H + 30); sheet.paste(a.resize((W, H)), (x, y + 24)); sheet.paste(b.resize((W, H)), (x + W, y + 24))
    d.text((x + 4, y + 6), f"{t:.2f} s   left: 30 fps frame time   right: 60 fps render", fill='black')
sheet.save(f"{O}/sheet.jpg", quality=88)
P
  cat out/compare.txt; say "BUILD OK: $F (sheet $R/out/cmp/sheet.jpg)"
fi

if [ "$STAGE" = prepare ]; then
  python3 - "$OID" "$E" "$J" "$F" <<'P'
import sys, json, os
sys.path.insert(0, os.environ.get('YTDIR', '/home/user/Date-ShirtpapaSG-Genie/production/youtube'))
from yt import call, API
OID, E, J, F = sys.argv[1:5]; D = os.path.dirname(J)
v = call("GET", f"{API}/videos", {"part": "snippet,status,contentDetails", "id": OID})['items'][0]; s = v['snippet']
print("live", OID, v['contentDetails']['duration'], v['status']['privacyStatus'], "madeForKids", v['status'].get('madeForKids'), "cat", s['categoryId'], "|", s['title'])
assert s['categoryId'] == '27' and s.get('defaultLanguage', 'en') == 'en', "category / language differ from the uploader's (27, en)"
# no 60 fps copy already: the newest 50 uploads and explained_uploaded.json
ch = call("GET", f"{API}/channels", {"part": "contentDetails", "mine": "true"})['items'][0]['contentDetails']['relatedPlaylists']['uploads']
up = call("GET", f"{API}/playlistItems", {"part": "snippet,contentDetails", "playlistId": ch, "maxResults": 50})['items']
dup = [i['contentDetails']['videoId'] for i in up if i['snippet']['title'] == s['title'] and i['contentDetails']['videoId'] != OID]
# a same-title copy that is itself retired (its description starts with the NEW VERSION line, e.g. P4 EP17's first copy ww4BkS7NwrU) is not a new copy
if dup: dup = [x['id'] for x in call("GET", f"{API}/videos", {"part": "snippet", "id": ",".join(dup)})['items'] if not x['snippet']['description'].startswith("▶ NEW VERSION")]
done = json.load(open('/home/user/Date-ShirtpapaSG-Genie/production/youtube/explained_uploaded.json'))
key = os.environ['KEY']; print("same-title copies in the newest 50 uploads:", dup or "none", "| key in explained_uploaded.json:", done.get(key, "no"))
if dup or key in done: sys.exit("STOP: a copy seems to be up already")
# the playlists that hold the old one (read-only)
pls, tok = [], None
while True:
    q = {"part": "snippet", "mine": "true", "maxResults": 50}; q.update({"pageToken": tok} if tok else {})
    x = call("GET", f"{API}/playlists", q); pls += x.get('items', []); tok = x.get('nextPageToken')
    if not tok: break
hold = []
for p in pls:
    its, tok = [], None
    while True:
        q = {"part": "contentDetails", "playlistId": p['id'], "maxResults": 50}; q.update({"pageToken": tok} if tok else {})
        x = call("GET", f"{API}/playlistItems", q); its += x.get('items', []); tok = x.get('nextPageToken')
        if not tok: break
    ids = [i['contentDetails']['videoId'] for i in its]
    if OID in ids: hold.append(p['id']); print("playlist", p['id'], p['snippet']['title'], "| old at position", ids.index(OID), "of", len(ids))
thumb = os.path.join(D, 'thumb_buddy.jpg'); assert os.path.exists(thumb)
cfg = {"key": key, "parts": [{"key": key, "file": F, "thumb": thumb, "title": s['title'], "description": s['description'], "tags": s.get('tags', [])}],
       "playlists": [{"id": p, "after": OID} for p in hold], "replaces": [OID], "retire_old": True, "new_version_line": "▶ NEW VERSION: https://youtu.be/{P1}",
       "_note": f"P4 EP{int(E[4:6])} re-rendered at 60 fps (3 Dec 2026; the teacher: 'all should be render at 60fps'){'' if int(E[4:6]) < 17 else ' for the Now-you-know chant fix (4 Dec: the trio say it with moving mouths)'}. The SAME episode; title, description (chapters), tags and category read back from the live {OID} and reused exactly; the buddy thumbnail. Each playlist: right after the old one, which then leaves (so the new one takes its exact position); the old one gets the NEW VERSION first line, then Unlisted (set_unlisted.py). Made by rerender60.sh."}
json.dump(cfg, open(J, 'w'), indent=1, ensure_ascii=False); print("wrote", J)
P
  cd $YT && python3 explained_upload.py $J --check
fi

if [ "$STAGE" = upload ]; then
  [ -s "$F" ] || { say "STOP: $F missing (run the build first)"; exit 1; }
  cd $YT && python3 explained_upload.py $J
  python3 - "$J" "$OID" <<'P'
import sys, json; sys.path.insert(0, '.')
from yt import call, API
cfg = json.load(open(sys.argv[1])); OID = sys.argv[2]; new = json.load(open('explained_uploaded.json'))[cfg['key']]['videoId']
for pl in cfg['playlists']:
    its, tok = [], None
    while True:
        q = {"part": "contentDetails", "playlistId": pl['id'], "maxResults": 50}; q.update({"pageToken": tok} if tok else {})
        x = call("GET", f"{API}/playlistItems", q); its += x.get('items', []); tok = x.get('nextPageToken')
        if not tok: break
    ids = [i['contentDetails']['videoId'] for i in its]
    print("read back", pl['id'], "new", new, "at", ids.index(new) if new in ids else "MISSING", "| old in playlist:", OID in ids, "| of", len(ids))
# the snippet read back (4 Dec, P4 EP4: the upload came back with NO tags; they are then sent again with the whole writable snippet, 50 units)
p = cfg['parts'][0]; sn = call("GET", f"{API}/videos", {"part": "snippet", "id": new})['items'][0]['snippet']
if sn.get('tags') != p['tags']:
    body = {"id": new, "snippet": {k: sn[k] for k in ('title', 'description', 'categoryId', 'defaultLanguage', 'defaultAudioLanguage') if k in sn}}; body['snippet']['tags'] = p['tags']
    sn = call("PUT", f"{API}/videos", {"part": "snippet"}, body).get('snippet', sn); print("tags were missing: set again")
print("read back snippet: title", sn['title'] == p['title'], "| description", sn['description'] == p['description'], "| tags", sn.get('tags') == p['tags'])
P
fi

if [ "$STAGE" = retire ]; then
  cd $YT; NEW=$(python3 -c "import json;print(json.load(open('explained_uploaded.json'))['$KEY']['videoId'])")
  echo "[\"$OID\"]" > /tmp/${E}_old60.json; python3 set_unlisted.py /tmp/${E}_old60.json; python3 set_unlisted.py --apply /tmp/${E}_old60.json
  sed -i "s/'$E': '$OID'/'$E': '$NEW'/" set_buddy_thumbs.py; grep -q "'$E': '$NEW'" set_buddy_thumbs.py && say "set_buddy_thumbs.py MAP: $E -> $NEW" || say "set_buddy_thumbs.py: $E not in MAP (nothing to change)"
  python3 apply_chapters.py --only $NEW
fi
