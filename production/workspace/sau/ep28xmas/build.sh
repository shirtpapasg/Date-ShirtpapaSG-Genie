#!/bin/bash
# ep28xmas/build.sh: EP28 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# Then: ep28xmas/render28.sh ; python3 ep28xmas/make_upload.py ; ep28xmas/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js / lib28.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep28xmas/kid28.js', 'w').write('// ep28xmas/kid28.js: the series pupil, copied by ep28xmas/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep28xmas/make_segments.py > /dev/null; python3 ep28xmas/spr28.py > /dev/null; [ -f ep28xmas/geo28.js ] || python3 ep28xmas/geo28.py
  for V in ep28x short1 short2; do A=$([ $V = ep28x ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep28xmas/$A; [ -e ep28xmas/$A ] || ln -s /dev/shm/ep28xmas/$A ep28xmas/$A
    for X in voice sfx; do [ -L ep28xmas/${V}_$X.wav ] || { rm -f ep28xmas/${V}_$X.wav; ln -s /dev/shm/ep28xmas/${V}_$X.wav ep28xmas/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    flock /tmp/heavy_prep.lock $PY ep28xmas/voice28.py ep28xmas/${V}_segments.json ep28xmas/$A > /dev/null 2>&1
    $PY ep28xmas/build_tl28.py ep28xmas/${V}_segments.json ep28xmas/$A ep28xmas/$V | grep -E "PROPORTIONAL|WARN|END|stopped"
    $PY ep28xmas/amb25.py mix $V; done   # the sound layer (beds, whooshes, aha chimes) on top of the word sounds
fi
LIBS=common.js,geo_map.js,ep28xmas/geo28.js,ep28xmas/kid28.js,ep28xmas/spr28.js,ep28xmas/mouth28.js,ep28xmas/lib28.js,buddy_motion.js,ep28xmas/kit28.js,ep28xmas/draw28.js,kit_fixes.js,ep28xmas/scenes.js,ep28xmas/scenes2.js,ep28xmas/pov.js,ep28xmas/mx25.js,ep28xmas/tour25.js
python3 build_page.py ep28xmas/ep28x_segments.json ep28xmas/ep28x_tl.json $LIBS ep28xmas/ep28x_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep28xmas/${V}_segments.json ep28xmas/${V}_tl.json $LIBS ep28xmas/${V}_page.html 1080x1920; done
