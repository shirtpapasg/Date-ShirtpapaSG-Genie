"""make_momo_grave.py (S1 EP6, QA round 5, 18 Dec 2026): Momo's SERIOUS frames. Her closed ":3" smile (sit closed / blink, pointing, thinking) is painted
out (the muzzle is smooth cream fur, inpainted) and a flat mouth with the corners a little down is drawn in its place (4x supersampled). Her half /
wide sit frames are already round open "o" mouths and are kept. Writes spr6/momo_grave_<frame>.png on the same canvas (same anchors); the red paw /
cloth strip are drawn by the engine over the painting, so they are untouched. Run: python3 make_momo_grave.py"""
from grave_lib import *
import grave_lib
grave_lib.INK = (64, 40, 52, 255)
OUT = "spr6/momo_grave_"
for fr in ["closed", "blink"]:
    im = erase(load(f"spr/momo_sit_{fr}.png"), (398, 230, 482, 268), ink_thr=360, dil=9)
    d = flat_line(im, [(437, 231), (437, 247)], w=2.4)
    flat_line(im, [(411, 261), (423, 254), (437, 251), (451, 254), (463, 261)], w=3.4); im.save(OUT + fr + ".png")
im = erase(load("spr/momo_pointing.png"), (248, 226, 342, 256), ink_thr=360, dil=9)
flat_line(im, [(298, 228), (298, 238)], w=2.2); flat_line(im, [(257, 247), (270, 242), (298, 238), (318, 235), (336, 231), (340, 236)], w=3.2); im.save(OUT + "pointing.png")
im = erase(load("spr/momo_thinking.png"), (250, 230, 336, 258), ink_thr=360, dil=9)
flat_line(im, [(262, 249), (272, 244), (292, 242), (312, 243), (324, 249)], w=3.2); im.save(OUT + "thinking.png")
print("ok")
