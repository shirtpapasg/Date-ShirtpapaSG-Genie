#!/bin/bash
# ep21m/build.sh: EP21 "Monsoon Surge" and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, the maps, pages
# (run from anywhere). Folder ep21m: ep21/ is the older Christmas episode and is never touched.
# 17 Dec 2026 (v2): the Socratic micro-journey (mw21m.js) and its sound layer (amb21m.py).
# Then: ep21m/render21m.sh ; python3 ep21m/make_upload.py ; ep21m/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / scenes2.js / pov.js / kit21m.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep21m/kid21m.js', 'w').write('// ep21m/kid21m.js: the series pupil, copied by ep21m/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep21m/make_segments.py > /dev/null; python3 ep21m/spr21m.py > /dev/null; [ -f ep21m/geo21m.js ] || python3 ep21m/geo21m.py
  [ -n "$(ls sfx 2>/dev/null)" ] || $PY sfx_lib.py > /dev/null; $PY ep21m/amb21m.py lib   # 17 Dec: the kit sounds the shared library lacks
  for V in ep21m short1 short2; do A=$([ $V = ep21m ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep21m/$A; [ -e ep21m/$A ] || ln -s /dev/shm/ep21m/$A ep21m/$A
    for X in voice sfx; do [ -L ep21m/${V}_$X.wav ] || { rm -f ep21m/${V}_$X.wav; ln -s /dev/shm/ep21m/${V}_$X.wav ep21m/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep21m/voice21m.py ep21m/${V}_segments.json ep21m/$A > /dev/null 2>&1
    $PY ep21m/build_tl21m.py ep21m/${V}_segments.json ep21m/$A ep21m/$V | grep -E "PROPORTIONAL|WARN|END|stopped" || true
    [ $V = ep21m ] && $PY ep21m/amb21m.py mix ep21m; done   # 17 Dec: the micro-journey's stereo beds, whooshes, plinks, splat and "aha" chimes
fi
LIBS=common.js,geo_map.js,ep21m/geo21m.js,ep21m/kid21m.js,ep21m/spr21m.js,ep21m/mouth21m.js,ep21m/lib21m.js,buddy_motion.js,ep21m/kit21m.js,kit_fixes.js,ep21m/scenes.js,ep21m/scenes2.js,ep21m/pov.js,ep21m/mw21m.js
python3 build_page.py ep21m/ep21m_segments.json ep21m/ep21m_tl.json $LIBS ep21m/ep21m_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep21m/${V}_segments.json ep21m/${V}_tl.json $LIBS ep21m/${V}_page.html 1080x1920; done
