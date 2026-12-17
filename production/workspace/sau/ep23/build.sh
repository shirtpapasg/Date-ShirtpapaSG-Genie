#!/bin/bash
# ep23/build.sh: EP23 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# As ep20/build.sh. 17 Dec 2026 (v2): the Socratic micro-journey (mw23.js) and its sound layer (amb23.py), as the EP21 pilot and EP22.
# Then: ep23/render23.sh ; python3 ep23/make_upload.py ; ep23/check.sh ; python3 ep23/thumb23.py
# "page" as the first argument rebuilds only the pages (after a scenes.js / scenes2.js / pov.js / kit23.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep23/kid23.js', 'w').write('// ep23/kid23.js: the series pupil, copied by ep23/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep23/make_segments.py > /dev/null; python3 ep23/spr23.py > /dev/null; [ -f ep23/geo23.js ] || python3 ep23/geo23.py
  [ -n "$(ls sfx 2>/dev/null)" ] || $PY sfx_lib.py > /dev/null; $PY ep23/amb23.py lib   # the kit sounds the shared library lacks
  rm -f ep23/mouth23.js   # the lip-sync file is merged across the episode and both Shorts: start it afresh
  for V in ep23 short1 short2; do A=$([ $V = ep23 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep23/$A; [ -e ep23/$A ] || ln -s /dev/shm/ep23/$A ep23/$A
    for X in voice sfx; do [ -L ep23/${V}_$X.wav ] || { rm -f ep23/${V}_$X.wav; ln -s /dev/shm/ep23/${V}_$X.wav ep23/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep23/voice23.py ep23/${V}_segments.json ep23/$A > /dev/null 2>&1
    $PY ep23/build_tl23.py ep23/${V}_segments.json ep23/$A ep23/$V | grep -E "PROPORTIONAL|WARN|END|stopped|error" || true
    [ $V = ep23 ] && $PY ep23/amb23.py mix ep23; done   # the micro-journey's beds, whooshes, the air's hiss and roar, crackle and "aha" chimes
fi
LIBS=common.js,geo_map.js,ep23/geo23.js,ep23/kid23.js,ep23/spr23.js,ep23/mouth23.js,ep23/lib23.js,buddy_motion.js,ep23/kit23.js,kit_fixes.js,ep23/scenes.js,ep23/scenes2.js,ep23/pov.js,ep23/mw23.js
python3 build_page.py ep23/ep23_segments.json ep23/ep23_tl.json $LIBS ep23/ep23_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep23/${V}_segments.json ep23/${V}_tl.json $LIBS ep23/${V}_page.html 1080x1920; done
