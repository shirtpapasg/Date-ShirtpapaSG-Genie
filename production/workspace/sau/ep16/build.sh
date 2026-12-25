#!/bin/bash
# ep16/build.sh: EP16 and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil, pages (run from anywhere).
# Then: ep16/render16.sh ; python3 ep16/make_upload.py ; ep16/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / pov.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep16/kid16.js', 'w').write('// ep16/kid16.js: the series pupil, copied by ep16/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep16/make_segments.py > /dev/null; python3 ep16/spr16.py > /dev/null
  for V in ep16 short1 short2; do A=$([ $V = ep16 ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep16/$A; [ -e ep16/$A ] || ln -s /dev/shm/ep16/$A ep16/$A
    for X in voice sfx; do [ -L ep16/${V}_$X.wav ] || { rm -f ep16/${V}_$X.wav; ln -s /dev/shm/ep16/${V}_$X.wav ep16/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    $PY ep16/voice16.py ep16/${V}_segments.json ep16/$A > /dev/null 2>&1
    $PY ep16/build_tl16.py ep16/${V}_segments.json ep16/$A ep16/$V | grep -E "PROPORTIONAL|WARN|END"; done
fi
LIBS=common.js,geo_map.js,ep16/geo16.js,ep16/kid16.js,ep16/spr16.js,ep16/mouth16.js,ep16/lib16.js,ep16/scenes.js,ep16/pov.js
python3 build_page.py ep16/ep16_segments.json ep16/ep16_tl.json $LIBS ep16/ep16_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep16/${V}_segments.json ep16/${V}_tl.json $LIBS ep16/${V}_page.html 1080x1920; done
