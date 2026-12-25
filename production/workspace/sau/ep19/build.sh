#!/bin/bash
# ep19/build.sh: EP19 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# Then: ep19/render19.sh ; python3 ep19/make_upload.py ; ep19/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep19/kid19.js', 'w').write('// ep19/kid19.js: the series pupil, copied by ep19/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep19/make_segments.py > /dev/null; python3 ep19/spr19.py > /dev/null; [ -f ep19/geo19.js ] || python3 ep19/geo19.py
  for V in ep19 short1 short2; do A=$([ $V = ep19 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep19/$A; [ -e ep19/$A ] || ln -s /dev/shm/ep19/$A ep19/$A
    for X in voice sfx; do [ -L ep19/${V}_$X.wav ] || { rm -f ep19/${V}_$X.wav; ln -s /dev/shm/ep19/${V}_$X.wav ep19/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep19/voice19.py ep19/${V}_segments.json ep19/$A > /dev/null 2>&1
    $PY ep19/build_tl19.py ep19/${V}_segments.json ep19/$A ep19/$V | grep -E "PROPORTIONAL|WARN|END|stopped"; done
fi
LIBS=common.js,geo_map.js,ep19/geo19.js,ep19/kid19.js,ep19/spr19.js,ep19/mouth19.js,ep19/lib19.js,buddy_motion.js,kit_fixes.js,ep19/scenes.js,ep19/pov.js
python3 build_page.py ep19/ep19_segments.json ep19/ep19_tl.json $LIBS ep19/ep19_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep19/${V}_segments.json ep19/${V}_tl.json $LIBS ep19/${V}_page.html 1080x1920; done
