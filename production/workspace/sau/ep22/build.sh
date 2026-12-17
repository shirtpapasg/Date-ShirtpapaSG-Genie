#!/bin/bash
# ep22/build.sh: EP22 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# As ep20/build.sh. 17 Dec 2026 (v2): the Socratic micro-journey (mw22.js) and its sound layer (amb22.py), as the EP21 pilot.
# Then: ep22/render22.sh ; python3 ep22/make_upload.py ; ep22/check.sh ; python3 ep22/thumb22.py
# "page" as the first argument rebuilds only the pages (after a scenes.js / scenes2.js / pov.js / kit22.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep22/kid22.js', 'w').write('// ep22/kid22.js: the series pupil, copied by ep22/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep22/make_segments.py > /dev/null; python3 ep22/spr22.py > /dev/null; [ -f ep22/geo22.js ] || python3 ep22/geo22.py
  [ -n "$(ls sfx 2>/dev/null)" ] || $PY sfx_lib.py > /dev/null; $PY ep22/amb22.py lib   # the kit sounds the shared library lacks
  rm -f ep22/mouth22.js   # the lip-sync file is merged across the episode and both Shorts: start it afresh
  for V in ep22 short1 short2; do A=$([ $V = ep22 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep22/$A; [ -e ep22/$A ] || ln -s /dev/shm/ep22/$A ep22/$A
    for X in voice sfx; do [ -L ep22/${V}_$X.wav ] || { rm -f ep22/${V}_$X.wav; ln -s /dev/shm/ep22/${V}_$X.wav ep22/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep22/voice22.py ep22/${V}_segments.json ep22/$A > /dev/null 2>&1
    $PY ep22/build_tl22.py ep22/${V}_segments.json ep22/$A ep22/$V | grep -E "PROPORTIONAL|WARN|END|stopped|error" || true
    [ $V = ep22 ] && $PY ep22/amb22.py mix ep22; done   # the micro-journey's beds, whooshes, the air's hiss and roar, crackle and "aha" chimes
fi
LIBS=common.js,geo_map.js,ep22/geo22.js,ep22/kid22.js,ep22/spr22.js,ep22/mouth22.js,ep22/lib22.js,buddy_motion.js,ep22/kit22.js,kit_fixes.js,ep22/scenes.js,ep22/scenes2.js,ep22/pov.js,ep22/mw22.js
python3 build_page.py ep22/ep22_segments.json ep22/ep22_tl.json $LIBS ep22/ep22_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep22/${V}_segments.json ep22/${V}_tl.json $LIBS ep22/${V}_page.html 1080x1920; done
