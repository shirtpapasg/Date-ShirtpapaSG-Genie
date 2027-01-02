#!/bin/bash
# ep20/build.sh: EP20 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# Then: ep20/render20.sh ; python3 ep20/make_upload.py ; ep20/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js / lib20.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep20/kid20.js', 'w').write('// ep20/kid20.js: the series pupil, copied by ep20/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep20/make_segments.py > /dev/null; python3 ep20/spr20.py > /dev/null; [ -f ep20/geo20.js ] || python3 ep20/geo20.py
  for V in ep20 short1 short2; do A=$([ $V = ep20 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep20/$A; [ -e ep20/$A ] || ln -s /dev/shm/ep20/$A ep20/$A
    for X in voice sfx; do [ -L ep20/${V}_$X.wav ] || { rm -f ep20/${V}_$X.wav; ln -s /dev/shm/ep20/${V}_$X.wav ep20/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep20/voice20.py ep20/${V}_segments.json ep20/$A > /dev/null 2>&1
    $PY ep20/build_tl20.py ep20/${V}_segments.json ep20/$A ep20/$V | grep -E "PROPORTIONAL|WARN|END|stopped"; done
fi
LIBS=common.js,geo_map.js,ep20/geo20.js,ep20/kid20.js,ep20/spr20.js,ep20/mouth20.js,ep20/lib20.js,buddy_motion.js,ep20/kit20.js,kit_fixes.js,ep20/scenes.js,ep20/scenes2.js,ep20/pov.js
python3 build_page.py ep20/ep20_segments.json ep20/ep20_tl.json $LIBS ep20/ep20_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep20/${V}_segments.json ep20/${V}_tl.json $LIBS ep20/${V}_page.html 1080x1920; done
