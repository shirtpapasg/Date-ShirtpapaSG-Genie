"""Switch a buddy's eye expression in a scene (the 'Eyes' piece made by buddy_eyes.py).
states: open (the painted eyes) | half | closed | happy | surprised | sad | determined | left | right;  blink 0..1.
Usage in a scene script:  import buddy_face;  buddy_face.set_eyes('Pip', 'happy');  buddy_face.set_eyes('Momo', 'open', blink=1)"""
import os
import numpy as np
from PIL import Image
STATES = ["open", "half", "closed", "happy", "surprised", "sad", "determined", "left", "right"]
ATLAS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "buddies", "final"); _cache = {}; _now = {}
def blink_at(t, phase=0.0, every=3.7): return 1 if ((t + phase) % every) < 0.13 else 0      # a quick blink every few seconds
def set_eyes(name, state="open", blink=0):
    import bpy
    st = "closed" if (blink and state not in ("closed", "happy")) else state
    if _now.get(name) == st: return
    if name not in _cache:
        at = Image.open(os.path.join(ATLAS_DIR, f"{name}_eyes_atlas.png")).convert("RGBA"); w, h = at.width // 3, at.height // 3
        _cache[name] = [(np.asarray(at.crop(((i % 3) * w, (i // 3) * h, (i % 3 + 1) * w, (i // 3 + 1) * h)).transpose(Image.FLIP_TOP_BOTTOM), dtype=np.float32) / 255.0).ravel() for i in range(9)]
    img = bpy.data.images[name + "Eyes"]; img.pixels.foreach_set(_cache[name][STATES.index(st)]); img.update(); _now[name] = st
