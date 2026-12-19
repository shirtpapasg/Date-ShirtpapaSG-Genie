#!/bin/bash
# P4 EP1 v3 (the teacher's 28 Nov rules: the 10-second rule, side characters only for their moment, bike helmets only while riding, contrast, no mirrored
# words): the director pass. Census of the base staging -> shot list -> bubbles next to the speakers -> checks -> a quick 4 fps preview and
# the hold check. Work files in RAM (/dev/shm/p4ep01v3). Then run_v3.sh renders the full picture.
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) PYTHONDONTWRITEBYTECODE=1; W=/dev/shm/p4ep01v3; mkdir -p $W
node ../kit/census.js . $W/census_base.json .25 1 | tail -1
python3 ../kit/plan_shots.py . $W/census_base.json
node ../kit/bubble_layout.js . 1 > $W/bub.log 2>&1; tail -1 $W/bub.log; grep -c WORST $W/bub.log
node ../kit/census.js . $W/census_final.json .25 0 | tail -1
python3 ../kit/staging_check.py . $W/census_final.json
node ../kit/preview.js . $W/prev.mp4 4 0 "" .25 && python3 ../qa/hold_check.py $W/prev.mp4
