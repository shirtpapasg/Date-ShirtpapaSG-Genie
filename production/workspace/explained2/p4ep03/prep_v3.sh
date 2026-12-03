#!/bin/bash
# P4 EP3 v3 (28 Nov 2026, the teacher: "I do not like the panning camera shots... Stop doing that."): THE CUT-BASED DIRECTOR pass.
# The base staging's camera, frame by frame -> the cut list (phase 1: still shots, the base camera frozen) -> a census of that picture ->
# a still framing for every shot by who is speaking (phase 2) -> bubbles next to the speakers -> a census of the final picture -> the
# staging checks -> the final camera frame by frame -> the motion check (<= 2 moving shots) -> a quick 4 fps preview -> the hold check.
# Work files in RAM (/dev/shm/p4ep03v3). Then run_v3.sh renders the full picture.
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) PYTHONDONTWRITEBYTECODE=1; W=/dev/shm/p4ep03v3; mkdir -p $W
node ../kit/camprobe.js . $W/camprobe_base.json 30 1 0 | tail -1
python3 ../kit/plan_shots.py . --cuts $W/camprobe_base.json
node ../kit/census.js . $W/census_frozen.json .25 0 | tail -1
python3 ../kit/plan_shots.py . $W/census_frozen.json $W/camprobe_base.json
node ../kit/bubble_layout.js . 1 > $W/bub.log 2>&1; tail -1 $W/bub.log; grep -c WORST $W/bub.log
node ../kit/census.js . $W/census_final.json .25 0 | tail -1
python3 ../kit/staging_check.py . $W/census_final.json
node ../kit/camprobe.js . $W/camprobe_final.json 30 1 1 | tail -1
python3 ../kit/motion_check.py . $W/camprobe_final.json | tee $W/motion_check.txt
[ "$1" = "noprev" ] || { node ../kit/preview.js . $W/prev.mp4 4 0 "" .25 && python3 ../qa/hold_check.py $W/prev.mp4 | tee $W/hold_prev.txt; }
