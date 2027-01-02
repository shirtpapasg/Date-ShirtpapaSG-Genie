#!/bin/bash
# ep24/build.sh: EP24 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# As ep20/build.sh. 17 Dec 2026 (v2): the Socratic micro-journey (mw24.js) and its sound layer (amb24.py), as the EP21 pilot and EP22.
# Then: ep24/render24.sh ; python3 ep24/make_upload.py ; ep24/check.sh ; python3 ep24/thumb24.py
# "page" as the first argument rebuilds only the pages (after a scenes.js / scenes2.js / pov.js / kit24.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep24/kid24.js', 'w').write('// ep24/kid24.js: the series pupil, copied by ep24/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep24/make_segments.py > /dev/null; python3 ep24/spr24.py > /dev/null; [ -f ep24/geo24.js ] || python3 ep24/geo24.py
  [ -n "$(ls sfx 2>/dev/null)" ] || $PY sfx_lib.py > /dev/null; $PY ep24/amb24.py lib   # the kit sounds the shared library lacks
  rm -f ep24/mouth24.js   # the lip-sync file is merged across the episode and both Shorts: start it afresh
  for V in ep24 short1 short2; do A=$([ $V = ep24 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep24/$A; [ -e ep24/$A ] || ln -s /dev/shm/ep24/$A ep24/$A
    for X in voice sfx; do [ -L ep24/${V}_$X.wav ] || { rm -f ep24/${V}_$X.wav; ln -s /dev/shm/ep24/${V}_$X.wav ep24/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep24/voice24.py ep24/${V}_segments.json ep24/$A > /dev/null 2>&1
    $PY ep24/build_tl24.py ep24/${V}_segments.json ep24/$A ep24/$V | grep -E "PROPORTIONAL|WARN|END|stopped|error" || true
    $PY ep24/amb24.py mix $V; done   # the micro-journey's beds, whooshes, the air's hiss and roar, crackle and "aha" chimes
fi
LIBS=common.js,geo_map.js,ep24/geo24.js,ep24/kid24.js,ep24/spr24.js,ep24/mouth24.js,ep24/lib24.js,buddy_motion.js,ep24/kit24.js,kit_fixes.js,ep24/scenes.js,ep24/scenes2.js,ep24/pov.js,ep24/mw24.js
python3 build_page.py ep24/ep24_segments.json ep24/ep24_tl.json $LIBS ep24/ep24_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep24/${V}_segments.json ep24/${V}_tl.json $LIBS ep24/${V}_page.html 1080x1920; done
