"""EP8 v3 "Shipwreck!" shot plan: which picture, clip or card goes under each spoken line.
Talk shot: ("talk", bg, [(sprite, x, foot, height, flip), ...], opts). The speaker's sprite (matched by name) moves its mouth.
Clip shot: ("clip", "K3", opts)  opts: lead = seconds of clip before the voice starts, trim = seconds cut from the clip's start.
GLITCH inset: opts gl=True shows the GLITCH LINK window over the shot. term = a key word box at the top.
Card shot: ("card", kind, opts)."""
# character groups (x, foot, height)
def P(p="worried", x=560, f=1010, h=330, fl=False): return ("pip_" + p, x, f, h, fl)
def M(p="worried", x=900, f=1010, h=320, fl=False): return ("momo_" + p, x, f, h, fl)
def B(p="worried", x=1240, f=1005, h=330, fl=True): return ("basil_" + p, x, f, h, fl)
def JN(p="front", x=1560, f=1045, h=580, fl=False): return ("kuya_jun_" + p, x, f, h, fl)
def AR(p="side", x=380, f=1045, h=520, fl=False): return ("arun_" + p, x, f, h, fl)
def LK(p="front", x=1640, f=1050, h=540, fl=False): return ("lakshmi_" + p, x, f, h, fl)
def OK(p="front", x=1500, f=1050, h=560, fl=False): return ("okafor_" + p, x, f, h, fl)
def BE(p="front", x=1300, f=1050, h=380, fl=False): return ("bea_" + p, x, f, h, fl)
def LE(p="front", x=1560, f=1050, h=400, fl=False): return ("leo_" + p, x, f, h, fl)
def PA(p="front", x=1440, f=1050, h=360, fl=False): return ("paolo_" + p, x, f, h, fl)
def LN(p="front", x=1700, f=1050, h=520, fl=False): return ("lola_nena_" + p, x, f, h, fl)
def ST(p="front", x=1450, f=1040, h=640, fl=False): return ("stranger_" + p, x, f, h, fl)
def GL(p="idle", x=700, f=1000, h=520, fl=False): return ("glitch_v3" + p, x, f, h, fl)
BUD = lambda p="worried", q="worried", r="worried": [P(p, 640), M(q, 960), B(r, 1280)]
def T(bg, chars, **o): return ("talk", bg, chars, o)
def C(k, **o): return ("clip", k, o)
D, CAB, SEA, RAFT, RAIN, SAND, NIGHT, ROOM = "B1_boat_deck", "B2_cabin", "B3_open_sea", "B4_raft_crossing", "B5_beach_rain", "B6_open_sand", "B7_beach_night", "B8_glitch_room"
deck = lambda p="worried", q="worried", r="worried", extra=(), **o: T(D, [P(p, 520), M(q, 820), B(r, 1120)] + list(extra), **o)
SHOT = {
 # HOOK
 "c01": C("K1", lead=0.3), "c02": C("K1", cont=True),
 "c03": C("K4", lead=0.2), "c04": C("K4", cont=True),
 # THE WRECK
 "w01": deck("worried", "worried", "worried", [JN("front")], gl=True),
 "w02": deck("worried", "worried", "worried", [JN("front")]),
 "w03": T(D, [P("worried", 420), M("worried", 700), LK("front", 1150), JN("front", 1560)]),
 "w04": T(D, [P("worried", 420), M("worried", 700), LK("front", 1150), JN("front", 1560)]),
 "w05": deck("worried", "worried", "worried", [JN("front")]),
 "w06": deck("worried", "worried", "worried", [JN("front")]),
 "w07": deck("reach", "worried", "worried", [JN("front")]),
 "w08": T(D, BUD("worried", "stand", "worried"), cam="w"),
 # ACT 1
 "a02": T(D, [AR("side", 520), P("reach", 1000), M("stand", 1300), B("worried", 1600)]),
 "a03": T(D, [AR("side", 520), P("reach", 1000), M("stand", 1300), B("worried", 1600)]),
 "a04": T(D, [AR("side", 520), P("reach", 1000), M("stand", 1300), B("worried", 1600)], gl=True),
 "a05": T(D, [AR("side", 520), P("worried", 1000), M("stand", 1300), B("worried", 1600)]),
 "a06": T(D, [AR("side", 520), P("worried", 1000), M("stand", 1300), B("explain", 1600)]),
 "a07": T(D, [AR("side", 520), P("worried", 1000), M("worried", 1300), B("worried", 1600)]),
 "a08": C("K3", lead=1.0),
 "a09": T(D, [AR("palm", 560), P("worried", 1000, fl=True), M("worried", 1300), B("worried", 1600)]),
 "a10": T(D, [AR("palm", 560), P("reach", 1000, fl=True), M("worried", 1300)], term="FRAGILE"),
 "a11": T(D, [P("reach", 820, fl=True), M("stand", 1150), B("explain", 1470)], term="STRENGTH"),
 "a12": T(D, [AR("side", 560), P("reach", 1000, fl=True), M("stand", 1300)]),
 "a13": T(D, [AR("side", 560), P("reach", 1000, fl=True), M("stand", 1300)], term="FLEXIBLE"),
 # ACT 1b
 "m03": T(D, [M("stand", 560), P("worried", 850), JN("front", 1450)]),
 "m04": T(D, [M("stand", 560), P("worried", 850), JN("front", 1450)], gl=True),
 "m05": T(D, [M("stand", 560), P("worried", 850), B("explain", 1150), JN("front", 1550)]),
 "m06": T(D, [M("stand", 560), P("reach", 850), B("explain", 1150), JN("front", 1550)], term="WHAT IT'S MADE OF"),
 "m07": T(D, [M("gasp", 700), JN("front", 1350)]),
 "m08": C("K5", lead=1.2),
 "m09": T(D, [M("stand", 700), JN("hands_head", 1350)]),
 "m10": ("card", "predict", {}),
 "m11": T(D, [M("wave2", 960, h=360)], term="FLOAT OR SINK?"),
 # RIDE 1
 "r01": T(D, [M("wave2", 960, h=360)], term="TRAPPED AIR"),
 "r02": T(D, [M("wave2", 960, h=360)], term="TRAPPED AIR"),
 "r03": T(D, [M("gasp", 960, h=360)]),
 "r04": T(D, [M("thumbsup", 700), P("worried", 1000), B("explain", 1300)]),
 # ACT 2
 "p01": C("K2", lead=0.8),
 "p02": T(CAB, [B("worried", 700, fl=False), OK("front", 1300)]),
 "b03": T(CAB, [B("worried", 700, fl=False), OK("front", 1300)], gl=True),
 "b04": T(CAB, [B("explain", 700, fl=False), OK("front", 1300)], term="THICK IS NOT WATERPROOF"),
 "b05": T(D, [M("wave2", 700), AR("palm", 1300, fl=True)], term="PLASTIC"),
 "b06": T(D, [M("stand", 700), AR("palm", 1300, fl=True)]),
 "b07": T(D, [P("reach", 700), AR("palm", 1300, fl=True)]),
 # RIDE 2
 "s01": T(D, [P("reach", 960, h=360)], term="ABSORBS WATER"),
 "s02": T(D, [P("reach", 960, h=360)]),
 "s03": T(D, [P("reach", 960, h=360)], term="BACTERIA"),
 "s04": T(D, [P("reach", 960, h=360)], term="INFECTION"),
 "s05": T(D, [P("thumbsup", 960, h=360)], term="WATERPROOF"),
 "s06": T(D, [P("reach", 700), AR("palm", 1300, fl=True)]),
 "s07": T(D, [P("reach", 700), AR("palm", 1300, fl=True)]),
 "s08": T(D, [P("reach", 700), AR("side", 1300, fl=True)]),
 "s09": T(D, [P("reach", 700), AR("side", 1300, fl=True)]),
 # ACT 3
 "x02": deck("worried", "worried", "worried", gl=True),
 "x03": deck("reach", "worried", "worried", term="STRONG + FLEXIBLE"),
 "x04": C("K6", lead=0.4),
 "x05": deck("worried", "stand", "explain"),
 "k01": T(D, [P("reach", 520), LK("front", 1000), BE("front", 1320), PA("front", 1480), LE("front", 1640)]),
 "k02": T(D, [P("worried", 520), LK("front", 1000), BE("front", 1320), PA("front", 1480), LE("front", 1640)]),
 "k03": C("K7", lead=0.6),
 "k04": C("K8", lead=0.2),
 "k05": T(RAFT, [LN("kneel_reach", 700, h=480), B("worried", 1200, fl=True)]),
 "k06": T(RAFT, [LN("kneel_reach", 700, h=480), B("explain", 1200, fl=True)], term="STRONG + FLEXIBLE"),
 "k07": C("K9", lead=0.6),
 "k08": C("K10", lead=0.5),
 # ACT 4
 "n01": T(RAIN, [LN("sit", 520, h=400), BE("kneel_cup", 1050, h=380)]),
 "n02": T(RAIN, [LN("sit", 520, h=400), BE("kneel_cup", 1050, h=380)]),
 "n03": T(RAIN, [BE("kneel_cup", 700, h=380), M("gasp", 1300)]),
 "n04": T(RAIN, [BE("kneel_cup", 560, h=380), M("worried", 1000), P("reach", 1350)], term="BACTERIA"),
 "n04b": T(RAIN, [BE("kneel_cup", 560, h=380), M("worried", 1000), B("explain", 1400)], term="SALT WATER"),
 "n05": T(RAIN, [BE("kneel_cup", 560, h=380), M("wave2", 1100)]),
 "n06": T(RAIN, [BE("kneel_cup", 560, h=380), M("wave2", 1100)]),
 "n07": T(RAIN, [BE("kneel_cup", 700, h=380), M("stand", 1250)]),
 "n08": T(RAIN, [BE("sit", 700, h=340), JN("front", 1300)]),
 "n09": T(RAIN, [M("wave2", 700), JN("front", 1300)], term="WATERPROOF SHEET"),
 # ACT 5
 "o01": T(RAIN, [B("smile", 700, fl=False), JN("front", 1300)]),
 "o02": T(RAIN, [B("worried", 700, fl=False), JN("front", 1300)], term="CLEAR VIEW OF THE SKY"),
 "o03": T(SAND, [P("reach", 600), B("worried", 1000, fl=False), JN("side", 1450, fl=True)]),
 "o04": T(SAND, [P("worried", 600), B("worried", 1000, fl=False), JN("side", 1450, fl=True)]),
 "o05": C("K12", lead=0.5),
 "o06": T(SAND, [B("worried", 700, fl=False), JN("side", 1300, fl=True)]),
 "o07": T(SAND, [B("worried", 700, fl=False), JN("side", 1300, fl=True)]),
 "o08": T(SAND, [M("worried", 600), B("worried", 950, fl=False), LK("front", 1450)]),
 "o09": T(SAND, [M("stand", 600), B("worried", 950, fl=False), LK("front", 1450)]),
 # ACT 6
 "x06": T(NIGHT, [OK("front", 1300), B("worried", 700, fl=False)], gl=True),
 "x07": T(NIGHT, [OK("front", 1300), B("worried", 700, fl=False)], term="OPAQUE"),
 "x08": T(NIGHT, [OK("front", 1300), B("explain", 700, fl=False)], term="TRANSPARENT"),
 "k10": C("K13", lead=0.6),
 "x09": C("K13", cont=True),
 # CLOSE
 "z00": C("K14", lead=0.4), "z01": C("K14", cont=True),
 "z02": T(NIGHT, BUD("worried", "worried", "worried"), cam="w"),
 "z03": T(ROOM, [GL("droop", 960)]),
 "z04": T(ROOM, [GL("droop", 960)]),
 "z05": T(ROOM, [GL("droop", 960)]),
 "z06": T(ROOM, [GL("droop", 620), ST("shoulder_hand", 1350)]),
 "z07": T(ROOM, [GL("droop", 620), ST("arm_forward", 1350)]),
 "z08": T(ROOM, [GL("up", 620), ST("front", 1350)]),
 "z09": T(ROOM, [GL("hold", 620), ST("side", 1350)], red=True),
 "z10": T(NIGHT, [P("worried", 960, h=380)]),
 # ENDING
 "e01": T(RAIN, BUD("thumbsup", "stand", "smile"), cam="w", recap=True),
 "e02": T(RAIN, BUD("thumbsup", "wave2", "smile"), cam="w", recap=True),
 "e03": T(RAIN, BUD("thumbsup", "thumbsup", "thumbsup"), cam="w", recap=True),
 "e05": T(ROOM, [GL("proud", 960)], red=True),
 "e06": T(ROOM, [GL("proud", 620), ST("notebook", 1350)], red=True),
 "e06b": ("card", "storm", {}), "e06d": ("card", "storm", {"cont": True}),
 "e07": T(RAIN, BUD("thumbsup", "wave", "wave"), cam="w", sub=True),
}
WHO_SPRITE = {"pip": "pip_", "momo": "momo_", "basil": "basil_", "jun": "kuya_jun_", "arun": "arun_", "lakshmi": "lakshmi_", "okafor": "okafor_",
              "bea": "bea_", "leo": "leo_", "lola": "lola_nena_", "stranger": "stranger_", "glitch": "glitch_"}
# lines said by someone who is in the clip, or the inset: GLITCH lines always show the inset unless he is on screen
