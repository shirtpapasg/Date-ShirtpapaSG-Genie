#!/bin/bash
# rebuild_and_upload_v2.sh (P4 EP3 "Parts of a Leaf" v2): if the final video is missing from RAM (/dev/shm is wiped on a container restart),
# rebuild it from the repo exactly as STATE.md says, STOPPING at the first failed check; then upload it with upload_ex_v2.json (replaces
# oMi6vRYXjy8, retire_old). Run from anywhere: bash rebuild_and_upload_v2.sh
set -euo pipefail
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) PYTHONDONTWRITEBYTECODE=1; F=/dev/shm/p4ep03ex/p4ep03_ex.mp4
mkdir -p /dev/shm/p4ep03ex/voice /dev/shm/p4ep03ex/out
if [ ! -s "$F" ]; then
  /home/user/heart-tts/venv/bin/python make_voice.py | tail -1 | grep -q "not aligned: \[\]" || { echo "STOP: a voice line did not align"; exit 1; }
  python3 build_tl.py 1 && node dump_cues.js 1 && node song.js 1
  node ../kit/bubble_layout.js . 1 > out/bub.log 2>&1 && python3 fixbub.py
  node ../kit/shot_check.js . out/shot_census.json .1 && python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_det_ > out/rules_pre.txt || { echo "STOP: shot rules failed"; tail -5 out/rules_pre.txt; exit 1; }
  (cd .. && node qa/face_cover_scan.js p4ep03ex 1 0-$(python3 -c "import json;print(json.load(open('p4ep03ex/tl_p1.json'))['END'])") > p4ep03ex/out/fcs.txt 2>&1)
  python3 -c "import sys; L=[l for l in open('out/fcs.txt') if 'face under' in l]; sys.exit(0 if all('face under card  \"1\"' in l for l in L) else 1)" || { echo "STOP: a face is covered (only the score bar's own +1 badge is allowed)"; tail -5 out/fcs.txt; exit 1; }
  rm -f out/finish.log; ./run_render.sh
  grep -q "decode errors: 0" out/finish.log || { echo "STOP: decode errors"; exit 1; }
fi
python3 ../qa/hold_check.py "$F" > out/hold.txt || { echo "STOP: a hold over 10 s"; tail -3 out/hold.txt; exit 1; }
python3 ../qa/camera_motion_check.py "$F" > out/motion.txt || { echo "STOP: camera motion"; exit 1; }
python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_det_ --video "$F" > out/rules_video.txt || { echo "STOP: shot rules on the video failed"; tail -5 out/rules_video.txt; exit 1; }
cd ../../../youtube && python3 explained_upload.py ../workspace/explained2/p4ep03ex/upload_ex_v2.json
