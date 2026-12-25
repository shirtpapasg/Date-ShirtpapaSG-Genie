#!/bin/bash
# ep27erp/build.sh: EP27 (How does ERP work?) and its Shorts: segments, voices (cached by words), timelines, buddy pictures, the pupil,
# the maps, pages (run from anywhere). Then: ep27erp/render27erp.sh ; python3 ep27erp/make_upload.py ; ep27erp/check.sh
# "page" as the first argument rebuilds only the pages (after a scenes.js / scenes2.js / pov.js / kit27erp.js change).
set -e; cd "$(dirname "$0")/.."; PY=/home/user/heart-tts/venv/bin/python
# the series' pupil (ep02/coldopen.js krKid), copied in under our own name: xKid (blue school shirt, navy shorts, red bag, dark hair)
python3 - <<'PYEOF'
src = open('ep02/coldopen.js').read(); a = src.index('function krKid('); b = src.index('\nS.kidRoom', a)
open('ep27erp/kid27erp.js', 'w').write('// ep27erp/kid27erp.js: the series pupil, copied by ep27erp/build.sh from ep02/coldopen.js krKid (side view, facing right, feet at 0,0)\n' + src[a:b].rstrip().replace('krKid', 'xKid') + '\n')
PYEOF
if [ "$1" != "page" ]; then
  python3 ep27erp/make_segments.py > /dev/null; python3 ep27erp/spr27erp.py > /dev/null; [ -f ep27erp/geo27erp.js ] || python3 ep27erp/geo27erp.py
  for V in ep27erp short1 short2; do A=$([ $V = ep27erp ] && echo aud || echo aud_s${V#short}); mkdir -p /dev/shm/ep27erp/$A; [ -e ep27erp/$A ] || ln -s /dev/shm/ep27erp/$A ep27erp/$A
    for X in voice sfx; do [ -L ep27erp/${V}_$X.wav ] || { rm -f ep27erp/${V}_$X.wav; ln -s /dev/shm/ep27erp/${V}_$X.wav ep27erp/${V}_$X.wav; }; done   # the root disk is small: tracks live in /dev/shm
    flock /tmp/heavy_prep.lock $PY ep27erp/voice27erp.py ep27erp/${V}_segments.json ep27erp/$A > /dev/null 2>&1
    $PY ep27erp/build_tl27erp.py ep27erp/${V}_segments.json ep27erp/$A ep27erp/$V | grep -E "PROPORTIONAL|WARN|END|stopped" || true; done
fi
LIBS=common.js,geo_map.js,ep27erp/geo27erp.js,ep27erp/kid27erp.js,ep27erp/spr27erp.js,ep27erp/mouth27erp.js,ep27erp/lib27erp.js,buddy_motion.js,ep27erp/kit27erp.js,kit_fixes.js,ep27erp/scenes.js,ep27erp/scenes2.js,ep27erp/pov.js
python3 build_page.py ep27erp/ep27erp_segments.json ep27erp/ep27erp_tl.json $LIBS ep27erp/ep27erp_page.html 1920x1080
for V in short1 short2; do python3 build_page.py ep27erp/${V}_segments.json ep27erp/${V}_tl.json $LIBS ep27erp/${V}_page.html 1080x1920; done
