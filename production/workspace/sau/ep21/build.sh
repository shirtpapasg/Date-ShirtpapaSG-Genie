#!/bin/bash
# ep21/build.sh: EP21 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# Then: ep21/render21.sh ; python3 ep21/make_upload.py ; ep21/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js / lib21.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep21/kid21.js', 'w').write('// ep21/kid21.js: the series pupil, copied by ep21/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep21/make_segments.py > /dev/null; python3 ep21/spr21.py > /dev/null; [ -f ep21/geo21.js ] || python3 ep21/geo21.py
  for V in ep21 short1 short2; do A=$([ $V = ep21 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep21/$A; [ -e ep21/$A ] || ln -s /dev/shm/ep21/$A ep21/$A
    for X in voice sfx; do [ -L ep21/${V}_$X.wav ] || { rm -f ep21/${V}_$X.wav; ln -s /dev/shm/ep21/${V}_$X.wav ep21/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep21/voice21.py ep21/${V}_segments.json ep21/$A > /dev/null 2>&1
    $PY ep21/build_tl21.py ep21/${V}_segments.json ep21/$A ep21/$V | grep -E "PROPORTIONAL|WARN|END|stopped"; done
fi
LIBS=common.js,geo_map.js,ep21/geo21.js,ep21/kid21.js,ep21/spr21.js,ep21/mouth21.js,ep21/lib21.js,ep21/kit21.js,ep21/draw21.js,ep21/scenes.js,ep21/scenes2.js,ep21/pov.js
python3 build_page.py ep21/ep21_segments.json ep21/ep21_tl.json $LIBS ep21/ep21_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep21/${V}_segments.json ep21/${V}_tl.json $LIBS ep21/${V}_page.html 1080x1920; done
