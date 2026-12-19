#!/bin/bash
# ep15/build.sh: EP15 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, pages (run from anywhere).
# Then: ep15/render15.sh ; python3 ep15/make_upload.py ; ep15/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep15/kid15.js', 'w').write('// ep15/kid15.js: the series pupil, copied by ep15/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep15/make_segments.py > /dev/null; python3 ep15/spr15.py > /dev/null
  for V in ep15 short1 short2; do A=$([ $V = ep15 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep15/$A; [ -e ep15/$A ] || ln -s /dev/shm/ep15/$A ep15/$A
    $PY ep15/voice15.py ep15/${V}_segments.json ep15/$A > /dev/null 2>&1
    $PY ep15/build_tl15.py ep15/${V}_segments.json ep15/$A ep15/$V | grep -E "PROPORTIONAL|WARN|END"; done
fi
LIBS=common.js,ep15/kid15.js,ep15/spr15.js,ep15/mouth15.js,ep15/scenes.js,ep15/pov.js
python3 build_page.py ep15/ep15_segments.json ep15/ep15_tl.json $LIBS ep15/ep15_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep15/${V}_segments.json ep15/${V}_tl.json $LIBS ep15/${V}_page.html 1080x1920; done
