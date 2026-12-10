#!/bin/bash
# rebuild_and_upload.sh (P5 EP26 Explained "Bulbs in Series and Parallel: Dimmer, Separate Paths", 10 Dec 2026; built on P5 EP24's): if the final video is missing from RAM
# (/dev/shm is wiped on a container restart), rebuild it from the repo exactly as STATE.md says, STOPPING at the first failed check; then
# re-check the video (holds, camera moves, the shot rules on the picture, loudness / true peak / decode) and upload it with upload_ex.json
# (a NEW video, both playlists that hold the old P5 videos (PLNNQRWTNOoB8, PLPfEuT7l4KjI) right after the previous Explained episode, P5 EP25).
# STOPS while upload_ex.json still holds the placeholder SET_BY_PARENT (publishAt and each playlist's 'after'): the parent sets them first.
# Safe to re-run: the uploader skips what is already up.
# NOT RUN by the build agent (checkpoint before the render): the teacher / parent session runs it after review.
#   bash rebuild_and_upload.sh            (from anywhere)
set -euo pipefail
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) PYTHONDONTWRITEBYTECODE=1; F=/dev/shm/p5ep26ex/p5ep26_ex.mp4
mkdir -p /dev/shm/p5ep26ex/voice /dev/shm/p5ep26ex/out
if [ ! -s "$F" ]; then
  /home/user/heart-tts/venv/bin/python make_voice.py | tail -1 | grep -q "not aligned: \[\]" || { echo "STOP: a voice line did not align"; exit 1; }
  python3 build_tl.py 1 && node dump_cues.js 1 && node song.js 1
  node ../kit/bubble_layout.js . 1 > out/bub.log 2>&1 && python3 fixbub.py
  node ../kit/shot_check.js . out/shot_census.json .1 && python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_ > out/rules_pre.txt || { echo "STOP: shot rules failed"; tail -5 out/rules_pre.txt; exit 1; }
  (cd .. && node qa/face_cover_scan.js p5ep26ex 1 0-$(python3 -c "import json;print(json.load(open('p5ep26ex/tl_p1.json'))['END'])") > p5ep26ex/out/fcs.txt 2>&1)
  grep -q "no face covered" out/fcs.txt || { echo "STOP: a face is covered"; tail -5 out/fcs.txt; exit 1; }
  rm -f out/finish.log; ./run_render.sh
  grep -q "decode errors: 0" out/finish.log || { echo "STOP: decode errors"; exit 1; }
fi
[ "$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate,width,height -of csv=p=0 "$F")" = "1920,1080,60/1" ] || { echo "STOP: not 1920x1080 at 60 fps"; exit 1; }
python3 ../qa/hold_check.py "$F" > out/hold.txt || { echo "STOP: a hold over 10 s"; tail -3 out/hold.txt; exit 1; }
python3 ../qa/camera_motion_check.py "$F" > out/motion.txt || { echo "STOP: camera motion"; exit 1; }
python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_ --video "$F" > out/rules_video.txt || { echo "STOP: shot rules on the video failed"; tail -5 out/rules_video.txt; exit 1; }
python3 - "$F" <<'P' || { echo "STOP: loudness / true peak out of range"; exit 1; }
import subprocess, re, sys
o = subprocess.run(["ffmpeg", "-hide_banner", "-i", sys.argv[1], "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", o)[-1]); TP = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", o)[-1]); print("loudness", I, "LUFS, true peak", TP, "dBTP")
sys.exit(0 if abs(I + 16) <= 1 and TP <= -1.0 else 1)
P
grep -q SET_BY_PARENT upload_ex.json && { echo "STOP: set publishAt and the playlists' 'after' in upload_ex.json first"; exit 1; }
cd ../../../youtube && python3 explained_upload.py ../workspace/explained2/p5ep26ex/upload_ex.json
