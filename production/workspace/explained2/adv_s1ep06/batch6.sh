#!/bin/bash
# batch6.sh: render the chunks named in out/chunkdiff6.json three at a time, taking the shared render lock only for one batch and
# letting anyone waiting for it (EP5) go first. Chunks that already exist are skipped, so it can be restarted.
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/adv_s1ep06/render
LIST=$(python3 -c "import json;print(' '.join(str(c[0]) for c in json.load(open('out/chunkdiff6.json'))['changed']))")
set -- $LIST
while [ $# -gt 0 ]; do
  B=""; n=0; while [ $n -lt 3 ] && [ $# -gt 0 ]; do [ -f $RENDER_OUT/chunks_p1/c_$(printf %06d $1).mp4 ] || { B="$B,$1"; n=$((n+1)); }; shift; done
  [ -z "$B" ] && continue; B=${B#,}
  while lslocks 2>/dev/null | grep explained_render | grep -q '\*'; do sleep 20; done   # someone is blocked on the lock: let them take it
  flock /tmp/explained_render.lock env ONLY=$B node render.js 1 3 >> /dev/shm/adv_s1ep06/out/render6.log 2>&1
  sleep 10
done
echo ALLDONE >> /dev/shm/adv_s1ep06/out/render6.log
