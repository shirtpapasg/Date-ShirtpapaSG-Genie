#!/bin/bash
# ep17/build.sh: EP17 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, pages (run from anywhere).
# Then: ep17/render17.sh ; python3 ep17/make_upload.py ; ep17/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep17/kid17.js', 'w').write('// ep17/kid17.js: the series pupil, copied by ep17/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep17/make_segments.py > /dev/null; python3 ep17/spr17.py > /dev/null
  for V in ep17 short1 short2; do A=$([ $V = ep17 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep17/$A; [ -e ep17/$A ] || ln -s /dev/shm/ep17/$A ep17/$A
    for X in voice sfx; do [ -L ep17/${V}_$X.wav ] || { rm -f ep17/${V}_$X.wav; ln -s /dev/shm/ep17/${V}_$X.wav ep17/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep17/voice17.py ep17/${V}_segments.json ep17/$A > /dev/null 2>&1
    $PY ep17/build_tl17.py ep17/${V}_segments.json ep17/$A ep17/$V | grep -E "PROPORTIONAL|WARN|END"; done
fi
LIBS=common.js,geo_map.js,ep17/geo17.js,ep17/kid17.js,ep17/spr17.js,ep17/mouth17.js,ep17/lib17.js,ep17/scenes.js,ep17/pov.js
python3 build_page.py ep17/ep17_segments.json ep17/ep17_tl.json $LIBS ep17/ep17_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep17/${V}_segments.json ep17/${V}_tl.json $LIBS ep17/${V}_page.html 1080x1920; done
