EP8 v3 "Shipwreck!" rebuild (free, no credits)
- Shot plan: shots.py (which picture/clip/card sits under each line). Builder: build3.py.
- Clips live in /home/user/ep8work/clips/out/K<n>.mp4. A missing clip uses its still
  (Plans/videos/Adventure/ep08_remake_inputs/S<n>_in.jpg in the vault) with a slow zoom.
  Rejected first tries are in /home/user/ep8work/clips/rejected/ (never use them).
- When a remake clip passes the physics check (every 0.5 s), save it as clips/out/K<n>.mp4 and rebuild.
- Rebuild everything: cd /home/user/ep8work/v3 && nohup ./finish.sh > finish.log 2>&1 &
  (takes ~25 min; holds /tmp/explained_render.lock). Output: /home/user/ep8work/adv_s1ep08_v3_full.mp4
- Check a single frame: python3 build3.py still <seconds> out.jpg
