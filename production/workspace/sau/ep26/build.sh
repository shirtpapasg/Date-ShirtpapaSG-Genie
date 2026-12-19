#!/bin/bash
# ep26/build.sh: EP26 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages (run from anywhere).
# 18 Dec 2026 (v2, EP27 "Dengue"): the Socratic rebuild as ep25 (the buddies work it out; Heart asks, points and names), the buddies in
# bubbles on the journey (mw26.js), the new scenes and full-size patches (v2.js), the sound layer (amb26.py), India's official outline.
# Then: ep26/render26.sh ; python3 ep26/make_upload.py ; ep26/check.sh ; python3 ep26/thumb26.py
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js / lib26.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep26/kid26.js', 'w').write('// ep26/kid26.js: the series pupil, copied by ep26/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep26/make_segments.py > /dev/null; python3 ep26/spr26.py > /dev/null; [ -f ep26/geo26.js ] || python3 ep26/geo26.py
  grep -q "India: official outline" ep26/geo26.js || python3 ep26/geo26_in.py   # India as the Government of India shows it
  [ -n "$(ls sfx 2>/dev/null)" ] || $PY sfx_lib.py > /dev/null; $PY ep26/amb26.py lib   # the kit sounds the shared library lacks
  rm -f ep26/mouth26.js   # the lip-sync file is merged across the episode and both Shorts: start it afresh
  for V in ep26 short1 short2; do A=$([ $V = ep26 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep26/$A; [ -e ep26/$A ] || ln -s /dev/shm/ep26/$A ep26/$A
    for X in voice sfx; do [ -L ep26/${V}_$X.wav ] || { rm -f ep26/${V}_$X.wav; ln -s /dev/shm/ep26/${V}_$X.wav ep26/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep26/voice26.py ep26/${V}_segments.json ep26/$A > /dev/null 2>&1
    $PY ep26/build_tl26.py ep26/${V}_segments.json ep26/$A ep26/$V | grep -E "PROPORTIONAL|WARN|END|stopped|error" || true
    $PY ep26/amb26.py mix $V; done   # the journey's beds (water, wings, breath, heartbeat), whooshes and "aha" chimes
fi
LIBS=common.js,geo_map.js,ep26/geo26.js,ep26/kid26.js,ep26/spr26.js,ep26/mouth26.js,ep26/lib26.js,buddy_motion.js,ep26/kit26.js,kit_fixes.js,ep26/scenes.js,ep26/scenes2.js,ep26/pov.js,ep26/mw26.js,ep26/v2.js
python3 build_page.py ep26/ep26_segments.json ep26/ep26_tl.json $LIBS ep26/ep26_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep26/${V}_segments.json ep26/${V}_tl.json $LIBS ep26/${V}_page.html 1080x1920; done
