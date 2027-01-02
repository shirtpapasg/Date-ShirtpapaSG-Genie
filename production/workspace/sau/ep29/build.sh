#!/bin/bash
# ep29/build.sh: EP29 and its Shorts: segments, own sounds, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# Then: ep29/render29.sh ; python3 ep29/make_upload.py ; ep29/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js / lib29.js / kit29.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep29/kid29.js', 'w').write('// ep29/kid29.js: the series pupil, copied by ep29/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep29/make_segments.py > /dev/null; python3 ep29/spr29.py > /dev/null; [ -f ep29/geo29.js ] || python3 ep29/geo29.py; [ -d ep29/sfx29 ] || $PY ep29/sfx29.py > /dev/null
  for V in ep29 short1 short2; do A=$([ $V = ep29 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep29/$A; [ -e ep29/$A ] || ln -s /dev/shm/ep29/$A ep29/$A
    for X in voice sfx; do [ -L ep29/${V}_$X.wav ] || { rm -f ep29/${V}_$X.wav; ln -s /dev/shm/ep29/${V}_$X.wav ep29/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    flock /tmp/heavy_prep.lock $PY ep29/voice29.py ep29/${V}_segments.json ep29/$A > /dev/null 2>&1
    $PY ep29/build_tl29.py ep29/${V}_segments.json ep29/$A ep29/$V | grep -E "PROPORTIONAL|WARN|END|stopped"; done
fi
LIBS=common.js,geo_map.js,ep29/geo29.js,ep29/kid29.js,ep29/spr29.js,ep29/mouth29.js,ep29/lib29.js,buddy_motion.js,ep29/kit29.js,kit_fixes.js,ep29/scenes.js,ep29/scenes2.js,ep29/pov.js
python3 build_page.py ep29/ep29_segments.json ep29/ep29_tl.json $LIBS ep29/ep29_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep29/${V}_segments.json ep29/${V}_tl.json $LIBS ep29/${V}_page.html 1080x1920; done
