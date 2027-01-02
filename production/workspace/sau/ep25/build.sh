#!/bin/bash
# ep25/build.sh: EP25 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# As ep20/build.sh. 17 Dec 2026 (v2): the Socratic micro-journey (mw25.js) and its sound layer (amb25.py), as the EP21 pilot and EP23.
# Then: ep25/render25.sh ; python3 ep25/make_upload.py ; ep25/check.sh ; python3 ep25/thumb25.py
# "page" as the first argument rebuilds only the pages (after a scenes.js / scenes2.js / pov.js / kit25.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep25/kid25.js', 'w').write('// ep25/kid25.js: the series pupil, copied by ep25/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep25/make_segments.py > /dev/null; python3 ep25/spr25.py > /dev/null; [ -f ep25/geo25.js ] || python3 ep25/geo25.py
  [ -n "$(ls sfx 2>/dev/null)" ] || $PY sfx_lib.py > /dev/null; $PY ep25/amb25.py lib   # the kit sounds the shared library lacks
  rm -f ep25/mouth25.js   # the lip-sync file is merged across the episode and both Shorts: start it afresh
  for V in ep25 short1 short2; do A=$([ $V = ep25 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep25/$A; [ -e ep25/$A ] || ln -s /dev/shm/ep25/$A ep25/$A
    for X in voice sfx music; do [ -L ep25/${V}_$X.wav ] || { rm -f ep25/${V}_$X.wav; ln -s /dev/shm/ep25/${V}_$X.wav ep25/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm (18 Dec 2026: and the music track)
    $PY ep25/voice25.py ep25/${V}_segments.json ep25/$A > /dev/null 2>&1
    $PY ep25/build_tl25.py ep25/${V}_segments.json ep25/$A ep25/$V | grep -E "PROPORTIONAL|WARN|END|stopped|error" || true
    $PY ep25/amb25.py mix $V; done   # the micro-journey's beds, whooshes, the air's hiss and roar, crackle and "aha" chimes
fi
LIBS=common.js,geo_map.js,ep25/geo25.js,ep25/kid25.js,ep25/spr25.js,ep25/mouth25.js,ep25/lib25.js,buddy_motion.js,ep25/kit25.js,kit_fixes.js,ep25/scenes.js,ep25/scenes2.js,ep25/pov.js,ep25/mw25.js,ep25/v2.js
python3 build_page.py ep25/ep25_segments.json ep25/ep25_tl.json $LIBS ep25/ep25_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep25/${V}_segments.json ep25/${V}_tl.json $LIBS ep25/${V}_page.html 1080x1920; done
